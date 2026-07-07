# Chapter 3: Time, Order, and the Lying Clocks


An LLM, asked to write a chat-message ordering function, produces:


```
def display_in_order(messages):
    return sorted(messages, key=lambda m: m.timestamp)
```


> Illustrative pseudocode; the bug is structural (the wrong primitive), not syntactic.


The function is short. It looks right. It will, in production, occasionally display a reply before the message it replies to. This chapter is about why, and what the working alternatives are.


The hard truth: there is no global "now" in a distributed system. When two events happen on two machines and you want to know which came first, the timestamp on each event tells you a story that may or may not match reality. The story comes from a clock, and the clock is lying to you in a specific, structured way that you can defend against if you understand it.


## 3.1 NTP and Why It Is Not Enough


NTP (Network Time Protocol) is the mechanism that keeps machine clocks roughly synchronized. NTP works by querying a small set of time servers, measuring round-trip latency, and slewing the local clock toward the consensus.


On a healthy LAN with a Stratum-2 NTP server nearby, machines stay synchronized to within a few milliseconds. On a wide-area network or a noisy link, the bound is closer to tens of milliseconds. On a machine whose NTP daemon has failed silently (the daemon is not running, the configuration is wrong, the upstream server is unreachable), the local clock drifts at the hardware's rate, which on a typical server is on the order of seconds per day.


The implications are subtle. NTP gives you bounded *expected* drift; it does not give you bounded *guaranteed* drift unless you actively measure and react. A server with NTP misconfigured for a week can be many seconds off its peers, while still serving requests as if healthy.


Two more sharp edges:


- **NTP can move time backward.** When a large drift is detected, NTP can step the clock backward by hundreds of milliseconds in one jump. Code that measures duration with `t2 - t1` where `t1` is from before the step and `t2` is from after will return a negative duration.
- **Leap seconds.** Once every few years, UTC inserts a leap second. Different systems handle it differently (smear, step, repeat). The Cloudflare 2017 leap-second incident is the canonical case study; their DNS service experienced negative durations that propagated into a sort comparison, causing data structures to break.


The disciplined practice in modern distributed systems is to assume clock skew can be up to a known bound (typically configured at 250 ms or 500 ms in production systems), to monitor for NTP health, and to never write code that depends on `wall_clock_a &#x3C; wall_clock_b` for ordering events from different machines.


### Monotonic clocks


A separate clock, the *monotonic* clock, is the right tool for measuring duration on a single machine. Monotonic clocks never go backward (they are not adjusted by NTP) and never jump forward. They are not tied to wall-clock time; their values are meaningful only as differences. Most modern languages expose both: in Python `time.time()` is wall, `time.monotonic()` is monotonic; in Go `time.Now()` returns a value that carries both internally.


The rule: any code that measures "how long did X take" should use monotonic time. Any code that records "when did X happen" must use wall time but recognize the limits.


## 3.2 Happens-Before


The classical paper here is Leslie Lamport's "Time, Clocks, and the Ordering of Events in a Distributed System" (1978), which is required reading. The key insight is that ordering events in a distributed system does not require synchronized clocks. It requires only the *happens-before* relation, written $a \to b$


Two events that do not satisfy any of the three rules are *concurrent*, written $a \parallel b$
The happens-before relation is a *partial order*. Some events have a definite order (one causally precedes the other); some events do not (they are concurrent and any order is equally valid).


### Why this is the right primitive


The chat-message ordering problem at the start of the chapter is, in happens-before terms: a reply is by construction sent *after* its sender saw the message being replied to. The sending of the reply happens-after the receipt of the original. If we order events by a structure that respects happens-before, the reply is guaranteed to appear after the original, regardless of the wall-clock timestamps.


Wall-clock timestamps do not respect happens-before. Two machines whose clocks differ by 100 ms can produce a wall-clock ordering where the reply has the earlier timestamp. Happens-before is the structure the system must preserve; wall-clock time is a lossy proxy.


## 3.3 Lamport Timestamps — Workflow 1: Logical-Clock Implementation


> **Workflow 1 (input → output)**: given a sequence of local + send + receive events across N processes, produce per-event timestamps that respect happens-before. This section walks Lamport timestamps; §3.4 extends to vector clocks (which also detect concurrency); §3.5 extends to HLC (which stays close to wall time). The workflow's *output* — happens-before-respecting timestamps — is the same across all three; the *cost* and *detection power* differ. Variations: choose Lamport for log ordering at small cost; vector for concurrency detection in CRDTs; HLC for system-wide timestamps that double as debugging aids.


