# Chapter 2: Perception → Decision → Action


The Guard Captain is standing in the east wing of *The Long Watch*. The game is running at 30 frames per second. Every frame, he is given about 33 milliseconds in which the entire game world is updated, his AI included. Within that 33 ms his AI gets perhaps 0.2 ms, a tenth of one percent of the frame budget, less than the time it takes light to travel sixty kilometers. In that tenth of a percent he has to sense the world around him, decide what to do next, and emit the action that will make him do it.


Chapter 1 introduced him as an autonomous agent. This chapter writes his first tick of code. By the end you will have his perception layer, his decision layer, and his action layer; all in pseudocode, all engine-agnostic, all running inside a budget of two hundred microseconds. We will also be honest about the budget arithmetic, because almost every interesting design decision in shipped game AI comes from running out of time and having to choose what to drop.


The clock starts when the engine calls his `tick()`.


## 2.1 The tick


In every game engine, the AI is given a chance to update at a specific cadence. The interval between updates is the **tick**. Most games tick the AI at the same rate as the renderer. Every frame. Many games tick the AI at a fraction of the renderer's rate to save CPU.


### Definition: The Tick


A **tick** is one invocation of an AI agent's update function. During one tick, the agent gets to perceive, decide, and act once. Ticks are scheduled by the engine, not by the agent. The interval between ticks (the **tick rate**) is the time budget the agent has to do its work.


In plain language, this means: a tick is the unit of time at which AI runs. Sixty ticks per second is "the AI updates every render frame at 60 fps." Ten ticks per second is "the AI updates every sixth frame at 60 fps." The chosen rate is a tradeoff between CPU cost and reaction latency.


Here is the question that drives the rest of the chapter: **what tick rate does the Guard Captain need?** A poorly-answered version of this question is the source of more shipped-game AI weirdness than almost anything else. Let's answer it well.


### What happens at 60 ticks per second


The Guard Captain runs his perception scan every 16.7 ms. He picks up the player's footstep within one frame of it occurring. His suspicion meter increments every frame. He looks instantly responsive. He also burns 60 × N microseconds per second, where N is the cost of one tick. If N is 200 μs and you have 20 Guard-Captain-class NPCs in the level, that's 240 ms per second of CPU on the AI, about 24% of one core. Sustainable on console hardware, sometimes painful on mobile.


### What happens at 10 ticks per second


The Guard Captain runs his perception scan every 100 ms. Worst case, he registers a footstep 100 ms after it happens. Still well within the human perception window; players will not notice a 100-ms reaction latency on a guard who is supposed to be casually attentive. Cost drops to 1/6, under 4% of a core for the same 20 NPCs. Almost every shipped commercial game ticks the bulk of its AI at something close to this rate. The high-frequency 60-tick budget is reserved for the NPCs in active combat, where the player will notice 100 ms of lag.


### What happens at 1 tick per second


The Guard Captain runs his perception scan every second. Now you can ship 1000 of him in the level for the same cost. He also looks broken. A 1-second response time is on the edge of human perception of "thinking": players will read it as "the NPC is slow" or "the NPC didn't see me when he should have." This rate is fine for background NPCs (the vendors in distant towns, the patrolling ships on the horizon) but obviously wrong for combat-relevant guards.


The general rule, which we'll formalize in Chapter 10's six-question diagnostic, is: **tick AI at the rate at which the player will notice a missed response, plus 50% margin.** For a stealth guard who needs to react to footsteps in well under a second, 10-15 ticks per second is the right neighborhood. For a combatant whose reaction time matters in the 50-100 ms range, 30-60 ticks per second is the right neighborhood. For background civilians who never face the player, 1-2 ticks per second is the right neighborhood.


The Guard Captain in this book ticks at 30 Hz during patrol and 60 Hz once he enters the ALERT state. This is the **tick rate boost** pattern, and it's almost universal in shipped games.


> ### Pattern vs Problem
>
>
> **The pattern**: "run the AI loop at a fixed tick rate."


