# Chapter 4: Atomics, Fences, and the C++ Memory Model


Segun's ARM fix in Chapter 3 boiled down to a one-word change: replace `Ordering::Relaxed` with `Ordering::Release` on the store, `Ordering::Acquire` on the load. The wording is precise. Pick the wrong word and the code still compiles, still runs, still passes the x86 tests, and still corrupts production on ARM. This chapter is about getting the words right.


The C++11 memory model, ratified after a decade of work led by Hans Boehm, Sarita Adve, Lawrence Crowl, and others, is the canonical formalization of what atomic operations and memory orderings mean. Rust adopted essentially the same model. Java's model (formalized in JSR-133, finalized 2004) is similar in spirit but expressed differently. C11 atomics borrowed directly from C++11. So learning one set of words gets you most of the way in four languages.


The voice of this chapter is Aleksey Shipilëv and Hans Boehm: teach the bug first, then the model that prevents it.


## 4.1 The atomic operation contract


An atomic operation has two properties:


**Atomicity.** The operation completes as a single indivisible step from the perspective of any other thread. No partial result is observable. A 64-bit atomic store on a 32-bit platform is genuinely atomic: the runtime ensures it. A 64-bit non-atomic store on a 32-bit platform can be split into two 32-bit stores, and another thread can observe a "torn" value with the upper half from before and the lower half from after.


**Memory ordering.** The operation establishes a contract about its sequencing relative to other memory operations on other variables. This is the part the `Ordering` parameter controls.


The C++ standard defines six memory orderings: `relaxed`, `consume`, `acquire`, `release`, `acq_rel`, `seq_cst`. (Consume is essentially deprecated in practice — no compiler implements it as a distinct primitive; it is treated as acquire. We ignore it.) Rust offers the same set minus consume.


For each orderable operation (load, store, read-modify-write, fence), only certain orderings are legal. Loads can be `relaxed`, `acquire`, or `seq_cst`. Stores can be `relaxed`, `release`, or `seq_cst`. Read-modify-write operations (like `fetch_add`) can be `relaxed`, `acquire`, `release`, `acq_rel`, or `seq_cst`. Fences can be `acquire`, `release`, `acq_rel`, or `seq_cst`.


The compiler enforces these legality rules. The bigger question is *which* legal ordering to pick.


## 4.2 Relaxed: atomic but unordered


`relaxed` provides atomicity but no ordering constraints. The operation does not synchronize with anything; it merely ensures that the operation itself is indivisible.


```
counter.fetch_add(1, Ordering::Relaxed);
```


This is the right choice for a pure counter (Petra's case in Chapter 3's exercises). The counter must not be torn (atomicity), but you do not need its increments to establish ordering with respect to other variables.


On the architectures the cost story differs in an important way that's worth being precise about. On x86, every atomic RMW (regardless of ordering) compiles to a `LOCK`-prefixed instruction (e.g. `LOCK XADD`); the `LOCK` prefix itself imposes total ordering on the locked location, so on x86 `Relaxed`, `AcqRel`, and `SeqCst` `fetch_add` cost roughly the same — there is no truly cheap "relaxed" RMW. On ARM, `Relaxed` can use a plain `LDXR/STXR` (or `LDADD` on ARMv8.1+) with no barrier, while `AcqRel` uses `LDAXR/STLXR` and `SeqCst` adds a `dmb sy`; here the ordering choice matters. So "Relaxed is cheap" is true on weak architectures and roughly false on x86 — pick Relaxed when correctness allows it, not because it will be faster on Intel/AMD.


When is `relaxed` wrong? When you need the atomic operation to *synchronize* — to establish that other memory writes are visible to a reader who observes the atomic value. A `relaxed` store on a flag does not guarantee that previous writes (to a slot, to a struct, to anything) are visible to a reader who sees the flag set. The reader can see the flag and stale data. This is Segun's bug.


The rule of thumb: use `relaxed` only when the atomic value is *independent* of any other shared state. Counters and statistics are the canonical example. Anything that signals "data is ready" requires release-acquire.


### Common Misconception


*"Relaxed means 'no contention,' so it's fast and I should use it everywhere."*


`Relaxed` does not mean uncontended; it means unordered. A relaxed `fetch_add` on a contended cache line is just as slow as an `acq_rel` `fetch_add` on the same line: the cache line bouncing dominates the cost, not the memory barrier. The performance difference between `relaxed` and `seq_cst` is real on weak architectures (ARM `dmb` instructions cost cycles) but small compared to contention effects. Pick the ordering that is correct, not the ordering that is cheapest.


