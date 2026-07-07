# Chapter 6: Inheritance Hell: The Symptom of "I Need to Add a Flying-Fire-Spell-Caster Enemy and Everything Breaks"


The design director walks over to your desk and says, "We want a new enemy. It flies. It casts fire spells from a distance. It's an undead, so it should drop the same loot as the skeletons. Should be easy, right?"


You open the codebase. The enemy hierarchy is a tidy tree: `Entity` at the root, with `Creature` below it; `Creature` has children `Player`, `NPC`, and `Enemy`; `Enemy` branches into `MeleeEnemy`, `RangedEnemy`, and `FlyingEnemy`; `RangedEnemy` branches into `ArcherEnemy` and `MageEnemy`; `MageEnemy` branches into `FireMageEnemy` and `IceMageEnemy`. The undead loot logic lives on `SkeletonEnemy`, which inherits from `MeleeEnemy`. The flying logic lives on `FlyingEnemy`. The fire-spell logic lives on `FireMageEnemy`.


You need a class that is **simultaneously** a flying enemy, a fire mage, and an undead. The natural OO move, extending the most specific common ancestor, does not work because the three traits live on three separate branches. You consider multiple inheritance and recall the diamond problem. You consider copy-pasting the fire-mage logic into a new `FlyingFireMage` that inherits from `FlyingEnemy`. You consider hoisting "fires fire spells" up to `Enemy` as a method that does nothing by default, then overriding it. Each option is worse than the last. By the end of the afternoon, you have a class hierarchy that does what the designer asked, and you have made it strictly harder to add the next enemy.


This is **inheritance hell**, and it is the most ordinary failure of object-oriented entity design in games. This chapter is about why this failure is structural: not a coding mistake but a categorical mismatch between inheritance and the shape of game entities, and why the next several chapters offer escalating cures.


## 6.1 The Symptom: The Designer's Request Is Reasonable; the Code Disagrees


Step back from the codebase for a moment. The designer's request, a flying, fire-casting, undead enemy, is not unusual. It's a fantasy game; the designer is combining design elements that obviously go together. From the design side, "this enemy has these three properties" is one sentence.


From the code side, those three properties live on three different branches of an inheritance tree. The tree, drawn on a whiteboard, looks like a family tree, but the design space the tree is trying to represent is not a family tree. It is a **set of orthogonal capabilities** that combine freely.


This is the structural mismatch. Inheritance trees naturally express "is-a" relationships. A `FireMage` *is a* `Mage` *is a* `RangedEnemy` *is an* `Enemy`. But "flying," "fire-spell-casting," and "undead-loot-dropping" are not "is-a" relationships in the same sense; they are *capabilities*, and the same entity can have any combination of them. The code's vocabulary cannot express "this enemy has these three orthogonal capabilities," because the code only knows how to express "this enemy is a more-specific kind of that enemy."


### Definition: Orthogonal Capability


Two capabilities are **orthogonal** if any entity can have either, both, or neither, and the presence of one says nothing about the presence of the other.


In plain language: orthogonal capabilities are independent axes. "Can fly" is orthogonal to "casts fire": there's no reason a flier should or shouldn't cast fire; the two questions are unrelated.


The opposite of orthogonal is **hierarchical**: "is a creature" implies "is an entity," which implies the creature has all entity capabilities. Hierarchies are real and useful, but they are a different shape than orthogonal capability sets, and the two cannot be expressed by the same data structure (a single-inheritance class tree).


## 6.2 The Diagnosis: Three Structural Failures


The inheritance-hell symptom decomposes into three specific structural failures.


**Failure 1: The diamond problem.** In multiple inheritance, when a class inherits from two parents that share an ancestor, the shared ancestor's state is ambiguous: does the child have one copy of it or two? Languages handle the diamond differently: some allow multiple inheritance and have explicit rules (C++ virtual inheritance), some forbid it (Java, C#, Kotlin), some have linearization rules (Python's MRO). The underlying problem is the same: when capabilities are expressed as parent classes, combining capabilities forces decisions about shared state that don't reflect the design intent. The designer doesn't think of "fire-casting flier" as "a fire-mage combined with a flier, sharing the entity ancestor"; they think of it as "an enemy that flies and casts fire." Inheritance forces the designer's intuition through a model that does not fit it.


