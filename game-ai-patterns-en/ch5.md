# Chapter 5: State as the Real Subject of Game AI


A confession: most of the chapters in this book are misleadingly titled. They have names like "Behavior Trees" and "GOAP" and "Tactical Position-Finding." Those titles suggest that the subject of each chapter is the algorithm. The subject is not the algorithm. The subject is the state that the algorithm operates on.


Consider the Guard Captain so far. We have given him a vision sensor, a hearing sensor, a last-known-position memory, a confidence-laden percept, a calibration matrix, and a position on the cheating spectrum. We have not yet given him a state machine, a behavior tree, or a planner. He is currently, in code; one if/elif chain in `decide()` from Chapter 2.


How much can we predict about his behavior just from what we already know?


We can predict that when he's perceived nothing of interest he patrols. We can predict that when his LKP memory has a recent target he investigates. We can predict that when his vision sensor returns a high-confidence target he engages. We can predict that the squad-alert level affects his transitions. We can predict that the per-tick "feels watched" cheat will cause him to occasionally turn around when stalked.


What we cannot predict from the algorithm is what specific state he is in *right now*. The state is what makes his behavior at tick 42 different from his behavior at tick 41. The state is what makes him an agent rather than a deterministic input-output function.


This chapter is the argument that **most of what looks like thinking, in shipped game AI, is well-managed state**. The decision-layer algorithms in the rest of the book are bookkeeping over state, not reasoning. Once you see this, every later chapter changes shape. The FSM isn't a thinking pattern; it's a state organization pattern. The behavior tree isn't a planning pattern; it's a state-traversal pattern. The blackboard isn't a memory pattern; it's a shared-state pattern.


By the end of this chapter you will have the Guard Captain's first state struct fully written out. Six fields, defined precisely, with rules for how each one updates. You will have a working vocabulary for the four kinds of state in any NPC. You will be able to articulate when state belongs on the NPC versus in the world. And you will be ready, in Chapter 6, to put a finite state machine over this state and watch its behavior come to life.


## 5.1 The thesis: thought is state


We need to be precise about the claim. The claim is *not* that game AI doesn't do any computation between ticks, obviously it does, every line of `decide()` is computation. The claim is that the *interesting* part of the NPC, the part the player attributes intelligence to, is overwhelmingly carried by what the NPC *remembers* and *believes*, not by what it computes in any given tick.


A Guard Captain who patrols, sees the player flicker for a moment, and walks to that position to look; is he thinking? In one sense, no: each tick his code reads the LKP record and computes a few thresholds. In another sense, yes, across the 20-second arc the player witnesses, he is making *visible* the inner life of a creature who saw something and is now investigating. The visibility of that inner life comes from the LKP record persisting across ticks. The thresholds are bookkeeping. The state is the story.


If you took the same algorithm and ran it on stateless input (the percept and nothing else), the Guard Captain would have no continuous arc. He would have only momentary reactions. The reactions would be locally correct but globally incoherent: the kind of NPC that "feels brain-dead" not because each decision is wrong but because there's no story being told across decisions.


### Definition: NPC State


**NPC state** is the totality of information stored across ticks that affects the NPC's behavior. It includes everything the NPC remembers about the world, everything it believes about itself, every flag, counter, and stored value that an algorithm reads during a tick and writes during a tick.


In plain language, this means: state is everything that *persists*. The vision raycast at tick 42 is a computation. The fact that the result of that raycast got written into `lkp_memory` and is still affecting decisions at tick 240 is *state*. The state is what gives the NPC continuity. Continuity is what the player reads as intelligence.


> ### Pattern vs Problem
>
>
> **The pattern**: "the guard has a suspicion meter that rises when he hears noises and falls when he hears nothing."


> **The problem**: the player needs to see a smoothly-changing alertness in the guard, not the binary "noticed/didn't notice" of stateless reaction. The suspicion meter is the state that *makes that change visible*. A guard without the meter can react to one noise; a guard with the meter integrates a sequence of noises into a building alertness, which is what the player reads as "he's getting suspicious."


## 5.2 The four kinds of state


NPCs accumulate state in four distinct categories. The categories don't share storage, don't share update logic, and have different consequences when they go wrong. Knowing the four by name lets you reason about each independently.


### Category 1: Perceptual buffer


Recent sensory data, retained for a short window. The Guard Captain's `lkp_memory` is a perceptual buffer. So is the buffer of recent audible events used in Chapter 2's hearing sensor. Perceptual buffers have a characteristic shape: they are filled by the perception layer, read by the decision layer, and *decay* over time.


**What makes perceptual buffers special**: they represent the NPC's *beliefs about the world*; facts that may or may not still be true. The Guard Captain believes the player is at the position he last saw them. The player may have moved; the belief is stale; the decay rate controls how long the belief survives.