## 4.3 Release-Acquire: the producer-consumer pair


`release` (on stores) and `acquire` (on loads) form the most useful synchronization pair. The rule:


**If a `release`-store on atomic variable `X` happens-before an `acquire`-load on the same atomic variable `X`, then every write that happened-before the `release`-store (in the writer's program order) is visible to every read that happens-after the `acquire`-load (in the reader's program order).**


In simpler words: the release-store says "everything I wrote before this is now safe to publish." The acquire-load says "if I observed the published value, I can now read everything that was published with it."


This is the contract that makes Segun's flag-and-data pattern work:


```
// Producer
slot.write(market_data);                       // ordinary write
ready_flag.store(true, Ordering::Release);     // publishes

// Consumer
while !ready_flag.load(Ordering::Acquire) {}   // observes
let data = slot.read();                        // ordinary read, now safe
```


On x86, the release-store compiles to an ordinary `MOV` instruction (TSO already provides the release semantics). On ARM, the compiler emits the necessary `dmb ish` barrier or, more efficiently with ARMv8, a `stlr` (Store-Release) instruction that has the release semantics baked in. Acquire on ARM uses `ldar` (Load-Acquire).


Release-acquire is the right ordering for almost all producer-consumer patterns: ring buffers, flag-and-data, lock release-acquire, channel send-receive, mutex unlock-lock. It is more expensive than relaxed on weak architectures but cheaper than seq_cst, and it is sufficient for nearly all real-world synchronization.


### Definition: Happens-before


The happens-before relation is the formal foundation of the C++ memory model. It is a partial order over memory operations:


1. Within a single thread, every operation happens-before its successor in program order.
2. A release-store on atomic `X` happens-before an acquire-load on `X` that observes the released value (this is called "synchronizes-with").
3. Happens-before is transitive: if A happens-before B and B happens-before C, then A happens-before C.


A data race exists if two operations access the same memory location, at least one is a write, and neither happens-before the other. Data races on non-atomic variables are undefined behavior in C++ and Rust (well-defined but unspecified in Java).


The happens-before lens is the right way to reason about atomic operations. Every atomic primitive (mutex, condvar, channel) you will see in later chapters works by establishing happens-before edges between operations on different threads.


## 4.4 Seq_cst: sequential consistency


`seq_cst` (sequentially consistent) is the strongest ordering. In addition to providing release semantics on stores and acquire semantics on loads, it guarantees a *single total order* across all seq_cst operations in the program. All threads agree on the same order for seq_cst operations.


```
flag.store(true, Ordering::SeqCst);
```


Sequential consistency is what most programmers *imagine* atomic operations do. It is the model textbooks use when they say "atomic." It is also the only ordering that makes Dekker's mutual exclusion algorithm work without explicit fences.


The cost: on x86, seq_cst stores require an `MFENCE` or `LOCK`-prefixed instruction (~10–30 cycles). On ARM, seq_cst operations use `dmb sy` or `stlr`/`ldar` with additional fences. The cost is higher than release-acquire, sometimes significantly so on weak architectures.


The case for seq_cst: it is the safest default. Code written with seq_cst everywhere will be correct under any architecture without further analysis. If you are not sure what ordering to use and the operation is not in a hot loop, `seq_cst` is the right answer.


The case against seq_cst: in performance-critical code, the overhead matters. Lock-free queue implementations (Chapter 8) typically use release-acquire and explicit fences in carefully chosen places, and pay a real performance cost if they upgrade to seq_cst.


Aleksey Shipilëv's slogan: **seq_cst is the safe default; acquire/release is the right default; relaxed is the dangerous default.** "Safe" means "will not have memory-model bugs." "Right" means "will not have memory-model bugs and will not be unnecessarily slow." "Dangerous" means "fast but easy to misuse."


For most application code: pick seq_cst, ship, profile, downgrade to acquire/release where the profile shows it matters. For low-level concurrency primitives: pick acquire/release, reason carefully, use relaxed only when the value is provably independent.


## 4.5 Fences


Fences (called "barriers" on the hardware) are operations that constrain ordering without touching a specific atomic variable. They establish ordering between operations that happen on either side of the fence.


```
std::sync::atomic::fence(Ordering::SeqCst);
```


The C++ memory model defines fences that pair with atomic loads and stores. A release fence followed by a relaxed store has the same effect as a release store. An acquire fence after a relaxed load has the same effect as an acquire load. This decoupling is occasionally useful when the atomic operation itself must remain cheap but the surrounding code must establish ordering.


