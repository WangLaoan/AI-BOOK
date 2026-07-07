# Chapter 5: Scheduling I — FIFO, SJF, and Round Robin


At the end of Chapter 4, the kernel has everything it needs to *run one process, then another*. The context switch is in place. The timer interrupt gives the kernel the power to preempt whenever it likes. What the kernel has *not yet answered* is the question every scheduler must answer: out of the many ready processes, **which one runs next, and for how long?**


This is a policy question, not a mechanism question. The mechanism is settled. But the policy has deep consequences: it determines whether interactive programs feel snappy, whether batch workloads finish quickly, whether the machine spends its time doing real work or just bouncing between processes that never get enough CPU to accomplish anything.


To think about scheduling policy, we need a vocabulary for judging candidate policies. This chapter introduces the vocabulary, then three foundational policies — FIFO, SJF/SRTF, and Round Robin — each illustrating a fundamental tradeoff. Chapter 6 refines with MLFQ; Chapter 7 with CFS. But the baselines come first.


Threading Plan A expands here. Chapter 2 had one process that owned everything; Chapter 4 had two; now, imagine **ten**. Ten processes are in the ready queue. The scheduler must pick. How it picks determines the user experience.


## 5.1 Metrics: Turnaround Time and Response Time


Before evaluating a scheduler, we have to agree on what "good" means. Two metrics matter.


**Turnaround time** is the time from when a job arrives in the system to when it completes. $T_{\text{turnaround}} = T_{\text{completion}} - T_{\text{arrival}}$
We usually care about **average** turnaround time across many jobs: the mean turnaround is a single number summarizing how fast a scheduler completes its workload.


**Response time** is the time from when a job arrives until it first runs. $T_{\text{response}} = T_{\text{first-run}} - T_{\text{arrival}}$
These two metrics are in tension. Optimizing one often hurts the other. A scheduler that minimizes turnaround by running jobs to completion one at a time gives terrible response time. A scheduler that switches often to keep response time low pays context-switch overhead that raises turnaround. The art of scheduling is navigating this tension.


### Common Misconception


> *A single metric — say, "throughput" — captures scheduler quality.*


No. A scheduler optimized for throughput (maximizing completed work per second) might starve small interactive jobs so that the big batch job runs without preemption. The user with the editor sees lag. A scheduler optimized for response time might switch so often that throughput collapses. Good schedulers balance multiple metrics, and which balance is "correct" depends on the workload. Interactive desktops value response time; batch clusters value turnaround; mixed workloads want both. Keep multiple metrics in mind throughout this chapter and the next.


## 5.2 Workload Assumptions


To analyze scheduling algorithms, we will imagine the simplest possible workload, then loosen assumptions one by one. Our initial model:


- Each job runs for the same amount of time: **run length = T**.
- All jobs arrive at the same time (time 0).
- Once started, each job runs to completion without I/O (no blocking).
- The run length of each job is **known in advance**.
- There is one CPU.


With these assumptions, scheduling looks trivial. We will see it is not. Then we will remove the assumptions, starting with run-length equality, and each relaxation will force a scheduler revision.


## 5.3 FIFO: First-In, First-Out


The simplest conceivable policy: run jobs in the order they arrived. Also called First-Come, First-Served (FCFS).


**Example.** Three jobs, A, B, C, all arrive at time 0, each takes 10 seconds. FIFO runs A first, then B, then C.


| Job | Start | Finish | Turnaround |
|---|---|---|---|
| A | 0 | 10 | 10 |
| B | 10 | 20 | 20 |
| C | 20 | 30 | 30 |


Average turnaround: $(10 + 20 + 30) / 3 = 20$
With equal-length jobs, FIFO is fine. Now loosen: suppose A takes 100 seconds while B and C still take 10.


| Job | Start | Finish | Turnaround |
|---|---|---|---|
| A | 0 | 100 | 100 |
| B | 100 | 110 | 110 |
| C | 110 | 120 | 120 |


Average turnaround: $(100 + 110 + 120) / 3 = 110$
This is terrible. A short job (B) arrived at the same time as everyone else but has to wait 100 seconds behind the long one. This is the **convoy effect**: short jobs stuck behind long jobs, their turnaround dominated by the long job's runtime.


The convoy effect is FIFO's fatal flaw. In any realistic workload with mixed job lengths, FIFO produces huge average turnaround, because short jobs (which should finish quickly) are held up by long jobs.


## 5.4 SJF: Shortest Job First


