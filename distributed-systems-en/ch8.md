# Chapter 8: Paxos — The Original


In 1989, Leslie Lamport submitted a paper titled "The Part-Time Parliament" to ACM Transactions on Computer Systems. It described a fictional Greek island whose part-time legislators passed decrees through an elaborate ritual involving messengers, ledgers, and quorums. The paper was reviewed unfavorably (one reviewer suggested it was a joke), and Lamport withdrew it. He published it eventually in 1998.


The protocol described in the paper is Paxos, and it is the most influential consensus algorithm in the history of distributed systems. Google built Chubby (the basis of Spanner) on Paxos. ZooKeeper's ZAB is a Paxos variant. The protocol is famously hard to implement correctly; Lamport himself rewrote the explanation in 2001 as "Paxos Made Simple," and it is still hard.


This chapter teaches Paxos in the form it usually shows up: single-decree Paxos (agreeing on one value) and Multi-Paxos (agreeing on a sequence of values). The point is not to memorize the messages; it is to understand the structural invariants that make Paxos safe. Raft (Chapter 9) is easier to implement but follows the same skeleton.


## 8.1 The Setting


A set of $N$
- **Proposer**: tries to get a value chosen.
- **Acceptor**: votes on proposals; persists state across crashes.
- **Learner**: discovers and learns the chosen value.


A single process can play all three roles. The protocol works for any $N \ge 2f + 1$
The goal: choose a single value. The protocol must guarantee:


- **Validity**: only a proposed value can be chosen.
- **Agreement**: only one value is chosen (no two acceptors disagree on the chosen value once the protocol completes).
- **Termination**: with no failures and a stable leader, the protocol terminates.


## 8.2 Why the Naive Protocols Fail


Before Paxos, consider what a naive protocol might do.


**Naive Protocol 1**: a single designated proposer sends its value to all acceptors. All acceptors store the value. Done.


Problem: the proposer can crash before delivering to all acceptors. Some acceptors have the value; some do not. There is no agreement on what is chosen.


**Naive Protocol 2**: a single designated proposer sends its value; waits for majority of acks. Done.


Problem: the proposer can crash mid-protocol. The remaining acceptors do not know whether the proposer committed (sent acks to client) or aborted. A new proposer cannot know whether to propose a new value or to retry the old one.


**Naive Protocol 3**: any proposer can propose; acceptors accept the first proposal they see.


Problem: two proposers can each have their value accepted by a non-overlapping subset; no value has majority; no agreement.


Paxos solves all of these by introducing two phases (prepare, accept) and using *quorum intersection* plus *ballot numbers* to ensure that once a value is chosen, no other value can be chosen.


## 8.3 The Single-Decree Paxos Protocol


The protocol has two phases. Each phase has a request and a response.


### Phase 1: Prepare


A proposer that wants to propose a value picks a *ballot number* $b$
The proposer sends `PREPARE(b)` to every acceptor.


Each acceptor, upon receiving `PREPARE(b)`:


The promise commits the acceptor to: "I will not accept any proposal with ballot less than $b$
### Phase 2: Accept


The proposer collects `PROMISE` responses. If it receives promises from a majority of acceptors, it can proceed.


The proposer's value for the accept phase:


- If any of the received promises contained a non-null `accepted_value`, the proposer must pick the value from the promise with the *highest* `accepted_ballot`.
- Otherwise (all promises had null `accepted_value`), the proposer picks its own original value.


This is the safety property in action: any value already "in flight" (accepted by some acceptor) must be the value the new ballot proposes. The proposer cannot ignore prior accepted values; it must adopt them.


The proposer sends `ACCEPT(b, v)` to all acceptors.


Each acceptor, upon receiving `ACCEPT(b, v)`:


When the proposer collects `ACCEPTED` from a majority, the value $v$
### Learning


Once a value is chosen, learners must learn it. The simplest approach: when an acceptor accepts a value with majority support, it tells the learners. Optimizations exist (a designated learner; piggyback on protocol messages).


## 8.4 Why Paxos Is Safe


The safety argument has three parts.


**Part 1: ballot numbers are total-ordered.** Each ballot is unique and ballots are monotonically issued. The protocol's behavior depends only on ballot order, not on real time.


