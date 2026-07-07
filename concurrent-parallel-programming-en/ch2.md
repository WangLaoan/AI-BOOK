# Chapter 2: The Four Mental Models and the Two Deeper Distinctions


Walk into a room of working programmers and ask "what's the right way to handle concurrent work?" You will get four answers, defended with conviction. The Java engineer says threads with mutexes. The Python engineer says async/await. The Erlang or Elixir engineer says actors and supervisors. The Go engineer says goroutines and channels. Each is correct for some workloads and wrong for others, and most arguments about "which is best" are really arguments about which workload is being assumed.


This chapter introduces the book's central organizing chart: the 2×2 table that places the four answers as projections of two deeper distinctions. The rest of the book is a tour of the four quadrants, but if you understand only this chapter, you will see the field differently afterward.


## 2.1 The four mental models


Before we abstract, let us name what we are abstracting. The four mental models are:


**Threads with shared memory.** Multiple OS threads share an address space. Coordination happens by reading and writing shared variables, protected by mutexes, condition variables, atomics, and other primitives. The C++ standard library, the Java `java.util.concurrent` package, POSIX pthreads, and Rust's `std::thread` are all in this camp. Voice DNA for this model: Anthony Williams, Doug Lea, Aleksey Shipilëv. The chapter you most associate with this model is anything from Chapter 5 through 9.


**Async/await with cooperative coroutines.** A single thread (or a small pool of threads) runs an event loop. Tasks yield control voluntarily at `await` points. The runtime schedules ready tasks onto threads. Python `asyncio`, JavaScript `async`/`await`, Rust `tokio`, C# `async`/`await`, Kotlin coroutines, and C++20 coroutines all fit this pattern. Voice DNA: Carl Lerche (Tokio), Nathaniel J. Smith (Trio), `without.boats` (Rust async critique). The chapter you most associate: Chapter 10 through 13.


**Actors with message passing.** Each actor is a small computational unit with private state, an inbox of messages, and code that processes one message at a time. Actors communicate only by sending messages. The runtime schedules actors onto threads but the programmer rarely thinks about threads directly. Erlang, Elixir, Akka, Pekko, Swift actors, Microsoft Orleans, and Ray all fit. Voice DNA: Carl Hewitt (the original model, 1973), Joe Armstrong (Erlang/OTP). The chapter you most associate: Chapter 15 and 16.


