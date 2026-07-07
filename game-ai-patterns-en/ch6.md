# Chapter 6: The Finite State Machine


The Guard Captain has fifteen fields of state. He has a perception layer that fills the buffer. He has emotional indicators that integrate evidence. He has the bones of intent in his `mode` enum. What he doesn't yet have is a clean way to *organize* the transitions among modes.


In Chapter 2 we wrote his decision layer as an if/elif chain. In Chapter 5 we promised that the algorithms in the rest of the book would be bookkeeping over state. This chapter delivers the first such algorithm: the **finite state machine** (FSM). It's the oldest pattern in game AI, the most-shipped pattern in game AI, and the pattern that 60% or so of NPCs in commercial games still use today. By the end of this chapter the Guard Captain will have his first complete FSM, with five states, five transitions, and three lines of hysteresis that make the difference between "feels alive" and "feels twitchy."


## 6.1 What an FSM is, formally


### Definition: Finite State Machine


A **finite state machine** is a tuple `(S, s₀, T, δ)` where:


- `S` is a finite set of states (e.g., `{PATROL, SUSPICIOUS, ALERT, RETURNING, RAID_RESPONSE}`)
- `s₀ ∈ S` is the initial state (e.g., `PATROL`)
- `T` is a set of transition triggers (events or conditions on perceived/stored state)
- `δ: S × T → S` is the transition function: given a current state and a trigger, return the next state


In plain language, this means: an FSM is "a small set of named modes, with rules for how the agent moves between them." At any moment the agent is in exactly one state. Each tick, the FSM checks whether any transition trigger fires; if so, the agent moves to the new state.


That's it. The whole theory fits in five lines. The work of *using* FSMs well in game AI is in the practical details: how triggers are evaluated, how transitions are guarded, how entry and exit actions are organized, and how the FSM hands off to other systems (animation, pathfinding, audio).


A state in an FSM typically carries three pieces of per-state code:


1. **Entry action**: code that runs once when the agent enters the state. (Setting an animation, requesting a path, playing an audio sting.)
2. **Update action**: code that runs every tick while in the state. (Producing the per-tick movement, scanning for transition triggers.)
3. **Exit action**: code that runs once when leaving the state. (Cleaning up the path, stopping the audio.)


The FSM's machinery is what calls entry/update/exit at the right moment.


## 6.2 The Guard Captain's FSM, sketched


Before writing code, sketch the diagram. Five states. The arrows are transition triggers.


```
+-------------+
                    |   PATROL    |  (initial)
                    +-------------+
                    /             \
        suspicion>0.4              high-conf target seen OR
            |                      squad_alert>=0.8
            v                            |
    +---------------+                    v
    |  SUSPICIOUS   |--alert trigger-->+---------+
    +---------------+                  |  ALERT  |
            |                          +---------+
   suspicion&#x3C;0.15 for 5s                   |
            |               raid coord assigns role
            v                               |
    +---------------+                       v
    |   RETURNING   |              +----------------+
    +---------------+              | RAID_RESPONSE  |
            |                      +----------------+
       arrived at home                  |
            |                  raid stand-down OR squad_alert&#x3C;0.3
            v                           |
       PATROL                           v
                                     ALERT (or PATROL if all-clear)
```


Five states. Six arrows. The arrows are the interesting part — each one is a small predicate that gets evaluated every tick to decide whether to move.


Note what's not in the diagram: every state can transition *back* to ALERT if a high-confidence target appears. That kind of "fallback" transition is omitted from the diagram by convention; we'll say it once in code and the diagram stays readable. Real FSM diagrams in shipped games are like circuit diagrams: cluttered if you draw every edge, unreadable if you don't have a convention for what to omit.


> ### Pattern vs Problem
>
>
> **The pattern**: "states with named transitions between them."


> **The problem**: the decision layer needs to be readable by designers, debuggable by engineers, and modifiable by both. An if/elif chain (Chapter 2) is readable for five-line cases and unreadable for fifty-line ones. The FSM organizes the same decision logic into named pieces that humans can reason about independently. The cost is a small amount of bookkeeping; the gain is that designers can talk about "the SUSPICIOUS state" as a thing, not as "lines 47 through 64 of decide()."


## 6.3 Three implementation styles


There are three common ways to implement FSMs in code, with different tradeoffs.


### Style A: Switch-based