In modern code, explicit fences are rare. They appear in:


- **Hand-rolled lock-free algorithms** (Chapter 8) where the algorithm must control exactly where the barrier sits.
- **Memory-mapped I/O** code that needs to ensure writes to one region are visible before writes to another.
- **GC and runtime systems** that need ordering between mutator and collector threads.


For application-level concurrent code, prefer the atomic operations' built-in orderings over standalone fences. The compiler can optimize atomic-with-ordering more aggressively than separate-fence-plus-relaxed-atomic.


## 4.6 Read-modify-write: fetch_add, compare_exchange, and friends


Atomic read-modify-write (RMW) operations atomically read a value, compute a new value, and write the new value back. They are the building blocks of most lock-free algorithms.


The common operations:


- **`fetch_add` / `fetch_sub`**: atomic addition or subtraction; returns the previous value. Used for counters, sequence numbers, ring-buffer indices.
- **`fetch_or` / `fetch_and` / `fetch_xor`**: bitwise atomic operations. Used for flags packed into a single word.
- **`compare_exchange` / `compare_exchange_weak`**: the foundational primitive. Reads the value; if it equals an expected value, writes a new value; returns success/failure. Used for lock-free data structures.
- **`swap`**: atomically swap the stored value with a new value; returns the previous value. Used for ownership transfer.


Read-modify-write operations can be given any ordering except a pure store ordering (so `relaxed`, `acquire`, `release`, `acq_rel`, `seq_cst` are legal; pure-store-only orderings are not). The `acq_rel` ordering means the operation acts as both an acquire-load and a release-store, which is the right choice when the RMW is itself a synchronization point (mutex acquire, channel send).


### Compare-and-swap and the ABA problem


`compare_exchange` is the universal lock-free primitive. Almost any lock-free algorithm can be built from it. The pattern:


```
loop {
    let current = atomic.load(Ordering::Acquire);
    let new = compute_new(current);
    match atomic.compare_exchange(current, new, Ordering::Release, Ordering::Relaxed) {
        Ok(_) => break,
        Err(_) => continue,  // someone else changed it; retry
    }
}
```


The pattern is called *compare-and-swap retry loop* or *CAS loop*. The optimistic update reads the current value, computes the new value, and tries to atomically transition from current to new. If another thread modified the value in between, the CAS fails and we retry.


The notorious problem with CAS is **ABA**: thread T reads value `A`; another thread writes `B`, then another thread writes `A` back; thread T's CAS expecting `A` succeeds, but the world has changed in between. This is fine if the value is purely numeric (the new `A` is identical to the old `A`), but it is catastrophic when the value is a pointer: the pointer may have been freed and reallocated for a different object.


Chapter 8 develops the ABA solutions: hazard pointers, epoch-based reclamation, tagged pointers (a counter packed alongside the pointer). For now, the lesson is: CAS works for values; CAS with pointers requires additional discipline.


### Definition: ABA problem


The ABA problem occurs when a compare-and-swap operation succeeds because the observed value matches the expected value, but the meaning of that value has changed between the expected-value capture and the CAS attempt. In typical pointer-based lock-free data structures, the value `A` is a pointer; another thread frees `A` and allocates a new node at the same address (calling it `A` again); the CAS expecting `A` succeeds, but the linked-list structure has changed.


The fix is to extend the compared value to include a monotonically-increasing tag. Tag any allocation with a unique ID; the CAS now compares both pointer and tag; an old `A` with tag 17 will not match a new `A` with tag 42. We will see implementations in Chapter 8.


## 4.7 Worked example: atomic increment with explicit ordering for x86 / ARM


This is Workflow #1 (see Appendix B for the full 12-Workflow index). Segun is benchmarking the cost of different orderings for a counter at Pulsar's order-book replay tool.


```
use std::sync::atomic::{AtomicU64, Ordering};
use std::sync::Arc;
use std::thread;

fn benchmark_ordering(ordering: Ordering, n_threads: usize, n_iters: u64) -> std::time::Duration {
    let counter = Arc::new(AtomicU64::new(0));
    let start = std::time::Instant::now();
    let handles: Vec&#x3C;_> = (0..n_threads).map(|_| {
        let c = counter.clone();
        thread::spawn(move || {
            for _ in 0..n_iters {
                c.fetch_add(1, ordering);
            }
        })
    }).collect();
    for h in handles { h.join().unwrap(); }
    let elapsed = start.elapsed();
    assert_eq!(counter.load(Ordering::SeqCst), (n_threads as u64) * n_iters);
    elapsed
}

fn main() {
    let n_threads = 8;
    let n_iters = 10_000_000;
    println!("Relaxed: {:?}", benchmark_ordering(Ordering::Relaxed, n_threads, n_iters));
    println!("AcqRel:  {:?}", benchmark_ordering(Ordering::AcqRel, n_threads, n_iters));
    println!("SeqCst:  {:?}", benchmark_ordering(Ordering::SeqCst, n_threads, n_iters));
}
```


