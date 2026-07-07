# Chapter 1: The Concurrency Promise (Faster) and the Reality (Harder)


A trading firm runs its order matcher single-threaded for a year. The code is tight. Latency is good. Then a competitor announces sub-microsecond matching, and management asks the obvious question: can we parallelize this? The senior engineer sits down on Monday morning, splits the matcher into producer and consumer threads, runs the tests, and ships. On Tuesday afternoon, a stop-loss order fires at the wrong price for one customer in Singapore. The unit tests still pass. The integration tests still pass. The customer is owed forty thousand dollars.


This chapter is about why that happens.


## 1.1 Concurrency is not parallelism


Two words get used as if they meant the same thing. They do not.


**Concurrency** is a property of a program's structure. A program is concurrent if it is organized as multiple independent tasks whose execution can be interleaved. A web server that handles two hundred connections by switching among them is concurrent even if it runs on a single core.


**Parallelism** is a property of execution. A program executes in parallel when multiple operations happen at the same instant on different physical hardware (cores, GPUs, machines). A single-threaded program cannot execute in parallel. A concurrent program may or may not execute in parallel, depending on the hardware and runtime.


Rob Pike's slogan from a 2012 Go talk has stuck because it gets the distinction right: *concurrency is about dealing with lots of things at once; parallelism is about doing lots of things at once.*


To make this concrete, consider four scenarios:


| Scenario | Concurrent? | Parallel? |
|---|---|---|
| Single-threaded program processing one request at a time | No | No |
| Single-threaded JavaScript event loop handling 200 connections | Yes | No |
| Python's `multiprocessing` running 8 worker processes computing prime factorizations | Yes | Yes |
| GPU kernel computing 4096 dot products in lockstep | Arguably no (no independent tasks) | Yes |


The fourth row is the one that surprises people. SIMD and GPU lockstep execution is *parallel without being concurrent* in the strict sense: every lane runs the same instruction at the same time, so the lanes are not "independent tasks." We will revisit this in Chapter 3 when discussing memory models.


For the rest of the book, when we say "concurrent program," we mean a program structured as multiple independent tasks. When we say "parallel program," we mean a concurrent program whose tasks happen to run simultaneously on multiple cores. Most of the hard problems are *concurrency* problems, not parallelism problems: they would still bite you on a single core, because the source of trouble is the *interleaving*, not the simultaneity.


### Common Misconception


*"My program is fast on my eight-core laptop, so it's parallel."*


Not necessarily. A program with one CPU-bound thread and seven idle threads is not running in parallel; it is running in serial with extra threads sitting around. To check whether a program is actually parallel, measure CPU time vs wall time:


- If `cpu_time ≈ wall_time` and you have one busy thread, you are running serial.
- If `cpu_time ≈ N × wall_time` with `N` busy threads, you are running parallel across `N` cores.
- If `cpu_time > wall_time` but only slightly, you have some parallelism mixed with synchronization overhead.


On Linux, `time` reports `user`, `sys`, and `real`; a program with eight-way parallelism on a CPU-bound workload should have `user + sys ≈ 8 × real`. If it has `user + sys ≈ real`, your "parallel" program is serial in disguise.


## 1.2 Why correct concurrent programs are hard


A sequential program has one execution order: top to bottom, one statement at a time. To reason about its behavior, you read the code.


A concurrent program with two threads, each executing ten instructions, has a number of possible interleavings that you might compute as "binomial coefficient of 20 choose 10," which is 184,756. That is the number of distinct orderings in which the twenty instructions can be observed, assuming each thread's instructions are executed in program order. With three threads of ten instructions, the count climbs into the trillions. With memory reordering (Chapter 3) and instruction-level parallelism, even a single thread's "program order" is not the order the hardware actually executes — so the real interleaving count is larger still.


This is the central difficulty of concurrent programming: **the space of possible behaviors is exponential in the number of concurrent tasks, and your tests probably only explore a few of those behaviors.**


Why don't they explore more? Three reasons:


1. **Scheduling determinism.** On a quiet developer machine, the OS scheduler tends to produce similar interleavings run after run. The "rare" interleaving that triggers a bug may require specific timing that occurs only under load.
2. **Test environment differs from production.** Your CI runs on two cores; production runs on sixty-four. Your CI uses a stub for the network; production has real latency. Each difference shifts the interleavings the program actually exercises.
3. **Memory-model effects are invisible without specific tooling.** A program that "works" on x86 (strong memory ordering) may fail on ARM (weak ordering) because the x86 hardware silently enforces an ordering the code did not request. Without ThreadSanitizer or the Rust `loom` crate (Chapter 24), you will not see the bug until production runs on a different CPU.