**Failure mode**: perceptual buffers that don't decay turn into permanent grudges. The Guard Captain who saw the player at coordinates X 300 seconds ago and still believes the player is there will walk around looking pointlessly. The decay rate is the cure.


**The Guard Captain's perceptual buffer**: `lkp_memory: dict[Target, LKPRecord]` where each record carries `position`, `last_seen_time`, and `confidence`. Confidence decays linearly over 30 seconds. Records with confidence ≤ 0 are deleted.


### Category 2: Intent flags


What the NPC is currently *trying* to do. These are the high-level state variables that drive the decision-layer's mode of operation.


In a finite state machine (Chapter 6), the NPC's current state is the canonical intent flag. In a behavior tree (Chapter 8), the BT's currently-running branch encodes it. The flag is the answer to the question "what is this NPC up to *right now*?"


**What makes intent flags special**: they are usually small in number (3 to 10 for most NPCs) and they change relatively slowly compared to perceptual buffers. The Guard Captain's intent flag changes from PATROL to SUSPICIOUS to ALERT over many ticks; the perceptual buffer changes every tick.


**Failure mode**: intent flags that change too fast produce twitchy NPCs that flicker between behaviors. The standard cure is **hysteresis**, once you enter a state, you don't leave it without a stronger signal than was required to enter it. We'll meet hysteresis formally in Chapter 6.


**The Guard Captain's intent flags**: `mode: Mode` where `Mode ∈ {PATROL, SUSPICIOUS, ALERT, RETURNING, RAID_RESPONSE}` and `last_mode_change: TimeStamp` (used for hysteresis).


### Category 3: Knowledge memory


Long-term knowledge that the NPC has accumulated and is unlikely to forget. This includes things like "I have been informed that this area is restricted," "I am the captain of this squad," "I have a key that opens these doors," "the player has killed my brother."


Knowledge memory is the most expensive state category to maintain, because it is the category most likely to need to persist across save/load boundaries and the most likely to require cross-NPC consistency. Most NPCs have very little knowledge memory by deliberate choice.


**What makes knowledge memory special**: it represents *settled facts*, things the NPC will not unlearn through gameplay. Knowledge memory is what makes the Nemesis system (Middle-earth: Shadow of Mordor) work: each named orc has knowledge of their past encounters with the player. Knowledge memory is what makes village shopkeepers remember which customer is which.


**Failure mode**: knowledge memory that the player has no reason to expect produces uncanny moments. The shopkeeper who remembers the player from the tutorial five hours ago, with no in-fiction prompting, reads as spooky rather than coherent. The cure is to make knowledge memory player-readable when used; if the shopkeeper is going to remember the tutorial encounter, the dialogue should reference it explicitly so the player can attribute the memory to the in-fiction character.


**The Guard Captain's knowledge memory**: minimal. `squad_id` (which squad he belongs to), `home_post` (where he returns when nothing's happening), `patrol_route` (the sequence of waypoints). That's it. He does not remember specific past encounters; the believability target doesn't need it and the cost would be unjustified.


### Category 4: Emotional indicators


Continuous-valued state representing the NPC's current "feeling" or "mood." Examples: the suspicion meter mentioned at the start of this section. A morale value that affects retreat threshold. A fatigue value that affects movement speed.


Emotional indicators sit between perceptual buffers (very fast updates) and intent flags (slow updates). They typically update each tick by small amounts, integrating perceptual evidence into a continuous signal.


**What makes emotional indicators special**: they are the place where *gradual change* shows up in the NPC's behavior. The Guard Captain's suspicion rising from 0.3 to 0.4 to 0.5 over a few seconds, then crossing the threshold to flip his mode from PATROL to SUSPICIOUS, is gradual change made visible. A pure intent-flag NPC has no gradual change. Only sudden mode flips.


**Failure mode**: emotional indicators that aren't player-readable get tuned by feel rather than by spec, and tend to drift during development. The cure is to *show* the indicator value in debug UI throughout development, and to playtest with the indicator hidden from QA so that any "the guard feels twitchy" report can be traced back to a specific indicator's curve.


**The Guard Captain's emotional indicators**: `suspicion: float` (0.0 to 1.0, rises with perceptual evidence, decays slowly otherwise), `fatigue: float` (slowly increases during alert states, slowly decreases during patrol, used for the Chapter 12 utility AI to drive off-duty rest choices).


### Definition: The Four Kinds of NPC State


NPC state divides into four categories:


1. **Perceptual buffer**; short-term beliefs about the world, decaying over time.
2. **Intent flags**, what the NPC is currently trying to do.
3. **Knowledge memory**: long-term settled facts about the world or the NPC.
4. **Emotional indicators**, continuous-valued mood/feeling signals that change gradually.