```
def decide(captain, percept):
    mode = captain.mode
    if mode == Mode.PATROL:
        return decide_patrol(captain, percept)
    elif mode == Mode.SUSPICIOUS:
        return decide_suspicious(captain, percept)
    elif mode == Mode.ALERT:
        return decide_alert(captain, percept)
    elif mode == Mode.RETURNING:
        return decide_returning(captain, percept)
    elif mode == Mode.RAID_RESPONSE:
        return decide_raid_response(captain, percept)
```


Where each `decide_X` is a small function that checks transition conditions, decides whether to switch state, and returns the per-tick action for the current state.


**Strengths**: trivially fast. Easy to read at small scale. No infrastructure.


**Weaknesses**: doesn't scale. By the time you have 20 states with 5-6 entry/update/exit per state, the switch is a 500-line monster.


### Style B: Table-based


```
TRANSITIONS = {
    Mode.PATROL: [
        (lambda c, p: c.suspicion >= 0.4 and time_in_mode(c) >= 0.5, Mode.SUSPICIOUS),
        (lambda c, p: high_conf_target(p) is not None, Mode.ALERT),
        (lambda c, p: p.squad_alert >= 0.8, Mode.ALERT),
    ],
    Mode.SUSPICIOUS: [
        (lambda c, p: high_conf_target(p) is not None, Mode.ALERT),
        (lambda c, p: c.suspicion >= 0.7, Mode.ALERT),
        (lambda c, p: c.suspicion &#x3C; 0.15 and time_in_mode(c) >= 5.0, Mode.RETURNING),
    ],
    # ... etc.
}
```


The FSM driver consults the table each tick:


```
def fsm_step(captain, percept):
    for (condition, next_mode) in TRANSITIONS[captain.mode]:
        if condition(captain, percept):
            change_mode(captain, next_mode)
            break
```


**Strengths**: the transition logic is data, not code. Designers can edit the table without touching control flow. Easy to add hot-reload.


**Weaknesses**: harder to express stateful entry/update/exit per state; the table mixes well with action dispatch only if you keep them separate. Performance can suffer if the conditions are complex Python lambdas (consider using compiled functions).


### Style C: Object-based (state classes)


```
class PatrolState:
    def enter(self, captain): captain.set_animation_intent("patrol")
    def update(self, captain, percept):
        # transitions
        if captain.suspicion >= 0.4 and time_in_mode(captain) >= 0.5:
            return SuspiciousState()
        if high_conf_target(percept) is not None or percept.squad_alert >= 0.8:
            return AlertState()
        return None
    def exit(self, captain): pass
    def action(self, captain): return Action.PATROL_STEP()
```


The FSM driver:


```
def fsm_step(captain, percept):
    next_state = captain.fsm_state.update(captain, percept)
    if next_state is not None:
        captain.fsm_state.exit(captain)
        captain.fsm_state = next_state
        captain.fsm_state.enter(captain)
    return captain.fsm_state.action(captain)
```


**Strengths**: each state is a self-contained unit with named entry/update/exit. Easy to add new states. Easy to test individual states.


**Weaknesses**: object overhead. More files. Class hierarchies that grow inheritance complexity over time.


### Which to pick