If we know each job's run length in advance, we can fix the convoy effect: run the shortest job first.


**Same example:** A (100 sec), B (10 sec), C (10 sec), all at time 0.


SJF order: B, C, A.


| Job | Start | Finish | Turnaround |
|---|---|---|---|
| B | 0 | 10 | 10 |
| C | 10 | 20 | 20 |
| A | 20 | 120 | 120 |


Average turnaround: $(10 + 20 + 120) / 3 = 50$
Much better — less than half of FIFO. SJF is in fact **optimal** for average turnaround when all jobs arrive at the same time and their run lengths are known. (A quick argument: any reordering that swaps a shorter job with a later longer one makes the sum of completion times bigger.)


But SJF has two serious practical problems.


**Problem 1: What if jobs arrive at different times?** Suppose A (100 sec) arrives at time 0, then B and C (10 sec each) arrive at time 10. By that time, A has been running for 10 seconds; SJF as stated would wait for A to finish (at time 100) before running B. But once B and C arrive and are shorter than the remaining work on A (90 sec remaining), it would be better to preempt A and run them. That leads to **SRTF**.


**Problem 2: How do we know run lengths in advance?** In general, we do not. The scheduler can *estimate* based on past behavior (a shell that ran for 100 ms last time probably runs for 100 ms this time), but it cannot know exactly. Real schedulers use SJF-like behavior where it can be estimated; we will see MLFQ (Chapter 6) do exactly this.


## 5.5 SRTF: Shortest Remaining Time First


Preemptive version of SJF. Whenever a new job arrives, the scheduler checks: does the new job's total run length beat the remaining time of the currently running job? If so, preempt and switch.


**Example.** A (100 sec) arrives at 0. B (10 sec) arrives at 10. C (10 sec) arrives at 10.


At time 0, A starts.
At time 10, A has 90 sec remaining. B and C have 10 sec each. SRTF preempts A, runs B.
At time 20, B finishes. SRTF runs C.
At time 30, C finishes. SRTF resumes A.
At time 120, A finishes.


| Job | Arrival | Start (first) | Finish | Turnaround |
|---|---|---|---|---|
| A | 0 | 0 (preempted at 10, resumed at 30) | 120 | 120 |
| B | 10 | 10 | 20 | 10 |
| C | 10 | 20 | 30 | 20 |


Average turnaround: $(120 + 10 + 20) / 3 = 50$
SRTF gives short-arriving jobs priority and is optimal for average turnaround under run-length knowledge, at the cost of needing preemption support (which, from Chapter 4, we have) and run-length foreknowledge (which, in general, we do not).


**Response time for SRTF?** B arrived at 10 and first ran at 10 — response time 0. C arrived at 10 but first ran at 20 — response time 10. A arrived at 0 and first ran at 0 — response time 0. Not bad *for these jobs*, but consider what happens in a workload of many interactive jobs, each of unknown length. SRTF can't recognize which is interactive; any long-running job gets delayed if shorter jobs arrive. Sometimes this is what you want; sometimes it is starvation.


## 5.6 Round Robin


