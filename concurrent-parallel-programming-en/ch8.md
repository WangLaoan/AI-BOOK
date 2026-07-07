# Chapter 8: Lock-Free Programming: When and How


Pulsar Trading's order book reads from the wire feed at three million updates per second. At that rate, a mutex acquire-release per update — even an uncontended one at 10 ns — consumes a third of a core just for synchronization overhead. Under any contention, a mutex collapses the throughput. Segun's matching engine cannot afford this, and so the order-book feed handler uses a lock-free SPSC queue: a ring buffer where the producer and consumer coordinate via two atomic indices and no kernel-mediated waits.


Lock-free programming buys you throughput and latency at the cost of code that is much harder to write, harder to review, and harder to debug. This chapter develops the canonical lock-free patterns: SPSC, MPSC, MPMC queues; the ABA problem; hazard pointers; epoch-based reclamation; the LMAX Disruptor, and gives honest guidance about when the cost is worth it.


The voice DNA for this chapter is Anthony Williams (the lock-free chapters of *C++ Concurrency in Action*), Maged Michael (hazard pointers), and Martin Thompson (LMAX Disruptor mechanical sympathy).


## 8.1 What "lock-free" means


The term **lock-free** has a precise meaning in concurrent-programming literature:


A data structure is **lock-free** if, at any time, at least one thread is guaranteed to make progress. Even if some threads are suspended (preempted by the scheduler, slow due to cache misses), the remaining active threads can complete operations.


A data structure is **wait-free** (a stronger property) if every thread is guaranteed to complete every operation in a bounded number of steps, regardless of other threads' actions. Wait-freedom rules out retry loops; every operation succeeds on its first attempt.


A data structure is **obstruction-free** (weaker than lock-free) if a single thread, given enough time without interference, will complete its operation. Multiple threads may deadlock-equivalent-of "live-lock" each other indefinitely.


In practice, "lock-free" is the most common useful property. Wait-free is desirable but often costly (wait-free algorithms tend to be slower than lock-free on the common case to satisfy worst-case bounds). Obstruction-free is mostly a theoretical curiosity.


The phrase "lock-free" is often used loosely to mean "no mutexes," which is sloppier than the precise definition but conveys the engineering intent. We will use the precise definition here.


The crucial property: a lock-free data structure has no "critical section" that a thread can be preempted inside. If a thread is suspended mid-operation, other threads can still make progress. Compare with a mutex: if the lock-holder is preempted, every other thread blocks until the holder is rescheduled. The lock-free guarantee is what makes the technique useful for HFT, real-time systems, and any context where one thread's misbehavior cannot freeze others.


## 8.2 Workflow #3: SPSC lock-free ring buffer


The simplest lock-free data structure is a **single-producer single-consumer (SPSC)** ring buffer. One thread writes; one thread reads; they coordinate via two atomic indices.


```
use std::cell::UnsafeCell;
use std::sync::atomic::{AtomicUsize, Ordering};

pub struct SpscRing&#x3C;T, const N: usize> {
    buf: [UnsafeCell&#x3C;T>; N],
    head: AtomicUsize,   // consumer's read index
    tail: AtomicUsize,   // producer's write index
}

unsafe impl&#x3C;T: Send, const N: usize> Sync for SpscRing&#x3C;T, N> {}

impl&#x3C;T: Copy + Default, const N: usize> SpscRing&#x3C;T, N> {
    pub fn new() -> Self {
        Self {
            buf: std::array::from_fn(|_| UnsafeCell::new(T::default())),
            head: AtomicUsize::new(0),
            tail: AtomicUsize::new(0),
        }
    }

    pub fn try_push(&#x26;self, item: T) -> Result&#x3C;(), T> {
        let tail = self.tail.load(Ordering::Relaxed);   // only producer writes tail
        let head = self.head.load(Ordering::Acquire);   // see consumer's progress
        if tail.wrapping_sub(head) >= N {
            return Err(item);  // full
        }
        unsafe { *self.buf[tail % N].get() = item; }
        self.tail.store(tail.wrapping_add(1), Ordering::Release);
        Ok(())
    }

    pub fn try_pop(&#x26;self) -> Option&#x3C;T> {
        let head = self.head.load(Ordering::Relaxed);   // only consumer writes head
        let tail = self.tail.load(Ordering::Acquire);   // see producer's progress
        if head == tail {
            return None;  // empty
        }
        let item = unsafe { *self.buf[head % N].get() };
        self.head.store(head.wrapping_add(1), Ordering::Release);
        Some(item)
    }
}
```