Each category has its own update logic and its own failure modes. Confusing them; for example, storing emotional state in an intent flag, or making perceptual buffer non-decaying, produces predictable bugs.


In plain language, this means: state isn't one thing. It's four different kinds of thing, each handled differently. The art of building a state-driven NPC is in placing each piece of state in the right category.


## 5.3 State on the NPC vs state in the world


A second important distinction: state can live on the NPC itself, or it can live in the world.


**State on the NPC**: the variables stored in the NPC's own data structure. The Guard Captain's `suspicion`, `mode`, `lkp_memory`. Per-NPC.


**State in the world**: variables stored in the world or in shared data structures that multiple NPCs read. The squad-alert-level. The "is the alarm raised" flag. Designer-curated tactical positions. The world's current time of day.


These two locations have different consequences.


**State on the NPC is per-instance and never out of sync.** Each NPC has its own copy. If twenty guards are looking for the player, each guard has its own LKP for the player. The guards' beliefs can differ.


**State in the world is shared and *can* be out of sync between NPC beliefs.** If the squad-alert-level is global, all guards read the same value. There's no inconsistency *in the value*, but the value may not represent any individual guard's perception.


**State on the NPC scales linearly with NPC count.** Each NPC's state has cost. Cutting this cost is the standard tension: the more you push state into the world, the cheaper individual NPCs are, but the more you give up on individuated behavior.


**State in the world is one of the simplest cheats on the cheating spectrum.** The squad-alert channel is world state read by NPCs that have no in-fiction reason to know it. The cheat is invisible because the world-state read is a single line of code.


### A worked example: the alarm


Consider the alarm being raised in the east wing. There are two implementations.


**Implementation 1 (state on the NPC)**: when a guard sees the player, he transitions to ALERT and broadcasts an in-fiction shout. Other guards' hearing sensors pick up the shout. Their `lkp_memory` updates with a "ally is alarmed" record. Their decision layer reads this record and decides to enter SUSPICIOUS (then later ALERT if they continue to receive corroborating evidence). The alarm propagates physically through the world, guard by guard, hearing-range by hearing-range. Total time for the alarm to reach the far end of the east wing: 4-6 seconds.


**Implementation 2 (state in the world)**: when a guard transitions to ALERT, he writes `1.0` to the global `squad_alert_level`. All other guards read `squad_alert_level` each tick and transition immediately based on its value. Total time for the alarm to reach the far end of the east wing: 0 ticks.


The two implementations produce visibly different gameplay. Implementation 1 lets the player potentially silence the alarming guard before he can shout, or kill the relay guard before he can repropagate; Implementation 2 prevents both, once one guard sees you, all guards know. Implementation 1 has the alarm propagating *visibly* as a wave of guards going alert in sequence; Implementation 2 has all guards going alert simultaneously.


Which is right? Depends on the design intent.


If the design wants the alarm-spread to be a gameplay surface the player can interact with; silence the alarming guard!. Then state on the NPC. If the design wants the alarm to feel like an inevitability, once spotted, the squad knows; then state in the world.


The Guard Captain's design uses *both*: the squad-alert-level is state in the world (the Chapter 3 calibration matrix put it there), but it's *bounded* by the requirement that an in-fiction alarm event has actually happened. A guard who *silently* sees the player without making any in-fiction shout doesn't raise squad_alert (the world-state cheat only fires when there's an in-fiction trigger).


This is a subtle design choice and it's the kind that pays off in playtest. The cheat is bounded by the fiction, so the player who silences a guard mid-shout *can* prevent the alarm spread; the cheat is invisible *otherwise* because it correlates with in-fiction events the player can see.


## 5.4 The Guard Captain's state struct


Time to write it all out. Here is the Guard Captain's complete first state struct, in pseudocode:


```
class GuardCaptainState:
    # --- Knowledge memory (set once, rarely updated) ---
    npc_id: str                          # unique identifier
    squad_id: str                        # which squad he belongs to
    home_post: Vec3                      # default position
    patrol_route: list[Vec3]             # sequence of waypoints

    # --- Intent flags (slow-changing) ---
    mode: Mode                           # PATROL, SUSPICIOUS, ALERT, RETURNING, RAID_RESPONSE
    last_mode_change: TimeStamp          # for hysteresis
    raid_role: Role | None               # assigned by squad coordinator in ALERT

    # --- Emotional indicators (gradual change) ---
    suspicion: float                     # 0.0 to 1.0
    fatigue: float                       # 0.0 to 1.0
    alarm_level: float                   # 0.0 to 1.0 (his read of squad threat)

    # --- Perceptual buffer (fast change, decaying) ---
    lkp_memory: dict[Target, LKPRecord]  # last-known-position for each tracked target
    recent_sounds: deque[SoundEvent]     # bounded queue of recent audible events
    facing_target: Vec3 | None           # what he's currently looking at (for LOOK actions)

    # --- Movement / action state (changes per tick) ---
    position: Vec3
    facing: Vec3                         # forward vector
    movement_speed: float
    path: list[Vec3]                     # current pathfinder result; empty when stationary
    current_animation: AnimationIntent
```


