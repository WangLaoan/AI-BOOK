# Chapter 1: The Game Loop as Heartbeat: When the Loop Stops, the Game Dies


Open a project. Run the game. The menu loads, the framerate counter in the corner reads 6,000 frames per second, and you nod, satisfied. Click "New Game." Combat starts. The framerate drops to 14. Enemies smear across the screen, the music skips, the player character's jump arc looks like a series of teleports. You quit and stare at the code.


You did not write a single line of bad code. The shader is fine. The collision routine has not changed in months. The enemy AI is the same simple finite state machine it was on Monday. Where did the 6,000 frames per second go, and what did combat do to summon the 14?


This book opens with this symptom because it is the most ordinary symptom in game development, and because the architectural cause is the most ordinary architectural object: the game loop. We will spend this chapter learning to see the loop. Most programmers entering games have written code that ran inside a loop without ever asking what the loop **is**. The first thing this book asks you to do is stop treating the loop as plumbing and start treating it as a structure you are responsible for. Stutters, jitter, input lag, animation hitches, and that hideous menu-to-combat framerate cliff: all of them live inside the loop, and almost all of them can be diagnosed by reading the loop carefully.


We will also use this chapter to establish the method the rest of the book uses. Every chapter will follow the same triad: a symptom (what you would see in a real game), a diagnosis (what is structurally wrong), and a prescription (what pattern fixes it, and what new problems the pattern brings). The triad is the book's contract with you. You will not find a chapter that opens with "the X pattern is defined as…" without a symptom in front of it.


## 1.1 The Symptom: 6,000 FPS in the Menu, 14 FPS in Combat


Imagine the platformer we will return to throughout the book. It is a 2D side-scroller, late in development, with about a dozen enemy types and a save system someone wrote last quarter. You add a frame-rate counter in the top corner. You play through the menu, the world map, and combat in roughly that order, and you see something like this on a high-refresh monitor:


- Menu: ~6,000 FPS, the counter is a blur of digits.
- World map (one player, scrolling background, no enemies): ~900 FPS.
- Easy combat (3 enemies on screen, occasional projectiles): ~240 FPS.
- Late-game combat (15 enemies, 50 projectiles, screen-shake on every hit): ~14 FPS.


Three things stand out. First, the menu number is preposterous; nothing on the screen needs to update 6,000 times a second. Second, the cliff between easy combat and late-game combat is not a gentle slope. Third, you suspect a single architectural decision is producing all three numbers at once, which is a strange thing to suspect about three apparently unrelated screens.


Hold that suspicion. It is the right one.


## 1.2 The Diagnosis: What the Loop Is Actually Doing


A game is, at its mechanical core, a function that runs over and over again. Each time it runs, the world advances by some amount of time, and a picture of the world is drawn. The function that runs over and over is the game loop.


In its most naive form, it looks like this:


```
while game_is_running:
    handle_input()
    update_world()
    render_world()
```


That is it. The entire game lives inside this loop. Every chapter in this book is, in one way or another, about something that happens inside this loop or about a structure the loop interacts with.


Now ask: in the loop above, how often does each iteration run? The answer is: as fast as the computer can manage. There is no pacing. If the CPU and GPU finish in 0.16 milliseconds, the loop runs at 6,000 iterations per second. If they take 70 milliseconds, the loop runs at about 14. In the menu, where nothing is happening, the work is trivial, so the loop spins. In late combat, where many things are happening, the work is heavy, so the loop crawls.


This naive loop has three diseases at once.


**Disease 1: The framerate is uncontrolled.** Nobody wants the menu to render 6,000 times a second. It wastes power, heats the CPU, and drains the laptop battery; on systems with adaptive sync (G-Sync, FreeSync), framerates *above* the monitor's variable-refresh range fall out of VRR coverage and re-introduce **tearing** (a single rendered frame that depicts two GPU frames stitched along a horizontal seam, which we will revisit properly in Chapter 3). Even worse, an uncontrolled framerate is *unpredictable*. The follow-on consequence (code that works at 60 FPS but breaks at 6,000) shows up under Disease 3 below, once framerate-dependent logic is the lens.


**Disease 2: Updates and renders are coupled.** Because `update_world()` and `render_world()` always run together, you cannot update the world faster than you can draw it. Conversely, you cannot draw the world more often than you update it. We will revisit this in Chapters 2 and 3; for now it is enough to notice that the two phases live or die together in the naive loop.


