# Chapter 6: The Multi-Level Feedback Queue


The scheduling policies of Chapter 5 split into two camps. On one side, SJF and SRTF optimize turnaround time but require foreknowledge of job lengths. On the other, FIFO and Round Robin work with no foreknowledge but produce bad turnaround (FIFO), bad response time (FIFO again), or mediocre turnaround (RR).


What we really want is an algorithm that *learns* how long each job is going to be and treats short and long jobs appropriately — without ever being told in advance. In particular, we want:


- Interactive programs (those that block on I/O frequently, running only briefly between blocks) to feel responsive: their infrequent CPU bursts should run promptly.
- Batch programs (those that compute for long stretches without blocking) to make steady progress without hogging the CPU at the expense of interactive programs.
- No process to starve indefinitely, even if higher-priority work keeps arriving.


The **Multi-Level Feedback Queue** (MLFQ) is the answer. It was first introduced in the Corbató compatible time-sharing system (CTSS) in 1962 and has appeared, in various forms, in the schedulers of Solaris, FreeBSD, Windows NT through 10, and Linux from the late 1990s through 2007. It learns job behavior by observation and uses that behavior to approximate SJF — without ever being told a job's length.


This chapter builds MLFQ one rule at a time, starting from a naïve base and adding each rule to fix a specific failure mode. The final scheduler has five rules that together produce surprisingly good behavior on real workloads.


## 6.1 The Core Idea: Priorities That Learn


MLFQ maintains a set of **priority queues** — say, 8, from highest to lowest priority. Each queue holds processes at that priority level. When the scheduler needs to pick a process, it picks from the highest-priority non-empty queue.


The central novelty is that *a process's priority is not fixed*. MLFQ watches the process's behavior and adjusts its priority based on what it observes. Specifically:


- A process that runs briefly before blocking on I/O is assumed to be interactive and is kept at high priority.
- A process that runs for a full time slice without blocking is assumed to be CPU-bound and is demoted to a lower priority.


The word "feedback" in the name refers to this continuous recalibration. The scheduler does not need to know what a process is; it watches how the process behaves and treats it accordingly.


### The first two rules


**Rule 1.** If Priority(A) > Priority(B), A runs. B does not.


**Rule 2.** If Priority(A) == Priority(B), A and B run in Round Robin.


These alone are not MLFQ yet — they just describe how a static priority scheme would work. The remaining rules define how priorities change.


## 6.2 How to Change Priority


A reasonable first attempt:


**Rule 3a (first attempt).** When a process enters the system, it starts at the highest priority.


**Rule 4a (first attempt).** If a process uses up its entire time slice at its current priority, its priority is reduced (it moves one level down).


**Rule 4b (first attempt).** If a process gives up its CPU before the time slice expires (blocks on I/O), its priority stays the same.


These rules capture the basic intuition.


- A new job starts at the top. If it is interactive (which MLFQ hopes), it will keep its high priority by blocking before each slice expires.
- A CPU-bound job, running through its full slice, drops a level each time. After a few slices, it settles at a low priority where it runs round-robin with other CPU-bound jobs but does not interfere with anything more interactive.
- An interactive job stays at top priority because it never consumes a full slice before blocking.


Let us trace an example. A long CPU-bound process A arrives at time 0. A short interactive process B arrives at time 50 ms. Time slice = 20 ms at every priority. Assume 3 priorities (Q2 highest, Q0 lowest).


- t=0: A arrives at Q2. A runs at Q2.
- t=20 ms: A used a full slice at Q2 → demoted to Q1. A now runs at Q1.
- t=40 ms: A used a full slice at Q1 → demoted to Q0.
- t=50 ms: B arrives at Q2. B preempts A because Q2 > Q0.
- t=55 ms (say B runs for 5 ms then blocks for I/O): B blocks. Priority stays Q2. A resumes at Q0.
- t=75 ms: A used a full slice at Q0 (it was already there, stays).
- ... B unblocks eventually, preempts A again, runs 5 ms, blocks. Repeat.


The pattern is healthy: B gets the CPU promptly every time it needs it (because it is at Q2 and A has sunk to Q0), while A gets the CPU whenever B is blocked. The long job does not starve, and the interactive job has essentially dedicated-machine latency.