**Failure 2: Combinatorial subclass explosion.** Suppose the game has N orthogonal capabilities (flying, fire-casting, undead, fast, armored, ...). In the naive "one named concrete subclass per combination" style — the style §6.1's tree had drifted into — expressing all 2^N combinations requires up to 2^N classes. (A purer mix-in / interface-only MI style avoids the *named-class* explosion by assembling interfaces per instance, but it doesn't address the deeper problems below: capability state coordination remains hard, and runtime mutability is still impossible.) With single inheritance the situation is arguably worse: you cannot express all combinations at all, because each subclass has exactly one parent path, so most cross-axis combinations are unreachable without duplicating capability code into multiple places in the tree. For N = 10 capabilities, that is up to 1024 classes (naive MI) or a tangle of duplicated capability code (single inheritance). The combinatorial explosion is not theoretical; it is what happens to real game codebases that try to express orthogonal capabilities through inheritance.


**Failure 3: Forced premature classification.** Inheritance asks "what kind of thing is this entity?" before runtime. Once a class is `FireMageEnemy`, it cannot become an ice mage at runtime without something equivalent to creating a new entity. But games are full of runtime transformations: an enemy gets buffed by an ally and starts casting fire; a player picks up an item and gains a new capability; an entity is polymorphed mid-fight. Inheritance pins the entity's nature at construction time; design wants nature to be fluid.


These three failures share a root: inheritance encodes capability as **identity** (the entity *is* its class), but games treat capability as **state** (the entity *has* certain capabilities right now). This encoding mismatch is what makes the codebase brittle.


## 6.3 The Reasonable OO Design That Leads Here


You might suspect that the codebase is just badly designed, that a more careful OO designer would have foreseen the problem and avoided it. The interesting fact is that this is not so. The hierarchy in §6.1 is the natural result of careful object-oriented design.


Imagine the designer's iterative process. Early in development, they say "we need a basic enemy," so you write `Enemy`. Then they add "some enemies are at range," so you make `MeleeEnemy` and `RangedEnemy`, naturally inheriting from `Enemy`. Then "ranged enemies come in two flavors, archers and mages," so `ArcherEnemy` and `MageEnemy` extend `RangedEnemy`. Then "mages cast different elements," so `FireMageEnemy` and `IceMageEnemy` extend `MageEnemy`. Each step is a reasonable response to the design request at that moment, and at each step inheritance is the locally correct OO move.


The hierarchy is built **bottom-up by request**, and each request is single-axis. The hierarchy looks coherent because no individual request stressed it.


Then the designer asks for the flying-fire-undead enemy. The new request combines axes the hierarchy hasn't combined before. The hierarchy has no name for the combination; the structure didn't anticipate it. The structure isn't wrong for any of its individual decisions; it's wrong because the *shape of the design space* turned out to be different than the shape of the code.


This is why inheritance hell sneaks up on real teams. No single decision is the mistake. The cumulative effect of many locally-correct OO decisions, applied to a design space that turns out to be orthogonal-capability-shaped, is the trap. The trap is structural, not a sign of bad engineering.


## 6.4 The "Just Use Multiple Inheritance" Trap


A natural response is: "Languages support multiple inheritance. Use it." Mix in a `Flying` interface, a `FireSpellCaster` interface, and an `UndeadLootDrop` interface. Make `FlyingFireMageUndead` implement all three.


This works, sort of, for small problems. For large ones, it imports new problems:


- **State sharing remains ambiguous.** Even with interfaces (no implementation inheritance), the *implementation* of each capability needs state. The new class must implement all three sets of state and behavior, and the implementations may need to coordinate. Where does coordination live?
- **Method-resolution order becomes a runtime concept that bites you.** In Python, with MRO, methods resolve in a specific order that the developer must know. In C++, with virtual inheritance, the rules are subtler. Both produce surprises.
- **The combinatorial subclass explosion persists.** You still need `FlyingFireMage`, `FlyingIceMage`, `FlyingArcher`, `WalkingFireMage`, etc., one class per combination. The hierarchy got wider, not flatter.
- **Composition-via-inheritance still expresses capability as identity, not state.** You still can't easily add or remove a capability at runtime.


Multiple inheritance is not a solution to inheritance hell. It is a refinement of the same broken model. The architectural insight of the next four chapters is to *abandon the model*: to express capabilities as data the entity *has*, not as branches of an inheritance tree the entity *is*.


### Common Misconception


