# Chapter 8: Multiprocessor Scheduling


Every scheduler we have seen — FIFO, SJF, Round Robin, MLFQ, CFS — has been described as though the machine had a single CPU. That has not been true of production hardware for two decades. Modern servers have 16, 32, 64, even 128 cores. Laptops have 8 or more. Even phones have 8. Each core is a separate execution unit that can run a process independently. Scheduling a single-CPU machine is about *when* to run each process; scheduling a multiprocessor is about *when* **and** *where*.


This chapter addresses the new problems that arise when many cores must cooperate. A naïve solution — one giant shared runqueue, with every CPU taking the next process from the top — runs headfirst into contention: when every core needs the runqueue lock to schedule, the lock becomes a bottleneck and adding more cores stops helping. Real schedulers use **per-CPU runqueues** and carefully balance work across them, trading some theoretical fairness for dramatic gains in scalability.


Along the way, we introduce a concept we will meet repeatedly in later chapters: **cache affinity**. A process that has recently run on CPU 3 has its working set warm in CPU 3's caches. Migrating it to CPU 7 throws away that warmth; CPU 7 starts with cold caches and pays for every memory access until caches refill. Good multiprocessor schedulers respect affinity even when it slightly hurts instantaneous fairness — because the cache cost of ignoring affinity is often larger than the unfairness saved.


This is the last chapter of Threading Plan A's CPU-sharing arc. Chapter 9 begins the memory arc.


## 8.1 Cache Affinity: The Hidden Cost of Migration


Before we discuss scheduler design, consider what happens to a process's performance when it is moved from one CPU to another.


Every modern CPU core has private L1 and L2 caches (tens of KB to a few MB), sized to hold the working set of a running process. As the process runs, its code, stack, and hot data fill the cache. On a typical 2020s-era server CPU (Intel Ice Lake, AMD Zen 3), L1 hits take ~4 cycles, L2 hits ~12 cycles, L3 hits ~40–80 cycles, and main memory ~200–400 cycles. The difference between a process hitting its L1 and missing all the way to DRAM is roughly 100× in per-access latency. (Specific numbers depend on microarchitecture; ARM server parts and older Intel parts are in the same order of magnitude.)


A process running on CPU 3 for the last millisecond has, by now, a significant fraction of its working set resident in CPU 3's caches. Reschedule that process to CPU 7. CPU 7's caches contain a *different* process's data. Every memory access the migrated process does — code fetch, stack access, data lookup — misses. Over the next few milliseconds, the process's misses refill CPU 7's caches (at hundreds of cycles per miss, trending toward 200–400 for DRAM), slowly returning to normal performance.


The total cost of migration can be millions of cycles, or tens of milliseconds of reduced throughput. This cost is invisible to any scheduler that thinks only about CPU time shares. It manifests as real application slowdown.


### Definition: Cache Affinity


**Cache affinity** is the principle that a process performs best on the CPU where its working set is already cached. Moving a process to a different CPU incurs a performance penalty proportional to how much of its data was warm on the old CPU.


In plain language, this means: CPUs have memory of their own (caches), and processes benefit from returning to the CPU they ran on last. A scheduler that migrates processes freely, ignoring affinity, will have apparently-fair CPU accounting but measurably worse throughput.


Because of affinity, good multiprocessor schedulers have a rule of thumb: *prefer to leave a process on its last CPU*. Migrate only when the imbalance between CPUs is large enough to outweigh affinity cost. How to quantify that threshold is part of the scheduler's design.


## 8.2 Single-Queue Multiprocessor Scheduling


The simplest design extends single-CPU scheduling: one shared runqueue, every CPU consumes from it. Call this **single-queue multiprocessor scheduling (SQMS)**.


When a CPU becomes idle (its current process blocks or time-slice-expires), it acquires the runqueue lock, picks the next process, updates the queue, releases the lock, and runs the process. Every CPU sees the exact same runqueue ordering; scheduling decisions are globally consistent.


Two problems make this design impractical at scale.


### Problem 1: Lock contention


