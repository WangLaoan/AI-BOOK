# Chapter 5: Replication Strategies


A new engineer on Olamide's team writes:


> "I added a read replica to take read load off the primary. Latency is now great. The user dashboard shows the customer's balance immediately after they make a deposit. Done."


The next week, customer support gets the first complaint: a customer made a deposit, refreshed the page, and saw the old balance. Then refreshed again ten seconds later and saw the new one. The customer thought the deposit had failed and started a chargeback.


This is the read-after-write failure, and it is one of three classes of failure that come with replication. The other two are *split brain* (two replicas each accepting writes after a partition) and *quorum sloppiness* (a write that returns success but is not yet durable). This chapter develops the replication strategies in production use and the failure modes each one has.


## 5.1 Why Replicate


Replication has three goals, and any given system pursues some combination of them:


- **Durability**: if one machine's disk dies, the data is not lost.
- **Availability**: if one machine is unreachable, the system can still serve requests from another.
- **Read scalability**: spreading reads across replicas multiplies the read throughput a system can serve.


The cost of replication has two parts: the latency added to writes (you must propagate to replicas before considering the write durable) and the divergence visible to readers (a read from a stale replica may not see the latest write).


Different strategies trade these differently. Sync replication maximizes durability and post-failure consistency at the cost of write latency. Async replication minimizes write latency at the cost of post-failure durability. Semi-sync is in the middle. Leader-based replication centralizes writes; leaderless distributes them.


## 5.2 Synchronous Replication


The simplest strategy. The primary accepts a write. It sends the write to every replica. It waits for every replica to acknowledge. Only then does it acknowledge the write to the client.


Properties:


- **Durability after ack**: if the client received "OK," the write is on every replica. A subsequent disk failure on any single replica does not lose the write.
- **Post-failover consistency**: if the primary dies and any replica is promoted, the new primary has every acknowledged write.
- **Write latency**: bounded below by the slowest replica's round-trip time.
- **Availability under replica failure**: if any replica is unreachable, writes block until either the replica returns or it is removed from the set.


The blocking-on-slow-replica property is the killer. A replica with a degraded disk, a noisy neighbor, or a network blip pulls the write latency of the entire system to its level. For this reason, pure synchronous replication is rare in production at scale.


PostgreSQL's `synchronous_commit = remote_apply` setting is the canonical implementation. The setting is usually paired with `synchronous_standby_names` to specify which replicas are synchronous (typically one or two; not all). The effect is a per-write quorum: the primary waits for the named replica(s) plus its own local commit.


## 5.3 Asynchronous Replication


The primary accepts a write, commits locally, and acknowledges the client immediately. The write is sent to replicas in the background.


Properties:


- **Write latency**: only local commit, plus network ack to client.
- **Post-failover consistency**: if the primary dies before the write has propagated, the write is *lost*. The replica that becomes new primary does not have it.
- **Availability under replica failure**: writes are unaffected by replica health.


The lost-write window is the asynchronous-replication risk. For most workloads (analytics, content metadata, view counts), the window is acceptable. For workloads where lost writes are catastrophic (payments, account balances), asynchronous-only is wrong.


MySQL's default replication is asynchronous. PostgreSQL's default `synchronous_commit = on` is async-with-local-disk-flush; for cross-machine sync you need `remote_apply` or `remote_write`.


## 5.4 Semi-Synchronous Replication


A middle path: the primary waits for at least one replica to acknowledge before responding to the client, but does not wait for all replicas. The replica that acked is guaranteed to have the write; the others get it asynchronously.


Properties:


- **Durability after ack**: the write is on the primary and at least one replica.
- **Post-failover consistency**: if the primary dies, the ack'd replica has the write. If a different replica is promoted, the write may be missing.
- **Write latency**: bounded by the fastest *acceptable* replica's round-trip time.
- **Availability under replica failure**: if no acceptable replica is reachable, writes block.


The "acceptable" replica is typically a configured set; the primary picks the first to ack. This is faster than synchronous and more durable than asynchronous.


MySQL's `rpl_semi_sync_master_wait_for_slave_count = 1` is the canonical implementation. PostgreSQL's `synchronous_commit = remote_write` with multiple standbys gives similar behavior.


## 5.5 Leader-Based Replication