> **The problem**: the player needs to perceive the NPC as reacting at a believable speed, and the studio's CPU budget needs to ship the game on a console with a fixed power envelope. Tick rate is the single biggest knob that trades these two against each other. Every game-AI tuning pass adjusts it for the various NPC classes; few players ever notice, but every player notices when it's wrong.


## 2.2 Perception


The perception layer reads sensor data and updates the agent's internal beliefs about the world. It is the input boundary between the world and the AI loop.


The Guard Captain's perception layer has four sensors. Three are "honest" (they correspond to in-fiction senses that the player can also reason about), one is "cheated" (it gives the Guard Captain information the player has no in-fiction way of knowing about). We'll write all four in pseudocode and then discuss the cheating.


### Vision


A forward cone of half-angle 70 degrees, range 12 meters in lit areas and 5 meters in dim ones. Line-of-sight is required (no seeing through walls). Here's the vision sensor in pseudocode:


```
def vision_sensor(captain, world):
    """Returns the set of (target, confidence) tuples currently visible."""
    visible = set()
    forward = captain.facing
    for target in world.potential_targets_near(captain.position, radius=12.0):
        to_target = target.position - captain.position
        distance = magnitude(to_target)
        # Range depends on lighting at the target's position.
        light = world.light_level_at(target.position)
        max_range = 12.0 if light > 0.5 else 5.0
        if distance > max_range:
            continue
        # Inside the forward cone?
        angle = angle_between(forward, to_target)
        if angle > radians(70):
            continue
        # Line of sight clear?
        if not world.line_of_sight_clear(captain.position, target.position):
            continue
        # Confidence falls off linearly past 80% of max range.
        if distance &#x3C; 0.8 * max_range:
            confidence = 1.0
        else:
            confidence = 1.0 - (distance - 0.8 * max_range) / (0.2 * max_range)
        visible.add((target, confidence))
    return visible
```


A few things to note. The `potential_targets_near` query is a spatial-acceleration step, the world hands us back only nearby targets, not every NPC and player in the level. The cost of vision scales with the number of NPCs the world filter returns, which is typically a handful. The line-of-sight raycast is the expensive line in this function; it's the one you optimize first when perception cost shows up in your profiler.


The **confidence** value is important. The Guard Captain doesn't just see-or-not-see the player; he sees the player with some confidence, and that confidence will go into a believability calculation downstream. Confidence at the perception layer is what distinguishes a guard who "saw something" from one who "saw the intruder clearly."


### Hearing


A circle of radius 8 meters around the Guard Captain. Sound events emitted by the world (footsteps, gunshots, breaking glass) are tested for distance and surface modifier.


```
def hearing_sensor(captain, world):
    """Returns the set of (event, confidence) tuples currently audible."""
    audible = set()
    for event in world.recent_sound_events(within_seconds=0.5):
        distance = magnitude(event.position - captain.position)
        # Surface modifier: carpet softens, metal grates amplify.
        effective_range = 8.0 * event.surface_modifier
        if distance > effective_range:
            continue
        confidence = 1.0 - (distance / effective_range)
        audible.add((event, confidence))
    return audible
```


The `recent_sound_events` query asks the world for sound events emitted in the last half-second, long enough that the Guard Captain can react to a footstep he hears one tick after it was made. The surface modifier is a per-surface number set by the level designer: carpet might be 0.4 (he hears 40% of the normal range), a metal grate might be 1.5 (he hears 50% further than normal).


### Last-known-position memory


This is a stored sensor. When the Guard Captain sees a target with high confidence, he updates the target's last-known-position. Then, even after he loses line-of-sight, he remembers where the target was, with decaying confidence.


```
def update_lkp_memory(captain, visible_set):
    """Update last-known-position memory for each visible target.
    Then decay confidence on memories of targets not currently visible."""
    now = current_time()
    visible_targets = {t for (t, c) in visible_set}
    for (target, confidence) in visible_set:
        if confidence >= 0.7:
            captain.lkp_memory[target] = LKPRecord(
                position=target.position,
                last_seen_time=now,
                confidence=confidence,
            )
    # Decay memories of targets we can't currently see.
    for target in list(captain.lkp_memory.keys()):
        if target not in visible_targets:
            elapsed = now - captain.lkp_memory[target].last_seen_time
            decay = elapsed / 30.0   # full decay over 30 seconds
            captain.lkp_memory[target].confidence -= decay
            if captain.lkp_memory[target].confidence &#x3C;= 0.0:
                del captain.lkp_memory[target]
```


