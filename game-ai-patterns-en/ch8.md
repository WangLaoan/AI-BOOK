# Chapter 8: Behavior Trees


The Guard Captain's HFSM from Chapter 7 ships. It has five top-level states, three COMBAT substates, and clean rules for transitions and exits. It will work for *The Long Watch* version 1.0.


Now imagine the design team for version 2.0 hands you a new requirement: the Guard Captain should "fall back to the priority-cover-position closest to his current waypoint, OR if no such cover is within 8 meters, retreat to the door, OR if the door is breached, regroup with the nearest squad member, OR if no squad members are within 15 meters, hold position and call for backup."


In an FSM, this nested fallback is awkward. You can encode it as a transition with a long conditional, or as a chain of intermediate states. In either case the design intent ("try X, otherwise Y, otherwise Z, otherwise W") is buried in the transition logic.


The **behavior tree** (BT) makes this kind of nested fallback its central construct. BTs have a single composition primitive ("selector"), which means "try the first child; if it fails, try the second; if that fails, the third; and so on." The fallback we just described becomes four children of one selector node, each child a small behavior. The structure of the code matches the structure of the design.


This chapter is the BT. By the end of it you will know the seven core node types, the SUCCESS / FAILURE / RUNNING return convention, and how the Guard Captain's HFSM becomes a behavior tree without losing functionality. Chapter 9 will add the blackboard as the BT's memory layer; Chapter 10 will compare FSM, BT, and hybrid for the production decision.


## 8.1 What a behavior tree is


### Definition: Behavior Tree


A **behavior tree** is a hierarchical structure of nodes, evaluated tick by tick starting from the root. Each node, when ticked, returns one of three status codes:


- **SUCCESS**: the node's behavior completed successfully.
- **FAILURE**: the node's behavior could not complete.
- **RUNNING**: the node's behavior is still in progress; tick me again next time.


Nodes fall into two categories: **leaf nodes** (actions and conditions that interact with the world) and **composite nodes** (selectors, sequences, parallels that organize child nodes into compositions).


In plain language, this means: a BT is a tree of behaviors, traversed top-down each tick. The SUCCESS/FAILURE/RUNNING convention is what makes the composition work, a parent node decides what to do based on what its child returned.


The two core composite nodes are the **selector** and the **sequence**.


### The selector (priority OR)


A **selector** ticks its children in order. As soon as a child returns SUCCESS or RUNNING, the selector returns that status and stops. Only if a child returns FAILURE does the selector move to the next child. If all children fail, the selector returns FAILURE.


In design terms: "try child 1; if it doesn't work, try child 2; if that doesn't work, try child 3; ..." The selector encodes priority-with-fallback.


### The sequence (priority AND)


A **sequence** ticks its children in order. As soon as a child returns FAILURE or RUNNING, the sequence returns that status and stops. Only if a child returns SUCCESS does the sequence move to the next child. If all children succeed, the sequence returns SUCCESS.


In design terms: "do child 1; only if it succeeded, do child 2; only if that succeeded, do child 3; ..." The sequence encodes ordered conjunction.


### The selector + sequence pair, illustrated


These two composite nodes, combined, can express a startling range of behaviors. Consider:


```
Selector (root)
├── Sequence: "investigate if I have a recent LKP"
│   ├── Condition: have LKP with confidence > 0.4
│   ├── Action: move toward LKP
│   └── Action: look around at LKP
├── Sequence: "respond to nearby noise"
│   ├── Condition: heard a noise in last 2 seconds
│   ├── Action: face toward noise
│   └── Action: wait 2 seconds
└── Action: patrol step (default fallback)
```


The selector tries the first sequence: if I have an LKP, investigate it. The sequence's condition (have LKP?) gates whether the rest fires. If the condition is FAILURE (no LKP), the sequence fails fast and the selector falls to the second sequence. If the second sequence's condition fails too (no recent noise), the selector falls to the third child (the default patrol step).


This is the most-used pattern in shipped BT-driven NPC AI. Top-level selector ordered by priority, each child a sequence with a guarding condition. New behaviors are added by inserting a new sequence at the right priority position. Designers can read the tree top-down: "highest priority first, lower priority second, default behavior last."


> ### Pattern vs Problem
>
>
> **The pattern**: "tick a tree top-down each tick, with selector for priority and sequence for ordered conjunction."


> **The problem**: the designer needs to see priorities and fallbacks visually, and to insert a new behavior at a chosen priority without rewriting transition logic. An FSM transition that encodes priority makes the priority implicit; a BT selector makes it explicit and structural. The cost is a small amount of per-tick traversal; the gain is that designers and engineers reason about the tree the way they reason about a priority list.


## 8.2 The seven core node types


Across BT implementations, seven node types appear with near-universal consistency. Here they are with one-sentence descriptions and the status code they return.