The first algorithm Lamport proposed assigns each event a single integer in a way that respects happens-before. Each process $p$


The guarantee: if $a \to b$
The converse does not hold. $L(a) &#x3C; L(b)$
### Worked example


Three processes $P_1, P_2, P_3$
| Step | Process | Event | Local counter after |
|---|---|---|---|
| 1 | $P_1$
local event a | 1 |
| 2 | $P_1$
send msg m to $P_2$
2 |
| 3 | $P_3$
local event x | 1 |
| 4 | $P_2$
receive m |
| 5 | $P_2$
send msg n to $P_3$
4 |
| 6 | $P_3$
receive n |


Event a has Lamport timestamp 1; event x has timestamp 1. They are concurrent (no happens-before chain links them). The Lamport timestamps are equal; we cannot order them, but a total-order extension (breaking ties by process ID) would put $a &#x3C; x$
The receive of n on $P_3$
## 3.4 Vector Clocks


Lamport timestamps preserve order but lose the ability to detect concurrency. Vector clocks, introduced by Fidge and Mattern independently in 1988, fix this at the cost of more space.


Each process $p$


The guarantee: $a \to b$
### Worked example


Three processes, same sequence of events as before:


| Step | Process | Event | Vector after |
|---|---|---|---|
| 1 | $P_1$
a |
| 2 |
| 3 | $P_3$
x |
| 4 | $P_2$
recv m |
| 5 |
| 6 | $P_3$
recv n |


Now we can detect concurrency. $V(a) = [1, 0, 0]$
### The cost


Vector clocks scale with the number of processes. A 10-node system has 10-entry vectors; a 1000-node system has 1000-entry vectors per message. For long-lived systems with many ephemeral nodes (microservice meshes with auto-scaled pods), the vector grows unbounded unless you garbage-collect old entries, which has its own correctness considerations.


In practice, full vector clocks are used in CRDT-style systems (Chapter 16) at small N. Riak used dotted version vectors. Modern systems often use the hybrid alternative below.


### Common Misconception


A common confusion: vector clocks "tell you what time it is." They do not. Vector clocks are a structure for reasoning about *order*; they have no relationship to wall-clock time. The vector $[2, 2, 2]$
## 3.5 Hybrid Logical Clocks (HLC)


Vector clocks scale poorly; wall-clock timestamps lie. Hybrid Logical Clocks, introduced by Kulkarni, Demirbas, Madappa, Avva, and Leone in their 2014 HLC paper, combine the two: a wall-clock-ish component for closeness to physical time, and a logical-counter component for ordering events within the same wall-clock instant.


An HLC at process $p$


The four cases are exhaustive and disjoint: $l'$
**Why exactly these four cases?** The receive event is a synthesis of three pieces of information about the present moment: what $p$


This is why the rule has four cases and not three or five: each corresponds to one of the three possible "winners" of the max, plus the special merge case when two are tied.


The key invariants are:


### Why HLC is the modern default


HLC has three properties that make it the right primitive for most 2026 distributed systems:


- **Constant size**: each HLC is a pair (l, c), unlike vector clocks which scale with N.
- **Respects happens-before**: like Lamport clocks but with the bonus of staying close to wall time.
- **Close to wall-clock time**: useful for human debugging, log correlation, and reasoning about durations.


CockroachDB, YugabyteDB, MongoDB (since 3.6), and several others use HLC as the basis for transaction timestamps. HLC is the answer to "how do we get TrueTime-like behavior without GPS atomic clocks in every datacenter?"


### Worked example


Three processes; assume their wall clocks are within 10 ms of each other.


| Step | Process | Wall now | HLC after |
|---|---|---|---|
| 1 | $P_1$
100 | (100, 0) |
| 2 | $P_1$
100 (same ms) | (100, 1) — local event same ms |
| 3 | $P_1$
100, send to $P_2$
(100, 1) |
| 4 |
| 5 | $P_3$
105, local event | (105, 0) |


$P_2$
## 3.6 TrueTime


Google's Spanner takes a different approach: rather than tolerating clock skew, eliminate it via hardware. The TrueTime API (described in the 2012 Spanner paper) exposes time as an *interval*: every call to `TT.now()` returns a pair `[earliest, latest]` such that the true wall-clock time is guaranteed to be in the interval.


