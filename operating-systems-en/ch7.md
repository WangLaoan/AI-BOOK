# Chapter 7: Proportional Share and the Linux CFS


MLFQ (Chapter 6) optimizes for turnaround-like behavior by approximating SJF, treating "short jobs" and "interactive jobs" as aligned. A different school of thought dispenses with the classification entirely and asks: what if we just give each process a fair, proportional share of the CPU?


**Proportional-share scheduling** is a family of algorithms where the scheduler's goal is to guarantee that over a time window, each process receives a share of CPU proportional to its assigned weight. A process with weight 2 gets twice the CPU of a process with weight 1, in the same wall-clock interval.


This chapter introduces the idea with two simple proportional-share schemes — **lottery scheduling** and **stride scheduling** — then builds up to the Linux **Completely Fair Scheduler (CFS)**, which has been Linux's default scheduler since 2007 and runs on a majority of the world's servers today. CFS's central idea is the **virtual runtime (vruntime)**: a per-process counter that accumulates CPU usage, weighted by process priority, and is used to pick the next process to run. The mechanism is simple; the semantics are clean; the implementation is a red-black tree.


## 7.1 Why Proportional Share?


MLFQ's categorical thinking — interactive vs CPU-bound — is a heuristic. It works for most workloads, but it has quirks:


- Parameters (queue count, slice lengths, allotments, boost interval) are not motivated by a single principle. They are tuned.
- A process that changes behavior is misclassified for a while after the transition.
- "Priority" in MLFQ is binary-like: you are either at Q2 or not, and priority nudges (nice values in Unix terms) influence the scheduler in ad-hoc ways.


Proportional-share thinking starts from a different premise. Say "process X should receive 30% of the CPU" and mean it literally: over a 100 ms window, X should run 30 ms. No classifications. No feedback queues. The scheduler's job is to deliver the promised share, period.


If every process has equal weight, every process gets equal share. If you tell the scheduler "this process is more important" (via a priority / nice value / cgroup weight), that process gets proportionally more. The scheduling rule is one line: *pick the process whose measured usage is furthest behind its target*.


This single principle elegantly handles every case MLFQ handles with rules:


- Interactive processes that block often consume less than their target share while blocked, so when they unblock they are "behind" and run immediately (good response time).
- CPU-bound processes that run continuously use their share steadily and are never dramatically behind — they do not preempt other processes except at scheduling boundaries.
- Priority is naturally expressed as weight: weight 2 = twice the share = twice the CPU.


The question is how to make proportional share efficient. Naïve implementations can be slow or unfair. Three increasingly sophisticated algorithms follow.


## 7.2 Lottery Scheduling


The simplest proportional-share scheme. Each process holds some number of **tickets** corresponding to its weight. A process with 100 tickets has more claim to the CPU than one with 50.


At each scheduling decision, the scheduler picks a random ticket. The process holding that ticket runs. Expected share: proportional to tickets held.


**Example.** Process A has 75 tickets, B has 25. Total 100 tickets. In expectation, A runs 75% of scheduling slots, B runs 25%. Over many slots, the proportions converge to these values.


Lottery scheduling's virtues:


- **Simple**: the entire scheduling decision is one random number and one comparison (plus a ticket-search structure).
- **Compositional**: adding processes or changing weights does not require reorganizing queues.
- **Probabilistically fair**: over large enough time windows, shares match weights.


Its vices:


- **Bursty fairness**: in any given 10-slot window, the random choice could favor A (say 9 of 10 slots) or B; fairness is only good in the long run.
- **No good story for a process that just arrived**: random choice does not care about whether a process has been idle or active.


Stride scheduling addresses these.


## 7.3 Stride Scheduling


Deterministic variant of lottery scheduling. Each process has a **stride** inversely proportional to its weight: a heavy process has a short stride, a light process has a long stride. A process has a **pass** value, initially 0. The scheduler picks the process with the minimum pass value, runs it, and then increments its pass by its stride. The process with the next-lowest pass runs next, and so on.


**Example.** A has weight 100 (stride = 1000/100 = 10, say), B has weight 50 (stride = 20). Both start with pass = 0.


- Pick lowest pass: tie. Run A (arbitrary tie-break). A's pass becomes 10.
- Pick lowest: B (pass 0). Run B. B's pass becomes 20.
- Pick lowest: A (pass 10). Run A. A's pass becomes 20.
- Pick lowest: tie. Run one (say A). A's pass becomes 30.
- Pick lowest: B (pass 20). Run B. B's pass becomes 40.
- Pick lowest: A (pass 30). Run A. A's pass becomes 40.
- Pick lowest: tie. Run A. A's pass becomes 50.
- ...


The pattern: over any longer interval, A runs twice as often as B, matching the weight ratio. Deterministic, precise, and always within a bounded margin of the exact ratio.


Stride scheduling's niceness is deterministic fairness. Its weakness is that an arriving process with pass = 0 can dominate the next several scheduling slots simply because it is furthest behind. To handle arrivals, new processes are initialized to the minimum current pass (so they are "just caught up"). This small adjustment is one of several details that CFS handles more cleanly.


## 7.4 The Completely Fair Scheduler (CFS)


Linux's CFS, introduced in 2.6.23 (2007) by Ingo Molnár, took the proportional-share idea and made it the default Linux scheduler. It replaced the O(1) scheduler (an MLFQ descendant) for three reasons:


1. **Cleaner semantics.** Proportional share is one rule, not five. No voodoo constants for queue counts and boost intervals.
2. **Better fairness.** Under the O(1) scheduler, certain workload mixes could produce unfair results; CFS gives every process its proportional share by construction.
3. **Competitive performance.** Despite its simplicity, CFS benchmarks competitively with the O(1) scheduler on most workloads.


### The vruntime


CFS gives each process a **virtual runtime (vruntime)**: a monotonically increasing counter tracking CPU time used, weighted by process priority.


$\text{vruntime increase} = \text{actual runtime} \times \frac{\text{default weight}}{\text{process weight}}$← PreviousThe Multi-Level Feedback QueueNext →Multiprocessor Scheduling•*The closing note on DPDK and kernel-bypass is honest: however fair CFS is, a 100 Gbps hot path routes around it entirely. Want to head into Chapter 8 together and see how CFS survives on many cores?

Download FreeSocratopia · No reading required · No language barrier