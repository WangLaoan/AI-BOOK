# Chapter 4: The Frame Budget: 16ms for 60fps; What "Spike to 80ms During Save" Reveals


A producer asks you, mid-development: "Why does the game stutter for a fraction of a second every time we save? It's only every five minutes, but players notice." You shrug; saving is supposed to be slow, isn't it? You open the save code. It serializes the entire world state to JSON, gzips it, and writes it to disk. The whole operation takes about 60 milliseconds, all on the main thread. At 60 FPS, that is roughly four frames' worth of work happening inside a single frame's slot.


The player perceives this as a stutter because the frame loop, paced to deliver a new frame every 16.67 ms, suddenly delivers nothing for 80 ms. Four frames are skipped. The player's input does not register, the camera does not move, the world does not advance. Then, snap, the world catches up. The stutter is brief, but on a 60 Hz monitor it is a missed-beat as clear as a stumble in a runner's gait.


This chapter is about the frame budget as a first-class concept. Chapter 1 paced the loop to a target framerate. That target framerate implies a budget: at 60 FPS, every frame has 16.67 ms to do everything it needs to do. Code that overruns the budget produces stutter. Code that consistently overruns the budget produces a slower framerate. The budget is not a marketing aspiration; it is a hard constraint, and the discipline of designing against it is one of the most important skills in shipping a game.


## 4.1 The Symptom: An 80 ms Spike Every Five Minutes


Return to the producer's report. Every five minutes, the game stutters for about 80 ms. The cause, we said, is the save routine running synchronously on the main thread. That much is obvious once we look at the code. But the more interesting question is: **how would we have known to look at the save routine?** Without measurement, "the game stutters" tells you almost nothing. With measurement (a frame-time graph showing 16-16-16-16-80-16-16-16) you can immediately see the spike and the moment it happened, and you can correlate the spike with whatever was going on at that moment.


The chapter's prescription will be in three parts: define the budget, measure against it, and structure code so that long operations either fit within the budget, or run off the main thread, or spread across frames. Each of these is its own substantial discipline; Chapter 22 will return to measurement specifically. This chapter is the architectural setup that makes those disciplines coherent.


### Definition: Frame Budget


The **frame budget** for a target framerate is the wall-clock time available to do all the work of one frame. At 60 FPS, the budget is 1000 ms / 60 = **16.67 ms**. At 30 FPS, **33.33 ms**. At 120 FPS, **8.33 ms**. At 240 FPS, **4.17 ms**.


The budget covers everything that happens in the frame: input, simulation (possibly multiple ticks per the Chapter 2 accumulator), rendering, audio mixing, and any other per-frame work. If the sum exceeds the budget, the frame is late, and the player perceives stutter.


In plain language: the frame budget is the answer to "how much time do I have, per frame, to do all of my work?" It is the unit currency of game performance.


## 4.2 The Diagnosis: Categories of Per-Frame Work


The frame budget is not a single pot of time. It is several sub-budgets, each constrained differently.


**Must-fit-this-frame** work: simulation, rendering, input handling, audio mixing. Whatever the player can feel (physics, animations, audio crossfades) must execute every frame, on time, every time. There is no postponing it.


**Can-spread-across-frames** work: pathfinding for a unit that won't move for another second; precomputing visibility for the next room; uploading newly streamed assets to the GPU; running expensive AI deliberation. The work has to finish eventually, but not in any one frame. Spreading it across several frames keeps each frame under budget.


**Should-run-off-main-thread** work: saving, loading, network I/O, audio file decoding, asset loading from disk. These take much longer than a frame budget and are wasteful to spread across frames (the spread is still on the main thread, eating budget every frame). Better to put them on a worker thread and let the main thread continue.


**Doesn't-need-to-run-at-all** work: dead code, redundant recomputation, debug spew left in shipping builds. Frame budget is the lens that exposes this: every millisecond of waste is a millisecond that some real feature could have used.


The diagnostic move is to classify every piece of code into one of these categories. The save routine in §4.1 is "should run off main thread," but it is currently being executed as "must fit this frame," and the budget cannot absorb 60 ms in a 16.67 ms slot. Hence the spike.


## 4.3 The Prescription: Budget-Conscious Architecture


The prescription has three pillars.


