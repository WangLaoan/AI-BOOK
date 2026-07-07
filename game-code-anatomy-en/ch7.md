# Chapter 7: Composition Over Inheritance: The Refactor That Handles Most Inheritance-Hell Cases


In the last chapter we left the platformer's enemy hierarchy in a held state: no new subclasses, no new capabilities, waiting for an architecture to land. The designer is patient but hopeful. The producer is patient but wants a date. This chapter is the first move toward the new architecture, and for a remarkable number of games it is also the last move that needs to happen. Composition over inheritance is not the deepest pattern in the next four chapters, but it is the one with the best ratio of architectural payoff to implementation cost, and it solves most of the symptoms a small or mid-sized game will encounter.


The chapter's claim, that this refactor handles most inheritance-hell cases in practice, is qualitative rather than measured: many games can ship cleanly using composition without ever moving to entity-component (Chapter 8) or full ECS (Chapter 9). Knowing when to stop at composition is itself an architectural decision worth getting right.


## 7.1 The Symptom Revisited: One Designer Request, One Code Change


Re-read Chapter 6's symptom: the designer asks for a flying fire-casting undead enemy, the inheritance hierarchy cannot express it, the team holds new requests. The architectural goal of composition is straightforward: the designer's one-sentence request should translate to a small, mechanical code change: ideally, *adding* capabilities to a list, not extending the type system.


The platformer team writes down what they want:


> The designer should be able to ask for a new enemy that combines existing capabilities, and a developer should be able to express that enemy in code by listing the capabilities. No new subclass per request. No diamond. No combinatorial explosion. New capabilities can be added incrementally without invalidating existing enemies.


That paragraph is the design specification of composition. The rest of the chapter is figuring out the mechanics.


## 7.2 The Diagnosis: Have-A Beats Is-A for Capability


Composition turns the inheritance question around. Instead of "what kind of thing is this enemy?", it asks "what does this enemy *have*?"


The shift is from **is-a** to **has-a**:


- **Is-a (inheritance)**: a `FireMageEnemy` *is a* `MageEnemy`, which *is a* `RangedEnemy`, which *is an* `Enemy`. Capability is identity.
- **Has-a (composition)**: an `Enemy` *has a* movement strategy, *has an* attack strategy, *has a* loot table, *has* zero-or-more passive effects. Capability is state.


The "has-a" version maps directly to the designer's vocabulary. The designer says "the new enemy flies and casts fire and drops undead loot"; the code says the new enemy has a `FlyingMovement`, has a `FireSpellAttack`, has an `UndeadLootTable`. The translation is one-to-one. The class hierarchy collapses to one class (`Enemy`) and capabilities live as fields the enemy holds.


### Definition: Composition


**Composition** is the practice of building complex behavior by combining simpler objects as fields of a containing object, rather than by extending a base class. The containing object delegates to its components for specific behaviors.


In plain language: composition means "to give an object a capability, put another object inside it that has that capability, and forward the relevant calls." The capability lives in the contained object; the container is the entity that has the capability.


The opposite of composition is inheritance, where the capability lives in a parent class and the entity *is* that class.


## 7.3 The Prescription: Capabilities as Fields, Delegation for Behavior


The minimal composition pattern in pseudocode:


```
class Enemy:
    def __init__(self, movement, attack, loot_table):
        self.position = Vec2(0, 0)
        self.health = 100
        self.movement = movement
        self.attack = attack
        self.loot_table = loot_table

    def update(self, dt):
        self.movement.update(self, dt)
        self.attack.update(self, dt)

    def on_death(self):
        self.loot_table.drop_loot_at(self.position)

class GroundMovement:
    def update(self, owner, dt):
        # walk along the ground toward the player
        ...

class FlyingMovement:
    def update(self, owner, dt):
        # fly toward the player
        ...

class MeleeAttack:
    def update(self, owner, dt):
        # if close to player, swing
        ...

class FireSpellAttack:
    def update(self, owner, dt):
        # if in range, cast fire spell
        ...

class UndeadLootTable:
    def drop_loot_at(self, pos):
        spawn_loot(pos, items=["bone_dust", "spectral_shard"])

# Construct the flying fire-casting undead enemy:
flying_fire_undead = Enemy(
    movement=FlyingMovement(),
    attack=FireSpellAttack(),
    loot_table=UndeadLootTable(),
)
```


