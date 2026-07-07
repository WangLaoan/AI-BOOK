# Chapter 2: The Eight Fallacies, CAP, and PACELC


An LLM, asked to write a distributed inventory service, produces 200 lines of clean-looking Python. The prose around the code says: "We use a strongly consistent database (CockroachDB) to ensure that no item is ever oversold. This gives us a CP system per CAP." The code is plausible. The comment is plausible. Both are wrong, and the gap between "plausible" and "correct" is the subject of this chapter. (As with every LLM cold-hook code reference in this book, the bug is structural — a slogan-level CAP claim that hides the per-operation question — not syntactic.)


The model picked CP because the prose around CockroachDB on the internet says CockroachDB is CP. The model did not name that CockroachDB's default isolation level is serializable, that its commit latency depends on whether the data is in a single region or multi-region, that "consistent" in CAP means linearizable (a much stronger property than "transactional"), or that the latency the application sees has more to do with PACELC (the C-and-L trade-off when there is no partition) than with C-or-A under partition.


This chapter teaches you the difference between knowing the labels (CP, AP, eventual, strong) and reasoning about what they actually cost. We start with Deutsch's Eight Fallacies, because they name the assumptions that every wrong distributed-systems intuition rests on. Then CAP, stated precisely (not as slogan), then PACELC, which extends CAP to the case CAP ignores.


## 2.1 Deutsch's Eight Fallacies of Distributed Computing


In the early 1990s, Peter Deutsch at Sun Microsystems wrote down a list of false assumptions that engineers new to distributed computing tend to make. James Gosling later added an eighth. The list has aged well because the fallacies are not about specific technologies; they are about the gap between single-machine intuition and distributed reality.


The eight fallacies:


1. **The network is reliable.**
2. **Latency is zero.**
3. **Bandwidth is infinite.**
4. **The network is secure.**
5. **Topology doesn't change.**
6. **There is one administrator.**
7. **Transport cost is zero.**
8. **The network is homogeneous.**


Each fallacy maps to a category of bug. We will work through them quickly because the rest of the book will return to most of them in depth.


### The network is reliable


Packets are dropped. TCP retransmits, but TCP itself can give up after enough retries and report the connection broken. HTTP layered on TCP inherits this. When your code calls `http.post(url)` and gets back a timeout, you do not know whether the request was processed; you know only that you did not receive the response.


This single fallacy is the root of the third lie of Chapter 1 (the lie of failure). The code patterns that assume "RPC has TCP-like semantics" all start here. We will come back to the network in Chapter 21, where its unreliability causes cascading failures, and in Chapter 18, where it ruins naive distributed locks.


### Latency is zero


A function call within a process is on the order of nanoseconds. A function call to a different machine in the same datacenter is on the order of 100 microseconds when nothing is wrong. A call across an ocean is on the order of 100 milliseconds, and is bounded by the speed of light, which is not negotiable.


The numbers matter because they invert the cost of operations. A single-machine algorithm that does a million memory accesses runs in milliseconds. The same algorithm distributed across two machines, doing a million RPCs, runs in minutes. The algorithm is not "the same." Going distributed forces you to redesign the access pattern.


### Bandwidth is infinite


The hot-pixel data of an autonomous vehicle is 4 GB/s per camera, eight cameras per vehicle, hundreds of thousands of vehicles. The latency budget for 5G uplink is bounded. Many "real-time" pipelines fail not because the data is hard to compute but because there is no path with enough bandwidth to move it where it needs to go.


### The network is secure


Every packet is open by default. Encryption is opt-in. TLS is encryption between two endpoints; it does not authenticate the endpoints unless certificate validation is correct, and it does not protect against an authenticated endpoint that has been compromised. The fact that your traffic is "over HTTPS" tells you almost nothing about whether the system is secure.


### Topology doesn't change


The list of machines in your cluster changes. Containers come and go. Auto-scaling brings up nodes. DNS records update. The IP address that resolved to your service yesterday may resolve to a different service tomorrow. Code that hard-codes IPs, hard-codes hostnames without retry-on-DNS-failure, or assumes the membership of a cluster is stable will break.


### There is one administrator


Different parts of the system are operated by different teams, possibly different companies. The team running your service does not control the database team's deploys, the network team's firewall changes, or the cloud provider's maintenance windows. A change in any one of these can break your system without warning, and the people who made the change may not know your system exists.