**Pillar 1: Measure the budget.** Show the frame time, every frame, somewhere visible during development. The simplest implementation is a number in the corner of the screen. A better implementation is a 60-frame rolling graph that shows spikes. Even better is a categorized graph: how much of each frame went to simulation vs. rendering vs. audio. Without measurement, the budget is an aspiration. With measurement, the budget is a tool. Chapter 22 will dig into this in depth.


**Pillar 2: Classify the work.** For each significant piece of code, decide which of the four categories it belongs to. Document the decision. The simulation update of player physics is must-fit-this-frame. The save routine is should-run-off-main-thread. The pathfinding for an enemy in the next room is can-spread-across-frames. The legacy "draw the entire world to a debug texture every frame even though we never display it" routine is doesn't-need-to-run-at-all.


**Pillar 3: Structure the code to enforce the classification.** Long operations should not live in the main loop. Spread-able operations should have a way to yield. Background operations should run on a worker thread. The classification informs the shape of the code; in mature codebases it is also enforced via code-review conventions and directory structure (long operations live behind a `LongOperation` base, or in a `background/` directory that the main-loop code is forbidden to call into synchronously).


A spread-able operation might look like this in pseudocode. We use a breadth-first search as the example because it is the simplest correct shape; a real game would use A* with a priority queue and a heuristic, but the *control structure* of "advance the search a little, then yield" is identical.


```
class IncrementalBFS:
    def __init__(self, start, goal):
        self.start = start
        self.goal = goal
        self.frontier = deque([start])
        self.visited = {start}
        self.parent = {start: None}      # for reconstructing the path
        self.done = False
        self.result = None

    def step(self, max_work):
        # Spend up to max_work units of work (one unit = one neighbor expansion),
        # then yield. The caller invokes step() once per frame.
        work_done = 0
        while self.frontier and work_done &#x3C; max_work:
            current = self.frontier.popleft()
            if current == self.goal:
                self.done = True
                self.result = self._reconstruct_path()
                return
            for neighbor in neighbors_of(current):
                if neighbor in self.visited:
                    continue
                self.visited.add(neighbor)
                self.parent[neighbor] = current
                self.frontier.append(neighbor)
                work_done += 1                # one expansion = one unit
                if work_done >= max_work:
                    break                     # respect the budget mid-expansion
        if not self.frontier and not self.done:
            self.done = True
            self.result = None                # no path
```


The pathfinder processes a bounded amount of work each frame (`max_work`) and yields. The caller (in `update_world`) invokes `step(50)` once per frame. The pathfinder may take many frames to finish; that is fine, because the unit isn't moving yet. The frame budget is preserved: 50 neighbor expansions per frame is a small cost, and an expensive pathfinding query no longer threatens the budget. Two implementation details worth noting: the work counter increments per *neighbor expansion*, not per popped node — a node with 1,000 neighbors otherwise hides 1,000 units of work behind a single "node processed" tick. And the visited-set is populated on push (when we first see a node), not on pop, which is correct for a cost-blind BFS but would be wrong if you ever added per-edge costs (Dijkstra/A*). The standard fix in a cost-aware version is to mark "closed" on pop and allow re-opening from a cheaper path.


A background operation — the save routine — might look like this:


```
def save_async(world_state, path):
    snapshot = serialize_to_bytes(world_state)    # main thread, fast
    spawn_worker_thread(lambda: write_to_disk(path, gzip(snapshot)))
    return  # main thread continues immediately
```


The main thread does the small, deterministic part (taking a snapshot of the world state to bytes). The worker thread does the long, I/O-bound part (gzipping and writing to disk). The frame budget loses only the snapshot time, which is typically a few milliseconds for a small game and can be itself spread across frames if needed.


The pattern of "split a long operation into a small synchronous part and a large asynchronous part" is one of the most common architectural moves in shipping games. We will return to it.


### What the player perceives


A frame budget violation manifests as one of three perceptions:


- **Stutter**: a single late frame, perceived as a brief hitch. Caused by a single overrun.
- **Lag**: a sequence of late frames, perceived as the game running in slow motion. Caused by consistent overruns.
- **Drop in framerate**: a sustained lower framerate, perceived as choppiness. Caused by an ongoing budget exceedance that the system has accommodated by reducing the target framerate (vsync at 30 instead of 60, for example).