Sample output on Segun's AMD EPYC (x86):


```
Relaxed: 312ms
AcqRel:  314ms
SeqCst:  319ms
```


Sample output on Segun's Graviton 3 (ARM):


```
Relaxed: 198ms
AcqRel:  423ms
SeqCst:  571ms
```


What this shows:


1. **On x86, ordering choice barely matters for a contended atomic.** The cache-line contention dominates; all three orderings cost roughly the same. The `LOCK XADD` instruction has an implicit memory barrier built in regardless of the `Ordering` parameter, so the compiler cannot really make the operation cheaper.


2. **On ARM, ordering choice matters significantly.** ARM's `LDXR/STXR` (load-linked / store-conditional) pair can be used without barriers for `Relaxed`, with a `stlxr` for `AcqRel`, or with explicit fences for `SeqCst`. The cost ratio is roughly 1.0 : 2.1 : 2.9, mirroring the additional barrier costs.


3. **The contended single-counter pattern scales badly under any ordering.** This is the cache-line-bouncing problem; even relaxed is slower than the per-thread-counter-with-reduction pattern (Chapter 7) by an order of magnitude. The right fix is structural (don't contend), not just to pick the cheapest ordering.


Segun's takeaway: on ARM, the difference between `Relaxed` and `SeqCst` is real and worth measuring. On x86, ordering choice is a secondary concern compared to structure. But on either architecture, pick `Relaxed` only when the value is truly independent.


## 4.8 Thread C Lie #2 in depth: missing memory barriers


The Pulsar feed handler bug in Chapter 3 was an instance of Thread C Lie #2: an LLM-generated lock-free pattern that "worked" on x86 but failed on ARM because the necessary release-acquire pair was missing.


The pattern is endemic. LLMs trained on a corpus dominated by x86 examples (where TSO masks the bug) emit lock-free code without the proper orderings. The code passes review (it looks reasonable), passes tests on x86 CI (because TSO enforces the missing ordering implicitly), and fails on ARM in production.


The review checklist for AI-generated lock-free code:


1. **Every shared variable is `std::atomic` / `AtomicX`.** Bare reads and writes on shared variables are data races, regardless of architecture. No `volatile` substitutes.
2. **Every publish-to-shared-state operation uses `Release` (or `AcqRel`).** Stores that other threads will observe must use release semantics so prior writes are visible.
3. **Every read-of-published-state operation uses `Acquire` (or `AcqRel`).** Loads that observe other threads' stores must use acquire semantics so subsequent reads are valid.
4. **Counters and statistics may use `Relaxed`** if and only if their value is independent of other shared state.
5. **`SeqCst` is the safe default if you cannot reason about acquire-release.** Better correct and slow than wrong and fast.
6. **Mutexes implicitly use acquire-on-lock and release-on-unlock.** Code using mutexes does not need explicit barriers; the mutex provides them.


Run TSan in CI (Chapter 24) on at least one CI runner. TSan detects data races regardless of whether the specific run manifested the bug. Run a small fraction of CI on ARM hardware. AWS Graviton instances are inexpensive; the cost of one Graviton CI runner is much less than one Singapore-style production incident.


## Chapter Summary


The C++ / Rust / Java atomic operations and memory orderings are the programmer's interface to the memory model. Five orderings: `relaxed` (atomic, unordered), `acquire` (on loads), `release` (on stores), `acq_rel` (on RMW), `seq_cst` (sequential consistency).


Release-acquire pairs are the most useful synchronization primitive. A release-store on a flag plus an acquire-load on the same flag establishes a happens-before edge: every write before the release is visible to every read after the acquire. This makes producer-consumer patterns safe on weak architectures (ARM, POWER, RISC-V WMO) where they would otherwise fail.


Sequential consistency is the strongest ordering and the safe default. It provides a single global order across all seq_cst operations, at the cost of an `mfence` on x86 and additional barriers on ARM. Aleksey Shipilëv's slogan: seq_cst is safe, acquire/release is right, relaxed is dangerous.


Read-modify-write operations (`fetch_add`, `compare_exchange`, etc.) are atomic combinations of read and write. CAS retry loops are the universal lock-free primitive. The notorious ABA problem (a CAS succeeds because the value matches, but the meaning has changed) requires additional discipline for pointer-based structures (hazard pointers, epoch-based reclamation, tagged pointers; Chapter 8).


The benchmark of relaxed vs acq_rel vs seq_cst for an atomic counter shows: on x86, ordering barely matters (the contention dominates); on ARM, ordering ratios are roughly 1.0 : 2.1 : 2.9 for the additional barrier costs. The right strategy is to pick the correct ordering and address contention structurally (per-thread counters with reduction, not relaxed-on-contended).


The Pulsar feed handler bug from Chapter 3 was Thread C Lie #2 in action: missing memory barriers, masked by x86 TSO, exposed by ARM weak ordering. The review checklist for AI-generated lock-free code closes this gap: every shared variable atomic; every publish uses release; every observe uses acquire; relaxed only for independent values; seq_cst as the safe default.


## 4.9 Exercises


### Self-Test


**ST1.** `Ordering::Relaxed` on an atomic store provides:


- (a) No guarantees at all
- (b) Atomicity but no ordering with respect to other variables
- (c) Sequential consistency
- (d) Release semantics


Answer
**b**. (b). Relaxed guarantees atomicity (the operation is indivisible) but no synchronization with other memory locations. Use only when the atomic value is independent of other shared state.


**ST2.** `volatile` in C++ is an acceptable substitute for `std::atomic` for inter-thread synchronization.


- * True
- * False


Answer
**F**. False. `volatile` prevents compiler reordering of volatile accesses with each other, but does NOT constrain the CPU's runtime reordering and does NOT provide cross-thread happens-before edges. Use `std::atomic`. See Boehm's "Threads Cannot Be Implemented As a Library" (2005).


### Concept Check


**Q1.** State Shipilëv's slogan and explain each clause. **Apply it:** Segun is writing an atomic flag that signals "shutdown requested" to worker threads; which ordering should he pick and why?


Hint
Three orderings, three adjectives. The flag's value gates other reads / writes that the worker does to shared state.


**Short answer:** "Seq_cst is the safe default; acquire/release is the right default; relaxed is the dangerous default." Safe = correct everywhere; right = correct + appropriately fast; dangerous = fast but easy to misuse. Segun should use `Release` on the store (publishes any preceding writes about why shutdown was triggered) and `Acquire` on the worker's load (sees those preceding writes); Relaxed is wrong because the flag *gates* other state.


**Detailed answer:** "Seq_cst is the safe default; acquire/release is the right default; relaxed is the dangerous default." Safe means: code using seq_cst everywhere will not have memory-model bugs under any architecture, because seq_cst provides a single total order over all atomic operations that all threads agree on. Right means: in code where performance matters, acquire/release is correct for nearly all producer-consumer patterns and is significantly cheaper than seq_cst on weak architectures (ARM, POWER) while remaining free on x86. Dangerous means: relaxed is the cheapest atomic operation but provides no synchronization, so it is correct only for values that are independent of other shared state (counters, statistics); using relaxed for synchronization is the most common cause of memory-model bugs because the code "works" on x86 and fails on ARM. The pedagogical force of the slogan is: when in doubt, pick seq_cst. When you understand the model, pick acquire/release. Pick relaxed only when you can articulate why the value is independent.


**Q2.** Define happens-before and explain why it is the foundation of the C++ memory model.


Hint
Partial order, synchronizes-with, data race definition.


**Short answer:** Happens-before is a partial order over memory operations in a program.


**Detailed answer:** Happens-before is a partial order over memory operations in a program. The relation has three rules: (1) within a single thread, every operation happens-before its successor in program order; (2) a release-store on atomic X happens-before an acquire-load on X that observes the released value (the "synchronizes-with" rule); (3) happens-before is transitive. A data race exists if two operations access the same memory location, at least one is a write, and neither happens-before the other; data races on non-atomic variables are undefined behavior in C++ and Rust.


Happens-before is the foundation because it lets us reason about *what is guaranteed* in a concurrent program. Without happens-before, the question "after I release this lock, will the other thread see my updates?" has no rigorous answer; with happens-before, the answer is "yes, because the lock release happens-before the lock acquire, which happens-before the read." Every synchronization primitive (mutex, channel, atomic) provides its guarantees by establishing happens-before edges between operations on different threads. The chapters on mutexes (6), channels (17), and lock-free programming (8) all build on this foundation.


**Q3.** Why is `volatile` not a substitute for `std::atomic`?


Hint
Two reasons: hardware ordering and atomicity for non-aligned multi-byte values.


**Short answer:** `volatile` is a compiler directive that forces the compiler to emit memory accesses for every read or write of the volatile variable and to not reorder volatile accesses with other volatile accesses.


**Detailed answer:** `volatile` is a compiler directive that forces the compiler to emit memory accesses for every read or write of the volatile variable and to not reorder volatile accesses with other volatile accesses. It does not constrain the CPU's runtime reordering, does not establish memory ordering with non-volatile accesses, does not guarantee atomicity of multi-byte values, and does not establish happens-before relationships.


`std::atomic` provides atomicity (the runtime ensures the operation is indivisible, even for 64-bit values on 32-bit platforms, even for non-aligned addresses where supported) and memory ordering (the compiler emits appropriate hardware barriers per architecture for the requested `Ordering`). The result: code using `std::atomic` is correct on x86, ARM, POWER, and RISC-V without source changes; code using `volatile` is only correct on uniprocessor systems (where the only concern is the compiler) or on x86 (where TSO masks most reordering bugs). Hans Boehm's "Threads Cannot Be Implemented As a Library" (2005) is the definitive treatment.


**Q4.** When is `relaxed` ordering correct? When is it wrong?


Hint
Independence of the value from other shared state.


**Short answer:** Relaxed is correct when the atomic value is *independent* of other shared state, when no thread reads the value to decide whether to read or write other data.


**Detailed answer:** Relaxed is correct when the atomic value is *independent* of other shared state, when no thread reads the value to decide whether to read or write other data. The canonical correct uses are: pure counters (statistics, request counts), generation numbers used only for staleness detection, debugging timestamps. In each case, observing a stale value of the relaxed variable has no consequence for other reads or writes.


Relaxed is wrong whenever the atomic value *gates* access to other state. Setting a "ready" flag that the consumer checks before reading data is wrong with relaxed (the consumer can see the flag and stale data; this is Segun's Singapore bug). Publishing a pointer to a newly constructed object is wrong with relaxed (the reader can see the pointer and the partially-constructed object). Releasing a mutex is wrong with relaxed (the next acquirer can see the lock free and stale data the previous holder wrote).


A useful heuristic: ask "does any thread observe this atomic and then read other shared data based on what it observed?" If yes, relaxed is wrong; use acquire-release or seq_cst. If no, relaxed is fine.


### Application Problems


**Q1.** Segun is writing a single-producer multi-consumer (SPMC) broadcast channel for Pulsar's market-data feed. The producer writes a sequence number after writing the new data; consumers spin-poll the sequence number and read data when they see a new value. Write the producer-side and one consumer-side pseudocode with correct atomic operations, and identify which ordering each operation needs. *This previews the lock-free queue work in Chapter 8.*


Hint
The sequence number publish must use release; each consumer's sequence number check must use acquire.


**Answer:**


```
use std::sync::atomic::{AtomicU64, Ordering};

struct BroadcastSlot&#x3C;T> {
    data: UnsafeCell&#x3C;T>,
    seq: AtomicU64,  // even = ready for reading; odd = being written
}

impl&#x3C;T: Copy> BroadcastSlot&#x3C;T> {
    // Producer: writes new data, then publishes new sequence number.
    fn publish(&#x26;self, new_data: T) {
        let s = self.seq.load(Ordering::Relaxed);
        self.seq.store(s + 1, Ordering::Relaxed);  // mark "being written" (odd)
        unsafe { *self.data.get() = new_data; }
        self.seq.store(s + 2, Ordering::Release);  // publish; back to even
    }

    // Consumer: reads sequence number, reads data, re-reads sequence number;
    // if sequence number changed, retry.
    fn try_read(&#x26;self) -> Option&#x3C;T> {
        let s1 = self.seq.load(Ordering::Acquire);
        if s1 &#x26; 1 == 1 { return None; }       // producer is mid-write
        let value = unsafe { *self.data.get() };
        let s2 = self.seq.load(Ordering::Acquire);
        if s1 == s2 { Some(value) } else { None }  // unchanged = valid read
    }
}
```


Orderings explained:


- **Producer's first `store` (to mark "being written"):** `Relaxed` is sufficient. The transition to odd is a hint to consumers, not a synchronization point. (Strictly, this should be `Release` if we want consumers to *not* read stale data after seeing the odd value, but consumers' check `s &#x26; 1 == 1` already handles this.)
- **Producer's data write:** ordinary non-atomic write to `data` inside `UnsafeCell`. Safe because the sequence number publication establishes happens-before.
- **Producer's second `store` (to publish):** `Release`. This is the synchronization point. All prior writes (the data) are now visible to any consumer that observes this sequence number with `Acquire`.
- **Consumer's `seq` loads:** both `Acquire`. The first acquire pairs with the producer's release to make the data write visible. The second acquire prevents the data read from being reordered after the second seq load. Both are needed.
- **Consumer's data read:** ordinary non-atomic read. Safe because of the surrounding acquire-loads on `seq`.


This is essentially a *sequence lock* (seqlock): a real pattern from the Linux kernel and the LMAX Disruptor. The pattern allows lock-free single-writer multi-reader broadcasting where readers retry if the writer raced past them mid-read. Chapter 8 develops the Disruptor pattern formally.


A subtlety: on x86, all stores are release and all loads are acquire under TSO, so the `Release`/`Acquire` annotations are free. On ARM, they emit the necessary `stlr` / `ldar` instructions or `dmb` barriers. The code is portable.


**Q2.** Petra is reviewing AI-generated Rust code that uses a `compare_exchange` loop to push a node onto a lock-free linked-list stack. The AI wrote:


```
loop {
    let head = stack.head.load(Ordering::Relaxed);
    new_node.next = head;
    if stack.head.compare_exchange(head, new_node, Ordering::Relaxed, Ordering::Relaxed).is_ok() {
        break;
    }
}
```


Identify the memory-model bug and the ABA bug, and write the corrected version. *This previews the lock-free stack with hazard pointers in Chapter 8.*


Hint
Two bugs. One is about ordering; the other is about pointer reuse.


**Answer:**


**Bug 1 (memory model):** The `compare_exchange` uses `Relaxed` for both success and failure orderings. On x86 this happens to work because TSO is strong enough. On ARM, the success path needs `Release` so that the new node's contents (including `new_node.next = head` and any data the node carries) are visible to a consumer that pops the node. The failure path needs `Acquire` (or `Relaxed` is acceptable here: failure means we retry, and the next iteration's load will use the right ordering on the retry).