"The fix is to write smaller inheritance hierarchies and use design patterns inside each class." This is half right. Smaller hierarchies are better than deeper ones. But the underlying mismatch ("capabilities are state, inheritance encodes identity") does not go away with smaller hierarchies. It just gets papered over for a little longer. When the design space pushes the hierarchy to its limits, the same combinatorial explosion appears, just with smaller boxes. The structural fix is in the next chapters; smaller hierarchies only delay the diagnosis.


## 6.5 What the Designer Actually Asked For


Re-read the designer's request: "a new enemy that flies, casts fire spells, drops undead loot." Notice the language. The designer says "flies," not "is a flier." They say "casts fire spells," not "is a fire-caster." They say "drops undead loot," not "is undead." The designer's natural language is about **what the entity does**, not **what kind of thing the entity is**.


This is the empirical case for shifting from inheritance to composition: the designer's vocabulary describes capabilities, and the code's vocabulary should match.


The fix, sketched (Chapter 7 will develop this in detail), looks like:


```
class Enemy:
    def __init__(self):
        self.capabilities = []

# Construct the new enemy by composition:
new_enemy = Enemy()
new_enemy.capabilities.append(FlyingMovement())
new_enemy.capabilities.append(FireSpellAttack())
new_enemy.capabilities.append(UndeadLootDrop())
```


The class hierarchy collapses. There is one `Enemy` class. Capabilities are objects the enemy holds. The next chapter will refine this into a proper composition-over-inheritance pattern; the chapter after, into entity-component; the chapter after that, into full ECS.


But the architectural shift is visible already. **The entity has capabilities; it does not inherit them.** The designer's request, "a flying fire-casting undead enemy," translates directly to a list of capabilities. Adding a new capability is adding a new item to a list, not adding a new branch to a tree.


## 6.6 The Specific Crime Inheritance Commits Here


The OO purist objects: "Inheritance is fine for what it does. It's a tool for expressing 'is-a' relationships, and you used it for the wrong job. That's your fault, not inheritance's fault."


The objection is technically fair and practically beside the point. The trap is real, the trap is set by the OO toolkit itself (because inheritance is the most prominent OO mechanism), and the trap snares competent engineers all the time. A book on game-code anatomy has to teach not "inheritance is fine in the abstract" but "in this domain, with this design space, inheritance produces these specific failures." The diagnostic move is to recognize the failure mode by smell and reach for the alternative.


What inheritance *is* good for in games: a small number of strict hierarchical relationships. `Entity` is the base of everything; you can inherit a generic position-and-id from it. `UIWidget` is the base of all UI elements; you can inherit a layout protocol from it. These hierarchies are 1-2 levels deep and the "is-a" relationship is genuine. Inheritance is the right tool there.


What inheritance is bad for in games: organizing game-domain capabilities across entities. The capability space is orthogonal; inheritance is hierarchical; the mismatch is structural.


## 6.7 What This Sets Up


The rest of Layer II is a sequence of architectural moves away from inheritance and toward composition, with each move solving more of the problem at greater complexity cost. Chapter 7 introduces **composition**: entities hold capabilities as fields rather than inheriting them. Chapter 8 introduces **Entity-Component**: capabilities are first-class objects (components) the entity contains in a uniform data structure. Chapter 9 introduces **full ECS**: systems own the logic, components are data, and entities are just identifiers. Chapter 10 looks at the **hybrid reality** of real engines, which mix all of these. Chapter 11 looks at the **scheduling problem** that arises when capabilities have to update in specific orders.


The sequence is not "older patterns to newer patterns" (composition was a known idea decades before ECS). It is "patterns that solve more of the problem with more architectural commitment." Smaller projects often stop at composition. Mid-sized projects use entity-component. Large engines often go all the way to ECS for specific systems. There is no universally correct answer; the right point on the spectrum depends on the project's scale, performance needs, and team familiarity.


## 6.8 The Platformer Spine Project: Chapter 6 State


At the end of Chapter 6, the platformer has:


- An inheritance tree for enemies that matches the §6.1 description, more or less. Several locally-correct OO decisions cumulatively produced a tree that can't easily express the designer's latest request.
- A pending refactor: the team has decided to move away from deep inheritance for entities. The exact target architecture is undecided; the next four chapters will work through the options.
- One change since Chapter 5: we've stopped adding new enemy subclasses for new capabilities. New capability requests are being held until the refactor is done. This is the "stop digging" first step.


## 6.9 Exercises


### Concept Check


