# Chapter 3: Update and Render as Two Phases: The Symptom of "Tearing" and What Decoupling Them Buys


A new tester on a different team plays your platformer through a screen-capture overlay and sends a clip. In the clip, during the camera transition between the world map and the combat scene, half the screen briefly shows the world map at the top and the combat backdrop at the bottom, with a clean horizontal seam where they meet. The seam holds for a single frame, then resolves. The tester writes: "**Tearing?** I thought we fixed that with vsync."


You did fix vsync. The seam is not GPU tearing. It is something worse, because GPU tearing is well understood and has well-known fixes, while what you are looking at is a **logical** tearing inside the game: half the world has been updated to the new scene, and the other half has not, and the renderer drew both halves at the same moment.


This chapter is about why that bug happens, what it tells us about the relationship between updating and rendering, and how to formalize that relationship into two distinct phases. Chapter 1 paced the loop. Chapter 2 made the simulation step deterministically. This chapter addresses the next disease: even with both fixes, update and render can interfere with each other in subtle ways unless their interface is clean.


## 3.1 The Symptom: Logical Tearing at the Scene Boundary


Consider how a naive `update_world` function might handle the transition from world map to combat. It walks the entity list, changing each entity's "scene" property and reassigning its position. At some point partway through this loop, it asks "should I render now?", and if the answer is yes, the renderer walks the entity list and draws each entity at its current position. Half the entities have been moved; the other half have not. The frame on screen is a hybrid that never represented a real state of the world.


This is **logical tearing**. The renderer drew an inconsistent snapshot because the update was mid-flight. The fix is structural: updates and renders must not interleave. They must be two distinct, atomic phases. Either the update has completed and the renderer is looking at a fully-updated state, or the update has not started and the renderer is looking at a fully-previous state. Half-state is never permitted.


This sounds obvious when stated. It is not always obvious in practice, because game code grows organically, and "let me just call render here to debug something" or "let me update one entity inside the render loop because we needed its bounding box anyway" are tempting shortcuts that, accumulated, produce exactly the symptom above.


### Definition: Phase


A **phase** is a delimited interval of execution during which a specific kind of work happens and other kinds do not. The game loop is structured into phases (input, update, render) that run one at a time, in order, with no interleaving.


In plain language: a phase is "right now we're doing one thing, and we'll finish before we do the next." Phases are *temporal* boundaries; they are how a program asserts atomicity over a sequence of operations.


The naive loop of Chapter 1 already implied phases (`handle_input`, `update_world`, `render_world` called in order). The question is whether the implementation **enforces** the phase boundary or merely *suggests* it.


## 3.2 The Diagnosis: Phase Discipline Is a Property of Your Code, Not Just Your Loop


The loop calls update and then render in order. That is the easy part. The hard part is: **nothing inside `update_world` may call into render code**, and **nothing inside `render_world` may modify simulation state**. Once you allow even one violation of either rule, the boundary erodes.


Concrete examples of phase-boundary violations:


- **Render calling into update.** A renderer that "lazily computes" an animation frame by advancing the animation if the time has changed. Subtle: from the renderer's point of view, it's just reading an animation; from the architecture's point of view, the renderer is now mutating simulation state.
- **Update calling into render.** An update routine that, on a state change, calls `render_world` once "to update the screen immediately." This is common in editor tools and bleeds into game code via copy-paste.
- **Update reading from rendered state.** Update logic that asks "is this entity currently visible on screen?" and changes behavior based on the answer. This makes update depend on the renderer's output, which makes the order matter, which entangles them.
- **Shared mutable state with no phase ownership.** Both update and render write to the same field on an entity, and neither documents who owns it. Reads and writes happen in arbitrary order. This is the worst case because it's invisible until it goes wrong.


Each of these violations has the same architectural consequence: the **read/write set** of update and render overlap in a way that breaks atomicity. To fix the symptom we need to make those sets disjoint.


## 3.3 The Prescription: Two-Phase Discipline with a Read/Write Contract


The prescription has two parts.


**Part one: a strict ordering.** The loop only calls update once, then render once, per frame (or, with the Chapter 2 accumulator, may call update multiple times before render). No code in update may invoke render. No code in render may invoke update. This is enforceable by code review and by file-organization conventions (update code lives in `simulation/`, render code lives in `render/`, and the directory boundary is checked).


**Part two: a read/write contract for state.** Every piece of game state falls into one of four categories:


- **Simulation-owned, never read by render.** Internal AI state, pathfinding work buffers, server-only bookkeeping. Update writes; render does not touch.
- **Simulation-owned, read by render.** Entity positions, animation state, velocities used for motion blur. Update writes; render reads (only). The pattern is "publish then read," and the cleanest implementation is to *copy* the value at phase transition rather than letting render reach into the simulation's live state.
- **Render-owned, never read by simulation.** Camera state, post-process settings, GPU-side buffers. Render writes; update does not touch.
- **Render-owned, read by simulation.** Rare and almost always wrong. The clearest legitimate case is **GPU readback for screen-space picking**: the simulation needs to know which entity is under the mouse cursor, and the cheapest way to know is to sample the renderer's depth or ID buffer. When this category appears, it must be explicitly documented as a deliberate carve-out; otherwise, it's a smell.


Code that knows what category each field is in writes itself naturally. Code that does not know mixes responsibilities until the symptom of §3.1 emerges.


Here is what this looks like in pseudocode, in the simplest form:


```
class Entity:
    # Simulation-owned, read by render
    position: Vec2
    previous_position: Vec2     # for Chapter 2 interpolation
    sprite_index: int

    # Simulation-owned, never read by render
    ai_target: Vec2
    pathfinding_work_buffer: list

    # Render-owned, never read by simulation
    last_drawn_frame: int        # debug only
```


The convention pays its rent at code review time. Every change to `Entity` raises a question: which category is this field in? Often the answer is obvious. When it is not, the field is probably in the wrong category, and the discussion produces a better design.


### Snapshot at the phase boundary


A stricter version of part two is to snapshot the simulation state into a render-only structure at the phase boundary. The simulation writes to a "simulation state" object during update. At the end of update, the loop copies the relevant fields into a "render state" object. The renderer reads only from the "render state" object.


```
def frame():
    update_world(SIM_DT)
    snapshot_render_state(simulation_state, render_state)
    render_world(render_state, alpha)
```


This is overkill for small games. It is essential for large ones, especially ones that run rendering on a separate thread (which we will mention briefly in §3.5). The snapshot is the formal expression of the read/write contract.


Notice the relationship to Chapter 2's interpolation. There, we said the renderer interpolates between `previous_position` and `current_position`. The snapshot version of that is: at update boundary, copy `current_position` into `previous_position` and overwrite `current_position` with the new value. The renderer reads both. Update writes both, but only at the phase boundary. Reading and writing never overlap.


## 3.4 What Phase Discipline Buys You


You might wonder if all this is worth the trouble. The platformer in §3.1 had one tearing bug; can't we just fix the scene-transition code?


You can, and you will, but the deeper payoff is structural. Phase discipline opens up several capabilities at once.


**Multithreaded rendering becomes possible.** If update and render share state in a free-for-all, you cannot put them on separate threads without locking everywhere. If update writes to a snapshot and render reads from it, you can let render run on a separate thread that reads the snapshot once, while update runs ahead on the main thread. This is how most modern engines achieve their advertised framerates: the work is parallelized across phases.


**Interpolation works correctly.** Chapter 2's `alpha` interpolation requires that render reads `previous_position` and `current_position` *consistently*. If update is mid-flight, you might read a stale `previous_position` and a freshly-updated `current_position` for the same entity, producing visual artifacts even worse than tearing.


**Determinism is preserved.** Many sources of nondeterminism are hidden coupling between update and render. If render reads simulation state and the read order varies frame to frame, and that read order is observable by the simulation, you have a hidden source of nondeterminism. Phase discipline cuts this off.


**Debugging is tractable.** When something goes wrong in render, you know it is a render bug, because render cannot mutate simulation state. When something goes wrong in simulation, you know render did not cause it. The blame space is smaller.


### Common Misconception


"Phase discipline means using two threads." It does not. Most games have one thread and still benefit enormously from phase discipline; the discipline is about read/write contracts, not about parallelism. Adding threads on top of phase discipline is much easier than adding threads to phase-undisciplined code, but it is not the same thing.


A related misconception: "Phase discipline means duplicating all state." It does not. The simulation can keep one copy of state; the renderer can read it. The discipline is that the *read* happens only during the render phase and the *write* happens only during the update phase. Snapshots (a literal second copy) are an optional refinement that becomes mandatory only for threaded rendering or for very large games with strict atomicity requirements.


## 3.5 Threaded Rendering: A Brief Sketch


Modern engines often run rendering on a thread separate from the main update thread. The pattern looks like:


```
# Main thread:
while game_is_running:
    update_world(SIM_DT)
    snapshot_render_state(simulation_state, render_state_buffer[next])
    submit_to_render_thread(render_state_buffer[next])
    next = (next + 1) % 2

# Render thread:
while game_is_running:
    state = await_next_render_state()
    draw(state)
```


The main thread updates and snapshots; the render thread reads the snapshot and draws. Two snapshot buffers (a double buffer; see Chapter 19) let the main thread prepare frame N+1 while the render thread is still drawing frame N. The result is genuine parallelism in the *steady state*: a 16 ms update plus a 16 ms render that overlap deliver a 16 ms frame, not a 32 ms one. The trade-off is one extra frame of input-to-photon latency: the input handled this frame is rendered the next frame, so a 16.67 ms / 60 Hz game pays ~16.67 ms more end-to-end latency for the throughput win. For most games this is invisible; for competitive shooters it is a serious tax, which is why some twitchy multiplayer titles deliberately *do not* threaded-render.


This is sketched here, not taught. The mechanics (synchronization primitives, GPU command-buffer submission, the actual barrier between threads) are heavily engine-specific. The architectural point is that it is possible **only because phase discipline made the read/write boundary explicit**. Engine programmers who add multithreaded rendering to a game that lacked phase discipline spend months hunting "occasional weird flicker" bugs that are actually phase-boundary violations.


In a Unity codebase, the equivalent of phase discipline is the separation of `FixedUpdate` (fixed-timestep simulation) from `Update` / `LateUpdate` (per-render-frame work for things like camera follow), with the renderer driven afterward off the resulting state. In an Unreal codebase, the separation is between the game thread, a task-graph fan-out of worker threads (animation, particles, physics), the rendering thread that builds draw lists, and the RHI (render hardware interface) thread that submits commands to the GPU driver. In a Godot codebase, the separation is between `_physics_process` (fixed timestep) and `_process` (variable timestep), with the RenderingServer driving the renderer (in Godot 4 the default is single-threaded rendering; a threaded mode is available via the project setting `rendering/driver/threads/thread_model`). Different engines, same architectural insight.


## 3.6 What This Costs


Phase discipline costs:


- **More careful design of state ownership.** Each field on each game object needs a clear answer to "who writes this and when?"
- **A bit more code in transitions.** Snapshotting state at the phase boundary costs CPU, especially for large entity counts.
- **Discipline at code-review time.** "Why is this render-side code calling into the AI?" must be a question someone asks. The convention is enforced socially; the compiler is not always your friend.


The dividend: tearing bugs disappear, threaded rendering becomes feasible, interpolation works, and the codebase is much easier to reason about for new contributors.


## 3.7 The Platformer Spine Project: Chapter 3 State


At the end of Chapter 3, the platformer has:


- A clean `update_world(SIM_DT)` and `render_world(alpha)` separation.
- Every `Entity` field documented as simulation-owned-read-by-render, simulation-only, or render-only.
- The scene-transition logical-tearing bug is fixed: scene transitions happen entirely inside `update_world`, and the renderer sees either the old scene or the new scene, never a hybrid.
- One pending refactor: the animation system still has render-side advancement code, which violates the rule. We've marked it but not fixed it; Chapter 5's state-machine treatment of animation states will give us the right home for the fix.


## 3.8 Exercises


### Concept Check


**Q1.** Define "logical tearing" in one sentence and contrast it with GPU tearing.


Hint
GPU tearing is a hardware/display issue; logical tearing is in your code.


**Answer:** Logical tearing is a single rendered frame that depicts a state of the world that never coherently existed: half the world has been updated, the other half has not, and the renderer drew the mixed result. GPU tearing, by contrast, is a single rendered frame that depicts a coherent simulation state but shows multiple rendered frames at once because the display was mid-refresh when the GPU swapped buffers. GPU tearing is fixed by vsync or adaptive sync; logical tearing is fixed by phase discipline in the game's code.


**Q2.** State the four categories in the read/write contract of §3.3, and give one example of each.


Hint
The categories are about who writes and who reads each field of game state.


**Answer:** **Simulation-owned, never read by render**: internal pathfinding work buffer, only the AI uses it. **Simulation-owned, read by render**: entity position; update writes it, render reads it to draw the sprite. **Render-owned, never read by simulation**: the GPU's current depth buffer, only the renderer uses it. **Render-owned, read by simulation**: rare and suspect; the cleanest legitimate example is GPU readback for screen-space picking, where the simulation samples the depth or ID buffer to learn which entity is under the mouse cursor. The discipline is to keep this fourth category as empty as possible — every entry should be a deliberate carve-out, not an accident.