Spanner achieves this with GPS receivers and atomic clocks in every datacenter, plus a software layer that monitors and reports the uncertainty. Typical TrueTime uncertainty is on the order of 1 to 7 milliseconds.


### The commit-wait protocol


Spanner uses TrueTime to assign a commit timestamp to every transaction such that the timestamp is guaranteed to be greater than any committed transaction in the system's past. The protocol:


1. Pick a commit timestamp $s = TT.now().latest$
**Wait** until $TT.now().earliest > s$
Apply the transaction.


The wait is typically 7 ms or less. This 7 ms is paid on every Spanner write transaction. It is the cost of linearizable global timestamps without requiring all nodes to coordinate their clock readings.


### Why TrueTime is rare outside Google


TrueTime requires GPS plus atomic clocks plus a software stack and operational discipline. Most companies do not have GPS in their datacenters. Cloud providers like AWS do offer Amazon Time Sync Service with GPS-backed clocks, but the uncertainty is wider and the API is less crisp. AWS's TimeSync clock-bound (introduced for clock-bound-aware applications) is the closest commercial equivalent.


The HLC path described in §3.5 is what most non-Google systems take. CockroachDB explicitly chose HLC plus a configured max-clock-skew bound (default 500 ms) as the "TrueTime alternative for the rest of us." Spanner's commit-wait of 7 ms becomes CockroachDB's larger uncertainty window, which is paid as transaction restart cost rather than commit-wait, but the spirit is similar: bound the clock skew, then design protocols that tolerate it.


### Common Misconception


A common belief: "If I run NTP and stay within 10 ms of my peers, I have TrueTime." No. TrueTime has two properties NTP does not: (a) the uncertainty is *known* and bounded at every call, not assumed, and (b) the protocol *waits out* the uncertainty rather than ignoring it. NTP gives you "probably within 10 ms"; TrueTime gives you "the true time is provably in `[earliest, latest]`." The difference is the difference between a system that occasionally has linearizability violations and a system that never does.


## 3.7 Putting It Together: Ordering in a Distributed Database


Modern distributed databases use one of three patterns for transaction ordering:


| System | Ordering primitive | What it costs |
|---|---|---|
| Spanner | TrueTime + commit-wait | 7 ms per write transaction + GPS atomic-clock infrastructure |
| CockroachDB / YugabyteDB / TiDB | HLC + max-clock-skew window | Transaction restarts when reads observe writes from "the future" (within the skew window) |
| Calvin / FaunaDB | Deterministic ordering by sequencer | Latency to the sequencer; no clocks involved |


The right choice depends on your operational footprint. If you have GPS in your datacenters (or use a cloud provider that does), TrueTime-style is the cleanest. If not, HLC plus a known skew bound is the practical default. If you can tolerate the architectural overhead of a sequencer (a single point that orders transactions), Calvin's approach removes the clock dependency entirely. Chapter 13 returns to all three in transaction depth.


## 3.8 Back to the Chat Application


The chat-message function at the start of the chapter has three fixes, in increasing order of correctness.


**Fix 1**: use HLC timestamps from the message-sending server. If all messages go through one server, the server's HLC orders them correctly. If messages go through different servers (regional sharding), the HLCs respect happens-before *if* the system propagates HLCs on any cross-server interaction (e.g., a reply carries the HLC of the original message).


**Fix 2**: use vector clocks per chat-room. The vector is small (one entry per participant in the room) and gives precise concurrency detection. Two messages sent concurrently can be displayed in either order; a reply is guaranteed to appear after its parent.


**Fix 3** (rigorous): treat the chat as a CRDT (Chapter 16). Each message is an op with a unique ID and a list of dependencies (the message IDs visible to the sender at send time). The display order is any topological sort of the dependency graph. This is what Yjs and Automerge do internally.


The LLM's original `sorted(messages, key=lambda m: m.timestamp)` is wrong because it uses wall-clock time as a proxy for happens-before. Any of the three fixes makes the function correct. The fix you choose depends on your operational tolerance and the consistency you need.


## 3.9 Exercises


### Concept Check


**Q1.** State Lamport's happens-before relation. Give one example of two events that are causally ordered and one example of two events that are concurrent.


Hint
Three rules: same-process ordering, message send-then-receive, transitivity. Concurrency is the absence of all three.


**Answer:** Happens-before, $a \to b$
Causally ordered example: process $P_1$
Concurrent example: process $P_1$
**Q2.** Two events have Lamport timestamps 5 and 7. What can you conclude about their causal relationship?


Hint
Lamport timestamps preserve happens-before in one direction but not the other.