## 6.3 Problems with the First Attempt


The rules are good but not good enough. Three problems appear.


### Problem 1: Starvation


If there are enough high-priority processes to keep the Q2 queue always busy, processes at Q0 never run. In our example, if many interactive jobs keep arriving, A at Q0 could wait forever.


**Fix:** Every so often (say, every 1 second), boost all processes to the top priority. This guarantees no process is stuck at the bottom indefinitely; the boost periodically gives every job a chance at the top. We will make this Rule 5.


### Problem 2: Gaming the Scheduler


Suppose a malicious process calls `yield()` or a cheap I/O operation (like `write` of 1 byte to `/dev/null`) just before its time slice expires. The process blocks or yields at 19 ms of its 20 ms slice. By Rule 4b (as stated), its priority does not drop — it voluntarily gave up the CPU.


Now the gamer runs effectively 19/20 = 95% of the time at high priority, using the voluntary-yield trick to stay at Q2 forever. It defeats the purpose of priority demotion.


**Fix:** Do not check whether the process voluntarily yielded. Check whether it *has used up its total allotted time at this priority*. Track per-process allotment: if the process has run for a total of 20 ms at Q2 across all its slices (whether interrupted by I/O or not), it drops a level.


With this fix, a gaming process that yields at 19 ms still accumulates 19 ms toward its 20 ms quota. Its second run accumulates 1 more ms, reaching 20 ms, and it gets demoted. The gamer cannot defeat the accounting.


### Problem 3: Parameters


MLFQ has parameters: the number of queues, the time slice at each queue, the priority-boost interval. The right values depend on the workload. Too-short slices cause excessive context switching; too-long slices hurt response time. Too-frequent boosts erase the scheduler's learning; too-rare boosts risk starvation.


Real systems work around this with either (a) hand-tuned defaults chosen by testing, (b) adaptive mechanisms that adjust parameters based on observed behavior, or (c) a hybrid like Solaris's `dispadmin`, which exposes slice lengths per priority as a tunable table.


There is no getting around parameter choice — this is the "voodoo constants" problem. Modern CFS (Chapter 7) avoids some of it by using a different abstraction (virtual runtime) that does not require per-priority slice tables. But CFS has its own parameters (sched_min_granularity, sched_latency). Some tuning is irreducible.


## 6.4 The Refined MLFQ Rules


Putting it all together:


**Rule 1.** If Priority(A) > Priority(B), A runs. B does not.


**Rule 2.** If Priority(A) == Priority(B), A and B run in Round Robin with the time slice of that queue.


**Rule 3.** When a process enters the system, it starts at the highest priority.


**Rule 4.** Once a process has used its total time allotment at a given priority (regardless of how many times it gave up the CPU), it is demoted to the next lower priority.


**Rule 5.** Every S time units (where S is the priority-boost interval), every process is moved back to the highest priority.


These five rules produce what most practitioners call "MLFQ." Real implementations add nuance — Solaris uses different time slices at different priorities (slow at high priority, fast at low), Windows uses priority boosts for I/O completions — but the essential algorithm is captured by these five rules.


## 6.5 Why MLFQ Approximates SJF


Here is the key insight. Suppose a short, CPU-bound job arrives. It runs at Q2 for a full slice (20 ms). Demoted to Q1. Runs for a full slice at Q1 (40 ms total, say — longer slice). Demoted to Q0. If the job completes in under 50 ms total, it never spent long at low priorities; its turnaround is close to its run time. Short jobs finish in roughly their CPU cost plus some overhead.


A long CPU-bound job, by contrast, sinks to Q0 and stays there (until the next boost). Its slices at Q0 are interleaved with other Q0 jobs in Round Robin — so its progress is slow but fair. Its turnaround is longer, roughly proportional to (total CPU demand from all Q0 jobs) × (its share).


In effect: short jobs finish fast because they never sink low; long jobs finish slowly because they do sink. This is SJF-like behavior, emerging from rules that never mention job length. MLFQ observes how long each job has been running and uses that as a proxy for how much longer it will run.


The proxy is imperfect. A job that had been running for 500 ms without blocking might be about to terminate in the next millisecond; MLFQ treats it as CPU-bound. But in realistic workloads, the correlation between past and future run length is high enough that the proxy works well.


