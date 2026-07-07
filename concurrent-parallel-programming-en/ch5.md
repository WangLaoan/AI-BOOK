# Chapter 5: Threads from the OS Perspective


A junior engineer at Pulsar Trading once asked Segun why his program crashed after spawning ten thousand threads. Segun's answer: "Because you spawned ten thousand threads." Each pthread on Linux defaults to an 8 MB stack on glibc — about 80 GB of virtual address space for ten thousand threads. The kernel cheerfully allocates the VMA until the threads actually touch their stacks and the committed pages run physical RAM short. The crash is a `SIGSEGV` at the moment of the first deep call in the last thread to start.


This chapter is about what a thread actually is from the operating system's point of view: how much it costs, how the kernel schedules it, and why "just spawn more threads" stops working long before you reach the millions of concurrent units that virtual threads (Chapter 21) and async (Chapter 10–13) routinely handle.


## 5.1 What a thread is


The word "thread" has been overloaded across decades of operating-system and programming-language evolution. We need to be precise.


A **kernel thread** (sometimes called an OS thread or native thread) is a unit of execution scheduled by the operating system kernel. On Linux, a kernel thread is created by the `clone(2)` system call with the `CLONE_THREAD` flag, which produces a new task that shares the address space with its creator. On Windows, the equivalent is `CreateThread`. On macOS, it is the pthread_create wrapper around the `bsdthread_create` syscall. The OS schedules kernel threads onto CPU cores using its scheduler (CFS on Linux, the Windows scheduler, etc.).


A **user thread** (sometimes called a fiber, coroutine, or green thread) is a unit of execution scheduled by user-space code rather than the kernel. Go goroutines, Erlang processes, Java virtual threads, and Tokio futures are all user threads in this sense. The kernel sees only the underlying carrier threads; the user-space runtime multiplexes many user threads onto a small pool of carrier threads.


The two models are not exclusive. The **M:N threading model** runs M user threads on top of N kernel threads. Solaris briefly tried this in the 1990s for pthreads, found the implementation too complex, and reverted to 1:1 (one kernel thread per pthread). Go (1:N), Erlang (M:N), and Java Loom (M:N) all use variants of M:N with carrier-thread pools.


This chapter is about *kernel threads*. User threads are the subject of Chapters 10–13 (async/coroutines) and Chapter 21 (Loom virtual threads). The distinction matters because the cost model and failure modes are completely different.


## 5.2 The cost of a kernel thread


A kernel thread on Linux costs approximately (numbers below are typical for Linux 6.x on x86-64 with glibc; they shift with kernel version, libc choice — musl is much lighter — and `CONFIG_*` options):


- **~8 MB of virtual address space for the stack** (glibc default; tunable via `pthread_attr_setstacksize`). Only the first stack page is committed to physical RAM; the rest is reserved VMA that grows as the stack is touched. Musl libc defaults to ~80 KB, which is one reason musl-based images scale to more threads.
- **~10 KB of kernel memory** for the `task_struct`, scheduling data, file descriptor reference counts, signal handling state, and other per-task bookkeeping.
- **A few microseconds to create.** `pthread_create` on a modern Linux box takes ~5–20 µs depending on whether the stack memory is reused from a cache.
- **~2–10 µs per context switch.** When the kernel scheduler decides to switch a core from one thread to another, it must save the outgoing thread's register state, swap address-space mappings if necessary (not needed for same-process thread switches: CR3 is unchanged and the TLB stays warm), restore the incoming thread's register state, and resume execution. Modern AMD EPYC and Intel Xeon CPUs have dedicated hardware to make this fast, but it is still not free.


The numbers add up. Ten thousand threads on glibc means roughly 80 GB of stack VMA (rarely a problem on a 64-bit machine where virtual address space is plentiful, but still bookkeeping for the kernel) and one hundred megabytes of `task_struct` memory (which *is* a problem — it competes with actual workload memory). The kernel scheduler scales sublinearly in the number of runnable threads; with ten thousand threads, scheduler overhead becomes a significant fraction of CPU time.