**Q1.** Define "orthogonal capabilities" in your own words and give two examples not used in the chapter.


Hint
Two capabilities are orthogonal when knowing one tells you nothing about the other.


**Answer:** Two capabilities are orthogonal when an entity can have any combination of them independently. Knowing an entity has one capability tells you nothing about whether it has the other. Examples: in a stealth game, "can climb walls" and "can pick locks" are orthogonal (a character can climb, pick locks, both, or neither). In a racing game, "has nitro" and "has off-road tires" are orthogonal; the two features don't constrain each other. Orthogonality is the property that makes inheritance trees a bad fit, because trees encode hierarchical constraints (subclasses have all parent capabilities), but orthogonal capabilities have no such constraint.


**Q2.** Name the three structural failures of inheritance from §6.2 and identify which one the designer's "flying fire-casting undead" request most directly exposes.


Hint
Diamond, combinatorial explosion, premature classification.


**Answer:** The three failures are: (1) the diamond problem (combining capabilities across branches forces shared-ancestor ambiguity); (2) combinatorial subclass explosion (2^N classes for N orthogonal capabilities); (3) forced premature classification (inheritance pins capability at construction time). The designer's request most directly exposes **failure 2, the combinatorial explosion**: the flying-fire-undead combination is one of dozens that designers will ask for, each requiring its own subclass under inheritance. The diamond problem is the immediate technical objection, but the combinatorial explosion is the architectural one. Even if you cleverly solve the diamond, you still have a tree that grows by one new class per design request, which is unsustainable.


**Q3.** Why is "use multiple inheritance" not actually a fix for inheritance hell?


Hint
What problems persist even when multiple inheritance is available?


**Answer:** Multiple inheritance allows expressing "is-a flier and is-a fire-caster and is-an undead-loot-dropper" in one class, which seems to solve the diamond and the combinatorial explosion. But three problems persist. **First**, state sharing across mixin parents remains ambiguous or requires explicit virtual-inheritance machinery; the developer must understand method resolution order to predict behavior. **Second**, you still need a named class per combination (`FlyingFireMage`, `FlyingIceMage`, etc.); the combinatorial explosion has moved from depth to breadth, not disappeared. **Third**, and most importantly, capabilities are still expressed as part of the class identity, not as state the entity has; an entity cannot gain a new capability at runtime without becoming a new class. The structural mismatch ("capabilities are state, inheritance encodes identity") is unchanged. Multiple inheritance is a refinement of the broken model, not a fix.


### Application Problems


**Q1.** [platformer] Your platformer's `Player` class inherits from `MovingCreature`, which inherits from `LivingEntity`, which inherits from `Entity`. The designer asks: "Add a power-up that makes the player temporarily fly." How does the inheritance hierarchy handle this? Is the natural OO move a good idea?


Hint
Where would "can fly" go in this hierarchy?


**Answer:** The natural OO move is to add a `FlyingPlayer` subclass that inherits from `Player`. But this fails the "temporary" requirement: the player needs to become flying mid-game and then revert. Inheritance can't switch classes at runtime without something equivalent to destroying and recreating the entity (losing state, references, identity). A second natural OO move is to add a `can_fly` boolean to `Player` and check it in the movement code. This works for one capability, but every new temporary power-up adds another flag, and the player movement code becomes a scattered-conditional mess (Chapter 5's lesson). The clean solution is to extract "flying ability" as an object the player can hold:


```
class FlyingAbility:
    def update(self, owner, dt):
        if input.up_held: owner.vy = -200    # negate gravity
class Player:
    def __init__(self):
        self.abilities = []
    def update(self, dt):
        for ability in self.abilities:
            ability.update(self, dt)
# Apply power-up:
player.abilities.append(FlyingAbility())
# Power-up expires:
player.abilities.remove(&#x3C;the_flying_ability_instance>)
```


This is composition: the player *has* abilities; they are not part of the class identity. Adding or removing them at runtime is natural. Chapter 7 will develop this pattern formally.


**Q2.** A code reviewer says: "We have only seven enemy types right now and the hierarchy works fine. Refactoring to composition is over-engineering." Respond. When is the reviewer right? When are they wrong?


Hint
The cost-benefit depends on how the project is likely to grow.