Every scheduling decision requires the runqueue lock. With 2 CPUs, the lock is held briefly, released quickly. With 64 CPUs all scheduling frequently (timer interrupts every 1 ms, plus additional events), the lock is contended: CPUs spin waiting for it, wasting cycles. The fraction of time CPUs spend waiting on the runqueue lock grows with the CPU count, and eventually scheduling overhead dominates.


This is a classic scalability wall: doubling the CPU count does less than double the throughput because a shared resource (the runqueue lock) has serialized access. The wall is not far off — on busy 32-core machines, SQMS lock contention can consume 5–15% of CPU in spin time alone. At 64 cores, it gets worse.


### Problem 2: No natural affinity


Under SQMS, a process's "home CPU" is effectively random: whichever CPU happened to be idle when the process was scheduled. The next time the process is chosen, a different CPU might pick it. Over even a few scheduling rounds, a process bounces among many CPUs, and its working set is cold on every one of them.


Some SQMS implementations add affinity hints: associate each process with a "preferred CPU," and only let that CPU pick it (unless that CPU is fully idle for too long). This imposes more complex bookkeeping and blurs the simplicity of the single-queue design.


## 8.3 Multi-Queue Multiprocessor Scheduling


The modern answer: **multi-queue multiprocessor scheduling (MQMS)**. Each CPU has its own runqueue. Scheduling decisions on each CPU happen independently; no inter-CPU locks are taken for the common case.


A new process, when created, is placed on one specific CPU's queue. That CPU schedules it. When it blocks, it remains associated with that CPU; when it unblocks, it is placed back on the same CPU's queue (assuming it is still a reasonable choice — more on this below).


Advantages:


- **No global lock.** Each CPU's runqueue lock is held briefly and only by that CPU (plus occasional cross-CPU operations we will discuss). Lock contention per CPU is independent of the CPU count.
- **Natural affinity.** A process stays on its home CPU by default. Its caches stay warm.
- **Scalable.** Doubling the CPU count doubles the runqueue count; scheduling overhead stays roughly constant per CPU.


Disadvantages:


- **Load imbalance.** If CPU 0's queue has 10 processes and CPU 7's queue has 1, CPU 7 is underused while CPU 0's processes wait. Something must balance.
- **Unfair proportional share.** If the scheduler is CFS-like (Chapter 7), each CPU gives its processes proportional share *locally*. A process alone on CPU 7 gets 100% of CPU 7; a process on CPU 0 sharing with 9 others gets 10% of CPU 0. The weights say they should be equal, but the per-CPU accounting does not know that.


Both disadvantages are addressed by **load balancing**.


## 8.4 Load Balancing


Every so often, the scheduler examines all runqueues and decides whether to migrate processes from heavier queues to lighter ones. The policy is:


1. Identify the most-loaded and least-loaded CPUs.
2. If the difference exceeds a threshold (say, 25% of load), migrate one or more processes from busy to idle.
3. Otherwise, do nothing.


The "load" measure can be count of ready processes, total weight, or expected CPU demand. Linux's CFS uses total weight (sum of per-process weights), because that reflects proportional-share fairness: a CPU with a high-weight process is "heavy" even if it has only one process.


Migration is expensive because of affinity. Load balancing tries to minimize migration: don't move a process if the imbalance is minor; pick the process with the smallest cache footprint if possible.


### Work stealing


An alternative, popular in user-level task schedulers (Cilk, Go's runtime, Rust's Tokio), is **work stealing**: when a CPU becomes idle, it "steals" work from a busier CPU's queue. The idle CPU initiates the migration, pulling work rather than the source CPU pushing.


Advantages: lazy — migration happens only when needed (when a CPU would otherwise idle). No threshold heuristics; the idle CPU just grabs work.


Kernel schedulers use a hybrid: periodic passive balancing (every few hundred ms) plus active balancing when a CPU is about to idle with work available elsewhere.


## 8.5 Dealing with Unequal Queues


What if load balancing is not enough? Consider 4 processes on a 3-CPU machine:


- CPU 0: A, D
- CPU 1: B
- CPU 2: C


CPU 0 has 2 processes; CPUs 1 and 2 have 1 each. The imbalance is 1 process. Load balancing might or might not act, depending on the threshold.


If CFS-like scheduling is used locally, A and D each get 50% of CPU 0 (total CPU: 0.5 + 0.5 = 1.0 for CPU 0). B gets 100% of CPU 1 (total: 1.0). C gets 100% of CPU 2 (total: 1.0). Global share: A=0.5, B=1.0, C=1.0, D=0.5. Not equal, despite all having equal weight.


Linux's load balancer periodically migrates A (or D) from CPU 0 to, say, CPU 2, so that over time each process gets roughly equal CPU. With 4 processes and 3 CPUs, the target share per process is 4/3 = ~1.33 "CPU seconds per second" — 75% each, averaged.


Achieving this requires migration: at some times A runs on CPU 0 alone, other times A runs on CPU 2, sharing with C. The migration penalties accumulate, but by keeping migrations infrequent, the overhead is small compared to the gained fairness.


## 8.6 Gang Scheduling and Specialized Workloads


A final category of multiprocessor scheduling: workloads where processes need to run *together* on multiple CPUs for coordinated work.


**Gang scheduling** schedules a group of related processes (a "gang") simultaneously. If they cannot all be scheduled, none is. This is critical for parallel scientific codes that use barriers: if one process is late to the barrier, every other process is stuck waiting, wasting CPU.


Gang scheduling is outside CFS's default behavior (which schedules each process independently). It is used in HPC batch systems (Slurm, Moab, old IBM LoadLeveler) and some VM schedulers (VMware ESXi for SMP VMs). The tradeoff is fragmentation: a gang of 32 processes can only be scheduled when 32 CPUs are available — if some are busy, the gang waits, even if nonmembers are ready to run.


For typical server and desktop workloads, gang scheduling is overkill. Most processes do not need synchronized scheduling. Linux does not gang-schedule by default; admins who need it configure it explicitly.


## 8.7 NUMA: When Memory Is Not Uniform


Modern multi-socket servers have a wrinkle: memory is not uniform. A 2-socket server has two CPU sockets, each with its own memory. A process on socket 0 accessing memory physically attached to socket 0 is fast (~80 ns). Accessing memory on socket 1 is slower (~150 ns) because the access traverses the inter-socket interconnect.


This is **Non-Uniform Memory Access (NUMA)**. It is not a problem on single-socket machines; it emerges in 2-socket, 4-socket, 8-socket servers.


NUMA affects scheduling because a process's memory is usually allocated on the NUMA node where it first ran. Migrating the process to a different NUMA node means its memory is now "remote" — every access is slower. This is worse than L1/L2 cache cost because memory is larger and the penalty is a fixed 2× or so on every access, not just the first.


NUMA-aware schedulers add a rule to the load balancer: *prefer to migrate within a NUMA node; migrate across nodes only when imbalance is severe*. Linux's CFS became NUMA-aware in 2.6.30+ and has been refined repeatedly.


Additionally, the OS may migrate a process's *memory* when migrating the process — copying physical pages to the new NUMA node so subsequent accesses are local again. This is a significant operation (copying megabytes of memory) and is done only for processes expected to stay on the new node for a long time.


The rule of thumb: for multi-socket NUMA machines, keep processes on their original socket whenever possible. Modern Linux does this; older versions did not, with measurable performance cost.


## 8.8 Tying Back to the Single-CPU Story


How does everything we learned in Chapters 5–7 apply to multi-CPU?


**Scheduling policy** (FIFO, SJF, RR, MLFQ, CFS) applies *within* each CPU's runqueue. Linux uses CFS locally on each CPU, with its own red-black tree per CPU. Fairness is a two-level story: locally within a CPU, globally across CPUs via load balancing.


**Context switches** (Chapter 4) are per-CPU events. The mechanism is unchanged.