**Bug 2 (ABA):** Suppose thread T loads `head = A`, sets `new_node.next = A`. Thread U pops A, frees A, allocates a new node at the same address (still pointing to it as A), and pushes A back onto the stack. Now the stack's head is again `A`, but its `next` field has changed. Thread T's `compare_exchange` succeeds because the head still equals A, but T overwrites the head with `new_node`, whose `next` points to the *old* A, which now has the *new* `next`. The result: a corrupted linked list, possibly a loop, almost certainly a memory error when the next pop happens.


**Corrected version (with acquire-release; ABA still requires separate fix):**


```
loop {
    let head = stack.head.load(Ordering::Acquire);
    new_node.next = head;
    match stack.head.compare_exchange(
        head, new_node,
        Ordering::Release,   // success: publish new_node
        Ordering::Acquire,   // failure: re-observe
    ) {
        Ok(_) => break,
        Err(_) => continue,
    }
}
```


This fixes the memory-model bug. The ABA bug requires structural fix:


1. **Hazard pointers**: each thread publishes a hazard pointer when it loads `head`; allocators wait until no hazard pointer references a node before freeing it.
2. **Epoch-based reclamation** (crossbeam-epoch): nodes are placed in a "to be freed later" queue and freed only when all threads have crossed an epoch boundary.
3. **Tagged pointers**: pack a 16-bit counter alongside the pointer; the CAS compares both pointer and counter; the counter increments on each push, so an ABA reuse fails the CAS.


