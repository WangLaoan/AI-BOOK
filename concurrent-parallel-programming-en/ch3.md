# Chapter 3: Memory Models: Strong vs Weak Ordering


Olusegun "Segun" Adeyemi has a problem. Pulsar Trading's new market-data feed handler runs perfectly on his AMD EPYC dev machine. The Brisbane data center, identical hardware, runs it without issue. The Singapore data center, freshly stood up on AWS Graviton (ARM-based) instances, intermittently corrupts the order book — about one in fifty thousand updates. The corruption is silent: stale prices, wrong quantities, sometimes a duplicate field. The code has not changed.


This is the moment in every C++ or Rust systems programmer's career when they discover that "memory" does not mean what they thought it meant, and that the comfortable abstraction of "writes happen in the order you wrote them" was a lie the x86 CPU has been telling them for years. Welcome to the memory model.


This chapter is the substrate the rest of the book stands on. Memory models matter most for shared-memory cells of the 2×2 (Chapter 2), but they leak into every other cell because every actor system and every channel implementation ultimately sits on shared memory underneath. If you skip this chapter and read the others, you will be missing the foundation that makes the synchronization primitives in Chapters 6–9 work the way they do.


## 3.1 Why memory needs a model


A naive picture of a computer says: the CPU executes instructions in order; each instruction reads or writes memory; memory is a single shared array of bytes; what one thread writes, another thread reads when it reads later. This picture is wrong in four ways, each of which a real CPU exploits for performance.


**The CPU does not execute instructions in order.** Modern out-of-order processors fetch many instructions ahead, identify which ones do not depend on each other, and schedule them across multiple execution units in whatever order is most efficient. From the perspective of *one thread*, the result is the same as if execution were in-order (this is called "as-if-serial" semantics and is the contract single-threaded programmers rely on). From the perspective of *another thread* observing memory writes, the order can be different.


**The CPU does not write to memory immediately.** A write goes into a *store buffer*: a tiny cache between the core and the rest of the memory hierarchy. The store buffer drains into the L1 cache opportunistically. While in the store buffer, the write is invisible to other cores. A subsequent read from the same core sees the buffered value (store-to-load forwarding), but a read from another core does not.


**The CPU does not have a single shared memory.** It has caches, multiple levels of them, each per-core or per-pair-of-cores. The MESI protocol (or one of its variants: MOESI, MESIF) keeps the caches consistent with each other, but "consistent" is a weaker guarantee than "synchronized in real time." Cache lines bounce between cores under contention, and the bouncing has both performance cost and observable-ordering implications.


**The compiler does not preserve the order you wrote things.** A modern optimizing compiler may reorder reads and writes, eliminate "redundant" reads (when the value is "obviously" already in a register), eliminate "redundant" writes (when the value is going to be overwritten anyway), and merge multiple writes into one. As long as the result is the same for a single-threaded observer, the compiler is permitted to do this.


The combination is brutal. The code:


```
// Thread 1
x = 1;
r1 = y;

// Thread 2
y = 1;
r2 = x;
```


You might expect: at least one of `r1, r2` ends up `1` after both threads run. Either thread 1's `x = 1` happens before thread 2's `r2 = x` (so `r2 = 1`), or thread 2's `y = 1` happens before thread 1's `r1 = y` (so `r1 = 1`), or both. The case `r1 = 0 &#x26;&#x26; r2 = 0` should be impossible because it would require both threads to read the other's variable before writing their own, which contradicts program order.


On x86, you might see this case once in a billion runs because of the store buffer. The writes `x = 1` and `y = 1` sit in the respective store buffers; the reads `r1 = y` and `r2 = x` execute against the cache, which has not yet seen the buffered writes; both reads return 0. From the program-order perspective, both threads "violated" their program order, but the hardware did not violate any contract: the *contract* permits this.


On ARM, you might see it once in ten thousand runs. The ARM memory model is much weaker than x86's, so reorderings that x86 hardware suppresses through store buffer design happen freely on ARM.


The memory model is the specification that says, formally, what behaviors a program may exhibit. It is the contract between the hardware vendor and the programmer. Different architectures publish different contracts. The same C++ or Rust source code, compiled and run on x86 and ARM, has different sets of legal behaviors because the underlying memory models differ.


## 3.2 Strong ordering: x86 / TSO


The x86 memory model is called **Total Store Order (TSO)**. It is one of the *strongest* commercially-available memory models: most of the surprising reorderings that other architectures permit are forbidden on x86.


Specifically, x86 guarantees:


1. **Reads are not reordered with other reads.** If thread T does `r1 = x; r2 = y;` in program order, then in any other thread's view, `r1` is from `x` *before* (or equal to) `r2`'s value of `y`.
2. **Writes are not reordered with other writes.** If thread T does `x = 1; y = 2;` in program order, then any observer that sees `y = 2` must also see `x = 1`.
3. **Reads are not reordered with older writes to the same location** (store-to-load forwarding makes this transparent).
4. **Writes may be reordered with later reads to a different location.** This is the only major exception to "writes happen in program order." Because of the store buffer, a write to `x` can be observed *after* a subsequent read from `y` by the same thread.