| Node type | Category | Behavior | Returns |
|---|---|---|---|
| **Action** | Leaf | Performs a unit of work in the world (move, fire, play animation). | SUCCESS when done, FAILURE if impossible, RUNNING while in progress. |
| **Condition** | Leaf | Reads from world or NPC state and tests a predicate. | SUCCESS if true, FAILURE if false. (Never returns RUNNING.) |
| **Selector** | Composite | Ticks children in order; returns first non-FAILURE result. | SUCCESS / RUNNING from a child, or FAILURE if all children failed. |
| **Sequence** | Composite | Ticks children in order; returns first non-SUCCESS result. | FAILURE / RUNNING from a child, or SUCCESS if all children succeeded. |
| **Parallel** | Composite | Ticks all children every tick (typically); returns based on policy (e.g., "succeed if any child succeeds," "fail if any fails"). | Policy-dependent. |
| **Decorator** | Composite (single child) | Wraps one child and transforms its return code (invert, retry-on-failure, timeout, repeat). | Decorator-dependent. |
| **Root** | Composite (often a Selector) | The tree's entry point; tick the root and the rest cascades. | SUCCESS / FAILURE / RUNNING. |


That's the full vocabulary. The combinations are infinite; the primitives are seven.


A few notes on the less-common nodes.


**Parallel** nodes are tricky and most production BTs use them sparingly. The "policy" question, "is the parallel SUCCESS when any child succeeds, when all succeed, or when N succeed?", is the choice that makes parallel hard to get right. A common pattern is the **parallel with monitoring**: one child does the main behavior; another child monitors a condition that should cancel the main behavior; if the monitor's condition fires, the parallel returns FAILURE and the BT moves on. This is one of the cleanest uses of parallel in shipped game AI.


**Decorators** are universally useful and almost always present. The most common decorators are:


- **Inverter**: turn SUCCESS into FAILURE and FAILURE into SUCCESS.
- **Retry**: re-run the child until it succeeds (or after N attempts).
- **Timeout**: if the child hasn't returned in T seconds, force FAILURE.
- **Repeat**: re-run the child a fixed number of times.
- **CooldownGate**: only let the child run if at least T seconds have passed since the last successful run.


Decorators are what let BTs stay clean as behaviors grow. Without decorators, every "try-then-fail-after-timeout" pattern would need an inline timer-state inside the action; with the Timeout decorator, the action stays simple and the timeout is a one-line wrap.


### Common Misconception


An engineer fresh from an academic AI course will sometimes argue that the seven node types are insufficient — that "real" BTs need many more. In practice, the seven are enough for nearly all shipped game AI. Every popular BT library extends the set with conveniences (e.g., "WaitForSeconds," "SetBlackboardKey," "RandomSelector") but these are *sugar*, convenience compositions of the core seven. The novice's instinct to add a new fundamental node type is almost always wrong; the right move is to compose the existing seven into the desired pattern. When this becomes painful, the answer is usually a custom decorator, not a custom composite.


## 8.3 The SUCCESS / FAILURE / RUNNING discipline


The tri-state return is what makes BTs compositional. With only two states (SUCCESS / FAILURE), an action that takes multiple ticks to complete can't communicate "still working" to its parent. With three states, the action can return RUNNING for as many ticks as needed, and parents like Sequence and Selector know to revisit it on the next tick.


A subtle but important implementation detail: when a Sequence's child returns RUNNING, the Sequence remembers which child is running and ticks *that* child again next tick, not from the beginning. Otherwise the multi-tick action would never make progress (each tick would restart from the first child).


Most BT implementations handle this with a "running child pointer" stored on the composite node. When a child returns RUNNING, the composite stores the index. Next tick, the composite ticks the stored-index child directly. When the child eventually returns SUCCESS or FAILURE, the composite clears the pointer and resumes normal sequence/selector behavior.


### A worked example: the Captain's investigate behavior


```
Sequence: "investigate the LKP" (running across many ticks)
├── Condition: have LKP with confidence > 0.4   [SUCCESS each tick]
├── Action: pathfind to LKP and follow path     [RUNNING until arrived]
├── Action: look around for 3 seconds           [RUNNING for 3 seconds]
└── Action: clear LKP from memory               [SUCCESS instantly]
```


Tick 1: condition SUCCESS, pathfind starts → RUNNING. Sequence stores running-index = 1.


Ticks 2-N: pathfind continues → RUNNING. Sequence ticks index 1, gets RUNNING, returns RUNNING.


Tick N+1: pathfind arrives → SUCCESS. Sequence advances to index 2. Looking-around starts → RUNNING. Sequence stores running-index = 2.


Ticks N+2 to N+M: looking-around → RUNNING. Sequence stays on index 2.


Tick N+M+1: looking-around completes → SUCCESS. Sequence advances to index 3. Clear-LKP → SUCCESS. Sequence overall returns SUCCESS.