This is where stateful intelligence starts. The Guard Captain who walks toward a corner because "I saw you go around it twelve seconds ago" is reading off `lkp_memory`, not off vision.


### Squad-broadcast hearing


The cheated sensor. The Guard Captain knows when *any* member of his squad has raised the alarm, regardless of whether he is in audible range. This is broadcast over a global comms channel that the player has no in-fiction way of observing.


```
def squad_broadcast_sensor(captain, world):
    """Returns the current squad alert level."""
    return world.squad_alert_level[captain.squad_id]
```


It costs almost nothing to compute. The reason this is "cheated" is that there's no in-fiction radio, no audible shout; the Guard Captain just *knows* the squad's alert level. Why do we cheat here? Because the alternative is to either (a) build a real comms system with line-of-sight audio propagation between guards, which is expensive and brittle, or (b) accept that guards on opposite ends of the level will have inconsistent beliefs about the alert state, which the player will notice as guards near the alarm being alert while distant guards remain unaware. Option (b) breaks the design intent of "coordinated squad response." So we cheat.


This is the kind of decision Chapter 4 will systematize. For now, the principle is: **cheat where the player can't tell you cheated, and don't cheat where they can.**


### Putting perception together


The full perception layer for the Guard Captain, called once per tick:


```
def perceive(captain, world):
    """Run all sensors, return a Percept."""
    visible = vision_sensor(captain, world)
    audible = hearing_sensor(captain, world)
    update_lkp_memory(captain, visible)   # side effect on captain.lkp_memory
    return Percept(
        visible=visible,
        audible=audible,
        squad_alert=squad_broadcast_sensor(captain, world),
    )
```


The shape: a function from world state to a `Percept` struct, with one side effect on the agent's memory. The vision result is computed once and reused for the LKP-memory update; this is the obvious caching that any production version does. The same pattern applies to other sensors with cross-cutting consumers — compute once, hand the result to everyone who needs it.


### Common Misconception


A common new-engineer mistake is to assume that more accurate perception is always better. It isn't. A perception layer that misses no information is one that, downstream, requires the decision layer to *ignore* information so as not to react to every twitch. **It's cheaper to filter at the sensor than to filter at the decision.** This is why our vision sensor has a confidence threshold, why hearing has a surface modifier, and why last-known-position decays. The Guard Captain's perception is intentionally noisy, decayed, and bounded. Not because we couldn't make it perfect, but because perfect perception makes for a worse-feeling NPC.


## 2.3 Decision


The decision layer takes the current `Percept` plus the agent's stored state and picks the next action. In Chapter 6 we'll build the Guard Captain's first FSM-based decision layer; in Chapter 8 we'll rebuild it as a behavior tree. For now, in Chapter 2, we're going to write the simplest possible decision layer, a giant `if`/`elif` chain, and then in Section 2.5 we'll examine why this approach doesn't scale.


```
def decide(captain, percept):
    """Pick the next action given the current percept and stored state."""
    # The most-confidently-visible target right now, if any.
    high_conf_target = max(
        (t for (t, c) in percept.visible if c >= 0.8),
        key=lambda t: distance(captain.position, t.position),
        default=None,
    )

    # The last-known-position with the highest current confidence, if any.
    best_lkp = max(
        captain.lkp_memory.values(),
        key=lambda r: r.confidence,
        default=None,
    )

    # Decision logic.
    if percept.squad_alert >= 0.8 or high_conf_target is not None:
        # Alert: go engage.
        target_pos = high_conf_target.position if high_conf_target else \
                     best_lkp.position if best_lkp else \
                     captain.position
        return Action.ENGAGE(target_pos)
    elif best_lkp is not None and best_lkp.confidence >= 0.3:
        # Suspicious: investigate last-known-position.
        return Action.INVESTIGATE(best_lkp.position)
    elif len(percept.audible) > 0:
        # Heard something but no LKP: look around.
        sound = max(percept.audible, key=lambda e_c: e_c[1])
        return Action.LOOK_AT(sound[0].position)
    else:
        # Nothing of interest: continue patrol.
        return Action.PATROL_STEP()
```


