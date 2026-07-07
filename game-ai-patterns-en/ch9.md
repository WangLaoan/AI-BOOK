# Chapter 9: Blackboards


The Guard Captain's behavior tree from Chapter 8 has a subtle problem. Inside the "investigate" sequence, the "move to LKP" action needs the LKP position. Where does it read that position from? The previous action in the sequence (Condition: have LKP with confidence > 0.4) read the LKP record to evaluate its predicate, but the result wasn't passed along to the next sibling. The "move to LKP" action would have to re-read the LKP record from the Captain's state, recompute which LKP is best, and start moving. The Condition's computation was thrown away.


This is the BT's wiring problem. Sequences and selectors compose children by *control flow*, not by *data flow*. Children don't pass values to each other. Each child reads what it needs from somewhere, computes its result, and returns SUCCESS / FAILURE / RUNNING. The somewhere is typically a shared piece of memory the children all read from and write to: the **blackboard**.


This chapter is the blackboard. By the end you will know what a blackboard is, the three blackboard scopes (NPC-local, squad-shared, world-global), the synchronization problem when squads share a blackboard, and how the Guard Captain's BT becomes cleaner when the blackboard holds the "last known target," "search-grid claim," and "squad alert level" values that BT nodes read and write. The blackboard is also where Chapter 19's tactical-position queries will land their results; the Chapter 11 squad coordinator will write its role-assignments here.


## 9.1 What a blackboard is


### Definition: Blackboard


A **blackboard** is a typed key-value store, attached to one or more AI agents, that BT nodes (and other AI subsystems) read from and write to during their execution. The blackboard is the canonical place where shared working memory lives, decoupling the consumers of a value from the producers.


In plain language, this means: a blackboard is a dictionary the BT can read and write. Keys are named (e.g., `last_known_target_position`, `squad_alert_level`, `selected_cover_point`); values are typed (Vec3, float, NPCID, etc.). When a BT node needs information that another part of the system produced, it reads from the blackboard. When a BT node produces information that a later node will need, it writes to the blackboard.


The pattern is borrowed from older AI architectures, notably the "blackboard architecture" of 1980s expert systems. In game AI, it serves a more modest role: shared working memory, not architecturally privileged. The blackboard is sometimes called a "context" or "world state" in BT implementations; "blackboard" is the most common name in modern AAA BT frameworks (Unreal, many Game AI Pro contributors).


### Why BTs need blackboards


A BT's compositional power comes from clean child-parent contracts: each child returns one of three status codes; parents dispatch on the code. The contract intentionally excludes data flow. If a Sequence's child returned data ("here's the LKP position I found"), the parent would have to forward it to the next child, the next child would have to know about the structure, and the BT's compositional simplicity would collapse into a custom-glue mess.


The blackboard sidesteps this. Children don't return data to parents; they write data to the blackboard, where other children (and future ticks) can read it. The control flow stays clean (just SUCCESS / FAILURE / RUNNING); the data flow lives in a separate channel.


A worked example: the Captain's investigate sequence, with blackboard reads/writes annotated:


```
Sequence: "investigate the LKP"
├── Condition: have LKP with confidence > 0.4
│       reads:  captain.lkp_memory
│       writes: blackboard["best_lkp_position"] = best_lkp.position
│       writes: blackboard["best_lkp_confidence"] = best_lkp.confidence
├── Action: move to best LKP
│       reads:  blackboard["best_lkp_position"]
│       writes: blackboard["investigation_in_progress"] = True
├── Action: look around for 3 seconds at LKP
│       reads:  blackboard["best_lkp_position"]
└── Action: clear investigation flag
        writes: blackboard["investigation_in_progress"] = False
```


The Condition does double duty: it tests the predicate AND publishes the data that the rest of the sequence will use. The Actions read what they need without recomputing.


This pattern (one Condition node tests-and-publishes; later Action nodes read-and-execute) is canonical in BT design. The condition becomes both the gate and the data producer; subsequent siblings consume.


> ### Pattern vs Problem
>
>
> **The pattern**: "centralize working memory in a typed key-value dictionary that BT nodes read and write."


> **The problem**: BT nodes need to communicate without explicit wiring (BTs are control-flow trees, not data-flow graphs), and shared squad knowledge needs a place to live. The blackboard provides both. Without it, BT nodes would have to re-derive context every tick or pass data through ugly side channels; with it, the BT stays clean and the working memory has a single canonical home.