**Answer:** Almost nothing. Lamport timestamps satisfy: if $a \to b$
This is why Lamport timestamps are useful for producing a total-order extension of happens-before (which is useful for log ordering, for instance) but not for *detecting* concurrency. To detect concurrency you need vector clocks.


**Q3.** Process $P_3$

Hint
Receive rule: max element-wise, then increment own entry.


**Answer:** First, take element-wise max: $[\max(3,4), \max(5,4), \max(2,2)] = [4, 5, 2]$
The send event had $V_m = [4, 4, 2]$
This is the kind of analysis that distinguishes vector clocks from Lamport: we can detect that the two events were concurrent rather than causally related.


**Q4.** An HLC at process $P$

Hint
HLC receive rule (§3.5): $l'$

**Answer:** Apply the §3.5 four-case rule.


$l' = \max(l_p, l_m, t) = \max(100, 105, 102) = 105$
Compare which value contributed: $l' = 105 = l_m$
The new HLC is $(105, 2)$
The HLC stays close to wall-clock time (105 is only 3 ms ahead of the wall-clock 102) and respects happens-before: the receive HLC $(105, 2)$
### Application Problems


**Q1.** A team running Cassandra at 100,000 writes per second across three datacenters notices that occasionally a "last write wins" tombstone resurrects a deleted record. Diagnose this in terms of the clock-skew issue and recommend a fix.


Hint
Cassandra's LWW relies on per-write wall-clock timestamps. What happens if a delete is stamped earlier than a subsequent write because of clock skew?


**Answer:** Cassandra's default conflict resolution is last-write-wins (LWW) based on wall-clock timestamps assigned at the coordinator node. If a delete is processed by a coordinator whose clock is behind, the delete is stamped with an earlier timestamp than a subsequent write at a coordinator whose clock is ahead. When the delete and the write reach a replica, the replica sees write-timestamp > delete-timestamp and keeps the write, effectively undeleting the record.


This is the classical Cassandra "resurrected delete" failure mode, well-documented in Jepsen analyses. The fixes:


- Ensure tight NTP discipline; alert on NTP drift exceeding a small bound (10 to 50 ms). This makes the failure rarer but does not eliminate it.
- Use server-side timestamps with `USING TIMESTAMP` only when you have a reliable monotonic source.
- For data where the resurrection is unacceptable, use lightweight transactions (LWT) with `IF` clauses; LWT uses Paxos and provides linearizable semantics. Cost: order-of-magnitude latency increase per operation.
- Move to a system with HLC-based MVCC (CockroachDB, YugabyteDB) where the conflict resolution does not depend on wall clocks.


For this specific workload (100k writes/s across three DCs), LWT on every write is probably too expensive; the practical answer is either tight NTP discipline plus monitoring for the symptom, or migration to a system whose write path does not depend on wall clocks for correctness.


**Q2.** A new engineer implements vector clocks for a 10,000-node microservice system. The vectors grow to 10,000 entries per message. The bandwidth cost is unacceptable. Propose two alternative approaches and discuss the trade-offs.


Hint
HLC scales constantly. Dotted version vectors compress sparse vectors. Per-session or per-tenant vectors work if the cross-tenant interactions are rare.


**Answer:** Two alternative approaches:


(a) HLC. Replace vector clocks with HLCs. Each message carries a single pair $(l, c)$
(b) Per-tenant or per-session vector. If the cross-microservice interactions cluster by tenant (each request belongs to one tenant, and the tenant's data does not interact with others), maintain a vector per tenant. The vector size is the number of services that touch one tenant's data, which is typically dozens rather than 10,000. Trade-off: requires a notion of "tenant" or "session" at the protocol level, and breaks down for genuinely cross-tenant operations.


A third path, dotted version vectors (DVV), is appropriate for stored data rather than per-message logical clocks. DVVs compress vectors that are sparse (most entries are not actively contributing) and were used by Riak. For an active messaging system, DVVs do not directly help because every active service contributes.


The practical recommendation: HLC almost certainly suffices for the application's actual needs. The team should ask whether they need *concurrency detection* (which requires vector-like structures) or only *consistent ordering* (which HLC provides). Most distributed application code needs only the latter.


**Q3.** Spanner's commit-wait is 7 ms. CockroachDB's HLC-with-skew-bound is 500 ms by default. Why is the CockroachDB number 70x larger, and what does it mean in practice?


Hint
The 7 ms is the *actual* uncertainty Spanner observes given its GPS atomic-clock infrastructure. The 500 ms is the *bound* CockroachDB assumes without specialized hardware. The difference is not paid the same way: Spanner waits on every commit; CockroachDB restarts transactions only when a read observes a write inside the skew window.


**Answer:** Spanner's 7 ms is the empirical TrueTime uncertainty given its GPS plus atomic-clock setup. Spanner pays this 7 ms by *waiting* on every commit. The wait is real latency added to every transaction. The compensating benefit is that linearizable timestamps are assigned without any retry or restart.


CockroachDB's 500 ms is the *configured maximum clock skew* it assumes between nodes. The number is not paid as a wait. Instead, CockroachDB does the following: a transaction starts and acquires a timestamp $t_s$
Practical implications:


- Spanner's cost is constant per transaction. CockroachDB's cost is paid only on contention with recent writes from other nodes. On a low-contention workload, CockroachDB pays nothing.
- Spanner's cost is paid on every commit. CockroachDB's cost is paid by some transactions (the ones that hit the uncertainty window) and not others.
- A workload with high contention on recently written keys can suffer many uncertainty restarts in CockroachDB. The 500 ms bound is a worst-case; tightening it (by tightening NTP discipline) reduces restarts proportionally.
- Spanner can be deployed across regions with the same 7 ms; CockroachDB across regions can have its skew bound tightened with good NTP but cannot match Spanner without GPS hardware.


The choice in 2026: if you can afford GPS infrastructure or use a cloud TrueTime equivalent, Spanner-style is operationally cleaner. If not, CockroachDB-style HLC plus skew bound is the practical default; tune NTP and the skew bound aggressively.


**Q4.** Implement Lamport timestamps in pseudocode for a system where each process can do local events, send messages, and receive messages. Walk through a 3-process example with at least 6 events including at least one send-receive pair.


Hint
Three rules: local event increments L; send carries L; receive does max(L, received) + 1.


**Answer:**


```
class LamportProcess:
    def __init__(self, pid):
        self.pid = pid
        self.L = 0

    def local_event(self, description):
        self.L += 1
        return self.L, description

    def send(self, dest, msg):
        self.L += 1
        # The message carries (L, msg). dest is another process.
        dest.receive(self.L, msg)
        return self.L

    def receive(self, sender_L, msg):
        self.L = max(self.L, sender_L) + 1
        return self.L, msg
```


Three-process walkthrough:


| Step | Action | L_1 | L_2 | L_3 | Notes |
|---|---|---|---|---|---|
| 1 | P1 local event a | 1 | 0 | 0 |  |
| 2 | P1 local event b | 2 | 0 | 0 |  |
| 3 | P3 local event x | 2 | 0 | 1 | concurrent with a, b |
| 4 | P1 send m to P2 | 3 | — | 1 | m carries L=3 |
| 5 | P2 recv m | 3 | max(0,3)+1 = 4 | 1 |  |
| 6 | P2 send n to P3 | 3 | 5 | — | n carries L=5 |
| 7 | P3 recv n | 3 | 5 | max(1,5)+1 = 6 |  |
| 8 | P3 local event y | 3 | 5 | 7 | y has L=7 |


Causal chain: a → b → send m → recv m → send n → recv n → y. The Lamport timestamps form a monotonic chain along the causal path: 1, 2, 3, 4, 5, 6, 7. Event x has L=1 (concurrent with a) but the total order would tie-break by process ID.


Notice that x with L=1 and a with L=1 are concurrent (no causal chain links them). The Lamport timestamps cannot distinguish "concurrent" from "ordered by tie-break"; that is the limit we addressed by moving to vector clocks in §3.4.


### Think Deeper


**Q1.** Defend or refute: "In 2026, all serious distributed databases should use HLC; TrueTime is obsolete outside Google."


**Discussion:** The defense: HLC achieves most of what TrueTime achieves, without requiring GPS infrastructure. CockroachDB, YugabyteDB, TiDB, MongoDB all chose HLC and are at production scale. The empirical evidence suggests HLC is good enough.


The refutation: TrueTime gives Spanner two things HLC cannot. First, *external consistency* across the whole system without skew-based restarts. Second, a global timestamp ordering that survives any kind of partition without restarts. For workloads where restarts are unacceptable (high-contention writes on hot keys), TrueTime's commit-wait amortizes better than HLC's per-restart cost.


The synthesis: HLC plus tight NTP is the right default for most teams. TrueTime is the right answer for teams that can afford GPS infrastructure and have workloads where restart cost dominates commit-wait cost. AWS's clock-bound API (Amazon Time Sync Service) is making TrueTime-style available outside Google for the first time, and we may see a slow migration of high-stakes workloads to TrueTime-like models on cloud providers.


A second consideration: HLC's "max clock skew" bound is a configuration parameter. If operations drift faster than the bound, the database silently produces non-linearizable results. TrueTime's `[earliest, latest]` API forces the system to react to widening uncertainty (the commit-wait grows automatically). HLC's failure mode is less visible, which is arguably worse from an operational-rigor perspective.


**Q2.** An LLM-generated logging system stamps every log line with `time.time()` and then sorts the merged log from 100 servers. Identify three specific failure modes this design has, and propose a fix that does not require all servers to agree on a clock.


**Discussion:** Three failure modes:


(a) **Reverse causality**: a request flows from server A to server B. A's "received request" log line has timestamp $t_a$
(b) **Bucketed wallclock collision**: multiple servers, each writing thousands of log lines per second, can produce identical millisecond-resolution timestamps. Sorting by timestamp produces an arbitrary order within each millisecond, which destroys per-server local order.


(c) **Clock jumps**: a single server's NTP adjustment can step the clock backward by hundreds of milliseconds. Its log lines after the jump appear "before" lines written immediately before the jump, again destroying local order.


Fix without requiring synchronized clocks: stamp each log line with an HLC plus a per-server monotonic sequence number. The HLC respects happens-before across servers when servers exchange messages (e.g., request IDs that carry HLCs). The monotonic sequence preserves per-server local order. Display the merged log sorted by HLC, breaking ties by server ID + sequence number.


This is what modern observability stacks (OpenTelemetry, with proper tracing context propagation) effectively do. The trace context that propagates across services is the mechanism that carries the HLC-equivalent information, and the trace ID + span ID + sequence number gives the local-order tie-break.


A second-order benefit: if requests are propagating trace contexts already (for distributed tracing, Chapter 20), they are propagating enough information to order log events correctly across services. Logging systems that ignore this and use wall clocks are leaving forensic evidence on the table.


## Chapter Summary


The first lie distributed systems tell is about time. NTP gives bounded *expected* drift, not bounded *guaranteed* drift. Wall-clock timestamps are a lossy proxy for the partial order of events. Code that compares timestamps across machines to determine "which came first" is reasoning about a fiction.


Lamport's happens-before is the right primitive. Lamport timestamps assign a single integer per event that respects happens-before but cannot detect concurrency. Vector clocks assign one integer per process per event, can detect concurrency, and scale poorly. Hybrid Logical Clocks (HLC) combine wall-clock-ish behavior with logical-counter ordering, stay constant-size, and are the modern default in CockroachDB, YugabyteDB, MongoDB, and similar 2026 systems.


TrueTime takes a hardware path: GPS plus atomic clocks in every datacenter, with the `[earliest, latest]` uncertainty interval exposed to applications. Spanner uses TrueTime to pay 7 ms of commit-wait for linearizable global timestamps. AWS's clock-bound API is making TrueTime-like primitives available on cloud providers. HLC plus a known skew bound is the practical alternative for the rest of the field.


The chat-message ordering function at the start of the chapter has three fixes (HLC, vector clock, CRDT) in increasing rigor. Any of them is correct; the original `sorted(messages, key=lambda m: m.timestamp)` is wrong.


In Chapter 1 we said the Crescent multi-region payment system was fixed using HLC, fencing tokens, and Raft. Now you know what HLC means and why it was the right primitive. Fencing tokens come in Chapter 18; Raft comes in Chapter 9; the full Spanner / CockroachDB / Calvin / TrueTime comparison in transaction context comes in Chapter 13.


Chapter 4 takes the next step: now that we can order events across machines, we need to *broadcast* them to other machines reliably. Reliable broadcast, atomic broadcast, and causal broadcast are the primitives that consensus rests on. They are the layer between "I have a timestamp" and "everyone agrees on the order."

© Socratopia — socratopia.app← PreviousThe Eight Fallacies, CAP, and PACELCNext →Reliable, Atomic, and Causal Broadcast as Primitives•*Chapter 1 said the Crescent multi-region fix used HLC, fencing tokens, and Raft — now you finally know what HLC means and why it was the right primitive. Want to walk through the chat-ordering function's three fixes together?

Download FreeSocratopia · No reading required · No language barrier