Key design points:


1. **Two atomic indices, both `usize`.** The producer owns `tail`; the consumer owns `head`. Each updates its own index and reads the other to determine fullness/emptiness.


2. **`Relaxed` for own-index loads.** A thread reading its own index has no synchronization concern; only this thread writes it.


3. **`Acquire` for cross-index loads.** Reading the other thread's index requires acquire ordering so that any data the other thread wrote (the slot contents) is visible.


4. **`Release` for own-index stores.** Publishing the index update with release ordering ensures the slot write is visible to a reader who observes the new index.


5. **Wrapping arithmetic on indices.** The indices grow monotonically (forever) and are taken mod N only when indexing into the buffer. This avoids the ambiguity of "head == tail means empty or full?" — head and tail differ by exactly the count of items in the buffer.


6. **`UnsafeCell` + `unsafe`.** The Rust compiler cannot prove the SPSC invariant statically. We use `UnsafeCell` for interior mutability and `unsafe impl Sync` to declare that, given the SPSC contract, concurrent access is safe.


Performance: this ring buffer supports tens of millions of items per second on a single producer-consumer pair, with latency dominated by cache-line bouncing (the head and tail are typically on different cache lines, so the producer-to-consumer hand-off is one cache transfer per item).


Memory layout for a production SPSC ring (note the cache-line padding to prevent false sharing of `head` and `tail`):


```
64-byte cache lines:

  +--------------------------------------------------+
  | head: AtomicUsize | padding to 64 bytes          |  &#x3C;- consumer writes
  +--------------------------------------------------+
  | tail: AtomicUsize | padding to 64 bytes          |  &#x3C;- producer writes
  +--------------------------------------------------+
  | buf[0]                                           |  \
  +--------------------------------------------------+   |
  | buf[1]                                           |   |  data slots
  +--------------------------------------------------+   |  (read &#x26; written
  | ...                                              |   |   by both threads
  +--------------------------------------------------+   |   coordinated via
  | buf[N-1]                                         |  /   head/tail)
  +--------------------------------------------------+

  Without padding, head and tail would share a cache line; every
  producer update to tail invalidates the consumer's cached copy of
  head (and vice versa). Throughput drops 3-5x.
```


The SPSC invariant is critical: there must be exactly one producer and exactly one consumer. Multiple producers (or multiple consumers) violate the assumption that "only this thread writes my index" and cause data races.


## 8.3 MPSC and MPMC queues


Generalizing to multiple producers or consumers requires more sophisticated coordination.


**Multi-producer single-consumer (MPSC)**: producers compete for the next write slot. Common designs use a CAS loop on the `tail` index: each producer reads the current tail, computes its slot, and uses `compare_exchange` to atomically claim the slot. On CAS failure, retry.


**Multi-producer multi-consumer (MPMC)**: producers and consumers both compete. The canonical lock-free MPMC queue is Dmitry Vyukov's bounded MPMC queue ([https://www.1024cores.net](https://www.1024cores.net)), which uses a CAS loop on per-slot sequence numbers. Implementations are available in `crossbeam-channel` (Rust), `folly::ProducerConsumerQueue` (C++), and Java's `ConcurrentLinkedQueue` (unbounded variant).


MPMC queue performance scales worse than SPSC because every operation is a contended CAS on the same cache line. Under heavy contention, MPMC queues can be slower than mutex-based queues: the CAS retries waste CPU. The break-even point depends on workload; profile.


For most application code, the choice is:


- **SPSC**: a hot single-producer single-consumer path (HFT feed handler, GPU command queue, ring-buffered logging).
- **MPMC mutex-based queue**: general-purpose producer-consumer with multiple producers/consumers and modest throughput.
- **MPMC lock-free queue**: niche; profile both and pick the faster one for your workload.


## 8.4 Hazard pointers: solving ABA for pointer-based structures


The ABA problem (Chapter 4) is the central correctness hazard of lock-free pointer-based structures. **Hazard pointers** are one of two production-grade solutions.


The protocol:


1. **Each reader thread owns a slot in a globally-registered hazard-pointer table.** Before dereferencing a shared pointer, the reader publishes the pointer value into its own slot via an atomic store. The slot is per-thread (owned), but the table is globally visible so other threads can scan it.


2. **Readers verify** that the pointer they read has not changed after publishing the hazard pointer (re-read; if changed, retry — the thread might have published a now-stale value).


3. **Writers** that want to free a node first add the node to a per-thread "retired list." Periodically, a thread scans every slot in the global hazard-pointer table and frees any retired nodes that no slot references.