Chapter 8 walks through hazard pointers and epoch-based reclamation in detail; they are the production-grade solutions used in Linux, Folly, and the Rust `crossbeam-epoch` crate.


**Q3.** Tobias is using Python `threading.Lock()` for a counter in a free-threaded Python 3.14t program. He benchmarks and finds the locked counter is 30× slower than the lock-free `int += 1` in single-threaded code. He asks whether to replace the lock with a relaxed atomic operation.


What advice would you give? *This previews the free-threaded Python discussion in Chapter 22.*


Hint
Python does not expose explicit memory orderings; atomic primitives in CPython are scarce. What is the real bottleneck?


**Answer:** Three pieces of advice.


First, Python (CPython, including 3.14t) does not expose the C++/Rust-style atomic operations with memory orderings. The Python standard library's only atomic-ish primitives are `threading.Lock`, `threading.RLock`, `queue.Queue`, and the operations on `collections.deque` (which are atomic in CPython but not specified by Python the language). Tobias cannot "use a relaxed atomic" in Python; he can either use a lock (slow but correct) or use a non-atomic operation (fast but potentially wrong under 3.14t).


Second, the 30× slowdown is not the lock per se; it is the *contended* lock. An uncontended `threading.Lock` acquire-release is ~50–100 ns; a contended one with N threads waiting can balloon to tens of microseconds because the OS scheduler involves itself. For a counter incremented millions of times per second under contention, this is catastrophic.