**Timer interrupts** fire on every CPU independently, triggering local scheduling decisions. Inter-CPU interrupts (IPIs) are used for cross-CPU coordination (e.g., triggering load balancing on an idle CPU).


**Priority** is expressed the same way (nice values, cgroup weights) and propagates naturally: a high-weight process is more attractive to keep on its local CPU, and the load balancer takes weight into account.


So multi-CPU scheduling adds a *new* layer (per-CPU queues, balancing, affinity) without replacing anything. The scheduler designers and kernel implementers carry the cost of that layer; the user-visible model ("processes get fair, proportional CPU shares") is preserved.


## 8.9 Wrapping Up Threading Plan A


This chapter closes the CPU-sharing arc. Over seven chapters we traced:


- **Chapter 2**: one process owns the whole CPU.
- **Chapter 3**: the `fork` API creates more processes. Now we have many; the CPU must be shared.
- **Chapter 4**: the kernel can preempt and context-switch — the mechanism of sharing.
- **Chapters 5–7**: the policy of sharing — which process runs, for how long, at what priority.
- **Chapter 8**: the reality of modern hardware — many CPUs, cache affinity, NUMA, load balancing.


A process, from its perspective, has a virtual CPU: the OS gives it CPU cycles in some pattern, and it runs as if it owns the machine (except for being paused occasionally). The virtual CPU's capacity is the process's share of real CPU time. Across all the processes on a system, the real hardware's CPU seconds are divided among them according to scheduling policy.


Now we turn to **memory**. The next seven chapters build the second virtual resource: the address space. Every process will believe it owns a large, private memory — starting at address 0, extending to the end of the address space — while actually sharing the finite physical DRAM with every other process. The mechanisms for achieving this — base-and-bounds, segmentation, paging, TLBs, multi-level page tables, swapping — are the subject of Chapters 9–15. Along the way, Threading Plan B ("the page fault — a complete story of one memory reference") will unfold: by the end of Chapter 14 you will be able to trace every nanosecond of `int *x = malloc(1024); *x = 42;`.


## 8.10 Exercises


### Concept Check


**Q1.** Define cache affinity. Why does it matter for scheduler design?


Hint
Section 8.1.


**Answer:** **Cache affinity** is the principle that a process runs best on the CPU where its working set is already cached. Moving it to a different CPU incurs many cache misses as the new CPU refills caches with the process's data. It matters for scheduler design because a scheduler that migrates processes freely (for fairness) loses the affinity benefit — migration has a performance penalty on the order of microseconds per migration. Good schedulers prefer leaving processes on their last CPU unless the imbalance is severe enough to justify the affinity cost.


**Q2.** Explain the lock-contention problem of single-queue multiprocessor scheduling. Why does it scale badly with CPU count?


**Answer:** In SQMS, every scheduling decision on any CPU requires the runqueue lock. With a few CPUs, the lock is briefly held and released; contention is minor. As CPU count grows, more CPUs want the lock at the same time. The hardware serializes access (one CPU at a time can hold the lock); the rest spin waiting. The fraction of CPU time spent spinning grows with CPU count. At high core counts (32+), this can easily consume 5–15% of CPU in spin time alone, and the system's scheduling throughput approaches a ceiling set by the lock's bandwidth, not by the work being done. This is a classic scalability wall.


**Q3.** What is the main advantage of multi-queue multiprocessor scheduling? What problem does it introduce?


**Answer:** The main advantage is scalability: each CPU has its own runqueue and its own lock, so scheduling decisions happen in parallel across CPUs without cross-CPU contention. Additionally, processes stay on their home CPU by default, preserving cache affinity. The problem introduced is **load imbalance**: if processes are not evenly distributed across CPUs, some are busy while others are idle, and proportional-share fairness across CPUs is not guaranteed locally. Periodic load balancing addresses this but adds complexity and costs migrations.


**Q4.** What is NUMA, and why does it complicate multiprocessor scheduling?