The response-time problem with FIFO and SJF/SRTF is clear: when a job arrives, it may have to wait for a long job to complete (or at least, for a long job's large remaining time to be surpassed by something shorter). For interactive workloads, what we want is for *every* job to run a little, often.


**Round Robin** (RR) takes this literally. Define a **time slice** (also called a quantum), say 10 milliseconds. Every time a process has run for a time slice, the scheduler preempts it and moves it to the back of the ready queue. The scheduler then picks the next process from the front of the queue. Every process gets its turn every N × slice, where N is the number of ready processes.


**Example.** Three jobs, A, B, C, all CPU-bound, all 1 second long. Time slice 100 ms.


At time 0, A runs for 100 ms.
At time 100 ms, A is preempted; B runs for 100 ms.
At time 200 ms, B is preempted; C runs for 100 ms.
At time 300 ms, C is preempted; A resumes.
... and so on, interleaving in chunks of 100 ms each.


Let us trace this explicitly. Each round consists of three 100 ms slices (A, B, C). After each full round, every job has accumulated one more 100 ms slice. Every job needs 1000 ms total, so every job needs ten slices, and the scheduler runs ten full rounds.


| Round | A runs | B runs | C runs | A remaining (after) | B remaining | C remaining |
|---|---|---|---|---|---|---|
| 1 | 0–100 | 100–200 | 200–300 | 900 | 900 | 900 |
| 2 | 300–400 | 400–500 | 500–600 | 800 | 800 | 800 |
| ... | ... | ... | ... | ... | ... | ... |
| 10 | 2700–2800 | 2800–2900 | 2900–3000 | 0 | 0 | 0 |


So A finishes at 2800, B at 2900, C at 3000.


Turnarounds: A = 2800, B = 2900, C = 3000. Average: $(2800 + 2900 + 3000)/3 = 2900$
Compare FIFO on the same workload: A runs 0–1000, B runs 1000–2000, C runs 2000–3000. Turnarounds 1000, 2000, 3000, average 2000 ms. Round Robin is *worse* for average turnaround than FIFO on equal-length jobs.


Why? Round Robin does a bad job at turnaround because it does not let jobs finish quickly — it stretches every job out by running the others in between. But it does a great job at **response time**: every job's first slice runs within one round (300 ms of arrival), regardless of how many other jobs are ready. Compare FIFO, where the third job waits 2000 ms before running at all.


### Tradeoff: slice length


Short slice → low response time (every job runs sooner) but high overhead (more context switches per second). Long slice → low overhead but high response time.


Quick math. Context switch cost (from Chapter 4): ~5 μs. If slice = 1 ms, there are 1000 switches per second, costing 5 ms of overhead per second — 0.5% overhead. If slice = 10 ms, 100 switches per second, 0.5 ms overhead per second — 0.05% overhead. Both are fine. But if slice = 100 μs, 10,000 switches per second, 50 ms overhead per second — 5% overhead, noticeable.


Desktop systems typically use slices in the 1–20 ms range. Server systems doing mostly throughput work can use longer slices (50–100 ms) with no user impact. Real-time systems sometimes use much shorter slices to guarantee bounded latency. The choice is tuned to the workload.


## 5.7 Incorporating I/O


So far we assumed jobs run to completion without blocking. Real jobs do I/O: they issue a disk read and wait, they send a network packet and wait, they read from the terminal and wait. What should the scheduler do?


Simple answer: when a job blocks on I/O, remove it from the ready queue. When the I/O completes, put it back on the ready queue. In between, the scheduler sees only the ready jobs.


This has a profound consequence: a CPU-bound job that never blocks gets full slices; an I/O-bound job that blocks after every 10 ms of CPU gets only 10 ms slices (less than the full time slice). If both are in the system, the I/O-bound job effectively yields some of its fair share of the CPU — because it is not using it. The CPU-bound job does *not* get a bigger slice; it just runs while the I/O-bound job is blocked.


This is the scheduler-level story behind why interactive programs feel responsive on a loaded system. Interactive programs block often (waiting for keystrokes, network responses), so even when many CPU-bound jobs compete, the interactive jobs are usually at the front of the ready queue when they become ready. The scheduler does not even need to know they are "interactive" — the CPU usage pattern does the sorting.


Chapter 6's MLFQ will exploit this pattern deliberately, promoting I/O-bound processes to higher priority because they behave like jobs the scheduler would want to prioritize.


## 5.8 A Policy-Level Summary


We have four schedulers, each a position on the response-time vs turnaround-time axis.


| Scheduler | Idea | Turnaround | Response | Needs knowledge? |
|---|---|---|---|---|
| FIFO | Run in arrival order | Bad (convoy) | Terrible (long jobs block short) | No |
| SJF | Run shortest first | Optimal (no arrivals) | Good | Yes |
| SRTF | Preemptive SJF | Optimal | Good | Yes |
| RR | Every job gets a small slice | Bad (longer than FIFO) | Excellent | No |


The ideal scheduler would know job lengths, so it could prioritize short jobs, *and* would preempt to give interactive jobs good response, *and* would avoid the context-switch overhead of tiny slices. This ideal is approximated by MLFQ in Chapter 6 — using observed behavior as a proxy for prior knowledge — and by CFS in Chapter 7 using a different approach entirely (proportional share).


The other lesson, subtler, is that **there is no perfect scheduler**. The workload decides what "perfect" means. Batch workloads want turnaround; interactive workloads want response; mixed workloads want balance. The history of scheduling is the history of policies that balance better or worse on specific workload distributions.


## 5.9 Exercises


### Concept Check


**Q1.** Define turnaround time and response time. Give one example workload where each is the more important metric.


Hint
Interactive vs batch.


**Answer:** **Turnaround time** is the time from a job's arrival to its completion. **Response time** is the time from arrival until it first runs. Turnaround matters for batch jobs (compile farms, nightly report generation) where users care only about completion. Response matters for interactive jobs (text editors, GUIs) where users perceive any delay before *some* activity as lag. A compile cluster optimizing for average turnaround is doing its job; a desktop optimizing for average turnaround without regard to response would make every user's editor feel sluggish.


**Q2.** What is the convoy effect? Which scheduling policies exhibit it, and which policies avoid it?


**Answer:** The **convoy effect** happens when short jobs arrive behind long jobs and must wait for the long job to complete before they get to run. **FIFO** suffers from it; any scheduling order that uses strict arrival order does. **SJF** avoids it by running short jobs first; **SRTF** avoids it by preempting in favor of shorter jobs; **Round Robin** avoids it by rotating every job forward on a fixed cadence, so no job waits longer than `(N-1) × slice` for its next turn.


**Q3.** Why is SJF impractical without oracle knowledge of job run lengths? What do real schedulers substitute for oracle knowledge?


**Answer:** SJF as stated assumes the scheduler knows each job's total CPU time in advance. In general, the scheduler does not — the job is a running program whose behavior depends on inputs, branches, allocations. Real schedulers substitute *past behavior* for prior knowledge: they estimate a job's likely future based on how it has behaved so far. MLFQ (Chapter 6) does this by watching whether a job uses its whole time slice (suggesting it is CPU-bound and should be deprioritized) or blocks quickly (suggesting it is interactive and should stay at high priority). This is not perfect but is a good approximation.


**Q4.** In a Round Robin scheduler with time slice 10 ms and 100 ready processes, what is the *worst-case* response time for a newly arriving interactive process?


**Answer:** In the worst case, the new process arrives just after a full round has begun, meaning all 100 existing processes must run their 10 ms slice before the new one gets its turn. Worst-case response time is $100 \times 10$
**Q5.** With 1 GHz CPU and 5 μs context-switch cost, compute the overhead percentage for Round Robin with slice lengths of 100 μs, 1 ms, 10 ms, and 100 ms.


**Answer:** Overhead per switch = 5 μs. Switches per second = $\frac{10^6 \text{ μs/s}}{\text{slice}}$
- **100 μs slice:** 10,000 switches/s → 50 ms overhead/s → **5%**.
- **1 ms slice:** 1000 switches/s → 5 ms overhead/s → **0.5%**.
- **10 ms slice:** 100 switches/s → 0.5 ms overhead/s → **0.05%**.
- **100 ms slice:** 10 switches/s → 0.05 ms overhead/s → **0.005%**.


So slices much shorter than context-switch cost are wasteful; slices much longer dilute response time without benefiting overhead. The "sweet spot" of 1–20 ms balances both in practice, which is what real schedulers use.


### Application Problems


**Q1.** Four jobs arrive at time 0: A (8 sec), B (4 sec), C (2 sec), D (6 sec). Compute average turnaround time for FIFO (in arrival order A, B, C, D), SJF, and Round Robin with a 1-second slice. Which performs best, and by how much?


Hint
Make a table for each scheduler showing each job's completion time, then average.


**Answer:**


*FIFO (A, B, C, D):*


- A: 0-8, turnaround 8
- B: 8-12, turnaround 12
- C: 12-14, turnaround 14
- D: 14-20, turnaround 20


*SJF (C, B, D, A sorted by length):*


- C: 0-2, turnaround 2
- B: 2-6, turnaround 6
- D: 6-12, turnaround 12
- A: 12-20, turnaround 20


*Round Robin, 1-sec slice:*
Jobs arrive in order A, B, C, D at time 0 and enter the ready queue in that order. With a 1-second slice, the scheduler runs the head of the queue for 1 sec and then moves it to the tail (unless it has finished). Total work across all jobs is 8 + 4 + 2 + 6 = 20 slices.


Time slots (each 1 sec):


- t=0: A runs. A has 7 remaining. B, C, D queued.
- t=1: B runs. B has 3 remaining. C, D, A queued.
- t=2: C runs. C has 1 remaining. D, A, B queued.
- t=3: D runs. D has 5 remaining. A, B, C queued.
- t=4: A runs. A has 6 remaining. B, C, D queued.
- t=5: B runs. B has 2 remaining. C, D, A queued.
- t=6: C runs. C has 0 remaining — C done at time 7! Turnaround 7.
- t=7: D runs. D has 4 remaining. A, B queued.
- t=8: A runs. A has 5. B, D queued.
- t=9: B runs. B has 1. D, A queued.
- t=10: D runs. D has 3. A, B queued.
- t=11: A runs. A has 4. B, D queued.
- t=12: B runs. B has 0 — B done at time 13! Turnaround 13.
- t=13: D runs. D has 2. A queued.
- t=14: A runs. A has 3. D queued.
- t=15: D runs. D has 1. A queued.
- t=16: A runs. A has 2. D queued.
- t=17: D runs. D has 0 — D done at time 18! Turnaround 18.
- t=18: A runs. A has 1.
- t=19: A runs. A has 0 — A done at time 20! Turnaround 20.


RR turnarounds: A=20, B=13, C=7, D=18. Average: $(20 + 13 + 7 + 18)/4 = 58/4 = 14.5$
*Summary:* SJF wins at **10 sec** average, FIFO is **13.5**, RR is **14.5**. SJF is best for turnaround; RR is worst. But RR has the best response time — every job starts by time 3.


**Q2.** Redo the RR calculation in Q1 with a 2-second slice. Is turnaround better or worse? Why?


**Answer:** With a 2-second slice:


- t=0-2: A runs, A has 6 left.
- t=2-4: B runs, B has 2 left.
- t=4-6: C runs, C has 0 left. C done at 6. Turnaround 6.
- t=6-8: D runs, D has 4 left.
- t=8-10: A runs, A has 4 left.
- t=10-12: B runs, B has 0 left. B done at 12. Turnaround 12.
- t=12-14: D runs, D has 2 left.
- t=14-16: A runs, A has 2 left.
- t=16-18: D runs, D has 0 left. D done at 18. Turnaround 18.
- t=18-20: A runs, A done at 20. Turnaround 20.


Average: $(20 + 12 + 6 + 18)/4 = 56/4 = 14$
Slightly better than 1-sec slice (14.5) because larger slices let short jobs finish earlier before context-switching to others. Not as good as SJF (10) because RR does not preferentially schedule short jobs — it just rotates. Response time suffers with longer slices: worst-case response moves from 3 to 6.


**Q3.** A system runs two types of jobs: (i) CPU-bound jobs that each want 100 ms of pure CPU; (ii) interactive jobs that want 2 ms of CPU, then block for 50 ms on I/O, then want another 2 ms of CPU, and so on. With FIFO (non-preemptive), describe the experience of an interactive user when ten CPU-bound jobs and one interactive job are submitted simultaneously.


**Answer:** Under non-preemptive FIFO, the ten CPU-bound jobs run in arrival order, each for 100 ms. If the interactive job arrives behind them, it waits 1000 ms (= 10 × 100 ms) before first running. Its response time is a full second. Every time it blocks for I/O (50 ms), the scheduler runs the next CPU-bound job to completion — another 100 ms — during which the interactive job's I/O finishes but it still cannot run. The interactive job's effective responsiveness is measured in seconds rather than tens of milliseconds. The user experience is unusable.


Under Round Robin (10 ms slice), the interactive job gets a slice within 110 ms of arrival, and every time it unblocks, it is scheduled within roughly 110 ms. Not great, but much better. Under a smart scheduler that recognizes I/O-bound jobs as interactive and boosts their priority (MLFQ, Chapter 6), the interactive job gets its slice within a few milliseconds of unblocking — the user experience is close to dedicated machine. This exercise motivates every scheduler discussion in Chapters 6–7.


**Q4.** A cluster runs SRTF on a workload where jobs arrive with a heavy-tail distribution: 99% of jobs complete in under 1 second; 1% take more than 1 hour. Under SRTF, what happens to the 1% (the long jobs)?


**Answer:** They suffer **starvation**. Every time a long job is mid-execution, short jobs keep arriving. Since short jobs have shorter remaining time than the long job, SRTF preempts the long job to run each short arrival. As long as short jobs keep arriving — which, in a heavy-tail workload, they continually do — the long job never gets to run.


Formally, the long job's turnaround time is unbounded if the arrival rate of short jobs is high enough. This is why pure SRTF is rarely used in production. Real schedulers add **anti-starvation** provisions: MLFQ periodically boosts long jobs' priority (Chapter 6); CFS uses vruntime so long-running jobs still get proportional share (Chapter 7). Any scheduler that gives absolute preference to a class of jobs eventually needs a mechanism to prevent the other class from starving.


**Q5.** A Round Robin scheduler with time slice 10 ms serves 10 interactive processes. Each process wants 5 ms of CPU, then blocks for 100 ms on I/O, then wants 5 ms, and so on. What fraction of the CPU does the scheduler keep busy? What happens if 5 CPU-bound processes (each wanting full slices, never blocking) are added?


**Answer:** With only the 10 interactive processes: each uses 5 ms out of every 105 ms cycle. Aggregate CPU demand is $10 \times (5 / 105) = 50/105 \approx 47.6\%$
Add 5 CPU-bound processes. They are always ready. Whenever an interactive process is blocked, the scheduler runs a CPU-bound one. CPU utilization jumps to 100%. In a Round Robin scheduler with 10 ms slices:


- Interactive processes still run for 5 ms each when ready (they block voluntarily before the slice expires).
- CPU-bound processes get full 10 ms slices.
- When an interactive process unblocks, it joins the back of the ready queue. It may wait behind one or more CPU-bound slices before running — so response time degrades to about 50 ms (5 CPU-bound × 10 ms) in the worst case.


Chapter 6 will show how MLFQ *preserves* good response time for the interactive jobs even when CPU-bound jobs compete, by priority-boosting processes that block voluntarily.


### Think Deeper


**Q1.** SJF is optimal for average turnaround under the assumption that all jobs arrive at time 0 and run lengths are known. Argue informally why no scheduler can do better.


**Discussion:** Consider any schedule of the jobs, laid out on a timeline. Each job's turnaround time is its completion time (since arrivals are all at time 0). The sum of turnaround times equals the sum of completion times. To minimize this sum, we want jobs to complete as early as possible.


The earliest any single job can complete is at time equal to its length. The second job completes at time = first job's length + second job's length, etc. So if jobs are ordered with lengths $L_1, L_2, ..., L_n$
This is the scheduling version of a more general principle: when summing multiples $\sum a_i w_i$
**Q2.** Real-world schedulers must balance multiple metrics that are all in tension: turnaround, response, fairness, priority. Which other approach could one take, besides adjusting the weighting of these metrics?


**Discussion:** One approach is **multiple classes of scheduling**. Rather than one scheduler optimizing a blend of metrics, the OS maintains multiple scheduling classes, each with its own policy. Real-time processes go into a real-time class with priority-based, no-preemption-within-class semantics. Interactive processes go into a CFS-like class. Batch processes go into a low-priority class. The kernel picks a class to service based on priorities, and within each class, that class's policy applies.


Linux does exactly this: `SCHED_FIFO` and `SCHED_RR` for hard real-time, `SCHED_DEADLINE` for deadline-driven real-time, `SCHED_NORMAL` (CFS) for general workloads, `SCHED_IDLE` for lowest-priority background work. The tension is not between metrics but between *classes of work*, with different policies for different classes.


Another approach is **user-visible knobs**: let users (or admins) express preferences via priorities (Unix nice values), cgroup weights, or explicit deadlines. The scheduler does not guess what matters; it is told.


Both approaches acknowledge the chapter's main lesson: no single metric captures scheduling quality, and the optimal policy depends on what the workload is. Classes and knobs turn "scheduling policy" from a fixed algorithm into a configurable surface.


## Chapter Summary


Scheduling is a policy decision on top of the mechanism (context switching) we built in Chapter 4. We introduced two core metrics — turnaround time and response time — and three baseline policies: FIFO (simple but suffers the convoy effect), SJF and SRTF (optimal for turnaround but need run-length knowledge and can starve long jobs), and Round Robin (excellent for response time but mediocre for turnaround). No single policy dominates; each occupies a point on the response-time-vs-turnaround tradeoff.


We also introduced the reality of I/O: when processes block, they leave the ready queue and do not compete for CPU. This implicitly rewards I/O-bound processes with small effective slice sizes, which aligns with wanting interactive programs to feel snappy. But a naïve scheduler does not exploit this pattern deliberately.


Chapter 6 will show how the **Multi-Level Feedback Queue (MLFQ)** combines the best of the schedulers seen here: SRTF-like behavior for unknown job lengths by observing behavior, Round-Robin-like responsiveness via small slices, and anti-starvation via periodic priority boosting. It is the scheduler behind every classic Unix (Solaris, FreeBSD, older Linux), and understanding it is the bridge between this chapter's idealized policies and the pragmatic designs in production.

© Socratopia — socratopia.app← PreviousLimited Direct Execution and Context SwitchingNext →The Multi-Level Feedback Queue•*None of the four dominate — response time and turnaround time pull opposite ways. Chapter 6's MLFQ approximates SRTF without knowing run lengths, just by watching processes behave. Want to see how it pulls that off?

Download FreeSocratopia · No reading required · No language barrier