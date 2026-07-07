# Chapter 2: Fixed Timestep vs Variable Timestep: The Symptom of "Physics Glitches at High Framerate"


A tester reports: "On my 240 Hz monitor, the player character falls through the floor sometimes when they land on certain narrow platforms. On my old 60 Hz laptop the same jump always lands cleanly." You tell them to update their graphics driver. They do. The bug persists. You tell them to lower their refresh rate. The bug stops. You tell them to raise the refresh rate to 144 Hz. The bug returns, more rarely. You stare at the floor of the platformer in the editor; it looks fine. The collision code has not changed in two months.


This chapter is about the cliff between "the game loop runs the simulation" (Chapter 1) and "the game loop runs the simulation **correctly**." Chapter 1 paced the loop. We can now run consistently at 60 FPS. But pacing alone does not save us from a subtler family of bugs, the most famous of which is the one the tester just described: **physics that depends on framerate misbehaves at different framerates.**


The architectural fix is **fixed-timestep simulation**: the world advances in fixed-size chunks of simulated time, regardless of how fast the hardware can render. Rendering, separately, happens whenever the hardware is ready and interpolates between the two most recent simulation states. This decoupling is the foundation of every modern game with serious physics, every multiplayer netcode, and every replay or input-recording system. Once we have it, the symptoms of Chapter 1 retreat into the background and the system becomes diagnosable from above.


## 2.1 The Symptom: Tunneling at High Framerate


Re-read the tester report. The bug pattern is called **tunneling**: a fast-moving object passes *through* a thin obstacle in a single frame because, between the frame before and the frame after, the object was on opposite sides of the obstacle. The collision check at each frame only sees the snapshot positions; it never sees the path between them.


Why would tunneling be **worse** at high framerate? Intuition says high framerate means smaller per-frame movement, which means *less* tunneling. The intuition is half-right, but it misses the actual cause. At a high framerate, each frame's `dt` is smaller, so per-frame movement is smaller, so for *most* objects, less tunneling. But the platformer's physics code assumes `dt` to be a particular shape (say, around 16 ms) and uses an integrator that does not handle very small or very large `dt` well.


Specifically, if the code reads:


```
velocity_y += GRAVITY * dt
position_y += velocity_y * dt
```


then at very small `dt`, two things can go wrong. First, floating-point arithmetic accumulates rounding error in ways the code was not tested for. Second, and usually more important, the **collision system** that sits on top of this integrator typically does discrete overlap checks at each frame's end-of-step position. The faster the framerate, the more frames sit between any two snapshots, and the higher the chance that a thin platform falls *exactly between two consecutive collision queries* with the player on opposite sides, never overlapping the platform on any single sampled frame even though the path between samples did cross it. Many engines also disable swept-volume (continuous) collision detection below a threshold `dt`, on the theory that "small motion does not need it" (which is exactly wrong when small motion arrives 240 times a second). At very large `dt`, the symmetric failure: the per-frame displacement is large enough to clear a thin platform in one step. Either way, the **same code produces different physics at different framerates**, and once the platformer ships, that means it produces different physics on different players' machines.


This is the deeper version of Disease 3 from Chapter 1. There, our enemies moved "five pixels per frame." Here, with `dt` properly threaded through, the velocity is at least time-correct on average, but the **integrator** itself (the loop that turns velocity into position) has framerate-sensitive behavior. The bug has moved from "speeds are wrong at different framerates" to "physics is wrong at different framerates," which is harder to see and harder to test.


### Definition: Timestep


A **timestep** is the amount of simulated time advanced in one step of the simulation. The simulation may step many times per render, or once per several renders, or once per render. The choice of how many simulation steps map to how many render frames is the timestep architecture.


A **variable timestep** simulation uses the actual elapsed wall-clock time of the previous frame as `dt`. This is what naive paced loops do.


A **fixed timestep** simulation uses a constant `dt` (typically 1/60 second, about 16.67 ms) regardless of how fast the hardware renders. The simulation runs in fixed-size chunks; the render samples between them.