**Answer:** **NUMA (Non-Uniform Memory Access)** describes systems where different CPUs (or sockets) have different access speeds to different regions of physical memory. A CPU accessing memory on its local NUMA node is fast; accessing memory on a remote node is slower by 2× or more. This complicates scheduling because a process's memory is typically allocated on the node where it first ran. Migrating the process to another node makes all its subsequent memory accesses remote, potentially halving its effective speed. NUMA-aware schedulers prefer intra-node migrations and avoid cross-node migrations unless imbalance is severe. In some cases, the OS migrates the memory too, copying physical pages to follow the process.


**Q5.** What is gang scheduling, and when is it useful?


**Answer:** **Gang scheduling** schedules a group of related processes simultaneously — if the whole gang cannot run, none does. It is useful for parallel workloads that synchronize at barriers: if some gang members are delayed, others waste CPU at the barrier waiting. By ensuring all members run together, gang scheduling maximizes progress. It is common in HPC batch systems (Slurm, older LoadLeveler) and in SMP VM scheduling (VMware ESXi). It is not the default in general-purpose OSes because (a) most workloads do not need it; (b) it can fragment CPU availability, blocking the gang until enough CPUs are free simultaneously. Linux does not gang-schedule by default; it is an explicit configuration for specialized workloads.


### Application Problems


**Q1.** A 16-CPU server runs 80 equal-weight processes under CFS. Load is evenly distributed: 5 processes per CPU. Each process receives 20% of CPU time (sched_latency / 5). Now one CPU crashes (15 CPUs left). What happens if the scheduler does not rebalance? What happens if it does?


Hint
Track where the 5 processes from the crashed CPU go, and what share each process ends up with.


**Answer:**


*No rebalance:* The 5 processes on the crashed CPU are moved to some other CPU (OS must recover them). If they are all dumped on CPU 0, CPU 0 now has 10 processes, CPUs 1–14 still have 5 each. Processes on CPU 0 get 10% each of CPU 0 (half their old share); processes on other CPUs still get 20% each. Unfair: 5 processes get 10%, 75 processes get 20%.


*With rebalance:* 5 processes must be redistributed. If they are spread one each to 5 other CPUs, those CPUs now have 6 processes instead of 5. Each process on those CPUs gets ~16.7% (100/6). Processes on the other 9 CPUs still get 20%. Less uneven but still some disparity. A better rebalance moves processes to equalize: total processes is 80, total CPUs is 15, so ~5.33 per CPU. 5 CPUs get 6 processes, 10 CPUs get 5 processes. Minimum per-process share: 16.7% (on busier CPUs), 20% (on others). Fairness is approximately preserved, trading some migrations for smoothed shares.


This exercise shows the tradeoff: perfect fairness requires continuous rebalancing (and many migrations); coarse rebalancing accepts some unfairness for affinity.


**Q2.** A process has been running on CPU 3 for 10 ms, during which it has brought 200 KB of working set into CPU 3's L1 and L2 caches. Its next 10 ms of execution, running on CPU 3, executes 10 million instructions. If migrated to CPU 7 (cold cache), estimate the overhead cost: what fraction of those 10 million instructions are delayed by cache misses?


**Answer:** Assume 200 KB of working set maps to ~3000 cache lines (64 bytes each). On cold CPU 7, each line must be fetched — say, 300 cycles per fetch (mix of L3 and DRAM). Total miss cost: 3000 × 300 = 900,000 cycles.


Assume CPU 7 runs at 3 GHz. Without misses, 10 ms of execution corresponds to 30 million cycles. With 900 K cycles of miss overhead, execution takes 30.9 M cycles, or about 3% longer. Only the first ~3 ms are slow (while the cache refills); later milliseconds run at normal speed.


Across 10 million instructions, about 3% are delayed — 300,000 instructions are effectively redone (on cold L1) compared to the uninterrupted case. In throughput terms, migration cost this process ~3% of its next 10 ms of work. On a loaded system, where migrations might happen every few ms, this adds up.