**The practical rule on Linux: kernel threads scale to a few thousand comfortably and to tens of thousands with care. Past ten thousand, you should be using user threads.** This is exactly why Loom virtual threads (Chapter 21) and async (Chapter 10) exist: they let you express logical concurrency without paying the kernel-thread cost.


### Common Misconception


*"I have an 8-core machine, so I should have 8 threads."*


This is true *only for CPU-bound work that is purely compute*. If your workload includes any I/O, the threads that issue I/O will block, and you want more threads than cores so other threads can run while some are blocked. The Java `ForkJoinPool` (Chapter 11) defaults to `availableProcessors() - 1` for purely compute work but uses much larger pools for I/O-bound work. The right answer depends on the workload's blocking ratio: threads ≈ cores / (1 - blocking_fraction).


For a typical web server where requests spend 95% of their time waiting on database calls, you want roughly 20× as many worker threads as cores. For pure numerical computation, you want exactly one thread per core (more wastes time on context switches). Measure your workload's blocking ratio; do not guess.


## 5.3 The Linux kernel's view of a thread


On Linux, the abstraction "thread" is unified with "process" by design. The `clone(2)` system call creates a new task; depending on which flags are passed, the new task can share or not share various resources with its parent:


- `CLONE_THREAD` → share thread group (this is what makes it a "thread" rather than a "process")
- `CLONE_VM` → share address space (without this, the new task is a process)
- `CLONE_FILES` → share file descriptor table
- `CLONE_SIGHAND` → share signal handlers


Standard `pthread_create` issues `clone(2)` with `CLONE_THREAD | CLONE_VM | CLONE_FILES | CLONE_SIGHAND` (and several others). Standard `fork(2)` issues `clone(2)` with none of these flags. The result: on Linux, the difference between a thread and a process is which flags were set when the task was created. The scheduler treats them identically.


This unification has a useful consequence: tools like `ps -L`, `top -H`, and `/proc/PID/task/` show all threads as individual tasks. You can inspect a single thread's state without process-level overhead. Segun routinely runs `ps -L -p $(pgrep pulsar)` to verify which CPUs his pinned threads are running on.


The kernel maintains a `task_struct` per thread. Key fields include:


- **`pid`** (the kernel-internal task ID; confusingly named — this is the *thread* ID at the kernel level)
- **`tgid`** (the thread group ID; this is what user-space calls the "process ID")
- **`comm`** (the thread name, settable with `pthread_setname_np`)
- **CPU affinity mask** (which cores the thread is allowed to run on)
- **Scheduling policy and priority**
- **Resource usage counters** (CPU time, page faults, etc.)
- **Signal state**


Segun uses `pthread_setname_np(pthread_self(), "pulsar-feed-1")` to label every thread; in `top -H` he can see exactly which feed handler thread is consuming CPU. The discipline of naming every thread pays off in production debugging.


## 5.4 The Linux scheduler: CFS


The default Linux scheduler is the Completely Fair Scheduler (CFS), introduced in 2.6.23 (2007). CFS gives every runnable task a fair share of CPU time, where "fair" is computed against a target latency (default ~24 ms divided by the number of runnable tasks, with a minimum granularity per task of ~3 ms).


CFS tracks each task's **virtual runtime** (vruntime), which is wall-clock CPU time weighted by the task's priority. The scheduler picks the task with the lowest vruntime next, ensuring that no task is starved. Real-time priorities (SCHED_FIFO, SCHED_RR) override this: a SCHED_FIFO task runs to completion or until it blocks, ignoring CFS entirely.


For application code, you almost never need to touch scheduling parameters. The two exceptions:


1. **CPU affinity (`sched_setaffinity`)** pins a thread to a specific core or set of cores. Pulsar Trading pins each feed handler to a specific core to eliminate cache pollution from being rescheduled. The cost is reduced flexibility; the benefit is consistent latency.


