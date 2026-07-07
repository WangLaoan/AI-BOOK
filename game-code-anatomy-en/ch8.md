# Chapter 8: The Entity-Component Move: Why "Has a Health Component" Beats "Is a HealthyEntity"


By the end of Chapter 7, the platformer's `Enemy` class has twelve fields, each a different capability. `Enemy.update` is twelve lines of delegation. New capabilities mean new fields, new constructor parameters, and new lines in the update method. This isn't broken, but it's straining. And the save-load code from Chapter 7's exercise has another twelve lines that mirror the update code, and the network sync code another twelve. Each capability touches three or four orchestration sites.


This chapter is about removing the orchestration burden. Instead of capabilities being **named fields** on the entity, they become **entries in a uniform collection**. The entity's behavior is no longer "call each named field's update method"; it's "iterate the components and update them all." Same idea as composition, more general data structure.


The shift sounds small. It is not. Once components are a queryable collection, several powerful patterns become natural: data-driven entity authoring (designers write JSON, code instantiates), system-level iteration (find all entities with a specific component and process them in batch), and generic operations on entities (save/load, network sync, debug inspection) that don't need to know about specific capabilities.


This is **Entity-Component**, the pattern. Chapter 9 will go one step further to **Entity-Component-System (ECS)**, which is a different beast. Don't confuse the two; they share vocabulary but have different architectures. We'll be careful about the distinction.


## 8.1 The Symptom: Orchestration Burden Scales with Capability Count


Look at the Chapter 7 state of the platformer. The `Enemy` class has:


- Twelve named fields (movement, attack, loot, ai, animation, audio, pathing, status_effects, ...)
- Twelve constructor parameters with defaults
- Twelve lines in `update`
- Twelve lines in `save`
- Twelve lines in `load`
- Twelve lines in `network_serialize`


Adding a thirteenth capability means six new lines across six files, plus the new capability class itself. The orchestration burden is **linear in capability count, multiplied by the number of orchestration sites**.


For five capabilities and three orchestration sites, this is fifteen places. Manageable. For fifty capabilities and ten orchestration sites (which is realistic for a mid-sized game) this is five hundred places. Each is a small chance to forget something or to do it wrong.


The fix is to make the entity's orchestration *generic*. Not "call movement, then attack, then loot, ..." but "call each component's update method." The list of capabilities is data, not code.


### Definition: Entity-Component


In the **Entity-Component** pattern, an entity holds a collection of components, each of which is a self-contained, swappable bundle of data and behavior. The entity does not know in advance which specific components it has; it iterates the collection. Components may be looked up by type when one component needs another (`entity.get(HealthComponent)`).


In plain language: the entity is a bag of typed objects. Each object knows how to do its own work; the entity coordinates by walking the bag.


The "Component" of Entity-Component is a unit of *behavior plus data*, different from the "Component" of ECS (Chapter 9), which is a unit of *data only*. Same word, different referents. We will distinguish carefully.


## 8.2 The Diagnosis: Named Fields Don't Scale Past a Point


Composition's named fields work fine when:


- Capabilities are well-known and stable.
- Capabilities have predictable update order baked into the orchestration code.
- The entity's behavior is best understood by reading a linear orchestration method.


They scale poorly when:


- New capabilities arrive often and randomly.
- Capabilities need to be queried by type from other capabilities ("is there a health component?").
- Generic operations (save, load, sync, inspect) need to walk all capabilities uniformly.
- Designers want to author entities declaratively (e.g., from data files).


The transition signal is "I keep writing `if hasattr(entity, 'X') then entity.X.do_something()`": code that checks whether a capability is present and acts conditionally. Composition's named fields don't make absence/presence easy; you check by attribute. Entity-Component makes absence/presence first-class: `entity.has(X)` is a normal operation, and entities can hold different sets of components without code changes.


## 8.3 The Prescription: Components as a Queryable Collection


The minimal Entity-Component pattern:


```
# Coordinate convention throughout this book: screen-space, y-axis points DOWN.
# So a NEGATIVE vy is upward motion (toward the top of the screen) and a positive
# vy is downward motion (toward gravity). When you see `pos.y += -50 * dt   # rise`
# below, the minus sign is the convention, not a typo.

class Component:
    def update(self, owner, dt): pass
    def save(self): return {}
    def load(self, state): pass

class Entity:
    def __init__(self):
        self.id = unique_id()
        self.components = {}        # type -> instance

    def add(self, component):
        cls = type(component)
        self.components[cls] = component
        return self

    def remove(self, component_type):
        del self.components[component_type]

    def get(self, component_type):
        return self.components.get(component_type)

    def has(self, component_type):
        return component_type in self.components

    def update(self, dt):
        for c in self.components.values():
            c.update(self, dt)

class Position(Component):
    def __init__(self, x=0, y=0):
        self.x = x
        self.y = y

class Health(Component):
    def __init__(self, max_hp=100, regen_per_second=0):
        self.max_hp = max_hp
        self.hp = max_hp
        self.regen_per_second = regen_per_second
    def update(self, owner, dt):
        if self.regen_per_second:
            self.hp = min(self.max_hp, self.hp + self.regen_per_second * dt)
        # Status effects modify hp via their own update; they look up Health
        # on the owner with `owner.get(Health)` and mutate `hp` directly.

class FlyingMovement(Component):
    def update(self, owner, dt):
        pos = owner.get(Position)
        if pos: pos.y += -50 * dt    # rise

class FireSpellAttack(Component):
    def __init__(self):
        self.cooldown = 0
    def update(self, owner, dt):
        self.cooldown -= dt
        if self.cooldown &#x3C;= 0 and player_in_range(owner):
            cast_fire_spell(owner)
            self.cooldown = 2.0

# Construct the flying fire-casting undead enemy:
enemy = Entity()
enemy.add(Position(100, 100))
enemy.add(Health(80))
enemy.add(FlyingMovement())
enemy.add(FireSpellAttack())
enemy.add(UndeadLootTable())
```


The change from Chapter 7 is small in code but large in flexibility. `Entity` is now generic; it has no enemy-specific code. The capabilities are added by `entity.add()` calls. The orchestration is `for c in self.components.values(): c.update(...)`. To add a new capability type, you write a new component class and an `entity.add(NewComponent())`. The `Entity` class doesn't change.


### Querying components from other components


When one component needs another, it asks the entity:


```
class FireSpellAttack(Component):
    def update(self, owner, dt):
        if not owner.has(Mana):
            return
        mana = owner.get(Mana)
        if mana.current &#x3C; 20:
            return
        mana.current -= 20
        cast_fire_spell(owner)
```


The lookup is explicit. The attack component checks `owner.has(Mana)` because mana might not be present (some entities cast without mana cost). This is **defensive code**, and it's a tax composition didn't pay (named fields are statically present). The trade is: composition has fixed structure but rigid combinations; Entity-Component has fluid combinations but requires runtime presence checks.


For most games, the trade is worth it. The presence checks are localized to component code, and the flexibility is significant.


### Data-driven entity construction


Once components are a generic collection, entities can be built from data files:


```
def make_entity_from_data(data):
    entity = Entity()
    for component_data in data["components"]:
        cls = component_registry[component_data["type"]]
        component = cls(**component_data.get("params", {}))
        entity.add(component)
    return entity