Third (and this is the right answer) restructure the counter to avoid contention. The classical pattern:


```
import threading

# Per-thread counter (no contention)
counter = threading.local()

def get_counter():
    if not hasattr(counter, 'value'):
        counter.value = 0
    return counter

def increment():
    counter = get_counter()
    counter.value += 1

# Aggregate when needed (rarely)
def total(all_thread_counters):
    return sum(c.value for c in all_thread_counters)
```


This is *contention-free* — each thread increments its own counter with no synchronization. The total is computed periodically by summing per-thread values, with a small race that is typically tolerable for monitoring purposes. The benchmark cost drops from ~1 µs per increment (contended lock) to ~30 ns per increment (per-thread variable).


The deeper lesson: when an atomic counter is too slow, the answer is rarely to "use a cheaper atomic operation." The answer is to *not contend* on the shared counter. This is the same lesson as Chapter 4's benchmark — relaxed vs seq_cst is a small constant factor; per-thread vs shared is an order of magnitude. Restructure first, optimize the primitive second.


For Tobias's case: per-thread counters work in free-threaded Python 3.14t because `threading.local` is preserved across the GIL removal. For aggregation, a Ray actor (Tobias's stack) is the right pattern: each worker reports its counter periodically to a central counter actor, which has no contention because there is only one writer per worker. Chapter 22 develops this fully.