2. **Real-time priority (`sched_setscheduler` with SCHED_FIFO)** lets a thread run with deterministic latency, bypassing CFS. Game engines, audio processing, and HFT use this. The cost is that a misbehaving SCHED_FIFO thread can lock up the system entirely; you must be very confident your thread will not loop infinitely.


Segun runs Pulsar with both: each critical thread pinned to a specific core and set to SCHED_FIFO. The combination gives Pulsar's market-data path consistent ~1 µs latency, but it requires careful capacity planning, if a critical thread does try to loop, the entire machine becomes unresponsive until it is killed.


## 5.5 Thread-local storage


Threads share most state by default, but some state needs to be per-thread:


- **Errno** is per-thread (the C library's `errno` is actually a macro that expands to a per-thread variable).
- **Random number generator state** for non-thread-safe generators.
- **Per-thread allocator caches** (tcmalloc, jemalloc, mimalloc all maintain per-thread arenas to avoid contention on the central heap).
- **Per-thread profile or trace state.**


In C and C++, the `thread_local` keyword (C++11, C11) declares a variable with per-thread storage:


```
thread_local int my_per_thread_counter = 0;
```


In Rust, `thread_local!` provides similar functionality:


```
thread_local! {
    static MY_COUNTER: RefCell&#x3C;u64> = RefCell::new(0);
}
```


Thread-local storage is implemented by the dynamic linker using a TLS segment in the ELF binary. Access requires an indirect load through the thread's TLS pointer (kept in a CPU register on most architectures — `fs` on x86-64, `tpidr_el0` on AArch64). The cost is a few nanoseconds (comparable to a normal load) and avoids contention entirely.


Thread-local storage is the right answer to the "fast counter" problem from Chapter 4: each thread maintains its own counter, and the aggregate is computed periodically by walking all threads' values. The contention-free property dominates the small cost of the extra indirection.


## 5.6 The 1:1 vs M:N trade-off


Why did Solaris give up on M:N for pthreads?


The original M:N pthread implementation tried to multiplex many user-level threads onto a smaller pool of kernel threads. The advantage was supposed to be: cheap user-thread creation, fast context switching in user space, and the ability to have far more threads than cores. The reality was painful:


- **The user-space scheduler had to be smart enough to detect when a user thread blocked on a syscall.** If the underlying kernel thread blocked, all user threads multiplexed onto it were blocked too. The workaround was to wrap syscalls and detect blocking, which added overhead and complexity.
- **Signal delivery became hard.** Which user thread should receive a signal? How did signal masks propagate?
- **Debugging was painful.** Stack traces showed kernel threads, not user threads; gdb had no concept of the M:N abstraction.
- **Performance was actually worse for many workloads.** The user-space scheduler added overhead that the kernel scheduler did not have.


Solaris reverted to 1:1 in Solaris 9 (2002). Linux never tried M:N (NPTL is purely 1:1). The lesson stuck: for *general-purpose* pthreads, 1:1 is the right model.


But this is not the end of the story. M:N came back in three forms:


1. **Go goroutines** (M:N from the start; Chapter 11). Go's runtime is tightly integrated with goroutine scheduling and avoids the worst Solaris pitfalls by intercepting blocking syscalls.
2. **Erlang processes** (M:N with reduction counting; Chapter 15). Erlang's processes share no memory, so the signal-handling problems do not apply. Reduction counting ensures fair preemption without OS support.
3. **Java virtual threads** (M:N; Chapter 21). Loom uses the JVM to multiplex virtual threads on a small carrier pool. The JVM knows about every blocking operation and can park the virtual thread without parking the carrier. Brian Goetz's framing: "we have done the work the M:N pthread implementations could not do, because we control the runtime."


So M:N is alive in 2026, but it is *language-runtime M:N*, not *kernel M:N*. The runtime has visibility into the program that the kernel lacks (function-call boundaries, blocking I/O, garbage collection safepoints), and that visibility is what makes M:N feasible.


## 5.7 When threads are cheap and when they aren't


The decision tree for "should I use kernel threads?":


**Use kernel threads (1:1) when:**


- You have fewer than a few thousand concurrent tasks.
- Each task does meaningful CPU work (more than ~10 µs per task).
- You need OS-level integration (debuggers, profilers, `top -H`, syscall tracing).
- You need preemptive scheduling that does not depend on a runtime cooperating.


**Use user threads (M:N) when:**


- You have tens of thousands to millions of concurrent tasks.
- Tasks are mostly I/O-bound or short-lived.
- The language runtime supports M:N natively (Go, Java Loom, Erlang, Tokio).
- The cost of OS-thread creation and context switching dominates the cost of actual work.


**Use process-per-task when:**


- Tasks need strong isolation (security, crash isolation).
- You can afford the IPC cost (microseconds per message).
- Examples: Chrome's renderer process per site, PostgreSQL's process per connection, traditional CGI.


**Use async/await (Chapter 10) when:**


- Tasks are deeply I/O-bound and need to scale to tens of thousands.
- You are in a language where async/await is mature (Python asyncio, JavaScript, Rust Tokio, C# async).
- You can tolerate cooperative scheduling and the function-color problem (Chapter 14).


Most real systems mix two or three of these. Pulsar Trading uses kernel threads pinned to cores for the latency-critical path, async I/O within those threads for non-critical paths, and processes for some auxiliary tools. Coast Telecom uses BEAM processes (M:N) for the call state machines and kernel threads for the C-side network drivers. Continuum Inference uses asyncio for the HTTP front-end and Ray actors (which use a mix of threads and processes) for the GPU workers.


## Chapter Summary


A kernel thread is a unit of execution scheduled by the OS kernel. On Linux, created via `clone(2)` with `CLONE_THREAD`; on Windows, via `CreateThread`; on macOS, via the pthread wrapper around `bsdthread_create`. Standard pthread implementations are 1:1 with kernel threads since Solaris and Linux abandoned M:N in the early 2000s.


A kernel thread on Linux costs roughly 8 MB of stack VMA (glibc default; tunable), 10 KB of kernel `task_struct` memory, 5–20 µs to create, and 2–10 µs per context switch. The practical limit is a few thousand to tens of thousands of threads per process before scheduler overhead and memory consumption become prohibitive.


The Linux scheduler is CFS (Completely Fair Scheduler) by default. It maintains a virtual runtime per task and picks the task with the lowest vruntime next. CPU affinity (`sched_setaffinity`) and real-time priority (SCHED_FIFO) let critical applications bypass CFS for deterministic latency, at the cost of capacity planning.


Thread-local storage (`thread_local` in C/C++, `thread_local!` in Rust) provides per-thread variables with near-zero overhead, implemented via a TLS segment and a CPU TLS pointer register. The right answer to fast counters under contention.


The M:N threading model is back in 2026: but as language-runtime M:N (Go, Erlang, Java Loom) rather than kernel M:N. The runtime has visibility into the program that the kernel lacks, which is what makes M:N feasible for blocking syscalls and signal delivery.


The decision tree: use kernel threads for thousands of CPU-bound tasks; user threads for tens of thousands to millions of I/O-bound tasks; processes for isolation-critical work; async/await for deeply I/O-bound systems. Real systems mix two or three.


## 5.8 Exercises


### Self-Test


**ST1.** On Linux with glibc, the default pthread stack size is:


- (a) 1 KB
- (b) 64 KB
- (c) 1 MB
- (d) 8 MB


Answer
**d**. (d) 8 MB of VMA reserved (only the first page is committed initially). musl libc uses ~80 KB by default — one reason musl-based images scale to more threads.


**ST2.** M:N user-thread implementations (like Solaris pthreads) failed mainly because the user-space scheduler could not intercept blocking syscalls.


- * True
- * False


Answer
**T**. True. When the underlying kernel thread blocked on a syscall, all user-level threads multiplexed on it were stuck. Go goroutines, Erlang processes, and Java virtual threads succeed because the language runtime *replaces* the syscall interface with runtime-aware versions.


### Concept Check


**Q1.** A Linux process spawns 10,000 pthreads, each doing a CPU-bound loop. The machine has 16 cores. Predict what happens to wall-clock throughput as the thread count climbs from 16 to 10,000.


Hint
Context switching cost; cache pollution.


**Short answer:** Linear scaling up to ~16 threads (one per core), plateau to ~100, then degradation past ~1K from context-switch + cache-thrashing overhead. At 10K threads, throughput is 30-50% worse than at 16. For pure CPU work, the right thread count is roughly the core count.


**Detailed answer:** Throughput climbs to roughly 16× single-thread performance at 16 threads (one per core, near-peak utilization), then plateaus from ~16 to ~100 threads (the extra threads add a small scheduling overhead but the cores are fully busy), then begins to degrade past 100 threads. By 1,000 threads, throughput is noticeably worse: context-switch overhead is consuming several percent of CPU, and cache lines bounce as the scheduler moves threads between cores. By 10,000 threads, throughput might be 30–50% worse than at 16 threads, because: (a) context switching consumes 5–15% of CPU time; (b) cache footprint is huge and L1/L2/L3 caches are constantly missed; (c) memory bandwidth becomes saturated by the working sets of 10,000 active threads. The lesson: for CPU-bound work, the right thread count is approximately the core count, not "as many as possible." More threads is helpful only when threads block.


**Q2.** Why does Linux unify threads and processes through `clone(2)`?


Hint
Code reuse, scheduler simplicity, fork-on-write history.


**Short answer:** Code reuse + scheduler simplicity (one task_struct, one scheduler, one fork tree); flexibility (any program can mix-and-match share-or-not for vm, files, signals); historical fit with Unix fork-and-exec.


**Detailed answer:** Three reasons. First, *code reuse and scheduler simplicity*: by representing both threads and processes as `task_struct` entries with shared or unshared resources, the kernel has one scheduler, one fork-tree, one signal-handling implementation, one set of `/proc/PID/task/` entries, and so on. Special-casing threads would have required parallel implementations of all this. Second, *flexibility*: any program can mix and match: share address space but not file descriptors (rare, but possible), or share signal handlers but not address space (the way some sandboxing schemes work). Third, *historical fit*: Linus designed Linux around the fork-and-exec model from the start; `clone(2)` is a natural generalization of `fork(2)` that exposes the flags that `fork` always sets to true. The unification was easier than retrofitting a separate thread abstraction.


The user-space cost is that "process" and "thread" are POSIX-level concepts that Linux internally collapses. Tools like `ps` and `top` must learn to display the abstraction (showing `-L` flag for threads) rather than just dumping the unified task list. The win is that the kernel itself is simpler and that any abstraction the kernel does support is consistent across "threads" and "processes."


**Q3.** What is the difference between CPU affinity and real-time priority? When is each appropriate?


Hint
Affinity: which cores. Priority: scheduler class.


**Short answer:** CPU affinity (`sched_setaffinity`) restricts which cores a thread is allowed to run on.


**Detailed answer:** CPU affinity (`sched_setaffinity`) restricts which cores a thread is allowed to run on. The scheduler still decides *when* the thread runs, but only on the allowed cores. Affinity is appropriate when you want to pin a thread to specific cores for cache locality (the thread's data stays warm in L1/L2 of that core) or for NUMA awareness (the thread runs near its memory).


Real-time priority (`sched_setscheduler` with SCHED_FIFO or SCHED_RR) puts the thread in a real-time scheduling class that preempts CFS tasks. SCHED_FIFO threads run to completion unless they block; SCHED_RR threads share CPU among same-priority real-time threads via round-robin. Real-time priority is appropriate when you need deterministic latency guarantees (audio, game frame timing, HFT, robotics).


The two are independent and often combined. Pulsar Trading pins each critical thread to a specific core *and* runs it under SCHED_FIFO; the combination gives consistent latency because the thread always runs on the same warm cache and is never preempted by non-real-time work. The cost is capacity planning: if a SCHED_FIFO thread loops infinitely, no other thread on that core (or, with `kernel.sched_rt_runtime_us` not set, on any core) can run.


**Q4.** Why was the M:N pthread model abandoned, and why has M:N succeeded for Go goroutines and Java virtual threads?


Hint
The runtime knows things the kernel doesn't.


**Short answer:** M:N pthreads failed because the user-space scheduler did not have enough information to handle blocking syscalls correctly.


**Detailed answer:** M:N pthreads failed because the user-space scheduler did not have enough information to handle blocking syscalls correctly. When a user-level thread issued a syscall that blocked (read, accept, futex_wait), the underlying kernel thread blocked, and all user-level threads multiplexed onto it were stuck. The Solaris implementation tried to wrap every syscall to detect blocking and migrate other user threads to a different kernel thread, but this was complex, error-prone, and slow. Combined with signal-delivery confusion and debugger pain, M:N pthreads cost more than they delivered.


Go goroutines, Erlang processes, and Java virtual threads succeed because the language runtime *replaces* the syscall interface with runtime-aware versions. When a Go goroutine calls `net.Conn.Read`, the Go runtime issues a non-blocking syscall, registers the goroutine for wake-up via `epoll` (or `kqueue` on macOS, IOCP on Windows), and switches to another runnable goroutine. The kernel thread (the carrier) does not block; the goroutine is parked, and the carrier picks up the next ready goroutine. Java Loom does the same thing in the JVM: every blocking JDK call is rewritten to park the virtual thread without blocking the carrier.


The difference is *information*. The kernel sees only "this thread issued a syscall and is now blocked"; the language runtime sees "this Go function called this Go-aware I/O routine which I can intercept and convert to non-blocking." The runtime can also handle GC safepoints, panic propagation, and stack growth in ways the kernel cannot. M:N succeeds when the runtime is rich enough to handle the cases the kernel cannot.


A consequence: M:N is a language-design choice, not a library choice. You cannot bolt M:N onto an existing language by adding a library; the runtime has to be designed for it. Rust's Tokio is M:N in spirit (futures multiplexed on a thread pool) but does not solve the blocking-syscall problem the way Go does, if you call a blocking C function from a Tokio task, you block the underlying worker thread, which is why Tokio provides `spawn_blocking` to move such work to a dedicated thread pool.


### Application Problems


**Q1.** Segun is benchmarking a market-data feed handler. He has a 64-core AMD EPYC machine and needs to consume from 200 wire-protocol connections. He considers three architectures: (a) one thread per connection, (b) one thread per core with a connection-to-thread mapping, (c) one async task per connection on a small thread pool. *We'll see async in detail in Chapter 10.*


Analyze each option's resource cost and recommend one with reasoning. *Segun's stack is C++23 + Aeron + custom SPSC + AMD EPYC.*


Hint
200 threads is fine on a 64-core machine; the choice is about CPU utilization patterns and latency.


**Answer:**


**Option (a) — 200 threads, one per connection.** Resource cost: ~1.6 GB of stack VMA (8 MB × 200 at glibc defaults; only a fraction is committed unless stacks deep-recurse), 2 MB of `task_struct` memory, well within a 64-core machine's budget. Scheduling cost: 200 threads on 64 cores means roughly 3 threads per core; CFS will rotate them, with context-switch overhead estimated at ~10% of CPU time. Latency: each connection's thread is blocked on a syscall most of the time, woken when the kernel delivers data; wake-to-process latency is ~10–50 µs from `recv` return to user code, dominated by scheduler decision time.


**Option (b) — 64 threads, one per core, with each thread handling ~3 connections via epoll.** Resource cost: 64 MB of stack VMA, 640 KB of `task_struct`. Scheduling cost: the kernel scheduler has almost no decisions to make (each thread is pinned to its core), so context-switch overhead is near zero. Latency: each thread polls its connections via epoll, processes whatever is ready, and loops. Wake-to-process latency is ~1–5 µs (the thread is hot in cache and immediately responsive). This is the LMAX-style design Segun's stack supports.


**Option (c) — async I/O with a small thread pool.** Resource cost: 8–16 threads (one per NUMA node or so), small memory. Scheduling cost: minimal at the kernel level; the runtime handles the multiplexing. Latency: very similar to option (b) if the runtime is efficient (Tokio, asio).


**Recommendation: option (b)**: one thread per core, pinned, with epoll-based multiplexing of connections per thread. Reasoning:


- Pulsar's latency budget is microseconds; option (a)'s scheduler-decision overhead is too high.
- Option (c) (async) has the right latency profile but is less common in Pulsar's C++ stack and would require Boost.Asio or a similar runtime; the team would prefer the explicit control of option (b).
- Option (b) also gives per-core cache locality: each connection's state stays warm in the L1 cache of its core, never moves.
- 200 connections on 64 cores leaves 32 cores for other work (order book, risk checks, market-making logic).


The right pattern for HFT-adjacent work is almost always one thread per core, pinned, with explicit polling, not the convenient one-thread-per-connection that web servers use. The latency budget is incompatible with letting the scheduler make decisions.


**Q2.** Tobias is building a Python inference service. He uses `concurrent.futures.ThreadPoolExecutor(max_workers=N)` to handle inbound HTTP requests. He observes that throughput peaks at N=32 and degrades past N=64, even though the machine has 16 cores. Explain this behavior. *We'll revisit Tobias's setup in Chapter 22 with free-threaded Python.*


Hint
The GIL. Lock contention.


**Answer:** Standard CPython has the Global Interpreter Lock (GIL): only one thread can execute Python bytecode at a time. The GIL is released periodically (every ~100 bytecode instructions in older Python, or every ~5 ms in 3.13) and during blocking I/O calls. So Python threading is useful for I/O-bound workloads (one thread does I/O while another executes bytecode) but does not parallelize CPU-bound work.


Tobias's workload is HTTP requests that wait on I/O (downstream API, model inference, database). The threads spend most of their time blocked on I/O, releasing the GIL during the wait. With 16 cores and the GIL only holding one thread at a time for CPU, the optimal thread count is dictated by *I/O parallelism* — how many concurrent I/O requests the workload can keep in flight, not by core count.


Up to N=32, adding threads improves throughput because more requests can be in flight simultaneously. Past N=32, the GIL becomes the binding constraint: a thread that has finished its I/O wait queues up for the GIL to execute its handler, and the queue is the bottleneck. Past N=64, GIL contention overhead exceeds the benefit of additional concurrency, and throughput degrades.


There are three potential fixes:


1. **Switch to `asyncio`.** A single-threaded asyncio event loop can handle 10,000+ concurrent connections with no GIL contention (there is only one thread). Each request awaits its I/O and yields. This is the standard pattern for Python web servers in 2024+ (FastAPI, Starlette, async Django).


2. **Switch to multiple processes** (e.g. `gunicorn -w 16` or `uvicorn --workers 16`). Each process has its own GIL; 16 processes can use 16 cores simultaneously. The cost is per-request IPC if the request needs shared state.


3. **Switch to free-threaded Python (3.14t).** Removes the GIL entirely. Tobias's stack already includes this. With 3.14t, the ThreadPoolExecutor scales beyond N=64 without GIL contention. Chapter 22 develops this fully.


For 2024-2026, the right answer for Python HTTP services is asyncio. For Tobias's specific case (inference with NumPy/PyTorch heavy lifting that releases the GIL anyway), either asyncio or free-threaded Python works. Chapter 22 walks through the migration decision matrix.


**Q3.** Hye-jin is profiling Coast Telecom's Erlang VM and notices that the BEAM VM is running on only 4 OS threads even though the machine has 64 cores. She wants to know why and whether to tune it. *Hye-jin's stack is Elixir + Phoenix + OTP + libcluster; Chapter 15 is her primary chapter.*


Hint
BEAM uses scheduler threads, one per logical core by default, but the default may be overridden.


**Answer:** The BEAM VM uses one *scheduler thread* per logical CPU core by default. On a 64-core machine, BEAM should be running 64 scheduler threads. If Hye-jin is seeing only 4, three possibilities:


1. **`+S` flag was set to limit schedulers.** The Erlang VM accepts `+S N` (or `+S N:M`) to set the number of scheduler threads and dirty schedulers. Coast Telecom may have set `+S 4` to limit BEAM's CPU usage in a constrained environment. Hye-jin should check the startup arguments (`erlang:system_info(schedulers)` and `erlang:system_info(schedulers_online)`).


2. **The VM is running inside a container with CPU limits.** If the container is configured with `--cpus=4` or equivalent, the kernel may report only 4 cores to BEAM via `sched_getaffinity`, and BEAM will start only 4 schedulers. This is a real issue for Erlang deployments in Kubernetes: the cgroup CPU limit is not always visible to the BEAM, leading to overscheduling, or it is too visible, leading to under-scheduling. Check the cgroup configuration.


3. **The machine is virtualized and reports fewer cores than physical.** Less common in 2026 with modern hypervisors but possible.


The default of one scheduler per core is almost always right. BEAM's reduction-counting preemption (Chapter 15) handles the M:N multiplexing of millions of Erlang processes onto these schedulers fairly. Tuning is rarely needed.


If Hye-jin's deployment intentionally limits schedulers (e.g. to reserve cores for other services), she should leave `+S 4` alone. If it is accidental (a forgotten `+S` flag from an old config or a container misconfiguration), she should fix the root cause — letting BEAM use all 64 cores will dramatically increase the call-handling capacity of the system. Coast Telecom's typical deployment uses all available cores, so this is likely a misconfiguration to investigate.


### Think Deeper


**Q1.** Linux's `clone(2)` unifies threads and processes through flags. Windows treats threads and processes as distinct kernel objects with different APIs. Argue both sides of which design is better, and consider what this says about the role of historical accident in OS design.


**Discussion:** The Linux design's case: simplicity. One scheduler, one `task_struct`, one fork-tree, one `/proc/PID/task/` entry per task. The kernel does not have to maintain separate code paths for "this is a thread" vs "this is a process." User space pays a small cost (tools must learn to display the abstraction with `-L` flags) for a large kernel win.


The Windows design's case: clarity. Threads and processes are *conceptually* different things — processes have isolated address spaces and resource ownership; threads share. Modeling them as distinct kernel objects preserves the distinction at the API level. Windows applications get clearer semantics: `CreateThread` makes a thread, period; `CreateProcess` makes a process; there is no ambiguity about which flags do what. This also makes it easier for the OS to optimize each path separately (thread creation is faster than process creation on Windows than on Linux, partly because of this distinction).


Historical accident plays a role on both sides. Linux inherited the Unix tradition of `fork()` and `exec()`, where the model was "every new process starts as a copy of an existing one." `clone()` is the natural generalization. Windows inherited the VMS tradition of distinct process management, which Dave Cutler brought to Windows NT. The two designs reflect different starting points, not different "correct" answers.


What this says about OS design: most "design choices" are inherited rather than chosen. A new OS designed in 2026 from scratch would probably take influence from both — the Linux unification at the scheduler level (one task abstraction) combined with the Windows clarity at the API level (separate `CreateThread` and `CreateProcess` functions that internally call the unified task creator). But "designed from scratch in 2026" is not a thing for general-purpose OS kernels; we are stuck with the choices made in 1969 (Unix), 1989 (Linux), and 1988 (NT). Improvements happen at the margins.


A useful follow-up read: Mark Russinovich's *Windows Internals* (specifically the process and thread chapters) alongside Robert Love's *Linux Kernel Development*. Reading the two side by side is the fastest way to internalize how much of "how an OS works" is historical contingency rather than principled design.


---

© Socratopia — socratopia.app← PreviousAtomics, Fences, and the C++ Memory ModelNext →Mutexes, Semaphores, Condition Variables•*Linux unified threads and processes at the scheduler, Windows kept them distinct at the API, and both choices are inherited from 1969, 1989, and 1988 rather than principled design. Care to compare Russinovich and Love side by side?

Download FreeSocratopia · No reading required · No language barrier