**Answer:** The reviewer is right when the project is small, well-defined, and unlikely to add more enemy types: a single-developer game jam, a one-off prototype, a teaching example. With seven enemy types and no expected growth, the inheritance hierarchy is the simplest design that works, and refactoring to composition would add complexity without benefit. The reviewer is wrong when the project is in active design (new enemies being added regularly, designers asking for novel combinations, the design space still being explored). In that environment, the seven enemy types are the *current* state of a hierarchy that will grow, and the question is whether it grows along a single tree (manageable for a while, painful eventually) or as orthogonal capability lists (more setup, easier growth). The right time to refactor is *before* the hierarchy gets painful, not after: at the seven-type stage when the cost is small, not at the seventy-type stage when the cost is huge. The reviewer's argument is true but stops short: "no benefit *yet*" is not the same as "no benefit *ever*." Make the decision based on expected growth, not current scale.


**Q3.** Suppose your codebase has the following enemy hierarchy:


```
Enemy → Melee → Goblin
Enemy → Melee → Orc
Enemy → Ranged → Archer
Enemy → Ranged → Mage → Fire
Enemy → Ranged → Mage → Ice
```


The designer asks for a "stealth assassin" (melee, but also can become invisible), then a "frost archer" (ranged archer with ice projectiles), then "flying goblin" (a goblin that flies). Trace how each request stresses the hierarchy and identify when the hierarchy gives up.


Hint
Track which branches each capability would need to cross.


**Answer:** **Request 1: stealth assassin.** Naturally: `Enemy → Melee → StealthAssassin`. The "invisible" capability is added to one new subclass under Melee. This is the case inheritance handles well: a single-axis extension along an existing branch. The hierarchy is unstressed. **Request 2: frost archer.** Naturally: `Enemy → Ranged → Archer → FrostArcher`. But notice: the "ice projectile" logic already exists inside `Mage → Ice` (i.e. the `IceMage` leaf), and it is locked behind the mage chain — there is no clean way to share it with `Archer` without either duplicating it into `FrostArcher` or restructuring the tree (e.g., extracting an `IceCapability` mixin). If we don't restructure, we duplicate. The hierarchy is mildly stressed; future ice variants will compound the duplication. **Request 3: flying goblin.** A goblin that flies. The flying capability doesn't exist in the hierarchy yet. Where would it go? Putting `Flying` under `Melee` says "all flying things are melee," which is false. Putting it under `Enemy` and then deriving `Goblin → FlyingGoblin` and `Orc → FlyingOrc` requires duplicating the flying logic in two places, or hoisting it to `Enemy`, which then exposes the third-failure problem (entities have to query their own subclass to know whether they fly). **The hierarchy gives up at request 3**: the flying capability is orthogonal to the melee/ranged axis, and no place in the hierarchy can express it without compromise. This is the moment to refactor to composition. The first two requests were warnings; the third is the trap closing.


### Think Deeper


**Q1.** The chapter argues that inheritance is the wrong tool for organizing game entities. But inheritance is built into every mainstream OO language (C++, C#, Java, Python, Swift) and games are routinely written in these languages. If inheritance is so structurally wrong for game entities, why do shipped games use it at all? What does this suggest about engineering decisions in practice?


**Discussion:** Several reasons. First, **inheritance is acceptable up to a point**. A flat hierarchy with one or two levels and few children works fine for small games. The structural failure mode only manifests at scale and with growing design requests. Many shipped small games never hit the inheritance-hell threshold. Second, **the alternatives have their own costs**. Composition is more verbose. Entity-component requires infrastructure. ECS requires significant up-front investment. A team that doesn't anticipate scale (or doesn't have the engineering bandwidth to invest in better infrastructure) may rationally choose inheritance, accept the limits, and design within them. Third, **language ergonomics**. C#'s standard library leans on inheritance hierarchies (`Stream`, `Control`, `Exception`), and a developer trained on that surface naturally reaches for inheritance first — though Unity's MonoBehaviour/component model has trained most C# game developers compositionally, so this pull is more cultural than mandated. Switching to data-oriented design in C# means using value types, structs, and reference avoidance, which is possible but unidiomatic. In contrast, Rust's enum-style polymorphism and Go's interface-only model lean toward composition naturally. Fourth, **the cost of changing direction**. A codebase started in inheritance is hard to refactor. Many shipped games carry inheritance hierarchies forward because the refactor cost exceeds the benefit, given the project's timeline. The deeper lesson: engineering decisions are made under constraints: time, team skill, language idioms, project lifetime. "Wrong" patterns persist for real reasons, not just ignorance. The book's job is to teach the patterns clearly so you can recognize when the constraint cost is worth paying, not to prescribe one true answer.