That fourth exception is the one that produces the surprising `r1 = 0 &#x26;&#x26; r2 = 0` outcome in the example above. It is also exactly the case that the x86 `mfence` instruction (or `lock` prefix on a memory operation) prevents.


For most concurrent programs, x86 TSO is forgiving. The reorderings it permits are limited enough that simple shared-memory patterns "just work": you can read and write a flag from two threads, or share a small struct, and the program tends to behave as a sequentially-consistent observer expects. This is a *trap*, because the same code on ARM will not work, and Segun is about to learn this the hard way.


### Common Misconception


*"x86 has the strongest memory model, so my code is safe on x86."*


x86 is strong relative to ARM, but not as strong as "sequential consistency": the textbook model where every memory operation appears to all observers in a single global order. x86 permits store-load reordering across different locations within a thread, which is enough to produce subtle bugs (Dekker's algorithm for mutual exclusion, for example, requires sequential consistency and breaks on TSO without an explicit `mfence`). The lesson is: even on x86, you need to think about the memory model when you write lock-free code. The model is more forgiving, not absent.


## 3.3 Weak ordering: ARM and RISC-V


The ARM memory model is much weaker than x86's. It permits, by default:


1. **Reads reordered with reads.** Two reads from different locations can appear in either order to other observers.
2. **Writes reordered with writes.** Two writes to different locations can appear in either order.
3. **Reads reordered with writes** (both directions).
4. **Independent reads of independent writes** may be observed in different orders by different observers (this is sometimes called "non-multicopy-atomicity").


In effect, almost any reordering is permitted on ARM unless the programmer explicitly inserts a barrier. The hardware exploits this for performance: out-of-order execution, store buffer draining, and cache prefetching all become more aggressive when the contract permits it, but the cost is paid by the programmer, who must reason in terms of the full weak model.


RISC-V's standard model is called **WMO (Weak Memory Order)**. It is roughly comparable to ARM in strength. RISC-V also offers a stronger model option, **RVTSO**, which mimics x86 TSO for systems that want easier porting from x86, but the standard server-class assumption is WMO.


The practical consequence: code that "works" on x86 may fail on ARM because x86 was secretly enforcing an ordering the code did not request. The fix is to explicitly request the ordering, using either inline assembly memory barriers (`dmb` on ARM, `fence` on RISC-V) or, far more commonly, the high-level atomic operations of C++11, Java, or Rust (Chapter 4), which the compiler translates into the appropriate barriers per target architecture.


This is the root cause of Segun's Singapore data center bug. The Pulsar feed handler had a producer-consumer pattern: a thread reading from the wire wrote market data to a ring buffer slot, then set a "ready" flag for the consumer to check. On x86 (Brisbane), the writes to the slot and the flag are observed in program order by the consumer thread: the slot is fully written before the flag is set. On ARM (Singapore), the writes can be reordered, so the consumer can observe the flag-set before the slot's data is written. Segun's consumer reads a "ready" slot whose data has not been written yet: a stale read from the previous use of that slot, which is exactly the "stale prices, wrong quantities, sometimes a duplicate field" symptom.


The fix is one line in Rust:


```
// Producer
slot.write(market_data);
ready_flag.store(true, Ordering::Release);  // was: ...store(true, Ordering::Relaxed)

// Consumer
while !ready_flag.load(Ordering::Acquire) { spin(); }
let data = slot.read();
```


The `Ordering::Release` on the store and `Ordering::Acquire` on the load establish the contract: every write before the release-store, in program order, is visible to every read after the acquire-load that observes the released value. The compiler emits the right ARM `dmb` barriers (and emits nothing extra on x86 because TSO already provides this guarantee for the release-acquire pair). Chapter 4 develops this in detail.


The bug is also exactly **Thread C Lie #2: missing memory barriers**. A junior engineer (or LLM) writing this code on x86 hardware will "test" it and conclude it works, never realizing the test passed only because x86 was silently providing the barrier. The bug surfaces on the first deployment to ARM. Segun's lesson, and the book's recurring lesson: *test on multiple memory models, or use static tools that simulate weak models, or you will ship the bug.*


## 3.4 MESI cache coherence vs memory ordering


Two concepts are routinely confused, even by experienced engineers: cache coherence and memory ordering. They are different things. The confusion costs hours of debugging.


### Definition: Cache coherence


Cache coherence is the property that, for any single memory location, all caches in the system eventually converge on a single value. There is no "permanent" disagreement about the value of `x`; if one core writes `x = 5`, every other core will, eventually, see `x = 5` (and not `x = 3` indefinitely).


The MESI protocol (Modified, Exclusive, Shared, Invalid) is the most common implementation. Each cache line in each cache is tagged with one of four states. When a core writes to a cache line, it transitions to Modified, and any other cache's copy of the same line is invalidated. When a core reads a cache line, it may bring the line into Shared state (multiple readers allowed). The MESI state transitions ensure all caches converge.


In plain language: cache coherence guarantees that the value of `x` is the same everywhere, *eventually*. It does not specify when "eventually" is, and it does not say anything about the ordering of multiple operations.


### Definition: Memory ordering


Memory ordering is the property that constrains the relative order in which different memory operations become visible. It is about *sequencing across multiple variables*, not about agreement on the value of one variable.


In plain language: memory ordering guarantees that if you write `x = 1; y = 2;`, observers cannot see `y = 2` before they see `x = 1`. Or, more weakly under TSO, that observers see `y = 2` and `x = 1` in some legal relationship.


The two are independent. Cache coherence without memory ordering: you eventually agree on `x` and `y`, but the order in which observers see `x = 1` vs `y = 2` is unconstrained. Memory ordering without cache coherence: you have a strict ordering, but observers may permanently disagree on values (which is what early SMP systems before MESI had, and which is impossibly hard to reason about; no modern system ships without coherence).


All modern multi-core processors provide cache coherence. They provide different *memory ordering* contracts. So when you write a memory barrier, you are not asking for cache coherence (you have it). You are asking for memory ordering: specifically, asking the CPU to wait for its store buffer to drain (or to wait for invalidation acknowledgments) before proceeding.


The confusion arises because both are about "memory consistency" in some informal sense. The textbook fix is to use the precise terms: "coherence" for the single-location agreement property and "ordering" (or "consistency") for the multi-location sequencing property. Hans Boehm's papers on the C++ memory model use the precise terms; Aleksey Shipilëv's JVM concurrency talks use the precise terms. Adopt them in your own thinking and you will avoid hours of debugging.


## 3.5 Reading concurrent code under a memory model


The skill this chapter aims to build is reading a small concurrent program and predicting which observable behaviors are legal under TSO and which are legal under ARM-style weak ordering. Let us practice.


### Example 1: Store buffering


```
// Initially x = 0, y = 0.

// Thread 1               // Thread 2
x = 1;                    y = 1;
r1 = y;                   r2 = x;
```


Question: after both threads complete, what values of `(r1, r2)` are legal?


Sequential consistency says: `(0, 1)`, `(1, 0)`, or `(1, 1)` are legal. `(0, 0)` is illegal because some thread must complete its store before the other's load.


TSO says: `(0, 0)` is *also* legal because the store buffer can delay each thread's store until after its own load. This is the canonical TSO surprise.


ARM weak says: `(0, 0)` is also legal, plus the same orderings TSO permits. ARM admits this with even higher probability because no store buffer needs to "delay": the hardware simply does not constrain the order.


The fix: insert `std::atomic_thread_fence(memory_order_seq_cst)` between each thread's store and load. On x86 this emits `mfence`; on ARM this emits `dmb sy`. The fence forces the store to drain (or be visible) before the load executes, and `(0, 0)` becomes impossible.


### Example 2: Independent reads of independent writes


```
// Initially x = 0, y = 0.

// Thread 1: x = 1;
// Thread 2: y = 1;
// Thread 3: r1 = x; r2 = y;
// Thread 4: r3 = y; r4 = x;
```


Question: can thread 3 see `r1=1, r2=0` (sees x first) while thread 4 sees `r3=1, r4=0` (sees y first)?


Sequential consistency says no. There is a single global order; if thread 3 saw x first, that means x's store precedes y's store; thread 4 should also see x first.


TSO says no. x86's "writes are not reordered with writes" plus "writes by one thread are observed by other threads in program order" suffices to prevent this.


ARM weak says yes. Different observers can see independent writes in different orders. This is the **non-multicopy-atomicity** property of ARM, and it is one of the reasons ARM is harder to reason about than x86.


The fix: write the variables with `Ordering::Release` and read with `Ordering::Acquire`, plus include a `seq_cst` fence at the read site if you need a global order. On ARM this emits the necessary barriers to enforce a global order on the seq_cst operations.


### Example 3: The flag-and-data pattern (Segun's bug)


```
// Initially flag = 0, data = 0.

// Thread 1                       // Thread 2
data = 42;                        while (flag == 0) {}
flag = 1;                         r = data;
```


Question: can `r` end up as 0 on observation?


Sequential consistency says no. Thread 1 writes data before flag; thread 2 only reads data after seeing flag set; so thread 2 must see `data = 42`.


TSO says no. Same reasoning; x86 "writes not reordered with writes" ensures thread 2's load of `data` (after seeing `flag = 1`) sees `42`.


ARM weak says yes. Writes can be reordered: thread 1 might emit `flag = 1` before `data = 42` from thread 2's perspective. Or reads can be reordered: thread 2 might read `data` before checking `flag`. Either reordering produces `r = 0`.


This is Segun's bug exactly. The fix uses acquire-release:


```
// Producer
data.store(42, Ordering::Relaxed);     // ordinary write to data
flag.store(1, Ordering::Release);      // release ordering

// Consumer
while flag.load(Ordering::Acquire) == 0 {}   // acquire ordering
let r = data.load(Ordering::Relaxed);        // ordinary read of data
```


The release-store on flag ensures all prior writes (including `data = 42`) are visible to any thread that does an acquire-load and observes the released value. Chapter 4 develops the formal semantics of acquire/release.


### Common Misconception


*"Memory barriers are slow, so I should avoid them."*


On x86, most barriers are free or nearly free for ordinary code patterns. Acquire-load and release-store emit no extra instructions on x86 (TSO provides them). Sequentially consistent loads and stores require `mfence`, which is moderately expensive (~10–30 cycles) but trivial compared to the cost of incorrect code.


On ARM, barriers are more expensive (`dmb` instructions cost ~10–100 cycles depending on the type and the contention state), but again negligible compared to the cost of a wrong answer.


The right discipline: use the *weakest* ordering that is sufficient for correctness (Chapter 4 makes this concrete), and let the compiler emit no barriers when TSO suffices. Do not avoid barriers; choose them precisely.


## 3.6 What this means for the rest of the book


Everything that follows assumes you have internalized a few things:


1. **Memory does not work the way you think.** A naive shared-memory mental model — "writes happen in order, every thread sees every write immediately, the value of x is whatever was last assigned" — is wrong on every modern multi-core CPU. The reality is that writes are buffered, caches are layered, and orderings are constrained only by the memory model contract.
2. **The contract differs by architecture.** x86 is forgiving (TSO); ARM and RISC-V are not. Code that works on x86 may fail on ARM. The fix is not architecture-specific code; the fix is to use language-level atomics and explicit memory orderings that the compiler translates appropriately per target.
3. **Cache coherence is not memory ordering.** Both are properties of the memory system, but coherence guarantees agreement on single-location values, while ordering constrains relative sequencing of operations across locations. Confusing them produces wrong fixes.
4. **Testing on x86 is not a substitute for reasoning under weak ordering.** ARM deployment is now ubiquitous (AWS Graviton, Apple Silicon, Ampere). Code that ships on x86-only is becoming rare; code that "works" on x86 and fails on ARM is the embarrassing 2026-era production incident.


Chapter 4 builds on this foundation by introducing the C++/Rust/Java atomic operations and memory orderings as the working programmer's interface to the memory model. Chapters 6–9 build the synchronization primitives (mutex, condvar, rwlock, lock-free) on top of atomics, and every one of those primitives relies on memory-ordering guarantees we have only sketched here.


If you find yourself confused later — "why does this mutex need a release-store?" or "why does this lock-free algorithm have an extra fence?" — the answer is almost always somewhere in this chapter.


## Chapter Summary


Modern CPUs do not execute memory operations in the order programs write them. Out-of-order execution, store buffers, multi-level caches, and compiler optimizations all reorder operations as long as the result looks correct to a single-threaded observer. The *memory model* is the formal contract specifying what reorderings are permitted from the perspective of other threads.


x86 has a relatively strong memory model called Total Store Order (TSO). Most reorderings are forbidden; the main exception is store-load reordering across different variables, which permits the store-buffering surprise. ARM and RISC-V have weak memory models that permit almost any reordering by default. Code that "works" on x86 may fail on ARM because x86 silently enforces orderings the code did not request.


Cache coherence (single-location value agreement, via protocols like MESI) is different from memory ordering (multi-location sequencing). Both are properties of the memory system. Both modern multi-core CPUs provide coherence; they differ in ordering contracts.


The flag-and-data pattern is the canonical bug: a producer writes data and sets a flag; a consumer waits for the flag and reads data. On x86 this works without explicit barriers; on ARM it fails because the writes or reads can be reordered. The fix is release-store on the flag and acquire-load on the consumer side. Segun's Singapore corruption was exactly this bug.


Memory barriers are mostly free on x86 (TSO provides acquire-release semantics implicitly) and moderately costly on ARM. The right discipline is to use the weakest ordering sufficient for correctness, expressed through language-level atomic operations (which Chapter 4 develops). Avoiding barriers is not a goal; choosing them precisely is the goal.


This chapter is the foundation for the synchronization primitives in Chapters 6–9. Every mutex, every condition variable, every lock-free algorithm relies on memory-ordering guarantees that the hardware provides only because the code asked for them. Failure to ask is the most common silent bug in low-level concurrent code, and the most common bug in LLM-generated lock-free code (Thread C Lie #2).


## 3.7 Exercises


### Self-Test


**ST1.** Code that works on x86 may fail on ARM because:


- (a) ARM cores are slower
- (b) x86 has a stronger memory model that silently enforces orderings ARM does not
- (c) ARM has fewer registers
- (d) Cache lines are larger on ARM


Answer
**b**. (b). x86 TSO forbids most reorderings; ARM's weak memory model allows them unless the programmer explicitly requests barriers via atomics.


**ST2.** Cache coherence (MESI) is the same property as memory ordering.


- * True
- * False


Answer
**F**. False. Coherence = single-location agreement (eventual). Ordering = relative sequencing across multiple locations. Both are guaranteed by modern hardware; the orderings differ by architecture.


### Concept Check


**Q1.** Distinguish cache coherence from memory ordering in your own words. Give one example of each.


Hint
Coherence is about a single location; ordering is about the relationship between operations on different locations.


**Short answer:** Cache coherence is the property that all caches agree, eventually, on the value of any single memory location.


**Detailed answer:** Cache coherence is the property that all caches agree, eventually, on the value of any single memory location. If core 1 writes `x = 5`, then sufficient time later, every other core's cache will hold `x = 5` (not a stale value). MESI is the canonical implementation: cache lines transition between Modified, Exclusive, Shared, and Invalid states, with invalidation messages ensuring eventual agreement.


Memory ordering is the property that constrains the relative sequence in which operations on different locations become visible to other threads. If a thread writes `x = 1; y = 2;` in program order, memory ordering says whether other threads can observe `y = 2` before `x = 1`. Under sequential consistency: no. Under TSO: no (for writes). Under ARM weak: yes.


Example of cache coherence in action: Segun's order-book reader on core 4 sees core 2's write to a price field within a few nanoseconds, because MESI invalidates core 4's stale cache line. Example of memory ordering in action: Segun's consumer sees the "ready" flag before the slot data on ARM, because ARM permits store-store reordering, and the producer's writes to slot and flag become visible in non-program order. The first is coherence (the value of `flag` is correctly `1`); the second is ordering (the relationship between `flag` and `data` is broken).


**Q2.** Why is x86 said to have a "strong" memory model, and what is the one canonical exception that prevents x86 from being sequentially consistent?


Hint
TSO. Store buffer. Store-load reordering across different variables.


**Short answer:** x86 is called "strong" because most of the reorderings that other architectures permit are forbidden on x86.


**Detailed answer:** x86 is called "strong" because most of the reorderings that other architectures permit are forbidden on x86. Specifically, x86 (under TSO) guarantees: reads are not reordered with reads, writes are not reordered with writes, and reads are not reordered with older writes to the same location. From a programmer's perspective, this is close enough to sequential consistency that simple shared-memory patterns work without explicit barriers.


The one canonical exception is **store-load reordering across different variables**. A write to `x` and a subsequent read of `y` (in the same thread) can appear to other threads in either order. The cause is the store buffer: the write to `x` sits in the store buffer waiting to drain to cache, while the read of `y` proceeds and may complete first (from another observer's perspective). This is the reason `(r1=0, r2=0)` is a legal outcome of the store-buffering example, and the reason Dekker's algorithm requires an explicit `mfence` even on x86.


If you need full sequential consistency on x86, you insert `mfence` (or use a `lock`-prefixed instruction, which has an implicit fence) between the store and the subsequent load. Most concurrent code does not need full sequential consistency; release-store / acquire-load suffices for the producer-consumer pattern and is free on x86.


**Q3.** A program is observed to behave correctly on x86 and incorrectly on ARM. List three possible memory-model-related causes and the corresponding fixes.


Hint
Think about which orderings x86 enforces implicitly and ARM does not.


**Short answer:** Missing release-acquire on a flag-and-data pattern; missing release-acquire on SPSC ring-buffer indices; naive double-checked locking on a non-atomic singleton pointer. Fix each by using `std::atomic` with explicit `Ordering::Release` / `Ordering::Acquire`.


**Detailed answer:**


1. **Missing release-acquire on the flag-and-data pattern.** x86's "writes not reordered with writes" makes the producer's writes visible in program order; ARM does not. Fix: use `Ordering::Release` on the flag store and `Ordering::Acquire` on the flag load.


2. **Missing acquire-release on a single-producer single-consumer ring buffer.** x86's "reads not reordered with reads" makes the consumer's reads of the slot data visible after its read of the index; ARM does not. Fix: use atomic operations with explicit release-store on the producer's index update and acquire-load on the consumer's index check, and use the same release/acquire pattern around any data the slot points to.


3. **Naive double-checked locking with non-atomic singleton pointer.** x86's relative strength makes the pattern *appear* to work; ARM permits a reader to see the pointer set before the constructed object's writes are visible. Fix: use `std::atomic&#x3C;T*>` with `Ordering::Release` for the publish and `Ordering::Acquire` for the read, or (better, in Rust) use `std::sync::OnceLock` or in C++ use `std::call_once`, both of which encapsulate the correct synchronization.


Each of these is a real bug pattern that has shipped in production. The common theme: x86 was silently enforcing an ordering the programmer did not request; ARM exposes the missing ordering. The fix is always to express the required ordering in the language's atomic operations, which the compiler then translates appropriately per target.


**Q4.** Segun's Pulsar feed handler is going to deploy to a third data center using IBM POWER10 servers. POWER has its own memory model (similar in strength to ARM, with some differences). Should Segun expect new bugs to surface there?


Hint
If he has properly used C++ atomic operations or Rust `std::sync::atomic` with explicit memory orderings, the compiler should emit the right barriers per target.


**Short answer:** If Segun has done his ARM port correctly — replacing every shared-memory access with `std::atomic` operations using explicit memory orderings — then no new bugs should surface on POWER.


**Detailed answer:** If Segun has done his ARM port correctly — replacing every shared-memory access with `std::atomic` operations using explicit memory orderings — then no new bugs should surface on POWER. The C++11 (or Rust) atomic-operation language is *architecture-portable*: when you write `flag.store(true, Ordering::Release)`, the compiler emits whatever barriers the target architecture requires (nothing on x86 TSO, `dmb` on ARM, `lwsync` on POWER) to satisfy the release semantics. If the program is correct on ARM under the C++ memory model, it is correct on POWER too.


The exception is code that uses inline assembly memory barriers (writing `dmb sy` or `mfence` directly), that code is architecture-specific and will not port. Such code is rare in well-disciplined modern C++ or Rust; almost all legitimate uses are covered by the standard library's atomic operations.


A second exception is code that contains *latent* memory-model bugs that x86 hides and that happen to be hidden on ARM as well (perhaps because the test scenarios do not produce the worst-case reorderings). POWER's weak model might surface these latent bugs because POWER's reorderings, while weaker than x86, differ in detail from ARM's. The honest answer: bugs that escaped the ARM port may surface on POWER, but they would also be ARM bugs: POWER is not adding new bug classes, only sometimes exposing different ones.


The empirical track record from companies that have ported large C++ codebases from x86 to ARM (Apple, Amazon, Google) suggests that the *first* port (x86 → ARM) finds 80–95% of memory-model bugs; subsequent ports to POWER, RISC-V, etc., find a few more in the long tail. So Segun should expect a handful of additional bugs on POWER, but not a Singapore-scale wave.


### Application Problems


**Q1.** Segun's team is implementing a single-producer single-consumer (SPSC) ring buffer in Rust for the Pulsar order book. The producer writes a market data update to slot `i`, then advances the write index. The consumer reads the write index and, if there is new data, processes the slot. *We'll see the SPSC ring buffer in detail in Chapter 8: this is a preview.*


Without using atomics, the code looks like:


```
struct Ring&#x3C;T, const N: usize> {
    buf: [UnsafeCell&#x3C;T>; N],
    write_index: usize,
    read_index: usize,
}
```


Identify three memory-model bugs in this naive version, and write the corrected version using `std::sync::atomic`.


Hint
The indices need to be atomic. The producer's write to the slot must be visible to the consumer before the consumer observes the updated index. The consumer's read of the slot must complete before the consumer updates the read index (otherwise the producer might overwrite the slot before the consumer is done with it).


**Answer:**


Three bugs:


1. **`write_index` and `read_index` are not atomic.** Concurrent access to a non-atomic `usize` from different threads is a data race in C++ and Rust's memory model, which is undefined behavior. Even on x86, where the underlying `mov` is atomic for aligned 8-byte values, the compiler is permitted to reorder accesses to a non-atomic field and may even cache the value in a register, never observing the writer's update.


2. **The producer's write to the slot is not ordered with respect to the `write_index` update.** Without a release-store on `write_index`, the consumer can observe the new `write_index` while still reading stale slot contents (ARM and POWER permit this reordering). This is exactly Segun's Singapore bug, reproduced in the ring buffer.


3. **The consumer's read of the slot is not ordered with respect to the `read_index` update.** Without a release-store on `read_index`, the producer can observe the new `read_index` (concluding the slot is free) and overwrite the slot while the consumer is still reading it. This causes data corruption in the consumer.


Corrected version:


```
use std::cell::UnsafeCell;
use std::sync::atomic::{AtomicUsize, Ordering};

pub struct Ring&#x3C;T, const N: usize> {
    buf: [UnsafeCell&#x3C;T>; N],
    write_index: AtomicUsize,
    read_index: AtomicUsize,
}

unsafe impl&#x3C;T: Send, const N: usize> Sync for Ring&#x3C;T, N> {}

impl&#x3C;T: Copy, const N: usize> Ring&#x3C;T, N> {
    pub fn try_push(&#x26;self, value: T) -> Result&#x3C;(), T> {
        let w = self.write_index.load(Ordering::Relaxed);
        let r = self.read_index.load(Ordering::Acquire);
        if w.wrapping_sub(r) >= N {
            return Err(value);  // full
        }
        unsafe { *self.buf[w % N].get() = value; }
        self.write_index.store(w.wrapping_add(1), Ordering::Release);
        Ok(())
    }

    pub fn try_pop(&#x26;self) -> Option&#x3C;T> {
        let r = self.read_index.load(Ordering::Relaxed);
        let w = self.write_index.load(Ordering::Acquire);
        if r == w {
            return None;  // empty
        }
        let value = unsafe { *self.buf[r % N].get() };
        self.read_index.store(r.wrapping_add(1), Ordering::Release);
        Some(value)
    }
}
```


The key orderings:


- The producer does `Relaxed` load of `write_index` (only one writer, so no race), `Acquire` load of `read_index` (must see the consumer's progress to avoid overrunning), `Release` store of `write_index` (the consumer must see all slot writes before the index update).
- The consumer does `Relaxed` load of `read_index` (only one reader), `Acquire` load of `write_index` (must see the producer's progress to find new data), `Release` store of `read_index` (the producer must see that the consumer has finished reading the slot before considering it free).


On x86 TSO, these compile to ordinary load/store instructions: the acquire/release semantics are free. On ARM and POWER, the compiler emits `dmb` or `lwsync` barriers as needed. This is the same `Ring` we will build with explicit ABA-safety in Chapter 8.


The Rust borrow checker (Chapter 20) cannot statically prove the SPSC invariant (one producer, one consumer); it has to be a runtime contract enforced by `unsafe`. This is one of the small handful of legitimate uses of `unsafe` in high-performance Rust code.


**Q2.** A C engineer at a different desk argues: "I don't need atomic operations. I'll use `volatile` instead. That forces the compiler to read and write memory every time." Critique this argument with reference to the memory model. What does `volatile` actually do, and what doesn't it do?


Hint
`volatile` was designed for memory-mapped I/O, not for inter-thread synchronization.


**Answer:** The argument is wrong, and the wrongness has historically caused major bugs (notoriously, the early Linux kernel's RCU implementation had `volatile`-related issues before transitioning to explicit barriers).


What `volatile` does in C and C++:


1. **Forces the compiler to issue a memory load or store for every `volatile` access** (not optimize it into a register). This is useful for memory-mapped I/O registers, where every read or write may have side effects on the hardware.
2. **Prevents the compiler from reordering `volatile` accesses with other `volatile` accesses.** Two `volatile` reads will be issued in program order.


What `volatile` does *not* do:


1. **Does not prevent the CPU from reordering memory operations at runtime.** `volatile` is a compiler directive; the CPU's out-of-order execution and store buffer operate independently of `volatile`. ARM will happily reorder `volatile` accesses on the hardware level.
2. **Does not prevent reordering of `volatile` accesses with non-`volatile` accesses.** The compiler may move a non-`volatile` access across a `volatile` access freely.
3. **Does not guarantee atomicity of multi-byte accesses.** A `volatile uint64_t` on a 32-bit platform is not atomic; the read or write may be split into two halves and interleaved.
4. **Does not establish any memory ordering for the purposes of inter-thread communication.** Two threads using `volatile` variables without barriers can still observe the kind of reorderings discussed in this chapter.


The C engineer's mental model — "`volatile` forces real memory access, so it must be safe for inter-thread sync": was true on simple uniprocessor systems of the 1980s where the only concern was the compiler, not the CPU. On modern multi-core hardware with weak memory models, `volatile` is a debugger's tool and a memory-mapped-I/O tool, not a synchronization primitive.


The correct answer: use C11 `_Atomic` types or C++11 `std::atomic`, which provide both compiler ordering *and* hardware memory barriers as needed for the requested memory ordering. Use `volatile` only when interfacing with hardware (memory-mapped registers), or in the rare case of signal handlers that share data with the main thread (where `volatile sig_atomic_t` is the standard idiom).


Hans Boehm's "Threads Cannot Be Implemented As a Library" (2005) is the canonical reference; it walks through several `volatile`-based "synchronization" idioms and shows each one breaks under modern memory models. Required reading for anyone who still thinks `volatile` is for threads.


**Q3.** Petra at Veridian Edge is debugging a Rust Tokio handler that runs correctly under low load but corrupts shared state under high load. The corruption pattern is: a shared `AtomicUsize` counter that should monotonically increase sometimes appears to decrease. *This is a preview of the Send/Sync discussion in Chapter 20.*


She is using `counter.fetch_add(1, Ordering::Relaxed)` to increment. Is the `Ordering::Relaxed` choice the cause of the corruption?


Hint
What does `Relaxed` guarantee? Does `fetch_add` itself have any atomicity issues, or is the bug elsewhere?


**Answer:** The `Ordering::Relaxed` choice is *not* the cause of the apparent corruption — `fetch_add` is atomic regardless of ordering, and the counter's value cannot decrease as a result of `fetch_add`. The bug is almost certainly elsewhere. Petra should look at:


1. **A separate code path that reads the counter, modifies it externally, and writes it back.** If anywhere in the code there is a sequence like `let v = counter.load(...); ... counter.store(v - 1, ...)`, that is a check-then-act pattern that loses concurrent `fetch_add` updates. The atomic `fetch_add` is fine; the non-atomic read-modify-write pattern elsewhere is the bug.


2. **A reset operation.** If there is a `counter.store(0, ...)` that runs on a schedule (e.g. midnight UTC counter reset), and Petra is observing the counter value across the reset, the apparent "decrease" is a reset, not a corruption.


3. **Multiple counters being conflated.** A debugging dashboard that aggregates from multiple sources (worker counters, total counter) may have logic that combines them incorrectly. The atomic counter is monotonic; the aggregation may not be.


4. **An overflow.** `AtomicUsize` wraps on overflow under `wrapping_add`; if the counter wraps `usize::MAX → 0`, that looks like a decrease. (Unlikely for a request counter in practice, but worth noting.)


Why `Relaxed` is sufficient for a counter:


`fetch_add` is an atomic read-modify-write operation. Atomicity is the property that the operation completes as a single, indivisible step from the perspective of other threads: no other thread can observe a partial result, and no two `fetch_add` calls can both read the same initial value. This is true under all memory orderings, including `Relaxed`. The `Ordering` parameter controls only the *visibility ordering* of this operation relative to other memory operations on other locations; it does not affect the atomicity of `fetch_add` itself.


For a counter that is purely incremented and occasionally read for monitoring purposes, `Relaxed` is the right choice: it is the cheapest atomic operation on every architecture, and the counter's correctness does not depend on its ordering with other variables.


When would `Relaxed` be wrong for a counter? If the counter's value is used to gate access to other memory (e.g. "if `counter > 1000`, read the snapshot table"), then the counter's read needs `Acquire` to ensure the snapshot table is visible. But Petra's case appears to be straightforward counting.


The lesson: the `Ordering` parameter is sometimes a red herring. The bug is much more often in the *structure* of the code (a non-atomic read-modify-write elsewhere, a reset path, a misunderstanding of what the counter means) than in the memory ordering. Tools like the Rust `loom` crate (Chapter 24) can systematically explore the interleavings and reveal the actual race.


### Think Deeper


**Q1.** ARM and POWER chose weak memory models for performance reasons; x86 chose a strong memory model for compatibility reasons. Both are still in the market and both are growing. What does this tell us about the durability of "strong vs weak" as a design space, and what should we expect from RISC-V in 2030?


**Discussion:** A few angles worth considering.


The first angle is performance. Weak memory models permit more aggressive out-of-order execution, larger store buffers, and looser cache coherence requirements, all of which translate into transistor savings and clock-speed advantages. ARM's mobile-CPU origins forced extreme attention to power and area, and the weak model was part of that picture. Strong models, in contrast, force the hardware to ensure orderings even when the program does not need them, paying a small constant cost on every memory operation.


The second angle is software ecosystem. x86's strong model is what enabled twenty years of "concurrent code that happens to work": programmers wrote shared-memory code without thinking about ordering, and it tended to behave. This is partly cause and partly effect of x86's server dominance: the strong model made x86 forgiving; the forgiving x86 made programmers write code that depended on the strong model; the dependent code made it hard to move off x86. When ARM started taking server share (AWS Graviton, Apple Silicon, and Ampere), every ported codebase discovered memory-model bugs that x86 had been hiding.


The third angle is language evolution. C++11 and C11 standardized portable atomic operations and memory orderings exactly to break the x86 / ARM porting wall. Code written against `std::atomic` with explicit orderings is architecture-portable; code written against `volatile` and "the obvious" semantics is not. The 2010s were the decade in which the language community caught up with the hardware reality. Languages designed after this awareness (Rust most prominently) bake atomic operations into the standard library and have memory-model documentation that is rigorous from the start.


What does this tell us about durability? The "strong vs weak" axis is genuinely a trade-off space, not a temporary disagreement to be resolved. Stronger models are easier on programmers and harder on hardware designers; weaker models are the reverse. As long as both are produced and consumed, the axis will persist. The pragmatic resolution is to compile portable atomic operations against whichever target architecture needs the strongest memory operations, and let the hardware optimize the rest. This is the C++11 / Rust / Java model and it has been working.


What about RISC-V in 2030? RISC-V's standard model (WMO) is weak. It also offers RVTSO as an optional extension for systems that want easier porting. As of 2026, most server-class RISC-V chips ship WMO and most embedded chips do not specify (the rules are looser). If the server market grows for RISC-V (and there are signs it might) there will be pressure to either standardize on RVTSO (sacrificing some performance for portability) or to invest in language-level abstractions that make WMO programming routine. The latter is happening anyway, so my guess is RISC-V stays at WMO and the porting work happens at the language level. But this depends on how the RISC-V server market evolves and whether Intel and ARM continue to dominate.


A wild card: if more memory operations move to hardware-managed concurrent data structures (transactional memory of various kinds, or coherent shared memory across heterogeneous accelerators), the strong-vs-weak distinction may matter less, because the synchronization will happen at a higher abstraction layer. Hardware transactional memory has been promised for fifteen years and not delivered at scale, so I would not bet on this. But it is the kind of thing that could reshape the field in 2030.


---

© Socratopia — socratopia.app← PreviousThe Four Mental Models and the Two Deeper DistinctionsNext →Atomics, Fences, and the C++ Memory Model•*Strong versus weak is a genuine trade-off, not a temporary disagreement, and whether RISC-V drifts from WMO toward RVTSO by 2030 depends entirely on how its server market plays out. Care to bet?

Download FreeSocratopia · No reading required · No language barrier