If at any tick during the investigation a higher-priority sibling of the parent Selector becomes valid (e.g., a high-confidence target appears), the parent Selector's next tick will preempt the investigation sequence: it will re-evaluate from its first child, find the higher-priority child now wants to run, and tick *that*. The investigation sequence is paused; its running-index is preserved but the sequence isn't ticked. If the higher-priority child later fails and the selector falls back to the investigation, the sequence resumes from the saved index (in most implementations; some force a reset on selector re-entry, which is a separate design choice).


This preemption behavior is one of the major reasons BTs handle "what should the NPC do right now?" better than FSMs. The priority arbitration happens at every tick automatically, with no transition writing required.


## 8.4 The Guard Captain as a BT


Here is the Guard Captain's behavior translated from the HFSM of Chapter 7 into a BT. The semantic equivalence is approximate (BTs and HFSMs aren't exact translations of each other), but the visible behavior matches.


```
Selector (root)
├── Sequence: "respond to direct combat"
│   ├── Condition: high-confidence target visible OR squad_alert >= 0.8
│   ├── Selector: "combat behaviors"
│   │   ├── Sequence: "retreat if outnumbered"
│   │   │   ├── Condition: is_outnumbered
│   │   │   ├── Action: query retreat position
│   │   │   └── Action: move to retreat position
│   │   ├── Sequence: "flank if role assigned"
│   │   │   ├── Condition: raid_role == FLANKER
│   │   │   ├── Action: query flank position
│   │   │   └── Action: move to flank position
│   │   └── Action: engage target  (default combat behavior)
│   └── (selector closes; sequence overall returns combat-selector's result)
├── Sequence: "investigate suspicion"
│   ├── Condition: suspicion >= 0.4
│   ├── Action: get best LKP position
│   ├── Action: move to LKP
│   └── Action: look around for 3 seconds
├── Sequence: "return home if lingering low suspicion"
│   ├── Condition: suspicion &#x3C; 0.15 AND time-since-last-mode-change > 5s
│   ├── Condition: not at home post
│   └── Action: move to home post
└── Action: patrol step  (default behavior)
```


Read the tree top-down. The root selector tries each child in order:


1. **Direct combat**: if a high-confidence target is visible or the squad is alarmed, enter the combat selector. The combat selector picks among retreat / flank / engage based on conditions.
2. **Investigate**: if suspicion is up, investigate.
3. **Return home**: if suspicion has dropped and we're not at home, walk home.
4. **Patrol**: if none of the above apply, take a patrol step.


This is the Guard Captain's HFSM from Chapter 7, refactored. The semantics map roughly: combat = COMBAT superstate; investigate = SUSPICIOUS; return home = RETURNING; patrol = PATROL. The substates of COMBAT (ENGAGE/FLANK/RETREAT) become the children of the combat selector.


What's gained: priority is now explicit and visual. Inserting a new behavior at priority position 2.5 (between investigate and return-home) is a one-line tree-edit. Changing the fallback order is a one-line tree-edit. In an HFSM these changes require restructuring transition tables.


What's lost (or at least changed): the explicit "states" of the FSM are now implicit in which-leaf-is-running. The notion of "I'm currently in SUSPICIOUS" is replaced by "the investigate-sequence's running-child pointer is non-null." For some kinds of debugging this is harder to read; most BT systems address it with debug visualizers that highlight the currently-running path through the tree.


The behavior-tree implementation in pseudocode is small. Here is a minimal but functional BT engine:


```
SUCCESS = "SUCCESS"
FAILURE = "FAILURE"
RUNNING = "RUNNING"


class Node:
    def tick(self, captain, percept) -> str: raise NotImplementedError


class Action(Node):
    def __init__(self, fn): self.fn = fn
    def tick(self, captain, percept): return self.fn(captain, percept)


class Condition(Node):
    def __init__(self, fn): self.fn = fn
    def tick(self, captain, percept):
        return SUCCESS if self.fn(captain, percept) else FAILURE


class Sequence(Node):
    def __init__(self, children):
        self.children = children
        self.running_index = 0
    def tick(self, captain, percept):
        # Resume at the running child if we have one.
        for i in range(self.running_index, len(self.children)):
            result = self.children[i].tick(captain, percept)
            if result == FAILURE:
                self.running_index = 0   # reset
                return FAILURE
            if result == RUNNING:
                self.running_index = i
                return RUNNING
            # SUCCESS — advance to the next child this tick.
        self.running_index = 0
        return SUCCESS


class Selector(Node):
    def __init__(self, children):
        self.children = children
        self.running_index = 0
    def tick(self, captain, percept):
        for i in range(self.running_index, len(self.children)):
            result = self.children[i].tick(captain, percept)
            if result == SUCCESS:
                self.running_index = 0
                return SUCCESS
            if result == RUNNING:
                self.running_index = i
                return RUNNING
            # FAILURE — try the next child.
        self.running_index = 0
        return FAILURE


class Inverter(Node):
    def __init__(self, child): self.child = child
    def tick(self, captain, percept):
        r = self.child.tick(captain, percept)
        if r == SUCCESS: return FAILURE
        if r == FAILURE: return SUCCESS
        return RUNNING


class Timeout(Node):
    def __init__(self, child, seconds):
        self.child = child
        self.seconds = seconds
        self.start_time = None
    def tick(self, captain, percept):
        if self.start_time is None:
            self.start_time = world_time()
        if world_time() - self.start_time > self.seconds:
            self.start_time = None
            return FAILURE
        r = self.child.tick(captain, percept)
        if r != RUNNING:
            self.start_time = None
        return r
```