# enemies.json:
# {
#   "type": "FlyingFireMage",
#   "components": [
#     {"type": "Position", "params": {"x": 100, "y": 100}},
#     {"type": "Health",   "params": {"max_hp": 80}},
#     {"type": "FlyingMovement"},
#     {"type": "FireSpellAttack"},
#     {"type": "UndeadLootTable"}
#   ]
# }
```


The level designer or content creator writes JSON; the engine instantiates entities. New enemy types are content, not code. This is a huge productivity multiplier in real teams: designers iterate without programmer involvement.


Composition (Chapter 7) could *also* be data-driven, but only by adding orchestration code that knows about each capability. Entity-Component makes it natural: the orchestration is one loop.


## 8.4 What This Costs


The Entity-Component pattern costs:


- **Component lookup costs.** `entity.get(Component)` is a dict lookup. Dict lookups are fast but not free; in hot paths, a few dict lookups per entity per frame across many entities adds up.
- **Lost type safety.** With named fields (`enemy.movement`), the type checker knows movement is a Movement; with `entity.get(Movement)`, it could be None or anything else. Type-safe-ish languages add some safety back (generic `get&#x3C;T>()`), but the discipline is real.
- **Update order ambiguity.** With named fields, `Enemy.update` declares "movement before attack." With a dict iteration, order is whatever the dict's iteration order is, which may not be the order you want. Chapter 11 will return to this.
- **Discoverability.** A new contributor reading `Entity` learns nothing about what an entity does; they have to read the components. The architectural shape is in the data, not the code.


The benefits (generic orchestration, data-driven authoring, runtime flexibility) pay for these costs in mid-to-large games. In small games, named-field composition is often clearer.


### Common Misconception


"Entity-Component is the same as ECS, just spelled differently." This is wrong and the distinction matters. **Entity-Component**: components have *behavior plus data*; the entity walks its components and calls their update methods; behavior lives in components. **ECS (Entity-Component-System)**: components have *data only*; behavior lives in Systems, which are separate from entities and iterate over all entities with matching components. Chapter 9 will dig into ECS. For now, recognize that this chapter is teaching the simpler pattern: components are behavior-plus-data, owned by entities, iterated by entities.


The two patterns share the word "component" because they share an ancestor design. They are different patterns with different trade-offs, and the right choice depends on the project.


## 8.5 Component Update Order


When `Entity.update` iterates the components dict, what order do they update in?


In Python 3.7+, `dict` preserves insertion order, so components iterate in the order they were added. In other languages the behavior differs: C++ `std::unordered_map` iteration order is implementation-defined and may change when the table rehashes; Java's `HashMap` is unordered while `LinkedHashMap` preserves insertion order. Either way, **relying on iteration order is fragile** — even when a particular language guarantees insertion order, the *team* may not. Notice that the prescription pseudocode in §8.3 happens to iterate `self.components.values()` directly; the cleaner discipline (and the version the platformer adopts in §8.7) is to sort by an explicit priority before iterating, which is what §8.5 below sketches.


Better approaches:


- **Explicit ordering**: components declare a priority (`movement.priority = 10`, `attack.priority = 20`), and the entity sorts before iterating.
- **Phase-based updates**: split update into phases (pre-update, update, post-update), and each component declares its phase.
- **Move ordering to a system layer**: leave the entity's update loop simple, but have a higher-level scheduler decide the order. Chapter 11 will go into this in detail.


For now, the platformer can use explicit priorities for the few cases where order matters (movement before attack, animation last). Most components don't care about order.


## 8.6 Components vs. Entities: A Subtle Question


When you have a power-up, is it an entity or a component? When you have a projectile, is it an entity or a component?


There's no universal answer. The pragmatic distinction:


- **Entities** are addressable, persistent things in the world that survive across frames and have their own update/render.
- **Components** are owned by entities and only exist as part of their owner.


A projectile in flight is an entity (it has position, velocity, collision, persistence). A "fire damage on hit" effect attached to a sword is a component of the sword entity. A status effect like "burning" is a component of the entity that is on fire.


But some cases are ambiguous. A particle in a particle system: entity or component? Most engines treat individual particles as lightweight non-entity records (because there are thousands of them), and the particle system itself is one entity with a `ParticleSystem` component.


The rule of thumb: if it can be referenced by other things in the world (an arrow that the player can dodge, an item that the enemy can pick up), it's an entity. If it's intrinsic to a single owner, it's a component.


This question becomes more interesting in ECS (Chapter 9), where the "entity is just an ID" framing makes the entity/component distinction sharper.


## 8.7 The Platformer Spine Project: Chapter 8 State


At the end of Chapter 8, the platformer has:


- A single `Entity` class with `components` (a dict from type to instance). No `Enemy`, `Player`, `NPC` subclasses.
- Components: `Position`, `Velocity`, `Health`, `Mana`, `FlyingMovement`, `GroundMovement`, `MeleeAttack`, `FireSpellAttack`, etc. Each is a focused unit.
- A data-driven entity definition system: enemies, items, and decorations are defined in JSON files and instantiated via `make_entity_from_data`.
- An explicit update priority system: components declare a `priority` field; the entity sorts components by priority before iterating.
- The orchestration burden of Chapter 7 is gone. Adding a new capability is one new file (the component class) and zero changes to existing code.


## 8.8 Exercises


### Concept Check


**Q1.** State, in your own words, the difference between Chapter 7's composition (named fields) and this chapter's Entity-Component (queryable collection).


Hint
What does the entity know in advance, and what does it find out at runtime?


**Answer:** In Chapter 7's composition, the entity has **named fields** declared at compile time (`enemy.movement`, `enemy.attack`). The entity knows in advance which capabilities it has, and the orchestration code is hand-written to call each one. In this chapter's Entity-Component, the entity has a **generic collection** of components looked up by type. The entity does not know in advance what components it has; the orchestration code is a generic loop over the collection. The shift is from compile-time-known structure to runtime-known structure. The benefit is generic orchestration and data-driven authoring; the cost is lost type safety and slight runtime overhead.


**Q2.** Why does Entity-Component make data-driven entity construction much easier than composition?


Hint
What does the engine need to know about the entity's structure to build one from JSON?


**Answer:** In composition (named fields), constructing an entity from JSON requires the engine to map JSON fields to specific constructor arguments: it needs to know that this enemy's `movement` field is a `FlyingMovement`, that its `attack` field is a `FireSpellAttack`, etc. Each entity type requires its own loading code or a complex generic loader that knows the structure of every entity type. In Entity-Component (queryable collection), the engine treats every component the same way: read the type name from JSON, look up the class, instantiate, add to the entity. The loader is one function that handles all entity types. Designers add new components to JSON; the engine handles them automatically. The architectural property is **uniformity of components**, which translates directly to uniformity of data-driven loading.


**Q3.** Why is "Entity-Component is the same as ECS" wrong?


Hint
Where does behavior live in each pattern?


**Answer:** In Entity-Component (this chapter), components contain **behavior plus data**: each component has an `update` method, and entities orchestrate by iterating their components and calling each component's update. In ECS (Chapter 9), components contain **data only**: they have fields but no behavior — and Systems iterate over entities with matching components and execute behavior. The architectural shift in ECS is that behavior moves out of components and into separate System objects, which lets one System efficiently process thousands of entities with the same component combination. The patterns share the word "component" because they're related historically, but they organize behavior differently and have different performance and complexity profiles. Knowing which pattern a codebase uses tells you where to look for behavior.


### Application Problems


**Q1.** [platformer] Sketch the JSON for a "fast melee zombie" using the platformer's Entity-Component pattern, given the component types `Position`, `Health`, `GroundMovement`, `MeleeAttack`, `UndeadLootTable`, and a `MoveSpeedModifier` that takes a `multiplier` parameter.


Hint
Use `MoveSpeedModifier` to make this zombie faster than default.


**Answer:**


```
{
  "type": "FastMeleeZombie",
  "components": [
    {"type": "Position", "params": {"x": 0, "y": 0}},
    {"type": "Health", "params": {"max_hp": 60}},
    {"type": "GroundMovement"},
    {"type": "MeleeAttack"},
    {"type": "UndeadLootTable"},
    {"type": "MoveSpeedModifier", "params": {"multiplier": 1.5}}
  ]
}
```


The position is templated (instantiator fills in actual coordinates); health is reduced (zombies are flimsy); the movement is grounded; attack is melee; loot is undead; the speed modifier makes this zombie 50% faster. The designer adding "fast" to this file required no programmer involvement, and the `MoveSpeedModifier` is reusable for any future "fast" variants. This is the productivity win.