For the Guard Captain, we'll use **Style C** (object-based). The reason is that the states will get richer in later chapters (ALERT gets a substate machine in Chapter 7's HFSM; the BT in Chapter 8 will reuse some action code from each state), and object-based FSMs are the easiest to incrementally extend. In a smaller production scenario (say, the vendor NPC from Chapter 1's exercise — five linear states with simple transitions) Style A or B is often a better fit.


The choice between styles is, in our experience, much less important than the choice between FSM-with-hysteresis and FSM-without-hysteresis (the next section). The pattern is the same; the implementation is bookkeeping.


## 6.4 Hysteresis: the small thing that makes FSMs ship


The Guard Captain's transition rules so far have been written with single thresholds:


- PATROL → SUSPICIOUS when `suspicion >= 0.4`
- SUSPICIOUS → RETURNING when `suspicion &#x3C; 0.15`


What happens when `suspicion` hovers around 0.4? The Captain flickers between PATROL and SUSPICIOUS every tick, each transition firing entry/exit animations, audio cues, and pathfinder requests. The result feels twitchy. This is the **boundary flickering** problem, and it has killed more shipped FSMs than any algorithmic mistake.


The cure is **hysteresis**: the threshold for entering a state differs from the threshold for leaving it.


### Definition: Hysteresis


In an FSM, **hysteresis** is the practice of setting the entry condition for a state at one threshold and the exit condition at a different threshold, such that the agent does not immediately undo the transition. The gap between the entry and exit thresholds is the **hysteresis margin**.


In plain language, this means: once you commit to a mode, you don't leave it until conditions have changed *more* than they did when you entered. The Captain enters SUSPICIOUS at `suspicion >= 0.4`; he leaves SUSPICIOUS only when `suspicion &#x3C; 0.15` (not 0.4). The 0.25 gap is his hysteresis margin.


The Guard Captain's full hysteresis-tuned transition rules:


| From | To | Trigger | Hysteresis comment |
|---|---|---|---|
| PATROL | SUSPICIOUS | `suspicion >= 0.4` | (entry threshold) |
| PATROL | ALERT | high-conf target OR `squad_alert >= 0.8` | direct jump on hard evidence |
| SUSPICIOUS | ALERT | high-conf target OR `suspicion >= 0.7` | escalation |
| SUSPICIOUS | RETURNING | `suspicion &#x3C; 0.15` AND `time_in_state >= 5.0` | exit threshold + dwell time |
| ALERT | RAID_RESPONSE | coordinator assigns role | external trigger |
| ALERT | PATROL | `squad_alert &#x3C; 0.3` AND no target seen in 15s | needs sustained calm |
| RAID_RESPONSE | ALERT | role unassigned OR raid ends | coordinator-driven |
| RETURNING | PATROL | arrived at home post | spatial trigger |


Three forms of hysteresis are visible here:


1. **Threshold gap**: entry at 0.4, exit at 0.15.
2. **Dwell time**: must have been in SUSPICIOUS for at least 5.0 seconds before exiting.
3. **Sustained-condition**: ALERT exits only if `squad_alert` has been below 0.3 *and* no target seen for 15 seconds — not on a single tick of low signal.


All three forms are standard. Most shipped FSMs use a combination. In our experience, dwell-time hysteresis is the single most impactful one — adding a minimum 1-2 second floor on time-in-state cures the majority of twitchy-NPC bugs almost regardless of what other tuning you do.


## 6.5 The Guard Captain's first FSM, fully written


We'll use Style C (object-based) per §6.3, with hysteresis built in. Here is the full code, simplified for clarity:


```
class FSMState:
    """Base class for FSM states."""
    name = "BASE"
    def enter(self, captain): pass
    def update(self, captain, percept) -> 'FSMState | None':
        """Return None to stay in this state, or a new state to transition to."""
        return None
    def exit(self, captain): pass
    def action(self, captain, percept) -> Action:
        """Per-tick action while in this state."""
        return Action.NO_OP()


class PatrolState(FSMState):
    name = "PATROL"

    def enter(self, captain):
        captain.set_animation_intent("patrol")
        captain.movement_speed = captain.base_speed
        captain.last_mode_change = world_time()

    def update(self, captain, percept):
        target = high_conf_target(percept)
        if target is not None:
            return AlertState(target_pos=target.position)
        if percept.squad_alert >= 0.8:
            return AlertState(target_pos=None)
        if captain.suspicion >= 0.4 and time_in_mode(captain) >= 0.5:
            return SuspiciousState()
        return None

    def action(self, captain, percept):
        return Action.PATROL_STEP()


class SuspiciousState(FSMState):
    name = "SUSPICIOUS"

    def enter(self, captain):
        captain.set_animation_intent("suspicious")
        captain.movement_speed = captain.base_speed * 0.85
        captain.last_mode_change = world_time()
        play_audio(captain, "suspicious_grunt")

    def update(self, captain, percept):
        target = high_conf_target(percept)
        if target is not None or captain.suspicion >= 0.7:
            return AlertState(
                target_pos=target.position if target else best_lkp_position(captain)
            )
        # All three forms of hysteresis appear on this exit:
        #   - threshold-gap: enter at suspicion>=0.4 (PatrolState), exit at &#x3C;0.15
        #   - dwell-time: require time_in_mode(captain) >= 5.0
        #   - (sustained-condition is layered above in AlertState, not here)
        if captain.suspicion &#x3C; 0.15 and time_in_mode(captain) >= 5.0:
            return ReturningState()
        return None

    def action(self, captain, percept):
        # Walk toward best-LKP if we have one; otherwise scan in place.
        lkp_pos = best_lkp_position(captain)
        if lkp_pos is not None:
            return Action.INVESTIGATE(lkp_pos)
        return Action.LOOK_AROUND()


class AlertState(FSMState):
    name = "ALERT"

    def __init__(self, target_pos):
        self.target_pos = target_pos
        self.last_target_seen_time = world_time()
        self.last_squad_alert_above_03_time = world_time()

    def enter(self, captain):
        captain.set_animation_intent("alert")
        captain.movement_speed = captain.base_speed * 1.4
        captain.last_mode_change = world_time()
        # Raise squad alarm.
        if world.squad_alert_level[captain.squad_id] &#x3C; 1.0:
            world.squad_alert_level[captain.squad_id] = 1.0
        play_audio(captain, "alert_call")

    def update(self, captain, percept):
        # Track persistent conditions for hysteresis-based exit.
        target = high_conf_target(percept)
        if target is not None:
            self.target_pos = target.position
            self.last_target_seen_time = world_time()
        if percept.squad_alert >= 0.3:
            self.last_squad_alert_above_03_time = world_time()

        # Raid role assigned by coordinator?
        if captain.raid_role is not None:
            return RaidResponseState()

        # Sustained-calm exit: 15 seconds with no target and squad alert low.
        if (world_time() - self.last_target_seen_time >= 15.0 and
            world_time() - self.last_squad_alert_above_03_time >= 15.0):
            return PatrolState()
        return None

    def action(self, captain, percept):
        if self.target_pos is not None:
            return Action.ENGAGE(self.target_pos)
        return Action.LOOK_AROUND()


class ReturningState(FSMState):
    name = "RETURNING"

    def enter(self, captain):
        captain.set_animation_intent("returning")
        captain.movement_speed = captain.base_speed
        captain.last_mode_change = world_time()

    def update(self, captain, percept):
        # Fallback to ALERT if anything happens.
        target = high_conf_target(percept)
        if target is not None or percept.squad_alert >= 0.8:
            return AlertState(target_pos=target.position if target else None)
        # Promotion to SUSPICIOUS if suspicion climbs back.
        if captain.suspicion >= 0.4:
            return SuspiciousState()
        # Done returning?
        if distance(captain.position, captain.home_post) &#x3C; 1.5:
            return PatrolState()
        return None

    def action(self, captain, percept):
        return Action.MOVE_TO(captain.home_post)


class RaidResponseState(FSMState):
    name = "RAID_RESPONSE"

    def enter(self, captain):
        captain.set_animation_intent("alert")
        captain.movement_speed = captain.base_speed * 1.4
        captain.last_mode_change = world_time()

    def update(self, captain, percept):
        if captain.raid_role is None:
            return AlertState(target_pos=best_lkp_position(captain))
        return None

    def action(self, captain, percept):
        # Execute the role assigned by the coordinator. Detail in Chapter 11.
        return action_for_raid_role(captain, captain.raid_role, percept)
```


That's the entire FSM. About 100 lines of code. Compare it to the if/elif chain in Chapter 2: similar in size, but the structure is now navigable. A designer asking "what does the Guard Captain do when suspicious?" reads `SuspiciousState` in isolation. An engineer debugging a transition reads the `update` method of the source state.


The FSM driver, called from the tick loop:


```
def fsm_step(captain, percept, world):
    next_state = captain.fsm_state.update(captain, percept)
    if next_state is not None:
        captain.fsm_state.exit(captain)
        captain.fsm_state = next_state
        captain.fsm_state.enter(captain)
        captain.mode = Mode[next_state.name]
    return captain.fsm_state.action(captain, percept)
```


Three lines of state management. Two lines that read the action. That's the entire FSM-as-decision-layer.


### Common Misconception


Folklore claims FSMs are "too simple" or "too brittle" to ship modern AAA NPC behavior. The truth, as the §6.7 shipped-game section will discuss, is that FSMs ship enormous amounts of modern AAA NPC behavior, usually in hybridized forms (HFSMs, FSMs-of-BTs, BTs-of-FSMs). The right question is not "is FSM enough?" but "how many states does this NPC need?" If the answer is fewer than 10, an FSM (possibly hierarchical) is almost certainly the right pattern. Reaching for behavior trees or planners before the FSM has been pushed to its limits is the new-engineer mistake; Chapter 10 will make this judgment precise.


## 6.6 Why FSMs explode (and what Chapter 7 does about it)


The Guard Captain has five states. He can plausibly survive shipping with this. But suppose the design adds combat:


- ALERT now needs substates: ENGAGE (firing at target), ADVANCE (closing distance), FLANK (moving to a flanking position), RETREAT (falling back to cover), CALL_BACKUP (signaling for squad reinforcement).


Each of those five substates may also need to transition to *each other*. That's 5 × 4 = 20 additional transitions on top of the original 6. The FSM has ballooned from 5 states + 6 transitions to 10 states + 26 transitions. The state diagram fits in a hand-drawn napkin in the first case; it fills a whiteboard in the second.


Now suppose ENGAGE itself needs substates: FIRE_AIMED, FIRE_SUPPRESSING, RELOAD, MELEE. The FSM grows again. And again with substates of FLANK. The exponential blow-up of states-and-transitions is the FSM's fundamental scaling problem. It's the reason the BT (Chapter 8) became the modern standard for combat AI.


Chapter 7 addresses this with the **hierarchical FSM** (HFSM), where the COMBAT cluster becomes a single state at the top level whose internals are their own FSM. This pushes the state explosion down one level of hierarchy. Chapter 8 then introduces the BT as the next escalation.


For the rest of this book, the Guard Captain's PATROL / SUSPICIOUS / RETURNING / RAID_RESPONSE machinery stays an FSM; only the ALERT cluster gets refactored as we add complexity. This is the typical pattern in shipped games: top-level FSM with one or two clusters where the FSM-explosion problem is solved by hierarchy or BTs.


## 6.7 What Shipped Games Actually Do


FSMs are the workhorse of shipped game AI. A handful of citable examples and a broad observation.


**Quake series and the lineage of FPS NPCs.** id Software's Quake (1996) and its successors used FSMs as the core decision layer for nearly every NPC. Quake's `monsters/` source, public since the engine was open-sourced, is full of small per-monster FSMs: the Ogre with its grenade-throw cycle, the Shambler with its lightning-and-melee mix. The pattern continues through the lineage of Doom (1993, 2016 reboot), Quake's many spinoffs, and modern AAA FPS NPCs whose source isn't public but whose external behavior reads as FSM-driven.


**Halo's combat AI**, discussed in Damian Isla's GDC 2005 talk. Halo 2 adopted behavior trees as the top-level decision pattern, but individual NPC behaviors *within* BT leaves are still FSM-style. Chapter 8 §8.5-§8.6 covers this BT-supervisor / FSM-leaves hybrid in detail; the point for now is that FSMs survived the BT transition by moving to a different layer.


**Sims and city builders.** A class of games where most NPCs are FSM-driven without apology. The Sims series (Will Wright and Maxis dev talks) uses utility AI for top-level action selection (Chapter 12) but the executing actions themselves are FSM-style: the Sim is in "eating" or "showering" or "sleeping," and the transitions among them are FSM transitions even when the *choice* among them is utility-driven.


**A broad observation: the FSM ship rate.** Shipping AAA NPC AI in 2026 still ships a lot of FSMs. The post-2010 "behavior trees are the modern standard" narrative is true in the sense that AAA combat AI is now mostly BT-driven at the top level; it's misleading in the sense that the *substrate* of much of that BT-driven AI is still FSMs at the action and animation levels. The Chapter 5 lesson stands: state is the subject; algorithms organize state. FSMs are one organizing pattern; they share the work with BTs, hierarchically and side-by-side, in every shipped AAA game.


## 6.8 Exercises


### Concept Check


**Q1.** State the formal definition of a finite state machine (FSM) given in §6.1, and identify what each of the four components represents in the Guard Captain's first FSM.


Hint
The four-tuple is `(S, s₀, T, δ)`. Match each piece to the Captain's implementation.


**Answer:** A finite state machine is a tuple `(S, s₀, T, δ)` where `S` is a finite set of states, `s₀` is the initial state, `T` is the set of transition triggers, and `δ: S × T → S` is the transition function. For the Guard Captain: `S = {PATROL, SUSPICIOUS, ALERT, RETURNING, RAID_RESPONSE}`, `s₀ = PATROL`, `T` is the set of perception/state predicates that drive transitions (high-confidence target sighting, suspicion threshold crossings, squad-alert level changes, raid-role assignment, arrival at home post, dwell-time-and-calm conditions), and `δ` is encoded by the `update` methods of each state class: each state's update method consults the percept and stored state, evaluates the relevant triggers, and either returns `None` (stay) or returns the new state instance (transition).


**Q2.** What is **hysteresis** in an FSM, and what bug does it cure?


Hint
See §6.4. The bug has a specific name and is the most common shipping failure of FSMs.


**Answer:** Hysteresis is the practice of setting the entry condition for a state at one threshold and the exit condition at a different (typically further-shifted) threshold, so that the agent does not immediately reverse a transition once made. The gap between the two thresholds is the hysteresis margin. It cures the **boundary flickering** bug: when a single threshold is used for both entry and exit, an emotional indicator (or any continuous signal) hovering around that threshold causes the agent to oscillate between states every tick, each oscillation firing entry/exit animations, audio cues, and pathfinder requests. The result is a twitchy, broken-feeling NPC. With hysteresis (e.g., enter SUSPICIOUS at 0.4, leave only at 0.15, or with a dwell-time requirement), once the agent commits to a mode it stays committed until conditions have changed beyond what was needed to enter. In our experience, dwell-time hysteresis (a minimum time-in-state floor) is the single highest-impact tuning knob in shipped FSMs.


**Q3.** Name the three common implementation styles for FSMs described in §6.3 and give one tradeoff for each.


Hint
The styles are switch-based, table-based, and object-based.


**Answer:** (1) **Switch-based (Style A)** — implements the FSM as a `switch` or if/elif chain dispatching on the current state enum. Tradeoff: trivially fast and readable at small scale; becomes a 500-line unreadable monster at 20+ states. (2) **Table-based (Style B)** — encodes transitions as a data structure (e.g., a dictionary mapping state to a list of `(condition, next_state)` pairs). Tradeoff: transition logic is data, not code, so designers can hot-reload changes without rebuilding; harder to express stateful entry/update/exit code per state. (3) **Object-based / state classes (Style C)** — each state is a class with `enter`, `update`, `exit`, and `action` methods. Tradeoff: each state is a self-contained unit, easy to extend incrementally and test in isolation; pays object-overhead and class-hierarchy complexity over time, more files. The Guard Captain uses Style C because it extends cleanly into the hierarchical FSM of Chapter 7.


### Application Problems


**Q1.** *Pattern selection.* Suppose you are designing a vending-machine NPC for a city builder. The vending machine has these visible behaviors: IDLE (humming sound, waiting for customer); ACCEPTING_PAYMENT (lit-up coin slot animation); DISPENSING (drop animation, candy falls); BROKEN (sparks animation, error display, can be repaired by player). State the FSM as `(S, s₀, T, δ)` with concrete triggers, and identify whether you need hysteresis on any transition.


Hint
The states are small in number and transitions are mostly triggered by discrete events (player interactions, breakdown chance). Where would oscillation be a problem?


**Answer:**


- `S = {IDLE, ACCEPTING_PAYMENT, DISPENSING, BROKEN}`
- `s₀ = IDLE`
- `T`: player interaction event "insert coin"; payment validation complete; dispense animation complete; breakdown roll succeeds (random small per-tick probability while in IDLE/ACCEPTING/DISPENSING); player repair interaction.
- `δ`:

IDLE → ACCEPTING_PAYMENT on "insert coin"
- IDLE → BROKEN on breakdown roll
- ACCEPTING_PAYMENT → DISPENSING on payment-validated
- ACCEPTING_PAYMENT → IDLE on payment-invalid (and refund)
- DISPENSING → IDLE on dispense-complete
- DISPENSING → BROKEN on breakdown roll
- BROKEN → IDLE on "player repair" interaction


**Hysteresis**: not needed in the strict sense (no continuous-signal threshold transitions; all triggers are discrete events). However a **dwell time** can be useful for one case: BROKEN → IDLE should require a brief "being repaired" period (say 3 seconds while the player holds the repair button) rather than triggering on a single-tick interaction event, both to make the repair feel substantive and to prevent accidental repair from glancing the machine. That's effectively dwell-time hysteresis on the BROKEN exit. Other transitions are event-driven and inherently single-trigger, so no flickering risk exists.


**Q2.** *Apply to the Guard Captain.* The Guard Captain currently exits ALERT only when `squad_alert &#x3C; 0.3` AND no target has been seen in 15 seconds. A designer wants to shorten this: ALERT should exit when conditions are calm "more quickly." Two proposals are on the table. **Proposal A**: drop the time requirement to 5 seconds. **Proposal B**: drop the time requirement to 5 seconds AND raise the `squad_alert` threshold from 0.3 to 0.5. Which proposal preserves hysteresis better, and what specific bug would the worse proposal introduce?


Hint
ALERT is entered (from PATROL) when `squad_alert >= 0.8`. What's the entry/exit gap in each proposal? What happens when squad_alert hovers near a threshold?


**Answer:** **Proposal A preserves hysteresis better.** The entry condition for ALERT (from PATROL) requires `squad_alert >= 0.8` (or a high-confidence target). The exit condition currently requires `squad_alert &#x3C; 0.3`. The hysteresis margin on squad_alert is 0.5 (0.8 entry, 0.3 exit) plus the 15-second dwell-time floor.


**Proposal A** drops the dwell to 5 seconds but leaves the squad_alert margin at 0.5. The hysteresis on the squad_alert axis is unchanged; only the dwell-time floor shrinks. The Captain may exit ALERT sooner, but he won't flicker because the squad_alert margin still prevents oscillation. The change is a tuning shift in *how quickly* he stands down, not a hysteresis-breaking change.


**Proposal B** drops the dwell to 5 seconds *and* raises the exit threshold to 0.5. Now the hysteresis margin on the squad_alert axis is only 0.3 (entry 0.8, exit 0.5). If squad_alert oscillates around 0.5 (which is plausible — squad_alert is itself an aggregate that other guards' state-changes will push up and down), the Captain will repeatedly enter and exit ALERT. Combined with the shorter dwell time (which allows transitions to happen more often), Proposal B reintroduces the boundary-flickering bug. The specific symptom would be: a guard repeatedly playing the "alert_call" audio sting, repeatedly resetting his movement_speed, and repeatedly changing his animation_intent over the span of seconds, producing exactly the twitchy behavior that hysteresis was introduced to prevent.


**Conclusion**: Proposal A is the safe shortening; Proposal B trades a tunable shift for a hysteresis regression and should be rejected, or modified to keep the squad_alert threshold at 0.3 while shortening the dwell.


### Think Deeper


**Q1.** The chapter cites that "60% or so of NPCs in commercial games" still use FSMs as their core decision pattern, even in 2026. Yet AAA combat AI is widely described as "behavior-tree driven." How can both be true? What does this imply about the way "behavior tree vs FSM" is often framed in AI tooling discussions, and what's the more accurate framing?


**Discussion:** This is a useful frame to internalize because it changes how you think about every later chapter.


Both statements are true because they describe different layers of the same NPC AI stack. AAA combat AI is BT-driven at the top, in the sense that the highest-level decisions (what general behavior is the NPC performing right now: take cover, advance, suppress, melee, retreat) are organized as a behavior tree (Chapter 8). But underneath each BT leaf, the *execution* of that behavior is usually an FSM: "take cover" is itself a small state machine over "move-to-cover," "settle-into-cover," "peek-out," "fire-from-cover," "retreat-from-cover." The BT supervises which-behavior; the FSM executes how-behavior. They're not in competition; they're at different layers of the stack.


The framing "FSM vs BT" is inaccurate because it treats the two as alternative top-level architectures for the entire NPC. Sometimes they are alternatives (a simple NPC may use only an FSM or only a BT). But for moderately complex NPCs, they're more often complementary: the BT picks high-level intent, the FSM (or several FSMs) execute the intent. Chapter 10 will discuss this hybrid explicitly. The more accurate framing is: **state machines and behavior trees are at different scales. State machines organize a small number of well-defined intent modes; behavior trees compose a larger number of behaviors with priority and fallback logic. Most non-trivial NPCs use both.**


A useful implication: when you read a dev talk that says "we replaced our FSM with a BT and shipped much better AI," look carefully at what they did. Often they didn't replace; they added a BT on top and shrank the FSM down to per-behavior execution. The shipping success came from the layering, not the swap. This is the lesson Chapter 7 and Chapter 10 will spell out.


Another implication: if your studio is having an "FSM or BT" architecture debate, the right question is probably "where do FSMs end and BTs begin?" rather than "which one wins?" The boundary is the architecture decision; the choice between them is secondary.


**Q2.** Section 6.6 sketches the FSM explosion when ALERT gets five substates that each transition to each other. The chapter promises that Chapter 7 (HFSM) will handle this. But suppose you wanted to handle it within a pure flat FSM — what design choices could you make to keep the FSM tractable as the state count grows?


**Discussion:** There are several useful answers and they generalize to a working principle.


**Aggressive state factoring.** Combine substates that share most behavior into one state with internal parameters. Instead of separate FIRE_AIMED and FIRE_SUPPRESSING substates, have one FIRE state with an `aiming_mode: AimingMode` parameter inside it. The "state" of the FSM is now `(FSMState, AimingMode)`; the FSM is the outer dimension; the parameter is the inner. This is the **product-of-states-and-parameters** trick. It works well when the substate behaviors share entry/exit logic but differ in update.


**Transition factoring via "global transitions."** Many FSM explosions happen because every state needs an "if hit by surprise attack, go to FLINCH" transition. Adding that transition to every state is O(N) transition count for one rule. Most FSM frameworks let you specify *global transitions* that apply from any state — one rule, applies everywhere. This is a syntactic device but it can shave a flat FSM from "unreadably-many transitions" down to "tractable."


**Explicit substate pools.** Group related states into named pools (combat states, civilian states, debug states) and only allow transitions within a pool or between named adjacent pools. This is the **pseudo-hierarchical FSM**: no nesting, just grouping. Often a 70% solution before reaching for a real HFSM.


**Animation-state-as-FSM-state alignment.** A surprising amount of FSM explosion comes from each animation having its own state. If your animation tree has fifteen states, your FSM tends to grow toward fifteen. The cure is to separate the AI FSM (intent layer) from the animation state machine (execution layer). The AI says "fire weapon"; the animation FSM handles aiming, firing, recoil, reload as its own small machine. This is the layering that the FSM-of-BT hybrid will make explicit in Chapter 10.


**The working principle**: **FSM explosion is usually a sign that the FSM is doing too much.** Look for substructure in the states. Group, parameterize, factor. By the time you've squeezed out the substructure, the remaining FSM is small enough to ship. If the substructure is truly unfactorable, you've hit the point where the HFSM (Chapter 7) or the BT (Chapter 8) is the next refactor.


A related observation: the engineers who ship FSM-driven AI well are usually the ones who instinctively look for substructure when the state count climbs. The engineers who get stuck in the explosion are the ones who treat each new requested behavior as "add another state." It's a habit of thought, and it's worth cultivating.


## Chapter Summary


A **finite state machine** is `(S, s₀, T, δ)`: a finite set of states, an initial state, a set of transition triggers, and a transition function. Each state typically carries entry, update, and exit code, plus a per-tick action. The FSM is the simplest pattern in game AI's working vocabulary and remains the most-shipped pattern, particularly when combined with behavior trees at higher layers (Chapter 8) or with hierarchical extensions (Chapter 7).


The Guard Captain's first FSM has five states (PATROL, SUSPICIOUS, ALERT, RETURNING, RAID_RESPONSE) and six explicit transitions, written in **Style C (object-based)** so that later chapters can extend it incrementally. The complete FSM is about 100 lines of code; the FSM driver is five lines.


**Hysteresis** is the most consequential FSM-shipping practice. Three forms appear in the Guard Captain's transitions: threshold gap (entry at 0.4, exit at 0.15), dwell time (must be in SUSPICIOUS for at least 5 seconds before exiting), and sustained-condition (ALERT exits only on 15 seconds of calm). Without hysteresis, the Captain flickers between modes around threshold boundaries; with it, his transitions read as committed and coherent.


**FSM explosion** is the pattern's fundamental scaling problem: states and transitions grow combinatorially as behaviors are added. Several flat-FSM remedies exist (aggressive factoring, global transitions, substate pools), but past a certain complexity threshold the right move is hierarchy (Chapter 7's HFSM) or behavior trees (Chapter 8). The Guard Captain's PATROL/SUSPICIOUS/RETURNING/RAID_RESPONSE structure will stay an FSM; his ALERT cluster will get the HFSM treatment in Chapter 7 and the BT treatment in Chapter 8.


The shipped-game observation: FSMs are not obsolete. AAA combat AI is BT-driven at the top, but FSM-driven at the per-behavior execution layer. The "FSM vs BT" framing is inaccurate; the layering is the architecture, and most non-trivial NPCs use both at different scales.


Chapter 7 extends the Captain's FSM into a hierarchical FSM (HFSM), promoting the COMBAT substate cluster into a parent state with its own internal FSM. This is the natural next step when the flat FSM begins to feel cramped; HFSMs ship a lot of code that would otherwise be FSM explosions.


## Further reading


- *Quake* source code (id Software, public since the engine open-sourcing; mirrored on GitHub) — direct examples of small per-monster FSMs in shipped commercial NPCs from the 1990s.
- Damian Isla, GDC 2005 — discusses where FSMs live inside the Halo 2 BT (per-leaf execution).
- Will Wright and Maxis dev talks on Sims series — utility-driven top-level selection with FSM-style executing actions.
- Steve Rabin (ed.), *Game AI Pro* — multiple FSM-implementation chapters covering shipped games across genres.


---

© Socratopia — socratopia.app← PreviousState as the Real Subject of Game AINext →Hierarchical FSMs•*Threshold gap, dwell time, and sustained condition—three hysteresis tricks that make the Captain's transitions read as committed instead of flickering near the boundary. Chapter 7 promotes the COMBAT cluster into a hierarchical FSM next.

Download FreeSocratopia · No reading required · No language barrier