Each manifests differently and demands a different diagnostic move. Stutters point to a one-time event (save, asset load, garbage collection); lag points to a continuous overrun (too many entities, too much simulation work per tick); framerate drops point to a sustained budget mismatch (hardware can't keep up with the target).


### What the player feels


A note worth making explicit, because the rest of the chapter discusses budget in millisecond terms: the player does not perceive milliseconds, they perceive **trust in the controller**. A 16.67 ms frame at 60 FPS feels tight and immediate; a 33 ms frame feels noticeably softer; a 50 ms frame feels like the controller is "vague" — the player's input doesn't land where they expected. A *single* 80 ms spike feels like the game lurched. The player rarely complains about "ms"; they say "the game feels off," or stop playing, or write a review about "weird controls." The frame budget is, from this side of the screen, the budget for the controller feeling responsive. Every architectural pattern in Layer IV ultimately serves this one perception.


## 4.4 The Budget As a Decision Tool


Beyond measurement, the budget is a tool for **deciding what to optimize**.


Suppose you have a frame that costs 18 ms (slightly over the 16.67 ms budget at 60 FPS). The 18 ms decomposes as: 10 ms simulation, 6 ms rendering, 1 ms audio, 1 ms other. Where do you spend your optimization effort?


The naive answer is "make the simulation faster," because it is the biggest slice. The budget-conscious answer asks: **which slice has the lowest reduction cost per millisecond?** Maybe the rendering can drop a 4 ms post-process effect that nobody noticed, saving 4 ms cheaply. Maybe the simulation has 10 ms of unavoidable physics that cannot be reduced without rewriting the engine. The budget tells you where to look; the cost-of-optimization tells you where to *act*. Skipping the second question is one of the most common patterns in over-engineered codebases: hours spent shaving 0.5 ms off something while a 4 ms cheap win sits unnoticed.


Chapter 22 will return to this. The summary form: **optimization is a scientific method: measure, hypothesize, fix, re-measure, applied within a budget that you have explicitly chosen.**


## 4.5 The Spike of Death: Garbage Collection


There is a special category of frame-budget violation worth calling out, because it is invisible until it isn't and because the fix is partly architectural. In games that run on garbage-collected runtimes (C#, Java, JavaScript), the garbage collector occasionally pauses the entire main thread to reclaim memory. Pause length depends on the GC implementation and the amount of garbage to collect, ranging from a few milliseconds in well-tuned modern incremental collectors (Unity's incremental GC since 2019; .NET's modern server GC; V8's Orinoco) to tens or, in older or poorly-tuned configurations, hundreds of milliseconds. (Lua's GC is an incremental mark-and-sweep collector — independent of LuaJIT's *trace JIT* compilation, which is a different mechanism that operates on bytecode rather than the heap — and its pauses are typically shorter and more even, which is one reason Lua became popular as an embedded game-scripting language; the discipline below still applies.)


A 50 ms GC pause is a 3-frame stutter at 60 FPS. If you have one of these every few seconds, your game feels choppy and your players notice, even if they can't articulate why.


The architectural fix is **avoid generating garbage in the per-frame hot path**. The patterns that achieve this (object pooling, Chapter 18; pre-allocation; value types instead of reference types where possible) are the subjects of Layer IV. For now, recognize that GC pauses are a frame-budget concern and that the only durable fix is to not produce garbage. Other "fixes" (calling the GC manually, tuning generations) are local mitigations; they reduce but do not eliminate the problem.


In non-GC runtimes (C++, Rust), the equivalent issue is **allocator pressure**: calling `malloc`/`free` (or `new`/`delete`) in the per-frame hot path can produce unpredictable spikes, especially under fragmentation. The architectural fix is the same: don't allocate in the hot path. Layer IV's chapter on object pooling addresses both cases.


### Common Misconception


A reader sometimes concludes: "Garbage collection is fundamentally incompatible with games." This is too strong. Many shipped games run on garbage-collected runtimes (Unity's C#, Godot's GDScript, many web games in JavaScript). The discipline is: **don't allocate in the hot path**, and design the rest of the architecture to make that discipline possible. Pre-allocate pools, reuse objects, use value types for vectors and other small data, profile to confirm. The garbage collector is a tool that misbehaves only when fed poorly.


## 4.6 The Budget Across Hardware