In plain language: variable timestep means "simulate however much time has just passed in real life"; fixed timestep means "simulate one tick worth of time, no matter what real life is doing."


## 2.2 The Diagnosis: Why Variable Timestep Is Fragile


Variable timestep is appealing because it is conceptually simple: time passes in the loop, time passes in the world, multiply by `dt`. For some game systems (animation playback, particle aging, UI fades) variable timestep is fine. For others (physics, AI decision-making, anything with feedback) variable timestep is fragile in three specific ways.


**Fragility 1: Numerical instability.** Many physics integrators are conditionally stable: they only behave correctly for `dt` below some threshold. If `dt` exceeds the threshold, the simulation diverges. With variable timestep, a hitch in the game that produces a single 50 ms frame can push the integrator past its stability threshold, and the next state of the world is garbage. The classic example is a stiff spring that explodes when `dt` gets too large.


**Fragility 2: Discrete-event misses.** Collision detection between two objects is often phrased as "are they overlapping now?" If the object moves more than its own thickness per frame, "overlapping now" misses the brief moment they passed through each other. Variable timestep means that "more than its own thickness" can happen on any frame whose `dt` is unexpectedly large.


**Fragility 3: Nondeterminism across machines.** Two players with different hardware will run the same simulation with different `dt` sequences, even at the same nominal framerate. Two simulations with different `dt` sequences will diverge over time even if they started identical. This breaks every form of multiplayer (Chapter 27), every replay system (Chapter 26), and many AI tests. It does not break single-player games visibly, but it makes them harder to test.


A naive paced loop from Chapter 1 fixes one of the three diseases but **not these three fragilities**. We still need a deeper fix.


## 2.3 The Prescription: Fix the Simulation Step


The fixed-timestep simulation loop looks like this:


```
SIM_DT = 1.0 / 60.0     # simulation tick is 1/60 second, regardless of framerate

accumulator = 0.0
previous_time = wallclock_seconds()

while game_is_running:
    current_time = wallclock_seconds()
    real_dt = current_time - previous_time
    previous_time = current_time

    if real_dt > 0.25:
        real_dt = 0.25            # cap pathological frame times (alt-tabbed, etc.)

    accumulator += real_dt

    while accumulator >= SIM_DT:
        handle_input()             # input sampled per simulation tick (NOT outside this loop; see §2.5)
        update_world(SIM_DT)       # simulation always advances by SIM_DT, never anything else
        accumulator -= SIM_DT

    alpha = accumulator / SIM_DT   # 0.0 .. 1.0 fraction into the next simulation tick
    render_world(alpha)            # render interpolates between previous and current sim state
```


There is a lot going on here, so we will read it piece by piece.


**`SIM_DT` is a constant.** The simulation never advances by any other amount. This is the heart of the fix. If we want stable physics, we need a stable step.


**`accumulator` collects unsimulated wall-clock time.** Each frame, the loop adds the actual elapsed wall time to the accumulator. The accumulator says: "this much time has elapsed in the real world, and we have not yet simulated it."