That's the entire state struct. About fifteen fields. Note the categorization in the comments, each section corresponds to one of the four kinds of state from §5.2.


A few observations.


The knowledge memory is *tiny*. The Guard Captain doesn't remember individual encounters with the player, doesn't have a personality model, doesn't have inter-NPC relationships. The believability target doesn't need these and the cost would be unjustified. If the design later asks for a Nemesis-style remembering captain, knowledge memory would grow: but it would still be a deliberate, narrow expansion, not a flood of fields.


The intent flags are *small*. `mode` has 5 possible values; `raid_role` has perhaps 4. The Guard Captain has, in total, about 20 distinct intent-flag states across the entire game (5 modes × 4 raid_roles in the ALERT mode, give or take). This is the small number that makes FSMs viable in Chapter 6.


The emotional indicators are *three numbers*. Each is a single float. The behavior generated by three numbers can be remarkably nuanced when those numbers are tuned with care; we'll see this when we put hysteresis on them in Chapter 6.


The perceptual buffer is *bounded and decaying*. The `lkp_memory` has at most a few entries (targets he's been tracking); the `recent_sounds` is a bounded queue. Neither grows indefinitely.


This is, in our experience, what a well-designed NPC state struct looks like. About fifteen fields. Tiny knowledge memory. Small intent-flag space. Three or so emotional indicators. Bounded perceptual buffer. Everything else is action/movement state that exists per-tick.


### Common Misconception


A common engineer-trap is to assume that bigger state structs make smarter NPCs. The opposite is closer to the truth. The Guard Captain's fifteen fields are not the bottleneck on his believability; the *update rules* on those fifteen fields are. Tuning the decay rate on `suspicion`, the threshold for transitioning to SUSPICIOUS, the hysteresis between modes, these tunings are where the believability is won or lost. Adding a sixteenth field rarely makes the NPC noticeably smarter; it usually makes him noticeably harder to tune. The instinct that "more state = more intelligence" is wrong. Better state, well-tuned, beats more state every time.


## 5.5 Updating the state: the tick


The Guard Captain's tick; first written in Chapter 2 as `perceive(); decide(); act();`, now expands. Every step touches state.


```
def tick(captain, world, dt):
    """One AI tick: update state through perceive, decide, act."""
    # --- Perception updates perceptual buffer ---
    percept = perceive(captain, world)
    update_lkp_memory(captain, percept, dt)
    update_recent_sounds(captain, percept)

    # --- Emotional indicators update from percept ---
    update_suspicion(captain, percept, dt)
    update_fatigue(captain, dt)
    update_alarm_level(captain, percept, dt)

    # --- Cheats: stalked-detection ---
    maybe_trigger_feels_watched(captain, percept, world)

    # --- Decision: choose intent (possibly transition mode) ---
    new_mode = decide_mode(captain, percept)
    if new_mode != captain.mode and mode_change_allowed(captain, new_mode):
        captain.mode = new_mode
        captain.last_mode_change = world.now

    # --- Action: produce the visible behavior given current state ---
    action = action_for_mode(captain, percept)
    act(captain, action, world)
```


Notice what this code is *not* doing. It is not "thinking." Every line is bookkeeping over state: update the perceptual buffer, update the emotional indicators, possibly transition the intent flag, dispatch on the intent flag for the visible action. The "intelligence" is in the curves of `update_suspicion` and the thresholds in `decide_mode`. Those are the parts that get tuned.


Let's look at one specific update function, `update_suspicion`; because it is the canonical example of "emotional indicator state" and the canonical place for tuning believability.


```
def update_suspicion(captain, percept, dt):
    """Suspicion rises with perceptual evidence and decays otherwise."""
    # Vision contribution: high if any low-confidence target visible.
    vision_signal = 0.0
    for (target, conf) in percept.visible:
        # A high-confidence target produces less suspicion than ambiguity does.
        # If conf == 1.0, the target is "seen" and the decision layer should go ALERT directly;
        # if 0.3 &#x3C; conf &#x3C; 0.7, the target is "glimpsed" and suspicion should rise.
        if 0.3 &#x3C; conf &#x3C; 0.7:
            vision_signal = max(vision_signal, 0.4)

    # Hearing contribution: any audible event raises suspicion.
    hearing_signal = 0.0
    for (event, conf) in percept.audible:
        hearing_signal = max(hearing_signal, 0.5 * conf)

    # Squad alert contribution: if the squad is alert, suspicion shouldn't fall to 0.
    squad_floor = 0.3 * percept.squad_alert

    # Combine: rise rate proportional to signal; fall rate constant.
    target = max(vision_signal, hearing_signal, squad_floor)
    if target > captain.suspicion:
        captain.suspicion += (target - captain.suspicion) * 2.0 * dt   # rise quickly
    else:
        captain.suspicion -= 0.15 * dt                                   # decay slowly
    captain.suspicion = clamp(captain.suspicion, 0.0, 1.0)
```


Look at how many tunable numbers there are: `0.3 &#x3C; conf &#x3C; 0.7` (the "ambiguity" range), `0.4` (vision contribution magnitude), `0.5` (hearing-to-suspicion ratio), `0.3` (squad-alert floor), `2.0` (rise rate factor), `0.15` (decay rate). Six numbers. Each affects the *feel* of the Guard Captain in playtest. Tuning these six numbers is the difference between a guard who feels paranoid and one who feels asleep.


A typical production tuning session looks like: a designer plays the level with debug UI showing the Guard Captain's suspicion value in real time. They tweak the decay rate until "patrol feels like he's not too jumpy." They tweak the rise rate until "a single footstep doesn't immediately alarm him but two in a row do." They tweak the squad-floor until "after the squad goes alert, individual guards stay vigilant for the right amount of time after the threat is gone." Each tweak is a few minutes of play and a few minutes of code change. Across a development cycle, hundreds of such tweaks happen.


This is what people who haven't shipped game AI underestimate. The code is not where the believability is. The *constants* are where the believability is. And the only way to find the right constants is to play the game, watch the values, and iterate.


## 5.6 What Shipped Games Actually Do


This chapter's thesis. "state is the real subject", is somewhat radical in academic AI but mostly orthodox in shipped game AI. Two examples worth citing explicitly.


**The Sims' object affordance model** (Will Wright, Ken Forbus, and others; discussed in Forbus's published academic work on Sims AI and various Maxis dev talks). The Sims is one of the most state-driven NPC systems ever shipped. Each Sim has a state vector of "needs" (hunger, comfort, hygiene, etc., each as a continuous-valued emotional indicator). Each object in the world has *affordances*, actions it offers and the need-deltas those actions produce ("the fridge offers EAT which restores +30 hunger over 8 minutes"). The Sim's decision layer is *almost* trivial: pick the action whose `(need_delta) / (cost)` ratio is highest, weighted by current need urgency. The complexity is entirely in the state: the need values, the affordance tables, the decay rates of needs over time. The "intelligence" of a Sim is in its state, not its algorithm.


