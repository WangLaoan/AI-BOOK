# Chapter 9: Raft — The Implementation-Friendly Alternative


Anya Reddy joined Stratus DB two months ago. Her first project: pick a consensus library for the replication layer. She read the Paxos papers. She read the Megastore paper. She tried to implement single-decree Paxos in a weekend. She came in Monday morning and said: "I can't keep all of this in my head. There must be a better way."


Her tech lead handed her the Raft paper.


Raft, designed by Ongaro and Ousterhout and published in their 2014 paper "In Search of an Understandable Consensus Algorithm," was built with a specific goal: be at least as correct as Paxos, but be *understandable*. The abstract explicitly frames understandability as the primary contribution.


This chapter teaches Raft as Anya learned it: the three sub-problems (leader election, log replication, safety), the role of terms, the AppendEntries protocol, and why every new distributed-systems project in 2026 reaches for Raft first.


## 9.1 The Three Sub-Problems


Raft decomposes consensus into three orthogonal pieces:


(a) **Leader election**: choose one server to be the leader.
(b) **Log replication**: the leader accepts client requests, appends them to its log, and replicates them to followers.
(c) **Safety**: ensure that once a log entry is committed, it stays committed and no other server commits a conflicting entry at the same index.


The decomposition matters pedagogically: each piece can be understood (and tested) independently. Paxos's monolithic structure makes this harder; Raft's split is the central design decision.


## 9.2 Terms


Time in Raft is divided into *terms*. Each term has at most one leader. Terms are numbered with monotonically increasing integers. Every RPC message in Raft carries the sender's current term.


The term is Raft's analog of Paxos's ballot number. The rules:


- Each server stores `currentTerm` (its highest known term) on stable storage.
- Whenever a server sees a higher term in any RPC, it updates its own `currentTerm` and reverts to follower (if it was a leader or candidate).
- A server that sees a lower term in an RPC rejects the RPC with the higher current term in the response.


The "always defer to a higher term" rule prevents stale leaders from making decisions. An old leader that has been deposed but does not yet know it (perhaps it was paused or partitioned) discovers its outdated status as soon as it tries to communicate with any node that has seen the new term.


## 9.3 Leader Election


Each server starts as a *follower*. A follower expects regular heartbeats from a leader. If a follower goes too long without a heartbeat (the *election timeout*, typically randomized between 150 ms and 300 ms), it becomes a *candidate*.


A candidate:


1. Increments its `currentTerm`.
2. Votes for itself.
3. Resets its election timer.
4. Sends `RequestVote` RPCs to all other servers.


Each server, upon receiving `RequestVote`:


- If the candidate's term is lower than its own, rejects.
- If it has already voted in this term, rejects (each server votes at most once per term).
- If the candidate's log is at least as up-to-date as its own (more on this below), grants the vote.


A candidate that collects votes from a majority becomes leader. A leader's first action is to send heartbeats (empty `AppendEntries` RPCs) to all followers, asserting its leadership.


If two candidates split the vote (neither wins majority), both wait for the next election timeout and try again. The randomized timeout makes simultaneous re-elections statistically unlikely; after a few rounds, one candidate's timer fires significantly earlier and it wins.


### The "log up-to-date" rule


A candidate's log is considered "up-to-date" if either:


(a) The candidate's last log entry has a higher term than the voter's last entry, or
(b) Both have the same last-entry term, and the candidate's log is at least as long.


This rule ensures that the elected leader has all committed entries. If a candidate were elected with a shorter log than some committed entry, that entry could be "lost" (the leader would overwrite it). The up-to-date rule prevents this.


## 9.4 Log Replication — Workflow 4: Raft State-Machine Walkthrough


> **Workflow 4 (input → output)**: given a stream of client requests and an N-node Raft cluster, produce a replicated state machine where every committed entry survives any minority failure and every client request is applied exactly once (in the same order) on every replica. The mechanism is Raft's leader-election + AppendEntries + commit-on-majority. Variations: per-range Raft (CockroachDB) for horizontal scale; multi-Raft (TiKV) for many groups in parallel; learner nodes for catchup without affecting quorum. The skill being trained: implement (or operate) a system that maintains the safety property "committed entry at index i in term T stays at index i forever" through arbitrary leader changes and partitions.