**Part 2: quorum intersection.** Any two majorities of $N$
**Part 3: the accept rule preserves prior decisions.** When a proposer sends `ACCEPT`, the value it proposes is constrained by Phase 1's responses. If any acceptor in the prepare quorum had accepted a prior value, the new value must match (it must adopt the highest-ballot value). This means: once a value has been chosen (accepted by a majority), any subsequent ballot's prepare phase will see that value in some response (by quorum intersection), and must propose it.


Together: once $v$
This is the agreement property: any chosen value remains the chosen value forever, regardless of how many later ballots run.


### Common Misconception


A common misconception is that Paxos elects a leader and the leader proposes values. Single-decree Paxos has no concept of leader. Any process can propose at any time; the protocol's safety holds even when multiple proposers run concurrently. The proposers may interfere with each other (cause restarts and termination delays), but they cannot violate safety.


Multi-Paxos (next section) introduces a leader for efficiency, but the leader is an optimization, not a safety requirement.


## 8.5 Multi-Paxos


Single-decree Paxos agrees on one value. State-machine replication needs a sequence of values (one per slot in the replicated log). The naive extension is to run an independent Paxos instance per slot, but the cost (two phases per slot) is high.


Multi-Paxos: elect a stable leader who runs Phase 1 once for an entire range of slots, then runs only Phase 2 for each subsequent slot.


The structure:


1. A would-be leader picks a high ballot number $b$
The leader runs Phase 1 (`PREPARE(b)`) for slots starting at the current log end.
2. Acceptors respond with their highest accepted value for each slot.
3. The leader determines the value for any "in-flight" slots (slots where someone had already accepted) and continues normally for fresh slots.
4. For each new value the leader wants to commit, it skips Phase 1 and just runs Phase 2 (`ACCEPT(b, v)`) for the next slot.


The optimization saves a round-trip per decision: instead of 2 round-trips (prepare + accept), there is 1 (accept). Phase 1 is amortized across many decisions.


Stable leadership is critical: if leadership changes frequently, Phase 1 must run each time, defeating the optimization. Modern systems (Spanner, etcd-via-Raft) have leadership-stability of minutes to hours, so the per-decision cost is one round-trip.


### Leader election in Multi-Paxos


The leader election is itself a Paxos instance (or a degenerate equivalent). When a process suspects the current leader is dead (heartbeat timeout), it starts a new ballot. If multiple processes start ballots simultaneously, they interfere, and the protocol may livelock until one ballot "wins" (gets phase 1 majority first).


The randomized timeout pattern (used in Raft) avoids livelock by randomizing the heartbeat timeout, making simultaneous election starts statistically unlikely.


## 8.6 Why Paxos Is Hard to Implement


Lamport's "Paxos Made Simple" paper is 14 pages. The actual implementations are thousands of lines. The gap is in the operational details:


- **Persistent state**: acceptors must persist $b_{max}$
**Reconfiguration**: changing the set of acceptors (adding or removing nodes) must itself be done via Paxos to avoid two competing configurations. The "joint consensus" protocol is subtle.
- **Snapshotting**: the log grows without bound; periodic snapshots truncate it. The snapshot must be consistent with the log state.
- **Stable storage discipline**: fsync after every accept; if you skip fsync, an acceptor can lose its accepted value and break safety.
- **Network partition handling**: if the leader is partitioned from a majority, the minority side cannot make progress. The leader must step down when it loses majority contact.
- **Multi-Paxos optimizations**: pipelining, batching, leader-lease leases — each has subtle interactions.


Google's Megastore paper (2011) and Spanner paper (2012) describe what production Paxos looks like; the level of detail is sobering. Implementations like libpaxos exist but are not widely used; most teams either use a higher-level system (Spanner, etcd) or implement Raft instead.


The folklore: "There are very few correct implementations of Paxos in the world." When Google migrated from Chubby (Paxos-based) to its successors, they preserved Paxos because the engineers had built deep expertise in operating it; new teams use Raft for the same reasons Diego Ongaro designed it.


## 8.7 The Paxos Family


Many protocols are "Paxos with extensions":