**Disease 3: Game logic that depends on real time will misbehave at different framerates.** If your enemy moves "five pixels per frame," then at 6,000 FPS it moves 30,000 pixels per second, and at 14 FPS it moves 70 pixels per second. The same code, the same enemy, completely different game.


The third disease is the one most directly responsible for the menu-to-combat cliff feeling weird. Even if you ignore Disease 1, an uncontrolled-framerate game does not behave like a game; it behaves like one game at high framerate and a different game at low framerate.


### Definition: The Game Loop


The **game loop** is the single, top-level execution structure of a real-time game. Each iteration of the loop is called a **frame**. A frame conventionally consists of three phases run in order: **input handling** (what did the player do since last frame?), **update** (advance the state of the world by some amount of time), and **render** (draw the current state).


In plain language, the game loop is the heartbeat of the program. Stop the loop and the game dies; stutter the loop and the player feels their controller go vague.


Three properties of the loop matter so much that the rest of the book will refer back to them again and again.


1. **The loop is the only place real time enters the game.** No other piece of code should be checking the wall clock to decide what to do; the loop measures elapsed time per frame and passes that measurement (`dt`) to whatever needs it. Code that pulls the system clock outside the loop is one of the most common sources of replay-breaking and network-breaking bugs (Chapters 26 and 27).
2. **The loop is the only place a frame happens.** "Frame" is not a marketing word. It is a real boundary in the program, the moment between updating and rendering. Things that happen inside one frame are atomic from the player's perspective; things that span frames are visible to the player as motion.
3. **The loop is the only place the game's pace is controlled.** Everything else is responding to the loop's tempo. If the loop pacing is wrong, every system downstream is wrong, no matter how clean each system's code is.


## 1.3 The Prescription: Pace the Loop


The fix for our 6,000-FPS-in-menu / 14-FPS-in-combat symptom is to **pace the loop** and **decouple physical time from update time**. In this chapter we will introduce the simplest pacing strategy: a target framerate with a frame-time budget and a sleep at the end of each frame to absorb the slack. Chapter 2 will refine this with fixed-timestep updates, which is the real cure for Disease 3.


A paced loop looks like this:


```
TARGET_FPS = 60
TARGET_DT = 1.0 / TARGET_FPS    # seconds per frame; 0.01667 at 60 FPS

while game_is_running:
    frame_start = wallclock_seconds()

    dt = TARGET_DT
    handle_input()
    update_world(dt)
    render_world()

    elapsed = wallclock_seconds() - frame_start
    if elapsed &#x3C; TARGET_DT:
        sleep(TARGET_DT - elapsed)
```


Several improvements have crept in. We measure when the frame starts. We pass `dt` to `update_world` so logic that depends on time can scale by it. We measure how long the work took. If we have leftover budget, we sleep, which both limits the framerate and lets the CPU cool.


A practical caveat that the §1.3 sketch glosses over: `sleep()` on most desktop OSes has millisecond-granularity at best, and on Windows historically much worse (around 15.6 ms unless `timeBeginPeriod(1)` is called). A 5 ms `sleep` may produce a 6+ ms wait, blowing your budget by ~1 ms on average. Production paced loops typically sleep for slightly less than the remaining budget and busy-wait the final millisecond, or rely on the swapchain's vsync as the actual pacing mechanism. We mention this here so the reader does not paste the snippet above into Windows code and wonder why the framerate is jittery.


Notice the choice of `dt`. In this naive paced version, we pretend that every frame is exactly `TARGET_DT` seconds long. That is a lie: sometimes the frame will take longer than `TARGET_DT`, and we will not be sleeping at all. We will return to this lie in Chapter 2; for now, it is good enough to fix Diseases 1 and 3, but Disease 3 will sneak back if frames frequently overshoot.


In plain language, the prescription says: "Don't run as fast as you can. Run at a fixed pace. Tell every piece of code how much time has passed."


### What this fix buys you


As a thought experiment, imagine swapping the platformer's naive loop for the paced loop above. The menu would now run at 60 FPS. The world map would run at 60 FPS. Easy combat would run at 60 FPS. Late-game combat would try to run at 60 FPS, and **here is the interesting part**: when it could not, we would finally see the frame budget being violated. The frame work simply takes longer than `TARGET_DT`, the `if` never fires, and the overshoot becomes measurable. The diagnosis is now possible. Without pacing, "the game is slow" tells you nothing. With pacing, "the frame overshoots by 50 milliseconds when there are 15 enemies and 50 projectiles" tells you a great deal. (We have not actually applied the cure yet; that happens at the end of the chapter, and this paragraph is the preview.)