A scheduler that migrates every process every 1 ms would sustain 10% overhead or worse. Real schedulers migrate much more rarely — perhaps once per 100 ms at the fastest — keeping overhead under 0.1–1%.


**Q3.** Under Linux CFS with 4 CPUs, 16 equal-weight processes run. Processes P1–P4 are on CPU 0; P5–P8 on CPU 1; P9–P12 on CPU 2; P13–P16 on CPU 3. A new process P17 is created and placed on CPU 0 (making it busier). What does the load balancer do, and how soon?


**Answer:** The new process on CPU 0 makes CPU 0 have 5 processes while others have 4. Imbalance is 1 process. Linux CFS's load balancer runs periodically (default every 100–1000 ms on idle CPUs, more often for busy systems) and on demand when a CPU runs out of work.


With 25% imbalance threshold (one common default), 1/4 = 25% imbalance exactly matches the threshold. The load balancer migrates one process from CPU 0 to one of CPUs 1–3 — in fact, often to CPU 3 if that CPU recently went idle, or spreads to any CPU that looks less loaded. Specifically, it picks a migration candidate from CPU 0 — typically the least-recently-run process (which has lost more cache affinity) to minimize migration cost.


Timing: within a scheduling-tick (on the order of 1–10 ms) to within a load-balance interval (100 ms to 1 s). Typical: within 100 ms of P17's creation, one of {P1..P5} is migrated off CPU 0, restoring balance.


If imbalance is transient (P17 exits immediately), the balancer may not act. Linux tuning avoids excessive migration for short-lived imbalances.


**Q4.** A 2-socket NUMA server has 16 cores per socket (32 total). A database process was running on socket 0 with 8 GB of memory allocated locally. The load balancer decides to migrate it to socket 1. Describe the performance impact immediately after migration and over time.


**Answer:**


*Immediately after:* Every memory access the process makes goes across the inter-socket interconnect, costing 150 ns instead of 80 ns per access — ~2× slower. For a memory-bound database, this is a major slowdown: roughly 50% less effective throughput.


*Over time:* The OS may detect the migration and decide to *migrate the memory* — copy the 8 GB of physical pages to socket 1's memory. This takes time: 8 GB at, say, 10 GB/s memory bandwidth → 800 ms of copying. During that copy, the process can run but any access to still-remote pages is slow.


After memory migration completes: all accesses are local again, full performance restored.


*What the scheduler should have done:* Prefer to migrate within the same socket. If it had migrated from core 3 to core 5 (both on socket 0), no memory migration would be needed. Only cross-socket migrations trigger the 2× slowdown.


This is why Linux's NUMA-aware scheduler has a strong preference for intra-socket migrations and avoids cross-socket migrations unless imbalance between sockets is severe. Without NUMA awareness, such cross-socket migrations are common in standard load balancers and result in mysterious database slowdowns — one of the more famous "why is my server suddenly slow?" debugging stories of the 2000s.


**Q5.** On a 32-core machine, what is more scalable: SQMS with a per-CPU affinity cache (so processes are soft-assigned a home CPU, and the single runqueue is consulted only when no affine CPU is idle), or pure MQMS with periodic load balancing? Argue your answer.


**Answer:** Pure MQMS is more scalable.


The affinity-cache SQMS reduces but does not eliminate contention on the shared runqueue. Every time a CPU is idle and its affine process is already running elsewhere (common during load imbalance or for new processes), the CPU consults the shared queue, contending for the global lock. At 32 cores with frequent context switches (say, every few ms), this contention rises with core count.


MQMS has no shared lock on the common path. Each CPU's runqueue lock is local and contended only briefly. Load balancing, which does require cross-CPU coordination, happens rarely (every 100 ms or more) and touches only a couple of CPUs at a time. Overhead is amortized.


For small core counts (say 2–4), the difference is minor. For 32+ cores, MQMS scales essentially linearly while SQMS (even with affinity cache) plateaus. Linux's scheduler moved fully to MQMS in the O(1) scheduler (2001) and has kept that structure in CFS.


### Think Deeper