### Common Misconception


> *MLFQ prioritizes I/O-bound processes because they do I/O.*


MLFQ does not examine whether a process does I/O. It examines whether the process *consumes* its time slice. An I/O-bound process tends to block before its slice expires, which happens to keep it at high priority (Rules 3 and 4 together). But the scheduler's decision is based on CPU usage accounting, not on detecting I/O syscalls. The effect — I/O-bound processes getting high priority — is a *consequence* of how they consume CPU, not a targeted recognition.


This matters because it means MLFQ handles new, unfamiliar patterns correctly. A process doing heavy computation with periodic tiny yields (say, a compute-bound job that occasionally sends status updates) is treated as CPU-bound, because despite the yields, it keeps consuming full allotments. The scheduler does not need special cases.


## 6.6 Tuning the Parameters


**Number of queues.** Too few and the scheduler cannot distinguish priorities finely; too many and most queues are empty most of the time. Common choices: 3 to 8 priority levels for user-facing schedulers; the same systems often offer additional real-time priority levels outside MLFQ.


**Time slices.** Many MLFQ implementations use longer time slices at lower priorities. The intuition: high priority is for interactive jobs that block fast anyway — give them small slices so they get scheduled promptly. Low priority is for CPU-bound jobs — give them large slices so each run is productive and overhead is low. Solaris, for example, uses 20 ms at high priority growing to 200 ms at low priority.


**Priority boost interval.** Short (say, 100 ms) — processes reset to top often; prevents starvation; erases learning. Long (say, 10 seconds) — learning persists; rare starvation. A canonical choice is 1 second, common across Solaris and early Linux.


**Allotment per priority.** How much total CPU at a priority before demotion? Same intuition as time slice: more at lower priorities (since CPU-bound jobs living there should be treated uniformly).


The parameters together define the scheduler's character. Changing them changes behavior in subtle ways that only show up in realistic workloads. Real kernels have careful tuning and sometimes dynamic adjustment; embedded systems pick once and move on.


## 6.7 A Full Trace


To make MLFQ concrete, a 5-second trace.


Setup: 3 queues, Q2 (slice 10 ms, allotment 20 ms), Q1 (slice 20 ms, allotment 40 ms), Q0 (slice 50 ms, allotment unbounded). Priority boost every 1 s.


Arrivals: process A (CPU-bound, needs 300 ms) at t=0. Process B (interactive, wants 2 ms CPU, then 30 ms I/O, cyclically) at t=30 ms.


The table below tracks every scheduling event. Each row is "what just ran"; the rightmost columns show each process's priority queue and allotment used at that priority **after** the event.


| Time (ms) | Runs | Event | A: queue / Q-allotment | B: queue / Q-allotment | Notes |
|---|---|---|---|---|---|
| 0–10 | A | Q2 slice (10 ms) | Q2 / 10 | — | A at limit-10 of Q2's 20 |
| 10–20 | A | Q2 slice (10 ms) → allotment hit | Q1 / 0 | — | A demoted to Q1 |
| 20–30 | A | Q1 slice (first 10 of 20 ms) | Q1 / 10 | — | A has used 10 of Q1's 40 allotment |
| 30 | — | B arrives at Q2; preempts A | Q1 / 10 | Q2 / 0 | Higher-priority arrival |
| 30–32 | B | B runs 2 ms, blocks for I/O | Q1 / 10 | Q2 / 2 | B blocked until t=62 |
| 32–62 | A | A resumes Q1, runs 30 ms | Q0 / 0 | Q2 / 2 (blocked) | A hits Q1 allotment (10+30=40); demoted to Q0 |
| 62 | — | B unblocks, preempts A | Q0 / 0 | Q2 / 2 | Q2 > Q0 |
| 62–64 | B | B runs 2 ms, blocks for I/O | Q0 / 0 | Q2 / 4 | B blocked until t=94 |
| 64–114 | A | A runs Q0 slice (50 ms) | Q0 / 50 | Q2 / 4 (blocked) | Q0 has unbounded allotment |


The pattern repeats: B oscillates between a short burst at Q2 and being blocked for I/O; A accumulates CPU at Q0 with occasional preemptions each time B unblocks.