## 9.2 The three scopes


Blackboards typically come in three scopes, each with different semantics for who reads, who writes, and how concurrency is handled.


### NPC-local blackboard


One blackboard per NPC. Stores values that are specific to that NPC: its current target, its assigned role, the result of its last tactical-position query, flags set by its own BT nodes for use by its own later nodes.


**Scope**: just this NPC. Reads and writes are within one BT.


**Consistency**: trivial. There's only one writer (this NPC's BT) and one reader (this NPC's BT). No synchronization needed.


**Use cases**: per-NPC working memory. Most blackboard keys are NPC-local.


### Squad-shared blackboard


One blackboard per squad. Stores values shared across squad members: the player's last-known-position as agreed by the squad, the squad alert level, the squad's current tactical objective, the role assignments for each squad member.


**Scope**: all NPCs in the squad. Multiple readers, multiple writers.


**Consistency**: nontrivial. Two NPCs may try to write conflicting values on the same tick.


**Use cases**: squad coordination, shared squad perception (the Chapter 2 §2.5 optimization), role assignments from a Chapter 11 squad coordinator.


### World-global blackboard


One blackboard per game session. Stores values that are properties of the world or the game state: the time of day, the current AI Director "stress score" (Chapter 21), the global "alarm-raised-anywhere" flag.


**Scope**: all NPCs, all subsystems.


**Consistency**: usually one writer per key (the time-of-day system writes time-of-day; the AI Director writes stress score). Multiple-writer contention rare by design.


**Use cases**: ambient world state that every NPC may read.


A given NPC typically has access to all three blackboards. A BT node accessing "the player's last-known-position" might read it from the squad-shared blackboard; a node accessing "what time is it?" reads from the world-global blackboard; a node accessing "my own current target" reads from the NPC-local blackboard.


### Definition: The Three Blackboard Scopes


1. **NPC-local**: one blackboard per NPC, single-reader-single-writer (the NPC's own BT). No synchronization issues.
2. **Squad-shared**: one blackboard per squad, multi-reader-multi-writer (every squad member's BT). Requires synchronization discipline.
3. **World-global**: one blackboard for the world, multi-reader-typically-single-writer-per-key. Light coordination.


In plain language, this means: blackboards come in three scopes by who can read and write. The scope determines whether synchronization matters and what synchronization is needed.


## 9.3 The synchronization problem in squad-shared blackboards


When a squad-shared blackboard has multiple writers, race conditions become possible. Two examples:


**Race 1: target-position write-write.** NPC A sees the player at position (10, 0, 5) and writes `squad_blackboard["player_lkp"] = (10, 0, 5)`. On the same tick, NPC B (at a different location) sees the player at position (12, 0, 4) and writes the same key with their reading. Whichever write happens last wins. The player's "agreed-upon" position is whichever NPC was scheduled last in the tick order, which has no in-fiction justification.


**Race 2: target-position read-modify-write.** A squad coordinator wants to update the squad's alert level. It reads `squad_blackboard["alert_level"]`, multiplies by a decay factor, and writes back. Two coordinator-like nodes (on two different squad members) doing this on the same tick can cause one update to clobber the other.


Three standard resolutions are used in shipped game AI:


### Resolution A: Timestamps and most-recent-wins


Each blackboard write carries a timestamp; the value is only updated if the new timestamp is more recent than the stored one (or if no value is stored yet). The blackboard becomes a typed key-value store with versioning.


```
def write_squad_blackboard(key, value, source_npc):
    record = squad_blackboard.get(key)
    if record is None or record.timestamp &#x3C; world_time():
        squad_blackboard[key] = BlackboardRecord(
            value=value, timestamp=world_time(), source=source_npc
        )
```


When NPC A and NPC B write the player_lkp on the same tick, their timestamps are identical and the last-scheduled one wins — which is still arbitrary. But over multiple ticks, the most-recent write dominates, which is usually what you want for fast-changing values like the player's position.


Pros: simple to implement, works well for time-varying values.


Cons: doesn't solve same-tick collisions; doesn't handle accumulated/integrated values correctly.


### Resolution B: Single-writer-per-key


Each key has a *designated writer* known at design time. Other NPCs can read but not write. For player_lkp, the writer is the squad coordinator (a separate node that has access to all squad members' perceptions); for alert_level, the writer is also the squad coordinator. NPC-local BT nodes never write to the squad blackboard directly; they write to their NPC-local blackboard, and the coordinator aggregates.


Pros: completely avoids race conditions by design.


Cons: requires a coordinator (which is a single point of failure and a synchronization bottleneck); restricts what NPCs can do in their BT logic.


### Resolution C: Lock with timeout


Squad-shared blackboard writes acquire a per-key lock; if the lock is held by another NPC, the write fails (or waits, depending on the policy). Holding NPCs release the lock after a bounded time.


Pros: provides true mutual exclusion when needed.


Cons: introduces lock-contention bugs (deadlock, starvation); slower than the other two.


In production, the most common combination is **A + B**: time-varying values (player_lkp, alert_level) use timestamps and most-recent-wins; persistent assignments (each NPC's raid_role) use single-writer-per-key with the squad coordinator as the writer. Locks are rare in shipped game AI.


The Guard Captain in this book will use A + B: player_lkp on the squad blackboard uses timestamp-based writes from any squad member; raid_role is written exclusively by the squad coordinator (a Chapter 11 node).


## 9.4 The Guard Captain's blackboard keys


For the Guard Captain at the current chapter scope (Chapters 1 through 9), the blackboard keys break down as follows.


### NPC-local blackboard (per Captain)


| Key | Type | Set by | Read by |
|---|---|---|---|
| `best_lkp_position` | Vec3 | Investigate condition node | Investigate action nodes |
| `best_lkp_confidence` | float | Investigate condition node | Investigate action nodes, decision logic |
| `investigation_in_progress` | bool | Investigate begin/end actions | Other top-level conditions |
| `current_path` | list[Vec3] | Move actions on path arrival | Steering action |
| `time_in_current_intent` | float | Updated each tick | Hysteresis-based transitions |
| `last_audio_played` | (str, time) | Audio action nodes | Audio cooldown decorators |


### Squad-shared blackboard (per squad)


| Key | Type | Set by | Read by |
|---|---|---|---|
| `player_lkp` | Vec3 | Any squad member with high-conf sighting (timestamp-most-recent) | All squad members for BT decisions |
| `player_lkp_timestamp` | TimeStamp | Same as above | Same |
| `alert_level` | float (0.0-1.0) | Squad coordinator (write); decay update from coordinator | All squad members |
| `alarm_raised` | bool | Any squad member entering ALERT (timestamp-most-recent) | All squad members |
| `last_known_enemy_count` | int | Squad coordinator | All squad members for outnumbered checks |


### World-global blackboard (per world)


| Key | Type | Set by | Read by |
|---|---|---|---|
| `time_of_day` | float | Time system | Everything |
| `master_alarm` | bool | Set when any squad's alert_level >= 0.8 | Other squads' BTs |


This is a reasonable cross-section of what blackboard keys look like in a shipped NPC. About a dozen NPC-local keys, half a dozen squad-shared keys, two or three world-global keys per typical NPC. The total fits on a single design document page; it should fit on a single design document page or you have too many keys.


## 9.5 BT-blackboard integration in code


Updating the BT engine from Chapter 8 to support blackboards is small: each node's `tick` receives a `Blackboard` reference along with the captain and percept.


```
class Blackboard:
    def __init__(self):
        self.local = {}     # NPC-local
        self.squad = {}     # squad-shared
        self.world = {}     # world-global

    def read_local(self, key, default=None):
        return self.local.get(key, default)

    def write_local(self, key, value):
        self.local[key] = value

    def read_squad(self, key, default=None):
        record = self.squad.get(key)
        return record.value if record else default

    def write_squad_if_newer(self, key, value, source):
        existing = self.squad.get(key)
        if existing is None or existing.timestamp &#x3C; world_time():
            self.squad[key] = BlackboardRecord(value=value, timestamp=world_time(), source=source)
```


The condition node that publishes the LKP becomes:


```
class HaveLKPCondition(Node):
    def tick(self, captain, percept, bb):
        best = best_lkp(captain)
        if best is None or best.confidence &#x3C; 0.4:
            return FAILURE
        bb.write_local("best_lkp_position", best.position)
        bb.write_local("best_lkp_confidence", best.confidence)
        return SUCCESS
```


The action node that uses it:


```
class MoveToBestLKPAction(Node):
    def tick(self, captain, percept, bb):
        target = bb.read_local("best_lkp_position")
        if target is None:
            return FAILURE
        # Move toward target.
        if distance(captain.position, target) &#x3C; 1.5:
            return SUCCESS
        # Issue a path request if not already moving toward target.
        if not paths_equal(captain.current_path, target):
            captain.current_path = world.pathfinder.request_path(captain.position, target)
        # Follow the path one tick.
        step_along_path(captain, captain.current_path)
        return RUNNING
```


The pattern is clean. Each leaf node reads what it needs from the blackboard, computes, possibly writes back, and returns SUCCESS / FAILURE / RUNNING. No data flows through return values; the blackboard is the data channel.


### Common Misconception


A common misconception is that the blackboard should hold *everything*. This produces blackboards with hundreds of keys, most of them written by exactly one node and read by exactly one other node. The keys become impossible to audit; designers can't tell what's used where; bugs proliferate. The right discipline is: **the blackboard holds shared state**. If a value is written and read within a single node's tick, it's a local variable, not a blackboard key. If a value is written in one tick and read in a later tick, or written by one BT node and read by another BT node (or by another NPC), it goes on the blackboard. Apply this filter rigorously and the blackboard stays small and auditable. A typical shipped NPC has 20-50 distinct keys across all scopes; if you're past 100, you've made the blackboard a junk drawer.


## 9.6 Preview: tactical-position queries as blackboard writes


A note in passing, paid in full by Chapter 19: TPQ results (cover position, ambush position) are written to the blackboard by a query-running BT node and consumed by subsequent action nodes in the same sequence. This is the canonical "test-and-publish then read-and-execute" idiom from §9.1, applied to spatial queries. Chapter 19 §19.5 shows the full Captain BT subtree.


## 9.7 What Shipped Games Actually Do


Blackboards are everywhere in modern BT-driven AAA NPC AI. A few citable specifics.


**Halo's BTs with shared squad perception** (Damian Isla, GDC 2005, and various successor talks in the *Game AI Pro* anthology). The Halo lineage uses blackboards extensively, with both per-NPC and squad-shared scopes. The squad-shared scope is where shared squad perception lives (the Chapter 2 §2.5 optimization), and where tactical-position-query results are aggregated. Multiple Halo BT-implementation walkthroughs in the *Game AI Pro* volumes describe the integration.


**Unreal Engine's BT + Blackboard pair**, documented by Epic Games since approximately 2014. Unreal's behavior tree system is explicitly paired with a "Blackboard" data structure that holds keyed values; BT nodes read and write to the blackboard through a typed API. Many shipped Unreal-engine games use this pair as the primary NPC AI substrate.


**Far Cry and Crysis BT + blackboard** (Crytek and Ubisoft dev talks, various). The Crytek and Ubisoft engines have shipped BT-and-blackboard pairs for over a decade, with detailed descriptions in *Game AI Pro* and at GDC.


The broad observation: the BT-plus-blackboard pair has become so standard in AAA game AI that any new BT framework that doesn't ship with a blackboard is considered incomplete. The two patterns are joined at the hip; you almost never see one without the other in shipped commercial games.


What's *not* blackboard-driven: very simple NPCs (no need for the abstraction), procedural-content systems (Chapter 20), the AI Director (Chapter 21 uses internal state, not a blackboard per se). The pattern is for cases where multiple NPCs share knowledge or multiple BT nodes within one NPC share working memory.


## 9.8 Exercises


### Concept Check


**Q1.** Define a **blackboard** and explain why behavior trees specifically need them.


Hint
See §9.1. The reason connects to the BT's compositional design.


**Answer:** A blackboard is a typed key-value store attached to one or more AI agents that BT nodes (and other AI subsystems) read from and write to during their execution. It serves as the canonical shared working memory, decoupling data producers from data consumers. Behavior trees specifically need blackboards because the BT's compositional power comes from a clean parent-child contract built entirely around control flow (SUCCESS / FAILURE / RUNNING return codes). The contract intentionally excludes data flow. If BT nodes had to return data values to their parents, parents would have to forward those values to subsequent siblings, and the simple control-flow contract would collapse into custom data-plumbing per parent-child pair. The blackboard sidesteps this: children don't return data through the tree; they write data to the blackboard, where other children (and subsequent ticks) can read it. The control flow stays clean; the data flow lives in a separate channel.


**Q2.** Name the three blackboard scopes and identify which has the hardest synchronization problem.


Hint
See §9.2. Scopes differ in who can write and how many writers can exist.


**Answer:** (1) **NPC-local** blackboard: one per NPC; only the NPC's own BT reads and writes. (2) **Squad-shared** blackboard: one per squad; multiple squad members' BTs read and write. (3) **World-global** blackboard: one per game session; many readers but typically one writer per key. The hardest synchronization problem belongs to the **squad-shared** scope, because it is the only scope with both multiple readers and multiple writers writing the same keys. Two squad members may try to write to `player_lkp` on the same tick with different values, producing a race condition; two coordinators may try to read-modify-write the same `alert_level`, producing lost updates. The standard resolutions (timestamps with most-recent-wins, single-writer-per-key by design, locks with timeout) all add complexity. The NPC-local scope has no race conditions because there's only one writer; the world-global scope has light coordination because writers per key are typically singletons by design.


**Q3.** Why does the chapter argue that "blackboards should hold *shared* state, not all state"? What's the failure mode if this guidance is ignored?


Hint
See §9.5 Common Misconception.


**Answer:** The guidance comes from the same principle as keeping state structs small (Chapter 5): the more keys on the blackboard, the harder it is to reason about who writes what and who reads what, and the harder it is to audit for bugs. A blackboard with hundreds of keys, most of them written by exactly one node and read by exactly one other node, has been transformed into a junk drawer. The right filter is: if a value is written and read within a single node's tick, it's a local variable; if a value crosses tick boundaries or BT-node boundaries, it goes on the blackboard. With this discipline, a typical shipped NPC has 20-50 distinct keys across all scopes; without it, blackboards grow to hundreds of keys, become unreadable, and accumulate bugs from stale values, conflicting writes, and dead keys that no one reads anymore but everyone is afraid to delete. The failure mode is loss of auditability: designers can't tell what's used where, and the blackboard stops being a tool for clarity and becomes a tool for confusion.


### Application Problems


**Q1.** *Categorize blackboard keys.* For each of the following pieces of NPC information, identify the correct blackboard scope (NPC-local, squad-shared, world-global) and briefly justify. (a) The NPC's currently-assigned patrol route. (b) The squad's agreed-upon last-known-player-position. (c) The time of day in the game world. (d) The NPC's currently-selected cover position from a tactical-position query. (e) The number of living squad members.


Hint
Ask: how many NPCs need this value, and how many will write to it?


**Answer:**
(a) **Patrol route**, NPC-local. Each NPC has its own patrol route; no other NPCs need to read it; the NPC's own BT writes it (typically at initialization or when reassigned) and reads it during patrol behavior.


(b) **Squad's agreed-upon player_lkp**, squad-shared. Multiple squad members need to read it (to coordinate response); multiple squad members can write it (whichever member sees the player updates it, with the timestamp-most-recent-wins resolution).


(c) **Time of day**, world-global. Every NPC and many other systems read it; only the time-of-day system writes it. World-global is the natural home.


(d) **Selected cover position**, NPC-local. The result of one NPC's tactical-position query is for that NPC's use. Other NPCs run their own queries and write their own results. Putting cover-position selections on the squad blackboard would let multiple NPCs accidentally pick the same cover position, which is usually wrong (each NPC should claim a different one — or the squad coordinator should assign cover positions explicitly, in which case the assignment is on the squad blackboard with single-writer-per-key).


(e) **Number of living squad members**, squad-shared. Used by every squad member's "outnumbered" check (in Chapter 7's `is_outnumbered` flag) and by the squad coordinator (Chapter 11). Writer is the squad coordinator, which updates the count when a member dies (typically on a death event, not every tick). Single-writer-per-key applies, so no race conditions despite the squad scope.


**Q2.** *Apply to the Guard Captain.* A new feature: the Guard Captain should request reinforcement from a non-squad guard if his own squad is depleted. The mechanism: write a request to a *cross-squad* blackboard with the requesting squad's location and urgency; any non-busy guard from a different squad reads it and decides whether to respond. Design this cross-squad blackboard interaction. State (a) which scope it lives on, (b) what synchronization issues exist and how to resolve them, (c) what the request and response keys look like, and (d) a key risk if the design is implemented badly.


Hint
The scope is somewhere between squad-shared and world-global. Many NPCs may read, but writes per request should be controlled. Think about the failure modes.


**Answer:**


(a) **Scope**: world-global blackboard. The interaction crosses squad boundaries, so squad-shared is too narrow; the scope is effectively world-wide. The key is a *list* (or set) of active requests; non-squad guards iterate it. Use the world-global blackboard with a structured `reinforcement_requests` key.


(b) **Synchronization issues and resolutions**:


- *Two squads requesting reinforcement simultaneously*: both write to the requests list. Resolution: the writes are *appends*, not overwrites — each request has a unique requester-ID so additions don't collide. (List-append is naturally race-safe if implemented atomically; otherwise wrap with a brief lock.)
- *Multiple distant guards responding to the same request*: each responding guard would commit to the same request, sending too many reinforcements. Resolution: a responding guard writes their NPC-ID to a `claimed_by` field of the request via a compare-and-swap operation; only the first claim succeeds, others see `claimed_by` is set and skip. Single-writer-per-claim semantics.
- *Stale requests*: a requesting squad finishes its emergency before any reinforcement arrives. Resolution: each request has a `expires_at` timestamp; the request is automatically removed when world_time exceeds it. The requesting squad can also explicitly cancel by removing its request.


(c) **Request and response keys**:


- World-global: `reinforcement_requests: list[ReinforcementRequest]`, where `ReinforcementRequest` is a record with `requester_squad_id`, `position`, `urgency_level`, `expires_at`, `claimed_by` (optional NPCID).
- NPC-local for any guard considering response: `currently_evaluating_request: ReinforcementRequest | None` (set during the evaluation BT subtree; cleared after decision).
- Squad-shared (in the responder's home squad): `members_dispatched_to_reinforcement: int` (squad coordinator increments when a member is dispatched, so it doesn't dispatch too many).


(d) **Key risk if implemented badly**: the cross-squad blackboard becomes the source of cascading failures. Specific scenarios:


- *Reinforcement starvation*: if many squads request reinforcement simultaneously but each request is claimed by a non-responding guard (e.g., one who gets killed before arriving), claims pile up and no actual help arrives. Resolution: claimed requests release their claim if the claimer dies or fails to make progress within a bounded time.
- *Reinforcement overcommitment*: if the `members_dispatched_to_reinforcement` check is missing, a single guard's squad might dispatch all its members to other squads' requests, leaving the source squad undefended. Resolution: hard-cap the dispatch count per squad (e.g., no squad dispatches more than 30% of its members to outside requests).
- *Visible cheating*: the cross-squad communication has no in-fiction explanation in many game settings (no radios, no clear line-of-sight between squads). This is a Region 3 (heavily cheated) addition under the Chapter 4 spectrum. Resolution: gate the request mechanism by in-fiction triggers (a clearly visible "call backup" animation, a flare, a runner who must physically travel to the other squad). If the game's fiction supports radios, the cheat is invisible; if not, the cheat must be bounded by fiction-plausible triggers or removed.


The deeper lesson: cross-squad blackboards are powerful but risky. Most shipped game AI keeps blackboard scopes well-bounded (NPC-local and squad-shared, with the world-global scope for truly global ambient values). When you reach for a cross-squad blackboard, you're typically inventing a coordination layer that needs its own design discipline.


### Think Deeper


**Q1.** The chapter argues that BTs need blackboards because the BT's control-flow-only contract prevents data flow through the tree. But some BT frameworks have added "blackboard-less" alternatives: nodes that return data values, or "context objects" passed through the tree, or even reactive-style data dependencies between nodes. Argue both sides of: should BT frameworks add explicit data flow, or should they remain control-flow-only with blackboard sidechannels?


**Discussion:** This is a real architectural debate in the BT-framework design space and it's worth engaging.


**Argument for adding explicit data flow:**


The blackboard sidechannel is implicit data flow, and implicit data flow is harder to debug than explicit. When a node reads `bb.local["selected_cover"]`, the reader has to know who wrote it, what type it is, whether it's currently valid. With explicit data flow (e.g., the parent passes a typed value to each child via a parameter slot), the data dependencies are visible in the tree structure. Bugs caused by stale or missing blackboard values become impossible because the parent guarantees the value is present and well-typed.


Explicit data flow also enables compile-time or load-time validation: the BT tool can verify that every node receives the data it declares it needs. Blackboard reads are runtime: you discover a missing key when the BT actually executes that path.


A more practical argument: many modern programming languages and frameworks favor explicit data dependencies (React's prop system, reactive frameworks, functional programming generally). BT frameworks that match this idiom are easier for engineers from those backgrounds to learn.


**Argument for remaining control-flow-only:**


Explicit data flow adds complexity to the BT framework's authoring tools, runtime, and mental model. The simplicity of "every node returns one of three codes" is the BT's biggest pedagogical and engineering win. Adding typed parameters per node multiplies the framework's surface area: now there's a type system, a slot-binding language, validation rules, error handling for missing or wrong-typed parameters. The framework becomes harder to learn and easier to misuse.


Blackboards are also more flexible. A blackboard write can be read by *any* later node, including nodes that weren't anticipated when the writer was authored. This is occasionally what you want (the tactical-position query result might be used by several different downstream behaviors). With strict parent-child data flow, every cross-branch data dependency requires explicit wiring through the tree.


And: blackboards are how shared squad knowledge works. Explicit data flow within a tree can't model "this value is shared with the squad coordinator and other squad members" without expanding the framework to handle cross-tree references. The blackboard already handles this naturally.


**The honest synthesis:**


Most production BT frameworks stay control-flow-only with blackboard sidechannels. The tradeoffs favor simplicity, flexibility, and the well-understood blackboard pattern. The frameworks that have added explicit data flow have done so mostly in academic or research contexts where the BT is a smaller part of a larger architecture.


The right balance for a production game is probably: control-flow-only BT contract; blackboard for sidechannel data; *tooling* for blackboard auditability (debug visualizers that show all reads/writes on a tick, validators that warn about keys read but never written, etc.). The blackboard's runtime-implicit nature is what makes it powerful, and the cure for its debug-difficulty is good tooling rather than restricting the framework.


A useful follow-up: ask whether your specific game would benefit from explicit data flow given the kinds of behaviors you're authoring. If your BTs are mostly small linear sequences with clear parent-child data dependencies, explicit data flow may be a win. If your BTs are deep selector-of-selector priority trees with cross-cutting data dependencies, the blackboard is almost certainly the right tool.


**Q2.** The chapter describes timestamp-based "most recent wins" as a standard resolution for squad-shared blackboard write races. But timestamps have a subtle issue: two writes on the same tick have the same timestamp, and the resolution between them depends on tick ordering (which has no in-fiction justification). For what kinds of values does this not matter, and for what kinds of values does it matter? When it matters, what's the cure?


**Discussion:** This is a worth-having precision about a real production issue.


**For fast-changing values**, same-tick races don't matter. The player_lkp written by NPC A versus NPC B on the same tick is two slightly-different player positions; whichever one wins, the squad's belief is approximately correct, and the next tick (or the tick after) will refine it. Over the time the player's position matters, many ticks have passed and many writes have refined the value. The same-tick ambiguity averages out.


This is the case for most squad-shared blackboard values: player_lkp, alert_level (which is an aggregate over time), last_known_enemy_count (which the coordinator computes; the writer is singular by design, not racy). For these, timestamp-most-recent is fine and the same-tick edge case is not a real problem.


**For values where same-tick races do matter**, the canonical example is *uniqueness assignments*: which NPC claims which cover position, which NPC takes the flanker role, which NPC responds to a reinforcement request. If two NPCs both write "I claim cover position 12" on the same tick, both believe they have it; both move to it; both look ridiculous standing on top of each other. Most-recent-wins doesn't help here because both writes are simultaneous; whichever wins, the *loser* doesn't know they lost.


For these cases, **compare-and-swap (CAS)** is the cure:


```
def claim_cover_position(bb, pos, claimer_id):
    key = f"cover_claim_{pos.hash}"
    existing = bb.read_squad(key)
    if existing is None:
        # CAS: write only if still unclaimed.
        bb.write_squad_if_unset(key, claimer_id)
        # After write, re-read to confirm.
        if bb.read_squad(key) == claimer_id:
            return True   # claim succeeded
    return False   # someone else has it
```


The `write_squad_if_unset` operation is atomic — either it sets the key (returning success) or it sees the key is already set (returning failure). Most NPCs that fail the CAS pick a different cover position; the one that succeeded uses the claimed one. Same-tick collisions are resolved by tick-order, but the *losers* now know they lost and react accordingly.


A more general framing: timestamps work for **eventually-consistent fuzzy values**; CAS works for **discrete-resource assignments**. Production blackboards typically support both: timestamped writes for fuzzy values, CAS for assignments. The Guard Captain's blackboard in later chapters will use both — timestamps for player_lkp and alert_level, CAS for cover-claim and role-assignment.


The deeper lesson: synchronization for game AI is rarely about correctness in the strict sense (the game doesn't *need* to be linearizable in the database sense). It's about *believability*. Two NPCs colliding on the same cover position is a believability bug, not a correctness bug. Designers care about the visible behavior; engineers should pick synchronization primitives that prevent visible believability bugs without over-engineering for correctness that doesn't show up in the player's experience.


## Chapter Summary


A **blackboard** is a typed key-value store attached to AI agents, used as the canonical shared working memory. BT nodes read and write to the blackboard; the blackboard sidechannels the data flow that the BT's control-flow-only contract intentionally excludes. The pattern decouples data producers from data consumers and is essentially universal in modern AAA BT frameworks.


Blackboards come in three **scopes**: **NPC-local** (one per NPC, no synchronization needed), **squad-shared** (one per squad, multiple readers and writers, synchronization required), and **world-global** (one per session, many readers, typically one writer per key). The Guard Captain's blackboard, as designed in §9.4, has about a dozen NPC-local keys, half a dozen squad-shared keys, and two or three world-global keys.


The **synchronization problem** in squad-shared blackboards has three standard resolutions: **timestamps with most-recent-wins** (good for fast-changing values like player_lkp), **single-writer-per-key** (good for assignments controlled by a coordinator), and **lock with timeout** (rarely used in shipped game AI). The production combination is typically timestamps for fuzzy values and single-writer-per-key for discrete assignments; **compare-and-swap (CAS)** is the third tool for resource claims like "I take this cover position."


The Guard Captain's BT updates from Chapter 8 are minor: each node's `tick` method now receives a `Blackboard` reference; condition nodes test-and-publish; action nodes read-and-execute. The BT's control-flow shape is unchanged; the data flow now has a clean home. The pattern of "condition publishes; siblings consume" is canonical.


Tactical-position-query results (Chapter 19) land on the blackboard as a preview of the next major use case. The squad coordinator (Chapter 11) writes role assignments to the squad-shared blackboard with single-writer-per-key semantics. The blackboard is the integration point for nearly every BT-driven NPC subsystem we'll meet in the rest of the book.


Shipped games like Halo, Far Cry, Crysis, and the broad space of Unreal-engine-built games all use BT-plus-blackboard pairs as their primary NPC AI substrate. The pattern is so standard in modern AAA that a BT framework without a blackboard is considered incomplete.


Chapter 10 closes the reactive-patterns chapter cluster by giving the **six-question diagnostic** for picking FSM vs HFSM vs BT vs hybrid for any new NPC. The Captain's PATROL, SUSPICIOUS, COMBAT, RETURNING, RETURNING substructures will be compared on the six axes; we'll commit to the BT-with-blackboard structure as his shipping architecture. Chapter 11 then layers in GOAP planning for his coordinated raid response, and the planning chapters (11 through 14) take over from there.


## Further reading


- Damian Isla, GDC 2005 — Halo's BT-and-blackboard pair, including squad-shared blackboards for tactical coordination.
- Unreal Engine Blackboard documentation — the productionized BT+Blackboard reference implementation.
- Steve Rabin (ed.), *Game AI Pro* — many chapters describe per-game blackboard schemas and synchronization patterns.
- Erann Gat, "Three-Layer Architectures" (in *Artificial Intelligence and Mobile Robots*, 1998) — the academic source for blackboard architectures (predates BT use; informs the modern pattern).


---

© Socratopia — socratopia.app← PreviousBehavior TreesNext →FSM vs Behavior Tree vs Hybrid•*BT-plus-blackboard is so standard in modern AAA that a BT framework without one is considered incomplete. Chapter 10 brings the six-question diagnostic to commit the Captain's shipping architecture — let's run it together.

Download FreeSocratopia · No reading required · No language barrier