This is an ugly piece of code and it will get uglier as we add behaviors. By Chapter 6 we'll be ready to replace it with a finite state machine; by Chapter 8, a behavior tree. The point of writing it this way first is to make visible what we'll be cleaning up.


But notice that even this ugly chain has structure. There's a *priority*, ENGAGE wins over INVESTIGATE wins over LOOK_AT wins over PATROL. The patterns we'll learn in the next several chapters are, at heart, better ways of expressing that priority. An FSM expresses it as states-and-transitions. A behavior tree expresses it as selector nodes. GOAP expresses it as action costs in a planner. All of them are answering the same question: given a perceived world, what action best matches the agent's job description?


### Definition: Decision Layer


The **decision layer** of an AI agent is the function that maps the current `Percept` plus stored agent state to the next `Action`. It is the part of the agent that makes choices.


In plain language, this means: the decision layer is "the algorithm that picks what to do." Every game-AI pattern we'll meet in the rest of the book: FSM, BT, GOAP, utility, decision tables, even the AI Director, is a different way of structuring the decision layer.


## 2.4 Action


The action layer is the bridge between the chosen decision and the rest of the game. If the decision layer picked `Action.INVESTIGATE(lkp_position)`, the action layer is what turns that into pathfinder calls, animation tags, footstep audio, and any side effects on world state.


```
def act(captain, action, world):
    """Execute the chosen action."""
    if isinstance(action, Action.ENGAGE):
        captain.set_animation_intent("alert")
        captain.path = world.pathfinder.request_path(
            captain.position, action.target_pos, urgency="combat"
        )
        captain.movement_speed = 1.4 * captain.base_speed
        # Side effect: raise squad alarm if not already raised.
        if world.squad_alert_level[captain.squad_id] &#x3C; 1.0:
            world.squad_alert_level[captain.squad_id] = 1.0
    elif isinstance(action, Action.INVESTIGATE):
        captain.set_animation_intent("suspicious")
        captain.path = world.pathfinder.request_path(
            captain.position, action.target_pos, urgency="normal"
        )
        captain.movement_speed = captain.base_speed
        if world.squad_alert_level[captain.squad_id] &#x3C; 0.4:
            world.squad_alert_level[captain.squad_id] = 0.4
    elif isinstance(action, Action.LOOK_AT):
        captain.set_animation_intent("alert_passive")
        captain.facing_target = action.target_pos
        # No path change; no movement.
    elif isinstance(action, Action.PATROL_STEP):
        captain.set_animation_intent("patrol")
        # Path was set when the patrol began; just keep walking it.
        captain.movement_speed = captain.base_speed
```


The action layer touches a lot of subsystems: animation, pathfinder, audio, world state. This is the layer where AI bugs become *visible*. A pathfinder bug here means the Guard Captain walks into a wall. An animation-intent bug means he's running with the patrol shrug. A side-effect bug on `squad_alert_level` means his squad doesn't know to come help. As Chapter 1 said: most "bad AI" bugs are perception bugs or action bugs, not decision bugs.


### One full tick, end to end


Here is the entire AI loop for one tick of the Guard Captain:


```
def tick(captain, world):
    """One AI tick: perceive, decide, act."""
    percept = perceive(captain, world)
    action = decide(captain, percept)
    act(captain, action, world)
```


Three lines. The rest of this book; twenty more chapters, is, at heart, about how to make those three lines work for a real NPC in a real shipped game.


## 2.5 The budget arithmetic, made honest


Let's count microseconds.


For one Guard Captain at one tick:


- Vision sensor: 1 spatial query (5-20 candidate targets) + 5-20 line-of-sight raycasts. Each raycast ~5-10 μs. **Total: 25-200 μs.** This is where the cost lives.
- Hearing sensor: query recent sounds (~5 events typical) + distance check each. **Total: 5-20 μs.**
- LKP memory update: iterate ~5 memory records, do arithmetic. **Total: 1-5 μs.**
- Squad-broadcast sensor: one array read. **Total: &#x3C;1 μs.**
- Decision (if/elif): a handful of comparisons. **Total: 1-5 μs.**
- Action: animation intent set, pathfinder call (when path changes). Pathfinder is the expensive one, 100-1000 μs when invoked. **Total: 1-10 μs when path doesn't change; 100-1000 μs when it does.**


In the typical tick (no path change), the Guard Captain's AI costs about 35-230 μs. Call it 150 μs average. At 30 ticks per second, that's 4.5 ms per second per Captain, about 0.5% of one core. At 20 Captains in the level, 10% of one core. That fits in a console budget.


The expensive ticks are the ones where the pathfinder gets called. The pathfinder cost dominates. This is why every pathfinder in shipped games is asynchronous; the request goes out this tick, the result comes back several ticks later. The action layer pseudocode above is lying to you: in a real engine, `request_path` returns a promise, not a path. We'll come back to this in Chapter 15 when we cover pathfinding properly.


The expensive optimization to know about now is **perception sharing**. If twenty Guard Captains are all looking for the same player, twenty vision sensors are doing twenty redundant line-of-sight raycasts to the same target. A standard production optimization is to share the perception computation across the squad: one perception pass produces a "what does the squad see?" result, and individual Captains read off it. This saves an enormous amount of raycast cost. It also makes squad-level cheating easier: if a Captain is just reading off a shared squad-perception buffer, of course they all have the same beliefs.


## 2.6 What Shipped Games Actually Do


The perception-decision-action loop is so universal it almost goes unmentioned in shipped-game postmortems. It's the shape of the agent, not the technique. Two specific points are worth citing.


**Tick-rate variation across NPC classes.** In Damian Isla's GDC 2005 talk on Halo 2's AI, he discusses how Halo varied AI update rates by NPC class and combat state. Background NPCs got ticked rarely; combat-active NPCs got ticked at near-frame-rate. This is the **tick-rate boost** pattern we covered above. It is, in our experience, present in essentially every shipped commercial game with more than a handful of NPC classes.


**Perception sharing in squad coordination.** The broader pattern of shared squad perception is documented in *Game AI Pro* (the multi-volume anthology edited by Steve Rabin) by multiple contributors from multiple studios. The squad coordinator reads off shared squad beliefs about the player's position; individual soldiers act on those beliefs. This is the engineering substrate of "the squad seems to coordinate." F.E.A.R.'s squad coordinator is the most-cited shipped example of this pattern — its full architecture (separation of GOAP, coordinator, and barks) is detailed in Chapter 4 §4.2 and revisited in Chapter 11; we won't reproduce that here.


## 2.7 Exercises


### Concept Check


**Q1.** Define the **tick** as introduced in this chapter, and state the tradeoff that determines the chosen tick rate for a given NPC.


Hint
A tick is one invocation of the agent's update function. The tradeoff is between two pressures named in §2.1.


**Answer:** A tick is one invocation of an AI agent's update function. The unit of time during which the agent gets to perceive, decide, and act exactly once. Ticks are scheduled by the engine, not by the agent. The tradeoff that determines the chosen tick rate is **reaction latency versus CPU cost**: a higher tick rate (e.g., 60 Hz) means the agent reacts to events within milliseconds and appears responsive, but multiplies the per-frame CPU spent on AI; a lower tick rate (e.g., 10 Hz) keeps cost down but introduces visible reaction latency. The general rule of thumb from §2.1 is to tick at the rate at which the player would notice a missed response, plus a 50% margin, combat-relevant NPCs get high rates, background NPCs get low rates, and a single NPC's rate may shift up when it enters combat (the **tick-rate boost** pattern).


**Q2.** Name the three mandatory layers of the AI loop and state, for each, the input and output of that layer in the Guard Captain's implementation.


Hint
The three layers are perception, decision, and action. Their inputs and outputs are written in pseudocode in §2.2 through §2.4.