**Channels with sequential processes.** Independent processes (goroutines, in Go's terminology) run concurrently and communicate via typed channels. The channels are first-class values that can be sent through other channels. Go is the most famous example; Rust's `crossbeam` and `tokio::sync::mpsc`, Kotlin's `Channel`, and Clojure's `core.async` are direct descendants. Voice DNA: Tony Hoare (CSP, 1978), Rob Pike, Russ Cox. The chapter you most associate: Chapter 17.


Side by side, the four models compute the same thing four different ways. Consider a tiny problem: keep a shared counter that ten workers each increment a thousand times, and read the total at the end.


```
// Threads with shared memory (C++)
std::atomic&#x3C;int> counter{0};
auto worker = []{ for (int i = 0; i &#x3C; 1000; ++i) counter.fetch_add(1); };
std::vector&#x3C;std::thread> ts;
for (int i = 0; i &#x3C; 10; ++i) ts.emplace_back(worker);
for (auto&#x26; t : ts) t.join();
std::cout &#x3C;&#x3C; counter.load();
```


```
# Async with cooperative coroutines (Python asyncio)
# Single-threaded; "concurrency" is interleaved, no parallelism
counter = 0
async def worker():
    global counter
    for _ in range(1000):
        counter += 1   # safe because single-threaded event loop
        await asyncio.sleep(0)  # yield
async def main():
    await asyncio.gather(*[worker() for _ in range(10)])
asyncio.run(main())
print(counter)
```


```
%% Actor with message passing (Erlang)
counter_loop(N) ->
    receive
        increment -> counter_loop(N + 1);
        {get, From} -> From ! N, counter_loop(N)
    end.
worker(Counter) ->
    [Counter ! increment || _ &#x3C;- lists:seq(1, 1000)].
%% spawn counter actor, spawn 10 worker actors, query the counter
```


```
// Channels (Go) — using a counter actor pattern
incrementCh := make(chan struct{})
readCh := make(chan int)
go func() {
    n := 0
    for {
        select {
        case &#x3C;-incrementCh: n++
        case readCh &#x3C;- n:
        }
    }
}()
var wg sync.WaitGroup
for i := 0; i &#x3C; 10; i++ {
    wg.Add(1)
    go func() {
        defer wg.Done()
        for j := 0; j &#x3C; 1000; j++ { incrementCh &#x3C;- struct{}{} }
    }()
}
wg.Wait()
fmt.Println(&#x3C;-readCh)
```


The four codes look very different. Three of them (async, actor, channel) explicitly avoid shared mutable state, while the thread version uses an atomic to make the shared state safe. Three of them (thread, actor, channel) have explicit parallelism potential (multiple threads might actually execute simultaneously), while the async version on a single thread does not. Each looks like the "natural" way to express the problem if you live in that language's culture.


But these look-and-feel differences mask a structural pattern, and that pattern is what the rest of this chapter develops.


## 2.2 Two deeper distinctions


Underneath the four models are two binary distinctions. Each model is one combination of the two binary choices. Together they form the 2×2 organizing table of this book.


### Distinction A: Shared memory vs message passing


The first distinction is about *how concurrent units communicate*.


**Shared memory.** Two units of execution can read and write the same memory location. Coordination happens by establishing protocols around those reads and writes: mutexes, atomics, memory barriers, lock-free algorithms. The programmer is responsible for ensuring the protocols are followed; the language and runtime offer primitives but do not enforce discipline.


**Message passing.** Each unit of execution has private state. Communication happens by sending messages from one unit to another. The recipient has its own state, processes the message, and may send messages back. There is no shared mutable state by construction (or, in some hybrid systems, by convention).


The distinction is partly about correctness and partly about ergonomics. Shared memory is fast (a memory access is nanoseconds) but easy to get wrong (any unprotected read-write is a race). Message passing is slower (passing a message has copy or serialization cost) but easier to reason about (no shared state means no races by construction). The trade-off rarely matters for application code where the work-per-message dwarfs the message-passing overhead; it matters enormously for tight inner loops where the per-operation cost is comparable to the message cost.


There is also a hardware/software duality here. Underneath, even message-passing systems live on shared-memory hardware (the messages are copies in RAM that one core writes and another reads). Conversely, message passing across machines (Kafka, RPC, distributed actors) is genuinely shared-nothing because the machines do not share an address space. The Erlang BEAM runtime takes the same actor abstraction and runs it both within a single machine (where messages are pointers shared in the BEAM heap, with optimizations) and across machines (where messages are serialized). The programmer writes the same code; the runtime decides the representation.


### Distinction B: Preemptive vs cooperative scheduling


The second distinction is about *who decides when a unit of execution yields control*.


**Preemptive scheduling.** The runtime (OS kernel, language runtime, virtual machine) can interrupt a running unit of execution at almost any point and switch to a different one. The programmer does not have to do anything explicit; the runtime ensures fair sharing. POSIX threads, JVM threads, Java virtual threads (Loom), Go goroutines, and Erlang processes are all preemptively scheduled (though the preemption mechanism varies — Erlang counts "reductions" rather than using timer interrupts).


**Cooperative scheduling.** A unit of execution runs until it explicitly yields. The runtime cannot interrupt it. If a cooperative unit forgets to yield (or contains a long CPU-bound section without yields), it blocks all other units sharing the runtime. Python `asyncio`, JavaScript event loops, Rust `tokio` futures, and C# `async`/`await` are all cooperative.


The distinction matters for two reasons: fairness and CPU-bound work. Preemptive scheduling gives you fairness for free: even if one task is in an infinite loop, the others get a chance to run. Cooperative scheduling requires programmer discipline; a function that runs for 100 ms without yielding will hold the event loop for 100 ms, freezing every other task in the runtime. The cooperative model is faster (no context-switch overhead, no synchronization between scheduler and task) and uses much less memory (a coroutine frame is hundreds of bytes; an OS thread is roughly a megabyte). But it is fragile against ill-behaved tasks.


Preemptive scheduling is the only honest answer when tasks may be hostile, untrusted, or CPU-bound. Cooperative scheduling is a better fit when tasks are well-behaved I/O-bound waiters and you need tens of thousands of them.


### The 2×2 table


Combine the two distinctions and you get four quadrants:


|  | Preemptive | Cooperative |
|---|---|---|
| **Shared memory** | Threads with mutexes (Java threads, POSIX pthreads, C++ `std::thread`) | "Sync over async runtime", not a common explicit model; Java Loom virtual threads land here ergonomically because the programmer writes synchronous-looking code but the runtime schedules cooperatively |
| **Message passing** | Actors (Erlang/Elixir/Akka), Go goroutines + channels (Go's runtime is preemptive since 1.14) | Async/await with futures (Python `asyncio`, JavaScript, Rust `tokio`, C# `async`); also single-threaded channel-based runtimes |


A few clarifying notes about the table, because real-world systems are messier than the chart suggests:


**Go is in two cells.** Go goroutines are preemptively scheduled (the Go runtime can interrupt a goroutine at function-call boundaries, and since 1.14 also at safepoints inside tight loops). Go's idiomatic style uses channels (message-passing) but also permits shared memory with `sync.Mutex`. So a Go program may be in the shared-memory preemptive cell or the message-passing preemptive cell depending on which style you choose. The Go community pushes channels-as-default; the language allows both.


**Java Loom virtual threads are an interesting edge case.** A virtual thread is scheduled cooperatively by the JVM (the JVM has a small carrier-thread pool and multiplexes virtual threads on top), but the programmer writes synchronous-looking blocking code. From the JVM's perspective, the underlying scheduling is cooperative (virtual threads yield at JVM-recognized blocking points). From the programmer's perspective, the code looks like preemptive threading. Brian Goetz's framing is "sync code over an async runtime" — you get the ergonomics of preemptive sync code with the scaling of cooperative async. We will return to this in Chapter 21.


**Erlang processes are unusual.** They are preemptive (the BEAM scheduler counts "reductions" (a measure of computational work) and forces a context switch after a threshold) but the preemption is implemented in user space by the BEAM virtual machine rather than by the OS. From the programmer's standpoint, this is preemptive scheduling: the runtime can switch a process out at any time, even in the middle of a computation. We will see this in Chapter 15.


**Async/await is genuinely cooperative.** A Python `asyncio` task runs until it hits an `await` and yields. If the task body contains a long CPU-bound computation without `await`, every other task waits. This is the function-color problem, and the Rust async backlash, and the JVM's case for Loom — all rolled into one. Chapter 14 makes the case explicit.


## 2.3 Why the four models are projections of two axes


The 2×2 table is not a taxonomy after the fact. It explains why the four models exist and why arguments about "which is best" are usually arguments about which axis you care about.


Consider the four canonical communities and what each prioritizes:


**The shared-memory preemptive community (classical Java, C++, systems C) prioritizes performance and OS-integrated tooling.** Native threads map to OS-level scheduling, so existing OS tools (`top`, `strace`, `perf`, debuggers, profilers) work directly. Atomic operations and tight memory access patterns are nanoseconds. The cost is hard correctness — every shared variable is a potential race: and this community has built decades of synchronization primitives, lock-free algorithms, and Memory Sanitizer / ThreadSanitizer tooling to manage that cost.


**The cooperative shared-memory community (Java Loom, in part) prioritizes ergonomics with scaling.** The case is: "we want code to look like sequential blocking code, because programmers reason well about sequential blocking code. But we want to scale to a million concurrent connections, which we cannot do with one OS thread per connection." The answer is to multiplex many lightweight tasks (virtual threads) on a small carrier pool. The runtime makes the cooperation invisible. The cost is hidden contention (synchronized blocks pin a virtual thread to its carrier; pre-JDK 24 this caused subtle scaling cliffs) and the fact that the underlying scheduling is still cooperative, with the failure modes that implies.


**The message-passing preemptive community (Erlang, Akka) prioritizes fault isolation and supervised recovery.** The case is: "things will fail. We want failure to be isolated to one process, and we want a supervisor to restart that process without affecting others." Shared memory makes failure non-isolated (a corrupted shared structure poisons every thread that touches it), so message passing is the right substrate. Preemptive scheduling ensures one runaway actor cannot starve others. The cost is per-message overhead (microseconds rather than nanoseconds for a function call) and a different mental model that takes time to learn.


**The message-passing cooperative community (Python asyncio, JavaScript, much of Rust's Tokio) prioritizes I/O scaling on a single thread.** The case is: "most of our work is waiting for I/O. We want to scale to tens of thousands of concurrent I/O operations on a single thread without OS thread overhead. We can tolerate cooperative scheduling because our tasks are short: they await some I/O, do a little processing, await again." The cost is the function-color problem (Chapter 14) and CPU-bound work that poisons the event loop.


Each community is right about its own workload. The shared-memory preemptive community's tools are excellent for HFT and low-level systems. The message-passing preemptive community's tools are excellent for fault-tolerant distributed services with long-lived connections. The cooperative-shared-memory community's tools are excellent for high-connection-count servers that want sync-style code. The cooperative-message-passing community's tools are excellent for I/O-heavy backends.


This is also why "is X better than Y?" arguments are rarely productive. The right question is "for which workload?" Once you have the 2×2 in mind, you can locate the workload in a quadrant and pick the model whose strengths match its shape.


## 2.4 The same problem in all four models


To make the 2×2 concrete, we will use a single small problem and write it four ways. This is the first appearance of Thread B from the syllabus: the same problem shown in all four mental models. We will revisit Thread B with different problems (web crawler, pubsub, parallel reduce) in later chapters.


**The problem.** A simple counter that ten worker tasks each increment a thousand times. At the end, read the total. We saw all four versions briefly in §2.1; now we walk through what each is *really doing*.


### Threads with shared memory (preemptive shared-memory cell)


```
std::atomic&#x3C;int> counter{0};
auto worker = []{ for (int i = 0; i &#x3C; 1000; ++i) counter.fetch_add(1); };
std::vector&#x3C;std::thread> ts;
for (int i = 0; i &#x3C; 10; ++i) ts.emplace_back(worker);
for (auto&#x26; t : ts) t.join();
std::cout &#x3C;&#x3C; counter.load();
```


The shared variable `counter` lives in memory. Ten OS threads (likely scheduled across ten cores if available) each issue `fetch_add` operations that the CPU executes as atomic read-modify-write instructions. The hardware guarantees the increments are atomic; the C++ memory model (which we develop in Chapter 4) guarantees the `load` at the end sees the cumulative result. The cost is the hardware-level synchronization on a single cache line: every `fetch_add` invalidates other cores' copies of that line, so this code scales worse with more cores, not better. (We will fix this in Chapter 7 with per-thread counters and a final reduce.)


The reasoning load on the programmer is: pick the right atomic operation; pick the right memory ordering; know that the line will be contended. The reasoning load on the runtime is minimal: preemptive OS threads, hardware atomics, nothing fancy. The blast radius of a mistake (forgetting to use `atomic`) is a data race that may or may not manifest as a bug.


### Async with cooperative coroutines (cooperative message-passing cell, single-threaded)


```
counter = 0
async def worker():
    global counter
    for _ in range(1000):
        counter += 1   # safe — single-threaded
        await asyncio.sleep(0)
async def main():
    await asyncio.gather(*[worker() for _ in range(10)])
asyncio.run(main())
print(counter)
```


Ten coroutines run on a single OS thread. The `counter += 1` is safe because the GIL-or-no-GIL question is irrelevant on a single thread: the operation is atomic from the perspective of any other coroutine, because no other coroutine runs until the current one yields. The `await asyncio.sleep(0)` is the yield. There is no actual parallelism here; the program runs serial increments interleaved across ten coroutines.


The reasoning load on the programmer is: remember to await; do not put CPU-bound work between awaits. The reasoning load on the runtime is to track ten coroutine states and pick which one to resume after each yield. The blast radius of a mistake (a coroutine that does not yield) is a frozen event loop.


If we wanted actual parallelism, we would have to switch to `multiprocessing` (which is closer to the shared-memory preemptive cell) or run multiple event loops on multiple threads (the cooperative-shared-memory hybrid). For this counter problem, the async version is structurally an optimization for *I/O concurrency*, not for *CPU parallelism*.


### Actors with message passing (preemptive message-passing cell)


```
counter_loop(N) ->
    receive
        increment -> counter_loop(N + 1);
        {get, From} -> From ! N, counter_loop(N)
    end.

start() ->
    Counter = spawn(fun() -> counter_loop(0) end),
    Workers = [spawn(fun() -> worker(Counter) end) || _ &#x3C;- lists:seq(1, 10)],
    %% ... wait for workers, then query Counter
    Counter ! {get, self()},
    receive Total -> Total end.

worker(Counter) ->
    [Counter ! increment || _ &#x3C;- lists:seq(1, 1000)].
```


The counter is itself an actor: a tiny BEAM process whose entire job is to receive `increment` or `{get, From}` messages and update local state. There is no shared variable. The ten worker actors each send 1,000 `increment` messages to the counter. The counter processes them one at a time (an actor processes one message at a time by definition) and never has a concurrency problem with its own state. The total is queried by sending a `{get, self()}` message and receiving the reply.


The reasoning load on the programmer is: define the actor's behavior; pick the message protocol; design the supervision tree. The reasoning load on the runtime is to schedule potentially millions of actors across a small pool of OS threads, count reductions to enforce fairness, and route messages between them. The blast radius of a mistake (an unmatched message in the inbox) is one actor's mailbox growing; the supervisor can restart the offending actor without disturbing the rest.


The counter actor is the *opposite* of the shared-memory atomic counter, in a structural sense. Instead of making the state safe by protocol around shared memory, we make the state safe by giving it its own private actor and routing all access through messages. Performance is much lower (a message send is roughly a microsecond, not a nanosecond), but the correctness story is much simpler — there is literally no shared state to race on.


### Channels with sequential processes (Go: preemptive, but channel-mediated)


```
incrementCh := make(chan struct{})
readCh := make(chan int)
go func() {
    n := 0
    for {
        select {
        case &#x3C;-incrementCh: n++
        case readCh &#x3C;- n:
        }
    }
}()
for i := 0; i &#x3C; 10; i++ {
    go func() {
        for j := 0; j &#x3C; 1000; j++ { incrementCh &#x3C;- struct{}{} }
    }()
}
time.Sleep(100 * time.Millisecond) // for simplicity; real code uses sync.WaitGroup
fmt.Println(&#x3C;-readCh)
```


The pattern looks almost identical to the actor pattern. A single goroutine owns the counter state, and ten worker goroutines send increments through a channel. The owning goroutine uses `select` to choose between processing an increment or replying to a read. The Go community calls this the "share memory by communicating" idiom and uses it instead of mutexes whenever practical.


The structural similarity to actors is real but not total. Channels are typed first-class values; you can send a channel through a channel, build channel pipelines, fan in and fan out. Actors are typically not first-class in the same way: an actor reference can be sent in a message, but the abstraction is the actor (with mailbox, state, behavior), not the channel. Channels are the right primitive for typed pipelines; actors are the right primitive for stateful supervised entities. Chapter 17 develops the channel side; Chapter 15 develops the actor side.


The reasoning load on the programmer is similar to actors (define the owner goroutine, design the channel protocol) with a different ergonomic flavor (Go's `select` is concise, Erlang's `receive` patterns are more powerful). The reasoning load on the runtime is similar to actors. The blast radius of a mistake (a goroutine sending on a channel with no receiver) is a deadlock the Go runtime can sometimes detect.


### Same problem, four mental models


The exercise is not to declare a winner. Each version is shaped by its quadrant's strengths. The C++ version is fastest but most race-prone. The Python async version is single-threaded but scales beautifully to many tasks. The Erlang version is fault-isolated and supervisable. The Go version reads almost like the Erlang version but compiles to native code and runs on preemptive goroutines.


The unifying insight: each is a way of saying "I have a small piece of shared state and many writers; make this safe." The four versions differ in *how* they make it safe: through atomics, through single-thread serialization, through actor ownership, through channel ownership, and the choice is determined by the rest of the workload's shape (CPU vs I/O, single machine vs distributed, latency budget, language ecosystem).


### Common Misconception


*"Erlang actors and Go channels are basically the same thing."*


Structurally similar, ergonomically different, philosophically distinct.


Both isolate state with a single owner and route mutation through messages. Both rely on the runtime to schedule many small concurrent units onto a few OS threads.


But the differences matter. Erlang processes are individually addressable, can be linked and monitored, can be killed by a supervisor, and have their own mailbox (which is part of the process, not a separate channel). Go channels are independent typed values; goroutines are not first-class addressable entities in the same way (you cannot kill a specific goroutine from outside). Erlang's "let it crash" supervision philosophy depends on the actor being the unit of failure isolation; Go has no equivalent built-in supervision and asks you to write defer-and-recover code by hand.


There is also a deeper distinction. Erlang processes are share-nothing by language design: there is no way for two BEAM processes to share mutable state, period. Go goroutines are share-everything (any shared variable is accessible) and channels are merely the idiomatic way to coordinate, not the only way. Chapter 17 makes the contrast explicit when discussing CSP origins.


## 2.5 What the rest of the book does with this chart


This chart drives the structure of the book. The chapter map:


- **Part II (Ch 3–4)**: the hardware substrate that all four cells live on. Memory models matter most for the shared-memory cells but affect all four indirectly (because message passing is ultimately implemented over shared memory on a single machine).
- **Part III (Ch 5–9)**: the shared-memory preemptive cell in depth. Threads, mutexes, condition variables, read-write locks, lock-free programming, deadlock.
- **Part IV (Ch 10–13)**: the cooperative cells, with emphasis on cooperative message-passing (async/await) but with attention to the cooperative shared-memory hybrid via JVM Loom.
- **Part V (Ch 14)**: the standalone "function colors" debate, which is a debate about whether the cooperative cells should win or lose against the preemptive cells.
- **Part VI (Ch 15–17)**: the message-passing preemptive cell. Actors (Erlang, Akka, Swift, Orleans), then channels (Go, Rust, Kotlin) as a related but distinct family.
- **Part VII (Ch 18–19)**: backpressure (which arises in all four cells) and distributed concurrency (which is the message-passing cells writ large).
- **Part VIII (Ch 20–23)**: four languages' takes on the chart. Rust enforces shared-memory safety through types; the JVM bets on cooperative-shared-memory via Loom; Python is in transition from cooperative-message-passing (asyncio + GIL) toward preemptive-shared-memory (free-threaded); JavaScript is locked into cooperative-message-passing as a design choice.
- **Part IX (Ch 24–25)**: the debugging and verification tools that span all four cells.
- **Part X (Ch 26–27)**: AI-generated concurrent code's specific failure modes (which differ by cell: LLMs fail one way in the shared-memory cells, another in the cooperative cells) and the synthesis.


If you forget every other detail of this book and remember only the 2×2 table, you will be ahead of most working programmers in 2026. The table is not a heuristic; it is a structural decomposition. Every concurrency mechanism you encounter — from Rust's `Send` and `Sync` traits to Erlang's reduction counter to Kotlin's `coroutineContext` to Cloudflare Workers' isolate model: lives in one of the four quadrants, and knowing which quadrant tells you what the mechanism's strengths and weaknesses will be.


## Chapter Summary


The four mental models (threads, async/await, actors, channels) are projections of two deeper distinctions: shared-memory vs message-passing (how concurrent units communicate) and preemptive vs cooperative scheduling (who decides when a unit yields). Combining the two distinctions yields a 2×2 table with four quadrants, each occupied by a community of programmers with different priorities.


The shared-memory preemptive cell (classical threads) prioritizes performance and OS-integrated tooling but pays in correctness. The cooperative shared-memory cell (Java Loom) prioritizes ergonomics with scaling but inherits cooperative scheduling's failure modes. The message-passing preemptive cell (Erlang, Akka) prioritizes fault isolation but pays in per-message overhead. The cooperative message-passing cell (Python asyncio, JavaScript) prioritizes I/O scaling on a single thread but suffers the function-color problem.


The same simple problem (a shared counter) can be written four ways, one in each cell. Each version's strengths and weaknesses are determined by its cell, not by the language. The C++ atomic counter is fastest but race-prone; the Python async counter is single-threaded but scales; the Erlang actor is supervisable and fault-isolated; the Go channel-mediated counter reads like the Erlang version but compiles to native code.


The chart drives the book's structure. Part III is the shared-memory preemptive cell; Part IV is the cooperative cells; Part VI is the message-passing cells. Parts VII, VIII, IX, X synthesize across cells. Chapter 27 returns to this chart and uses it to map the four protagonists' 2026 stacks side by side.


The 2×2 is not a taxonomy after the fact. It is a tool for thinking. Every concurrency mechanism in 2026, and every new one that appears in 2027: lives in one of the four quadrants, and knowing which quadrant tells you what to expect.


## 2.6 Exercises


### Self-Test


**ST1.** Java virtual threads (Loom) sit in which cell of the 2×2?


- (a) Shared-memory preemptive
- (b) Shared-memory cooperative
- (c) Message-passing preemptive
- (d) Message-passing cooperative


Answer
**b**. (b) Shared-memory cooperative. Virtual threads share heap memory and are cooperatively scheduled by the JVM, even though the programmer-facing API looks preemptive ("sync over async runtime").


**ST2.** Go goroutines + channels are a pure message-passing system.


- * True
- * False


Answer
**F**. False. Go allows both: channels are idiomatic (message-passing) but `sync.Mutex` on shared variables is also supported (shared-memory). Go is the one technology genuinely in two cells.


### Concept Check


**Q1.** What are the two binary distinctions that combine to form the book's 2×2 table? For each, give a one-sentence definition. **Apply it:** which cell does a Node.js HTTP server belong to, and why?


Hint
One is about communication; one is about scheduling. Node.js is single-threaded with async/await.


**Short answer:** (1) Shared-memory vs message-passing — how units communicate. (2) Preemptive vs cooperative — who decides when a unit yields. Combined: four cells. Node.js is **message-passing cooperative**: tasks live in the single-threaded event loop (cooperative — yields at `await`), and Workers communicate only via `postMessage` (message-passing, no shared state by default).


**Detailed answer:** The first distinction is shared-memory versus message-passing — *how concurrent units communicate*. In shared-memory systems, units read and write the same memory locations and coordinate via protocols (mutexes, atomics). In message-passing systems, each unit has private state and communicates by sending messages, with no shared mutable state by construction. The second distinction is preemptive versus cooperative scheduling — *who decides when a unit yields control*. Preemptive scheduling allows the runtime to interrupt a unit at almost any point; cooperative scheduling requires the unit to explicitly yield. The four quadrants are the four combinations: shared-memory preemptive (classical threads), shared-memory cooperative (Java Loom), message-passing preemptive (Erlang/Akka actors), message-passing cooperative (Python asyncio, JavaScript).


**Q2.** Place each of the following technologies in the correct quadrant of the 2×2 table: Java platform threads, Python `asyncio`, Erlang processes, Go goroutines with channels, Rust `tokio::spawn`, Swift actors, JavaScript `async`/`await`, Java virtual threads.


Hint
Beware: Go is in a non-obvious cell, Java virtual threads are in a non-obvious cell, and one of these is genuinely in two cells.


**Short answer:** Platform threads = SM-preemptive; asyncio = MP-cooperative; Erlang = MP-preemptive; Go = both (channels: MP-preemptive, Mutex: SM-preemptive); Tokio = SM-cooperative; Swift actors = MP-preemptive; JS async = MP-cooperative; Java virtual threads = SM-cooperative.


**Detailed answer:**


- **Java platform threads**: shared-memory preemptive. OS threads with `synchronized` blocks and `java.util.concurrent` primitives.
- **Python `asyncio`**: message-passing cooperative (if used idiomatically with no shared mutable state) or shared-memory cooperative (if shared variables are mutated under the assumption of single-thread serialization). Most asyncio code is the former.
- **Erlang processes**: message-passing preemptive. BEAM reduction-counting enforces preemption.
- **Go goroutines with channels**: message-passing preemptive when used with channels idiomatically; shared-memory preemptive when used with `sync.Mutex`. Goroutines are preemptively scheduled (since Go 1.14 even in tight loops).
- **Rust `tokio::spawn`**: shared-memory cooperative is the most accurate placement: Rust's type system makes shared state safe, and Tokio futures are cooperatively scheduled. Some authors place Tokio in the message-passing cooperative cell when channels are used, but the underlying model is shared memory.
- **Swift actors**: message-passing preemptive (with the `Sendable` protocol enforcing shared-nothing at compile time).
- **JavaScript `async`/`await`**: message-passing cooperative. Single-threaded event loop; no shared mutable state across Workers without `SharedArrayBuffer`.
- **Java virtual threads**: shared-memory cooperative: they share heap memory and are cooperatively scheduled by the JVM, but the *programmer-facing* model looks preemptive because virtual threads block at sync points the way platform threads do. Brian Goetz's framing: "sync code over an async runtime."


Go is the one that is genuinely in two cells, depending on style. The Go community pushes channels-as-default, but the language permits both.


**Q3.** Why is the cooperative shared-memory cell relatively underpopulated compared to the other three?


Hint
Think about what combination of safety and ergonomic complexity this cell implies.


**Short answer:** It combines the two hardest disciplines (race-avoidance + yielding discipline) for limited payoff. Loom is the major bet on this cell.


**Detailed answer:** The cooperative shared-memory cell asks the programmer to reason about both (a) shared memory contention and races, *and* (b) cooperative yielding discipline. That is the union of the two hardest disciplines from the other cells. Most language designers, when picking a default, choose either preemptive scheduling (so the programmer does not have to think about cooperation) paired with shared memory (so the programmer gets full hardware speed), or they choose cooperative scheduling (which is lightweight and natural for I/O) paired with message passing (so the programmer does not have to think about races). The cooperative-shared-memory cell combines two cognitive burdens with limited payoff. The cell is not empty: Java's Project Loom virtual threads land there, and some niche systems (single-threaded event loops with explicit mutable state) also live there, but it is the least populated. Loom's bet is that the *ergonomics* of synchronous-looking code outweigh the conceptual cost, since the JVM handles the cooperative scheduling under the hood and the programmer writes blocking code that looks preemptive. Whether that bet pays off is part of the function-colors debate in Chapter 14.


**Q4.** Compare the per-operation cost of: a shared-memory atomic increment, an actor message send, a Go channel send, and a Python `asyncio` `await asyncio.sleep(0)` yield. Roughly, what order of magnitude is each?


Hint
Atomic operations are nanoseconds; user-space context switches are tens to hundreds of nanoseconds; OS context switches are microseconds.


**Short answer:** Atomic increment ~1–30 ns; channel send ~100 ns–1 µs; actor message ~1 µs; asyncio yield ~1 µs. Three orders of magnitude between atomics and message sends.


**Detailed answer:** Approximate magnitudes on modern x86 hardware:


- **Shared-memory atomic increment** (e.g. `counter.fetch_add(1)`): ~1–30 ns uncontended, growing to 100s of ns under contention as the cache line bounces between cores. The variability is huge: a hot lock-free queue may dominate program time entirely if the cache line is contended across sockets.
- **Erlang actor message send** (process-local, same BEAM node): ~1 µs (1,000 ns) typical. A small message between processes on the same scheduler is roughly that. Cross-node messages add network cost.
- **Go channel send** (unbuffered, between goroutines on the same OS thread): ~100 ns to ~1 µs depending on buffer state and scheduling. A channel send that triggers a goroutine wake-up and rescheduling is roughly comparable to an actor message send.
- **Python `asyncio` `await asyncio.sleep(0)` yield**: ~1 µs in CPython 3.13, growing in 3.13t. The yield itself returns to the event loop, which schedules the next ready task. The cost dominates for any tight inner loop, which is why `await` should not be in tight loops.


The takeaway: atomic operations are 100×–1000× cheaper than user-space message sends, which are themselves 100×–1000× cheaper than syscall-mediated context switches. This is why shared-memory atomics dominate the lowest-latency code (HFT, GPU pipelines) and why message-passing dominates higher-level architectures where each message represents a unit of meaningful work. Picking the wrong cell for your latency budget can produce 1000× slowdowns even though "the code does the same thing."


### Application Problems


**Q1.** Petra, your colleague at Veridian Edge, is choosing a concurrency model for a new Cloudflare Worker that handles 5,000 inbound HTTPS connections per second. Each connection issues 2–3 downstream API calls (HTTPS) and aggregates the responses. Latency budget per request is 50 ms. CPU work per request is &#x3C;1 ms. *We'll see Petra again in Chapters 14 and 20 when discussing Rust's async story.*


Use the 2×2 chart to recommend a cell and a concrete technology, and explain your reasoning in terms of the workload's shape.


Hint
The workload is I/O-bound (most of each 50 ms is spent waiting for the downstream APIs), low CPU per request, high concurrency target. Which cell's strengths match?


**Answer:** This is a textbook case for the cooperative shared-memory cell (Rust + Tokio), or for the cooperative message-passing cell if you prefer a channel-driven design, but specifically *not* for a preemptive thread-per-request model.


Reasoning by the 2×2:


- **CPU per request is &#x3C;1 ms; latency is 50 ms; so ~49 ms is I/O wait.** This is a deeply I/O-bound workload. The cooperative cells are designed for exactly this: many tasks, each mostly waiting. A thread-per-request model would allocate 5,000 OS threads to do mostly nothing, costing 5 GB of stack memory by itself.
- **5,000 connections is well within a cooperative event loop's comfort zone.** Tokio routinely handles tens of thousands of concurrent connections on a single thread.
- **Shared mutable state needs are minimal.** The aggregation of downstream responses is per-request; there is no global writable state to protect. The shared-memory cell's correctness costs do not apply.
- **Cloudflare Workers' isolate model is itself cooperative.** Workers cannot spawn OS threads; the runtime is event-loop-driven. The choice of preemptive cells is not available; the platform forces cooperative.


Concrete recommendation: Rust + Tokio with `async`/`await` for the HTTPS calls (`reqwest` or `hyper`), `tokio::spawn` for the per-request task, and the standard cooperative discipline (no CPU-bound work between awaits; use `tokio::task::spawn_blocking` if any work exceeds ~100 µs). The Send/Sync trait system (Chapter 20) makes any incidental shared state: for example, a connection pool to a downstream API — explicitly safe.


The 2×2 reasoning was: I/O-heavy + low CPU + high concurrency target → cooperative cell wins on memory and concurrency, with little correctness cost because there is no significant shared state.


**Q2.** Hye-jin at Coast Telecom is building a telephony switching system. The system handles 100,000 active phone calls per node, each represented as a state machine that responds to events (call setup, ringing, talking, hang up). Failures must be isolated, if one call's state machine crashes, the other 99,999 must not be affected. The system must run for years without restart.


Use the 2×2 chart to recommend a cell and a concrete technology, and explain in terms of the workload's shape. *Hye-jin is the focus of Chapter 15.*


Hint
"Failure must be isolated" and "run for years without restart" are the headline requirements. Which cell makes failure isolation a first-class property?


**Answer:** This is the canonical case for the message-passing preemptive cell, specifically Erlang or Elixir on the BEAM virtual machine.


Reasoning by the 2×2:


- **"Failure must be isolated to a single call"** is the dominant constraint. Shared-memory systems cannot isolate failures effectively: a corrupted shared structure (a shared call-state map, a shared statistics counter) poisons every thread that touches it. Message-passing systems isolate state to actors; one actor's crash does not affect the others' state, by construction.
- **"100,000 active calls per node"** rules out OS-thread-per-call (300 GB of stacks) and is straightforward for actor systems (BEAM routinely handles millions of processes per node, each at ~2 KB).
- **"Run for years without restart"** demands hot-code reloading, supervisor trees, and the let-it-crash philosophy that Erlang/OTP was designed for. The Joe Armstrong / Carl Hewitt lineage of telecom-grade fault tolerance lives in the message-passing preemptive cell.
- **Preemptive scheduling (not cooperative) is non-negotiable.** A cooperative cell would let one runaway call-handler freeze the runtime, which would freeze every active call. Preemptive guarantees fairness even under pathological code.


Concrete recommendation: Erlang or Elixir, with each call as an OTP `gen_statem` process supervised by a `simple_one_for_one` (or its modern `DynamicSupervisor` equivalent in Elixir) supervisor. Backpressure on call setup is handled by the supervisor's restart strategy combined with admission control at the SIP edge. Clustering across nodes via `libcluster` or `epmd`. Coast Telecom's stack — Elixir + Phoenix + Broadway + OTP + libcluster — is exactly this.


The 2×2 reasoning was: fault isolation requirement → message-passing cell; runaway-resistance requirement → preemptive cell. The intersection is the message-passing preemptive cell, and the mature implementation is the BEAM ecosystem.


**Q3.** Tobias at Continuum Inference is building an LLM inference service. The service runs 4 large LLM forward passes per second on each GPU (each forward pass is GPU-bound, 250 ms wall time). The service must also accept queries, manage queues, log to disk, and respond over HTTP. Each query incurs about 1 ms of CPU work outside the GPU call.


Use the 2×2 chart to recommend an architecture, noting that this workload has *two* very different concurrency needs (GPU-bound and I/O-bound) and may need *two* cells, not one. *Tobias is the focus of Chapter 22 when discussing free-threaded Python.*


Hint
The GPU forward pass is one workload; the HTTP/admin layer is another. They probably want different cells.


**Answer:** This is the case for a *hybrid* architecture using two cells: a cooperative cell for the HTTP/admin layer and a preemptive cell for the GPU workers.


Reasoning by the 2×2:


- **The HTTP/admin layer is I/O-bound** (accepting queries, queueing, logging, responding). 1 ms CPU per query on a single thread can serve thousands of queries per second; the rest of the time is I/O wait. The cooperative cell wins on memory and concurrency: Python asyncio or a Rust Tokio service, taking the typical shape we recommended in Q1.
- **The GPU forward pass is genuinely CPU-and-GPU-bound** (250 ms of dense compute per call). Putting this in a cooperative cell would freeze the event loop for 250 ms per call. The right model is a worker pool of OS-level threads or processes, each of which runs forward passes serially against its assigned GPU. This is the preemptive shared-memory cell, with the wrinkle that the GIL or PyTorch CUDA context management may force certain choices.
- **The two cells communicate via a queue.** The cooperative HTTP layer enqueues inference requests; the preemptive GPU workers dequeue and process them. The queue itself is a message-passing channel between the cells.


Concrete recommendation: Python 3.14t (free-threaded) + Ray for the GPU worker actors + asyncio + uvloop + FastAPI for the HTTP layer + a shared queue (Ray's queue or Redis Streams) between them. The free-threaded build matters because it lets the HTTP layer's threads and the GPU workers' threads share memory efficiently without GIL contention, and Ray's actor model gives clean isolation for the GPU workers (one crashed actor does not bring down the inference cluster).


The 2×2 reasoning was: split the workload by shape. I/O-bound HTTP → cooperative cell; CPU-bound GPU forward pass → preemptive cell. They communicate by message passing. Real systems rarely fit one cell; the chart is a tool for analyzing each subsystem separately and recognizing the seams between them.


### Think Deeper


**Q1.** The four mental models all arose roughly between 1965 and 1980 (Dijkstra on semaphores, Hoare on CSP, Hewitt on actors, the first event-loop systems for terminals). Why do you think the field reinvented itself across roughly the same span of years from four different starting points, and why have the four models persisted rather than one winning?


**Discussion:** Several plausible answers, each interesting.


The first observation is that the four models all addressed *different* concrete problems in the late 1960s and 1970s. Dijkstra's semaphores (1965) were the answer for sharing CPU and I/O resources on a single machine with a small number of cooperating processes: the operating-system problem. Hoare's CSP (1978) emerged from work on programming languages for multi-processor systems where the architects wanted compile-time guarantees about communication patterns. Hewitt's actor model (1973) emerged from AI research and the problem of representing distributed knowledge with no shared substrate. Event loops emerged from interactive terminal systems and graphical user interfaces, where the I/O patterns were too unpredictable for batch-style scheduling. Each model fit its origin problem so well that abandoning it for a "more general" model would have lost the local optimum.


The second observation is that the four problems never went away. Operating systems still share CPU and I/O on single machines (Dijkstra's domain). Distributed systems still need shared-nothing message-passing architectures (Hewitt's domain). High-throughput communication-pattern-driven systems benefit from typed channels with compile-time guarantees (Hoare's domain). And interactive UI / I/O-heavy systems still want event loops (the terminal/GUI domain, now reframed as Node.js / browser / mobile UI). The persistence of all four is the persistence of all four problem shapes.


The third observation, harder to defend rigorously, is that the four models map naturally to four different *cognitive styles*. Some programmers think in terms of state machines and shared variables (the shared-memory style); others think in terms of dataflow and pipelines (the channel style); others in terms of "things that respond to messages" (the actor style); others in terms of "what happens next when an event arrives" (the event-loop style). Languages and frameworks that match a community's cognitive style win in that community, regardless of which model is "technically best" by some objective metric. The four models persist because the four cognitive styles persist.


A synthesis: the four problems each have a natural mental model, and the language ecosystems that grew up around those problems have made the models culturally durable. Even when a language adds support for the other models (Python added asyncio; Java added Loom; C++ added coroutines), the original cultural center of gravity persists. The 2×2 lets us see all four as projections of two underlying axes, but the lived experience of programmers in each community will continue to feel different, that is what culture does.


---

© Socratopia — socratopia.app← PreviousThe Concurrency Promise (Faster) and the Reality (Harder)Next →Memory Models: Strong vs Weak Ordering•*The four models persist because the four problem shapes persist, the four language ecosystems persist, and so do the four cognitive styles — that's just what culture does, and no winner is coming.

Download FreeSocratopia · No reading required · No language barrier