The frame budget is per-target-framerate, and the target framerate depends on the player's hardware. A game that targets 60 FPS on a desktop may target 30 FPS on a mobile device, doubling the budget to 33 ms but halving how often each frame produces visible motion.


A well-designed game makes the target framerate a runtime decision based on capabilities. On the desktop, aim for 60. On the high-refresh laptop, aim for 144. On older mobile devices, fall back to 30. (Don't aim lower than 30 for a real-time game; film's 24 FPS works because each frame carries motion blur, while a game's frames are crisp snapshots that read as a slideshow.) The architecture supports this when **all the work is parameterized by `SIM_DT` and the budget**: if you double the budget, you can afford more per frame, but you don't *have* to. The game still works correctly at any framerate within reason.


Achieving this requires designing per the disciplines of Chapter 2 (fixed timestep simulation independent of render rate) and Chapter 3 (phase discipline). Layered together, these chapters give you a game that can target whatever framerate the hardware can sustain, with the same architectural code underneath.


## 4.7 The Platformer Spine Project: Chapter 4 State


At the end of Chapter 4, the platformer has:


- A frame-time graph visible in the top corner during development, with a thin red line at 16.67 ms.
- The save routine split into a small synchronous "snapshot" step and a worker-thread "write to disk" step. The 80 ms stutter is gone; saves still take about 60 ms total but the main thread sees only a 2 ms snapshot cost.
- Pathfinding refactored into the `IncrementalPathfinder` pattern; long queries spread across frames.
- One legacy "draw the entire world to a debug texture every frame even though we never display it" was found and deleted, recovering 3 ms per frame.


## 4.8 Exercises


### Concept Check


**Q1.** What is the frame budget at a target framerate of 120 FPS? At 144 FPS?


Hint
The budget is 1000 ms divided by the target framerate.


**Answer:** At 120 FPS, the budget is 1000 / 120 = **8.33 ms** per frame. At 144 FPS, the budget is 1000 / 144 ≈ **6.94 ms** per frame. Notice that the higher framerate halves the budget compared to 60 FPS; the same workload that fits comfortably in 16.67 ms may not fit in 6.94 ms.


**Q2.** Classify each of the following pieces of game code into one of the four categories from §4.2 (must-fit-this-frame / can-spread-across-frames / should-run-off-main-thread / doesn't-need-to-run-at-all):


(a) Updating the player's screen position based on input.
(b) Generating a procedural mesh for a level the player will enter in 30 seconds.
(c) Saving the player's progress to disk.
(d) An old debug routine that scans every entity in the world to log a duplicate of what the renderer is already drawing.


Hint
The criterion is: does the player feel it immediately if this work is delayed?


**Answer:** (a) Must-fit-this-frame: the player's input feedback must happen every frame. (b) Can-spread-across-frames: the work has to finish before the player arrives, but not in any one frame. Generate it incrementally. (c) Should-run-off-main-thread: saving is I/O-bound and can run on a worker thread; the main thread just does a fast snapshot. (d) Doesn't-need-to-run-at-all: debug logging of redundant info is pure waste in a shipping build. Delete it.


**Q3.** Explain why a 50 ms GC pause is a frame-budget concern even if it only happens "once in a while."


Hint
What does the player see during a 50 ms pause?


**Answer:** A 50 ms pause is roughly three frames of nothing at 60 FPS. The screen freezes for three frames, input is not processed for three frames, the world does not advance for three frames. The player perceives this as a stutter, a missed beat in the otherwise smooth motion. "Once in a while" matters less than the player thinks, because the missed beats accumulate in the player's memory of "this game stutters." A game that stutters every 10 seconds feels choppy even if the average frame rate is perfect. The frame budget is per-frame, not per-average; spikes count more than peaks. Therefore GC pauses, even infrequent ones, are budget violations and need to be addressed (typically by reducing allocations in the hot path so the GC has less to do).


### Application Problems


**Q1.** [platformer] During level design, the platformer's level loader takes 800 ms to load a new level (parse JSON, instantiate entities, spawn enemies, etc.). The current implementation does it all in one frame on the main thread, blocking the screen for ~50 frames. The producer wants smooth loading transitions. Sketch a redesign using the categories from §4.2.


Hint
The work is too long to spread evenly across frames (50 frames of "you can play during loading" is awkward), but parts of it can be off-thread.


**Answer:** Split the load into three phases. (1) Off-thread (worker thread): parse the level JSON file (~400 ms of work, all CPU-bound, no game-state mutation). The worker returns parsed data structures. (2) Spread-across-frames (main thread, incremental): instantiate entities and add them to the world, in batches of perhaps 100 entities per frame, with each frame's work bounded to ~8 ms (half the budget). For a level with 5000 entities, this is ~50 frames of work at 100 per frame, or ~1 second of gradual instantiation. (3) Final-frame snap (main thread): once all entities are in, swap the active level pointer atomically and start the level. During phases (1) and (2), show a loading screen or animate the transition; the previous level is still running, so the screen is live. Total wall time: ~1.4 seconds (400 ms parse + 1 second instantiate), but no frame stutters; every frame stays under budget. This is the standard architecture for "seamless" loading in shipped games.


**Q2.** Your team adds a new feature: when the player presses a button, the game does a full-world physics rewind to show what just happened in slow motion. The physics rewind takes about 400 ms of CPU work. Where in your frame architecture does this go? Why?


Hint
Is the work bounded? Is it deterministic? Does the player need to interact during it?


**Answer:** This is **can-spread-across-frames**, but with a twist: the player presses the button and expects to see the rewind start within a frame or two — so the entire 400 ms cannot be spent before showing anything. The right architecture: split the rewind into chunks of perhaps 10 ms each (a half-frame budget), and process one chunk per frame, advancing the visible rewind by one chunk's worth. The player sees the rewind start within one frame and progressing visibly. Total wall time: ~40 frames (~0.7 seconds at 60 FPS), which is fine for a "slow motion" feel. The architecture is "incremental computation that doubles as the visible animation." This is *not* should-run-off-main-thread, because the player needs to see the result and possibly interrupt. Off-thread work makes sense for I/O or for work whose results matter later; here, the work *is* the user-visible event, and so it must happen in the main thread, spread across frames. (Distinguish this from **rollback netcode** in Chapter 27, which also re-simulates from a recorded state but must produce its result *this* frame, not over forty: shipping rollback engines like GGPO bound the per-frame re-simulate work to ~16 ms and cap how many ticks can be replayed per real frame. The two designs share the mechanic — re-simulate from a snapshot — but differ in whose schedule the result has to meet.)


**Q3.** Imagine a console-style platformer that runs at 60 FPS on a desktop and 30 FPS on a mobile device. A designer asks: "Can we have twice as many particle effects on the desktop because there's twice the budget?" Diagnose this question. Is the proposal right, wrong, or both?


Hint
The 30 FPS mobile budget is 33 ms per frame; the 60 FPS desktop budget is 16.67 ms per frame.


**Answer:** The proposal is **inverted**. The 30 FPS mobile has *more* wall-clock time per frame (33 ms vs 16.67 ms), not less. But mobile hardware delivers fewer CPU cycles per millisecond and fewer GPU ops per millisecond than a desktop, so the *useful work* per frame is platform-specific, not a simple function of frame budget. "More wall-clock per frame" does not translate to "more particles per frame" — it just means more wall-clock to spend whatever throughput the hardware actually has. The right approach is profile-based: measure how many particles each platform can sustain at its target framerate, set the cap per platform, and let the designer specify "max particles" rather than "fixed multiplier from one to the other." The designer's intuition (more budget = more effects) is the right idea pointed in the wrong direction; the right execution is platform-specific tuning informed by measurement.


### Think Deeper


**Q1.** The chapter introduces "spread-across-frames" as a way to make long work fit within a budget. What kinds of work *don't* spread well, and why?


**Discussion:** Three families of work spread poorly. **First**, work whose internal state is hard to checkpoint. A pathfinding algorithm with a clean open-set/closed-set structure spreads easily: pause anytime, resume anytime. A heavily recursive algorithm with a deep stack does not; you'd have to manually convert it to an iterative form that can save and restore its state across frames. **Second**, work whose intermediate results are visible to the player. A physics solve that produces a half-finished collision response should not be observable mid-spread; either it finishes this frame or it does not happen yet. **Third**, work that has tight latency requirements. If the player has just clicked "fire weapon," the result needs to be computed in time for this frame's render — spreading the bullet trajectory across multiple frames would feel like input lag. So: pathfinding, AI deliberation, and visibility precomputation spread well. Physics solves, input-response computation, and any operation that produces partial state spread poorly and should either fit-this-frame or off-thread.


**Q2.** The chapter mentions that GC pauses are a frame-budget concern. Suppose your game is in C++ (no GC) and you've eliminated all per-frame allocations. Are you safe from spike-of-death-style stutters? What other sources of unpredictable spikes might still exist?


**Discussion:** No, you're not safe. Other sources of unpredictable spikes include: **OS thread scheduling** (your main thread can be preempted by another process for milliseconds); **disk I/O even in "fast" cases** (an SSD read that hits cold cache can take 50 ms); **GPU stalls** (if a shader compile happens mid-frame, the main thread can wait dozens of milliseconds); **page faults** (touching memory that has been paged out can take milliseconds); **cache misses cascading** (a normally-fast operation can take 10x longer if its data is suddenly out of cache); **DLL/dylib loading** (loading a plugin lazily mid-frame); **logging to disk** (buffered logs that flush at unexpected moments). The C++ developer has more *control* over these than the GC'd developer (you can choose when to load assets, where to allocate, when to compile shaders) but you cannot eliminate them entirely. The discipline is the same: measure (Chapter 22), find spikes, eliminate the cause one at a time. "No GC" is a starting position, not a guarantee.


**Q3.** Consider a game where the frame budget is *almost* met: every frame averages 16 ms with occasional 20 ms spikes. The game runs at 50-60 FPS in practice. Two engineers argue: one says "let's optimize the average to 12 ms so the spikes still fit"; the other says "let's optimize the spikes themselves." Which is the right architectural move?


**Discussion:** The right move depends on what causes the spikes. **If the spikes are systemic** (every 20 ms frame has the same root cause, e.g., specific entity types triggering extra work) then optimize the spikes by addressing the root cause. The average will improve as a side effect. **If the spikes are individual events** (distinct one-time events at unpredictable moments: asset loads, GC, network packets) then optimizing the average is futile because the spikes are independent of the average load; you must address each spike separately. **If both**, then the right move is to fix the systemic causes first (high reward), then the individual events (longer tail). The general principle: **a 16 ms frame with 20 ms spikes is a game with two performance characteristics, not one.** Optimizing the average without addressing the spikes leaves the player still perceiving stutter. Optimizing the spikes is the more direct path to a smooth-feeling game. Chapter 22 will return to this with diagnostic technique: frame-time histograms (not just averages) are the right way to see the two characteristics separately.


## Chapter Summary


The frame budget is the wall-clock time per frame at a target framerate. At 60 FPS, it is 16.67 ms; at 30 FPS, 33.33 ms; at 144 FPS, 6.94 ms. Code that fits within the budget produces smooth play. Code that overruns produces stutter, lag, or framerate drops, each of which has a different feel to the player.


Per-frame work falls into four categories: must-fit-this-frame, can-spread-across-frames, should-run-off-main-thread, and doesn't-need-to-run-at-all. The architectural discipline is to classify every significant piece of code and then structure it according to its classification. Long synchronous work on the main thread is the most common budget violator and is fixable in two ways: spreading the work across frames (for CPU-bound work that can be paused) or offloading it to a worker thread (for I/O-bound work).


Garbage collection and allocator pressure are special-case budget violators that require their own discipline: don't allocate in the hot path. Layer IV will return to this with specific patterns.


The budget is also a decision tool. When optimizing, the question is not "what is the slowest part of the frame?" but "what is the cheapest improvement per millisecond saved?" Chapter 22 will develop this into a scientific-method approach to optimization.


With Chapter 4 in hand, we have the four pieces of the heart: the loop (Ch 1), the simulation step (Ch 2), the phase discipline (Ch 3), and the budget (Ch 4). The next chapter, the last of Layer I, will look at the **shape of program flow** at the highest level: state machines as the spine that organizes which loop subsystems are active at each moment.

© Socratopia — socratopia.app← PreviousUpdate and Render as Two Phases: The Symptom of "Tearing" and What Decoupling Them BuysNext →The Game State Machine as Spine: The Symptom of "Menu Music Plays During Combat Sometimes"•*Next chapter closes the heart and pivots to the spine — how an explicit state machine kills the menu-music-leaking-into-combat bug for good. Want to step from rhythm to structure together?

Download FreeSocratopia · No reading required · No language barrier