**Halo's behavior trees + blackboard pattern.** As Damian Isla discussed in his GDC 2005 talk on Halo 2, the behavior tree is paired with a blackboard (Chapter 9) that holds the NPC's beliefs about the world: target positions, threat levels, tactical-position assignments. The behavior tree *traverses* this state on each tick to produce action selection. Without the blackboard, the BT has nothing to traverse. The blackboard is shared state across the squad; the BT is per-NPC computation over that state. The shipped intelligence is in the contents of the blackboard, not in the structure of the BT.


The pattern across these examples: **the algorithms are simple; the state is rich**. Game AI that ships at high quality almost always has this shape. The state is what gets the iteration; the algorithm is what gets the architecture review.


## 5.7 Exercises


### Concept Check


**Q1.** Name the four kinds of NPC state introduced in this chapter and give a one-sentence description of what each represents.


Hint
See §5.2. The four categories are perceptual buffer, intent flags, knowledge memory, and emotional indicators.


**Answer:** (1) **Perceptual buffer**, short-term beliefs about the world that the NPC has gathered from its sensors; these decay over time as the beliefs become stale. (2) **Intent flags**; what the NPC is currently *trying* to do, usually a small set of discrete modes (PATROL, ALERT, etc.) that change relatively slowly. (3) **Knowledge memory**, long-term settled facts the NPC has accumulated and is unlikely to forget; typically minimal for most NPCs and only expanded when the design intent demands it (e.g., for Nemesis-style remembering enemies). (4) **Emotional indicators**, continuous-valued "mood" signals (suspicion, morale, fatigue) that integrate perceptual evidence into gradual change in behavior, sitting between the very-fast perceptual buffer and the slow-changing intent flags.


**Q2.** State the chapter's central thesis in one sentence. Why does the author claim that the algorithms in later chapters are "bookkeeping over state, not reasoning"?


Hint
See §5.1 and §5.5.