The leader accepts client requests. For each request:


1. Append the entry to its local log.
2. Send `AppendEntries` RPCs to all followers in parallel, containing the new entry plus context (previous log index and term).
3. Once a majority of followers have replicated the entry, mark it as *committed* and apply it to the state machine.
4. Respond to the client.


The followers' `AppendEntries` handling:


- If the leader's term is lower than the follower's, reject.
- If the follower's log does not contain an entry at the previous-index with the previous-term, reject. This is the *consistency check*; it ensures the follower's log matches the leader's log up to that point.
- Otherwise, append the new entries (overwriting any conflicting ones), update the commit index, and respond success.


The consistency check is the heart of Raft's safety. By requiring the follower's log to match the leader's up to the point of the new append, Raft ensures the log grows as an *append-only*, *consistent* sequence across all replicas.


### What happens when a follower's log is behind


If the follower's log does not contain the previous-index entry (it is too short), or contains a different entry (the term mismatches), the follower rejects. The leader, on rejection, decrements its `nextIndex` for that follower and retries with the earlier entry. This continues until the leader finds a point where the follower's log matches, then appends all subsequent entries.


The bookkeeping: the leader maintains `nextIndex[follower]` (the next entry to send) and `matchIndex[follower]` (the highest entry known to be replicated on that follower). After a successful append, both advance.


## 9.5 Safety


Raft's safety property: if a leader has committed an entry at index $i$
The argument depends on three rules already stated:


(a) Each term has at most one leader (election majority).
(b) Each new leader has all committed entries (election restriction via the "log up-to-date" rule).
(c) Leaders never overwrite or delete their log entries.


Together: a committed entry at index $i$
### The "leader can only commit entries from its own term" subtlety


A subtle rule: a leader does *not* commit entries from previous terms directly by replicating them. It commits a previous-term entry only by replicating an entry from its own term (which has the side effect of committing the previous entries as well).


Why: without this rule, a corner case allows a committed entry to be later overwritten. The Raft paper's Figure 8 illustrates the case; the fix is the "current term only" commit rule. This is the one subtle safety condition in Raft; without it, the protocol is unsafe.


### Common Misconception


A common misreading of Raft: "the leader replicates and as soon as a majority ack, it's committed." Almost right, but with the previous-term-commit subtlety. The leader commits an entry by ensuring (a) a majority have replicated it and (b) an entry from the current term has also been replicated to a majority. The two conditions together prevent the Figure 8 issue.


In practice, this rarely matters because new leaders typically commit fresh entries quickly, but implementations must handle the corner case.


## 9.6 Log Compaction


Raft logs grow without bound. Production systems use snapshotting: periodically, the state machine's full state is written to a snapshot, and the log is truncated to the snapshot's index.


The snapshot includes:


- The full state machine state (e.g., the key-value store contents).
- The last index and term included in the snapshot.
- The current cluster configuration.


A follower whose log is too far behind to catch up via `AppendEntries` receives a snapshot via `InstallSnapshot` RPC. The follower replaces its state with the snapshot and resumes.


The operational consideration: snapshots must be consistent with the state machine. Many implementations have a bug where the snapshot is taken at one moment, but log entries committed during snapshot creation are not properly accounted for. The fix is careful coordination between the snapshot routine and the apply routine.


## 9.7 Cluster Membership Changes


Adding or removing servers from the Raft cluster is itself a configuration change that must go through consensus. The naive approach (suddenly change the configuration) is unsafe: two different "majorities" can briefly exist (one majority of the old configuration, one majority of the new), and they can elect different leaders.


Raft's solution: *joint consensus*. The transition from configuration $C_{old}$
This is one of the more complex parts of Raft and is often the source of implementation bugs. Simpler alternatives (single-server change at a time) are used in production etcd; the trade-off is more steps for the same logical change.


## 9.8 Why Raft Won


In 2026, Raft is the consensus choice for almost every new distributed system. Why:


- **Pedagogical clarity**: the three sub-problems are independent; engineers can learn one at a time.
- **Implementation-friendly**: explicit log structure, explicit role transitions, explicit state machine API.
- **Mature ecosystem**: etcd's Raft implementation (Go) is widely used; many language-specific implementations exist.
- **Operational tooling**: etcdctl, consul members, CockroachDB's raft visualizer. The protocol exposes enough state to be observable.
- **Community knowledge**: a generation of engineers learned Raft as their first consensus protocol; the knowledge base is broad.


Production users include: etcd, Consul, CockroachDB, TiKV, MongoDB (since 3.6), HashiCorp Vault, SpiceDB, NATS JetStream, RethinkDB (historically), and many internal company systems.


Paxos still wins in some niches: Google's infrastructure (Chubby, Spanner), specialized variants like EPaxos for high-throughput leaderless workloads, Flexible Paxos for tunable quorums. But for a fresh project in 2026, the default is Raft.


## 9.9 Anya's Decision


Anya picked the `tikv/raft-rs` library (Rust) for the Stratus DB replication layer. Her reasoning, captured in the design doc:


(a) **Maturity**: TiKV's Raft has been running in production for years, with the bugs found and fixed.
(b) **Language fit**: Stratus DB is Rust; raft-rs is native.
(c) **Operational tooling**: the library exposes the state machine, log, and configuration in a form Stratus's existing observability stack can ingest.
(d) **Membership change**: raft-rs implements single-server changes (the safer subset of Raft's joint consensus).


What she gave up: leaderless writes (which CRDTs or EPaxos could give); per-tablet performance tuning (which Spanner's Paxos-with-leases gives). For Stratus's use case (financial-grade durability, sub-100ms commits, three-region deployment), these trade-offs are right.


The pattern Anya followed is the 2026 standard: pick a mature Raft library, lean on its tooling, accept the operational defaults until you need to tune. The chapters ahead (Chapters 11-14) show how Stratus and CockroachDB build distributed databases on top of this Raft foundation.


## 9.10 Exercises


### Concept Check


**Q1.** Raft decomposes consensus into three sub-problems. Name them and state what each handles.


Hint
Leader election, log replication, safety.


**Answer:**


(a) **Leader election**: choose a single server to be the leader. Followers detect leader absence via heartbeat timeout and start elections. The randomized timeout reduces split-vote probability. The "log up-to-date" rule ensures elected leaders have all committed entries.


(b) **Log replication**: the leader accepts client requests, appends them to its log, and replicates to followers via `AppendEntries`. An entry is committed once a majority have replicated it. Followers apply committed entries to their state machine.


(c) **Safety**: ensure that once an entry is committed at a given index, no future leader will commit a different entry at the same index. The mechanism is the combination of election restriction (only candidates with up-to-date logs can win) and the leader's append-only log discipline.


**Q2.** What is a Raft "term" and how does it differ from a Paxos ballot?


Hint
Term is monotonically increasing; one leader per term; serves the same role as Paxos ballot.


**Answer:** A Raft term is a monotonically increasing integer that divides time. Each term begins with an election; at most one leader is elected per term. Every Raft RPC carries the sender's term, and any node seeing a higher term updates its own and reverts to follower.


Compared to Paxos ballots:


- Paxos ballot numbers are also monotonically increasing and total-ordered. The structural role (preventing stale proposals from being accepted) is similar.
- Paxos ballots can be created freely by any proposer at any time. Raft terms are created only by candidates starting elections, which makes Raft's term sequence more orderly.
- Paxos has no concept of "term" leader; Multi-Paxos has a leader, but the leader's role is not as tightly coupled to the ballot as Raft's leader is to the term.


The conceptual mapping: a Raft term corresponds to a Multi-Paxos "leader's tenure during which it runs a single Phase 1." The differences are mostly notational and ergonomic.


**Q3.** Why does Raft randomize the election timeout?


Hint
To reduce split votes when multiple followers' timers fire simultaneously.


**Answer:** If election timeouts were fixed at, say, 200 ms, all followers in a cluster would tend to fire their timers at roughly the same moment after a leader fails. Multiple followers would become candidates simultaneously, request votes simultaneously, and split the vote (none gets a majority). The cluster would re-attempt the election, and likely split again.


Randomizing the timeout (e.g., uniform random between 150 ms and 300 ms) makes simultaneous candidates statistically unlikely. After a few rounds, one follower's timer fires significantly earlier, and that follower wins the election before the others' timers fire.


The randomization is a small but important practical detail. Without it, Raft's leader election would frequently livelock under crash conditions. With it, leader election completes in expected time on the order of the maximum timeout (a few hundred milliseconds in production).


**Q4.** Describe the AppendEntries consistency check. What does it guarantee?


Hint
The follower must have the previous entry matching the leader's record before appending the new one.


**Answer:** When the leader sends `AppendEntries(term, prevLogIndex, prevLogTerm, entries, leaderCommit)`, the follower performs the consistency check:


(a) If `term &#x3C; currentTerm`, reject (the leader is stale).


(b) If the follower's log does not contain an entry at `prevLogIndex`, reject (the follower is too short).


(c) If the follower's log entry at `prevLogIndex` does not have term `prevLogTerm`, reject (the follower's log has diverged from the leader's at this point).


Otherwise, append the new entries (overwriting any conflicting subsequent entries), advance the commit index per `leaderCommit`, and reply success.


What this guarantees: after a successful `AppendEntries`, the follower's log matches the leader's log up to the new entries' end. The log structures across the cluster are kept consistent by this incremental check.


When the consistency check rejects, the leader decrements `nextIndex[follower]` and retries with an earlier entry. The leader and follower converge to a matching log prefix, then append all subsequent entries.


This protocol is the mechanism by which a lagging or partition-recovered follower catches up to the leader's log.


### Application Problems


**Q1.** Anya is implementing the Stratus DB replication layer. She has a 3-node Raft cluster. A follower has been partitioned from the cluster for 30 minutes; during that time, the cluster committed 1000 entries. The follower rejoins. Walk through how it catches up.


Hint
The leader detects the follower is behind via repeated AppendEntries rejections. It walks back nextIndex until it finds a match, then forward-appends. For very large gaps, InstallSnapshot may be used.


**Answer:** When the follower rejoins:


(a) The leader's next heartbeat (`AppendEntries` with `entries=[]`) reaches the follower. The leader's `nextIndex[follower]` is still pointing at the entry the leader was tracking before the partition.


(b) The follower's log lacks the entry at `prevLogIndex` (it is 1000 entries behind). The follower rejects.


(c) The leader receives the rejection. It decrements `nextIndex[follower]` and retries. This continues until `nextIndex` points at an entry the follower has.


For an efficient implementation, the rejection response includes the follower's last log index, so the leader can jump `nextIndex` to that value rather than decrementing one at a time.


(d) Once a match is found, the leader sends the next batch of entries (typically batched, dozens or hundreds at a time). The follower appends, advances its commit index per the leader's `leaderCommit`, and replies success.


(e) Batch by batch, the follower catches up to the current log end. With 1000 entries and a 50ms RTT, batching 100 entries per RPC, the catchup takes about 500 ms of network time plus disk write time on the follower.


If the gap is very large (e.g., the log has been truncated past the follower's last entry due to snapshotting), the leader sends an `InstallSnapshot` RPC. The follower replaces its state with the snapshot and resumes normal `AppendEntries`-based replication from the snapshot's end.


In production etcd / TiKV / Raft-based systems, this catchup is typically transparent and finishes within seconds for gaps of thousands of entries.


**Q2.** A Raft cluster has 5 nodes. During a network partition, 2 nodes are isolated from the other 3. Walk through what happens to each side and what the user-visible behavior is.


Hint
The majority side (3) can elect a leader and commit; the minority side (2) cannot.


**Answer:** During the partition:


*Majority side (3 nodes):*


(a) If the previous leader was on the majority side, it continues operating. Its heartbeats reach 2 of 3 nodes; it has majority for AppendEntries. Commits proceed normally.


(b) If the previous leader was on the minority side, the majority-side followers' timers fire (no heartbeats received). One becomes candidate, gets votes from 2 of 3 (majority), becomes leader. New commits proceed.


(c) Either way, the majority side continues serving writes and linearizable reads.


*Minority side (2 nodes):*


(a) If the previous leader is on the minority side, it tries to commit but cannot get majority (it has only itself plus possibly one other reachable node; total 2 of 5 needed 3). Writes block.


(b) If the previous leader was on the majority side, the minority-side followers wait for heartbeats. Their timers fire. One becomes candidate, requests votes from the other minority node. It gets 2 votes (self + other), but 2 &#x3C; 3, so it does not become leader. Re-election fails repeatedly.


(c) The minority side cannot serve writes. It can serve stale reads (the last-known committed entries) if the application accepts staleness; otherwise, reads also fail.


*User-visible:*


- Clients connected to the majority side: normal operation, no awareness of the partition.
- Clients connected to the minority side: writes fail with "no leader" or timeout; reads fail or return stale data.


*Recovery:*


- When the partition heals, the minority side's nodes discover the higher term in the majority side's heartbeats. They revert to follower, sync their logs to the majority's, and rejoin.
- No data loss; no inconsistency. The minority's pending writes were never committed and are abandoned.


**Q3.** Compare Raft's leader-based design to a leaderless approach (e.g., EPaxos, Cassandra LWT). What does Raft give up by having a single leader, and what does it gain?


Hint
Single leader is a bottleneck and a single point of failure for liveness; in exchange, the protocol is simpler and serializes ordering trivially.


**Answer:** Raft's leader-based design has a single leader at any time. All client requests go through the leader; followers replicate.


*What Raft gives up:*


(a) **Throughput ceiling**. The leader serializes all commits, so per-cluster throughput is bounded by the leader's processing capacity and the network bandwidth to followers. Sharding (multi-raft per range, as in CockroachDB) is the way around this.


(b) **Leader as bottleneck**. A slow or overloaded leader slows the entire cluster. Operators tune leader placement to avoid hot-spot issues.


(c) **Failover unavailability**. When a leader dies, the cluster pauses for an election (typically seconds). Leaderless protocols have no such window.


(d) **Geographic asymmetry**. A leader in one region means all writes pay round-trip to that region; clients in other regions see higher write latency. Leaderless protocols can let any region accept writes.


*What Raft gains:*


(a) **Simplicity**. Single leader serializes all writes; ordering is trivial. The protocol is much simpler than leaderless alternatives.


(b) **Implementation maturity**. Many production-quality Raft libraries exist; few leaderless equivalents.


(c) **Predictable performance**. The leader's behavior is predictable; latency and throughput characteristics are well-understood.


(d) **Operational tooling**. Almost all Raft-based systems have visibility tools (etcd's status, CockroachDB's raft inspector); leaderless protocols often lack similar tooling.


The trade-off: leader-based Raft is the right default for systems where simplicity and operational maturity outweigh the latency floor of leader-routing. Leaderless protocols win for very-high-throughput workloads where the leader bottleneck dominates, or for geo-distributed workloads where any-region-writes are required.


In 2026, the dominant pattern is multi-Raft: many Raft groups in parallel, each handling a shard. This combines Raft's per-group simplicity with horizontal scale-out. CockroachDB, TiKV, and YugabyteDB all use this pattern.


### Think Deeper


**Q1.** Defend or refute: "Raft's simplicity is a marketing claim; once you implement reconfiguration, snapshotting, and joint consensus, Raft is just as complex as Paxos."


**Discussion:** Defense: the core Raft protocol (leader election + AppendEntries + commit) is genuinely simpler than core Paxos (prepare + accept + multi-paxos optimization). A student can implement a working basic Raft in a weekend; basic Paxos takes longer. The pedagogical and code-readability gains are real.


Refutation: the full Raft implementation, including reconfiguration via joint consensus, snapshotting, leadership transfer, leader-step-down, pre-vote, learner nodes (for catchup without affecting quorum), and the various optimizations, is comparable in complexity to a full Multi-Paxos implementation. Diego Ongaro's PhD thesis is hundreds of pages; the etcd Raft implementation is thousands of lines.


The synthesis: Raft is simpler in the *base case* and the *common case*. The full feature set is comparable in complexity to full Paxos. But: the base-case simplicity matters because (a) most users do not need the full feature set, (b) understanding the base case is the prerequisite for understanding the full set, and (c) operational reasoning about Raft's behavior is easier because the base case is so clear.


A more honest claim: "Raft is simpler for the 80% of users who need the base case, and at parity with Paxos for the 20% who need the full feature set." This is sufficient to make Raft the right default for new systems.


**Q2.** An LLM is asked to "implement Raft for a distributed counter." The output is 300 lines of Python. Identify three structural bugs likely to be present in any LLM-generated Raft implementation, beyond the Paxos-equivalent bugs from Chapter 8.


**Discussion:** Beyond the persistence, ballot uniqueness, and quorum off-by-one bugs of Chapter 8:


(a) **Term-restart of vote count.** The vote-collection state must be cleared at the start of each new term. If the LLM caches vote counts across terms or fails to reset on term increase, the candidate may count stale votes.


(b) **Apply-on-leader-only confusion.** Entries are committed when a majority replicate; they are *applied* to the state machine after commit. Many LLM implementations apply on append rather than on commit, which causes uncommitted entries to be visible in the state machine and breaks safety on leader failure.


(c) **Previous-term-commit subtlety.** Raft's rule that a leader commits previous-term entries only by also committing a current-term entry is subtle. LLM implementations frequently miss this and commit previous-term entries directly, which violates safety in the Figure 8 corner case.


Three more (any of which causes silent safety violations):


(d) **AppendEntries consistency check off-by-one.** The check compares the follower's entry at `prevLogIndex` to `prevLogTerm`. Off-by-one in either index or term comparison causes inconsistent logs to remain inconsistent.


(e) **NextIndex back-tracking.** When `AppendEntries` is rejected, the leader must decrement `nextIndex` and retry. LLM implementations sometimes fail to decrement, causing infinite-loop retries that look like a hang.


(f) **Snapshotting race with apply.** The snapshot captures the state-machine state at some moment; concurrent apply must not modify the state during snapshotting. LLM implementations rarely coordinate this, producing inconsistent snapshots.


The pattern, as with Paxos: LLM-generated code matches the high-level description but misses the subtle invariants. The Raft paper's Figure 8 case is in the paper; LLM training has seen it. But translating "the leader must commit a current-term entry to commit previous-term entries" into correct code requires understanding the invariant deeply, which the model does not do.


The safest pattern in 2026: use a vetted Raft library (etcd's raft, raft-rs, hashicorp/raft); do not generate consensus code from scratch via LLM. Use generated code only for the application logic on top of the library.


## Chapter Summary


Raft is the consensus protocol of choice for new distributed systems in 2026. It decomposes consensus into three orthogonal sub-problems (leader election, log replication, safety) and provides a clean operational model based on terms, elections, and the AppendEntries consistency check.


Anya's choice for Stratus DB (use raft-rs, lean on the library's tooling, accept operational defaults) is the 2026 pattern. Most teams should not implement Raft from scratch; the mature libraries handle the edge cases (reconfiguration, snapshotting, leader transfer) that consume most of the implementation effort.


Raft trades a per-cluster throughput ceiling (the leader serializes writes) for simplicity and operational tooling. The multi-Raft pattern (many Raft groups in parallel, one per shard) restores horizontal scale-out. CockroachDB, TiKV, YugabyteDB, and others use this pattern in production.


Chapter 10 takes the next step beyond crash-failure consensus: what if some nodes lie? Byzantine fault tolerance (HotStuff, Narwhal-Bullshark, Tendermint) extends consensus to adversarial settings. The cost is higher (3f+1 replicas instead of 2f+1), but the threat model covers blockchain, untrusted clouds, and high-stakes financial systems. The chapter also covers Flexible Paxos (Heidi Howard's reconfiguration insight), which lets operators tune the consistency-availability trade-off beyond what fixed-quorum protocols allow.

© Socratopia — socratopia.app← PreviousPaxos — The OriginalNext →Beyond Classic Paxos — HotStuff, Narwhal-Bullshark, Flexible Quorums•*Anya ended up picking tikv/raft-rs for Stratus DB—the 2026 consensus is don't roll your own Raft. Want to read through her design doc together?

Download FreeSocratopia · No reading required · No language barrier