**Q1.** CFS's red-black tree per CPU gives O(log n) scheduling on each CPU. Load balancing, done every 100 ms or so, is O(n) across all CPUs. For a 1000-core machine, is there a scalability concern with this model? What might a research scheduler do differently?


**Discussion:** At 1000 cores, even O(log n) per-CPU operations are cheap (log 100 &#x3C; 7). The concern is load balancing: an O(n) scan across 1000 CPUs every 100 ms means potentially evaluating millions of processes, visiting 1000 runqueues, taking and releasing 1000 locks. This has been measured as a real overhead on large servers.


Research approaches include:


- **Hierarchical load balancing.** Group CPUs into clusters (e.g., 16 per socket, 4 sockets per node). Balance within a cluster frequently, across clusters rarely. The total work is proportional to log n or smaller.
- **Lazy balancing.** Do not scan; act only when a CPU would otherwise idle. A work-stealing approach fits here.
- **Affinity-based partitioning.** Explicitly pin classes of work to subsets of CPUs (cgroups, containers with CPU masks). The scheduler never considers migrating out of the mask. At 1000 cores, this is a normal administrative practice.


Linux's CFS has evolved to include all three ideas in various forms. Pure "scan all CPUs periodically" does not scale; production schedulers combine many heuristics.


**Q2.** Gang scheduling is criticized for fragmentation: if a gang of 64 processes cannot all be scheduled together because 62 CPUs are free, none runs. Is there a way to get gang scheduling's benefit (no wasted barriers) without its cost (fragmentation)?


**Discussion:** Several partial answers:


- **Relax the gang requirement.** Instead of requiring simultaneous scheduling, schedule gang members "close together in time" — e.g., all 64 within a 1 ms window. This avoids the worst of the barrier problem (barrier waits would be at most 1 ms) while allowing the scheduler to pack smaller gangs in gaps. This is sometimes called "co-scheduling."
- **Spin-then-block barriers.** Change the workload: instead of blocking on a barrier (which wastes CPU when gang members are not scheduled), spin briefly and then block. If other gang members arrive within spin time, no blocking. If not, the blocking releases CPU.
- **Invest in scheduler-visible barriers.** If the scheduler knows a process is waiting at a barrier for other processes, it can preemptively schedule those processes to let the barrier clear. MCS-style "waited-for" hints.


The tension is: gang scheduling pushes complexity into the scheduler; alternatives push it into the workload (modified barriers, cooperative blocking). Modern HPC uses both — Slurm (gang-scheduling batch manager) plus MPI barrier libraries that spin briefly.


## Chapter Summary


Multiprocessor scheduling extends single-CPU scheduling with new challenges: cache affinity (a process's working set lives in a specific CPU's caches and migrating damages performance), lock scalability (a shared runqueue does not scale past a handful of cores), and NUMA (cross-socket access is meaningfully slower than local). Modern schedulers like Linux's CFS handle this with per-CPU runqueues, periodic load balancing that respects affinity, and NUMA-aware placement. Gang scheduling addresses tightly-coupled parallel workloads but is not the default.


Threading Plan A, which began in Chapter 2 with one process owning everything, concludes here. Each chapter added competitors and mechanisms: fork (Ch. 3), context switch (Ch. 4), scheduling policy (Ch. 5–7), and multi-core realities (Ch. 8). A process now sees a virtual CPU that shares real CPU resources fairly and efficiently with many others.


From here, Chapter 9 opens the memory arc and begins Threading Plan B. The fundamental question: when many processes each want to use memory, how does the OS give each one a private, protected address space? The answer is virtual memory — the most important abstraction after the process itself. We begin by defining the address space and asking *what a memory reference actually does.*

© Socratopia — socratopia.app← PreviousProportional Share and the Linux CFSNext →Chapter 9. The Address Space Abstraction•*Threading Plan A closes here — from one process owning everything in Chapter 2 to multicore reality now. Ready to flip into the memory arc and trace *x = 42 all the way down to DRAM with me?

Download FreeSocratopia · No reading required · No language barrier