**Answer:** The central thesis is: **most of what looks like thinking in shipped game AI is well-managed state**, and the decision-layer algorithms (FSM, BT, GOAP) are mechanisms for organizing and traversing state rather than independent reasoning systems. The author calls them "bookkeeping over state" because their per-tick computation is, in essence: read the perceptual buffer, update the emotional indicators, possibly transition the intent flag, dispatch on the intent flag for the visible action. None of these steps perform open-ended reasoning. The "intelligence" the player attributes to the NPC comes from the continuity that state provides across many ticks; the LKP memory that persists, the suspicion meter that integrates evidence, the intent flag that drives consistent behavior over many seconds. Without the state, each tick's decision would be locally correct but globally incoherent; with the state, the tick-by-tick decisions string together into a story the player reads as intent.


**Q3.** Why does the Guard Captain's state struct have *tiny* knowledge memory but *substantial* perceptual buffer and emotional indicators?


Hint
The categories serve different believability targets. Which targets is the Guard Captain trying to hit and which is he not?


**Answer:** The Guard Captain's believability targets are about *current* engagement. He should react to the player, integrate sensory evidence into building alertness, transition coherently among modes, coordinate with his squad. None of these targets require him to *remember the player across encounters*; the game-design moment is the scene at hand, not the cumulative history of the player's actions in this wing. So knowledge memory is minimal: squad_id, home_post, patrol_route, and nothing about prior encounters. The perceptual buffer and emotional indicators, by contrast, are heavily used: the LKP memory makes the "investigating" arc visible across many seconds; the suspicion meter is the substrate of the "feels casually alert" believability target. These are the kinds of state that the Guard Captain's design needs every encounter. A different NPC, say, a Nemesis-style orc who *should* remember the player's past kills; would invert the balance, with substantial knowledge memory and a similar perceptual buffer. The state struct mirrors the believability target.


### Application Problems


**Q1.** *Categorize state pieces.* For each of the following state variables on a hypothetical RPG vendor NPC, identify which of the four state categories it belongs to and briefly justify your choice. (a) The vendor's current dialogue tree node. (b) The vendor's stock of swords (3 left). (c) The vendor's irritation at the player (rises if the player asks repeated questions, falls slowly otherwise). (d) The vendor's home neighborhood (set once at NPC creation). (e) The list of items the player has sold to the vendor in this session.


Hint
Apply the §5.2 categories. Watch for items that look like one category but are actually another.


**Answer:**
(a) **Vendor's current dialogue tree node, intent flag.** This is what the vendor is "currently trying to do" in the dialogue (e.g., greeting, listing wares, completing a sale, saying goodbye). It changes slowly (only on player input) and has a small discrete state space (a handful of nodes).


(b) **Vendor's stock of swords: knowledge memory.** This is a settled fact about the vendor's inventory; it persists across saves, doesn't decay, and the vendor will not forget it without an explicit transaction. (One might argue this is also "world state" in the sense of §5.3, the inventory could be stored on the vendor or in the world, but in either location it functions as knowledge memory.)


(c) **Vendor's irritation at the player, emotional indicator.** Continuous-valued, integrates evidence (repeated questions) into gradual change (irritation rising), decays over time (slow fall). Sits between perceptual buffer (fast) and intent flag (slow) in update rate.


(d) **Vendor's home neighborhood, knowledge memory.** Set once at NPC creation; doesn't update through gameplay; the vendor will not forget where they live without explicit narrative reason. A canonical example of a knowledge memory field that's tiny but crucial.


(e) **List of items the player has sold to the vendor in this session; perceptual buffer.** This is short-term memory of recent events that affects current behavior (perhaps to offer the player a return discount on items they sold). It typically expires at the end of the session or after some bounded time. If it were meant to persist across sessions (as in some games where vendors remember player trade history long-term), it would migrate to knowledge memory; the "in this session" qualification keeps it in perceptual buffer.


**Q2.** *Apply to the Guard Captain. State location decision.* The Guard Captain's design adds a new behavior: when one guard is killed, *the other guards should know* and react with heightened alertness. You have two implementation choices. **Option A**: each guard has a `recent_squad_deaths: deque[NPCID]` perceptual buffer; the dying guard pushes its own ID into the deque of every nearby squadmate (range-checked); each guard's decision layer reads the deque each tick to modify alertness. **Option B**: the world has a `squad_morale: dict[SquadID, float]` table; when a guard dies, the world subtracts a fixed amount from his squad's morale; every guard reads `squad_morale[my_squad]` each tick. Choose one and justify in terms of (1) the cheating spectrum, (2) which design intents each enables or disables.


Hint
Option A is state on the NPC; Option B is state in the world. The choice affects what the player can interact with.


**Answer:** **Pick Option A (state on the NPC, perceptual buffer).** Justification:


**(1) Cheating spectrum:** Option A sits in the *fair information* region, the death of a guard propagates only to nearby squadmates whose hearing/proximity could plausibly detect it. A squadmate at the far end of the wing might not know about the death until later, which is honest. Option B is *heavily cheated*; every guard reads `squad_morale` regardless of in-fiction information transfer; the morale changes instantly and globally. Both implementations would produce a "heightened alertness" effect, but Option A produces it with believable propagation while Option B produces it instantly. The player will, in playtest, notice the difference.