At t=1000 the periodic priority boost resets every process to Q2. A runs 20 ms at Q2 (allotment exhausted, demoted to Q1), then 40 ms at Q1 (demoted to Q0), then settles back into Q0 — so the boost costs B about 60 ms of responsiveness every second, a small price for starvation freedom.


B never consumes a full allotment at any priority because it blocks after 2 ms every cycle; its priority stays at Q2, and it gets the CPU promptly every time it unblocks. A accumulates a lot of time at Q0 with occasional Q1/Q2 interludes after boosts.


B's response time (from unblock to run): typically under 10 ms, because B is at Q2 and A is at Q0. Excellent for interactive workload.


A's throughput: steady progress, about 90% of the CPU (B consumes about 6% — 2 ms/32 ms cycle). Most of A's time is at Q0 where it runs in long chunks.


This is the scheduler's magic: both workloads are treated well, simultaneously, without the scheduler being told anything about either one.


## 6.8 Relationship to Other Schedulers


MLFQ is a family. Different members vary the queues, the slices, the allotments, the demotion and boost policies. Solaris's scheduler is a tuned MLFQ with many priority levels. Windows NT's is an MLFQ with priority boosts for specific events (foreground window, I/O completion). Pre-2007 Linux used an O(1) scheduler that was MLFQ-like.


The CFS (Completely Fair Scheduler, Chapter 7) replaced Linux's MLFQ-like O(1) scheduler in 2007 with a fundamentally different approach — proportional share based on virtual runtime. The reasons: MLFQ's "voodoo constants" (parameters with no clean semantics) made it hard to reason about, and CFS's vruntime gave a cleaner, more compositional way to express "fairness." But MLFQ remains an important scheduler in textbooks and in many OSes where it has not been replaced, and understanding it is a prerequisite for understanding why CFS is a different approach, not a strictly better version.


## 6.9 Exercises


### Concept Check


**Q1.** State the five rules of the refined MLFQ. For each, say what problem the rule solves.


Hint
Section 6.4.


**Answer:**


- **Rule 1** (higher priority runs): establishes that priorities actually determine scheduling.
- **Rule 2** (same priority → Round Robin): avoids starvation within a priority level.
- **Rule 3** (new process starts at top): gives every new job the benefit of the doubt — treats it as interactive until proven otherwise.
- **Rule 4** (demote after full allotment): recognizes CPU-bound behavior and demotes accordingly, driving the approximation of SJF.
- **Rule 5** (periodic boost to top): prevents starvation of demoted processes and gives changed behavior a chance to be re-measured.


**Q2.** Explain how MLFQ approximates SJF without knowing job lengths.


**Answer:** A short CPU-bound job runs briefly at high priority, demotes, runs briefly at medium priority, demotes, completes. It never spends much time at low priority, so its turnaround is close to its CPU cost. A long CPU-bound job sinks to the lowest queue quickly and accumulates most of its CPU time there, sharing the CPU with other long jobs via Round Robin. Short jobs finish faster than long jobs — the behavioral pattern of SJF — without any length foreknowledge. The scheduler measures past behavior (CPU consumed at each priority) as a proxy for future length.


**Q3.** Why is the per-priority allotment (Rule 4) necessary instead of "demote on each full time slice"?


**Answer:** Without the allotment, a process could game the scheduler by voluntarily yielding (e.g., calling `yield()` or doing a tiny I/O) at 99% of its time slice. Under a "demote on full slice" rule, the yielder never gets demoted because it never uses an entire slice. With an allotment (e.g., 20 ms at Q2), each partial slice still counts against the quota, and after using 20 ms total at Q2 (across any number of slices), the process is demoted. The allotment prevents gaming.


**Q4.** Why do many MLFQ implementations use longer time slices at lower priorities?


**Answer:** Low-priority queues typically hold CPU-bound processes that run their full slice. Giving them longer slices reduces context-switch overhead (fewer switches per unit CPU work) and lets each run be productive before the next switch. High-priority queues typically hold interactive processes that block quickly anyway; giving them shorter slices lets the scheduler check in more often without much waste (since the process will likely block before the short slice ends). The design aligns slice length with expected run length.


**Q5.** What is the "priority boost," and what happens if the boost interval is set to one hour?