The result: a node is freed only when no reader holds a hazard pointer to it. The ABA cycle (free A, allocate A again at the same address) cannot occur because A is not freed while any reader holds a hazard pointer to it.


Implementation overhead: each pointer dereference costs a hazard pointer publish (one atomic store) plus a re-read (one atomic load): a few nanoseconds. The retired-list scan is amortized across many operations; for typical workloads it adds ~1 µs per scan, negligible.


The Folly library's `folly::hazptr` is the canonical C++ implementation. Rust has `haphazard` (a crate). The Linux kernel uses a related mechanism (RCU) with similar guarantees.


## 8.5 Epoch-based reclamation


**Epoch-based reclamation (EBR)** is the alternative production-grade solution to the ABA problem and is generally cheaper than hazard pointers for read-heavy workloads.


The protocol:


1. **The system tracks a global "epoch" counter.** All threads observe the current epoch.


2. **A thread that enters a critical section "pins" the current epoch.** It records the epoch number; while pinned, it operates on data structures.


3. **Writers retire freed nodes to an "epoch garbage list."** Each retired node is tagged with the epoch at which it was retired.


4. **The garbage collector advances the global epoch periodically.** A node retired at epoch E can be safely freed once all threads have advanced past epoch E (no pinned threads remain at epoch E or earlier).


The result: no thread is ever holding a stale pointer when its referent is freed, because the freeing thread waits for the grace period (epoch advance) before freeing.


Implementation overhead: pinning is a single atomic store; unpinning is a single atomic store. Epoch advancement is O(threads) periodically. For typical workloads, EBR overhead is essentially equivalent to a single memory barrier per critical section entry.


Rust's `crossbeam-epoch` provides a production implementation; the Linux kernel's RCU is a related but distinct technique with similar guarantees.


EBR's drawback: memory is freed lazily. A burst of frees followed by a long-running reader (who pinned an epoch and never released) can delay reclamation indefinitely. For applications with bounded read-side critical sections, this is fine; for long-running reads, hazard pointers may be preferred.


## 8.6 The LMAX Disruptor: single-writer principle and mechanical sympathy


The **LMAX Disruptor** is a lock-free ring buffer pattern developed for the LMAX exchange (a UK-based foreign-exchange trading platform). The Disruptor processes ~6 million transactions per second on a single core, an order of magnitude faster than then-current Java messaging frameworks.


The key insights:


1. **Single-writer principle.** Every memory location has exactly one writer. Multiple readers are fine; multiple writers are not. The Disruptor pattern allocates per-producer slots and uses sequence numbers to coordinate; no contended CAS on a shared variable.


2. **Mechanical sympathy.** The data structures are designed for the CPU's actual memory hierarchy. Sequence numbers are padded to fill a cache line each (preventing false sharing). Slots are allocated contiguously in memory (predictable prefetching). The ring buffer's size is a power of two (`&#x26; (N-1)` instead of `% N`).


3. **Wait strategies.** Consumers can choose between busy-spin (lowest latency), spin-then-yield, sleeping wait, or blocking wait. The choice trades latency for CPU usage.


4. **Pipeline parallelism.** Multiple consumers can sit on the same ring at different positions, each processing the same items for different purposes (one for journaling, one for replication, one for matching). The Disruptor's barrier mechanism lets each consumer wait until upstream consumers have finished.