**Answer:** (1) **Perception**; input is the current world state plus a reference to the agent itself; output is a `Percept` struct containing visible targets (with confidence values), audible events (with confidence values), the current squad alert level, and a side-effect update to the agent's last-known-position memory. (2) **Decision**, input is the `Percept` from the perception layer plus the agent's stored state (which includes last-known-position memory and any other agent-level facts); output is an `Action` object: for the Guard Captain, one of ENGAGE, INVESTIGATE, LOOK_AT, or PATROL_STEP, possibly carrying a target position as parameter. (3) **Action**, input is the chosen `Action` plus references to the agent and the world; output is none directly, but the layer produces side effects on animation state, pathfinder requests, agent movement speed, agent facing target, and the global squad alert level.


**Q3.** Why does the perception layer for the Guard Captain emit *confidence values* rather than simply "seen or not seen" booleans?


Hint
Read §2.2 and the Common Misconception. The answer is about what gets filtered, and where.


**Answer:** The perception layer emits confidence values because the decision layer needs more than a binary "seen" signal to distinguish a glimpse from a clear sighting. A guard who reacts to every flicker of low-confidence vision will feel jumpy and unbelievable; a guard who reacts only to high-confidence sightings will feel oblivious. By having perception emit a confidence value (1.0 for a clearly-seen target close-up, falling toward 0.0 as range and lighting degrade), the decision layer can threshold differently for different responses: high-confidence sighting triggers ENGAGE, low-confidence sighting triggers INVESTIGATE, very-low-confidence triggers a LOOK_AT only. The Common Misconception in §2.2 makes the deeper point: it is cheaper to filter at the sensor than to filter at the decision layer, because the noise is what differentiates believable from oblivious, and confidence is the canonical way to capture noise at the sensor level.


### Application Problems


**Q1.** *Apply the budget arithmetic.* You're shipping a level with 60 Guard-Captain-class NPCs ticking at 30 Hz. Each tick costs 150 μs on average (as estimated in §2.5). The engine gives the AI subsystem 3 ms per frame at 60 fps. Does the AI fit in the budget? If yes, by how much margin; if no, name two changes that would bring it within budget.


Hint
Convert: 30-Hz ticks at 60 fps means an average of how many AI updates per frame? Multiply by per-tick cost. Compare to 3 ms.


**Answer:** Each NPC ticks at 30 Hz; the engine runs at 60 fps, so on average half of the NPCs tick on any given frame, meaning 30 NPCs per frame contribute AI cost. At 150 μs per tick, that's 30 × 150 μs = 4.5 ms per frame; over the 3 ms budget by 1.5 ms. The AI does not fit. **Two changes** that would bring it within budget: (1) **Drop the tick rate of non-combat NPCs to 10 Hz** so that, at any moment, only the small subset in combat ticks at 30 Hz, while patrolling NPCs tick at 10 Hz. If only 8 NPCs are in combat-tick state, the per-frame cost drops to roughly (4 combat × 150 μs) + (52 patrol × 1/6 × 150 μs) ≈ 600 μs + 1.3 ms ≈ 1.9 ms, fitting comfortably. (2) **Share perception across the squad** so that vision raycasts are computed once per squad rather than once per NPC. If the average squad size is 5, this drops the dominant vision cost by ~80%, bringing per-tick average from 150 μs toward 50 μs and per-frame cost to roughly 1.5 ms. Either change suffices; doing both gives slack for future per-NPC features.


**Q2.** *Identify the layer in which a bug lives.* The Guard Captain has the following observable bug in playtest: he sometimes runs past the player without reacting. After investigation you discover (a) the vision sensor's `potential_targets_near` query returns the player when called at the moment of the run-past, (b) the line-of-sight raycast clears, (c) the confidence value computed for the player is 0.95, (d) the decision layer is called with this percept and returns `Action.ENGAGE`, (e) the action layer requests a path from the pathfinder, (f) the pathfinder returns the previous patrol path because the new request is pending asynchronously, and (g) the Guard Captain continues walking along the patrol path. Which of the three layers (perception, decision, action) is the bug in? Briefly explain why.


