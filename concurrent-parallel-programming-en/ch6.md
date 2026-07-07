# Chapter 6: Mutexes, Semaphores, Condition Variables


The classical synchronization primitives are old. Dijkstra introduced semaphores in 1965. Hoare and Hansen developed monitors and condition variables in 1972–1974. Mutexes are essentially binary semaphores with a richer API. Sixty years later, every operating system, every language standard library, and every threading framework provides these three primitives because they are the foundation that everything else is built on. Even lock-free algorithms (Chapter 8) are typically explained by reference to "what would happen with a lock here?"


This chapter is the working programmer's reference for the classical primitives. The voice DNA here is Anthony Williams (*C++ Concurrency in Action*): the patterns are precise, the failure modes are well-documented, and the code is in tight C++ or Rust because that is where the primitives are exposed most directly.


## 6.1 The mutex: mutual exclusion


A mutex (mutual exclusion lock) is the simplest synchronization primitive: at most one thread can hold the lock at a time. A thread that calls `lock()` blocks until the lock is free, then acquires it. A thread that calls `unlock()` releases the lock; if other threads are waiting, the OS wakes one to acquire it.


```
use std::sync::Mutex;

let counter = Mutex::new(0);

// Thread 1
{
    let mut guard = counter.lock().unwrap();
    *guard += 1;
}  // guard dropped here, lock released

// Thread 2
{
    let mut guard = counter.lock().unwrap();
    *guard += 1;
}
```


The Rust API uses **RAII** (Resource Acquisition Is Initialization): `lock()` returns a `MutexGuard` that releases the lock when dropped. C++ has `std::lock_guard` and `std::unique_lock` for the same purpose. The C API (`pthread_mutex_lock`/`pthread_mutex_unlock`) is unsafe because forgetting to unlock leaks the lock; RAII makes it impossible to forget.


A mutex provides happens-before via its acquire-release semantics. The `unlock()` release-stores; the subsequent `lock()` on the same mutex acquire-loads. Every write inside the critical section is visible to the next thread that acquires the lock.


### Mutex implementation


A mutex is typically implemented as an atomic integer (the lock state) plus a kernel wait queue (for blocked threads). On Linux, `pthread_mutex_t` uses futex (fast userspace mutex): the fast path is a single atomic compare-and-swap that succeeds without entering the kernel; the slow path (lock contended) issues `futex_wait` to block in the kernel until the lock is released. The uncontended case costs ~10 ns; the contended case costs ~1 µs for the syscall.


The futex pattern is so important that all modern Linux mutex implementations use it: glibc's pthread_mutex, parking_lot in Rust, absl::Mutex, folly::SharedMutex, the JVM's `synchronized` blocks (since JEP 312 used "biased locking," then removed in JDK 15+, and now use a hybrid futex-like approach in HotSpot). The slogan: *if there is no contention, mutex acquire-release is free; if there is contention, it pays one syscall per block.*


### Mutex pitfalls


Three pitfalls account for most mutex bugs:


1. **Forgetting to unlock.** RAII prevents this in C++ (lock_guard) and Rust (MutexGuard). C code is vulnerable; pthread_mutex_t with manual unlock is one of the most common bug sources in mature C codebases.


2. **Locking the wrong mutex.** A program with multiple mutexes can have a thread that acquires mutex A, then enters a function that expects mutex B to protect the data. Subtle, hard to detect by code review. The fix is naming convention or design discipline: each piece of shared state has one mutex; every access goes through that mutex.


3. **Holding a lock too long or doing slow work inside.** A mutex contended by ten threads with a 100-ms critical section will starve nine of them for nearly a second. The discipline: hold the lock for the *minimum* time necessary; never do I/O, allocate large memory, or call user code inside a critical section.


### Common Misconception


*"std::mutex is recursive — I can lock it twice from the same thread."*


No. `std::mutex` in C++ (and `Mutex` in Rust) is *not* recursive. A thread that locks it twice deadlocks itself. If you need recursive locking, use `std::recursive_mutex` (C++) or restructure to avoid the recursion. The default is non-recursive because non-recursive mutexes are faster (no thread-ID tracking) and because recursive locking is usually a code smell: it suggests two paths are competing for the same lock and you have not figured out the ownership story.