The class hierarchy is gone. The new enemy is constructed by picking three objects off the shelf and wiring them together. The next designer request, say "a melee fire-spell-caster," is `Enemy(movement=GroundMovement(), attack=FireSpellAttack(), loot_table=UndeadLootTable())`. A new capability like "summons minions" is simply a new `SummonAttack` class. Three new capabilities is three new classes; the combinations are free.


Notice the **delegation pattern**: `Enemy.update` doesn't implement movement; it asks its `movement` object to update. The same for attack. `Enemy` is now an orchestration class, not a behavior class. Its job is to hold capabilities and route calls to them.


### The "owner" parameter


Look at the signature of `update(self, owner, dt)` on each capability class. When called from `Enemy.update` as `self.movement.update(self, dt)`, the *receiver* is the movement instance (bound implicitly) and the call passes two arguments — the outer `self` (the enemy) becomes `owner` inside the method, and `dt` is the frame delta. The component thus receives a reference to its containing entity. This is important and worth thinking about. The component needs access to entity-level data (position, health) to do its work; passing the owner is the simplest way to give it that access. Alternatives are:


- **Components store an `owner` reference internally** (set at construction). Saves a parameter per call but ties the component to one entity.
- **Components receive only the data they need** (e.g., `update(self, position, velocity, dt)` returns new position). More functional, less coupled, but requires the entity to know which fields each component reads/writes.
- **Components access entity data through a shared "blackboard"** (a dictionary of key-value game state). Most flexible, least type-safe.


For most games, passing `owner` is fine. The downside (every component implicitly has access to all entity state) is acceptable for small to medium projects. Larger projects move toward the more functional alternatives, which become explicit in Chapter 9's ECS.


## 7.4 What This Costs (the Forwarding Boilerplate)


Composition has a real cost: **forwarding boilerplate**. Every method on `Enemy` that needs to involve a component must delegate explicitly. If `Enemy` needs to know whether it can be damaged, you write `enemy.health > 0` or `enemy.is_alive()` directly on Enemy; that's fine. But if `Enemy` has 12 capabilities each with 5 methods, the orchestration code can become long: `update_movement`, `update_attack`, `update_status_effects`, `update_animation`, etc. Each call site is one line, but there are a lot of them.


The boilerplate stays manageable as long as the orchestration code is simple: the entity calls each component's main method per frame in the right order. When components start needing to coordinate (the attack component needs to query the movement component to know if the enemy is in melee range), the orchestration grows, and you start asking whether the entity should be more than a thin wrapper. This is the moment when Chapter 8's Entity-Component pattern starts to look attractive: instead of `enemy.movement` and `enemy.attack` as named fields, components are stored in a uniform structure that systems can iterate over.


But the boilerplate is also a feature. **Each line of forwarding makes the entity's behavior visible.** Reading `Enemy.update` tells you what an enemy does: it moves, then attacks, then ages its status effects. Compare to ECS, where reading any one piece of code gives you partial information and you have to assemble the whole picture by reading multiple systems. Composition's verbosity is its documentation.


### Common Misconception


"Composition is just inheritance with a different syntax; you're still building complex objects from simpler parts." This misses the structural distinction. **Inheritance binds capability at compile time and identity at construction**: an instance of `FlyingFireMage` cannot become a `WalkingIceMage` without being destroyed and recreated. **Composition binds capability at construction time and allows mutation at runtime**: an enemy whose movement is `FlyingMovement()` can have its movement replaced with `GroundMovement()` mid-game, and it remains the same entity (same identity, same references). The runtime mutability is one of the most important practical advantages of composition: power-ups that grant temporary capabilities, debuffs that disable capabilities, transformations that swap capability sets: all become straightforward field assignments.