**Q2.** A new contributor proposes: "Let's allow multiple components of the same type on one entity. For example, multiple status effects, multiple buffs, etc." Discuss what this changes about the Entity-Component data structure and what bugs it might enable.


Hint
The current data structure is `dict[type, component]`. What would change?


**Answer:** The change is data-structural: `components: dict[type, list[Component]]` instead of `dict[type, Component]`. Adding becomes `entity.components[type(c)].append(c)`. Getting becomes either "all of them" (`entity.get_all(StatusEffect)` returning a list) or "the first" (`entity.get_first(StatusEffect)`). Iteration becomes nested (for each type, for each instance). **What this buys**: natural multi-instance support for things like status effects, buffs, equipment slots, etc. **What it costs**: every consumer of `entity.get(X)` must now decide "do I want the first, the all, the most-recent?" and the choice can be wrong. Bugs become possible like: "I added two `BurningEffect`s but only the first one is ticking." Defensive: most codebases use a hybrid — `dict[type, Component]` for components that are unique-per-entity (Position, Health, Movement) and `dict[type, list[Component]]` for explicitly multi-allowed types (StatusEffect, Buff, Equipment). The component class declares which mode it's in. Don't reflexively allow multiples; introduce them where the design actually needs them.


**Q3.** Imagine you have an Entity-Component setup and you want to find "all entities with a `Health` component whose HP is below 20% of max." Sketch how you'd implement this query, and discuss what it costs at scale (thousands of entities).


Hint
You need to walk entities and check each.


**Answer:** The naive implementation:


```
def low_health_entities(all_entities):
    result = []
    for entity in all_entities:
        h = entity.get(Health)
        if h and h.hp &#x3C; 0.2 * h.max_hp:
            result.append(entity)
    return result
```


This is O(N) where N is the number of entities. For N = 1000, this is fast. For N = 100,000, this is slow, and worse, if you do this query every frame, you're paying it every frame. **At scale**, you'd want one of:


- An **index**: maintain a separate `Set[Entity]` of "entities with a Health component below 20%," updated when health changes. The query becomes O(1) but updates have to maintain the index. (Chapter 15's event systems and Chapter 14's observers are the typical mechanism.)
- A **batched query**: don't query per-frame; query once when something might have changed (an entity took damage) and cache. Re-cache on damage events.
- A **system-level iteration**: in ECS (Chapter 9), Systems iterate over entities with specific component combinations and process them all in one pass. The query is implicit in the System's matching criteria.


The lesson: Entity-Component's flexibility makes cross-entity queries possible, but at-scale queries are expensive without infrastructure. This is one of the motivations for full ECS, where the architecture itself optimizes for cross-entity iteration.


### Think Deeper


**Q1.** The chapter notes that Entity-Component is "behavior plus data in components, orchestrated by entities." This is the simpler version of the family. Chapter 9 will move to ECS where components are data-only and Systems own behavior. What design pressure drives the move from one to the other?


**Discussion:** Several pressures. **First, performance at scale.** When 10,000 entities all need the same kind of update — say, moving forward by velocity — the Entity-Component pattern calls 10,000 component update methods, each looking up the entity's other components, paying virtual-call cost and dict-lookup cost. ECS turns this into a single System that iterates a tight array of positions and velocities, vastly faster. **Second, generic operations across the world.** Asking "what's happening to all health components this frame?" is awkward in Entity-Component (you walk entities and find their Health components); natural in ECS (the Health System owns the iteration). **Third, data-oriented mindset.** Once a team is thinking in terms of "I have N positions and N velocities and need to update them," they're already designing in terms of arrays of data, not entities. ECS is the architecture that matches that mindset. **Fourth, multithreading.** Systems that operate on disjoint components can run in parallel cleanly; entities-orchestrating-components have more implicit dependencies. The move from EC to ECS is driven by scale, performance, and the "iterate by capability, not by entity" pattern. Not all games need this; many ship cleanly on Entity-Component. The next chapter is for the games that do need it.