### Think Deeper


**Q1.** The C++ memory model takes about 50 pages of formal specification to state precisely. The Java memory model takes about 100 pages. Why is the formal specification of "atomic operations" so long, and what does this say about the difficulty of writing correct concurrent code?


**Discussion:** A few angles.


The formal length is itself the answer: stating what concurrent code is *guaranteed* to do requires defining a partial order over operations (happens-before), defining how synchronizes-with edges are formed by atomic operations of different orderings, defining what data races mean (when the partial order has no edge between conflicting accesses), defining what consume ordering is supposed to mean (and why nobody implements it), defining the semantics of fences, defining the interactions with non-atomic operations, defining what undefined behavior means, and so on. Each piece is short; the interactions are combinatorial.


There is also history. The C++ memory model was specified in 2011, but its design was the result of a decade of research (Adve, Boehm, Sarkar, Sewell, Manson, Pugh). The Java memory model went through two iterations (original 1995, replaced 2004 in JSR-133) because the first version was unsound: it permitted optimizations that contradicted the apparent semantics. The Java team learned that "the model" cannot be a paragraph of prose; it has to be a formal specification that withstands adversarial reading by compiler writers.


What this says about the difficulty of concurrent code: the formal model exists *because* concurrent code is hard, and *because* compiler writers will exploit every unspecified case for performance. A loose specification ("atomic operations happen in some order") gives the compiler no constraint and produces wrong-by-default code under aggressive optimization. A tight specification constrains the compiler enough that programmers can reason about behavior.


The pedagogical implication: most working programmers will never read the formal specification, and they do not need to. The slogan ("seq_cst is safe, acquire/release is right, relaxed is dangerous"), plus the happens-before mental model, plus tools (TSan, `loom`), are enough to write correct concurrent code. The formal model is the *fallback* when someone disputes whether a particular pattern is correct; it is not the daily working knowledge.


A deeper observation: the formal specification's length is roughly proportional to the *number of distinct optimizations a compiler can perform on memory operations*. As compilers get smarter, the specification needs more cases to constrain them. This is why Java's specification is longer than C++'s: the JVM does more aggressive optimization at runtime than C++ compilers do at compile time, so more rules are needed. RISC-V's WMO specification is comparatively short partly because RISC-V hardware is less aggressive than ARM in some respects.


---

© Socratopia — socratopia.app← PreviousMemory Models: Strong vs Weak OrderingNext →Threads from the OS Perspective•*The slogan covers daily work: seq_cst is safe, acquire/release is right, relaxed is dangerous — the formal spec is your fallback when someone disputes a pattern, not your daily reading material.

Download FreeSocratopia · No reading required · No language barrier