- **Fast Paxos**: skip Phase 1 in the common case; uses a larger quorum (3/4 instead of 1/2 + 1). Faster when uncontended; can be slower or unsafe under contention.
- **Generalized Paxos**: allows concurrent non-conflicting proposals to be ordered. Higher throughput for workloads with commutative operations.
- **Cheap Paxos**: separates "live" acceptors (active in the protocol) from "auxiliary" acceptors (consulted only during failures). Lower steady-state cost.
- **Egalitarian Paxos (EPaxos)**: leaderless; every replica can propose, and conflicts are resolved per-proposal. Higher throughput; more complex to reason about.
- **Flexible Paxos** (Heidi Howard's 2016 quorum flexibility work): generalizes the quorum requirement. The prepare quorum and accept quorum need only *intersect*, not both be majorities. This lets the system tune the trade-off (smaller accept quorums for faster commits).


Modern production systems mostly use Multi-Paxos with leader leases. The leader lease is an addition: the leader holds a time-bounded "lease" granted by the acceptors; while the lease holds, the leader can serve linearizable reads without consensus rounds (the lease guarantees no other leader exists during the lease window). Spanner and CockroachDB both use lease-based reads as a major performance optimization.


## 8.8 Worked Example


Three acceptors $A_1, A_2, A_3$
**Step 1**: Proposer sends `PREPARE(b=10)` to all three.


**Step 2**: All three acceptors have $b_{max} = 0$
**Step 3**: Proposer collects 3 promises (a majority). All accepted_value are null, so the proposer uses its own value $v = \text{"hello"}$
**Step 4**: Proposer sends `ACCEPT(b=10, v=\text{"hello"})` to all three.


**Step 5**: All three accept. They set accepted_ballot = 10, accepted_value = "hello", and respond `ACCEPTED(10, "hello")`.


**Step 6**: Proposer receives 3 accepted responses (majority). The value "hello" is now *chosen*.


Now suppose a second proposer (perhaps because the first crashed) starts a new ballot:


**Step 7**: Second proposer sends `PREPARE(b=20)`.


**Step 8**: Acceptors have $b_{max} = 10$
**Step 9**: Second proposer collects 3 promises. All carry the accepted value "hello" with ballot 10. By the accept rule, the second proposer must propose "hello" (the highest accepted ballot's value).


**Step 10**: Second proposer sends `ACCEPT(b=20, v="hello")`. Acceptors accept, updating their state.


The chosen value remains "hello." Any future ballot will also see "hello" in prepare responses (by quorum intersection) and will propose "hello." The protocol is safe.


If the second proposer had tried to propose a different value (e.g., "world"), it would have been forced by the protocol to propose "hello" instead. The proposer's "desire" does not override the safety invariant.


## 8.9 Exercises


### Concept Check


**Q1.** Describe Paxos Phase 1 (prepare) and Phase 2 (accept). What does each phase guarantee?


Hint
Phase 1: get permission to propose; learn any prior accepted values. Phase 2: propose and have a majority accept.


**Answer:**


*Phase 1 (Prepare):* The proposer picks a ballot number $b$
What Phase 1 guarantees: if the proposer receives promises from a majority, then no future proposal with ballot less than $b$
*Phase 2 (Accept):* The proposer picks a value (either the highest-ballot accepted value from Phase 1, or its own if no value was accepted) and sends `ACCEPT(b, v)` to all acceptors. Acceptors that have not promised a higher ballot accept.


What Phase 2 guarantees: if the proposer receives accepts from a majority, the value is *chosen*. By quorum intersection, any subsequent ballot's Phase 1 will see this accepted value (in the majority's promises) and will be forced to propose it.


Together, the two phases guarantee that once a value is chosen, all subsequent ballots will agree on it. This is the agreement property.


**Q2.** Why does the proposer in Phase 2 have to use the highest-ballot accepted value from Phase 1 responses, rather than its own original value?


Hint
If a previous ballot had accepted a value, that value might be chosen; the new proposer cannot overwrite it.


**Answer:** Suppose a previous ballot had partially accepted a value $v_{prev}$
If the new proposer ignores $v_{prev}$
The accept rule (proposer must adopt the highest-ballot accepted value seen in Phase 1) prevents this. Any value already accepted by some acceptor (even if not yet a majority) is "in flight" and might already be chosen. The new ballot must adopt it to avoid the safety violation.


Once the new ballot's Phase 2 completes with $v_{prev}$
**Q3.** What is Multi-Paxos and how does it improve on single-decree Paxos for state machine replication?


Hint
Single-decree Paxos agrees on one value; SMR needs a sequence. Multi-Paxos amortizes Phase 1 over many decisions.


**Answer:** Multi-Paxos extends single-decree Paxos to agree on a sequence of values (one per log slot), as needed for state-machine replication. The improvement: a stable leader runs Phase 1 once for many slots, then runs only Phase 2 per slot.


Specifically:


(a) A leader is elected (via a Paxos instance or an equivalent mechanism). The leader holds the role until it crashes or is suspected.


(b) The leader runs Phase 1 once at the start of its tenure for all future slots. This is the "prepare for slots [current_slot, infinity)" pattern.


(c) For each subsequent value to commit, the leader runs only Phase 2 (ACCEPT). Acceptors that promised the leader's ballot will accept.


The cost per decision is one round-trip (ACCEPT plus ACCEPTED) instead of two (PREPARE + PROMISE + ACCEPT + ACCEPTED). For a stable leader serving many decisions, the amortization is significant.


If leadership is unstable (frequent re-elections), each re-election costs a Phase 1. Practical Multi-Paxos systems aim for leadership stability of minutes to hours.


**Q4.** Why is Paxos famously hard to implement correctly? Name three operational concerns.


Hint
Persistent state, reconfiguration, snapshotting, fsync discipline, multi-paxos optimizations.


**Answer:** Paxos is hard for several operational reasons:


(a) **Persistent state discipline**: acceptors must persist $b_{max}$
(b) **Reconfiguration**: changing the set of acceptors (adding or removing nodes) cannot be done casually because two different configurations could each form a "majority" with no overlap. The standard solution is "joint consensus" or "alpha-paxos" patterns, but implementing these correctly is subtle.


(c) **Snapshotting and log truncation**: the Paxos log grows without bound; production systems must snapshot the state machine and truncate the log. The snapshot must be consistent with the log state at the snapshot point; truncating too aggressively can leave a recovering replica without enough log to catch up.


Three more (any of which has caused production failures):


(d) **Stable leadership maintenance**: Multi-Paxos relies on stable leadership; if leadership churns due to network instability, every churn costs a Phase 1 round and may pause the cluster.


(e) **Read consistency**: serving linearizable reads requires either a consensus round (slow) or a lease-based shortcut (faster, but the lease implementation is delicate).


(f) **Membership change during outage**: removing a failed node during a partition is dangerous; the partition may heal and the "removed" node may resurface, leading to a configuration discrepancy.


The cumulative effect: Paxos implementations are typically thousands of lines of careful code. Bugs in any of the above can cause silent safety violations that surface as data corruption months later. The folk wisdom that "there are few correct Paxos implementations" is not hyperbole.


### Application Problems


**Q1.** A team is implementing single-decree Paxos for a leader-election service. They have 5 acceptors. Walk through a scenario where two proposers (A and B) start ballots concurrently. Trace the protocol to show that exactly one value is eventually chosen.


Hint
The proposer with the higher ballot wins. The other proposer's prepare or accept fails, and it must retry with a higher ballot.


**Answer:** Setup: 5 acceptors. Proposer A wants to propose value "Anya"; Proposer B wants to propose "Olamide".


**Concurrent prepare:**


- A sends `PREPARE(b=10)` to all 5.
- B sends `PREPARE(b=20)` to all 5.


Assume B's prepare reaches acceptors before A's at acceptors 1, 2, 3 (network races). Acceptors 1, 2, 3 set $b_{max} = 20$
A's situation: A has 2 promises (from acceptors 4, 5 only) at ballot 10. A is short of majority (needs 3).


B's situation: B has 5 promises at ballot 20.


**B's accept:**


- B sends `ACCEPT(20, "Olamide")` to all 5.
- All 5 accept. B receives 5 acceptedmessages. Value "Olamide" is chosen.


**A's retry:**


- A's prepare(10) failed (only 2 promises). A picks a higher ballot, say 30.
- A sends `PREPARE(b=30)`.
- All 5 acceptors have $b_{max} = 20$
A receives majority promises. By the accept rule, A must propose "Olamide" (the value from the highest accepted_ballot).
- A sends `ACCEPT(30, "Olamide")`. All 5 accept (they already have "Olamide" at ballot 20; updating to ballot 30 with the same value).
- A "chose" "Olamide" — but the value was already chosen at ballot 20.


The system has converged on a single value, "Olamide." A's original desire to propose "Anya" was overridden by the safety rule.


**Q2.** A Multi-Paxos cluster has 5 nodes. The current leader's network connection to 3 of the 4 other nodes degrades; only one peer remains reachable. What does the cluster do?


Hint
The leader can no longer get majority for accepts. Followers' election timers fire. A new leader is elected on the majority side.


**Answer:** The current leader can no longer get majority for accept messages (it can only reach 1 other node; a majority requires 3 of 5). New accepts time out. The leader cannot commit.


Meanwhile, the 3 unreachable followers no longer receive heartbeats from the leader. Their election timers fire (typically after a few hundred milliseconds to seconds). One of them starts a new ballot (prepare with a higher ballot number).


The new ballot's prepare reaches the majority side (the 3 unreachable followers can communicate with each other). The 3 acceptors on the majority side promise. The new leader has 3 promises (majority).


The new leader runs Phase 1 over the in-flight log slots, learns of any partially-committed values, and runs Phase 2 to complete them.


The old leader on the minority side is "isolated": it cannot commit, cannot get accepts. Its state remains valid (safety is preserved), but it makes no progress. When the network heals and the old leader rejoins, it discovers a higher ballot in use, steps down, and becomes a follower.


The result: brief unavailability (during the election, typically seconds), then resumed service from the new leader on the majority side. No safety violation; the worst case is the brief pause.


**Q3.** Compare Paxos to a 2-phase commit (2PC). Both have two phases. What is fundamentally different about how they handle coordinator failure?


Hint
2PC has one coordinator; if it crashes, participants block. Paxos has multiple proposers; if one crashes, another can take over.


**Answer:** Both protocols have two phases. The structural difference is in how each handles the failure of the coordinator/proposer.


*2PC structure*: one coordinator sends PREPARE (or VOTE_REQUEST) to all participants. If all participants vote yes, the coordinator sends COMMIT. If any vote no, the coordinator sends ABORT. The coordinator is the single decision-maker.


*2PC failure*: if the coordinator crashes after PREPARE but before sending COMMIT/ABORT, participants are blocked. They have voted yes (and hold locks) but do not know the coordinator's decision. They cannot decide unilaterally because the coordinator might have committed (informed downstream clients) before crashing.


*Paxos structure*: any proposer can propose. The protocol's safety holds even if multiple proposers run concurrently. A new proposer can take over by picking a higher ballot number.


*Paxos failure*: if a proposer crashes mid-protocol, another proposer can take over by picking a higher ballot. The new proposer's Phase 1 learns what (if anything) was accepted, and either completes the previous proposal or starts fresh. No participant is blocked indefinitely.


The structural advantage: Paxos has no single point of failure for liveness. Any process can be the proposer; failure of any single process does not block the system (provided a majority survives).


2PC's blocking failure mode is why it is not used as a general consensus primitive. Practical 2PC implementations replicate the coordinator state via Paxos (or Raft), so the coordinator's state is recoverable after coordinator failure. This is the Spanner pattern (Chapter 13): 2PC for the cross-shard transaction, Paxos within each shard for the per-shard durability.


### Think Deeper


**Q1.** Defend or refute: "In 2026, Paxos is obsolete. Raft is just as good, simpler, and what every new system should use."


**Discussion:** Defense: Raft was explicitly designed by Ongaro and Ousterhout — as described in their 2014 paper "In Search of an Understandable Consensus Algorithm" — to be more understandable than Paxos while providing the same safety guarantees. Most new distributed systems (etcd, Consul, TiKV, CockroachDB, SpiceDB) use Raft. Diego Ongaro's thesis ("Designing for Understandability") explicitly targets Paxos's complexity. From a fresh-team perspective, Raft is the right default.


Refutation: Paxos has properties that Raft does not, depending on the variant. EPaxos (Egalitarian Paxos) is leaderless; for workloads with very low contention, it has higher throughput than Raft's leader-bottleneck design. Flexible Paxos lets the operator tune the quorum sizes, which Raft does not. Google's Chubby and Spanner are Paxos-based and have decades of production scar tissue baked in.


The synthesis: for new general-purpose systems, Raft is the right choice in 2026. The implementation cost is lower; the operational ergonomics are better. For specialized systems (very low contention, very high throughput, unusual fault models), Paxos variants may still be worth the implementation complexity. The "Paxos vs Raft" debate is largely settled in favor of Raft for the common case, with Paxos surviving in the niches where its variants give real advantages.


A second consideration: ZooKeeper's ZAB (atomic broadcast) is a Paxos variant, and a large fraction of production infrastructure depends on ZooKeeper. So Paxos is operationally alive even in systems that do not advertise themselves as "using Paxos." The protocol family is more present than naive name-matching suggests.


**Q2.** An LLM is asked to implement Paxos in Python and produces 200 lines of code. Without running it, identify three classes of bugs that are likely to be in any LLM-generated Paxos implementation.


**Discussion:**


(a) **Persistence omissions.** Acceptor state ($b_{max}$
(b) **Ballot uniqueness.** Ballot numbers must be unique across all proposers and monotonically increasing per-proposer. LLM code often uses a simple counter without proposer-ID disambiguation, so two proposers can use the same ballot, breaking the protocol's "highest accepted ballot" tie-breaking.


(c) **Quorum off-by-one.** The majority of $N$
Three more (any of which causes silent safety violations):


(d) **Phase 2 value selection.** The accept rule (proposer must propose the highest-accepted-ballot value from Phase 1 responses) is the central safety invariant. LLM code often uses its own value unconditionally, which violates safety the moment a proposer crashes mid-protocol.


(e) **Reconfiguration.** Adding or removing nodes requires careful protocol-level coordination. LLM-generated code typically does not implement reconfiguration at all, or does so naively in a way that allows split-brain.


(f) **Network framing.** Paxos messages must be reliably matched to the correct proposer/ballot/acceptor. LLM code often uses simple HTTP without idempotency, so retried messages can be processed twice, corrupting acceptor state.


The deeper observation: Paxos is the worst-case category for LLM-generated code. The safety properties are not visible in any single test run; they require adversarial scheduling (failures at specific moments) to reveal. An LLM that has been trained on Paxos descriptions but not on Paxos implementations will produce code that looks right and is silently unsafe. This is the central lesson of Chapter 27: distributed code requires reasoning that LLMs do not currently do well.


## Chapter Summary


Paxos is the canonical consensus protocol, introduced by Lamport in 1989. Single-decree Paxos agrees on one value via two phases (prepare, accept) plus quorum intersection. The safety property is preserved by the rule that any proposer's accept must propose the highest-accepted value from prepare responses; this ensures once a value is chosen, all subsequent ballots will propose it.


Multi-Paxos extends single-decree to a sequence by electing a stable leader and amortizing Phase 1 over many decisions. The per-decision cost in steady state is one round-trip.


Paxos is notoriously hard to implement: persistence discipline, ballot uniqueness, quorum off-by-one, reconfiguration, snapshotting. Spanner and Megastore are the canonical production implementations. The reading list in Appendix A includes the original 1998 paper, the 2001 "Paxos Made Simple" rewrite, and Lampson's "How to Build a Highly Available System Using Consensus" for the operational view.


Chapter 9 takes Raft, which Ongaro and Ousterhout designed in 2014 to be more understandable than Paxos. Raft uses the same skeleton (quorum + leader + persistent state) but in a form that is easier to teach, easier to implement, and easier to reason about operationally. It is the consensus protocol of choice for new systems in 2026.

© Socratopia — socratopia.app← PreviousWhy Consensus Is HardNext →Raft — The Implementation-Friendly Alternative•*Paxos is the worst-case category for LLM-generated code: looks right, silently unsafe. Next chapter Raft takes the same skeleton and makes it teachable—want to walk through it together?

Download FreeSocratopia · No reading required · No language barrier