The same applies to `pthread_mutex_t` with the default attribute. To get recursive behavior, you must explicitly initialize it with `PTHREAD_MUTEX_RECURSIVE`. Most codebases that use `pthread_mutex_t` use the default and assume non-recursive.


## 6.2 The semaphore: counting


A semaphore is a more general primitive than a mutex. It maintains a non-negative integer count. `wait()` (sometimes called `acquire` or `P`) decrements the count, blocking if the count is zero. `post()` (also `signal`, `release`, or `V`) increments the count, waking a waiter if any.


A *binary* semaphore is initialized to 1 and used like a mutex: at most one thread holds it at a time. A *counting* semaphore can be initialized to N to allow up to N threads to hold it simultaneously.


```
use std::sync::Semaphore;  // or `tokio::sync::Semaphore` for async; std doesn't have it directly

let connection_pool = Semaphore::new(20);  // max 20 concurrent connections

// Thread
let _permit = connection_pool.acquire().await;
do_work_with_connection();
// permit dropped here, count incremented
```


Semaphores are the right primitive for **resource pools** with a fixed capacity: connection pools, file handle limits, GPU memory budgets, admission control. The semaphore tracks how many of the resource are "in use"; the thread blocks if all are taken.


Counting semaphores are also useful as a synchronization primitive: a producer post()s after writing data; a consumer wait()s before reading. This builds a bounded buffer pattern (more on this in §6.4).


The Linux pthread API exposes semaphores via POSIX `sem_t`. The C++ standard library got `std::counting_semaphore` and `std::binary_semaphore` in C++20.


## 6.3 The condition variable: signaling


A mutex prevents multiple threads from being in the critical section. A semaphore counts resources. Neither lets a thread wait *for a condition* to become true.


A **condition variable** does this. A thread that needs to wait for some condition (a queue becoming non-empty, a flag being set, a counter reaching a threshold) calls `wait(mutex)`. The wait atomically releases the mutex and blocks. When another thread calls `signal()` (or `notify_one`, `notify_all`), the waiter wakes, re-acquires the mutex, and continues. The signaling thread must hold the same mutex while signaling, or the wait/signal race is unsynchronized.


The canonical pattern, in pseudocode:


```
// Waiter
lock(mutex);
while (!condition) {
    wait(mutex, cv);
}
// condition is now true; do work
unlock(mutex);

// Signaler
lock(mutex);
make_condition_true();
signal(cv);  // or broadcast(cv) to wake all waiters
unlock(mutex);
```


The **while loop** around `wait` is critical. Two reasons:


1. **Spurious wakeups.** The OS may wake a waiter even when no signal was sent, for implementation reasons. The waiter must re-check the condition.