### Transport cost is zero


Bytes on the wire cost money (egress charges, cross-region transfer, cross-cloud). The cost can be invisible during development and dominant in production. A team that designs an event-streaming system without accounting for inter-region egress can produce a system whose cloud bill exceeds its salary budget.


### The network is homogeneous


Different parts of your network have different bandwidth, latency, and reliability. A request that flows from a US-East customer to a US-East server is fast. The same code path from a Singapore customer to a US-East server is 200 ms slower, and the failure rate is different because Singapore's transit goes through more hops. Code that performs well in your test environment can perform badly under realistic traffic patterns.


### Common Misconception


Many readers, on first seeing the Eight Fallacies, treat them as a checklist: "I have read the list; I have absorbed the lesson; I am ready to write distributed code." The fallacies do not work that way. The lesson is not that you should remember the list. The lesson is that single-machine intuition is wrong by default, and every distributed-systems decision should be examined for which fallacy it implicitly assumes.


A useful exercise: take any function in your distributed code and ask which of the eight assumptions it makes. Most functions make at least one. Most production bugs in distributed systems are one of the eight, slightly disguised.


## 2.2 CAP, Stated Precisely


Eric Brewer presented the CAP theorem as a conjecture at PODC 2000. Seth Gilbert and Nancy Lynch proved it in 2002. The slogan version of CAP says "pick two of consistency, availability, partition tolerance." This is misleading in two ways.


First, partition tolerance is not a choice. Networks partition. If you build a system that requires perfect network connectivity, your system is broken by definition the moment a single link drops a packet. The honest CAP statement is: when (not if) a partition occurs, you must choose between consistency and availability. The rest of the time, partition tolerance does not cost you anything.


Second, the "consistency" in CAP is not the loose word that databases use for "ACID-ish behavior." It is *linearizability*, a specific and very strong property.


### Linearizability


A system is linearizable if there exists a serial ordering of all operations consistent with real-time order, such that each operation appears to take effect instantaneously at some point between its invocation and its response.


The "consistent with real-time order" part is what makes it strong. If client A finishes a write at wall-clock time $t_1$
A simpler way to think about it: a linearizable system behaves as if there were a single copy of the data, with all operations taking effect on that single copy in some order that respects real-time. The "as if" matters: the system can have many replicas internally, but its external behavior is indistinguishable from a single-copy system.


### Availability


Availability in the CAP sense is also strict: every request to a non-failing node receives a non-error response, in bounded time. A node that responds with "I am not sure; please retry later" is not available in this sense.


### The theorem


When a network partition occurs (one set of nodes cannot communicate with another set), a system cannot simultaneously be linearizable and available. The proof is a short construction: imagine two nodes on opposite sides of the partition, both available. Client A writes $x = 1$
### What CAP does not say


CAP does *not* say:


- That you must "pick CP" or "pick AP" as a categorical property of your system.
- That the choice is the same for every operation. Spanner offers both strongly consistent reads and stale reads in the same database, served from the same replicas.
- That the choice matters when there is no partition.
- That "consistency" in any looser sense (read-your-writes, eventual, monotonic) is forbidden by CAP. CAP forbids only linearizability under partition with availability.


The narrow scope of CAP is the source of half the bad CAP discussions on the internet. Most workloads do not need linearizability for most operations. Many systems labeled "AP" provide stronger guarantees than the label implies; many systems labeled "CP" trade availability in subtle ways the label does not name.


## 2.3 PACELC: The Honest Extension


Daniel Abadi pointed out, around 2010, that CAP names only the partition case and ignores the much more common case: when the network is healthy. The trade-off in the healthy case is between latency and consistency.


PACELC: if Partition, then Availability or Consistency; Else, then Latency or Consistency.


The acronym is awkward but the point is sharp. CockroachDB during a partition is CP (it refuses writes to the partitioned side rather than serving stale data). CockroachDB during normal operation pays a latency cost for its consistency: a commit that needs to round-trip to a quorum of replicas across a region is slower than a commit that needs only to write to a local leader. Spanner pays the famous 7 ms of commit-wait (Chapter 13) to give linearizable timestamps via TrueTime.


DynamoDB during a partition is AP (the partitioned nodes continue to serve reads from their replicas, possibly stale). DynamoDB during normal operation has very low read latency because it does not coordinate reads with anything. Cassandra is similar; its tunable consistency lets you choose at request time whether you want speed or strict ordering.