**Q2.** The chapter mentions update order ambiguity as a cost of Entity-Component. Suppose a game has just two components: `Velocity` (updates position based on velocity) and `Friction` (reduces velocity over time). What goes wrong if they update in the wrong order? How should the dependency be made explicit?


**Discussion:** If `Friction` updates before `Velocity`, the velocity is reduced and then used to update position — so the position update uses the post-friction velocity. If `Velocity` updates before `Friction`, the position uses the pre-friction velocity, and *then* velocity is reduced for the next frame. Both are valid game-physics choices, but they give subtly different feel: post-friction-first responds faster to stopping; pre-friction-first has slightly more carry-through. **The bug is not that either order is wrong; the bug is that the order is implicit.** Two months from now, a developer reorders components in a JSON file for unrelated reasons and the game feels different. Making the dependency explicit: each component declares a priority (`Velocity.priority = 10`, `Friction.priority = 20`), and the entity sorts before iterating. Or, more rigorously, components declare *dependencies* (`Friction depends on Velocity being current`), and the entity does a topological sort. The latter scales better but adds infrastructure. Most games start with priority numbers; large games move to dependencies. Chapter 11 returns to this in detail with systems.


**Q3.** Re-read Chapter 6, Chapter 7, and this chapter as a sequence. The platformer's enemy code has gone from inheritance hell to composition to Entity-Component. Each step traded some clarity for some flexibility. Now imagine you're a tech lead reviewing this trajectory — would you support a junior engineer who proposed "let's just go to ECS from day one" on a new project?


**Discussion:** Depends on the project, the team, and the engineer. **Reasons to support**: ECS handles scale naturally; if you know the game will have many entities and you'll be doing system-level processing, starting there avoids the cost of refactoring later. The engineer is showing architectural thinking. **Reasons to push back**: ECS has high upfront cost — infrastructure (component storage, system scheduling, queries), tooling (debugger support for ECS is weaker than for class-based code), and learning curve (junior engineers can flounder in ECS code if they're used to OO). For a small game or a small team, the upfront cost can dominate the project. **The right answer is probably**: "Tell me more about the game and how many entities it'll have. If it's a strategy game with thousands of units, ECS from day one is wise. If it's a story-driven 3-character game, ECS is wildly overkill." Architecture decisions are project-shaped; "the best pattern" depends on what you're building. The tech lead's job is to ask the question, not to enforce one answer. The deep lesson of these three chapters: **architectures are tools chosen against a problem, not principles applied universally.**


## Chapter Summary


Entity-Component generalizes Chapter 7's composition by making components a queryable, uniform collection rather than named fields. The entity becomes generic — it iterates its components rather than orchestrating named capabilities — and components become first-class. This unlocks data-driven entity construction, runtime queries by component type, and uniform handling of generic operations like save/load.


The pattern's costs are component lookup overhead, lost compile-time type safety, ambiguous update order without explicit priorities, and reduced discoverability for new readers. For mid-sized games with diverse entities and active design iteration, the pattern's benefits (designer productivity, runtime flexibility) outweigh the costs.


The next chapter takes one more step: **ECS**. Components become data-only, behavior moves to Systems, and the architecture optimizes for cross-entity iteration at scale. This is a bigger commitment than Entity-Component, and not all games need it. We'll be careful to distinguish when it earns its keep and when it's a tax.


The platformer is now in good shape: one Entity class, generic orchestration, data-driven authoring, designers happy. The architectural pressure that will push us toward ECS in the next chapter is performance at scale and the desire to process entities by capability across the whole world.

© Socratopia — socratopia.app← PreviousComposition Over Inheritance: The Refactor That Handles Most Inheritance-Hell CasesNext →ECS (Entity-Component-System) Proper: Data-Oriented Design via One Concrete Contrast•*Once components are queryable you get data-driven authoring, batch operations, generic save/load — but you pay in lost type safety and update-order clarity. Worth the tax for your game?

Download FreeSocratopia · No reading required · No language barrier