**Answer:** The **priority boost** (Rule 5) periodically resets all processes to the top priority queue. It prevents starvation of demoted processes and lets processes whose behavior changed be re-measured. A one-hour interval would be far too long: a demoted CPU-bound job with many interactive jobs arriving would sit at Q0 for an hour before getting any chance to run, even if the interactive jobs left after a few seconds. Also, a formerly CPU-bound job that became interactive would not be recognized as such for up to an hour. Typical intervals are 100 ms to 10 seconds; 1 second is a common default.


### Application Problems


**Q1.** Simulate MLFQ with 3 priorities, time slice 10 ms per priority, allotment 10 ms per priority (so each time slice fully uses the allotment at every level), no priority boost, for this arrival schedule:


- t=0: A arrives (CPU-bound, needs 50 ms).
- t=15 ms: B arrives (needs 15 ms CPU, will complete in one run).


Report the order in which each 10-ms slice is served, which process runs, and the final turnaround of each process.


Hint
Track each process's priority and remaining CPU demand. Check priorities whenever a process arrives or a slice ends.


**Answer:**


Priorities: Q2 (top), Q1, Q0 (bottom). Slice 10 ms; allotment 10 ms (so each slice = full allotment → demote).


- t=0-10: A runs at Q2 (Q2 full-allotment → demote to Q1). A has 40 ms left.
- t=10-15: A runs at Q1. A has accumulated 5 ms of 10 at Q1. At t=15, B arrives at Q2, preempting A.
- t=15-25: B runs at Q2 (Q2 full-allotment → demote to Q1). B has 5 ms left.
- t=25-?: A at Q1 has 5 ms remaining in its Q1 allotment. Both A and B are now at Q1. Round robin: the one that was just at Q1 most recently is at the back of the queue. B was just demoted from Q2; let's say it goes to the back. A's turn first.