This is a general truth that we will return to in Chapter 22: **measurement requires structure.** A game without a paced loop is hard to optimize because there is nothing stable to measure against. A game with a paced loop has a clock you can compare to. The architectural decision precedes the optimization work.


### Common Misconception


A reader new to game programming sometimes concludes from this chapter that "fast is good and slow is bad, so we should maximize FPS." This is wrong in two ways.


First, beyond the player's monitor refresh rate, extra frames do nothing visible. A 240 Hz monitor cannot display 6,000 distinct frames per second; the extra frames are thrown away. The work that produced them was wasted.


Second, an uncontrolled-framerate game is **harder to reason about**, harder to test, and harder to ship reliably. A game that targets 60 FPS and hits it is a finished product. A game that runs at 6,000 FPS in the menu and 14 in combat is, in a deep sense, two different games glued together. Stability is more valuable than peak speed.


The right framing is: **target a framerate, hit it, and use the remaining headroom for the next system you want to ship**, not for more empty loop iterations.


## 1.4 What This Chapter's Symptom Was Really About


Look back at the symptom. We saw 6,000 FPS in the menu and 14 in combat. We diagnosed three diseases of the naive loop. We prescribed pacing.


But the deeper lesson is structural. The same symptom, "framerate is weird," pointed to one architectural object, the game loop, even though it manifested on completely different game screens. That is the book's recurring move. **A symptom is not a bug; it is the visible part of a structural condition.** The platformer's framerate weirdness was never a bug in the menu code or in the combat code; it was an absence in the loop code. There was no pacing where pacing was needed.


This is also why we open with the loop. Every other chapter in this book sits inside the loop, somewhere. State machines (Chapter 5) drive transitions inside `update_world`. Object pools (Chapter 18) avoid allocations inside `update_world`. Save systems (Chapter 24) serialize what `update_world` was about to write. The loop is the spine; every other chapter is a vertebra. If you cannot read the loop, you cannot read the rest.


## 1.5 The Platformer Spine Project: Chapter 1 State


Throughout this book we will follow a hypothetical 2D platformer in late-stage development. Each chapter will leave the project in some specific state.


A note on the spine. The platformer is a **teaching device**, not a literal product brief. It is not a real codebase you can clone, and we are not modeling a specific commercial game. In most chapters, the platformer's native scale (a 2D side-scroller with dozens of enemies, a small team, a single shipping target) fits the pattern being discussed naturally. In a few chapters, the pattern we want to teach demands a workload the platformer would not normally hit — heavy entity counts (Chapter 9, ECS), competitive multiplayer (Chapter 27, network), or large-team workflows over years (Chapter 29, team scale). For those, the platformer is **deliberately stress-tested**: we extend it with adjacent thought experiments — a horde-mode prototype, a sibling co-op project, a multi-year live-service extension — so the architectural lesson lands. When we ask you to imagine 2,000 enemies on screen in Chapter 9, we are not claiming the side-scroller routinely runs that workload; we are using the spine as a familiar context in which to think about the pattern. Treat the spine as a sketchbook that grows in directions the original sketch did not anticipate, the way real codebases routinely do.


At the end of Chapter 1, the platformer has:


- A naive `while game_is_running: handle_input(); update_world(); render_world()` at the top of `main.py`.
- No timekeeping. Movement speeds are hardcoded "five pixels per frame" constants in the player and enemy code.
- A framerate counter in the corner that varies from 6,000 down to 14 across screens.


The first prescription, then, is for us (the reader and the author together) to walk in tomorrow morning and replace the naive loop with the paced loop above. Convert every "five pixels per frame" constant into a per-second velocity: `vel_per_second = 5 * TARGET_FPS` (5 pixels-per-frame × 60 frames-per-second = 300 pixels per second), then move with `pos += vel_per_second * dt`. That conversion is an admission of guilt: it preserves the existing behavior at 60 FPS, but the underlying code is still framerate-coupled (if `dt` overshoots, the same algebra still steps a long way in one frame). We will fix that properly in Chapter 2.


## 1.6 The Method We Just Used