About 70 lines. The Captain's BT is then a tree of these classes, constructed once at NPC initialization. The per-tick cost is one traversal of the active path, which for our 4-level-deep tree is a handful of method calls.


A subtle design choice in the Selector and Sequence code above: when a child returns RUNNING, the composite stores the index and re-enters at that index on the next tick (skipping earlier children). This is **stateful re-entry**. The alternative is **stateless re-entry**: re-evaluate from the first child every tick. Stateless re-entry is cheaper and simpler but recomputes priorities every tick, which is sometimes what you want for "always reconsider the highest priority" trees. Most production BT engines support both with a per-composite flag; we've used stateful re-entry here as the default.


Two implementation details worth flagging because they're easy to get wrong:


1. **The Selector code above resets `running_index` to 0 on FAILURE** (when all children failed). This is correct for the next tick to start re-evaluation from the top. But if you want a "sticky selector" where re-entry preserves the position even after a complete failure, the per-composite flag has to control this branch too.
2. **Preemption semantics are per-composite, not global.** When a parent Selector preempts a Sequence child (because a higher-priority sibling now wants to run), the Sequence's `running_index` is *not* automatically cleared — the next time the Selector falls back to this Sequence, it resumes from where it was. If that's not what you want (often it isn't, since the world has moved on during the preemption), the Sequence needs to expose an `abort()` method that the parent Selector calls before switching away. This is the abort-type choice §8.7 Think Deeper Q2 discusses in depth.


## 8.5 The Halo 2 popularization (cited correctly)


A few paragraphs of history, with the correct citation.


Behavior trees did not originate at Halo. The structure was used in robotics and other autonomous-agent research for years before 2005. What Halo 2 did, and what made BTs the standard for game AI, was *productionize* the structure at AAA scale and explain it publicly in a widely-watched venue.


The talk: **Damian Isla, "Handling Complexity in the Halo 2 AI," GDC 2005.** The slides have been publicly available and the talk has been summarized in dozens of follow-on articles. Isla's central argument was that Halo 1's FSM-based combat AI had hit a complexity ceiling, and that a behavior-tree-based supervisor allowed the Halo 2 team to add new NPC behaviors at a much higher rate while keeping the design comprehensible. The talk explicitly framed BTs as the answer to FSM explosion (the problem we covered in Chapter 6's §6.6 and Chapter 7).


What the talk introduced widely (even if not strictly originally): the SUCCESS/FAILURE/RUNNING discipline, the selector/sequence pair, decorators, and the explicit priority-and-fallback structure. After GDC 2005, the BT became the de facto standard for AAA combat AI within about five years. By 2010, "we use behavior trees" was the default answer in AAA combat-AI dev talks.


What the talk did *not* claim: that BTs replaced FSMs entirely. As Chapter 7 §7.6 noted, Halo's BT-driven combat AI still uses FSMs at the per-leaf-behavior layer. The BT is the supervisor; the FSMs are the workers. Anyone who reads the popular summary "Halo replaced FSMs with BTs" without reading the talk gets the architecture wrong. The talk's actual point was about layering, and Chapter 10's diagnostic will make this layering explicit.


A useful follow-up reading if you want to go deeper: the *Game AI Pro* anthology (multiple volumes, edited by Steve Rabin, free PDFs available online from many of the contributors) contains detailed BT implementation discussions from many shipped games, *Far Cry*, *Halo 3* and beyond, various tactical shooters. The patterns across the anthology are consistent: top-level BT with FSMs at the leaves, blackboards (Chapter 9) for shared memory, tactical-position queries (Chapter 19) for spatial decisions. The BT is the universal supervisor; the rest is the worker layer.


## 8.6 What Shipped Games Actually Do


Behavior trees are the dominant supervisor pattern for AAA NPC AI in 2026. A handful of citable specifics.


**Halo 2 onward** (Damian Isla, GDC 2005; subsequent talks by other Bungie/343 engineers in various venues). The Halo lineage has used BTs for the top-level decision pattern from Halo 2 to the present, with significant evolution in tactical-position queries (Chapter 19) and squad coordination over the years.


**Far Cry series** (Ubisoft, various dev talks, *Game AI Pro* contributors). The Far Cry titles have used BT-driven combat AI throughout the modern series, with extensive use of blackboards for shared squad knowledge and tactical-position queries for cover and ambush selection.


**Crysis series** (Crytek, various postmortems and *Game AI Pro* articles). Similar BT-driven supervisor pattern with significant attention to perception sharing across the squad.


**Unreal Engine's BT system** (Epic Games documentation, public since 2014 or so). Unreal's behavior-tree implementation is a widely-used reference implementation that's shipped many games. The Unreal BT uses the same seven core node types (with Epic-specific extensions and "Services" running alongside the tree for periodic checks), and its blackboard is the shared-memory layer (Chapter 9).


**The "BT plus leaf FSM" hybrid** is so widespread it's barely worth citing, almost every BT-driven shipped game uses FSMs at the leaf-behavior layer. The two patterns aren't competitors; they're cooperative.


What's not BT-driven in shipped games: very simple NPCs (vending machines, scenery NPCs, civilian crowds, these stay FSM- or even reactive-only). Procedural-content systems (Chapter 20, different problem entirely). The AI Director (Chapter 21, utility-AI-driven). And the rare ML-driven NPCs (Chapter 22, different paradigm). For the workhorse domain of "combatant or quasi-combatant NPC in a shipped commercial game," BT is the dominant supervisor pattern, and has been for over a decade.


## 8.7 Exercises


### Concept Check


**Q1.** Define a **behavior tree** and identify the three status codes its nodes return.


Hint
See §8.1. The definition includes the structure and the return convention.


**Answer:** A behavior tree is a hierarchical structure of nodes, evaluated tick by tick starting from the root. Each node, when ticked, returns one of three status codes: **SUCCESS** (the node's behavior completed successfully), **FAILURE** (the node's behavior could not complete), or **RUNNING** (the node's behavior is still in progress and should be ticked again next time). Nodes fall into two categories: leaf nodes (Actions and Conditions, which interact with the world) and composite nodes (Selector, Sequence, Parallel, Decorator, Root, which organize child nodes into compositions). The status-code discipline is what makes BTs compositional: a parent composite decides what to do based on what its child returned (try the next child, return the result, or persist with the same running child next tick).


**Q2.** Explain in plain language the difference between a **Selector** and a **Sequence**, and give one design-intent example of each.


Hint
See §8.1. Selector is OR-like; Sequence is AND-like. Each has a characteristic design use.


**Answer:** A **Selector** ticks its children in order and returns the first non-FAILURE result. In design terms, a Selector encodes "try X; if X fails, try Y; if Y fails, try Z." It is the priority-OR pattern. Example design intent: "if the NPC has a high-confidence target, engage; otherwise if the NPC heard a noise, investigate; otherwise patrol." Each child of the selector is a candidate behavior; the selector tries them top-to-bottom until one succeeds or is RUNNING.


A **Sequence** ticks its children in order and returns the first non-SUCCESS result. In design terms, a Sequence encodes "do X; only if X succeeded, do Y; only if Y succeeded, do Z." It is the ordered conjunction pattern. Example design intent: "to investigate, first check that I have an LKP, then move to the LKP, then look around." Each child of the sequence is a step in a multi-step behavior; the sequence executes them in order and fails fast if any step fails.


The selector is for choosing among alternatives by priority; the sequence is for executing a behavior as a series of ordered steps. They are almost always nested together: a top-level selector with sequence children, each sequence guarded by a condition that determines whether its branch is currently applicable.


**Q3.** Why does the SUCCESS / FAILURE / RUNNING convention need three states rather than two? What would break if RUNNING were eliminated?


Hint
See §8.3. Multi-tick actions and parent re-entry are the key.


**Answer:** The RUNNING status is what allows multi-tick actions to communicate "still in progress" to their parents. With only SUCCESS / FAILURE, an action that takes many ticks to complete (move-to-position, look-around-for-3-seconds, play-a-7-second-animation) would have no way to express "I am partway through; tick me again next time without advancing the sequence." Without RUNNING:


- The action would have to return SUCCESS prematurely (claiming completion before completing), which would advance the parent sequence to the next child too early.
- Or the action would return FAILURE while not actually having failed, which would cause the parent selector to fall through to the next child.
- Or some hidden state would have to be tracked outside the tree, defeating the BT's compositional simplicity.


With RUNNING:


- Multi-tick actions return RUNNING for as many ticks as needed.
- Parents like Sequence store a "running-child pointer" so that on the next tick they re-enter the running child rather than starting from the beginning.
- Higher-priority preemption works cleanly: a parent selector re-evaluates each tick, and if a higher-priority child now wants to run, the previously-running child is paused (its running-child state preserved by its parent composite, but not ticked this frame).


In short: RUNNING decouples the tick rate from the behavior's duration. A behavior can take 1 tick or 1000 ticks; the BT handles both gracefully. This is what makes BTs viable as supervisors for behaviors at the seconds-to-minutes timescale that game AI needs.


### Application Problems


**Q1.** *Pattern selection.* You're designing a fishing-village NPC who: (a) sells fish at his market stall during morning hours; (b) walks home at noon, eats lunch, sleeps for an hour; (c) walks to the dock in the afternoon and fishes; (d) walks home in the evening and sleeps until morning. Design a BT for this NPC and identify whether the root should be a Selector or a Sequence, justifying your choice.


Hint
The NPC's day has four phases driven by time of day. Is the relationship "try each in priority order" (selector) or "do each in sequence" (sequence)?


**Answer:** **Root is a Selector**, with four time-of-day-guarded sequence children. The day's behaviors are time-gated alternatives, at any moment only one is applicable, and which one depends on the time of day. The selector's job is to choose the applicable one.


Here is the tree:


```
Selector (root)
├── Sequence: "morning market"
│   ├── Condition: time is 06:00-12:00
│   ├── Selector: market behaviors
│   │   ├── Sequence: "serve customer"
│   │   │   ├── Condition: customer present
│   │   │   ├── Action: greet customer
│   │   │   ├── Action: take payment
│   │   │   └── Action: hand over fish
│   │   └── Action: stall idle (wait)
├── Sequence: "midday return and sleep"
│   ├── Condition: time is 12:00-14:00
│   ├── Action: walk home
│   ├── Action: eat lunch
│   └── Action: nap until 14:00
├── Sequence: "afternoon fishing"
│   ├── Condition: time is 14:00-18:00
│   ├── Action: walk to dock
│   └── Action: fish
└── Sequence: "evening return and sleep"
    ├── Condition: time is 18:00-06:00 (next day)
    ├── Action: walk home
    └── Action: sleep until 06:00
```


The root is a Selector because the four sequences are alternatives (the time-of-day condition determines which one applies). If the root were a Sequence, all four would have to succeed in order — meaning the NPC would do morning market, then return-and-sleep, then fish, then evening-and-sleep, all in sequence on every tick — which is wrong: the day's phases aren't a sequence to be executed once; they're a set of alternatives, one of which is active depending on time.


The internal sequence within "morning market" (serving a customer) is correctly a sequence: greeting, taking payment, and handing over fish must happen in that order to be a coherent transaction. The internal selector around "stall idle vs serve customer" is correctly a selector: when a customer is present, serve them; otherwise idle. The pattern of nested selector-then-sequence within an outer selector is the canonical BT shape for "NPC with multiple time-or-condition-gated behaviors, each composed of an ordered sequence."


**Q2.** *Apply to the Guard Captain.* The current BT in §8.4 has "respond to direct combat" as the first child of the root selector. Suppose a designer wants to add a new highest-priority behavior: "if a friendly NPC is being attacked within 10 meters AND I have line-of-sight, intervene." Where in the tree does this new behavior go, and is it a Selector child or a Sequence child? Show the modified tree fragment.


Hint
"Highest priority" means it should be tried first. The behavior itself has a guarding condition (friendly attacked and visible) and then actions. Match this to selector vs sequence.


**Answer:** The new behavior becomes a **new first child of the root Selector**, structured as a **Sequence** because it has a guarding condition plus actions to execute when the condition holds:


```
Selector (root)
├── Sequence: "intervene to protect friendly"   [NEW: highest priority]
│   ├── Condition: friendly NPC under attack within 10m AND line-of-sight clear
│   ├── Action: face the attacker
│   ├── Action: move to attacker's position (urgency: combat)
│   └── Action: engage attacker
├── Sequence: "respond to direct combat"   [previously first child]
│   ├── Condition: high-confidence target visible OR squad_alert >= 0.8
│   ├── Selector: "combat behaviors"
│   │   ├── ... (unchanged)
├── Sequence: "investigate suspicion"   [unchanged]
│   ├── ...
├── Sequence: "return home if lingering low suspicion"   [unchanged]
│   ├── ...
└── Action: patrol step   [unchanged]
```


The new behavior is a Sequence because it has the canonical "condition gates the actions" structure: first check that the condition is true (Condition node returns SUCCESS), then execute the actions in order (face, move, engage). The Sequence fails fast if the condition fails (no friendly being attacked, or no line-of-sight), allowing the root Selector to fall through to the next priority.


The new behavior is the *first* child because the design intent is "highest priority." The root Selector tries children in declaration order; making this the first child means every tick the Selector first tries to intervene; only if the intervention condition fails (or completes) does the Selector consider the existing combat behavior, then suspicion, then patrol.


This is the canonical pattern for "add a new highest-priority behavior to a BT." It is a one-line tree edit and reads naturally: the new intervention sits visibly above existing behaviors, making the priority explicit. Achieving the same outcome in an FSM would require adding a new state plus transition logic from every existing state to the new state, which is the FSM-vs-BT tradeoff in miniature: BTs handle priority insertion as a structural edit, FSMs handle it as transition-table modifications.


### Think Deeper


**Q1.** The chapter argues that BTs and FSMs are complementary, not competitors — BT at the top, FSM at the leaves. But many engineers spend years arguing "BTs are better than FSMs" or vice versa. Why does this debate persist if the answer is "use both at different layers"? What's at stake for the engineers on each side?


**Discussion:** This is a more interesting question than it looks. The debate persists because both camps are reasoning about different problems and using "FSM" and "BT" to mean different things.


The **FSM camp** is often thinking about animation state, per-behavior execution, or small fixed-state-count NPCs (vendors, scenery, civilians). For these problems, FSMs are genuinely simpler and BTs are over-engineering. The FSM camp's concern is the cargo-cult adoption of BTs for problems that don't need them — junior engineers who add a behavior-tree framework dependency for a vending machine, when 30 lines of switch-based FSM would have shipped fine.


The **BT camp** is often thinking about combat AI, AAA NPC supervision, or any system with priority-and-fallback complexity. For these problems, FSMs explode and BTs scale gracefully. The BT camp's concern is the legacy attachment to FSMs for problems that have outgrown them — senior engineers who add their fifteenth top-level FSM transition because they've always used FSMs and don't see that the tree structure would simplify the design.


Both camps are partially right and the disagreement is largely about what *kind* of NPC AI is being discussed. The "BT vs FSM" framing collapses this distinction and makes the debate unwinnable.


What's at stake for each:


For the **FSM camp**: engineering simplicity. They don't want to drag in BT framework code, run a BT visualizer, or learn a new mental model for problems where a small FSM ships in an afternoon. They're often correct that the BT is unnecessary; they're sometimes wrong that the BT is unnecessary because the problem is bigger than they're treating it.


For the **BT camp**: scalability. They've seen FSMs explode in production and have learned (often the hard way) that the BT structure scales better past a certain complexity threshold. They're often correct that the FSM-only path will hurt later; they're sometimes wrong that every NPC needs a BT just because *some* NPCs do.


The mature view is:


- Small NPCs (few states, no priority complexity): FSM.
- Medium NPCs (some priority complexity, some multi-tick behaviors): HFSM or BT depending on team familiarity and the specific design.
- Large NPCs (combat AI, full priority-and-fallback complexity): BT at the supervisor layer with FSMs at the per-behavior execution layer.


The debate persists because most engineers have only worked on one or two NPC scales and generalize from their experience. The engineer who has shipped both a vending machine FSM and a Halo-class combat BT knows when to use each. Most engineers haven't shipped both, so they have a default answer based on what they've shipped.


A useful follow-up: if you're early in your career, try to ship at least one of each. The intuition you build is worth more than any framework-choice debate. Chapter 10's diagnostic is, in a sense, a substitute for that intuition; it tries to formalize the answer for engineers who haven't built it up yet.


**Q2.** Section 8.3 mentions that BTs preserve a "running-child pointer" so multi-tick actions can resume mid-sequence. But this stateful re-entry creates a subtle question: when does the running state get cleared? Specifically, if the BT preempts to a higher-priority branch and then returns to the previously-running branch, should the running-child pointer survive the preemption or reset? Argue both sides and identify which choice most production BTs make.


**Discussion:** This is a genuinely subtle production question and BT frameworks make different choices.


**Argument for preserving running-child pointer through preemption:**


The behavior in progress is *paused*, not *abandoned*. The Captain was midway through investigating an LKP; he gets preempted by a higher-priority direct-combat trigger; after combat ends, he returns to investigating. Preserving the running-child pointer means he resumes the investigation from where he left off — moving toward the LKP, then looking around — rather than restarting the sequence from "check LKP again." This produces continuous-feeling behavior: the Captain remembers what he was doing and picks up where he left off.


The argument is cleanest when the preemption is brief (a few seconds of combat, then back to investigating). Restarting the sequence in that case would mean rechecking the LKP condition (which probably still holds), re-requesting the path (which the pathfinder might cache, but might not), and generally redoing already-completed steps. The believability target — "the Captain coherently does what he was doing" — is better served by preserving state.


**Argument for resetting running-child pointer on preemption:**


After a preemption, the world has changed. The LKP that was being investigated may no longer be the most-relevant LKP. The path that was being followed may no longer be valid (combat may have moved the Captain). Resuming a paused sequence mid-step can produce visible nonsense: "the Captain finishes a fight, then walks 5 meters toward a position that was the LKP 30 seconds ago but is now irrelevant."


Resetting forces re-evaluation: when the selector returns to the investigate sequence, it ticks from the first child (the LKP condition), which may now fail (LKP decayed during combat), in which case the selector correctly falls through to the next behavior. The reset is the safe default.


**Which most production BTs make**: the answer varies by framework. Unreal's default behavior, as documented in Epic's BT docs, is to reset on preemption (selector re-enters from the first child). Many custom BT systems offer a per-composite "abort type" that lets the designer choose: "abort children when a higher-priority condition fires" (reset semantics) vs "pause and resume" (preserve semantics). The choice is a design decision per behavior: brief-preemption behaviors usually preserve; long-preemption behaviors usually reset.


The deeper principle: **BTs have hidden state in the running pointers, and the discipline of when to clear that state is part of the BT's design language.** Engineers who don't think about this end up with bugs where NPCs resume long-stale behaviors after preemptions. Engineers who set the right per-composite policies for each behavior ship cleaner-feeling NPCs.


In our experience the right default for the Guard Captain's tree is: reset on preemption for the high-level investigate/return-home/patrol behaviors (these can be re-evaluated freshly), and preserve for the combat sub-tree's behaviors (mid-flank movement should not be casually abandoned by selector re-entry). Per-composite policy choice. This is the kind of tuning that, like FSM hysteresis (Chapter 6), separates shippable BTs from twitchy ones.


## Chapter Summary


A **behavior tree (BT)** is a hierarchical structure of nodes, evaluated tick by tick from the root. Each node returns one of three status codes: **SUCCESS**, **FAILURE**, or **RUNNING**. The seven core node types are: Action and Condition (leaves), Selector and Sequence and Parallel (composites that arrange children), Decorator (composite that wraps a single child to transform its return), and Root (the entry point). Together they're sufficient for nearly all shipped game AI.


The **Selector** ("priority OR") ticks children in order and returns the first non-FAILURE. The **Sequence** ("ordered AND") ticks children in order and returns the first non-SUCCESS. Nesting selectors with sequences as children, each sequence guarded by a condition, is the canonical BT shape for priority-and-fallback decision logic. Decorators (Inverter, Timeout, Retry, Repeat, CooldownGate) extend the vocabulary without adding new fundamental node types.


The **SUCCESS / FAILURE / RUNNING** convention is what makes BTs compositional. RUNNING allows multi-tick actions to communicate "still in progress" to their parents, and stateful composites (running-child pointers) re-enter at the right child on subsequent ticks. Selector-level preemption gives BTs their characteristic ability to interrupt low-priority behaviors when high-priority ones become valid.


The Guard Captain's HFSM from Chapter 7 was refactored into a BT in §8.4. The root is a Selector with four children: combat (a sub-selector with retreat / flank / engage), investigate, return-home, and the default patrol step. The visible behavior matches the HFSM's; the structural edits (adding a new priority, reordering fallbacks) become one-line tree changes.


A minimal BT engine fits in about 70 lines of pseudocode. Real BT frameworks (Unreal's BT, *Game AI Pro* anthology contributors' implementations) add tooling, visualization, hot-reload, and integration with blackboards (Chapter 9) and tactical-position queries (Chapter 19). The core seven node types are invariant across the production landscape.


**Damian Isla, GDC 2005** ("Handling Complexity in the Halo 2 AI") is the canonical citation for BTs entering AAA game AI as the dominant supervisor pattern. The talk did not claim BTs replaced FSMs entirely — the layered hybrid (BT supervisor over FSM leaves) has been universal in AAA since.


Chapter 9 adds the **blackboard**: the typed key-value store that BT nodes read from and write to. The blackboard solves the problem of how BT nodes communicate without explicit wiring, and it's where shared squad knowledge lives. Chapter 10 then gives the FSM-vs-BT-vs-hybrid diagnostic that lets you pick correctly for any new NPC, using the six-question check that production AI leads use in practice.


## Further reading


- Damian Isla, "Handling Complexity in the Halo 2 AI," GDC 2005 — the canonical BT-in-AAA-game-AI introduction. Slides freely available; multiple summaries online.
- Steve Rabin (ed.), *Game AI Pro* (multi-volume) — many BT implementation chapters from shipped games (Far Cry, Crysis, Halo successors, others).
- Unreal Engine Behavior Tree documentation (Epic Games; epicgames.com/docs) — widely-used reference implementation with extensive examples.
- Michele Colledanchise and Petter Ögren, *Behavior Trees in Robotics and AI: An Introduction* (CRC Press, 2018) — the most rigorous academic treatment of BTs, including formal correctness properties.


---

© Socratopia — socratopia.app← PreviousHierarchical FSMsNext →Blackboards•*Isla's GDC 2005 talk put BTs on the AAA map, but he never claimed they replaced FSMs — the BT-over-FSM hybrid has been universal since. Want to add the blackboard memory layer in Chapter 9 together?

Download FreeSocratopia · No reading required · No language barrier