### PACELC in practice


The useful question for any system is: under PACELC, what does this system give up under partition, and what does it give up in normal operation? A PACELC summary for the systems you will meet in Part IV:


| System | Under partition | Else (no partition) |
|---|---|---|
| Spanner | C (refuses writes minority side) | C with commit-wait latency |
| CockroachDB | C (refuses writes minority side) | C with quorum-write latency |
| TiDB / YugabyteDB | C | C with quorum-write latency |
| DynamoDB | A (serves possibly stale reads) | L (low-latency reads, eventual consistency by default) |
| Cassandra | tunable (per-request quorum) | tunable (L by default) |
| FoundationDB | C | C, optimized for OLTP latency |


This table is more useful than the CAP table. CAP tells you what happens when things go wrong. PACELC tells you what your application pays *every day*, which is usually what determines whether the system is right for your workload.


## 2.4 The Counter-Leaderboard-Inventory Workload


Throughout the book, three workloads will reappear as the test bed for consistency models. The three are the counter, the leaderboard, and the inventory commit. They differ in what they need from the system.


### The counter


A page-view counter on a popular article. Each "view" is one increment. The total is shown to a visitor with a delay of seconds or more. Tolerance for inconsistency: high. Tolerance for lost increments: medium (a 10% undercount in the displayed total is embarrassing but not catastrophic).


Suitable consistency: eventual is fine. Linearizability is overkill and would limit throughput by a large factor. A counter implemented as a CRDT (G-Counter, Chapter 16) on every replica, gossiping increments to converge, scales horizontally without coordination.


### The leaderboard


The top 10 scores in a game, refreshed for all viewers within a few seconds. Each score submission is a write. The leaderboard is a read of the top-10. Tolerance for transient inconsistency: medium (different viewers may see different orderings for a few seconds). Tolerance for stale data after partition heal: low (everyone should converge on the same leaderboard within minutes).