Before we continue, let us name what we just did, because we will do it twenty-eight more times.


1. **Observe a symptom.** Framerate weirdness in the platformer. Note that we did not start with "let's learn about game loops"; we started with what a player would see.
2. **Diagnose the architectural cause.** Three diseases of the naive loop: uncontrolled framerate, coupled update/render, framerate-dependent logic.
3. **Prescribe a pattern.** A paced loop with explicit `dt`.
4. **Name the limits of the prescription.** The paced loop is a partial fix; Disease 3 still lurks when frames overshoot. We will fully cure it in Chapter 2.


Notice that the diagnosis does most of the intellectual work. The prescription is short and almost obvious once the diagnosis is clear. **This is the book's central pedagogical bet: diagnosis is the hard skill.** Once you can name what is structurally wrong, picking the pattern that fixes it is usually mechanical.


In future chapters, you will see the same shape. Long diagnostic sections, shorter prescription sections, and an honest accounting of what the prescription costs you.


## 1.7 Exercises


The exercises in this book follow a three-tier ladder. **Concept Check** verifies you remember what we said. **Application Problems** asks you to apply the chapter to a new scenario. **Think Deeper** invites you to chew on an open question. Some exercises advance the platformer spine project (marked with `[platformer]`), and at least one per chapter is a "diagnose the symptom" exercise where you have to work from a symptom back to a cause.


### Concept Check


**Q1.** State, in one sentence each, the three diseases of the naive game loop introduced in §1.2.


Hint
Each disease is connected to a different thing the naive loop fails to do.


**Answer:** Disease 1 is uncontrolled framerate: the loop spins as fast as the hardware allows, wasting power and producing unpredictable timing. Disease 2 is coupled update and render: you cannot run the simulation at a different rate than you draw it, so heavy rendering work slows down the simulation and vice versa. Disease 3 is framerate-dependent logic: any code that says "move five pixels per frame" produces different behavior at different framerates, so the game becomes a different game at every speed.


**Q2.** In the paced-loop pseudocode in §1.3, why is `dt` passed to `update_world` but not to `render_world`?


Hint
What does `render_world` actually do? Does it care how much time has passed since the last frame?


**Answer:** `update_world(dt)` advances the simulation forward by `dt` seconds, so it must know how much time has passed. Movement, animation, AI cooldowns, particle aging: all of these scale by `dt`. `render_world()` only draws the current state of the world. It does not advance anything; it reads the simulation and produces pixels. It has no need for `dt`, and not passing it makes the separation between simulation and rendering more explicit. (Chapter 2 will revisit this when we introduce interpolated rendering with a fractional `alpha` argument, where the renderer briefly cares about *fractional* time between updates but still does not advance state.)


**Q3.** Name two things that should never appear inside a game loop body and explain why.


Hint
Anything that blocks for an unpredictable amount of time, or that pulls outside-time data, is suspect.


**Answer:** First, **synchronous file or network I/O on the main thread**. The loop has a budget of about 16 milliseconds at 60 FPS; a synchronous disk read can take 50-500 ms, and a synchronous network call can take seconds. Anything that blocks the loop for longer than the frame budget will be visible as a stutter or hang. Second, **direct wall-clock reads outside the per-frame `dt` measurement**. Pulling `wallclock_seconds()` inside game logic (rather than threading `dt` through it) makes the logic framerate-aware in subtle ways, and it breaks replay determinism (Chapter 26). The discipline is: time enters the game once, at the top of the frame, and is passed downward.


### Application Problems


**Q1.** You inherit a codebase that has the following game loop:


```
while game_is_running:
    handle_input()
    update_world()
    render_world()
    if low_battery_mode:
        sleep(0.020)
```


Diagnose this in terms of the three diseases of §1.2. Which are present? Which are addressed? Which are addressed badly?


Hint
"Addressed badly" is a real category. The `low_battery_mode` branch tries to fix something but fixes it in the wrong place.