**Q3.** Why is calling `render_world` from inside `update_world` ("just to update the screen quickly") a phase-discipline violation, even when it appears to work?


Hint
What state is the world in at the moment the inner `render_world` call happens?


**Answer:** At the moment of the inner `render_world` call, `update_world` is partway through its work. Some entities have been updated to their new state; others have not. The inner render captures this partial state into a frame the player sees. If the player observes any of the not-yet-updated entities, they see them in their previous state; if they observe any of the already-updated entities, they see them in their new state. The frame is a mix. Even if the visible bug doesn't manifest in this particular case, the architectural rule has been broken, and future readers of the code will replicate the shortcut elsewhere, where it does manifest. Phase discipline is a property of the architecture, not of any one call site.


### Application Problems


**Q1.** [platformer] An animation programmer has written this code, intending to update sprite animations smoothly between simulation ticks:


```
def render_entity(entity, alpha):
    if entity.animation_frame_advance_time + entity.animation_dt &#x3C;= current_render_time():
        entity.animation_frame += 1
        entity.animation_frame_advance_time = current_render_time()
    draw_sprite(entity.sprite[entity.animation_frame], entity.position)
```


Diagnose what is wrong, in terms of phase discipline. What goes wrong in practice, and how would you fix it?


Hint
The renderer is mutating `entity.animation_frame`. That's the violation. What downstream features will break?


**Answer:** The renderer is mutating simulation-side state: `entity.animation_frame` is being incremented inside `render_entity`. This is a render-into-update violation. Concretely, three things break. First, **the animation rate becomes coupled to the render rate**: a 60 Hz display advances animation at a different speed than a 240 Hz display. Second, **replays break**: replaying the input log produces simulation states that don't match the original, because the original ran rendering at the original framerate and the replay runs rendering at potentially a different rate. Third, **threaded rendering becomes unsafe**: if render is on a separate thread, two threads now write to `animation_frame`. The fix is to advance the animation inside `update_world(SIM_DT)`, where it belongs, and have render only *read* `animation_frame`. The render can interpolate between two frames using `alpha` if smooth animation across simulation ticks matters, but the increment must happen on the simulation side.


**Q2.** Imagine a small game where update writes to a list of entities and render iterates the same list. A new feature adds the ability for AI to "see" what is on screen by asking "is the player visible to me right now?" An engineer implements this by having the AI check the renderer's last-drawn list of visible entities. Diagnose this design and propose a better one.


Hint
What category from §3.3 does "is the player visible" fall into?


**Answer:** This puts the simulation in the "render-owned, read by simulation" category, which the chapter labeled as suspect. The simulation now depends on render output, which means: (a) AI behavior changes when the player moves the camera; (b) AI behavior changes between fullscreen and windowed; (c) AI behavior depends on the resolution. None of these are intentional design decisions; they're accidents of the coupling. The better design: re-derive visibility on the simulation side using simulation data — "is the player within the AI's sight cone given the geometry of the level?" — and never reach into render output. If you actually want "AI reacts to what is on the player's screen" as a deliberate design (some horror games do this), then define it explicitly as a simulation-side computation that mimics what the renderer would conclude, and make it deterministic and independent of camera position. Either way, the dependency on the renderer's output is the wrong shape; cut it.


**Q3.** A senior engineer on your team proposes: "Let's snapshot all entity positions into a separate `render_positions` array at the end of every update. Render reads only from `render_positions`. The simulation never reads from `render_positions` — it reads from the live `positions` array as it always did." Identify what this design buys, what it costs, and when it would be worth doing.


Hint
This is the explicit-snapshot version of §3.3 part two.


**Answer:** This is the formal snapshot pattern. **It buys**: complete decoupling of update and render reads — they never look at the same memory; the ability to run render on a separate thread without locking; trivially correct interpolation between frames; cleaner debugging (the snapshot can be logged or dumped at any phase boundary). **It costs**: an O(N) memory copy per frame (proportional to entity count) plus the memory for the snapshot itself; the discipline to update the snapshot atomically; some risk of "the snapshot wasn't updated for this new field" bugs when new fields are added. **It's worth doing** when entity count is high enough that the copy is dwarfed by other per-frame work, *and* you want threaded rendering, *or* the codebase has had recurrent phase-violation bugs. For a small single-threaded game, it's overkill; the read/write contract of §3.3 suffices without an explicit snapshot. For a large engine with a separate render thread, it's mandatory.