**The inner `while` advances the simulation in fixed steps.** As long as we have at least `SIM_DT` of accumulated time to spend, we step the simulation by `SIM_DT` and subtract that amount from the accumulator. If `real_dt` is 16.67 ms and `SIM_DT` is 16.67 ms, this loop runs exactly once per outer iteration. If `real_dt` is 50 ms (the player just alt-tabbed back), this loop runs three times. If `real_dt` is 4 ms (we're on a 240 Hz monitor), this loop sometimes runs zero times; the simulation does not need to step.


**The cap on `real_dt` protects against the alt-tab catastrophe.** If the player suspended the game for ten minutes, `real_dt` would be 600 seconds, the inner `while` would try to simulate 36,000 ticks, and the game would lock for several seconds. Capping `real_dt` to 0.25 means "if more than a quarter second has elapsed, just pretend it was a quarter second." This is called the **spiral of death** guard: without it, a slow frame produces more simulation work, which produces a slower frame, which produces more simulation work, and so on.


**`alpha` is the rendering interpolation factor.** When we render, the simulation might be partway between two ticks. `alpha = 0.5` means "we are halfway between the last simulation tick and the next one." The renderer can use this to interpolate between the previous and current state, producing a visually smooth frame even though the simulation is stepping at a fixed 60 Hz.


This pattern is known by several names: "fix your timestep" (the title of Glenn Fiedler's 2004 article on gafferongames.com, which popularized it for a generation of game programmers), "fixed update with interpolation," or "the integrator decoupling." It is the single most cited piece of game-loop wisdom and for good reason: it eliminates the three fragilities above at once.


### What the renderer does with `alpha`


The renderer's job changes subtly. Instead of drawing the current simulation state, it draws an *interpolation* between the previous simulation state and the current simulation state.


```
def render_world(alpha):
    for entity in entities:
        # interpolate visual position between previous and current sim
        visual_pos = entity.previous_position * (1.0 - alpha) + entity.current_position * alpha
        draw_at(visual_pos, entity.sprite)
```


This means the simulation must remember **two** positions for each entity: where it was at the previous tick, and where it is now. The visual position the player sees is between them.


One initialization detail worth stating explicitly, because skipping it produces a confusing first-frame bug: at entity spawn time, set `previous_position = current_position`. If you do not, the very first render frame interpolates between an uninitialized field and the spawn position — your sprite either appears at (0, 0) or at NaN, briefly, before snapping into place. The bug is most visible the instant a new entity enters the world.


There is a cost to this. We are storing more state per entity, and we are doing the interpolation math every render frame. We will revisit this in Chapter 19 as a special case of **double buffering**, which is the formal pattern.


But the dividend is huge. The simulation can run at 60 Hz on every machine (guaranteeing deterministic behavior, stable physics, and identical state across the network) while rendering can run at 144 Hz or 240 Hz or 360 Hz, producing smooth motion on high-refresh displays. The two rates are now **independent**, which was the goal of decoupling update and render in Chapter 1.


### Common Misconception


A reader sometimes asks: "Why can't I just make `SIM_DT` smaller — say, 1/240 of a second — and then I don't need interpolation?" The answer has three parts.


First, the simulation cost is per-tick. A simulation at 240 Hz costs four times as much CPU as a simulation at 60 Hz. You may not be able to afford it.


Second, even at 240 Hz simulation, a 360 Hz monitor will still alias unless you interpolate.


Third, and most subtly, **fixed-timestep is not free of resolution choice**, but it is much more forgiving to optimize. A 60 Hz simulation tick that is well-tuned for stability is a better engineering choice than a 240 Hz simulation tick chosen to "hide" the lack of interpolation. The interpolation does not add complexity to the simulation, only to the render. Better to keep complexity in the cheap layer.


## 2.4 When Variable Timestep Is Actually Fine


It would be misleading to leave you with the impression that fixed timestep is universally right. There are kinds of game code where variable timestep is genuinely fine, and pretending otherwise is overengineering.


- **Animation playback** that does not feed back into the simulation (e.g., a character's idle-breathing animation that is purely visual). Variable timestep is fine because the worst case is a slightly choppy or slightly smooth animation, not a physics divergence.
- **UI fade-ins and tweens** that are visual only.
- **Particle effects** that exist for one second and then disappear, with no feedback.
- **Audio mixing**, which has its own clock and is not actually driven by the game loop's `dt`.


The general rule: **if a system has feedback (its output influences its next input), put it on the fixed timestep. If it has no feedback, variable is fine.** Physics has feedback (positions feed into next positions). AI decision-making has feedback (the AI's choice influences the world the AI next looks at). Animation playback (typically) does not. Particle systems (typically) do not.


## 2.5 The Subtler Bug: Input Sampling


The fixed-timestep loop above samples input *inside the inner loop*, once per simulation tick. This is intentional and important. Some readers, when first encountering the pattern, naturally write:


```
while game_is_running:
    handle_input()              # OUTSIDE the inner sim loop
    accumulator += real_dt
    while accumulator >= SIM_DT:
        update_world(SIM_DT)
        accumulator -= SIM_DT
    render_world(alpha)
```


This is wrong, and the bug is subtle. If the inner loop runs twice in one frame (because of accumulated unsimulated time), the simulation will advance two ticks but only one input sample will be applied. Player inputs near tick boundaries can be missed. For most casual games, this is invisible. For competitive games (fighting games, twitch shooters, rhythm games) it is unacceptable.


The fix is to either sample input per simulation tick (as in the §2.3 loop) or to record input as a timestamped stream and consume it per-tick. The "input sampled per simulation tick" version is simpler and is what most games use. The "timestamped input stream" version is what input-recording and replay systems (Chapter 26) use.


## 2.6 Linking Forward: Determinism and Replay


The fixed-timestep loop has one more property that we will lean on heavily in later chapters. Given the same initial state and the same input sequence, a fixed-timestep simulation produces **the same final state every time it runs**.


This property is called **determinism**, and it is the foundation of:


- **Replay systems** (Chapter 26): record only the input stream and the initial state, replay by re-simulating.
- **Network rollback** (Chapter 27): when a remote player's input arrives late, roll the local simulation back to the time before the missing input and re-simulate forward.
- **Reproducible bug reports**: a tester can record the inputs that led to a bug and the developer can replay them exactly.


Determinism is fragile, though. It requires more than just a fixed timestep. It requires:


1. **No wallclock reads in simulation code.** Every time enters via `SIM_DT`; the simulation has no other clock.
2. **No nondeterministic random number generation.** Random calls must come from a seeded PRNG that is part of the saved simulation state.
3. **No floating-point cross-platform divergence.** IEEE 754 is bit-identical across x86 and ARM *only when the operation order, rounding mode, and intermediate precision are identical*; the real culprits in modern code are fast-math compiler flags (`-ffast-math`, `/fp:fast`), `fma` contraction differences between AVX2 and ARM NEON, vendor-specific `sin`/`sqrt`/`log` implementations in different libms, and compiler-driven SIMD reordering. (Historically, x87 80-bit intermediates were a major source of divergence; that issue is mostly gone on modern x86-64 codebases that use SSE2 or later.) Avoiding the remaining sources means either pinning the float pipeline (no fast-math, no `fma` contraction, software-implemented transcendentals) or, more pragmatically for games that need strict cross-platform determinism, using fixed-point math.
4. **No iteration over hash sets, dictionaries, or other order-dependent data structures** whose iteration order can vary across runs.


We will return to each of these constraints in Chapter 26. For now, the takeaway is: fixed timestep is a *necessary* condition for determinism, not a sufficient one.


## 2.7 What This Cost Us


Every prescription in this book costs something. The fixed-timestep prescription costs:


- **Roughly double the memory footprint of the interpolated state** (previous and current snapshots for each entity), which Chapter 9 will revisit when we discuss cache layouts.
- **More render-time math**, to interpolate every visible thing.
- **A bit more conceptual complexity**, particularly for new contributors who must internalize "the simulation does not advance by `real_dt`."
- **The discipline of `SIM_DT` as a non-negotiable constant**, which sometimes interacts awkwardly with hot-reload, with debugging, and with editor tooling that wants to step single ticks.


In return we get framerate-independent simulation, deterministic behavior, multiplayer-readiness, replay-readiness, and stable physics across hardware. The bargain is excellent. But it is a bargain; it is not free.


## 2.8 The Platformer Spine Project: Chapter 2 State


At the end of Chapter 2, the platformer has:


- A fixed-timestep loop with `SIM_DT = 1.0 / 60.0` and the `accumulator` pattern of §2.3.
- Render-side interpolation: every entity stores `previous_position` and `current_position`; rendering reads `alpha` and lerps between them.
- The "five pixels per frame" constants are gone, replaced with `vel * SIM_DT` math at the call site.
- The tunneling bug at high framerate has stopped reproducing on the tester's 240 Hz monitor.


There is one small loose end: input is being sampled per simulation tick, which is correct, but the input layer was not designed for this and occasionally drops a button press when two ticks fire in one render frame. We will close that loose end in Chapter 26 when we revisit input recording.


## 2.9 Exercises


### Concept Check


**Q1.** In the fixed-timestep loop of §2.3, what happens if `real_dt` is 8 ms and `SIM_DT` is 16.67 ms? How many simulation ticks fire that frame?


Hint
Trace through the accumulator. What value does it have after one outer iteration?


**Answer:** The accumulator gains 8 ms. The inner `while accumulator >= SIM_DT` (16.67 ms) is false, so **zero simulation ticks fire**. The accumulator carries 8 ms into the next frame. If the next frame is also 8 ms, the accumulator becomes 16 ms, still under 16.67, so still no tick. If the third frame is also 8 ms, the accumulator reaches 24 ms; that fires one tick and leaves 7.33 ms behind. The pattern is "simulation ticks fire on average every 16.67 ms of wall time, but individual frames may have zero ticks or two ticks." This is exactly what we want: the simulation rate is independent of the render rate.


**Q2.** Why does the `real_dt` cap (`if real_dt > 0.25: real_dt = 0.25`) prevent the "spiral of death"?


Hint
What goes wrong without the cap when the player alt-tabs back after a long pause?


**Answer:** Without the cap, a 10-second pause produces `real_dt = 10.0`, which adds 10.0 to the accumulator. The inner loop would run about 600 times (10.0 / 0.01667), simulating 10 seconds of game time in a single frame. This takes long enough that the next `real_dt` is also large, which adds more accumulator, which runs more inner loop iterations: the spiral of death. The cap says "no matter how long the wall clock has waited, we will simulate at most 0.25 seconds in this frame," which means at most 15 simulation ticks per outer frame. The game will visibly "skip forward" 0.25 seconds when the player alt-tabs back, which is the right behavior — better than a multi-second hang. Capping `real_dt` is the simplest way to get this.


**Q3.** Distinguish, in your own words, the difference between *pacing the loop* (Chapter 1's prescription) and *fixed timestep simulation* (this chapter's). Can a game have one without the other?


Hint
Pacing controls the loop's tempo; fixed timestep controls the simulation's resolution.


**Answer:** Pacing the loop controls how often the outer game loop iterates, its target framerate. Fixed timestep controls how the simulation advances per loop iteration: in constant-size chunks rather than variable-size ones. **Yes, a game can have one without the other.** A paced loop with variable timestep gives you a consistent framerate but framerate-dependent physics, better than the naive loop but still fragile. A fixed-timestep simulation inside an unpaced loop gives you correct simulation that runs as fast as the hardware allows (which is wasteful but not broken). The combination, a paced loop running fixed-timestep simulation, is what most modern games do. The two prescriptions solve different problems and stack cleanly: pacing addresses framerate predictability; fixed timestep addresses simulation correctness.


### Application Problems


**Q1.** A teammate proposes simplifying the fixed-timestep loop by removing the accumulator and just running exactly one simulation tick per frame:


```
while game_is_running:
    handle_input()
    update_world(SIM_DT)
    render_world()
    sleep(remainder_of_target_frame_time)
```


What's wrong with this? What scenarios break?


Hint
Consider what happens when one frame takes longer than `SIM_DT`. Consider what happens on a 240 Hz monitor.


**Answer:** Two failures, opposite causes. **First**, when a frame takes longer than `SIM_DT` (a heavy combat scene, a sudden asset load), the simulation falls behind real time. The world is moving in slow motion relative to the wall clock. The accumulator pattern exists precisely to *catch up* in such frames by running multiple simulation ticks. Without it, slow frames stretch game time, which breaks audio sync, timer logic, and any feature that expects game time to track wall time. **Second**, on a 240 Hz monitor with rendering at 240 Hz, this code would simulate at 240 Hz, which is four times the intended simulation rate, meaning physics, AI, and timing logic all run four times as fast as designed. Even with the sleep to cap at 60 FPS, the simulation tick rate is now coupled to the render rate, which we explicitly wanted to avoid. The accumulator decouples them: simulation always at 60 Hz regardless of how many render frames fire in between.


**Q2.** [platformer] You're given the platformer's current movement code:


```
def player_update(player, dt):
    if input.left_held:  player.vx = -100
    if input.right_held: player.vx = +100
    if not input.left_held and not input.right_held: player.vx = 0

    player.vy += GRAVITY * dt
    player.x += player.vx * dt
    player.y += player.vy * dt
```


It's being called inside the fixed-timestep loop's inner `while`. A tester reports: "When I hit the jump button at the exact same moment as the next platform appears, sometimes I get a double-jump and sometimes nothing. Inconsistent." Diagnose.


Hint
The code shows `input.left_held` and `input.right_held` as boolean state. What about the jump button? Is "press just happened" the same as "is held"?


**Answer:** The diagnosis has two parts. First, the code does not show jump handling at all, but the symptom describes a jump bug, so jump is probably handled elsewhere — possibly outside the fixed-timestep inner loop, in the outer render loop. If jump is sampled outside the inner loop, then when two simulation ticks fire in one frame, **the jump might be applied twice** (one logical press registered as held during both ticks) or **not at all** (if the press happened between ticks and was consumed before the inner loop saw it). This is precisely the §2.5 bug. The fix: move jump handling into the inner loop, sampling per simulation tick. The deeper fix: distinguish "button was pressed since last sim tick" (an edge event) from "button is currently held" (a state). Hold-based events (run direction) work fine sampled per tick; edge events (jump, fire weapon) must be queued so that exactly one press per real press is consumed. Modern input layers do this distinction explicitly, `pressed_this_tick` vs `is_held`, for exactly this reason.


**Q3.** Imagine a game with a stable 60 FPS fixed-timestep simulation. The lead programmer says: "Let's add a 'turbo mode' debug feature: when I hold a key, the simulation runs at 4x speed for testing." Sketch how you'd implement this without breaking the rest of the fixed-timestep architecture.


Hint
You don't want to make `SIM_DT` variable. You don't want to break determinism. You want the simulation to actually advance more game time per real second.


**Answer:** Two clean approaches; both keep `SIM_DT` constant. **Approach A: multiply the accumulator deposit.** Instead of `accumulator += real_dt`, write `accumulator += real_dt * turbo_factor` (where `turbo_factor = 4` in turbo mode, `1` otherwise). The inner loop will fire four times as many simulation ticks per real second, each tick advancing by `SIM_DT`. From the simulation's perspective, four ticks fire in the time of one — the simulation runs faster, but each tick is identical to a normal-speed tick. Determinism is preserved (the simulation tick is unchanged); replays work; only the *number* of ticks per real second changes. **Approach B: scale the simulation's internal time.** Each tick still advances by `SIM_DT` of "sim time," but turbo mode means "ignore real time entirely and just run as many sim ticks as you can per render frame." This is essentially Approach A with `turbo_factor = infinity`, useful for batch testing but unfit for play. The lesson: never make `SIM_DT` variable; route speed scaling through the accumulator. This is also how you do bullet-time (turbo_factor = 0.25) and pause (turbo_factor = 0).


### Think Deeper


**Q1.** The fixed-timestep loop assumes the simulation can finish a tick in less than `SIM_DT` of real time. What happens, structurally and visibly, when that assumption fails — when the simulation work for a single tick takes longer than `SIM_DT` itself?


**Discussion:** This is the *real* spiral of death, not the alt-tab one. If a simulation tick takes 20 ms but `SIM_DT` is 16.67 ms, then every frame the accumulator grows: 20 ms in, 16.67 ms out, leaving a 3.33 ms net gain. After 100 frames the accumulator holds 333 ms of unsimulated time; the inner loop tries to catch up by firing extra ticks, each of which takes 20 ms, which makes the next frame even later, which grows the accumulator more. The cap on `real_dt` masks this but does not fix it: the simulation is permanently slower than real time. Visible symptoms: game time falls behind audio (sound plays "in the future" relative to visible action); timers feel sluggish; on multiplayer, the local simulation falls behind remote players. Architecturally, the only fix is to make the simulation cheaper — which leads to Layer IV (object pooling, dirty flags, etc.) and Chapter 22 (profiling). The spiral of death is not solvable inside the loop; it is a budget problem.


**Q2.** Networked games sometimes use a fixed-timestep simulation that runs at a *different* rate than the visual framerate (e.g., simulation at 64 Hz, render at 120 Hz). They also often use a "command tick" rate (often higher than simulation tick) for network input. Three separate fixed rates. Why might a serious multiplayer engine split these out into three rates rather than running everything at one common rate?


**Discussion:** Each rate has a different cost-quality tradeoff. **Simulation rate** drives physics stability and the size of the deterministic state machine: lower is cheaper and more stable but adds latency to player-visible action. 64 Hz is a common engineering compromise (low enough to be cheap, high enough that 15.6 ms latency feels responsive). **Render rate** drives perceived smoothness: higher is visibly nicer on high-refresh monitors, but the value per Hz drops rapidly past the monitor's refresh rate. Decoupling lets render rate scale with hardware while simulation stays at the deterministic 64. **Command rate** drives input granularity: higher means finer per-input control (important for FPS aiming), and it can be higher than the simulation rate because commands can be batched and applied per-sim-tick. A common arrangement is "120 Hz commands, 64 Hz sim, monitor-refresh render," with interpolation between sim ticks for the renderer and accumulator-style buffering for commands. The general lesson: real-time games have multiple cadences, and locking them together is a false simplicity.


**Q3.** Reflect on Chapter 1 and this chapter together. What is the relationship between *pacing the loop* and *making the simulation deterministic*? Can you do one without the other? Which one is actually more load-bearing for the rest of the book?


**Discussion:** Pacing controls cadence in the small; fixed-timestep controls cadence at the simulation level. A paced loop with variable timestep gives you predictable rendering tempo but nondeterministic simulation: the game looks smooth but plays slightly differently every run. A fixed-timestep loop without outer pacing gives you correct simulation but uncontrolled rendering rate: deterministic gameplay rendered at whatever framerate the hardware happens to deliver. The two prescriptions stack: pacing is a render-rate decision; fixed timestep is a simulation-rate decision. The more load-bearing of the two for the rest of the book is **fixed timestep**, by a wide margin. Almost every chapter after Chapter 5 (state machines, ECS systems, save systems, command pattern, replay, network) depends on the simulation being deterministic and tick-discrete. Pacing matters mostly for player experience and frame budgeting (Chapter 4). Fixed timestep matters for the structural correctness of the rest of the architecture. If you had to choose, fixed timestep is the one to keep.


## Chapter Summary


Variable-timestep simulation is fragile. It produces framerate-dependent physics, framerate-dependent collision detection, and framerate-dependent nondeterminism across machines. The fix is **fixed-timestep simulation**: a constant `SIM_DT` (typically 1/60 second) governs how much the simulation advances per tick, decoupled from the render rate by an accumulator. Rendering interpolates between the most recent two simulation states using an `alpha` factor, producing visually smooth motion at any render rate.


Simulation at one rate, rendering at another: this decoupling is the structural foundation of every modern game with serious physics, every multiplayer netcode, and every replay system. We will lean on it in Chapter 19 (double buffering as the formal pattern behind interpolation), Chapter 26 (replay = deterministic simulation + input log), and Chapter 27 (network rollback = re-simulating from a recorded state).


The chapter also tightened our discipline. Time enters the game once, via `SIM_DT` (or, in some special cases, via the accumulator). The simulation reads no other clock. This rule will pay off many times over in the chapters about determinism, but it pays off immediately in Chapter 3, when we look at the structural separation of update and render.

© Socratopia — socratopia.app← PreviousThe Game Loop as Heartbeat: When the Loop Stops, the Game DiesNext →Update and Render as Two Phases: The Symptom of "Tearing" and What Decoupling Them Buys•*Fixed timestep is the foundation every replay, rollback, and double-buffer chapter will lean on. Next we draw the read/write line between update and render — care to trace where the boundary should fall in your own code?

Download FreeSocratopia · No reading required · No language barrier