**Answer:** Disease 1 (uncontrolled framerate) is **addressed badly when `low_battery_mode` is true**, and **not addressed at all when it is false**. The 20 ms sleep in the low-battery branch tries to slow the loop down, but it does so without first measuring how long the frame's actual work took. If a frame takes 10 ms of work plus 20 ms of sleep, the total is 30 ms (33 FPS); if a frame takes 30 ms of work plus 20 ms of sleep, the total is 50 ms (20 FPS). The sleep is fixed; the work is variable; so the framerate is still unpredictable, and a fixed 20 ms sleep does not actually *cap* anything — it just adds a constant. The proper pacing in §1.3 sleeps for `TARGET_DT - elapsed`, which makes the **total frame time** the constant, not the sleep duration. Disease 2 (coupled update and render) is **not addressed**; both still happen in sequence and you cannot run one without the other. Disease 3 (framerate-dependent logic) is **not addressed**; `update_world` takes no `dt`. This loop is essentially the naive loop with a battery-saving sleep bolted on. The right fix is the paced loop of §1.3 with `TARGET_FPS = 60` in normal mode and `TARGET_FPS = 30` in low-battery mode.


**Q2.** [platformer] You are debugging the platformer from the chapter symptom. You add `print(dt)` at the top of `update_world(dt)`. You see:


- In the menu: `dt = 0.000166...` (about 6,000 FPS)
- In the world map: `dt = 0.001111...` (about 900 FPS)
- In late combat: `dt = 0.0714...` (about 14 FPS)


But the line `print(dt)` is the *only* thing in the loop that uses `dt`. Every movement constant in the platformer's enemy code reads "vel = 5 pixels". What will the player observe about enemy behavior across these three screens?


Hint
At 6,000 FPS the loop runs 100x as often as at 60 FPS. At 14 FPS it runs about a quarter as often.


**Answer:** The player will observe that **enemies move astronomically fast in the menu (if any are visible at all), normal-ish on the world map, and almost frozen in combat**. Because the constant `vel = 5 pixels` is per-frame, the actual screen-space velocity is `5 × FPS` pixels per second. At 6,000 FPS that is 30,000 pixels per second, which is more than 30 screen widths per second. At 900 FPS it is 4,500 pixels per second — already too fast. At 14 FPS it is 70 pixels per second, which feels sluggish. The bug is Disease 3 (framerate-dependent logic); the fix is to multiply by `dt`: `pos += vel * dt`. But beware: if `dt` is uncontrolled (as it is here without the §1.3 pacing), then multiplying by `dt` only makes behavior *consistent*, not *correct*. At 14 FPS, an enemy might pass through a wall in one frame because it took a 0.07-second step. The proper fix is the paced loop of §1.3 plus the fixed-timestep updates of Chapter 2.


**Q3.** A graphics programmer on your team says: "I removed the `sleep` at the end of the frame so we can hit higher framerates on high-refresh monitors. Now we run at 240 FPS on a 240 Hz display, much smoother." Three weeks later, a player on a 60 Hz laptop reports that "the game runs at half speed on battery." Connect these two facts.


Hint
The graphics programmer's change interacts badly with something the laptop is doing on battery.


**Answer:** Without a sleep, the game runs as fast as the CPU and GPU can. On a 240 Hz desktop with plenty of power, it reaches 240 FPS. On a 60 Hz laptop on battery, the CPU is being throttled by the OS to save power; the loop can only manage about 30 FPS of actual work. If the game logic uses framerate-dependent constants (Disease 3), 30 FPS produces a "half speed" feeling compared to the 60 FPS the player expects. If the game uses `dt`-scaled logic, the simulation is at least time-correct, but a slow framerate still produces visual stutter and may exceed the safe `dt` for collision (causing tunneling, as Chapter 2 will explain). Either way, the graphics programmer's change confuses "we can render faster on capable hardware" with "we should remove all pacing." The right answer is a paced loop with a configurable target — `TARGET_FPS = 240` for the 240 Hz desktop, `TARGET_FPS = 60` for the laptop — combined with framerate-independent simulation (Chapter 2). Removing the sleep gives you one good case (the 240 Hz desktop) and breaks every other case.


### Think Deeper


**Q1.** Some games (notably competitive multiplayer first-person shooters) deliberately allow uncapped framerates and target very high refresh rates because players perceive lower input latency. How can such a game reconcile that goal with the discipline of this chapter? What architectural choices does it have to make?