A topology choice. One node is the *leader* (or primary, master); all writes go to the leader; the leader propagates to *followers* (or replicas, secondaries). Reads can go to the leader (for consistency) or to followers (for scale, at the cost of staleness).


Used by: PostgreSQL, MySQL, MongoDB (replica sets), CockroachDB (per-range leadership via Raft), Spanner (per-tablet leadership via Paxos).


Properties:


- **Single source of write order**: the leader serializes writes. All replicas apply in the same order.
- **Failover required on leader death**: a new leader must be elected before writes can resume. Election typically takes seconds.
- **Read-after-write consistency on the leader**: trivially satisfied.
- **Read-after-write on followers**: requires care. The follower may be behind.


The failover process is the operational core of leader-based replication. Modern systems use Raft or Paxos for leader election (Chapter 9, 8). Older systems use heartbeat-based detection plus a coordinator (Zookeeper, etcd). The heartbeat-based approach is the source of many "split brain" failures: the old leader has not yet detected its own demotion when the new leader has been elected.


## 5.6 Leaderless Replication


No designated leader. Writes go to any node, which forwards to all replicas. Reads also go to any node, which may need to consult multiple replicas to assemble a consistent answer.


Used by: Dynamo (and its descendants Cassandra, Riak, ScyllaDB).


The key property is *no failover required*: any node can accept a write at any time, so the death of any single node does not interrupt the system. The cost is that conflicts must be resolved at read time or via background repair, because two writers can write conflicting values concurrently.


The conflict resolution strategies:


- **Last write wins (LWW)** based on wall-clock timestamps. The classical Cassandra default. Subject to the clock-skew issues of Chapter 3.
- **Sibling values** kept until the application resolves. Riak's approach. The application sees all conflicting values and picks one (or merges).
- **CRDTs** (Chapter 16). Conflicts are resolved by the data type's merge function, deterministically.


## 5.7 Quorum Reads and Writes


A read quorum $R$
This is sometimes claimed to give linearizability. It does not, in general. It gives *intersection*, which is weaker. The reader and writer have at least one node in common, so the read sees the write *if* the writer has finished committing on that node, *and* if there is no conflict to resolve.


The failure cases:


- **Sloppy quorum**: under partition, the write quorum may be satisfied by nodes that are not in the target replica set (Dynamo's "hinted handoff"). The intersection guarantee breaks.


The pattern $W = N$
The most common production pattern is $N = 3$
### Common Misconception


The most common misconception is that $W + R > N$
The Jepsen analyses of Cassandra, Riak, and others document many cases where teams expected quorum to give linearizability and discovered it does not. The classical analyses by Kyle Kingsbury are the definitive reading.


## 5.8 Read-After-Write Consistency


The customer's deposit case at the start of the chapter is the read-after-write problem. The customer writes (the deposit), then reads (the dashboard). The read goes to a follower that has not yet received the write.


Three approaches:


(a) **Route the user's reads to the leader for a window after their write.** Some session middleware tracks "this user wrote 30 seconds ago" and pins reads to the primary for 30 seconds. Cost: defeats the read-scale benefit of replicas for affected users.


(b) **Wait for the write to propagate before acknowledging.** The synchronous replication path. Cost: write latency.


(c) **Pass a "minimum LSN" with the read.** The client knows it just wrote a record with LSN 12345. It includes "LSN >= 12345" in subsequent reads. Followers that are behind 12345 either wait or reject. Cost: tracking LSN client-side.


CockroachDB and YugabyteDB use a variant of (c) via per-transaction HLC timestamps. The session tracks the maximum HLC observed; subsequent reads on the same session use at-least-that-HLC. This is the modern operational pattern.


## 5.9 The Five Session Guarantees


When followers can serve reads, the application can request increasingly strong consistency from the per-session perspective. The classical five (from Terry, Theimer, et al., 1994):


- **Read-your-writes**: any subsequent read sees your prior writes.
- **Monotonic reads**: subsequent reads do not see *older* state than prior reads. Once you have seen the system at version 5, you do not later see version 3.
- **Writes-follow-reads**: any write you issue is causally after any prior reads. If you read X and then write Y based on X, Y is ordered after X.
- **Monotonic writes**: your writes are applied in the order you issued them.
- **Consistent prefix**: you see a prefix of the global write order, even if you do not see the latest writes.


These guarantees are *per-session*, not global. Two sessions can see different orderings; the guarantees apply within one session's view.


Most modern databases offer some subset, often configurable. The trade-off is the cost of the tracking: per-session HLCs or LSNs must be stored client-side or server-side and consulted on every read.


## 5.10 What Real Systems Use — Workflow 3: Sync vs Async Replication Trace


> **Workflow 3 (input → output)**: given a workload with RPO / RTO / per-write latency constraints, produce a replication configuration that matches. The output is a per-write quorum-membership choice (sync to N replicas? async to all? semi-sync to a designated quorum?) plus the operational consequences (failover behavior, recovery procedure). Variations: PostgreSQL `synchronous_commit = remote_apply` for RPO=0 single-DC; MySQL semi-sync for moderate durability at lower cost; CockroachDB Raft-quorum for automatic RPO=0 with multi-region tolerance. The skill being trained: choose replication mode per the operation's RPO requirement, not per the system's default.


| System | Default replication | Configuration options |
|---|---|---|
| PostgreSQL | Async (one or more replicas) | `synchronous_commit = remote_apply` for sync per-write |
| MySQL | Async | `rpl_semi_sync` plugin for semi-sync |
| MongoDB (replica set) | Async to secondaries | `writeConcern: majority` for quorum-based |
| CockroachDB | Raft-replicated (per-range) | All writes are Raft-quorum (synchronous to majority) |
| Spanner | Paxos-replicated (per-tablet) | All writes are Paxos-quorum |
| Cassandra | Leaderless | Tunable consistency: ONE, QUORUM, ALL |
| DynamoDB | Leaderless | Eventually consistent by default, strongly consistent on request |
| Redis (master-replica) | Async | `WAIT N` command for ad-hoc sync writes |
| Aurora | Custom storage layer; writes acknowledged on 4-of-6 storage quorum | Read replicas eventually consistent |
| TiDB / YugabyteDB | Raft-replicated | All writes are Raft-quorum |


The pattern: modern distributed databases (CockroachDB, Spanner, TiDB, YugabyteDB) make every write Raft- or Paxos-quorum, so the read-after-write window collapses to "anything written through this session has a known HLC; reads on this session respect it." The latency cost is paid in exchange for not having the customer-deposit failure.


Older systems (PostgreSQL, MySQL, MongoDB) make sync optional, defaulting to async. Application code is responsible for routing or waiting.


## 5.11 Exercises


### Concept Check


**Q1.** A team uses asynchronous replication from primary to one follower for disaster recovery. The primary dies before a write has propagated. Walk through what the team observes and how recovery proceeds.


Hint
The write is lost. The team's options depend on how they detect the loss and what their RPO is.


**Answer:** The team observes:


(a) The application that issued the write received a success response, since async replication acks before propagation.
(b) The follower, when promoted, does not have the write.
(c) Any client that observed the write (read-your-writes, or downstream effects) now sees a state inconsistent with what it thought.


Recovery options:


- If the primary's disk is recoverable, replay the post-last-replicated portion of its log onto the new primary. This is what point-in-time-recovery tooling does; it requires the primary's WAL to be intact.
- If the disk is gone, the writes between the last replication checkpoint and the failure are permanently lost. The team must reconcile downstream effects (refund, retry, notify customers).
- The team's *Recovery Point Objective* (RPO) is the maximum allowed data loss in time. Async replication gives RPO = replication lag, which can be seconds to minutes. Sync replication gives RPO = 0.


The discipline: choose replication mode based on RPO requirements. For payment data, RPO = 0 (use sync or semi-sync). For analytics, RPO = minutes is fine (async with cheaper hardware).


**Q2.** Define the W + R > N rule for quorum systems. Why does it give intersection but not linearizability?


Hint
Intersection: any read overlaps with any committed write in at least one replica. Linearizability requires more: real-time ordering and no anomaly during concurrent operations.


**Answer:** $W + R > N$
Why this is not linearizability:


(a) **Mid-write reads**: a write that is in progress (the writer has contacted some replicas but not all $W$
(b) **Sloppy quorum**: when the primary replicas are unreachable, Dynamo's hinted handoff writes to non-primary replicas. The next read may go to the primary replicas (which never got the write) instead of the hint-holding replicas. The intersection is broken.


(c) **Concurrent conflicting writes**: two writers each satisfy $W$
The rule gives a useful weaker property (the read will observe the most recent fully-committed write if there is no concurrent activity) but not the full linearizability guarantee. Confusing these costs real engineers real data.


**Q3.** What is the difference between leader-based and leaderless replication? Give one production system that uses each.


Hint
Leader-based: one node sequences writes (PostgreSQL, MongoDB, CockroachDB). Leaderless: any node accepts writes (Cassandra, DynamoDB).


**Answer:** Leader-based: one node (per shard or per range) is the leader. All writes for that shard go to the leader, which orders them and propagates to followers. Failover requires elected of a new leader, which takes seconds. Examples: PostgreSQL, MongoDB replica sets, CockroachDB (per-range), Spanner (per-tablet).


Leaderless: any node accepts writes; the system relies on conflict resolution (LWW, siblings, CRDT) to converge concurrent writes. No failover needed because there is no designated leader to lose. Examples: Cassandra, DynamoDB, Riak.


Trade-offs: leader-based makes per-shard write ordering trivial (the leader orders) at the cost of failover unavailability windows. Leaderless makes failure transparent at the cost of more complex conflict resolution and weaker per-key ordering. Modern systems blur the line: Spanner is leader-based per-tablet but with low-overhead leader changes; Cassandra has lightweight transactions for the operations that need leader-like semantics.


**Q4.** A team configures their database with sync replication to one of three replicas, plus async to the other two. Identify the failure modes this exposes and the operational cost.


Hint
The sync replica is a hot dependency; its slowness affects all writes. If the sync replica is down, writes block.


**Answer:** Failure modes:


(a) **Slow sync replica blocks all writes.** A degraded disk, a noisy-neighbor, or a network blip on the sync replica adds to every write's latency. The system's write latency is bounded by this single node.


(b) **Sync replica unavailable blocks all writes.** If the sync replica is unreachable, the primary must either wait indefinitely or drop the sync requirement. PostgreSQL's `synchronous_commit` blocks; the operator must intervene to remove the standby from `synchronous_standby_names`.


(c) **Async replicas may be behind.** If the primary and sync replica both die, the surviving async replicas may have lost recent writes.


Operational cost:


- The sync replica needs to be on the *fastest* hardware and the most reliable network, since it is the critical-path dependency.
- Monitoring must distinguish sync-replica health from async-replica health; the operator's alert thresholds are different.
- Failover plans must specify: if sync replica dies, promote async (knowing some writes may be lost) or wait (knowing writes are blocked).


The modern Raft-quorum approach (CockroachDB, etc.) avoids this asymmetry: every write goes to a quorum (any 2 of 3, not a specific 1 of 3), so no single node is on the critical path. The cost is that writes always pay quorum latency, even when one specific replica would have been faster.


### Application Problems


**Q1.** Olamide's team is deciding between Postgres + read replicas (async) and CockroachDB for the Crescent payment system. List five questions they should answer before deciding, drawing from the PACELC framework of Chapter 2 and the replication trade-offs of this chapter.


Hint
RPO, RTO, read-after-write requirements, multi-region needs, operational maturity of the team.


**Answer:**


(a) **What is the RPO?** Async Postgres replication has RPO = replication lag (typically sub-second under normal load, minutes under stress). CockroachDB's Raft replication has RPO = 0 for committed writes. For payment data, RPO = 0 is usually a hard requirement.


(b) **What is the RTO?** Postgres failover (with Patroni or similar) is typically 30 seconds to a few minutes; CockroachDB has automatic per-range leadership transfer in seconds. If user-visible outage of payment processing is unacceptable, the difference matters.


(c) **What read-after-write guarantees does the application need?** If the customer dashboard must immediately reflect deposits, both systems can provide it (Postgres with read-from-primary; CockroachDB with HLC-aware reads), but each requires different application discipline.


(d) **Is the deployment multi-region?** Postgres can be made multi-region with logical replication, but the failure modes get complex; CockroachDB is designed multi-region from the start with consistent latency models. If Crescent will operate in three regions, CockroachDB is operationally cleaner.


(e) **What is the team's operational maturity?** A team that has run Postgres for a decade has decades of muscle memory for backup, restore, replication monitoring, and failover; CockroachDB is newer and the team needs to learn its specifics. The cost of getting a familiar system slightly wrong is often less than the cost of getting an unfamiliar system slightly wrong.


A sixth question worth asking: what is the cost? CockroachDB licensing and infrastructure overhead is higher than self-hosted Postgres. For a payment system at scale, the operational benefit usually justifies it; for a small startup, the cost may not.


**Q2.** A team is running Cassandra with N=3, W=2, R=2. They observe occasional read anomalies: a user updates their profile, then immediately reads it, and sees the old value. Diagnose this in terms of the quorum system and propose two fixes.


Hint
W=2 means the write hit 2 of 3 nodes. R=2 means the read hit 2 of 3 nodes. The intersection guarantees at least one common node, but the read may consult the common node before it has fully applied the write.


**Answer:** Diagnosis: with N=3, W=2, R=2, the intersection guarantees one common node between the writer's set and the reader's set. But:


(a) The write may have been acknowledged after 2 of 3 nodes ack'd, even before the third has applied. If the reader's 2 nodes are the third (not the writer's set) and one of the writer's set is offline at read time, the read may not see the write.


(b) Cassandra's "QUORUM" coordinator selects nodes opportunistically. The coordinator for the read may pick a different set than the coordinator for the write picked. Even if both quorums are valid, the specific overlap may not include a node with the up-to-date value if the writer's quorum was satisfied with the write only partially propagated.


(c) Read-repair runs asynchronously. The read may return the older value (because it was the majority among the contacted nodes at read time) and trigger a background repair, which makes subsequent reads correct but does not help this read.


Fixes:


(a) **Use lightweight transactions (LWT) for the profile update.** `UPDATE ... IF` clauses force a Paxos round, which is linearizable. Cost: 4-10x higher latency for the affected operation.


(b) **Use client-side LSN tracking with HLC**: track the write's timestamp; subsequent reads on the same session refuse to return data older than the write's timestamp. Cassandra does not support this natively; an application-level wrapper would. Or switch to CockroachDB/YugabyteDB which support this natively.


(c) **Route read-your-writes traffic to the primary replica**: if the application knows which node is the "primary" for a key (Cassandra has the concept of the natural replica order; the first in the order is often the writer's coordinator), route the read there for a window after the write. This is what Cassandra's "PER_REPLICA_DC" or similar coordinator-aware patterns achieve.


The general lesson: quorum read/write rules give intersection, not linearizability. Applications that need read-your-writes must implement it explicitly.


**Q3.** Implement read-your-writes in pseudocode for a system where the client tracks an HLC. Walk through what happens when the client reads from a follower that is behind the HLC.


Hint
Client tracks max-HLC-observed. Read requests carry "min HLC required." Server either waits, returns data at that HLC, or rejects.


**Answer:**


```
class Session:
    def __init__(self):
        self.max_hlc = (0, 0)

    def write(self, key, value):
        result = db.write(key, value)
        # Server returns the HLC at which the write committed.
        self.max_hlc = max(self.max_hlc, result.hlc)
        return result

    def read(self, key):
        # Request data at min HLC = self.max_hlc.
        result = db.read(key, min_hlc=self.max_hlc)
        # Server returns data and the HLC at which it was read.
        self.max_hlc = max(self.max_hlc, result.hlc)
        return result.value

# Server-side read handler:
def handle_read(key, min_hlc):
    while server.local_hlc &#x3C; min_hlc:
        # Wait for replication to catch up, or reject after timeout.
        sleep(1ms)
        if elapsed > timeout:
            raise StaleReplicaError
    return read_local(key, at_hlc=server.local_hlc)
```


What happens when the client reads from a follower behind the HLC: the follower's `local_hlc` is less than `min_hlc`. The handler either waits (until replication brings it up to date) or rejects (with a "stale replica" error). On rejection, the client either retries against a different replica or against the primary.


CockroachDB and YugabyteDB use a variant of this pattern. The HLC is propagated automatically as part of the SQL connection's session state; the application does not need to track it explicitly.


The cost: the wait-or-reject latency on the slow read path. The benefit: read-your-writes is automatic for any session, without per-application routing logic.


### Think Deeper


**Q1.** Defend or refute: "In 2026, all distributed databases should be Raft-quorum like CockroachDB. Async replication is a legacy anti-pattern."


**Discussion:** The defense: Raft-quorum gives RPO = 0 for committed writes, makes failover automatic, and prevents split-brain by construction. The latency cost is real but bounded; for most workloads it is acceptable.


The refutation: async replication is still right for many workloads. A logging pipeline where occasional loss is acceptable does not need RPO = 0. A read-heavy workload with infrequent writes can use async replication to a read replica without paying quorum cost. Aurora's design (writes go to a 6-replica storage layer with a 4-of-6 quorum) is a hybrid: writes are quorum-replicated for durability, but the read-from-replica path is async and the read replicas can be far away with no impact on write latency.


The synthesis: choose replication mode based on the operation's correctness requirement, not the system's default. Modern systems offer per-operation choices (Spanner's stale reads, CockroachDB's follower reads, MongoDB's write concerns). The discipline is to ask "what does this operation need?" rather than "what is the system default?"


A second consideration: Raft-quorum systems have a *write throughput ceiling* per range/shard set by the Raft round-trip cost. For workloads with extreme write throughput per key, async replication or batched approaches can outperform Raft. The trade is durability vs throughput; both are real costs.


**Q2.** An LLM, asked to implement "high-availability" replication, writes a system that uses asynchronous replication with no leader election and no quorum. Reads can go to any replica. Writes go to any replica and are propagated in the background. Identify three failure modes and explain why this is not actually high availability.


**Discussion:**


(a) **Split-brain writes.** Two writers can write conflicting values to different replicas. There is no coordinator to order them, no quorum to enforce intersection. The replicas diverge; the conflict resolution (if any) loses one of the writes silently.


(b) **No durability guarantee.** A write that has not yet propagated is lost if the receiving replica dies. The application received "OK" but the data is gone. This violates the application's reasonable expectation of "if you said OK, the data is safe."


(c) **Read divergence.** Two clients reading the same key from different replicas get different answers. Without conflict resolution, the answers may stay different forever.


Why this is not high availability: high availability is not just "the system answers requests." It is "the system answers requests *correctly*." A system that answers with stale or wrong data with high availability is delivering high *throughput of incorrect responses*, not high availability. The user experience is "the system is broken" even though no node is down.


The honest engineering definition: high availability is the conjunction of (i) the system is reachable, (ii) responses are correct under the system's stated consistency model. A system that gives up correctness for reachability is not "more available"; it has changed what "available" means in a way the application probably did not consent to.


A modern alternative that genuinely gives high availability with correctness: Raft-replicated per-range systems (CockroachDB) with multiple regions. The Raft quorum survives single-region loss; the leader can be re-elected in another region; writes resume within seconds. The consistency is preserved throughout. The cost is the latency floor of cross-region Raft, but the cost is paid in milliseconds per write, not in correctness.


## Chapter Summary


Replication serves durability, availability, and read scalability, in some combination. The choice between sync, async, semi-sync trades write latency for post-failover durability. The choice between leader-based and leaderless trades coordination cost for failover transparency. The quorum rule $W + R > N$
Read-after-write consistency is the most common application-level concern. The Crescent customer deposit failure is the canonical case. Modern systems address it with per-session HLC tracking (CockroachDB, YugabyteDB) or with primary-routing for affected sessions (PostgreSQL with application logic).


Chapter 6 takes the next step: replication across geographic regions. Speed-of-light bounds, datacenter topology (CLOS, leaf-spine), and the latency tax of going multi-region. The Spanner commit-wait of Chapter 3 reappears as a fundamental cost of consistent global replication; the alternatives (regional partitioning, follower reads, geo-DNS) are operational patterns to manage the cost without paying it on every operation.

© Socratopia — socratopia.app← PreviousReliable, Atomic, and Causal Broadcast as PrimitivesNext →Multi-Region Replication and Datacenter Networking Literacy•*That stale-balance deposit is fixable today with per-session HLC tracking in CockroachDB-style systems or primary-routing in PostgreSQL. Before your next replication design, want to map the five session guarantees onto your workload together?

Download FreeSocratopia · No reading required · No language barrier