**(2) Design intents enabled or disabled:**


Option A enables: (i) **Stealth play around the dead body**, if the player kills a guard silently and the body is not found by squadmates, the squad never knows; the player can keep proceeding undetected. (ii) **Tactical decisions about killing isolated guards**: players can plan around which guards are "alone enough" to kill without alerting the rest. (iii) **Alarm spread as an interaction surface**, the player can attempt to prevent the propagation by silencing the relay path. All three of these are classic stealth-game pleasures.


Option A disables: nothing important for *this* design.


Option B enables: simpler implementation; no need for proximity checks at death events; easier to reason about in QA testing.


Option B disables: all three of the design intents enabled by Option A. The player who silently kills a guard gets no benefit because the squad-morale drops globally and instantly; the squad's reaction time is identical whether the player killed the guard quietly or noisily; the alarm-spread interaction surface vanishes.


**Conclusion:** For a stealth-game NPC like the Guard Captain, Option A is strongly preferred. The implementation cost is modestly higher (a deque, a range-check at death events), but the gameplay surface it enables is exactly the kind of *learnable system* that stealth games are built around. The Chapter 3 calibration matrix's emphasis on "fair information for sensors that the player can plan around" applies directly here. Note also that the original calibration matrix has the squad-alert-level (one specific signal) as a Region 2 cheat; adding squad-morale as a separate Region 4 cheat would be unjustified drift in the matrix; we've already given ourselves one cheat in this domain, and adding another is over-cheating.


### Think Deeper


**Q1.** The chapter argues that the algorithms in later chapters (FSM, BT, GOAP) are "bookkeeping over state." Is this fair to those algorithms? Argue both sides. What's lost by framing them this way, and what's gained?


**Discussion:** This is a deliberately provocative framing and it benefits from being argued on both sides.


**What's lost by this framing:** the algorithms are genuinely different from each other in structure, expressiveness, and cost. A behavior tree is not the same shape as a state machine; the BT's recursive selector/sequence pattern enables compositional design that an FSM doesn't. A GOAP planner can produce action sequences no designer enumerated, which is a qualitatively different capability than executing pre-authored branches. To call them all "bookkeeping" loses the structural distinctions that matter for choosing among them. Chapter 10's six-question diagnostic for picking among FSM, BT, and hybrid presupposes that the differences are real and consequential. If they're all "bookkeeping," the diagnostic doesn't matter, and yet, in shipped games, choosing the wrong one wastes years.


**What's gained by this framing:** it locates the engineering effort in the right place. New engineers approaching game AI are tempted to spend their effort on the algorithms (which are interesting and have CS-textbook-friendly properties) and underspend on the state (which is the boring substrate). The result is shipped games where the FSM is elegant and the suspicion-meter tuning is broken, which is the typical believability failure mode. The "bookkeeping" framing corrects this misallocation: it says "the algorithm is the second-easiest part; the state and its tuning are the hard part." Engineers who internalize this framing build games where the state is right and the algorithm is whatever-was-most-appropriate; the games ship.


**The honest synthesis:** the algorithms are real and important *and* the state is the deeper subject. The framing of this chapter overcorrects against algorithm-centric thinking; the framing of the next chapters will give the algorithms their due. The truth is that **state plus algorithm together produce the NPC**, and the engineering tradition has historically over-weighted the algorithm and under-weighted the state. This book tries to rebalance by spending Chapter 5 on state first, before any algorithm chapter.


A useful mental model: the algorithm is the structure of the building; the state is the building's contents. You need both, and the structure constrains what contents can fit, but the contents are what the inhabitants experience. NPC AI is a building people live in.


**Q2.** The chapter notes that emotional indicators (suspicion, morale, fatigue) are typically tuned by playtest iteration over many development cycles. This is expensive, a designer iterating on a single constant by feel can take days to find the right value. Suppose you had to design a *tooling* system to make this tuning faster. What would the system show, what would it let you change, and what would it record? Sketch the design.


**Discussion:** This is a real and recurring tooling problem in shipped game AI and several studios have built sophisticated versions. A sketch of a useful design:


**What it would show:** Real-time graphs of each emotional indicator on each NPC, scrolling like an oscilloscope. The Guard Captain's `suspicion` plotted against time, with overlays showing the perceptual inputs (vision-confidence, hearing-confidence, squad-alert) that drove the value. A heatmap visualization of each NPC's `suspicion` over the level; "where in the level are guards getting suspicious?". So designers can see if specific level geometries are triggering unintended responses. A *replay timeline* allowing the designer to scrub back to the moment of a transition (e.g., the moment the Captain entered ALERT) and inspect the state inputs at that moment.