**Discussion:** There is a real tension here. Player-visible input latency is the time between a controller event and the resulting pixel change on screen, and that latency can be reduced by sampling input and rendering more frequently. A game that wants extremely low input latency will render at the monitor's refresh rate or higher and try to minimize work between input sampling and the next render. The reconciliation is the key insight of the next chapter: **decouple the update rate from the render rate.** Such a game will typically run its simulation at a fixed timestep (say, 64 Hz for the physics and 128 Hz for the netcode tick) while rendering at the monitor's refresh rate (144, 240, or 360 Hz). Input is sampled at the render rate, the rendered frame interpolates between the most recent two simulation steps, and physics/netcode runs at its own steady clock. So the discipline of this chapter — "pace the loop" — does not say "cap at 60 FPS." It says "the rate of each thing the game does should be a deliberate choice, not an accident of what the hardware happens to permit on this machine right now." The competitive-shooter answer is: simulation at a deliberate rate (often higher than 60), render at the monitor rate, input as often as possible. The architectural unit is the **decoupling**, not the cap.


**Q2.** Suppose you are building a turn-based strategy game. The simulation only advances when the player ends their turn. Does this game have a game loop in the sense of §1.2? If yes, what is it doing between turns? If no, what replaces it?


**Discussion:** Yes, even turn-based games have a game loop, and the loop is doing the same input → update → render cycle. Between turns, `update_world` is doing animation updates, UI animations, camera moves, possibly the AI thinking, and audio mixing. The world's *strategic* state may be frozen between turns, but the world's *visual* state and *input* state are still ticking. The loop runs every frame; it just sometimes has very little work to do. A common architectural mistake in turn-based games is to imagine that "nothing happens between turns" and not have a real loop, which produces frozen UIs, dropped clicks, and broken animations. The right framing: the game loop is mandatory; what it advances per frame is a design choice.


**Q3.** Re-read §1.2's three diseases. Which of them would be hidden, masked, or made worse if you ran the game inside an IDE's debugger with breakpoints? Why might this matter for your debugging strategy?


**Discussion:** Disease 1 (uncontrolled framerate) is **made dramatically worse** in a debugger: every breakpoint hit pauses the entire loop, and stepping through code makes "framerate" meaningless. Disease 2 (coupled update/render) is **structurally unchanged**: the source code still ties the two phases together, though the debugger's interleaving of game and IDE thread work can mask the coupling moment-to-moment (the IDE's window keeps redrawing while your `update_world` is paused at a breakpoint, which can look superficially like decoupling). Disease 3 (framerate-dependent logic) is **hidden** because the irregular pacing of debugger steps prevents you from observing the consistent framerate at which the bug manifests. The strategic point: many timing-related bugs **disappear under the debugger** and reappear at full speed. This is the recurring problem of "works in debug, breaks in release." The debugging strategies that actually work for timing bugs are logging (which preserves real-time pacing), in-game frame-time graphs, and reproducing the bug under instrumentation rather than under interactive debugging. Chapter 22 will return to this in depth.


## Chapter Summary


The game loop is the heartbeat of any real-time game. Each iteration (a frame) handles input, updates the world, and renders. The most common production symptom, "the framerate is doing something weird," almost always traces to one of three loop-level diseases: uncontrolled framerate, coupled update and render, or framerate-dependent logic.


The first prescription is to **pace the loop** with a target framerate and a sleep that absorbs the slack of any frame that finishes early. The pacing makes the framerate predictable, which in turn makes everything else in the game measurable. Measurement requires structure, and the paced loop is the first piece of structure.


In future chapters we will build on this foundation. Chapter 2 will refine pacing into a fixed-timestep simulation, which is the real cure for framerate-dependent logic. Chapter 3 will decouple update from render formally. Chapter 4 will turn the budget itself into a tool for deciding what to optimize. By Chapter 22, when we discuss profiling, the entire vocabulary of "frame," "tick," "budget," and "overshoot" will be load-bearing.


The chapter's main move was not the loop itself; you have seen game loops before. The main move was the **symptom-diagnosis-prescription** method we used to think about it. That method is the spine of this book. Every chapter from here will follow it. When you finish a chapter and ask yourself "what was the symptom, what was the diagnosis, and what was the limit of the prescription?" — you will have learned how to read the chapter properly.


The platformer spine project will appear at the close of most chapters in a similar one-paragraph status update; track it across chapters and you will watch a real-feeling project move through every layer of the book.

© Socratopia — socratopia.appNext →Fixed Timestep vs Variable Timestep: The Symptom of "Physics Glitches at High Framerate"•*Chapter 2 turns this pacing into a fixed timestep, the real cure for the framerate-dependent physics we only papered over here. Want to follow the platformer spine forward and watch the cure land?

Download FreeSocratopia · No reading required · No language barrier