Hint
Trace the data from world to behavior. At which step does the chosen action fail to manifest as the right behavior?


**Answer:** The bug is in the **action layer**. Perception (a, b, c) correctly senses the player with high confidence. Decision (d) correctly picks `Action.ENGAGE` given that percept. The action layer (e, f, g) requests a new path but, because pathfinding is asynchronous, the immediate result is the *old* path, the patrol route, and the Guard Captain follows it because the action layer doesn't fall back to anything else in the interim. The decision was right; the perception was right; the action layer's interface to the pathfinder is what fails. The fix is at the action layer: while waiting for the new path, the Guard Captain should either (i) stop and orient toward the new target (so the bug becomes "he stops to look at you" rather than "he runs past you"), (ii) compute a quick direct-line interim path that gets him within line-of-sight of the target until the navmesh path resolves, or (iii) hold the previous path only for one or two ticks before defaulting to "stop." The Chapter 1 point. "most AI bugs are perception or action bugs, not decision bugs", is exactly this case. The decision layer is the part everyone wants to talk about; the bug lives in the boring action plumbing.


### Think Deeper


**Q1.** The Guard Captain's perception layer uses *confidence* as a continuous signal from the sensor up to the decision layer. Suppose instead we threshold at the sensor (the vision sensor returns either "seen" or "not seen," with no confidence value) and let the decision layer handle the rest. What changes in the design? What goes wrong? What goes right? Argue, on balance, which design is better for shipped game AI.


**Discussion:** The thresholded design has real virtues. Booleans are easier to reason about than floats. The sensor layer becomes simpler. The decision layer's branching is cleaner: `if visible: engage` is more readable than `if visible_with_confidence_above_threshold: engage`. Debugging is easier; there's nothing to misread when the value is `True`.


What goes wrong is the spectrum of *almost-seeing*. The Guard Captain's design needs to distinguish "I clearly see the intruder" from "I think I saw something move." With a threshold at the sensor, those collapse into the same `True`. To restore the distinction, you have to either run multiple vision sensors at multiple thresholds (now you have a sensor that emits two booleans, which is just a confidence value with less precision) or push the thresholding logic into the decision layer (where the decision layer needs access to range, light level, and angle, which the sensor was supposed to hide).


In other words: thresholding at the sensor *moves* the complexity, it doesn't *remove* it. The total complexity of the system is the same, but it's now in a worse place: the decision layer, which is supposed to be high-level and authorable, is now reasoning about radians and meters. The principle for shipped game AI is to keep the decision layer abstract: it should be reasoning about *intent* and *priority*, not about geometry, and to push numerical reasoning down into the sensors and up into the action layer. Confidence values are the standard interface between layers, and they're standard for a reason. They preserve the information that the decision layer might want to act on while hiding the low-level details.


This is a deeper recurring theme: when you find yourself wanting to put more logic in the decision layer because "it's easier to debug," ask whether you can push that logic into a sensor or an action. The decision layer should be the thinnest, most authorable part of the system. Chapter 8's behavior trees push this idea further; Chapter 13's decision tables make it explicit.


**Q2.** Section 2.5 mentioned **perception sharing** as a standard production optimization. If all twenty Guard Captains in the level read off a shared "what does the squad see" buffer, what becomes easy and what becomes hard? Sketch one design intent that perception sharing makes harder to achieve.


**Discussion:** What becomes easy: squad coordination. All Captains have a consistent belief about where the player is. The squad-alert-level cheat in §2.2 is almost free now, because the squad already has shared perception. Performance is much better; twenty raycasts become five.


What becomes hard: distinguishing per-Captain awareness. If the design intent is "the Captain on the north end of the corridor should react to a player he individually saw, but the Captain on the south end shouldn't know yet", that intent is hard to express with shared perception. The shared buffer says "the squad saw the player at (x, y, z)" and every Captain reads it. The design that distinguishes north-Captain-aware from south-Captain-unaware has to put the squad-broadcast cheat *behind a delay* or *behind a flag the per-Captain logic checks*, both of which add complexity that defeats some of the optimization's elegance.