## 7.5 Power-ups, Debuffs, and Runtime Capability Changes


Composition's runtime flexibility unlocks a class of features that are awkward under inheritance. Consider:


```
def apply_flight_powerup(enemy, duration):
    original_movement = enemy.movement
    enemy.movement = FlyingMovement()
    schedule_after(duration, lambda: setattr(enemy, "movement", original_movement))

def apply_silence_debuff(enemy, duration):
    # Bug surface: if silence is already active, capturing enemy.attack
    # captures NoOpAttack and the "restore" path never reaches the real attack.
    # The standard fix is to push the original onto a stack rather than capture
    # a single "original_attack" — and to LIFO-restore in chronological order.
    # See Chapter 11 (update order) for the discipline that makes this safe at scale.
    original_attack = enemy.attack
    enemy.attack = NoOpAttack()
    schedule_after(duration, lambda: setattr(enemy, "attack", original_attack))
```


Each effect is a field swap. The comment above flags the most common gotcha; the basic mechanism is trivial, but a real implementation pushes overrides onto a stack rather than capturing a single "original" so nested silences compose correctly. Under inheritance, the equivalent feature would require either runtime class-changing (which most languages don't support cleanly) or boolean-flag madness (the `can_fly` flag from Chapter 5, scaled to every capability).


This is one of the most common reasons real games adopt composition: power-ups and debuffs are designer-driven, designer-changing, and need to compose. The architecture has to make them cheap.


### The list-of-capabilities pattern


For capabilities that stack (multiple status effects, multiple buffs, multiple passive abilities) fields aren't enough. You want a list:


```
class Enemy:
    def __init__(self, movement, attack, loot_table):
        ...
        self.status_effects = []

    def update(self, dt):
        self.movement.update(self, dt)
        self.attack.update(self, dt)
        for effect in self.status_effects[:]:    # iterate copy so we can remove
            effect.update(self, dt)
            if effect.expired:
                self.status_effects.remove(effect)
```


This is composition with multiple-of-the-same-shape. The status effects all share an interface (`update(owner, dt)`, `expired`), and the entity holds them in a list. Adding or removing effects is list manipulation. The pattern is sometimes called "behavior bag" or "ability container."


When you find yourself with multiple lists (`status_effects`, `abilities`, `passive_skills`, `equipment`, `auras`) you are halfway to Chapter 8's Entity-Component pattern, which unifies them into a single typed collection.


## 7.6 When Composition Is Enough


Composition handles many games well. Specifically, composition is sufficient when:


- **The number of entity kinds is moderate** (dozens, not thousands). The orchestration boilerplate per entity stays manageable.
- **The interaction graph between components is shallow.** Movement updates, attack updates, status effects update; they don't deeply query each other.
- **Performance is not heroically tight.** Composition uses heap allocation for components and pays virtual-call costs; for most games, fine.
- **The team prefers reading code linearly** (one entity's behavior is one orchestrator method) over reading system-by-system code.


Composition is not enough when:


- **Tens of thousands of entities** need to be updated per frame. The per-entity orchestration overhead and memory locality become problems.
- **Systems need to iterate by capability efficiently** (e.g., "tick all entities with a PoisonStatusEffect by 1 second"). Iterating all entities and checking each for poison is wasteful at scale.
- **Generic operations on entities** are desired (save/load, serialize, network sync) and the per-entity orchestration code makes each entity's persistence logic bespoke.
- **The team needs uniform data layout** for cache friendliness or SIMD processing.


When composition is enough, stay there. Many shipped games do, and they are not failures of architecture. When composition is not enough, the next chapter has the answer.


## 7.7 The Refactor From Inheritance to Composition


For a codebase already in inheritance hell, the refactor goes:


1. **Identify the capability axes.** What are the orthogonal capabilities the hierarchy was trying to express? In the platformer: movement type, attack type, loot table, status-effect resistance, etc.
2. **For each capability axis, extract an interface.** `MovementCapability` with an `update` method; `AttackCapability` with an `update` method.
3. **For each existing subclass, identify which capability instances it implements.** `FireMageEnemy` had `RangedMovement` (inherited from `Ranged`), `FireSpellAttack`, and the default loot table.
4. **Replace the subclass with a constructor call** on the base class that passes the right capability instances.
5. **Delete the subclasses.** Or keep them as "factory functions" if your team prefers: `make_fire_mage()` returns an `Enemy` constructed with the right components.


This is a substantial refactor for an established codebase. Tests are important. The good news is that, once done, the next 50 enemy variants are nearly free. The bad news is that you only get to do this refactor once with the project's attention budget; getting the capability axes wrong on the first try is expensive.


### Strategy pattern, in passing


Readers familiar with the GoF design patterns will recognize what we have done as the **Strategy pattern**: the entity (context) holds a reference to an algorithm (strategy) and delegates to it, allowing the algorithm to vary at runtime. Composition over inheritance is the architectural-scale application of the same principle Strategy embodies. Historically the lineage runs the other way: GoF's introduction names "favor object composition over class inheritance" as one of the book's foundational principles, of which Strategy is one specific application. We are not generalizing Strategy here so much as applying the same composition principle GoF's authors already named, at a coarser grain.


## 7.8 The Platformer Spine Project: Chapter 7 State


At the end of Chapter 7, the platformer has:


- One `Enemy` class. No `MeleeEnemy`, `RangedEnemy`, `FireMage`, etc.; they have all been replaced.
- Capabilities split into interfaces and concrete implementations: `Movement` (`GroundMovement`, `FlyingMovement`, `SwimmingMovement`), `Attack` (`MeleeAttack`, `FireSpellAttack`, `IceSpellAttack`, `BowAttack`), `LootTable` (`StandardLootTable`, `UndeadLootTable`, `BossLootTable`), and a list of `StatusEffect`s.
- The flying fire-casting undead enemy now exists: `Enemy(movement=FlyingMovement(), attack=FireSpellAttack(), loot_table=UndeadLootTable())`. The designer was happy.
- Five additional enemy variants the designer was holding have been added. Three of them combined existing capabilities and required no new code.
- One pending concern: as more capabilities pile up (animation, audio, AI, pathing, etc.), the `Enemy` class is starting to accumulate fields, and `Enemy.update` is getting long. Chapter 8 will address this by making capabilities a uniform collection rather than named fields.


## 7.9 Exercises


### Concept Check


**Q1.** State the structural difference between "is-a" inheritance and "has-a" composition in one sentence each.


Hint
The difference is where the capability lives.


**Answer:** **Is-a inheritance** places capability in the class identity itself: the entity gains a capability by being an instance of a class that has that capability. **Has-a composition** places capability in a field of the entity: the entity gains a capability by holding an object that has that capability. The former binds capability at construction time and ties it to identity; the latter allows capability to be added, removed, or replaced at runtime without changing identity.


**Q2.** Why does composition's "forwarding boilerplate" double as documentation?


Hint
What does the orchestration code tell you about the entity?


**Answer:** The orchestration code in `Enemy.update` (`self.movement.update(self, dt); self.attack.update(self, dt); for effect in self.status_effects: ...`) lists every capability the entity has and the order in which they are processed. A reader of `Enemy.update` sees the entity's full behavior structure in one place: which capabilities exist, what gets updated when, what order matters. This is the architectural information an inheritance hierarchy spreads across multiple class files. Composition trades verbosity for visibility: more lines of code, more transparent behavior. The verbosity is a cost; the visibility is a benefit; for most projects the trade is worth it.


**Q3.** Give one concrete game feature that becomes much easier under composition than under inheritance.


Hint
Think about something the design team often wants but inheritance handles badly.


**Answer:** Temporary capability changes (power-ups, debuffs, transformations). Under inheritance, "the player can fly for 10 seconds after eating this fruit" requires either runtime class changes (rarely cleanly supported), a flag in the base class (`can_fly` plus all the scattered conditionals it implies), or a separate `FlyingPlayer` instance constructed when the fruit is eaten and swapped in (which loses all the original player's state and references). Under composition, the same feature is one line: `player.movement = FlyingMovement()`, with a scheduled callback to restore the original 10 seconds later. The mutability of composed capabilities is the structural feature that makes power-ups cheap, and shipped games use this pattern constantly.


### Application Problems


**Q1.** [platformer] You have refactored enemies to composition, but the `Enemy` class is starting to look like:


```
class Enemy:
    def __init__(self, movement, attack, loot, ai, anim, audio, pathing, status_effects, ...):
        # 12 fields
    def update(self, dt):
        # 12 method calls
```


A new contributor on your team asks: "Why don't we just put all 12 capabilities into a list and iterate?" Discuss what they're proposing and what it costs and buys.


Hint
The proposal is to unify fields into a uniform container.


**Answer:** The proposal moves toward Chapter 8's Entity-Component pattern. **What it buys**: uniformity (the `Enemy.update` code becomes `for component in self.components: component.update(self, dt)`, and adding a 13th capability requires no change to `Enemy.update`. Entities can be data-driven: a level designer could specify enemy components in a config file. Systems can iterate by component type (find all entities with a `PoisonStatusEffect` and tick them). **What it costs**: type safety (`enemy.movement` was a named field with a type; `enemy.components[0]` is just a component, and the code that needs movement specifically has to find it via `enemy.get(Movement)`). The component lookup can be slower if you have many components. Update order becomes less explicit: `Enemy.update` doesn't say "movement before attack"; you have to enforce ordering some other way (Chapter 11). **The trade-off**: the proposal is correct in spirit; with 12 capabilities and growing, named fields are starting to creak. The next chapter formalizes the shift. The right move now is probably to start adopting the Chapter 8 pattern for new capabilities while keeping the most-used ones (movement, attack) as named fields for clarity and performance. Don't reflexively refactor everything; the chapter's "stop when it's enough" lesson applies in reverse too.


**Q2.** Suppose your composed `Enemy` has movement and attack components. The attack component needs to know the enemy's current speed (a movement-component property) to decide whether to throw a melee attack or a ranged attack. Sketch two ways to wire this dependency in pseudocode.


Hint
The attack needs to read from the movement. Where is the read-direction?


**Answer:** **Approach A: read via owner.** The attack component reads `owner.movement.current_speed` directly:


```
class MeleeOrRangedAttack:
    def update(self, owner, dt):
        if owner.movement.current_speed &#x3C; 1.0:
            self.do_melee(owner)
        else:
            self.do_ranged(owner)
```


The attack now depends on `owner.movement` being present and exposing `current_speed`. Simple and direct, but couples two components. **Approach B: read via interface.** The attack queries a generic capability:


```
class MeleeOrRangedAttack:
    def update(self, owner, dt):
        speed = owner.get_capability(SpeedReadable)
        if speed and speed.current_speed &#x3C; 1.0:
            self.do_melee(owner)
        else:
            self.do_ranged(owner)
```


`SpeedReadable` is an interface; the `Movement` component implements it. The attack now depends on *some* speed-readable capability being present, not specifically on `Movement`. More flexible but more verbose. Real codebases mix these: Approach A for tight, stable couplings; Approach B for cross-cutting concerns. The Entity-Component world of Chapter 8 generalizes B by making "query the entity for components of type X" a first-class operation.


**Q3.** Imagine you are writing the save/load code for the composed `Enemy`. Each capability has its own state (e.g., `FlyingMovement` has a `current_altitude`, `FireSpellAttack` has a `mana`, `UndeadLootTable` has nothing to save). Sketch how you would handle save/load.


Hint
The orchestration pattern from update applies to save/load too.


**Answer:** Each capability defines its own serialization, and the `Enemy` orchestrates:


```
class Enemy:
    def save(self):
        return {
            "position": [self.position.x, self.position.y],   # plain 2-tuple
            "health": self.health,
            "movement": {"type": self.movement.type_name, "state": self.movement.save()},
            "attack":   {"type": self.attack.type_name,   "state": self.attack.save()},
            "loot":     {"type": self.loot_table.type_name, "state": self.loot_table.save()},
            "status_effects": [{"type": e.type_name, "state": e.save()} for e in self.status_effects],
        }
    @staticmethod
    def load(data):
        e = Enemy(
            movement=capability_registry[data["movement"]["type"]].load(data["movement"]["state"]),
            attack=  capability_registry[data["attack"]["type"]].load(data["attack"]["state"]),
            loot_table=capability_registry[data["loot"]["type"]].load(data["loot"]["state"]),
        )
        e.position = Vec2(*data["position"])                  # round-trips the 2-tuple
        e.health   = data["health"]
        for effect_data in data["status_effects"]:
            e.status_effects.append(capability_registry[effect_data["type"]].load(effect_data["state"]))
        return e
```


The `capability_registry` is a dict of name → class, used to look up the class for each saved capability type. Each capability class has its own `save` and `load`. The `Enemy.save` aggregates per-capability saves into a dict. Notice: this is the same orchestration pattern as `update`. The composition has paid off twice: once for behavior, once for serialization. We will return to this in Chapter 24 (save systems) and especially Chapter 28 (versioning), where "what happens when a capability's save format changes" becomes a first-class concern.


### Think Deeper


**Q1.** Composition gives you runtime mutability: you can swap an entity's movement from walking to flying mid-game. But this mutability also makes the entity's behavior less predictable: a function called `enemy.update(dt)` could be doing very different things on different frames. Is the loss of predictability worth the gain in flexibility? How do real codebases manage this trade-off?


**Discussion:** The trade-off is real, and real codebases manage it in three ways. **First, conventions about when capabilities can change.** Most games change capability mid-frame only in specific, controlled events (a power-up activates; a debuff applies; a transformation cutscene plays). The rest of the time, an entity's capabilities are stable, so reading `enemy.movement` once and reasoning about it is safe within a frame. **Second, type discipline on capability interfaces.** All movement components implement the same interface (`Movement.update(owner, dt)`); the entity's behavior is "call movement.update each frame," which is stable even when the specific movement implementation varies. The interface is the contract; the implementation is the variation. **Third, debugging tools that surface the current capability set.** A debug overlay showing "this enemy has FlyingMovement, FireSpellAttack, UndeadLootTable, StunStatusEffect" lets you read at-a-glance what the entity currently is. The loss of static predictability is compensated by runtime introspection. In short: composition trades compile-time clarity (you know what an entity is by reading its class) for runtime clarity (you ask the entity what it has). Both are forms of clarity; both can be supported by tooling. The wrong response is to give up runtime flexibility to preserve compile-time clarity for its own sake; most game design needs the flexibility.


**Q2.** The chapter notes that composition handles most inheritance-hell cases and that some games can ship cleanly without moving to entity-component or ECS. What's the technical or design indicator that you've outgrown composition and should move to Chapter 8's pattern?


**Discussion:** Three indicators, any one of which suggests outgrowing composition. **First**, the `Enemy.update` orchestration is duplicated across multiple entity classes (`Player.update`, `NPC.update`, `Enemy.update` all have the same "call each component's update" shape). The duplication is a smell that all entities should share a generic "iterate components" mechanism. **Second**, you want a system to iterate across all entities by capability ("tick all entities with a PoisonEffect") and the only way to find them is to walk every entity in the world and check. Once this pattern appears, you want components indexed by type globally, which is Entity-Component's strength. **Third**, you want to author entities declaratively. A level designer should be able to write a JSON file like `{"type": "Enemy", "components": [{"type": "FlyingMovement"}, {"type": "FireSpellAttack"}]}` and have the engine instantiate the entity. This requires components to be a first-class, queryable collection, which composition can provide but Entity-Component formalizes. Any of these signals: time to move to Chapter 8.


**Q3.** This chapter and Chapter 5 (state machines) both teach pattern-based architectural responses to bug categories. Chapter 5 addressed scattered conditionals; this chapter addresses inheritance hell. Is there a deeper unifying principle that both patterns share? What does that principle suggest about how to recognize "the architecture is wrong" in code you read?


**Discussion:** Both chapters address the same underlying failure: **structure that the code's intent has but the code's expression lacks**. In Chapter 5, the program's flow is a state machine but the code expresses it as scattered `if`s; the intent is structural, the expression is unstructured. In this chapter, the entity's capabilities are orthogonal but the code expresses them as a hierarchy; the intent is set-shaped, the expression is tree-shaped. In both, the fix is to make the latent structure explicit in the code: a state-machine class, a list of capabilities. The recognition cue is the same in both cases: **the code is more complex than the design needs**. If you have a 15-class hierarchy to express what the designer thinks of as "an enemy with three capabilities," the structure is wrong. If you have 200 lines of `if menu_open and combat_active and not paused` to express what the designer thinks of as "the game is in combat," the structure is wrong. The fix is to introduce code that matches the design's mental model. This is a deep architectural principle, and it will appear again: in events vs. direct coupling (Chapter 13), in entity-component vs. composed objects (Chapter 8), in command vs. function call (Chapter 25). The pattern is always: identify the latent structure, name it, make it explicit.


## Chapter Summary


Composition over inheritance is the lightest-weight cure for inheritance hell. Capabilities live as fields on the entity rather than as branches of a type hierarchy. The entity becomes a thin orchestrator that delegates to its components. Adding a new capability is adding a class; combining capabilities is constructing an entity with the right fields.


The pattern handles most of the symptoms that inheritance trees cannot. Runtime capability changes (power-ups, debuffs) become field swaps. Designer requests for novel combinations become constructor calls. The combinatorial subclass explosion vanishes; there is one class per capability, not 2^N classes for the combinations.


The cost is forwarding boilerplate: each capability that needs the entity's attention requires a line in the entity's update method. The boilerplate is also documentation: the orchestration code reads as the entity's behavior structure. For most projects, the verbosity is worth the visibility.


When composition is not enough (typically because the entity's update grows long with many capabilities, or because systems want to iterate by capability across all entities) the next pattern is Entity-Component (Chapter 8), which formalizes capabilities into a uniform collection. After that, Chapter 9's full ECS adds Systems as the home for behavior, leaving entities as pure data. The progression is from named fields → component collection → systems over components, with each step trading some clarity for more flexibility and performance at scale.


The platformer is now in a much better place. New designer requests don't break things. The next chapter looks at making the architecture even more flexible by making components first-class.

© Socratopia — socratopia.app← PreviousInheritance Hell: The Symptom of "I Need to Add a Flying-Fire-Spell-Caster Enemy and Everything Breaks"Next →The Entity-Component Move: Why "Has a Health Component" Beats "Is a HealthyEntity"•*The forwarding boilerplate looks verbose, but it doubles as documentation — your Enemy class reads as its own behavior spec. Enough for your project, or are you already smelling Chapter 8 coming?

Download FreeSocratopia · No reading required · No language barrier