**Q2.** Suppose you're building a game from scratch and choose entity-component (Chapter 8's pattern) from day one. What new failure modes does this design open up that an inheritance design would not have? Where does entity-component get hard?


**Discussion:** Several new failure modes. **First**, the **discoverability** problem: in an inheritance design, you can read the class definition and see all the entity's behavior. In an entity-component design, the entity is a bag of components, and finding which components are present requires runtime inspection or careful documentation. New contributors take longer to orient. **Second**, **performance hazards**: components are often stored in maps (slow lookup) or arrays (cache-friendly but rigid). Naive component storage can be slower than inheritance, especially for systems that need to iterate by capability. **Third**, **cross-component dependencies**: when a component needs data from another component, the lookup is explicit (`entity.get(HealthComponent).hp`) and can fail if the component isn't present. Inheritance never had this problem because the class definition guaranteed all parts existed. **Fourth**, **debugging**: stepping through a method call in inheritance follows normal language semantics; stepping through "the system processes all entities with this component" requires understanding the system's iteration logic. **Fifth**, **tooling**: many IDEs and debuggers are built around class hierarchies. Component-based code may have weaker tool support. The general lesson: every architecture has its trade-offs; entity-component trades inheritance's clarity-for-known-shapes against composition's flexibility-for-unknown-shapes. The right choice depends on which kind of clarity you need.


**Q3.** Reflect on the relationship between this chapter's diagnosis and Chapter 5's state machine. Both chapters are about "how to organize the logic that determines what an entity does." Are they alternatives, or do they coexist? When would you use which?


**Discussion:** They coexist; they solve different problems. **State machines** organize **what an entity is doing right now**: a single discrete behavior at any moment, with explicit transitions. They're orthogonal to *which* entity it is. **Entity-component composition** organizes **what an entity can do**: the static or near-static set of capabilities the entity possesses. They're orthogonal to *what mode* the entity is in. A single enemy might have: a `FlyingMovement` component (composition, capability), an `AIStateMachine` component (composition holding a state machine), and within that state machine, states like `Patrol`, `Alert`, `Attack`. The composition says "this enemy can fly, has health, and uses AI"; the state machine says "right now the AI is in attack mode." They're complementary at different levels of abstraction. A common mistake is to use one when the other fits better: representing "what behavior is active right now" with a list of components (gets unwieldy; you'd be adding and removing components every state transition), or representing "what capabilities does this entity have" with a state machine (gets unwieldy; you'd need a state for every capability combination). Use composition for stable structure; use state machines for dynamic mode. Both at once; not either-or.


## Chapter Summary


Inheritance hell is the natural endpoint of organizing game entities through inheritance trees. The mismatch is structural: inheritance encodes "is-a" hierarchical relationships, while game-design capabilities are mostly orthogonal: any entity can have any combination of capabilities, and combinations should be cheap to express. Trying to combine orthogonal capabilities through inheritance produces three structural failures: the diamond problem, the combinatorial subclass explosion, and forced premature classification.


The trap is set by the OO toolkit itself: each step of "extend the hierarchy by one more subclass" is locally correct. The cumulative effect is a tree that can't express the next reasonable design request without compromise. The trap closes when the designer asks for an entity that combines capabilities across previously-unrelated branches.


The fix is to abandon inheritance as the primary structure for entity capability and adopt **composition**: capabilities are objects the entity holds, not branches of a tree the entity is. This will be developed in Chapter 7, refined to a uniform Entity-Component model in Chapter 8, and pushed to full ECS in Chapter 9. Inheritance still has its place (small hierarchies, genuine "is-a" relationships) but it is the wrong primary tool for game-entity organization, and the next four chapters will show why and how.


The platformer is now in a "stop digging" state: no new enemy subclasses are being added, and the design space is being held while the team chooses an architecture. Chapter 7 begins the dig out.

© Socratopia — socratopia.app← PreviousThe Game State Machine as Spine: The Symptom of "Menu Music Plays During Combat Sometimes"Next →Composition Over Inheritance: The Refactor That Handles Most Inheritance-Hell Cases•*The team has hit pause on new subclasses while the architecture gets chosen. The next four chapters dig out step by step — where would you stop, and which prescription already feels like overkill for your own project?

Download FreeSocratopia · No reading required · No language barrier