2. **The signaler may have signaled but the condition may have changed before the waiter ran.** If thread A signals, thread B wakes, but thread C (also waiting) wakes first and consumes the condition (e.g. takes the queue's last item), thread B should re-check and possibly wait again.


The rule is iron: **always wait in a while-not-if loop**. Code that uses `if (!condition) wait(...)` is buggy under spurious wakeups and multiple waiters.


```
use std::sync::{Mutex, Condvar};

let pair = (Mutex::new(false), Condvar::new());

// Waiter
let (lock, cvar) = &#x26;pair;
let mut started = lock.lock().unwrap();
while !*started {
    started = cvar.wait(started).unwrap();
}

// Signaler
let (lock, cvar) = &#x26;pair;
let mut started = lock.lock().unwrap();
*started = true;
cvar.notify_one();
```


Rust's `Condvar::wait` enforces the API: it takes the mutex guard, releases the lock while waiting, and returns the re-acquired guard. C++ `std::condition_variable::wait` is similar (takes a `unique_lock`). The pthread API (`pthread_cond_wait(cv, mutex)`) is the same idea but with manual lock management.


### Definition: Spurious wakeup


A spurious wakeup is the wake of a `wait`-blocked thread without a corresponding `signal` or `notify` call. The POSIX standard explicitly permits spurious wakeups; the Java and C++ specifications likewise. The cause is typically an implementation detail of the underlying primitive (futex `FUTEX_WAKE` may wake more waiters than asked, signal delivery may interrupt the wait, etc.).


In plain language: your `wait` call returned; that does not mean the condition is true. Always re-check.


### notify_one vs notify_all


`notify_one` (signal) wakes one waiter. `notify_all` (broadcast) wakes all waiters. The choice:


- Use `notify_one` when only one waiter can usefully proceed (a producer signals one consumer that one item is ready).
- Use `notify_all` when the condition affects all waiters (a flag becomes true; all waiters can now proceed).


Using `notify_all` where `notify_one` would suffice is wasteful (the woken threads race, all but one find the condition unsatisfied and wait again: the **thundering herd** problem). Using `notify_one` where `notify_all` is needed leads to deadlock (a waiter that needs to be woken sleeps forever).


A safe default: prefer `notify_one` unless you can articulate why all waiters should wake.


## 6.4 Workflow #2: Producer-consumer with bounded buffer using condvar


This is Workflow #2 (see Appendix B for the full 12-Workflow index). Segun is implementing an order queue at Pulsar Trading: a producer thread reads from the wire and enqueues market orders; a consumer thread dequeues and processes them. The queue must be bounded, if the consumer falls behind, the producer must block rather than allocating unboundedly.


```
use std::sync::{Mutex, Condvar, Arc};
use std::collections::VecDeque;
use std::thread;

struct BoundedQueue&#x3C;T> {
    inner: Mutex&#x3C;VecDeque&#x3C;T>>,
    not_empty: Condvar,
    not_full: Condvar,
    capacity: usize,
}

impl&#x3C;T> BoundedQueue&#x3C;T> {
    fn new(capacity: usize) -> Self {
        Self {
            inner: Mutex::new(VecDeque::with_capacity(capacity)),
            not_empty: Condvar::new(),
            not_full: Condvar::new(),
            capacity,
        }
    }

    fn push(&#x26;self, item: T) {
        let mut queue = self.inner.lock().unwrap();
        while queue.len() == self.capacity {
            queue = self.not_full.wait(queue).unwrap();
        }
        queue.push_back(item);
        self.not_empty.notify_one();
    }

    fn pop(&#x26;self) -> T {
        let mut queue = self.inner.lock().unwrap();
        while queue.is_empty() {
            queue = self.not_empty.wait(queue).unwrap();
        }
        let item = queue.pop_front().unwrap();
        self.not_full.notify_one();
        item
    }
}
```


Key design points:


1. **One mutex protects the entire queue state.** Both `push` and `pop` must hold this mutex; no other thread can observe or modify the queue while one is active.


2. **Two condition variables, not one.** `not_empty` is signaled when an item is added (waking blocked consumers); `not_full` is signaled when an item is removed (waking blocked producers). Using a single condvar would force every notification to wake every waiter (since you cannot tell which condition changed), leading to thundering herd.


3. **`while`, not `if`, around every wait.** Spurious wakeups; multiple waiters racing for items; defense against future code changes.


4. **`notify_one`, not `notify_all`.** Only one waiter can usefully proceed per item added (or removed).


5. **No async-unsafe operations inside the critical section.** The push/pop work is a `push_back` / `pop_front` on a `VecDeque`, both O(1). No allocation, no I/O, no user-callback inside the lock.


Performance: this design supports millions of items per second on contemporary hardware. The bottleneck is the mutex itself; under high contention, the mutex becomes the sole point of serialization. The lock-free SPSC queue (Chapter 8) eliminates this for the single-producer single-consumer case, at the cost of code that is much harder to write and reason about.


For multi-producer multi-consumer (MPMC) cases with moderate contention, the bounded-queue-with-mutex is the right design. For HFT-grade SPSC or MPSC, lock-free is the answer.


## 6.5 The producer-consumer pattern in async


For comparison, the same pattern in Tokio (async Rust):


```
use tokio::sync::mpsc;

let (tx, mut rx) = mpsc::channel(100);  // bounded to 100

// Producer
tokio::spawn(async move {
    for i in 0..1000 {
        tx.send(i).await.unwrap();   // blocks (asynchronously) if full
    }
});

// Consumer
tokio::spawn(async move {
    while let Some(item) = rx.recv().await {  // blocks (asynchronously) if empty
        process(item);
    }
});
```


The mental model is identical: producer sends, consumer receives, bounded by channel capacity. The mechanism is different: instead of OS threads parking on a futex, async tasks park their futures and yield to the event loop. The cost: send/recv pairs are ~100 ns instead of ~1 µs (no syscall overhead).


Both patterns are correct; the choice depends on whether the rest of the program uses threads or async. Mixing the two is possible (Tokio's `spawn_blocking` for sync-into-async, `tokio::sync::Mutex` for async-aware locks) but adds complexity. Most projects pick one model and stick with it. Chapter 14's function-color debate is essentially about whether this choice should ever have been forced.


## 6.6 Lock-ordering discipline: preventing deadlock


A program that uses a single mutex cannot deadlock. A program that uses multiple mutexes can: and inevitably does, if the locks are acquired in different orders by different threads.


The canonical example: thread T1 holds lock A, wants lock B. Thread T2 holds lock B, wants lock A. Neither can proceed. Both wait forever.


The canonical fix: **establish a global lock order and require all threads to acquire locks in that order.** If every thread that needs A and B always acquires A before B, no deadlock cycle can form.


In practice, this discipline is brittle. As codebases grow, paths through the code multiply, and someone eventually writes a function that acquires B then A. Tools that help:


1. **Lock-ordering annotations or static analysis.** Clang's thread safety analysis lets you annotate `GUARDED_BY` and `ACQUIRED_BEFORE`/`ACQUIRED_AFTER` on data fields; the compiler enforces the discipline at compile time. The cost is annotation effort; the win is compile-time deadlock prevention.


2. **`std::lock` and `std::scoped_lock`** (C++) for acquiring multiple mutexes at once. These use a deadlock-avoidance algorithm (try-and-back-off) that acquires both locks atomically — either both succeed or neither does. Rust has `parking_lot::lock_api::Mutex::lock` plus the `try_lock` family for similar patterns.


3. **Lock-free or single-lock designs.** The most reliable answer is to not have multiple locks. Combine the data under a single lock if you can; use lock-free structures (Chapter 8) if you must.


4. **Runtime deadlock detection.** Tools like `helgrind` and the Go race detector can identify lock-order violations dynamically. Less reliable than static analysis but works on existing code without annotations.


Chapter 9 develops deadlock detection (cycle in the lock-order graph) in detail.


## Chapter Summary


The mutex is the simplest synchronization primitive: at most one thread in the critical section at a time. Acquire-release semantics make all writes inside visible to the next acquirer. Implementations use futex (Linux), CRITICAL_SECTION (Windows), or os_unfair_lock (macOS) for efficient uncontended acquisition with kernel fallback for contention. Default mutexes are non-recursive; recursive mutexes are usually a code smell.


The semaphore is a generalization: a counting integer. `wait` decrements (blocks at zero); `post` increments (wakes a waiter). The right primitive for resource pools with fixed capacity (connections, file handles, GPU memory budgets).


The condition variable enables waiting for a condition. `wait(mutex, cv)` atomically releases the mutex and blocks; `signal(cv)` wakes a waiter. Always wait in a `while`-not-`if` loop to handle spurious wakeups and multiple waiters. Use two condvars in a bounded queue (`not_empty`, `not_full`) to avoid thundering herd.


The producer-consumer pattern with bounded buffer is the canonical use of condvars: one mutex for queue state, two condvars for the two wait conditions, while-loop around each wait, notify_one to wake exactly one waiter per item. Supports millions of items per second; lock-free SPSC (Chapter 8) is faster but harder to write.


The same producer-consumer pattern works in async (Tokio mpsc, Python asyncio.Queue) with cheaper send/recv (no syscall) and a different runtime model.


Multiple mutexes invite deadlock. The discipline: establish a global lock order; acquire locks in that order; use compile-time annotations (Clang TSA) or atomic multi-lock primitives (std::scoped_lock) where possible. Chapter 9 develops deadlock detection.


## 6.7 Exercises


### Self-Test


**ST1.** `condvar.wait(mutex)` should always be called inside:


- (a) An `if (!cond)` block
- (b) A `while (!cond)` loop
- (c) A `try/catch`
- (d) A separate thread


Answer
**b**. (b) `while`-loop. Spurious wakeups are permitted by POSIX; multiple waiters may race for the condition. Always re-check after waking.


**ST2.** `std::mutex` in C++ is recursive by default (same thread can lock it twice).


- * True
- * False


Answer
**F**. False. `std::mutex` is non-recursive; locking it twice from the same thread deadlocks. Use `std::recursive_mutex` if needed — though it's usually a code smell.


### Concept Check


**Q1.** Why must condition-variable waits be inside a `while` loop and never an `if`?


Hint
Spurious wakeups; multiple waiters.


**Short answer:** Spurious wakeups (POSIX/JVM/C++ explicitly permit `wait` returning without a corresponding signal), and lost-race scenarios where another waiter consumed the condition between signal and your wake. Always re-check.


**Detailed answer:** Two reasons make `while` mandatory.


First, **spurious wakeups**: the underlying OS primitive may return from `wait` without a corresponding `signal`. Linux's futex, the Windows CONDITION_VARIABLE, and macOS's pthread_cond_t all permit this; the POSIX, C++, and Java standards explicitly allow it. The waiter must re-check the condition.


Second, **multiple waiters and lost-race scenarios**: if thread A signals, thread B wakes, but thread C (also waiting on the same condvar) wakes first (or wakes simultaneously, by `notify_all`, or by re-acquiring the mutex first after C2 finishes its work), thread C may consume the condition that B was supposed to handle. Thread B wakes, finds the condition no longer satisfied, and must wait again. With `if (!condition) wait(...)`, thread B would proceed assuming the condition is true and corrupt state. With `while (!condition) wait(...)`, thread B safely re-waits.


The rule: **always wait in a while-not-if loop**. Code review of condvar usage should fail any `if (!cond) wait(...)` automatically.


**Q2.** Compare and contrast mutex, semaphore, and condition variable in one sentence each.


Hint
What does each one provide?


**Short answer:** A mutex provides mutual exclusion: at most one thread in the critical section at a time, with happens-before semantics between unlock and the next lock.


**Detailed answer:** A mutex provides mutual exclusion: at most one thread in the critical section at a time, with happens-before semantics between unlock and the next lock. A semaphore provides a counting resource — up to N threads may hold the semaphore simultaneously, useful for capacity limits like connection pools. A condition variable provides signaling — threads wait for a logical condition to become true (atomically releasing a mutex while waiting), and other threads notify when the condition changes. The three are complementary; bounded buffers use all three (mutex for queue state, condvar for empty/full waits; an explicit semaphore is an alternative encoding).


**Q3.** What is the difference between `notify_one` and `notify_all`? When is each correct?


Hint
How many waiters can usefully proceed?


**Short answer:** `notify_one` wakes exactly one waiting thread (the runtime picks which one).


**Detailed answer:** `notify_one` wakes exactly one waiting thread (the runtime picks which one). `notify_all` wakes every waiting thread.


`notify_one` is correct when only one waiter can usefully proceed after the condition change. The canonical example is enqueuing one item in a bounded queue: only one consumer can take that item, so waking more is wasted work. Other examples: signaling one connection available in a pool, releasing one slot in a semaphore.


`notify_all` is correct when the condition change affects all waiters identically. The canonical example is signaling a "shutdown" flag: every waiter should wake and exit. Another example: a barrier where all threads should proceed once the last one arrives.


Using `notify_all` where `notify_one` would suffice causes the **thundering herd problem**: all waiters wake, race to re-acquire the mutex, one wins and proceeds, the others find the condition unsatisfied and wait again. This is wasteful (one syscall to wake all, N-1 syscalls back to sleep) and on contended systems can cause noticeable latency. Prefer `notify_one` unless you can articulate why all waiters should wake.


**Q4.** Why is `pthread_mutex_t` non-recursive by default, and what is the cost of using a recursive mutex when you do not need one?


Hint
What state does a recursive mutex need to track?


**Short answer:** A non-recursive mutex needs only the lock state (locked or unlocked) and the wait queue.


**Detailed answer:** A non-recursive mutex needs only the lock state (locked or unlocked) and the wait queue. A recursive mutex must additionally track which thread holds the lock and how many times it has been locked recursively (the recursion count). The bookkeeping costs a few extra atomic operations per lock/unlock and a few bytes of state per mutex.


For a single uncontended lock, the cost is small (~5 ns extra per acquisition). For a heavily contended lock, the cost is negligible (the futex syscall dominates). But for a system with millions of mutex operations per second on uncontended locks, the cumulative cost is real, and the typical use case (a mutex protects one piece of data; one acquisition per critical section) does not need recursive semantics.


The deeper reason non-recursive is default: **recursive locking is usually a code smell**. It indicates the code structure has competing paths that both want the same lock, and the programmer has resolved the conflict by making the lock tolerant rather than by restructuring. In well-designed code, each piece of shared state has exactly one mutex, and any function that needs that state acquires the mutex once. Recursive locking is a workaround for unclear ownership, and the workaround obscures the underlying design problem.


Use a recursive mutex only when you are integrating with code you do not control (a callback may re-enter a critical section transitively). For your own code, restructure to avoid the recursion.


### Application Problems


**Q1.** Segun is implementing a bounded order queue at Pulsar with mutex-based design. Under load, he notices that consumer threads spend significant time in `notify_one` syscalls. Profile traces show ~5% of CPU time in futex `WAKE` calls. Should he switch to `notify_all` to reduce the call count?


Hint
What does notify_all do? Does it actually reduce work?


**Answer:** No. `notify_all` does not reduce the syscall count; it makes it *worse*.


Each `notify_one` issues one `futex_wake(addr, 1)` syscall to wake one waiter. Each `notify_all` issues `futex_wake(addr, INT_MAX)` to wake all waiters. The kernel-side work is similar: traverse the wait queue, wake N threads, return. With one notify per item enqueued (the bounded queue pattern), the cost is one syscall per item regardless of whether you use notify_one or notify_all.


What changes is the *user-side* work after wakeup. With `notify_one`, exactly one consumer wakes and takes the item. With `notify_all`, all N consumers wake, all N try to acquire the mutex, one wins and takes the item, the other N-1 find the queue empty and go back to sleep. The N-1 wasted wakeups cost extra CPU time on each consumer thread plus extra futex syscalls (one per failed acquisition that goes back to sleep). The thundering herd makes performance dramatically worse, not better.


The right diagnosis for Segun's 5% CPU in futex_wake is to look at the cause of contention, not the notify call. Likely culprits:


1. **Too many consumers for the workload.** If the queue produces 1M items/sec and there are 100 consumer threads, each consumer is woken often but does little work — wakeup overhead dominates. Reduce to ~10 consumers.


2. **Per-item work is too small.** If processing each item takes only 100 ns, the syscall cost (~1 µs per wake) is 10× the work. Batch multiple items per dequeue: have consumers take 10 items at once, process all, then loop. This amortizes the wake cost.


3. **Cache thrashing on the queue mutex.** If the mutex cache line bounces between cores often, every operation pays a cross-core cache transfer. Pin consumer threads to NUMA-local cores; consider sharding the queue across multiple sub-queues per core.


4. **Lock-free SPSC.** If the producer-consumer pattern is genuinely single-producer single-consumer, switch to a lock-free SPSC ring buffer (Chapter 8). Eliminates the syscalls entirely; cost is microseconds per million items.


Each of these addresses the root cause. Switching to `notify_all` makes things worse, not better.


**Q2.** Petra is reviewing AI-generated Rust code that implements a semaphore-based rate limiter. The AI wrote:


```
use tokio::sync::Semaphore;

async fn rate_limited_call(sem: &#x26;Semaphore, work: impl Future&#x3C;Output = ()>) {
    let permit = sem.acquire().await.unwrap();
    work.await;
    drop(permit);
}
```


Identify two issues and write the corrected version. *Petra's stack uses Tokio extensively; we revisit cancellation safety in Chapter 13 and async patterns in Chapter 20.*


Hint
What if `work` panics? What if the future is cancelled mid-await?


**Answer:**


**Issue 1: Panic safety.** If `work.await` panics (or any code between `acquire` and `drop` panics), the `permit` is dropped during unwinding. This is actually fine for `tokio::sync::Semaphore` (drop releases the permit) but explicit `drop(permit)` is unidiomatic. Rust's RAII handles this; the explicit drop is dead code that obscures the intent. Remove it.


**Issue 2: Cancellation safety.** If the future is cancelled (e.g. its parent's `JoinHandle` is dropped, or it is inside a `tokio::select!` whose other branch wins), the future stops at the next await point. If cancellation happens at `work.await`, the `permit` is dropped normally — fine. If cancellation happens at `sem.acquire().await`, the permit acquisition is cancelled and no permit was obtained — also fine. So far, cancellation is handled correctly by the runtime.


But there is a subtler issue: the function takes ownership of `work: impl Future&#x3C;Output = ()>`. If `work` is *not* cancellation-safe (an internal `await` leaves the work in an inconsistent state on cancellation), then this wrapper does not solve the problem; the caller still must provide a cancellation-safe `work`. The wrapper does not document this requirement. For a rate limiter wrapping arbitrary work, this is a real concern; Chapter 13 develops the cancellation-safety discipline in detail.


**Corrected version (minimal fix):**


```
use tokio::sync::Semaphore;

async fn rate_limited_call(sem: &#x26;Semaphore, work: impl Future&#x3C;Output = ()>) {
    let _permit = sem.acquire().await.unwrap();
    work.await;
    // permit dropped here automatically via RAII
}
```


**Better version with explicit cancellation-safety documentation:**


```
use tokio::sync::Semaphore;

/// Runs `work` while holding a semaphore permit. The permit is released
/// when `work` completes or panics. Caller must ensure `work` is
/// cancellation-safe — see `tokio::sync::Mutex::lock` docs for guidance.
async fn rate_limited_call(sem: &#x26;Semaphore, work: impl Future&#x3C;Output = ()>) {
    let _permit = sem.acquire().await.unwrap();
    work.await;
}
```


The minimal fix removes the explicit drop (idiomatic RAII). The better version adds the cancellation-safety note that helps callers reason about whether their `work` is safe to pass. The AI's version did not document this, which is exactly the kind of failure that ships subtle bugs.


A deeper note: `sem.acquire().await.unwrap()` calls unwrap on the `Result`, panicking if the semaphore is closed. For most uses this is fine (the semaphore lives for the lifetime of the program), but for cleanup-during-shutdown scenarios, the `?` operator or explicit error handling is better. The AI's `.unwrap()` is acceptable but worth flagging in review.


**Q3.** Tobias is implementing a worker-pool pattern for Continuum Inference's GPU service. Multiple async HTTP handlers submit inference jobs to a queue; a small pool of GPU worker threads (one per GPU) dequeues jobs and runs the forward pass. Sketch the synchronization design. What primitive (mutex+condvar vs semaphore vs channel) fits best? *Tobias's stack is Python 3.14t + Ray; we'll see Ray actors in Chapter 16.*


Hint
Producer-consumer with multiple consumers. Channels are typically the cleanest fit.


**Answer:** Channels (mpmc, multi-producer multi-consumer) are the cleanest fit. The design:


```
import asyncio
import queue
import threading

# Cross-thread queue: async producers, sync consumers
job_queue = queue.Queue(maxsize=1000)  # bounded for backpressure

# Async HTTP handler (producer)
async def handle_request(request):
    job = parse_request(request)
    # Use asyncio to run blocking queue.put without blocking event loop
    loop = asyncio.get_event_loop()
    await loop.run_in_executor(None, job_queue.put, job)
    result_future = job.result_future  # asyncio.Future
    return await result_future

# Sync GPU worker (consumer), one per GPU
def gpu_worker(gpu_id):
    set_cuda_device(gpu_id)
    while True:
        job = job_queue.get()  # blocks
        result = run_inference(job)
        # Signal the asyncio future from the sync side
        job.result_future.get_loop().call_soon_threadsafe(
            job.result_future.set_result, result
        )

# Startup
for gpu_id in range(num_gpus):
    threading.Thread(target=gpu_worker, args=(gpu_id,), daemon=True).start()
```


Reasoning by primitive:


- **Mutex + condvar (bounded buffer):** Would work but verbose. You would need to implement the queue from scratch with `threading.Condition` (Python's combined lock+condvar). Reinventing the wheel.


- **Semaphore (rate limiter):** A semaphore tracks capacity but does not store items. You would still need a separate queue for jobs. Two primitives where one suffices.


- **Channel / Queue:** Built-in, well-tested, handles bounded buffer, supports multi-producer multi-consumer, includes the condvar logic internally. `queue.Queue` is the standard Python answer for this pattern. In Rust the equivalent is `crossbeam::channel` (bounded MPMC) or `tokio::sync::mpsc` (bounded MPMC, async). In Go, a bounded channel `make(chan Job, 1000)`.


The implementation above bridges async producers and sync consumers via `loop.run_in_executor` for the `put` (so the event loop is not blocked) and `call_soon_threadsafe` for the result delivery (so the future is set on the right event loop thread). This is the standard pattern for mixing async and sync in Python.


A cleaner alternative using Ray (Tobias's actual stack):


```
import ray

@ray.remote(num_gpus=1)
class GPUWorker:
    def __init__(self):
        self.model = load_model_to_gpu()
    def infer(self, job):
        return self.model.forward(job.data)

# Startup
workers = [GPUWorker.remote() for _ in range(num_gpus)]
worker_pool = ray.util.ActorPool(workers)

# Async HTTP handler
async def handle_request(request):
    job = parse_request(request)
    # ActorPool dispatches to next available worker
    return await worker_pool.submit(lambda w, j: w.infer.remote(j), job)
```


Ray handles the queue, the worker pool, the GPU pinning, and the result delivery. For Tobias's stack, this is the production answer. The hand-rolled queue.Queue version is what you would do without Ray; the Ray version is what you should do with Ray. Chapter 16 develops Ray actors in detail.


### Think Deeper


**Q1.** Anthony Williams's *C++ Concurrency in Action* uses the bounded-queue-with-mutex pattern as its canonical synchronization example. The Rust standard library does not provide a built-in `BoundedQueue` and steers users toward `std::sync::mpsc::sync_channel` (a channel) instead. Why might Rust prefer channels over explicit mutex + condvar for this pattern?


**Discussion:** Several angles.


The first is *idiom and ownership clarity*. Rust's culture emphasizes "share by communicating" much as Go's does. A channel transfers ownership of an item from sender to receiver; the item moves into the channel and out, with no aliasing. A mutex-protected queue is "shared writable state": the queue is a thing both producer and consumer reach into, and ownership of individual items is implicit in the queue's structure. The channel form is more aligned with Rust's preference for explicit ownership transfer.


The second is *cancellation and shutdown safety*. A channel naturally signals "closed" via the sender's destructor; receivers see the channel close cleanly. A mutex+condvar queue requires an explicit shutdown flag inside the protected state, and the synchronization with waiters is error-prone (you must signal all waiters on close, you must check the flag after each wait). Channels factor this out.


The third is *generality across sync and async*. Tokio's `mpsc::channel` and `std::sync::mpsc::channel` share an interface; code that takes a channel can work in either context. A mutex+condvar pattern would need to be rewritten for async (using tokio's async-aware Mutex and Notify primitives). Channels abstract the difference.


The fourth is *learning gradient*. A new Rust programmer is much more likely to write a correct producer-consumer with channels than with hand-rolled mutex+condvar+while-loop. The standard library's job is to surface the patterns that succeed.


The case *against* exclusive channels: channels are not always the right abstraction. A bounded queue with priority, or with custom indexing, or with custom statistics tracking, may need the explicit mutex+condvar pattern. Rust does not forbid this — `std::sync::Mutex` and `std::sync::Condvar` are in the standard library, but the *default* answer is "use a channel," and that default catches the common case well.


A meta-observation: language standard libraries' API choices encode the language's *opinion* about which patterns should be common. C++'s standard library encodes "mutexes and condvars are fundamental; build everything else on them." Rust's encodes "channels and ownership are fundamental; mutexes are an escape hatch when you need them." Both libraries provide the lower-level primitives; the difference is which patterns are framed as default. This shapes culture, code, and which mistakes are common, which is exactly why Williams's book and the Rust documentation read so differently despite covering similar ground.


---

© Socratopia — socratopia.app← PreviousThreads from the OS PerspectiveNext →Read-Write Locks and Their Pitfalls•*C++ frames mutex+condvar as fundamental; Rust frames channels as default and mutexes as the escape hatch. Same primitives, very different cultures and very different common bugs — want to dig into why with me?

Download FreeSocratopia · No reading required · No language barrier