**What it would let you change:** The constants in each update function (the six numbers in §5.5's `update_suspicion` are the canonical example). Hot-reloading of these constants during play so the designer can adjust the decay rate, see the effect immediately, and iterate within minutes rather than the days of edit-rebuild-test cycles. Per-NPC override of constants for A/B testing (Captain #1 gets decay=0.1, Captain #2 gets decay=0.2; how do they feel different in playtest?).


**What it would record:** A continuous log of every transition (when, by whom, due to what state values), every spike in each emotional indicator beyond a threshold, every override of a cheat (the per-tick "feels watched" cheat firing). The log would let post-playtest analysis identify cases where a transition fired at an unintended moment, or an emotional indicator integrated to an unexpected value. Combined with player-input logs from QA sessions, the analysis could trace specific playtest complaints ("the guard felt brain-dead at this moment") back to specific state values that explain why.


**What the tooling would *not* do**, and this is important; is automatically tune the constants. Automatic tuning sounds appealing but it requires a quantitative believability metric that, as Chapter 3 argued, doesn't exist. The tooling makes the human tuning faster; it doesn't replace the human in the loop. The believability target is the player's reading, which is something a designer assesses; the tooling makes the designer's iteration loop tighter.


A useful follow-up: this kind of tooling is the difference between a studio that ships game AI in 18 months and one that ships it in 36. The algorithmic part is what gets taught; the tooling part is what determines whether the algorithms can be tuned to ship. If your studio takes game AI seriously, build the tooling early. If you're learning game AI personally, build a tiny version for whatever toy NPC you're working on; you'll learn more about believability from watching state values live than from reading algorithms in books.


## Chapter Summary


The central thesis of this chapter: **most of what looks like thinking in shipped game AI is well-managed state**. The decision-layer algorithms in the rest of the book, FSMs in Chapter 6, behavior trees in Chapter 8, GOAP in Chapter 11, utility AI in Chapter 12: are mechanisms for organizing and traversing state rather than independent reasoning systems. The state is what gives the NPC continuity across ticks, and continuity is what the player reads as intelligence.


NPC state falls into four distinct categories. **Perceptual buffer** is short-term beliefs about the world, decaying over time. **Intent flags** are slow-changing variables encoding what the NPC is trying to do. **Knowledge memory** is long-term settled facts, usually kept minimal except when the design demands persistence (Nemesis-style remembering NPCs). **Emotional indicators** are continuous-valued mood signals that integrate perceptual evidence into gradual behavioral change. Each category has its own update logic and its own failure modes.


State can live **on the NPC** (per-instance, never out of sync) or **in the world** (shared, cheap, but interfering with individuated behavior). The choice between them is one of the simplest cheats on the cheating spectrum and has direct gameplay consequences, the worked example of the alarm shows how state on the NPC enables stealth gameplay around isolated guards, while state in the world doesn't.


The Guard Captain's complete first state struct is fifteen fields: four kinds of state, properly categorized, with tiny knowledge memory and substantial perceptual buffer + emotional indicators that match his believability target. The struct is now committed and will be used by every later chapter's algorithm.


The expanded `tick()` function shows how state updates and decision-layer dispatch interleave each frame. The `update_suspicion` function shows that *six tunable constants* control the feel of the Guard Captain's suspicion behavior, and that those constants, not the algorithm, are where shipped game AI most often wins or loses. The work of tuning those constants is the work of believability engineering; it is what makes shipped game AI hard.


Two shipped examples (The Sims' object affordances, Halo's BT-with-blackboard) anchor the chapter's thesis in known practice. Both ship rich state with relatively simple algorithms; the intelligence is in the state.


Chapter 6 puts the first algorithm on this state. The Guard Captain's `mode` field becomes the current state of a finite state machine; his transitions become FSM edges; his hysteresis becomes the transition guards. We will write his first complete FSM, with five states, and watch his behavior come alive. The FSM will not be doing the believability work, the state will. The FSM will be doing the organization.


## Further reading


- Kenneth Forbus, published academic work on The Sims AI and object affordances (multiple ACM venues, mid-2000s onward) — the state-driven design philosophy this chapter cites.
- Will Wright dev talks (Maxis, various GDC) — the design philosophy behind The Sims's object-driven utility AI.
- Damian Isla, GDC 2005 — Halo's blackboard-with-BT pattern, the second worked example in §5.6.


---

© Socratopia — socratopia.app← PreviousThe Believable-Cheating SpectrumNext →The Finite State Machine•*The Captain's state struct now holds fifteen fields across four cleanly categorized kinds, and six tuning constants matter more for feel than the algorithm itself. Chapter 6 turns the mode field into his first finite state machine.

Download FreeSocratopia · No reading required · No language barrier