The senior engineer at the trading firm hit all three. The tests passed because the scheduler on the dev machine happened to interleave operations in a benign order. The production load shifted timing. And the customer-affecting bug — a stale price read during a window between two writes — required exactly the interleaving that the tests never produced.


## 1.3 The five canonical bugs


Concurrent programming has its own family of bugs. Five of them appear so often, in so many languages, that they deserve names. Learning to spot the shape of each is the first concurrency skill.


### Definition: Race condition


A race condition is a defect in which the correctness of the program depends on the timing or ordering of independent operations, and that timing is not constrained by the program's logic.


In plain language, this means: two threads touch the same data without coordination, and the outcome depends on who got there first. "Got there first" is not specified by the program, so the outcome is non-deterministic, and the program may produce different answers on different runs or on different machines.


A canonical example is an unsynchronized counter:


```
counter = 0

def worker():
    global counter
    for _ in range(100_000):
        counter += 1   # read, increment, write — not atomic

threads = [Thread(target=worker) for _ in range(8)]
for t in threads: t.start()
for t in threads: t.join()

print(counter)
# Expected: 800,000
# Actual:   typically 200,000–600,000 with the GIL,
#           typically much less without it
```


The bug is in `counter += 1`. That single Python statement reads `counter`, increments the local copy, and writes it back. If two threads interleave their reads and writes: one reads, the other reads (sees the same old value), one writes, the other writes (overwriting): the increment is lost. With CPython's GIL in 3.13 and earlier, the interpreter happened to make this less catastrophic, but the GIL was never a substitute for synchronization, and free-threaded Python (PEP 703; Chapter 22) removes even that fig leaf.


### Definition: Deadlock


Deadlock is a state in which two or more threads are each waiting for a resource held by another, so none can make progress.


In plain language, this means: thread A holds lock L1 and is waiting for lock L2; thread B holds L2 and is waiting for L1. Neither thread can release its lock until it acquires the other, and neither can acquire the other until the other thread releases: so both threads are stuck, forever, doing nothing.


The four conditions for deadlock, due to Coffman in 1971, are: mutual exclusion (only one thread can hold the resource), hold-and-wait (a thread holding one resource may request another), no preemption (the system cannot forcibly take a resource from a thread), and circular wait (a cycle exists in the resource graph). All four must hold simultaneously, so breaking any one prevents deadlock. The conventional fix is to break circular wait by establishing a global lock order: every thread that needs L1 and L2 must always acquire L1 first, then L2. Chapter 9 develops this fully.


### Definition: Livelock


Livelock is a state in which two or more threads are constantly changing state in response to each other, without any making progress toward useful work.


In plain language, this means: imagine two people in a corridor each politely stepping aside, only to step into each other's new path, repeatedly. Neither is stuck (each is moving) but neither is getting anywhere. In code, livelock often arises from retry logic that responds to contention by backing off and retrying in lockstep: the retries themselves collide. The fix is randomized backoff with jitter: add randomness so the two threads do not collide identically on every retry.


### Definition: Starvation


Starvation is a state in which a thread is repeatedly denied a resource it needs, even though the resource is regularly available, because other threads keep getting it first.


In plain language, this means: a low-priority thread waiting on a read-write lock may never acquire the write lock if a steady stream of readers keeps refreshing the read lock. Strict reader-preferring rwlock policies can starve writers indefinitely (Chapter 7). The fix is typically a policy change: switch to writer-preferring, or use a fair queue.


### Definition: Lost update


A lost update is a special case of race condition: one thread's write to shared state silently overrides another thread's earlier write, with the result that the earlier write has no observable effect.


In plain language, this means: the counter example above is a lost-update bug. So is the database pattern of "read the row, modify it in application code, write it back" without optimistic-locking version checks: a second writer can clobber the first writer's update. Lost updates are common in web applications, where multiple requests modify the same record without an explicit conflict-detection mechanism.


These five (race, deadlock, livelock, starvation, lost update) are the spine of every concurrent-programming course. We will see each of them repeatedly throughout this book, in many languages, with many fixes.


## 1.4 The performance promise: Amdahl's Law honestly


People reach for concurrency mostly for performance: they want their program to be faster. So let us be honest about what concurrency can and cannot deliver.


**Amdahl's Law** puts a hard cap on the speedup you can achieve by parallelizing. If a program spends a fraction `p` of its time in parallelizable work and `1 - p` in serial work that cannot be parallelized, then the maximum speedup with `N` cores is:


$S(N) = \frac{1}{(1 - p) + \frac{p}{N}}$← PreviousPrefaceNext →The Four Mental Models and the Two Deeper Distinctions•*Pike's framing wins in application land, the HPC framing wins where FLOPS are money, and this book mostly follows Pike, except in Chapters 22 and 8 where the question is genuinely how fast can this compute. Which camp do you sit in?

Download FreeSocratopia · No reading required · No language barrier