### Think Deeper


**Q1.** Phase discipline is taught in this chapter as an architectural property of single-process games. How does the same principle extend to client/server multiplayer architecture? What plays the role of "update" and "render" there?


**Discussion:** In client/server multiplayer, the **server's authoritative simulation** plays the role of "update": it owns the world state, advances it per tick, and never reads from the rendered output of any client. The **client's local rendering** plays the role of "render": it reads server-published snapshots and draws them. The phase boundary is the network: server sends a snapshot, client receives it, client draws it. The same disciplines apply — server never reads what the client is drawing; client never writes to the simulation directly (it sends inputs, which the server applies). When this boundary blurs — client-side prediction, lag compensation, authority handoff — engineers have to think carefully about phase atomicity all over again. The architectural insight scales from one machine to many: anything that crosses the boundary between "who writes state" and "who reads state" needs explicit handling. Multiplayer is just phase discipline with a network in the middle.


**Q2.** Imagine a game where the player can pause the simulation but continue to rotate the camera and zoom in and out, like inspecting a chess position. How does this design fit the phase model? What constraint does it impose on the renderer?


**Discussion:** Pause means "update does no work this frame": the simulation snapshot does not change. Camera rotation and zoom are **render-side state**, owned by the renderer (camera position, FOV, etc.), changing every frame regardless of pause. The renderer reads the unchanging simulation snapshot but reads it from a moving camera. This works cleanly as long as the camera is render-owned (per §3.3). It would break if the camera were simulation-owned, because then "the camera moves while the simulation is paused" would require simulation to advance, defeating pause. The design therefore imposes the constraint: **camera state belongs to render, not simulation.** This is the right answer for most games but not all — in some racing games, the camera is part of the simulation (it follows physics), and pausing freezes the camera too. The phase model lets you decide deliberately rather than discover it by accident.


**Q3.** Re-examine Chapter 1's three diseases of the naive loop, Chapter 2's three fragilities of variable timestep, and this chapter's phase-boundary violations. Is there a unifying theme — a single deeper principle these all violate?


**Discussion:** Yes: **time and order must be explicit, not implicit.** Naive loops let physical time leak in everywhere, which is Disease 3 of Chapter 1. Variable timestep lets simulation correctness depend on whatever physical time the hardware happened to deliver, which is Chapter 2's fragility. Phase undiscipline lets order of operations leak across what should be atomic boundaries, which is this chapter's tearing. In each case, the bug is that *some piece of timing or ordering is acting on the program without being declared*. The fix in each case is to declare it: pace the loop (explicit framerate), use fixed timestep (explicit `SIM_DT`), and impose phase discipline (explicit read/write contract). The deeper principle behind Layer I is: **a real-time program runs on the real-time clock, so the real-time clock had better not be invisible.** Implicit time is the enemy. Every chapter from here will, in one way or another, be about taming some kind of implicit dependency that — left implicit — causes bugs that are hard to diagnose.


## Chapter Summary


Update and render must be two distinct phases. The loop orders them (input, update, render), but enforcement of the boundary lives in the code's read/write contract: simulation-owned fields are written by update and read (only) by render; render-owned fields are written by render and not touched by update; "render-owned, read by simulation" should be empty or nearly so. Snapshotting state at the phase boundary is an optional refinement that becomes mandatory for threaded rendering.


The dividend of phase discipline is large. Logical tearing bugs vanish. Multithreaded rendering becomes feasible. Interpolation (Chapter 2) works correctly. Determinism is protected. Debugging is tractable because update bugs cannot be caused by render and vice versa.


The chapter completes Chapter 1 and Chapter 2's story: pace the loop, fix the simulation step, separate the phases. With those three pieces in place, the game's heartbeat is structured. The next chapter (Chapter 4) will look at the heartbeat's *budget*: how much work can fit in 16.67 ms, and what to do when the work overruns.

© Socratopia — socratopia.app← PreviousFixed Timestep vs Variable Timestep: The Symptom of "Physics Glitches at High Framerate"Next →The Frame Budget: 16ms for 60fps; What "Spike to 80ms During Save" Reveals•*Once the read/write contract holds, threaded rendering, interpolation, and determinism all stand up at once. Chapter 4 puts a budget on this heartbeat — 16.67 ms to divide; shall we go count the slices?

Download FreeSocratopia · No reading required · No language barrier