The Disruptor pattern is the basis for Aeron (Pulsar's transport library), the LMAX exchange itself, and several high-frequency trading systems. The original Java implementation is open-source; ports exist in C++, Rust, and other languages.


For Pulsar's feed handler: the wire-arrival thread is the single producer; the deserialization thread is one consumer; the order-book updater is another consumer; the risk-check thread is a third. All sit on the same Disruptor, coordinated by sequence numbers. Total latency from wire arrival to order-book update is ~2 µs at p99.


## 8.7 When lock-free is right, and when it isn't


Lock-free programming is the right answer when:


1. **Latency budget is microseconds.** The mutex's contended path (syscall, scheduler decision) is fundamentally incompatible with sub-millisecond latency requirements.


2. **Throughput is millions per second per core.** The mutex overhead (even uncontended) dominates at this scale.


3. **Preemption hazards are real.** In an HFT or real-time context, a thread preempted while holding a lock blocks others for the duration of its preemption. Lock-free avoids this by design.


4. **Single-producer or single-consumer.** SPSC ring buffers are the simplest lock-free design and offer the largest wins over mutex-based queues.


Lock-free is the wrong answer when:


1. **The workload is not latency- or throughput-critical.** Most application code has a per-operation work that dwarfs a mutex acquire-release. The added complexity is not worth it.


2. **The data structure has many writers and many readers contending.** MPMC lock-free queues can be slower than mutex-based queues under heavy contention.


3. **The team does not have the expertise.** Lock-free code is much harder to write correctly. The Rust `loom` crate (Chapter 24) can help, but if the team is not equipped to write and review lock-free code carefully, mutexes are the safer default.


4. **Complex transactions across multiple atomic variables.** Lock-free designs work best for simple operations (push, pop, increment). Transactions across multiple variables require either explicit transactional memory (rare in production) or complex coordination protocols that often end up reinventing locks.


Anthony Williams's *C++ Concurrency in Action* devotes more than 100 pages to lock-free programming and ends with a warning: most production C++ code should use mutexes; lock-free is a power tool for cases where the cost is justified. This is the right framing.


## Chapter Summary


A lock-free data structure guarantees that at least one thread makes progress at any time. Wait-free is stronger (every thread makes progress in bounded steps); obstruction-free is weaker. The crucial property: a lock-free thread cannot be "stuck" because another thread was preempted inside a critical section.


The SPSC ring buffer is the canonical lock-free design: two atomic indices (head and tail), each owned by one thread, with acquire-release synchronization on cross-thread reads. Performance is tens of millions of items per second with single-cache-line-bounce latency.


MPSC and MPMC queues require contended CAS loops and scale worse than SPSC. The break-even point with mutex-based queues depends on contention; profile.


The ABA problem (a CAS succeeds because the value matches but the meaning has changed) is the central correctness hazard for pointer-based lock-free structures. Two production-grade solutions: hazard pointers (each reader publishes a pointer; writers wait until no hazard pointer references a node before freeing) and epoch-based reclamation (writers retire nodes to an epoch garbage list; nodes are freed only after all threads have advanced past the retirement epoch).


The LMAX Disruptor codifies the single-writer principle and mechanical sympathy. Every memory location has exactly one writer; data structures are padded for cache lines; ring buffer sizes are powers of two for cheap modulo. The Disruptor processes ~6M transactions per second on a single core. Pulsar's feed handler uses Aeron, which descends from the Disruptor.


Lock-free is the right answer for microsecond-latency, millions-per-second workloads, especially SPSC/MPSC patterns. Lock-free is the wrong answer for most application code; the complexity overhead is not justified at typical throughput requirements. Anthony Williams's recommendation: use mutexes by default; reach for lock-free only when measurement shows the mutex is the bottleneck and the workload justifies the complexity.


## 8.8 Exercises


### Self-Test


**ST1.** In a CAS retry loop, the ABA problem occurs when:


- (a) The CPU runs out of cache
- (b) The CAS expected value matches but its meaning has changed (e.g., pointer freed and reallocated at same address)
- (c) Two threads use different orderings
- (d) The lock is released too early


Answer
**b**. (b). The classic pointer-based hazard: thread T sees `A`, gets preempted, another thread frees `A` and allocates a new node at the same address called `A`, T's CAS expecting `A` succeeds but the structure has changed. Fixed with hazard pointers or epoch-based reclamation.


**ST2.** The LMAX Disruptor achieves its throughput primarily through:


- (a) Avoiding locks entirely
- (b) The single-writer principle + cache-line padding
- (c) Using SIMD instructions
- (d) Running on GPUs


Answer
**b**. (b). The Disruptor's key insights are (1) every memory location has exactly one writer (no contended CAS), and (2) mechanical sympathy — cache-line padding, power-of-two ring sizes, prefetch-friendly layouts.


### Concept Check


**Q1.** Define lock-free, wait-free, and obstruction-free in your own words. Why is lock-free the most commonly useful property?


Hint
Progress guarantees of increasing strength.


**Short answer:** Lock-free: at any time, at least one thread is guaranteed to make progress.


**Detailed answer:** Lock-free: at any time, at least one thread is guaranteed to make progress. Some threads may retry indefinitely (CAS loops can fail repeatedly under contention), but the system as a whole always advances. Wait-free: every thread completes every operation in a bounded number of steps, regardless of other threads' actions; no retry loops, no waiting. Obstruction-free: a single thread given enough time without interference will complete its operation; multiple threads may livelock each other.


Lock-free is the most commonly useful property because it provides the key practical guarantee (system progress despite preemption or slow threads) without the cost of wait-freedom. Wait-free algorithms are theoretically appealing but usually slower than lock-free on the common case — they pay constant overhead to satisfy worst-case bounds. Obstruction-free is mostly a stepping stone in theoretical work; production systems prefer lock-free or stronger.


In practice, "lock-free" is also used informally to mean "no mutexes" or "no kernel-mediated waits." The precise technical definition is about progress guarantees; the engineering intent is usually "no preemption hazards." Both definitions align for typical lock-free data structures (SPSC ring buffers, hazard-pointer-protected pointers).


**Q2.** Why does the SPSC ring buffer use `Relaxed` for own-index loads and `Acquire`/`Release` for cross-thread index access?


Hint
What synchronization does each access need?


**Short answer:** A thread loading its own index needs no synchronization because no other thread writes that index.


**Detailed answer:** A thread loading its own index needs no synchronization because no other thread writes that index. The producer is the only writer of `tail`; the consumer is the only writer of `head`. Each thread's load of its own index is essentially a single-threaded read with no synchronization concern. `Relaxed` is the cheapest atomic operation and is correct here.


A thread loading the other thread's index must use `Acquire` because that index publishes the other thread's progress, which is correlated with slot data. The producer's `Release` store of `tail` publishes the slot it just wrote; the consumer's `Acquire` load of `tail` ensures the slot write is visible. Similarly, the consumer's `Release` store of `head` indicates "I'm done reading this slot; you can overwrite it"; the producer's `Acquire` load of `head` ensures it sees the consumer's progress before reusing the slot.


The acquire-release pair is the synchronization between the two threads. Without it, the slot writes and the index updates can be reordered (on ARM, POWER, RISC-V WMO), and the consumer can observe a newer index with older slot data: the classic Segun-style bug from Chapter 3.


On x86, the `Acquire`/`Release` annotations are free (TSO provides them). On weak architectures, the compiler emits the necessary barriers. The code is portable.


**Q3.** Compare hazard pointers and epoch-based reclamation. When would you choose each?


Hint
Reader overhead vs reclamation lag vs implementation complexity.


**Short answer:** Both solve the ABA problem and the use-after-free hazard in lock-free pointer-based data structures.


**Detailed answer:** Both solve the ABA problem and the use-after-free hazard in lock-free pointer-based data structures. They differ in their overhead profile and reclamation latency.


**Hazard pointers**: each reader publishes a per-thread hazard pointer atomically before dereferencing a shared pointer. Writers scan all hazard pointers before freeing a retired node. Reader overhead per access: ~2 atomic operations (publish hazard, re-verify). Reclamation latency: depends on writer-scan frequency, typically ~1 µs per scan; freed nodes are reclaimed quickly. Memory overhead: one hazard pointer per thread per data structure level.


**Epoch-based reclamation (EBR)**: each thread pins the current epoch on entering a critical section. Writers retire freed nodes to an epoch garbage list; nodes are freed only after all threads advance past the retirement epoch. Reader overhead per critical section: ~1 atomic operation (pin/unpin). Reclamation latency: depends on epoch advancement frequency and pinned-thread duration; can be longer than hazard pointers in pathological cases. Memory overhead: small global state + per-thread pin record.


When to choose hazard pointers: read-heavy workloads where the reader's per-access overhead matters; bursty workloads where prompt reclamation is important; cases where readers may hold pointers across long-running operations (hazard pointers handle this without delaying reclamation for others).


When to choose EBR: read-heavy workloads where per-critical-section overhead matters (cheaper than hazard pointers for short critical sections); large data structures where the per-pointer overhead of hazard pointers would dominate; cases where prompt reclamation is not critical.


In Rust, `crossbeam-epoch` is the standard EBR implementation; `haphazard` is the hazard pointer crate. Most production lock-free Rust code uses crossbeam-epoch; haphazard is appropriate for specific cases. Folly (C++) provides both. The Linux kernel's RCU is a close relative of EBR.


**Q4.** What is the LMAX Disruptor's "single-writer principle," and why is it faster than a contended CAS-based queue?


Hint
What is the cost of contention on a shared cache line?


**Short answer:** The single-writer principle states that every memory location should have exactly one writer.


**Detailed answer:** The single-writer principle states that every memory location should have exactly one writer. Multiple readers are fine; multiple writers contend for the cache line and serialize.


A CAS-based MPMC queue typically has all producers contending on a single "tail" index. Each producer CASes the tail, succeeds or retries. Under N concurrent producers, the cache line containing `tail` bounces N times per second of work, with each bounce costing ~100 ns of cross-core cache transfer. Throughput is bounded by `1 / (N × 100 ns)`, regardless of how fast each producer is individually.


The Disruptor avoids this by giving each producer its own slot (claimed via per-producer sequence number) and using a single coordinator (or wait-free claim protocol) for slot assignment. The single-writer principle: only one thread updates the global "next available slot" counter. Producers wait their turn (or use a wait-free claim) but never contend on the same cache line for the actual writes.


Mechanical sympathy adds further wins: padding the sequence numbers to occupy full cache lines prevents false sharing (where unrelated variables share a cache line and invalidate each other); using power-of-two ring sizes makes modulo into a cheap bitmask; pre-allocating slots avoids GC or allocator overhead in the hot path.


The combination (single-writer + mechanical sympathy) gives the Disruptor its 6M transactions/sec/core number, an order of magnitude faster than CAS-based MPMC queues. The cost is design complexity: you must structure your workload so that each variable has one writer. This often requires re-architecting (e.g., having producers pre-claim slots instead of contending on a shared index).


Aeron, the transport library Pulsar uses, extends the Disruptor pattern to network I/O. The same principles: single-writer per buffer, mechanical sympathy in cache-line layout — apply.


### Application Problems


**Q1.** Segun is replacing a mutex-protected `std::deque&#x3C;Order>` with a lock-free design for Pulsar's wire-feed handler. The workload is single-producer (wire-reader thread) single-consumer (matching engine thread), with peak throughput of 3M orders/sec. Write a sketch of the design and identify three pitfalls he must avoid.


Hint
SPSC ring buffer with the slot-publishing pattern from §8.2.


**Answer:**


Design sketch:


```
use std::cell::UnsafeCell;
use std::sync::atomic::{AtomicUsize, Ordering};
use std::sync::Arc;

const RING_SIZE: usize = 1 &#x3C;&#x3C; 16;  // 65536, power of two for cheap modulo

#[repr(align(64))]  // align to cache line
struct Slot { data: UnsafeCell&#x3C;Order> }

pub struct OrderRing {
    buf: Box&#x3C;[Slot; RING_SIZE]>,
    #[repr(align(64))]
    tail: AtomicUsize,
    _pad1: [u8; 64 - std::mem::size_of::&#x3C;AtomicUsize>()],  // padding to next cache line
    #[repr(align(64))]
    head: AtomicUsize,
}

unsafe impl Send for OrderRing {}
unsafe impl Sync for OrderRing {}

impl OrderRing {
    pub fn try_push(&#x26;self, order: Order) -> Result&#x3C;(), Order> {
        let tail = self.tail.load(Ordering::Relaxed);
        let head = self.head.load(Ordering::Acquire);
        if tail.wrapping_sub(head) >= RING_SIZE {
            return Err(order);
        }
        unsafe { *self.buf[tail &#x26; (RING_SIZE - 1)].data.get() = order; }
        self.tail.store(tail.wrapping_add(1), Ordering::Release);
        Ok(())
    }

    pub fn try_pop(&#x26;self) -> Option&#x3C;Order> {
        let head = self.head.load(Ordering::Relaxed);
        let tail = self.tail.load(Ordering::Acquire);
        if head == tail {
            return None;
        }
        let order = unsafe { (*self.buf[head &#x26; (RING_SIZE - 1)].data.get()).clone() };
        self.head.store(head.wrapping_add(1), Ordering::Release);
        Some(order)
    }
}
```


Three pitfalls to avoid:


1. **False sharing of head and tail.** If `head` and `tail` are on the same cache line, every producer write of `tail` invalidates the consumer's cached line containing `head` (and vice versa), causing cache-line bouncing on every operation. The `#[repr(align(64))]` and padding ensure they are on separate cache lines. Without this, throughput drops by 3-5×.


2. **Non-SPSC violation.** If a second producer is added (or a second consumer), the invariant breaks. The producer reads `tail`, decides the slot is free, and writes, but the second producer might write the same slot first. Without contended CAS, the result is data corruption. Segun must ensure exactly one producer and one consumer (enforced by code review and possibly by wrapping the ring in a type that consumes the producer/consumer endpoints).


3. **Block on full / empty without backoff.** The try-push and try-pop return errors when full/empty. If the caller naively retries in a tight loop (`while ring.try_push(...).is_err() {}`), the loop pegs a core. The right pattern: spin briefly, then yield (`std::hint::spin_loop()` followed by `std::thread::yield_now()`), or use a busy-wait strategy tuned to the workload. Pulsar's latency budget likely prefers spin; non-HFT workloads should yield.


A fourth pitfall worth noting: the `Order` clone in `try_pop` may be expensive if `Order` is large. The Disruptor pattern avoids this by having consumers operate on slots in place (with sequence numbers ensuring no overlap with producer writes). For Pulsar's needs, switch to the in-place pattern.


**Q2.** Petra is reviewing AI-generated Rust code that implements a lock-free stack. The AI used `compare_exchange` correctly with `AcqRel` ordering. However, when the stack pops nodes, it frees them immediately with `Box::from_raw(node_ptr)`. Identify the bug and explain how to fix it.


Hint
Use-after-free hazard with concurrent readers.


**Answer:** The bug is **use-after-free** combined with the ABA problem.


Sequence: Thread T1 starts a `pop`. It loads `head = node_A`. Before T1 completes the CAS, the scheduler preempts T1. Thread T2 pops `node_A` (succeeds), then frees it. Thread T3 allocates a new node, which happens to land at the same address as `node_A` (now called `node_A'`). T3 pushes `node_A'`, which becomes the new head. T1 resumes; its CAS expecting `head == node_A` succeeds (because `node_A'` is at the same address). T1 reads `node_A.next`, but `node_A.next` is now pointing to whatever `node_A'` was set up with by T3, not the structure T1 saw. Result: corrupted stack, possibly a cycle, certainly a memory-safety violation.


The fix has two parts:


1. **Use hazard pointers or epoch-based reclamation.** Do not free nodes immediately; defer freeing until no reader holds a hazard pointer (or until all threads have advanced past the retirement epoch). This eliminates the ABA window.


```
use crossbeam_epoch as epoch;

pub fn pop(&#x26;self) -> Option&#x3C;T> {
    let guard = &#x26;epoch::pin();
    loop {
        let head = self.head.load(Ordering::Acquire, guard);
        match unsafe { head.as_ref() } {
            None => return None,
            Some(node) => {
                let next = node.next.load(Ordering::Relaxed, guard);
                if self.head.compare_exchange(head, next, Ordering::AcqRel, Ordering::Acquire, guard).is_ok() {
                    let value = unsafe { ptr::read(&#x26;node.value) };
                    unsafe { guard.defer_destroy(head); }
                    return Some(value);
                }
            }
        }
    }
}
```


`guard.defer_destroy` schedules the node for destruction only after all threads pinned at the current epoch have advanced. No use-after-free; no ABA.


1. **Alternative: use tagged pointers.** Pack a counter alongside the pointer; the CAS compares both. Since the counter is unique per allocation, A → free → realloc-as-A gives a different tag, and the CAS fails. This requires double-word CAS support (available on x86-64 via `cmpxchg16b`, ARMv8.1 via `casp`) and is more fragile than EBR/hazard pointers.


For Petra's code review, the right recommendation is to switch to `crossbeam-epoch` (or `haphazard` for hazard pointers). The AI's design was a textbook AAA-broken lock-free stack (the kind that "works" in single-threaded testing and corrupts memory under concurrent load. The Rust `loom` crate (Chapter 24) would catch this by exhaustively exploring interleavings; without `loom`, the bug ships.


**Q3.** Tobias is implementing a lock-free stats counter for Continuum Inference: every inference request increments one of several counters (success, failure-by-category). The current implementation uses a single `Mutex&#x3C;HashMap&#x3C;String, u64>>` and shows up as 15% of CPU profile under load. He considers two alternatives: (a) a lock-free `DashMap&#x3C;String, AtomicU64>` (a sharded concurrent hash map), (b) per-thread counter shards with periodic aggregation. Which would you recommend, and why?


Hint
Counter contention is the issue. Both options address it differently.


**Answer:** Recommendation: **(b) per-thread counter shards with periodic aggregation.** Reasoning:


(a) `DashMap&#x3C;String, AtomicU64>` is a sharded concurrent hash map; it distributes the lookup across N shards, reducing contention on the hashmap structure itself. But the *value* (`AtomicU64`) is still a single shared counter that all threads contend on. With ten threads incrementing the same "success" counter, the cache line containing the counter bounces ten ways. Throughput is bounded by cache-coherence traffic on that one cache line: typically ~10–30M increments/sec, which sounds high until you realize the counter is incremented on every request and 10K+ req/sec is normal.


(b) Per-thread counter shards: each thread maintains its own counter for each category. No contention on the increment path; each thread updates its own local counter at memory speed (~1 ns per increment). Periodic aggregation (every second, or on read) sums across threads: a cheap O(threads) operation.


```
import threading

class PerThreadCounter:
    def __init__(self):
        self._local = threading.local()
        self._all_thread_counters = []
        self._lock = threading.Lock()

    def _get_local(self):
        if not hasattr(self._local, 'counter'):
            self._local.counter = {}
            with self._lock:
                self._all_thread_counters.append(self._local.counter)
        return self._local.counter

    def increment(self, category):
        c = self._get_local()
        c[category] = c.get(category, 0) + 1

    def total(self, category):
        total = 0
        for c in self._all_thread_counters:
            total += c.get(category, 0)
        return total
```


Throughput: increment is ~50 ns (dict lookup, addition, dict write). Total across all categories is bounded only by per-thread cache speed, not by contention. Aggregation reads are O(threads × categories) per call, fine for monitoring.


Per-thread counters are the classical answer to "many-writer single-shared-counter contention." They sacrifice exact-real-time-accuracy for throughput: a `total()` call may miss increments still in flight. For monitoring purposes (which is what Tobias's counter is for), this is acceptable.


DashMap and lock-free maps are great for *mixed read/write* workloads on different keys. For *same-key contended writes*, per-thread shards are the right answer.


For Continuum Inference specifically: Tobias should use the per-thread pattern with Ray actors (his stack): each worker has its own counter, and a central aggregator queries each worker periodically. The contention disappears entirely because each counter lives in one worker process and is never shared across processes. Chapter 22 develops this fully for free-threaded Python.


### Think Deeper


**Q1.** Anthony Williams's *C++ Concurrency in Action* devotes 100+ pages to lock-free programming and ends with the recommendation: "most production code should use mutexes." Argue both sides of whether the chapter should exist at all if the recommendation is "don't use this."


**Discussion:** The case for the chapter:


The recommendation is "most production code," not "no production code." Some workloads: HFT, real-time systems, kernel-level coordination, GPU pipelines, ring-buffer logging — legitimately need lock-free. The community needs to be able to write this code correctly. A community without lock-free expertise produces low-performance versions of these systems or buys them from vendors. The chapter trains the experts that the community needs.


The chapter also educates non-lock-free programmers about *why* mutexes are usually right. By understanding what lock-free buys (and what it costs), the reader can make informed choices. Without the chapter, the reader has only the slogan "use mutexes," which is correct but unmotivated; with the chapter, the reader understands the trade-off and can recognize the rare cases where lock-free is justified.


There is also a meta-educational benefit: lock-free programming forces the programmer to confront the memory model explicitly. The acquire-release-fence vocabulary, the ABA problem, the hazard-pointer protocol: these are not optional for production lock-free code, and they are also useful for understanding what mutexes are doing under the hood. The chapter teaches the memory model through application.


The case against:


If the recommendation is "do not use this," then teaching it in detail invites misuse. A reader who gets through the chapter feels qualified to write lock-free code and is statistically likely to write it incorrectly. The book's responsible choice would be to *not* train people in techniques they should not use.


There is also the survivorship bias problem. The lock-free patterns that exist in the literature (Disruptor, hazard pointers, etc.) are the ones that succeeded. The graveyard of failed lock-free attempts is much larger — every project that "tried lock-free and rolled back to mutexes after six months of debugging" never publishes that experience. The chapter, by focusing on successful patterns, may give the reader a falsely optimistic sense of feasibility.


A middle position: the chapter should exist, but the framing should be even more cautionary than it currently is. Make the message: "this is interesting; here is how it works; here is why you almost certainly should not write this from scratch; use `crossbeam-channel`, `parking_lot`, `folly` instead." The chapter teaches the *concepts* (so the reader can debug existing lock-free libraries and understand their tradeoffs) without encouraging the reader to *implement* the patterns themselves.


The right level of detail also matters. Chapter-length treatment with full code is enough to misuse; appendix-level treatment with high-level discussion and pointers to libraries is enough to understand. Different books make different choices; Williams's book aims at the C++ expert audience and arguably gets the level right for that audience.


My read: the chapter should exist, but the strongest piece of advice in it should be "use a library, not your own implementation." Anthony Williams says this; this book says this; every responsible lock-free reference says this. The reader who internalizes that advice gets the benefit (understands the techniques, can use libraries effectively) without the cost (does not ship buggy hand-rolled lock-free code).


---

© Socratopia — socratopia.app← PreviousRead-Write Locks and Their PitfallsNext →Deadlock, Livelock, and Starvation•*The single strongest piece of advice in the whole chapter is "use a library, not your own implementation" — even Anthony Williams says so. Want to dig into crossbeam, folly, or the Disruptor next together?

Download FreeSocratopia · No reading required · No language barrier