Suitable consistency: causal consistency (Chapter 17) or strong-eventual. If two players A and B submit scores, and A's submission causally precedes B's (B saw A's appear before submitting), all viewers should eventually agree that A's appeared first.


### The inventory commit


A purchase that decrements inventory by one. If two purchases race for the last item, exactly one must succeed. Tolerance for inconsistency: zero. Tolerance for partial failure: zero (we must not sell two items when one exists).


Suitable consistency: strong (linearizable) under partition. Either Spanner-style global linearizability or a Raft-replicated decrement (Chapter 9) on the inventory record. The latency cost is paid because the alternative (overselling) is unacceptable.


The three workloads recur because they show the spectrum: counter (eventual fine), leaderboard (causal needed), inventory (linearizable required). The mistake the inventory-as-a-CRDT engineer makes is using the technique that worked for the counter on a workload that does not tolerate convergence. The mistake the counter-on-Spanner engineer makes is paying linearizable latency for a workload that does not need it.


### Common Misconception


Engineers sometimes treat consistency as a property of the system rather than a property of the request. Modern systems are much more flexible. Spanner offers stale reads with a configurable bound on staleness; Cassandra offers per-request quorum levels (ONE, QUORUM, ALL); CockroachDB offers `AS OF SYSTEM TIME` for bounded-staleness reads. The right question is not "is this system consistent?" but "what is the consistency of this specific operation, and what does it cost?"


## 2.5 PACELC Decision Procedure


When you are choosing between systems for a workload, the PACELC procedure is:


1. **Classify the workload.** What does each operation need? Linearizable, causal, eventual?
2. **Compute the latency budget.** What latency can the user (or downstream system) tolerate? Per-operation, p99, p999.
3. **Estimate partition frequency.** A single-region system experiences partitions rarely (months between events). A cross-region system experiences cross-region partitions much more often (weeks). A geo-distributed cross-cloud system experiences them weekly or more.
4. **Compute the partition-time cost.** When a partition occurs, what is the cost of unavailability versus the cost of stale reads? For an inventory system, unavailability is preferable to overselling. For a content-delivery system, stale reads are preferable to a blank page.
5. **Pick the system whose PACELC profile matches.** For the workload, the latency budget, and the partition-time priority.


This procedure is what Chapter 11 will teach in depth as the "diagnostic method" for reading any distributed database in 30 minutes. The PACELC table is the summary.


## 2.6 Exercises


### Concept Check


**Q1.** State each of Deutsch's Eight Fallacies in your own words, and give one example of code that quietly assumes each fallacy is true.


Hint
For each fallacy, find a code pattern. For "the network is reliable," code with no retry. For "latency is zero," a loop that does an RPC per element of a million-element array.


**Answer:**


*The network is reliable.* Example: `response = http.get(url); parse(response)` with no try/except, no timeout, no retry. Assumes the call always returns a parseable response.


*Latency is zero.* Example: `for item in million_items: total += rpc_lookup(item.id)`. Each call is 1 ms, so the loop takes 1000 seconds for a function that the engineer expected to take under a second. The same code with batched RPCs (1000 items per call) is 1000x faster.


*Bandwidth is infinite.* Example: a logging pipeline that sends each individual log line as a separate gRPC message to a centralized aggregator. The serialization overhead and per-message header cost dominate the actual log payload, and the aggregator's network saturates long before its CPU.


*The network is secure.* Example: an internal service that accepts any caller from the VPC because "the VPC is private." A compromised pod in the cluster can now act as any caller, because there is no per-caller authentication.


*Topology doesn't change.* Example: a configuration file with hardcoded IP addresses for service dependencies, no DNS, no service discovery. Works until a single node restarts on a new IP.


*There is one administrator.* Example: a Sunday-evening deploy that breaks because the network team rolled out a firewall change at 4 p.m. that no one in your team knew about. The change is permitted and operational from their view; your code happens to be the canary.


*Transport cost is zero.* Example: a cross-region data sync job that runs every five minutes "to keep the regions in sync." After the cloud bill arrives, the team discovers each sync transfers 50 GB across regions at 0.09 USD/GB. Monthly bill: many thousands of dollars for a feature no one is actively using.


*The network is homogeneous.* Example: a service whose p50 latency is 50 ms in test (all traffic from the same region) and 350 ms in production (some traffic from Asia to a US-East deployment). The code did not account for the realistic distribution of caller locations.


**Q2.** State CAP precisely. Then state what is wrong with the slogan version "pick two of consistency, availability, partition tolerance."


Hint
The precise statement is about what is forbidden in the presence of a partition. The slogan is wrong because partition tolerance is not a choice.


**Answer:** Precise statement: in a distributed system, in the presence of a network partition, the system cannot be both linearizable and available (where availability means "every non-failing node responds to every request with a non-error response in bounded time").


What is wrong with the slogan: it implies you can pick "consistency and availability without partition tolerance," but partitions happen whether you account for them or not. A system that "is not partition-tolerant" is not a system that experiences no partitions; it is a system that fails arbitrarily when partitions occur, which is worse than choosing in advance how to fail. The honest framing is: partitions are inevitable; under partition, choose between consistency and availability.


The slogan also misleads by suggesting "consistency" is the loose database sense. CAP's consistency is linearizability, a much stronger property than transactional consistency or eventual consistency.


**Q3.** State PACELC. For each of (a) Spanner, (b) CockroachDB, (c) DynamoDB, (d) Cassandra with QUORUM reads/writes, give the PACELC classification.


Hint
PACELC: if Partition then Availability vs Consistency; Else then Latency vs Consistency. Each system is one of PA/EL, PA/EC, PC/EL, PC/EC.


**Answer:** PACELC: under Partition, choose Availability or Consistency; Else (no partition), choose Latency or Consistency.


(a) Spanner: PC/EC. Under partition, prefers consistency (the partitioned-out replicas refuse writes). Without partition, still consistent at the cost of commit-wait latency (the 7 ms TrueTime cost).


(b) CockroachDB: PC/EC. Under partition, the minority side refuses writes for affected keys. Without partition, commit latency includes quorum round-trip to replicas, which can be tens of milliseconds for cross-region deployments.


(c) DynamoDB: PA/EL. Under partition, serves possibly-stale reads from any replica. Without partition, reads are low-latency because they do not coordinate. (DynamoDB also offers strongly consistent reads at higher latency on request, which is a per-operation PACELC choice, not a global one.)


(d) Cassandra with QUORUM reads/writes: PC/EC for those specific operations. The QUORUM level requires majority of replicas to ack, so it refuses writes on the minority side of a partition, and pays quorum latency without partition. With LOCAL_QUORUM the picture changes; with ONE it becomes PA/EL. Cassandra is per-request, so the PACELC classification is per-operation.


**Q4.** A team is choosing between Spanner and DynamoDB for a flash-sale inventory system that will see 100,000 purchase requests per second for 60 seconds during a sale. The requirement is that no item is ever oversold. Using PACELC, walk through the decision.


Hint
"No item is ever oversold" is a linearizability requirement on the decrement-inventory operation. DynamoDB's default consistency is eventual; can it be coerced to linearizable for this operation, and what does that cost?


**Answer:** The "no oversold" requirement on the inventory decrement is a linearizability requirement. Under PACELC, both options can satisfy the requirement, but at different costs.


Spanner: linearizable by default. Each inventory decrement pays commit-wait latency (about 7 ms baseline, plus quorum round-trip). At 100,000 requests per second, Spanner needs enough shards (sharding the inventory across items) to spread the load. If the sale is for a single hot item, all decrements hit one shard and you are bounded by that shard's commit throughput, which is the limiting factor.


DynamoDB: eventually consistent by default. For "no oversell" you need conditional writes (`ConditionExpression`) plus strongly consistent reads. Conditional writes are atomic per-item at the partition layer; they will not oversell. The cost is the per-write conditional-check latency, which is higher than a normal eventual write but lower than Spanner's cross-region commit because it is single-region.


PACELC says: both are PC under partition for this operation. The Else case favors DynamoDB on latency for the conditional-write path, especially if Spanner is multi-region. The Spanner case is cleaner if you need other strongly consistent reads in the same transaction (cart-and-inventory together).


Decision: if the sale is single-region and the only consistency requirement is per-item decrement, DynamoDB conditional writes win on latency and cost. If the sale spans regions or the system needs multi-item transactions (e.g., decrement inventory and increment user-purchases atomically), Spanner is the cleaner answer. A real team would also consider operational maturity, on-call expertise, and what the rest of the company already runs.


### Application Problems


**Q1.** You are evaluating a system that the documentation calls "AP." Read the documentation more carefully and identify three operations the system performs that are actually linearizable (i.e., it is not "AP" for those). Then identify the latency cost.


Hint
Most "AP" systems have a metadata path that needs linearizability: leader election, cluster membership, configuration. DynamoDB, for instance, has linearizable conditional writes.


**Answer:** Most "AP" systems are AP only for their data plane; their control plane needs strong consistency to function at all. Worked example for DynamoDB:


(a) Conditional writes via `ConditionExpression` are linearizable at the partition level. Cost: per-write latency includes a synchronous quorum check, which is higher than a default eventual put.


(b) Strongly consistent reads via `ConsistentRead=true` are linearizable. Cost: higher latency than eventual reads (DynamoDB documents roughly 2x), and they consume more capacity units.


(c) Stream metadata (cluster topology, shard assignment) is managed by a strongly consistent control plane invisible to the user. The user does not pay latency on it directly, but operations during a control-plane change can see brief unavailability.


For Cassandra: lightweight transactions (LWT) using `IF NOT EXISTS` or `IF` clauses are linearizable via Paxos. Cost: dramatically higher latency than non-LWT writes (often 4x to 10x), because the Paxos round-trip happens per-write.


For Riak: strong-consistency buckets (when enabled) are linearizable. Cost: each operation pays a coordination round-trip; throughput drops by an order of magnitude compared to eventual buckets.


The lesson: every "AP" system has a CP corner. Knowing which operations sit in which corner is more useful than the system-level label.


**Q2.** Your colleague claims "we use CockroachDB, so we are linearizable for free." Identify three operations or configurations in CockroachDB that are *not* linearizable by default, and explain when this matters.


Hint
CockroachDB has `AS OF SYSTEM TIME`, follower reads, and the default `SNAPSHOT` isolation level used to be weaker than serializable in older versions. Each has a non-linearizable corner.


**Answer:**


(a) `AS OF SYSTEM TIME` reads are bounded-staleness reads from any replica. They are not linearizable; they explicitly return data from a past consistent snapshot. They are very fast (no leader hop) and useful for analytics. Misuse: using them for inventory checks or balance reads in a transaction that needs the latest state.


(b) Follower reads via `AS OF SYSTEM TIME follower_read_timestamp()` read from the nearest replica with bounded staleness. Same trade-off as above. Useful for global low-latency reads of slowly-changing data.


(c) The transaction priority interaction with `CONCURRENTLY` operations can produce subtle non-linearizable behavior across statements in different sessions if you misread the isolation guarantees. CockroachDB defaults to serializable isolation, which is the strongest of the SQL isolation levels, but serializable is not the same as linearizable across sessions; serializable orders transactions in some valid order, while linearizable orders them consistent with real-time. For many workloads the difference does not matter; for "the read in session B begins after the write in session A returns to session A" expectations, the difference can matter.


When it matters: any read where the application logic assumes "I am seeing the latest data" must use a fresh read at the leader, not a follower read and not `AS OF SYSTEM TIME`. The error of using a stale read where a linearizable read is needed is a class of bug that linearizable-by-default systems do not prevent automatically.


**Q3.** Walk through the counter-leaderboard-inventory workload from §2.4 and explain why each one's consistency requirement is what it is. Then propose a single system that could serve all three. What are the trade-offs of choosing one system versus three specialized systems?


Hint
Spanner can serve all three (linearizable for inventory, eventual via stale reads for counter, causal-ish via session reads for leaderboard). The trade-off is operational simplicity versus latency cost.


**Answer:**


*Counter:* eventual is fine because the user-visible cost of inconsistency (the displayed view count is off by a few seconds) is much less than the system cost of linearizable counting (every increment must coordinate). A CRDT-based counter or eventually-consistent put-with-merge serves this workload at near-zero coordination cost.


*Leaderboard:* causal because two players' submissions have a causal relationship if one player saw the other's score before submitting. All viewers should eventually see the same ordering, but a few seconds of disagreement is acceptable. Stronger-than-eventual but weaker-than-linearizable.


*Inventory:* linearizable because overselling is unacceptable. The cost (per-decrement coordination) is paid because the alternative is worse.


One system that serves all three: Spanner. Use strongly consistent transactions for inventory, eventual-consistency stale reads for the counter, and bounded-staleness reads for the leaderboard. The trade-off:


- Pro: one operational footprint, one query language, one access-control model.
- Pro: cross-workload transactions become trivial (decrement inventory and update leaderboard atomically).
- Con: Spanner's commit-wait latency is paid on every write, even on the workloads that do not need it.
- Con: throughput per shard is bounded by the consensus round-trip, so the counter cannot scale as high on Spanner as on a CRDT-based counter.


Three specialized systems (Redis for counter, Cassandra for leaderboard, Spanner for inventory) achieve higher peak throughput on each workload at the cost of operational complexity, cross-system consistency problems, and the engineering cost of three separate observability and on-call playbooks. The right answer depends on scale, team size, and how much cross-workload work the application does.


**Q4.** Pick a system in your stack and write a one-page PACELC profile for it, naming what it does under partition and what it costs in normal operation. Be specific about which operations are linearizable and which are not.


Hint
Use the table format from §2.3. For each operation type the system supports, name its PACELC classification.


**Answer:** This is the exercise the rest of Part IV will train you on. A worked example for Redis Cluster:


Redis Cluster: under partition, the partitioned-out nodes refuse writes for hash slots they no longer own (configurable via `cluster-require-full-coverage`). Normal-operation reads from a replica are not linearizable; they are eventually consistent with the master. Writes to the master are not durable until replicated; under failover, recently-acknowledged writes can be lost (this is documented; see the Jepsen Redis analysis for the details, Chapter 18).


Per operation:


| Operation | Partition | Normal-op cost |
|---|---|---|
| Master write | PC (write fails minority) | L (single-node) but not durable |
| Replica read | PA (serves stale) | L (very fast) |
| `SET NX EX` (lock) | PA (lock can be split) | L, but unsafe under partition (Chapter 18) |
| Lua script | PC (atomic on one master) | L per master, but scoped to one slot |


The PACELC profile makes it clear which operations are safe under which conditions, and where the system's defaults will surprise you. This is the level of detail Chapter 11 will teach you to produce for any system in 30 minutes.


### Think Deeper


**Q1.** Defend or refute: "CAP is obsolete in 2026; PACELC is the only framing engineers need." Use evidence from at least two production systems.


**Discussion:** Both framings have a place. CAP names the choice the system designer must make about the rare-but-real partition case. PACELC names the choice the application user pays every day. Neither alone is sufficient.


The defense of "CAP is obsolete" goes: in modern cloud deployments, partitions are short (seconds, not hours), and the latency-vs-consistency choice in normal operation dominates user experience. For 99.9% of seconds, PACELC is what matters; CAP only enters during incident response.


The refutation: when a partition does occur, the CAP behavior is what determines whether your system silently corrupts data, refuses requests cleanly, or serves stale answers. The choice has to be made in advance. Production systems that did not think through CAP have caused outages large enough to be named after them.


A useful synthesis: CAP is the worst-case behavior; PACELC is the everyday behavior. Both belong in any serious system evaluation, with PACELC getting more design attention because it dominates everyday cost, and CAP getting more design attention for safety-critical workloads where the partition-case behavior is itself the requirement.


Worked example: Spanner is PC/EC. Spanner's design pays heavy normal-operation latency (commit-wait) so that under partition, it remains consistent. For Google ads (the original Spanner workload), this trade is correct because monetary data must be exactly right under all conditions. For a social-feed product, the same trade would be wrong; the partition behavior should be "show what we have," not "refuse to serve."


**Q2.** An LLM, asked "should I pick a CP or AP database for my online store," outputs a confident recommendation in three paragraphs. Without specifying which the model picked, identify the questions the model failed to ask, and explain why getting the answer "right" without asking them is a luckier outcome than getting the answer "wrong."


**Discussion:** The questions the model failed to ask include:


- What operations does the store perform? Inventory commit and payment commit need linearizability; product browsing and review reading do not.
- What is the deployment footprint? Single-region versus multi-region changes the latency profile dramatically.
- What is the team's operational maturity? A team that has not run a distributed database before will get more value from a managed PostgreSQL than from any "ideal" distributed system, because operational failures will dominate.
- What is the read/write ratio? A 1000:1 read/write workload tolerates very different storage choices than a 1:1.
- What is the cost budget? Spanner is expensive; DynamoDB is cheap on small workloads and expensive on hot keys; CockroachDB is cheaper than Spanner but needs operational expertise.
- What does the team need to integrate with? An ecosystem of existing Postgres-based tooling makes a Postgres-compatible system (Aurora DSQL, CockroachDB, Neon) cheaper to adopt than a NoSQL alternative.


A model that gives an answer without asking any of this is, at best, lucky. The right answer for a single-region Shopify-style store is probably PostgreSQL + read replicas; the right answer for a Stripe-style global payment system is probably Spanner or TigerBeetle. The right reasoning path goes through the questions. An answer without the reasoning path is a value the team cannot defend, cannot extend, and cannot debug when the workload changes.


The deeper observation: distributed-systems decisions are not the kind of decision where you can outsource the reasoning. The reasoning *is* the decision. An LLM-generated answer that happens to be correct gives the team no understanding of why, no ability to evaluate a future change, and no defense when the assumptions shift.


## Chapter Summary


Deutsch's Eight Fallacies name the single-machine intuitions that produce most distributed-systems bugs. The fallacies are not a checklist to memorize; they are the categories of assumption to audit in every piece of distributed code. Chapter 21 will revisit the network-reliability fallacy as cascading failures; Chapter 18 will revisit the security and "one administrator" fallacies as lock-and-coordination bugs.


CAP, precisely stated, says that under network partition you cannot have both linearizability and availability. The slogan version ("pick two") is misleading because partition tolerance is not a choice. CAP's "consistency" is linearizability, a much stronger property than the loose database sense of the word.


PACELC extends CAP to the case CAP ignores: when there is no partition. PACELC names the trade-off between latency and consistency in normal operation, which is what your application pays every day. The PACELC profile of a system is more practically useful than its CAP label.


The counter-leaderboard-inventory workload from §2.4 will return throughout the book. Each represents a point on the consistency spectrum: counter (eventual fine), leaderboard (causal needed), inventory (linearizable required). Knowing which workload needs which consistency is a more useful skill than knowing which database is "CP" or "AP."


Chapter 3 takes the first lie, time, and develops the protocols (Lamport, vector, HLC, TrueTime) that let you reason about ordering across machines without lying. The Spanner commit-wait latency we mentioned in this chapter has its full explanation in Chapter 3; the CockroachDB HLC-based MVCC has its full explanation in Chapter 13.

© Socratopia — socratopia.app← PreviousDistributed Systems Lie to ThemselvesNext →Time, Order, and the Lying Clocks•*Counter, leaderboard, inventory commit — three workloads that will keep returning throughout the book as a test bed for consistency models. Before your next database pick, want to classify them together by what each really needs?

Download FreeSocratopia · No reading required · No language barrier