A specific design intent that perception sharing makes harder: **the slow alarm spread**. Imagine a design where the alarm propagates from guard to guard over time, the guard who saw the player tells the nearest guard, who tells the next, and so on, so the player feels the alarm rolling toward them like a wave. With shared perception, every guard learns at once; the rolling-wave effect is gone. To restore it, you'd have to deliberately delay the propagation, which is a separate piece of state that has to be wired up.


The general lesson is the engineering version of a famous design principle: optimizations that share state make consistency easier and individuation harder. If your design needs individuation; Captains with their own beliefs, mood, awareness. Sharing perception works against you. If your design needs coherence, a squad that moves and reacts as a unit; sharing perception works for you. The right answer depends on the design intent, not on which is cheaper.


The Guard Captain's design is somewhere in between, which is why the implementation in this book gives him individual perception (vision and hearing scanned per-Captain) but shared *belief* (the squad alert level is shared, the last-known-position is per-Captain but can be shared via blackboard in Chapter 9). The split is deliberate: individuated perception preserves the design intent that different guards in different positions see different things; shared squad alert preserves the coordinated-response feel.


## Chapter Summary


Every game-AI agent runs the same three-layer loop: **perceive → decide → act**. The loop runs at a chosen **tick rate**, balancing reaction latency against CPU cost. Combat-active NPCs tick at near-frame-rate (30-60 Hz); patrolling NPCs tick at 10-15 Hz; background NPCs tick at 1-2 Hz. The **tick-rate boost** pattern, temporarily raising a single NPC's tick rate when they enter combat: is almost universal in shipped games.


The Guard Captain's **perception layer** has four sensors: vision (forward cone, range-modulated by lighting, line-of-sight required), hearing (radius, surface-modulated), last-known-position memory (decaying), and a cheated squad-broadcast channel. The principle is: **cheat where the player can't tell, don't cheat where they can**. Chapter 4 will systematize this idea.


The **decision layer** in this chapter is the simplest possible, an if/elif chain with implicit priority, and we wrote it that way to make visible what the FSM (Chapter 6) and behavior tree (Chapter 8) will clean up. The pattern across all decision-layer approaches is the same: convert (perception, stored state) into (action), with structured priority.


The **action layer** is the bridge to animation, pathfinder, audio, and world state. It is the layer where most "bad AI" bugs live. Engineers underestimate it because the algorithms are boring; players notice it because it's where the AI becomes visible.


The Guard Captain's full per-tick budget is about 35-230 μs in steady state, dominated by vision raycasts. Across twenty NPCs in a level, this is well within console CPU budgets when tick rates are tuned per NPC class. The expensive ticks, the ones where the pathfinder is invoked, are the reason every shipped pathfinder is asynchronous.


Chapter 3 takes the believability-versus-realism question that this chapter punted on (in the squad-broadcast cheat especially) and makes it the explicit design lens. Chapter 4 then maps the full cheating spectrum used in shipped games. By Chapter 5 we'll be ready to talk about what state really is in a game AI, and by Chapter 6 we'll rebuild this chapter's decision layer as a proper FSM.


## Further reading


- Damian Isla, "Handling Complexity in the Halo 2 AI," GDC 2005 — discusses tick-rate variation across NPC classes (the "tick-rate boost" pattern).
- Steve Rabin (ed.), *Game AI Pro* anthology (multiple volumes, many contributors' chapters available as free PDFs from their sites) — covers shared squad perception patterns across multiple shipped games.
- Mat Buckland, *Programming Game AI by Example* (Wordware, 2005) — accessible reference implementation of the perception–decision–action loop and FSM-driven combatant NPCs.


---

© Socratopia — socratopia.app← PreviousThe NPC as Autonomous AgentNext →Believability vs Realism•*One Captain per tick runs 35-230 microseconds, dominated by vision raycasts; twenty NPCs fit fine on console once tick rates are tuned per class. Chapter 3 turns the cheating question into an explicit design lens—want to keep going?

Download FreeSocratopia · No reading required · No language barrier