t=25-30: A runs at Q1 for 5 ms (completing its Q1 allotment → demote to Q0). A has 30 ms left.
- t=30-35: B runs at Q1 for 5 ms (B's only remaining work — B completes at t=30+5=35!). B turnaround: 35-15 = 20 ms.


t=35-45: A runs at Q0 (no further demotion). A has 20 ms left.
t=45-55: A runs at Q0. A has 10 ms left.
t=55-65: A runs at Q0. A has 0 ms — A completes at t=65. A turnaround: 65-0 = 65 ms.

Slice order: A@Q2, A@Q1(partial), B@Q2, A@Q1(rest), B@Q1(rest), A@Q0, A@Q0, A@Q0.


Turnaround: A = 65 ms, B = 20 ms. Average = 42.5 ms. Under pure FIFO, A would run 0-50, B would run 50-65, giving turnaround A=50, B=50, average 50 — so MLFQ has lower average turnaround here because B is treated as short and prioritized appropriately.


**Q2.** With MLFQ as in Q1 but now with a 100 ms priority boost, and the arrival schedule:


- t=0: A arrives (CPU-bound, wants 200 ms).
- t=50: B arrives (interactive: 2 ms of CPU, then blocks for 30 ms, then 2 ms, etc.).


Describe qualitatively what happens to each process's priority and response time.


**Answer:** A starts at Q2, quickly demotes through Q1 to Q0 (by t=30 ms roughly). B arrives at t=50 at Q2 and starts running immediately (preempting A at Q0). B's 2 ms burst does not exhaust its Q2 allotment, so B stays at Q2. B blocks at t=52, unblocks at t=82. During B's blocked interval, A runs at Q0 and accumulates CPU.


At t=82, B preempts A again — B is at Q2, A at Q0. B runs 2 ms, blocks. Pattern repeats.


At t=100, priority boost: all processes go to Q2. A is now at Q2. A runs its allotment at Q2 (10 ms total including any previous accumulation — wait, boost resets allotment too, typically), then Q1 allotment, then back to Q0. During Q2 run, A does not interfere with B (B is blocked most of the time; when B unblocks, both are at Q2, so RR between them, each gets 10 ms slice — but B blocks after 2 ms, so effectively B still responds quickly).


B's response time: consistently within a few milliseconds of unblocking throughout the trace. A's progress: slow but steady; the boost temporarily lifts A above B for brief moments but the RR scheduling within Q2 still lets B run within one slice.


Qualitatively: B has excellent response (~2 ms typical); A progresses at roughly 80%-90% of the CPU (since B uses 2 ms / 32 ms = 6% of cycles when ready, plus a bit during boosts). The boost prevents A from being permanently stuck at Q0 during busy periods but does not disrupt B's responsiveness.


**Q3.** A gaming process deliberately calls a cheap system call (like `getpid()`) every 9 ms to keep its slice just under the 10 ms threshold. Under the "demote on full slice" version of MLFQ (no allotment), how much CPU does it consume at top priority over 1 second? Under the refined MLFQ (with 10 ms allotment), how much?


**Answer:**


*No allotment:* Every 9 ms, the process yields via the syscall, so the scheduler does not detect a full slice. The process never demotes — it stays at Q2. Over 1 second, it runs ~90% of CPU at top priority (9 ms out of every 10 ms is run time; the 1 ms of syscall is kernel overhead). The gamer defeats the scheduler.


*With 10 ms allotment:* The syscall does not reset the per-priority accounting. After the first 10 ms of run time (accumulated across slices or partial slices), the process is demoted to Q1. After another 10 ms at Q1, demoted to Q0. At Q0, it runs interleaved with any other Q0 jobs in Round Robin. The gamer still runs, but at low priority, where it competes with other low-priority jobs. It cannot monopolize high priority by gaming, because the accounting is based on accumulated CPU, not on slice completion.


This exercise is exactly why the per-priority allotment was added in the refined rules.


**Q4.** You observe that in your system, interactive processes have worse response time on Friday afternoons than on Monday mornings, and you attribute this to heavier CPU-bound loads on Friday. Given the MLFQ mechanism, explain whether this is a failure of MLFQ or an expected consequence of the workload.


**Answer:** This is a mixed answer.


MLFQ's design claim is that interactive processes stay at top priority and have good response time *regardless of the CPU-bound load at lower priorities*. If the boost interval is 1 s, the worst-case response for an interactive process is bounded by the time since the last boost plus one slice at the current priority — around 1 s + 10 ms. So moderately higher CPU-bound load should not harm interactive processes much.


But several failure modes can creep in:


1. **Too many interactive processes at Q2.** If the high-priority queue is itself busy, response time goes up due to RR sharing at Q2. More interactive processes = more competition at Q2 = worse per-process response. This is a workload consequence, not a scheduler failure.
2. **Parameter choice.** If the boost interval is too long, CPU-bound processes miss boosts, and when an interactive process enters after being idle, it finds that demoted CPU-bound processes have accumulated at Q0 without reset. The scheduler's tuning, not its design, is at fault.
3. **Cache and memory pressure.** More processes mean more cache pollution and more pagefaults. Response time rises for reasons unrelated to the scheduler.


A careful analysis should separate scheduler vs non-scheduler causes. If response degradation scales with total CPU demand but not with scheduler fairness, it is likely cache/memory, not MLFQ. If the scheduler's boost parameter is off, retuning fixes it.


**Q5.** In MLFQ, a process that has been CPU-bound for hours gets boosted to Q2 and runs for its full allotment there. Does this hurt the response time of interactive processes currently at Q2? How much?


**Answer:** Yes — during the CPU-bound process's Q2 allotment, it shares Q2 round-robin with interactive processes. Response time for any interactive process is roughly one slice × number of processes at Q2. With a 10 ms slice, 5 interactive processes, and 1 newly-boosted CPU-bound process (6 total), worst-case response rises from 50 ms (without the extra) to 60 ms. If the CPU-bound process runs its full 10 ms slice, that slice is a 10 ms delay for any interactive process queued behind it.


The fix is baked into the design: the CPU-bound process demotes as soon as it uses its Q2 allotment (10 ms), returning Q2 to purely interactive processes after one slice. The disruption is a single slice per boost. With a 1-second boost interval, the disruption is 10 ms every 1000 ms — about 1% of CPU time, spread thin enough to be imperceptible.


This is the priority-boost tradeoff: it prevents starvation at a small, predictable cost to interactive response immediately after each boost. Most workloads find this an acceptable exchange.


### Think Deeper


**Q1.** MLFQ's approximation of SJF uses "past behavior predicts future behavior." In what kinds of workloads is this approximation terrible, and what does the scheduler do wrong in those cases?


**Discussion:** The approximation fails when a process's behavior *changes* dramatically. Two patterns to consider:


*A CPU-bound process that becomes interactive.* A scientific simulation runs for an hour of pure computation, then loads a GUI for exploring results, becoming interactive. MLFQ has demoted it to Q0. When the user first interacts with the GUI, response is slow — the process has to wait for Q0's turn. The priority boost eventually (within 1 s) moves the process back to Q2; response improves. But the first second after the transition feels sluggish. This is a real effect visible in long-running-then-interactive applications.


*An interactive process that becomes CPU-bound.* A web browser that has been idle (interactive) suddenly loads a CPU-heavy web app (becomes CPU-bound). MLFQ keeps it at Q2 until it exhausts its Q2 allotment, then Q1, then Q0. During that transition, it briefly interferes with other interactive processes at Q2. The effect is usually small and short-lived.


The lesson: MLFQ's past-behavior heuristic works well for processes whose behavior is stable over seconds-to-minutes scales. It performs worst on processes whose behavior changes on that same scale. CFS (Chapter 7) sidesteps this problem differently — by giving every process proportional share based on vruntime, without treating "interactive" and "CPU-bound" as distinct categories at all.


**Q2.** Some schedulers assign different time slices to different priority levels but keep the allotment equal. Others keep time slices equal and vary allotments. Argue for one design over the other.


**Discussion:** *Varying slice, fixed allotment.* Higher priority gets shorter slices; lower priority gets longer slices. Consequence: at high priority, quick preemption and fine-grained RR among interactive jobs; at low priority, larger chunks reduce context-switch overhead for CPU-bound jobs. Demotion happens after the same amount of CPU at each level, so all processes experience similar "testing" for priority.


*Fixed slice, varying allotment.* Every priority has the same slice (say 10 ms), but higher priorities demote faster (small allotment — 10 ms) and lower priorities stay longer (larger allotments — 100 ms). Consequence: interactive jobs quickly demote if they misbehave; CPU-bound jobs at Q0 run longer without interruption before being reconsidered.


The first design (Solaris-style) is more common in practice, probably because slice length is the more immediate knob — slice length directly controls context-switch overhead and response time. Allotment is a secondary, subtler knob. By varying slice, you get the direct knob; by varying allotment only, you get a subtler effect that is harder to reason about and tune.


Either works; neither is wrong. The choice reflects what the designer finds more natural to think about. The deeper point, as always with MLFQ, is the "voodoo constants" problem: any set of parameters produces some workload where behavior is surprising. A scheduler designer has to decide which parameters are *control surfaces for admins* vs *internal details* and document accordingly.


## Chapter Summary


The Multi-Level Feedback Queue learns job behavior over time and adjusts process priorities to approximate SJF without requiring foreknowledge of run lengths. Five rules — priority-based scheduling within queues, RR within a priority, top-priority start, demotion after full allotment, periodic priority boost — together deliver good response time for interactive workloads and fair progress for CPU-bound workloads. The per-priority allotment prevents gaming via voluntary yields; the periodic boost prevents starvation of demoted processes.


MLFQ's weaknesses are inherent to its learning approach: parameters must be tuned, and processes whose behavior changes abruptly may be misclassified for a brief interval. Its strength is that, across a wide variety of realistic workloads, it produces reasonable behavior without detailed per-workload configuration.


Chapter 7 introduces the Linux **Completely Fair Scheduler** (CFS), which takes a fundamentally different approach: rather than learning "interactive vs CPU-bound," it gives each process a precisely-proportional share of CPU time using a single metric, virtual runtime, implemented with a red-black tree. CFS's cleaner formulation is why Linux replaced its MLFQ-descendant scheduler with it in 2007. Understanding MLFQ first — its successes and its tuning headaches — is the best way to appreciate why CFS took a different path.

© Socratopia — socratopia.app← PreviousScheduling I — FIFO, SJF, and Round RobinNext →Proportional Share and the Linux CFS•*The chapter is refreshingly honest about MLFQ's voodoo-constants problem — no tuning is ever perfect. Want to work through the next chapter together and see exactly why Linux replaced it with CFS in 2007?

Download FreeSocratopia · No reading required · No language barrier