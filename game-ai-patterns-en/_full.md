This is a book about how to build NPCs that ship.


There are many books about game AI. Some are excellent algorithm references. Some are walkthroughs of specific engines. Some are academic surveys of what's possible. This book is none of those. This book is a stance. The stance is: **believable NPC intelligence in shipped games is almost always patterns, not learning, and the right pattern depends on what the NPC needs to know, decide, and do.**


Across twenty-two chapters we will build one running NPC, the Guard Captain of *The Long Watch* (a fictional stealth game), from first principles. He starts as a definition (Chapter 1) and ends as a fully-equipped tactical agent (Chapter 19) with perception layers, behavior-tree supervisor, blackboard memory, GOAP planning for raid coordination, utility AI for off-duty selection, decision tables for threat classification, pathfinding with proper post-path operations, steering and boid rules, formation movement, and tactical-position queries. Layers V (Chapters 20-22) leave him behind and survey the modern layers: procedural content generation, the AI Director pattern, and an honest look at machine learning in shipped games as of 2026.


The book is for working game programmers. You have built at least one game where an enemy chases the player. You want to make NPCs more interesting than that. You are comfortable with pseudocode. You may or may not have a CS degree; the book doesn't assume one. What it assumes is that you've shipped something and you want to ship something better.


### What you'll get from this book


By the end, you should be able to:


- **Look at any NPC in any game and name the pattern.** "That's a behavior tree with a blackboard for memory." "That's GOAP." "That's utility AI with object affordances." You'll have a working vocabulary for the field's techniques.
- **Pick the right pattern for a new NPC you're designing.** Chapter 10's six-question diagnostic gives you a defensible answer to "FSM, BT, or hybrid?" for any new behavior.
- **Build NPCs that hit a design intent at sustainable engineering cost.** The book emphasizes the engineering reality: shipped game AI is constrained by budget, schedule, and team skills, not just by algorithms.
- **Know when ML is the right tool and when patterns are.** Chapter 22's honest survey of ML in shipped games as of 2026 helps you make this call.


### What the book is not


- It is not a NavMesh implementation tutorial. (Read *Game Programming Patterns* or *Game AI Pro* for that.)
- It is not a reinforcement-learning textbook. (Read Sutton and Barto.)
- It is not a neural-network architecture survey. (Read Goodfellow et al.)
- It is not a specific engine's behavior-tree manual. (Read your engine's docs.)
- It is not a retelling of Ian Millington's *AI for Games* or Mat Buckland's *Programming Game AI by Example*. Those are excellent references; this book makes a different argument and uses original examples throughout.


### The signature stance


The repeated thesis: **patterns over learning**. This is not a dismissal of machine learning. It's an empirical observation about what ships. The patterns covered in Layers I-IV produce essentially all the believable NPC behavior in commercial games. ML has a role (Chapter 22 covers it honestly) but is not the foundation. Engineers who master the patterns can build any NPC the design demands; engineers who jump straight to ML often discover, at great cost, that the patterns would have shipped better.


### How to read this book


Each chapter is about 10 pages — sized to fit the Socratopia companion's teaching window. The chapters are self-contained: you can drop into any chapter and find what's there without holding state across many chapter boundaries. But the through-line — the Guard Captain — pays off if you read in order: Chapter 1 introduces him; Chapters 2-19 add capabilities one chapter at a time; by Chapter 19 he is the embodied combination of every technique covered.


Exercises at the end of each chapter come in three tiers: **Concept Check** (verify you understood the chapter); **Application Problems** (apply the chapter's techniques to new scenarios); **Think Deeper** (open-ended questions about tradeoffs, design judgment, and the field's evolution). Work through them; the chapters are designed to support Socratic dialogue around them.


### Acknowledgements and citations


Every claim about specific shipped games is grounded in publicly disclosed dev work: GDC talks, MIT theses, *Game AI Pro* anthology contributions, official engine documentation, public papers. The key citations recur throughout: Damian Isla's GDC 2005 talk on Halo 2 for behavior trees and tactical-position queries; Jeff Orkin's MIT thesis and GDC 2006 talk for F.E.A.R.'s GOAP plus squad coordinator plus barks (correctly attributed throughout); Craig Reynolds's 1987 *Computer Graphics* paper for steering and boids; Michael Booth's GDC talks for Left 4 Dead's AI Director; Derek Yu's *Spelunky* book for rule-based procedural generation; multiple contributors across the *Game AI Pro* volumes (Steve Rabin, ed.) for production engineering wisdom.


Where the popular folklore conflicts with the public record (most notably the F.E.A.R. "GOAP makes the soldiers flank" story, which gets the architecture wrong), the book gives the correct version and says so. This is the §0 fact-checkable red line: no fabricated game-AI details for famous games; if unsure, describe behavior abstractly without claiming a specific algorithm.


### A final note on the Captain


The Guard Captain is fictional. *The Long Watch* doesn't exist. Neither do the Long Watch's east wing, Guard B, Guard C, or Guard D. They are pedagogical constructions, original to this book, designed to give every chapter a concrete example without echoing any specific shipped game's NPC. The choice is deliberate: the canonical examples (F.E.A.R.'s Replicas, Halo's Marines, The Sims's Sims) are banned as scaffolds in this book. They're cited where appropriate; they're not the running example. The Captain belongs to us.


If you finish this book and can look at any NPC in any game and name the pattern, and pick the right pattern for the NPC you need to build next, this book has done its job.


Welcome in.


— SocraLab, 2026

© Socratopia — socratopia.appNext →The NPC as Autonomous Agent•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 1: The NPC as Autonomous Agent


You are playing a stealth game called *The Long Watch*. You have just dropped from a vent into a stone corridor. Twelve meters down the hall, a guard in a long blue coat is standing with his back to you, talking to no one. He stops talking. He turns his head, not quickly, just a casual sweep, and looks at the wall opposite you. Then he turns the other way and walks slowly toward the far door. He pauses there. He scratches his neck. He comes back.


You wait. He repeats the loop.


You have just decided three things about this guard without anyone telling you them. You have decided that he has a job (patrolling the corridor). You have decided that he is bored (the neck-scratch sold it). And you have decided that he doesn't know you are there (the casual sweep, not a scan). Those three decisions are the entire reason this chapter exists. The guard in the long blue coat is a few hundred lines of code, a state struct with maybe six fields, and an animation tree. He does not have a job. He is not bored. He has no inner life. But you read all of that off him in under three seconds, and now you know how to plan your next move.


That gap. Between what the NPC actually *is* (code and state) and what the player *reads off him* (intent, mood, situation), is the working definition of intelligence in game AI. Not what's true inside the NPC. What the player believes is true.


This chapter introduces the guard. He's going to live in this book for the next eighteen chapters. We'll call him the Guard Captain of *The Long Watch*; Captain because by Chapter 11 he'll be giving orders to other guards, and *The Long Watch* because he is, in his theatrical and entirely fictional way, watching for you.


## 1.1 What "intelligent" means when you're shipping a game


Let's start with a definition that almost certainly conflicts with what you learned in your undergraduate AI class. Set that definition aside for a chapter.


### Definition: Game-AI Agent


A **game-AI agent** is an autonomous decision-maker, a software entity that selects its own actions tick by tick: whose behavior the player interprets as intentional, even when its internal mechanism is much simpler than human cognition.


In plain language, this means: a game-AI agent is something the player believes is *trying* to do something. The trying does not have to be real. The belief has to be reliable.


This definition has three weight-bearing pieces and you need all three.


**Autonomous decision-maker.** The NPC has to make its own choices, frame by frame, with no human at the controls. A puppet in a cutscene is not a game-AI agent. A boss whose attack pattern is chosen by the engine in response to the player's position is. Autonomy is the bar. We are not asking how good the autonomy is, just that it exists.


**Tick by tick.** This is the time scale of game AI. The agent gets a chance to think; to look around, to update its state, to maybe pick a new action, at every simulation tick. In most engines that's every frame (~33 ms at 30 fps, ~16 ms at 60 fps). Sometimes it's every fourth frame to save cost. We'll get to the budget arithmetic in Chapter 2. The point for now is that the agent's "thinking" is sliced very thin, and any one slice can be very stupid as long as the long-running effect is convincing.


**Player interprets as intentional.** This is the criterion that separates game AI from every other kind of AI. We are not optimizing for correctness. We are not optimizing for human-likeness. We are optimizing for the player's reading of the NPC. If the guard makes the player say "huh, he heard me", even when, mechanically, he didn't hear you and was just running his patrol loop; the game-AI engineer has done their job.


The philosopher Daniel Dennett called this the **intentional stance**. The strategy of predicting an entity's behavior by treating it as if it has beliefs, desires, and goals, regardless of whether it really does. Dennett developed the idea to talk about animals and thermostats. Game AI is the strongest possible application of it in software. The whole field is built on the bet that players will adopt the intentional stance toward NPCs the moment they're given any plausible reason to.


The good news is that this bet pays out cheaply. Players adopt the intentional stance fast and they hold onto it through a lot of contradictory evidence. A guard who walks into a wall once will still be a guard "doing his patrol." Two walks into the wall, the spell breaks.


> ### Pattern vs Problem
>
>
> **The pattern**: "give the NPC a job description."


> **The problem**: the player needs to read intent off the NPC's action within a second or two. If we don't give them an intent to read, they'll either invent one (and be confused when the NPC's later actions contradict it) or check out of the fiction entirely. The job description, patrol, stand guard, sell apples; is the cheapest possible scaffold for reading intent. Most "complex NPC behavior" in shipped games is, at the bottom, a tightly written job description.


## 1.2 The four levels at which intelligence gets attributed


Players attribute intelligence at four levels. Each level adds capability, and adds engineering cost. Knowing which level your NPC needs to live at is one of the most consequential decisions you'll make.


**Level 1 — Reactive.** The NPC reacts to immediate stimuli. See the player → chase. Touch a wall → turn. Hear a noise → look. No state beyond what's needed for the immediate reaction. This is the level at which most early-1990s game AI lived, and it is *still* the level at which most NPCs in shipped games live. A patrolling enemy is reactive: it follows a path, and when something changes (player seen, ammo low) it reacts.


**Level 2 — Stateful.** The NPC has memory of what's happened. It saw the player at position X five seconds ago; now it goes look there. It is currently in an "alarmed" mode because a body was found; that affects all its other decisions until the alarm wears off. This is where most modern shipped game AI lives. State is the substrate. (Chapter 5 is going to argue that state is in fact the whole game.)


**Level 3; Goal-directed.** The NPC has goals and chooses actions that advance them. It wants to reach the alarm. It has a planner, explicit or implicit, that picks among action sequences. F.E.A.R.'s GOAP planner is the canonical shipped example; we'll build a planner like it in Chapter 11. The Sims' utility-driven Sims, picking among dozens of object affordances, also live here.


**Level 4 — Learning.** The NPC adapts its behavior based on experience. It learns the player's habits and counters them. This level is where machine learning lives. As of 2026, and we'll go through this in detail in Chapter 22, almost nothing at this level has shipped in commercial games. The handful of exceptions (offline-trained driving models in Forza's lineage; some live LLM-driven NPC dialogue in 2024-2026 experiments) are exceptions that confirm the rule.


This is the central argument of this book in a sentence. **Reactive and stateful patterns (Levels 1 and 2), maybe garnished with explicit planning (Level 3) where the game design demands it, ship the overwhelming majority of NPC behavior in commercial games. Learning (Level 4) is a separate research conversation that has barely touched runtime game AI.**


A working game-AI engineer who knows the reactive and stateful patterns cold, and can layer planning on when needed, has the toolkit to build essentially any shipped NPC behavior. That toolkit is what this book teaches.


### Common Misconception


A common new-engineer trap is to assume that smarter NPC behavior requires moving up the levels; that an NPC that "feels intelligent" must therefore be using a planner or a learning system. The opposite is closer to the truth: the smartest-*feeling* NPCs in shipped games are usually stateful (Level 2) with a small amount of carefully chosen reactive behavior (Level 1), made to *feel* goal-directed through the player's reading rather than through actual planning.


Halo's Marines (the friendly grunts who follow you around) are a famous example. They feel goal-directed, they cover you, they call out targets, they hold a line. Internally, as has been described in interviews and *Game AI Pro* contributor essays from the Halo developers, their behavior is overwhelmingly behavior-tree-driven (Level 2 stateful) with tactical-position queries layered in (Chapter 19). The "goal-directedness" is mostly in the player's head. The engineers' job was to give the player enough hooks to project goals onto the Marine, not to actually compute the Marine's goals.


We'll come back to this in Chapter 3 ("believability vs realism") and Chapter 4 ("the believable-cheating spectrum"). For now: don't assume you need a planner. Most of the time you don't.


## 1.3 The three mandatory capabilities


Every game-AI agent: at any level, has three capabilities. Without all three, it's not an agent.


**Perception.** The agent must take in information from the world. The information may be a single bit ("is the player in my line of sight?") or it may be a vector of dozens of signals (vision cones for several light levels, sound radius, smell radius, proprioception of own health and ammo state). The information may also be cheated; the agent may be allowed to know things the player has no in-fiction way of telling it ("the player is sneaking toward me"). Cheated or not, perception is the input layer.


**Decision.** Given the current perceptual state plus any stored state, the agent must pick what to do next. This is the layer the AI literature spends the most time on. FSMs, behavior trees, utility scoring, GOAP planners, all of them are decision-layer patterns. They are different ways of solving the same problem: convert (sense, state) into (action).


**Action.** Whatever the decision layer picks must be expressible as some change in the world or in the agent. Move two meters east. Play the "search-the-room" animation. Increment my own alert counter. Send a "raise alarm" message to my squad. The action layer is the bridge between the decision and the rest of the game, animation, physics, pathfinding, audio.


A failure at any one of the three breaks the whole agent. We'll see this repeatedly. A guard who doesn't *perceive* the player's footstep doesn't get to react to it (perception bug). A guard who perceives the footstep but his decision layer says "ignore it, you're patrolling" never reacts (decision bug). A guard who decides to investigate but whose pathfinder hangs on the corner geometry never arrives (action bug).


Most "the AI is bad" complaints from playtesters trace to perception bugs or action bugs, not decision bugs. The decision layer is what AI engineers like to talk about because the algorithms are interesting. The bugs are usually in the boring layers on either side. Keep that in mind every chapter from here on.


### Definition: The Perception–Decision–Action Loop


The **perception–decision–action loop** (sometimes called PDA, more often just "the AI loop") is the cycle every game-AI agent runs at every tick:


1. **Perceive**: read sensor data; update internal memory of what's been observed.
2. **Decide**: given current state, pick the next action.
3. **Act**: execute the chosen action; possibly modify external world state.


In plain language, this means: every tick, the agent looks, thinks, and does; in that order. Chapter 2 walks through the loop in full detail and writes the Guard Captain's first version of it in pseudocode.


## 1.4 Meet the Guard Captain


It is time to commit to the running example that will hold this book together for the next eighteen chapters. Meet him now in his first form; we'll add capabilities chapter by chapter.


### Job description


The Guard Captain commands a small post in a stealth game called *The Long Watch*. The fiction does not matter for our purposes; what matters is the design intent. He is responsible for one cluster of corridors and rooms. Call it the **east wing**, containing the player's first major infiltration objective. He patrols. He notices things. When he is alarmed he doesn't just shoot; he coordinates with the two or three other guards in the east wing. He gives the player a *honest* challenge, meaning: if the player plays well, the Guard Captain can be avoided or outmaneuvered. If the player plays badly, he wins.


### Perceptual horizon


What can he perceive, mechanically?


- **Vision cone.** A forward cone of about 70 degrees half-angle, range 12 meters in well-lit areas, 5 meters in dim light. Anything inside the cone with line-of-sight is "seen."
- **Hearing radius.** A circle of 8 meters around him, modulated by surface (the player makes more noise on metal grates than on carpet).
- **Memory of last-known-position.** When he's lost sight of you, he remembers where you were for a while.
- **Squad-broadcast hearing.** When another guard raises an alarm within audible range, he knows about it.


### Behaviors that will define his shipped version


By the end of Chapter 19, when his spine in this book closes: he will have these behaviors:


1. **Patrol.** Walk a route, look at things, mutter to himself.
2. **Suspect.** When perception trips below the "alarm" threshold but above "nothing," investigate.
3. **Alert.** When perception confirms a hostile, raise the alarm and engage.
4. **Coordinate.** When alarmed, give orders to the squad, flank, hold, advance.
5. **Disengage and regroup.** When outnumbered or losing, retreat to a tactical position and regroup.


Five behaviors. Eighteen chapters. We are going to build a lot of plumbing to make those five behaviors *feel* the way they should feel.


### What this chapter sets up


We will not, in this chapter, write any code for the Guard Captain. What we are committing to is the *shape* of him. Specifically:


- He is an agent at Level 2 (stateful) with a thin layer of Level 3 (goal-directed planning) in his alert behavior.
- His perception is dishonest in two places: he hears the player's footsteps through walls in a small radius (because the fiction would otherwise make the alarm-stage of the game too predictable), and he knows whether the squad's general alarm has been raised even when no one has shouted (because we want squad coherence without writing a real comms system). Chapter 4 will lay out the full cheating spectrum.
- His decisions, by the end of Chapter 10, will be expressed as a behavior tree on top of a blackboard, with one inner hierarchical FSM (for the COMBAT subtree). His planning, by Chapter 11, will be a GOAP module that fires when the alert behavior wants to call the squad.


That's the road map. Let's drive it.


## 1.5 What Shipped Games Actually Do


A working game-AI engineer needs to know what's actually been shipped; not as folklore, but as cited facts. Every chapter in this book will close with a section like this, citing only what's been publicly disclosed in talks, papers, or postmortems. When something is folklore, we'll say so.


In this chapter the question is: what kind of NPC has been shipped that exemplifies "the player attributing intent to a few hundred lines of code"?


**Halo's Marines and Covenant** (Bungie, 2001-2010, and the Bungie/343 lineage afterwards). The Marines who follow you around in the Halo campaigns are widely considered a high-water mark for "player attribution of intent." Players talk about specific Marines, "that guy who saved my life", as if they were characters. The Marines are, mechanically, behavior-tree-driven (we'll cover this in Chapter 8) with a blackboard (Chapter 9) and tactical-position queries (Chapter 19). The behavior-tree popularization talk by Damian Isla (GDC 2005, on Halo 2's NPC AI) is the canonical citation. The Marines' *felt* intelligence is in the player's head; the engineering produced a few hundred lines of well-thought-through decision logic that gave players enough hooks for that intent-projection to land.


Valve's **Half-Life 1** (1998). An earlier example of "the player believes the NPCs are coordinated." The Half-Life 1 Marines famously seemed to flank the player. As Valve has discussed in retrospectives, the Marines' apparent coordination came from per-NPC reactive behavior plus a few scripted moments; what we'll call "the believable-cheating spectrum" in Chapter 4. There was no actual squad planner. Players believed in one anyway.


**F.E.A.R.**, the 2005 Monolith/WB shooter, was the first shipped Western game with a real planner in its NPCs. F.E.A.R.'s Replicas used Goal-Oriented Action Planning (GOAP). Jeff Orkin's MIT thesis (2006) and his GDC 2006 talk are the public-disclosure citations. We'll build a GOAP planner like the Guard Captain's in Chapter 11. F.E.A.R. also has a widely misreported part — the popular framing that GOAP itself produced the famous flanking behavior is wrong; the real squad coordination is three subsystems, not one. Chapter 4 §4.2 tells that story properly; we won't preview it here.


What unites these examples is what this chapter has been arguing the whole way through: the *felt* intelligence is overwhelmingly in the player's head. The engineering produces hooks. Players, given hooks, project intent. The job is to give them the right hooks.


## 1.6 Exercises


### Concept Check


**Q1.** State the working definition of a game-AI agent given in this chapter. Identify the three weight-bearing pieces and briefly explain why each matters.


Hint
The definition has three parts: it describes what the agent *is*, the time scale at which it acts, and the criterion for success. Try to give one sentence per part.


**Answer:** A game-AI agent is an autonomous decision-maker whose behavior the player interprets as intentional, even when its internal mechanism is much simpler than human cognition. The three weight-bearing pieces are: (1) **autonomous decision-maker**; the agent makes its own choices, distinguishing it from a puppet in a cutscene; (2) **tick by tick** (implicit in "decision-maker," made explicit in §1.1), the time scale of game AI is the simulation tick, which means the agent's "thinking" is sliced very thin and individual ticks can be very stupid as long as the long-running effect convinces; (3) **player interprets as intentional**: this is the success criterion that separates game AI from every other kind of AI, and it is what justifies almost every engineering choice in the field, including the choice to cheat on perception, planning, and coordination.


**Q2.** Name the four levels at which players attribute intelligence to NPCs. Give a one-sentence example of each from a game you know or from this chapter.


Hint
The levels are reactive, stateful, goal-directed, and learning. Examples can include patrolling enemies, alarmed guards, planning soldiers, and adaptive drivers.


**Answer:** (1) **Reactive** — responds to immediate stimuli with no persistent memory. Example: an early Doom monster. (2) **Stateful** — has memory of past events that affects current behavior. Example: a stealth guard tracking last-known-position. (3) **Goal-directed** — explicitly plans action sequences toward goals. Example: a F.E.A.R. Replica using GOAP. (4) **Learning** — adapts behavior based on experience. Example: Forza's Drivatars trained on player driving data.


**Q3.** Name the three mandatory capabilities of any game-AI agent. For each, give one example of a bug that would result from that capability being broken.


Hint
The three capabilities are the three stages of the AI loop introduced in §1.3. Bugs in each stage have distinct flavors: input bugs, reasoning bugs, and output bugs.


**Answer:** (1) **Perception**; a perception bug results when sensor input is missing or wrong. Example: a guard whose vision cone is set to half-angle 7 degrees instead of 70 degrees, so he only sees enemies directly in front of him and feels obviously broken. (2) **Decision**. A decision bug results when correct perception leads to a wrong action choice. Example: a guard who sees the player perfectly but whose state machine has no transition from PATROL to ALERT, so he ignores the player. (3) **Action**, an action bug results when the chosen action fails to execute as intended. Example: a guard who decides to investigate but whose pathfinder produces a path with a waypoint inside a wall, so he runs into the wall and stops.


### Application Problems


**Q1.** *Pattern selection.* You are designing a market vendor NPC in an RPG. The vendor's job description is: stand at a stall during business hours, greet passing players, conduct buy/sell transactions when interacted with, close the stall and walk home at sundown. The vendor never fights, never investigates the player, and never moves unpredictably. What level of intelligence (1-4) does this NPC require? Justify your answer in two or three sentences.


Hint
What kind of memory does the vendor need? Does the vendor need to plan? Does the vendor need to adapt? Map the answer to the four levels.


**Answer:** The vendor requires **Level 2 (stateful)** intelligence. He needs memory of the current time of day to switch between "open for business" and "closed and walking home"; that's stateful, not purely reactive. He doesn't need a planner: his daily routine is fixed and authored by the designer, so a state machine is enough (Level 3 would be overkill). He doesn't need to learn: his behavior toward player A versus player B is identical, so Level 4 doesn't apply. The right pattern for this NPC is a small FSM (which we'll see in Chapter 6) with states like OPEN, GREETING, TRADING, CLOSING, WALKING_HOME, SLEEPING; transitions are driven by clock time and player interaction. A common new-engineer mistake here would be reaching for a behavior tree (Chapter 8), readable, modern, and overkill for an NPC with five linear states.


**Q2.** *Apply to the Guard Captain.* The Guard Captain's design intent in §1.4 says: "If the player plays well, the Guard Captain can be avoided or outmaneuvered." Identify two specific design choices: one at the perception layer, one at the decision layer, that are necessary to make this design intent achievable. Briefly explain why each is necessary.


Hint
"Avoidable" means the player has counterplay. Counterplay needs predictability; the player must be able to learn the NPC's pattern and exploit it. What does each layer have to do to be exploitable?


**Answer:** **Perception-layer choice: the vision cone must have a defined dead zone (behind the Guard Captain) where the player is not seen.** Without a blind spot, the player has no counterplay; they cannot move around the guard without being detected, and the design intent collapses into "the guard always sees you." A 70-degree half-angle forward cone (as in §1.4) gives the player a 220-degree rear arc to exploit, which is the basis of all stealth-game counterplay. **Decision-layer choice: when the Guard Captain transitions from PATROL to SUSPICIOUS, he must commit to a search behavior for a bounded period before returning to PATROL.** If the SUSPICIOUS state has no time-out and instead instantly re-evaluates, then any flicker of the player will pin him on alert forever, and the player can never recover from being noticed once. A bounded search gives the player a window in which careful play can move them out of the search radius and re-stealth, restoring counterplay. Both choices are, mechanically, a small amount of code; both are dispositive of whether the design intent ships.


### Think Deeper


**Q1.** The chapter argues that "the smartest-feeling NPCs in shipped games are usually stateful (Level 2) with carefully chosen reactive behavior (Level 1), made to feel goal-directed through the player's reading rather than through actual planning." If this is true, why does the academic AI literature spend so much more attention on Levels 3 and 4 than on Levels 1 and 2? What does this tell you about the relationship between academic AI and shipped game AI?


**Discussion:** There are several non-exclusive answers here, and they are all worth holding in mind.


First, the academic AI literature is implicitly aiming at *generality*. A planner is interesting because it can be applied to many problems; a hand-tuned state machine for one guard NPC in one stealth game is not. Academia rewards generality; shipping rewards working code for a specific design. These are genuinely different optimization targets.


Second, "stateful, well-tuned, carefully readable" is hard to write *about* without writing about something specific. You can write a paper about A*; you can't easily write a paper about "we found that the Guard Captain's suspicion meter should drain at 0.3 per second instead of 0.5 because the playtest data showed players were getting frustrated at 0.5." The shipped-game knowledge is craft knowledge, the kind that lives in postmortems, GDC talks, and code review; not in peer-reviewed academic AI venues.


Third, and this is the harder one to swallow: a lot of academic AI doesn't take "the player believes the NPC is intelligent" as a legitimate success criterion. The success criterion in academic AI is usually one of: optimal performance against an objective function, generalizability across tasks, or sample efficiency in learning. The *player's reading* is not a metric academia knows how to grade. Game AI is, in a real sense, doing applied phenomenology, not applied computer science.


A follow-up that's worth your time: ask yourself which of the patterns you'll learn in this book have rigorous academic literature behind them (A*, planning, utility theory) and which don't (the BT-with-blackboard hybrid that ships everywhere, the tactical-position query, the "audible coordination via barks" pattern). Notice the asymmetry. The patterns with the academic literature are the ones game devs reach for *least* often. That is not a coincidence.


**Q2.** Suppose you're building a horror game where one of the enemies is a stalker NPC who follows the player from a distance, hides when the player turns around, and reveals itself only when the player is alone in a dark room. Map the four mandatory components. Perception, decision, action, onto this NPC. What would be "cheated" in this NPC's perception, and why is the cheating necessary for the design intent to land?


**Discussion:** This is a deceptively rich design problem and we'll return to versions of it across the book.


Mapping the mandatory components: **perception** needs to know where the player is, where the player is *looking*, and whether the player is in a dark or lit area. **Decision** needs to switch between "follow at distance," "hide when looked-at," and "approach when conditions are right." **Action** needs to support sneaking (slow walk), hiding (snap to behind a piece of cover), and the climactic reveal (animation, sound stinger, maybe a tweak to the lighting).


Now: what gets cheated?


Almost everything in the perception layer. The stalker NPC needs to know *whether the player is looking at it*, and the only honest way to do that is to do exactly what the player is doing (look at the player's facing vector, compute whether the stalker is in the player's view frustum, etc). This is fine, mechanically, but it's the same "honest" perception every game uses, just applied in reverse. More interestingly, the stalker probably needs to know things like "is the player about to enter the dark room" before the player has actually entered, so it can be positioned in the room *first*. This requires either predicting the player's path (hard, brittle) or just *knowing* the level layout and the player's destination, which is straightforward designer omniscience and absolutely fine.


The decision layer cheats too. The stalker doesn't need to *decide* to hide; it needs to decide to hide *at the moment the player begins to turn around*. That means the decision system is reading the player's input: the controller stick or mouse delta, and reacting before the camera has actually moved. This is cheating in a different sense: the AI is operating on data the player has produced but not yet seen the effects of. It's also necessary, because if you wait until the camera has actually rotated, the stalker is visible in the rotation arc and the spell breaks. The horror-game cheating spectrum is its own art form; the believability target ("the stalker is somehow always behind me when I turn around") cannot be achieved with honest perception.


The design intent; "the player feels stalked", is achieved through engineering choices that, viewed from outside the player's experience, look unfair, brittle, and weirdly specific. Inside the player's experience they are exactly the choices that produce dread. Hold onto this: the believability target dictates the engineering, not the other way around. We'll return to this question in Chapter 3 and especially in Chapter 4.


## Chapter Summary


A **game-AI agent** is an autonomous decision-maker that the player interprets as having intent. The criterion for success is not what's true inside the NPC, it's what the player believes. The bet on Daniel Dennett's intentional stance pays out cheaply: players adopt the intentional stance toward almost any NPC that gives them plausible reasons to.


Players attribute intelligence at four levels: **reactive** (Level 1), **stateful** (Level 2), **goal-directed** (Level 3), **learning** (Level 4). Most shipped game NPCs live at Levels 1 and 2, with occasional Level 3 planning where the design demands it. Level 4 (machine learning) has barely touched runtime game AI as of 2026, and Chapter 22 will spell out why.


Every game-AI agent has three mandatory capabilities: **perception** (input), **decision** (reasoning), and **action** (output). Bugs in perception and action drive most player complaints; the decision layer gets the academic attention but rarely the bugs.


The Guard Captain of *The Long Watch*; our running example for the next eighteen chapters. Has been introduced: his job description (patrol the east wing), his perceptual horizon (70-degree forward vision cone, 8-meter hearing radius, last-known-position memory, squad-broadcast hearing), and the five behaviors that will define his shipped version (patrol, suspect, alert, coordinate, disengage). He'll start as a state machine in Chapter 6 and end as a BT-with-blackboard agent with GOAP planning and tactical-position queries by Chapter 19.


Chapter 2 takes the perception–decision–action loop and writes the Guard Captain's first version of it in pseudocode. We'll see the tick budget, the sensor layer, and the first transition from "patrol" to "investigate." Chapter 3 will then step back and ask the believability-vs-realism question that justifies most of the cheating we're about to do.


## Further reading


- Daniel C. Dennett, *The Intentional Stance* (MIT Press, 1987) — the philosophical source for the intentional-stance argument used throughout this book.
- Damian Isla, "Handling Complexity in the Halo 2 AI," GDC 2005 — canonical talk; slides widely circulated. The Halo Marines example draws on this and on Bungie/343 contributor essays in the *Game AI Pro* anthology.
- Jeff Orkin, "Three States and a Plan: The AI of F.E.A.R.," GDC 2006 and his MIT master's thesis (2006) — the F.E.A.R. citation used here. Full treatment in Ch 4 §4.2.


---

© Socratopia — socratopia.app← PreviousPrefaceNext →Perception → Decision → Action•*The Guard Captain is on stage now: 70-degree vision cone, 8-meter hearing, five behaviors. He'll grow from a state machine in Chapter 6 into a BT-with-blackboard GOAP agent by Chapter 19. Want to walk that arc together?

Download FreeSocratopia · No reading required · No language barrier

---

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

---

# Chapter 3: Believability vs Realism


The Guard Captain has a perceptual problem.


In Chapter 2, we wrote his vision sensor: a forward cone with line-of-sight and confidence falling off past 80% of range. We wrote his hearing sensor: a radius with surface modifiers. Both are honest. Both correspond to in-fiction senses the player can reason about.


We also wrote his squad-broadcast sensor, the one that lets him know the squad's alert level without an in-fiction radio. That sensor is dishonest, and Chapter 2 admitted it.


Now consider a different problem. The player has crept up behind the Guard Captain in a dim corridor. The vision sensor correctly returns no visible targets. The hearing sensor correctly hears nothing because the player is on carpet. The squad is calm. By every honest perceptual signal, the Guard Captain has no reason to react. And so he doesn't. The player walks past him, finishes the mission objective, and walks back. He never turns around. Total time the player spent in the corridor: 47 seconds.


A test player tries this section. After the mission they say: "the guards in that level felt brain-dead." They cannot articulate why; they just *felt* it. The producer asks the AI lead what went wrong. The AI lead, correctly, points out that the perception sensors all returned the right values. The player's stealth was honest, the guard's perception was honest, the outcome was the one the system *should* produce.


The producer says: "we still need to fix it."


This chapter is about why the producer is right. The Guard Captain's sensors are *correct*, and that's the problem. The design intent is not "model perception accurately." The design intent is "produce a believable guard." Those are different targets and a startling number of engineering mistakes come from confusing them.


We are going to draw the line cleanly. By the end of this chapter you will know which engineering targets to optimize for which kinds of believability bugs, why four common over-engineering traps fail in exactly the same way, and how to write a *calibration matrix* for the Guard Captain: per-behavior decisions of what to be faithful to and what to cheat on.


The bet of this book is that **game AI is theater, not cognitive science**. This chapter is the argument for the bet.


## 3.1 The believability target


Let's name the target precisely.


### Definition: The Believability Target


The **believability target** of an NPC is the experience the player should have when interacting with it. It is stated in terms of the player's feelings and readings, not in terms of the NPC's internal computation.


In plain language, this means: when you're designing an NPC, the success criterion is something like "the player should feel he's being hunted" or "the player should feel the merchant is bored." It is not "the planner achieves a reward of 0.74 on the standardized benchmark" or "the agent's perception is correct to 99.5%."


Examples of well-stated believability targets:


- "The player should feel the guard is *casually* alert, not paranoid, not asleep, just doing his job."
- "The player should feel that hesitating in the corridor is dangerous, because the guard will eventually notice."
- "The player should feel the merchant is tired of saying the same greeting for the hundredth time today."
- "The player should feel that the boss is *waiting for them to commit* before counter-attacking."


What unites these statements: every one of them is a phenomenological claim about the player's experience. None of them specifies an algorithm. None specifies an accuracy. They specify *feelings*, and the engineering downstream of those statements is whatever combination of code, animation, sound, and lighting produces those feelings reliably.


The believability target is the spec. Everything you build is implementation.


### How the believability target differs from realism


**Realism** is the target of faithfully modeling some real-world process. If you're building a flight simulator, realism is your spec: the engine should respond like a real engine. If you're building a war game and you want the simulation to teach lessons about real warfare, realism is your spec.


But for most game NPCs, realism is the wrong target for two reasons.


**First**, real human cognition is much too complex to model in 200 microseconds per tick, and even if you could afford it, the result would be a guard who behaves like a real human, which, surprisingly, often *feels worse* to the player than a guard who behaves like a recognizable cartoon of a guard. Real humans hesitate strangely, get distracted by irrelevant things, fail to notice obvious threats, and overreact to harmless stimuli. A guard NPC who modeled all that perfectly would feel *wrong*, because the player has been taught by twenty years of games to expect a particular cartoon of "guardness." Believability draws from the cartoon, not from the real.


**Second**, realism is an enormous waste of effort relative to the spec. If the target is "the player feels hunted," what matters is the player's feeling, not the underlying model. A pursuit script that runs the enemy past windows and through scripted set-pieces of menace will produce the feeling far better than a faithful predator-prey simulation. The faithful sim costs ten times the engineering and feels worse.


The principle is: **believability targets the player's reading; realism targets the simulation's fidelity. They are not the same and shipped game AI almost always wants believability.**


> ### Pattern vs Problem
>
>
> **The pattern**: "the guard pauses suspiciously, looks left and right, then mutters 'must be the wind' and resumes patrol."


> **The problem**: the player needs to read a complete arc: alarm rising, alarm peaking, alarm resolving, within about three seconds. The actual perception state of the guard during this arc is essentially decorative; what matters is that the player sees the arc. The pattern is the script of the arc; the problem is the player's reading of the arc. A "realistic" implementation that varied the arc randomly based on actual perception noise would feel worse, because players would lose the ability to read the arc reliably.


## 3.2 Over-engineering: the four traps


When AI engineers confuse believability with realism, they fall into one of four traps with depressing reliability. Knowing the traps by name is the first defense.


### Trap 1: Sim-deep perception


The trap: the engineer models the NPC's perception with high fidelity, sometimes including separate sensors for color, motion, peripheral vision, focal vision, scent, ambient noise, footstep frequency, posture-based threat estimation, and so on.


The cost: every additional sensor is CPU cost, debug cost, and tuning cost. The cost scales linearly with sensor count and the value scales sub-linearly.


The failure: most of the sensors don't produce behaviors the player can read. A guard who has a separate scent sensor for the player will behave *almost identically* to one who doesn't, because the scent rarely triggers an action the player can tell came from scent. The player just sees a guard who reacted; they can't distinguish "reacted to scent" from "reacted to footstep."


The cure: every sensor must connect to a player-readable behavior. If you can't write a sentence of the form "this sensor causes the NPC to do X, which the player will read as Y," delete the sensor.


The Guard Captain's vision and hearing sensors pass this test (vision produces investigation and engage; hearing produces look-at and investigate). His squad-broadcast sensor passes by the same test in reverse: it doesn't show up in the player's reading because the player has no way to tell it's been activated, and that's fine, because what the player *does* see (squad-level coherence) is what the sensor is there to produce.


### Trap 2: Planning when reactive would do


The trap: the engineer builds a planner (GOAP, utility AI, MDP solver) for an NPC whose behavior could be expressed as a hand-tuned FSM.


The cost: planners are expensive to debug, expensive to author, expensive to predict. A planner's behavior is emergent from action costs and goal weights; designers tuning the system can't always see why the planner picked the action it did.


The failure: most NPC behaviors don't actually need to plan. The Guard Captain's patrol routine, his investigate routine, his alert routine, none of them need to compose action sequences across many alternatives. They need to look like *they're* planning, and the player will read planning into them as long as the surface behavior is consistent. A five-state FSM produces a guard the player reads as goal-directed. A planner produces a guard the player reads as goal-directed, *but with 10× the implementation cost*.


The cure: build the FSM first. Only reach for a planner when the design clearly calls for action *combinations* the designer can't enumerate, that's the Chapter 11 decision. The Guard Captain will get a planner in Chapter 11 for one specific behavior (coordinated raid response), and his other 90% of behavior will stay FSM/BT-based.


### Trap 3: Learning when scripting would do


The trap: the engineer builds a reinforcement-learning agent for a behavior that could be a 30-line script.


The cost: training infrastructure, training time, debug nightmare. ML in shipped games has, as of 2026, almost exclusively meant offline-trained models for very specific subtasks; runtime ML for NPC behavior is rare and expensive. Chapter 22 surveys what has actually shipped.


The failure: the trained behavior is unpredictable. The QA team can't enumerate edge cases. The designers can't tune it without retraining. The player's experience is non-deterministic in ways the design didn't intend.


The cure: ask "what would a 30-line script look like for this behavior?" If you can write the script, write the script. If you can't write the script because the space of behaviors is enormous and the constraints are loose, *then* consider ML, but consider it the way Chapter 22 will: offline, for a very specific subtask, with extensive tooling to verify the trained model.


### Trap 4: Persistence the player won't notice


The trap: the engineer makes NPCs remember things over very long time scales. What the player did in chapter 2 affecting chapter 6, individual NPCs remembering individual encounters, social networks of NPCs propagating gossip.


The cost: extensive state to save, extensive state to load, extensive cross-chapter test cases. Persistence is one of the most expensive features to maintain across a development cycle.


The failure: players, who are not paying close attention to which guard they killed in chapter 2, do not notice when chapter 6's guard remembers the dead one. The cross-chapter persistence has no payoff in player reading. Worse, the rare player who *does* notice such persistence often finds it spooky or unsettling in a way the design didn't intend.


The cure: persist only what the player will reliably notice within the current play session. Long-term persistence is a feature for a specific genre (RPGs with persistent worlds; games with explicit memory mechanics like the Nemesis system in *Middle-earth: Shadow of Mordor*) and is wildly expensive when added speculatively.


### The unifying lesson


The four traps share one error: **modeling beyond what the player can read.** The engineering invested in deeper perception, planning, learning, or persistence produces no player-visible behavior change relative to a simpler implementation. The cost is paid; the benefit is invisible.


A useful test before adding any AI capability: write down, in one sentence, the player-visible behavior this capability will produce that the simpler implementation cannot. If you can't write the sentence, don't build the capability. If you can write the sentence, build the capability, but build it just enough to produce the sentence, not more.


### Common Misconception


A common misconception is that "believability" means "low effort" or "cutting corners." It doesn't. Believability often requires more design and tuning work than realism, because the target; the player's reading, is harder to measure than the simulation's fidelity. A realistic implementation can be verified against ground truth; a believable one has to be verified against playtest reactions, which are noisy, contextual, and often contradictory. The cost of believability is paid in design iteration, not in implementation complexity. Shipping a guard who *feels* casually alert across forty different lighting conditions, level geometries, and player approach speeds is a months-long tuning effort even when the underlying FSM is trivial.


## 3.3 The calibration matrix


For each significant behavior an NPC has, the design team must decide: faithful or cheated?


A **calibration matrix** is the table that lists those decisions. It is the spec for what the engineering will and will not honestly model. Every shipped game with serious NPC AI has one; most aren't written down, but they exist as accumulated decisions across many design reviews.


Let's write the Guard Captain's calibration matrix explicitly.


### Definition: Calibration Matrix


A **calibration matrix** is a table listing each significant NPC behavior, the believability target for that behavior, the design's decision about whether to model it faithfully or cheat, and the specific cheat (if any) being used.


In plain language, this means: a calibration matrix is the design document that says, for each behavior, "we model this honestly" or "we cheat in this specific way." It is the contract between the design intent and the implementation.


### The Guard Captain's calibration matrix


| Behavior | Believability target | Faithful or cheated? | Specific cheat (if any) |
|---|---|---|---|
| Visual detection of the player in plain sight | "Guard sees the player when the player is visible." | Faithful | None: vision cone with line-of-sight raycast. |
| Visual detection of the player in shadow | "Guard barely sees the player, with a tense uncertainty." | Faithful | None, vision range falls from 12m in light to 5m in shadow. |
| Hearing the player on stone | "Guard hears footsteps from across the corridor." | Faithful | None; 8m radius. |
| Hearing the player on carpet | "Player can sneak past on carpet." | Faithful | None, surface modifier cuts hearing range. |
| Awareness that *another* guard saw the player | "Squad responds together when one of them spots the player." | Cheated | Global squad-alert-level channel; Guard Captain reads it with zero latency, no in-fiction radio. |
| Reaction to a player who's been *behind* him for 10 seconds | "Guard sometimes notices when stalked, not always." | Cheated | A small probability per tick (1% at 10 Hz, scaling with player movement) that the Guard Captain spontaneously "feels watched" and turns around. |
| Memory of where the player was last seen | "Guard remembers, but forgets if you stay hidden long enough." | Faithful | None, LKP memory with linear decay over 30s. |
| Knowing whether an alarm has been raised globally | "The alarm propagates to all guards roughly instantly." | Cheated | Same global channel as squad-alert. |
| Pathing to investigate | "Guard takes a direct route, choosing efficient corners." | Mostly faithful (cheated edge case) | A*-driven pathing. Cheated only when path would visibly take the guard out of the player's potential interest area; in that case, path is bumped toward a tactically-relevant waypoint. |
| Reaction speed to suddenly visible player | "Guard sees you and reacts in under half a second." | Cheated | Reaction latency floor of 200 ms. Perception sees you faster than the decision layer acts. If we let the decision react instantly the player can't perceive the transition. Implementation: the FSM's PATROL → SUSPICIOUS transition (Ch 6 §6.5) checks `time_in_mode(captain) >= 0.5` not just the suspicion threshold; the substate's `enter` method does the visible reaction with a 200 ms animation lead. |
| Alert decay after investigating | "After investigating, guard returns to patrol with a touch of lingering vigilance." | Faithful with tunable | Tunable decay rate. Designers tune to find the right "edge of attention" feel. |
| Coordinated flanking by multiple guards | "Guards seem to coordinate movements during combat." | Cheated heavily | A squad-coordinator system assigns "slot roles" (advance/flank/suppress) at squad-alert >= 0.8; individual guards execute the assigned role. No real planning of cross-guard maneuvers. |


This matrix is, in a real production setting, a living document. It's reviewed at every milestone. It gets longer as new behaviors are added. Its existence is the difference between a shippable AI design and a debug-time-mystery AI design, because when something goes wrong in playtest, the first question to ask is "which row of the matrix is failing?" If the bug is in a faithful row, the fix is engineering. If it's in a cheated row, the fix is design (re-calibrate the cheat).


### The two failure modes the matrix prevents


Without a calibration matrix, two predictable failures happen.


**Cheating without admitting it.** Engineering adds a small cheat to fix a bug. No one writes it down. Six months later, a designer asks for a behavior that contradicts the cheat, and the resulting confusion eats a week of debugging. The matrix prevents this by making every cheat visible at design-review time.


**Faithful when cheated would do.** Engineering builds a faithful subsystem because no one said it was OK to cheat. The subsystem is expensive and hard to tune. The result feels worse than a cheated alternative would have. The matrix prevents this by surfacing every cheat-or-faithful decision and forcing the design to take a position.


The Halo developers have discussed, in various GDC talks across the franchise, that one of their most important AI development practices was explicit pre-decision about which behaviors would be faithful and which would be theatrical. The exact framings are theirs; the principle is universal.


## 3.4 The case the engineering ought to make


We're going to revisit the producer's complaint from the opening: "the player creeps up behind the Guard Captain and walks past, the guard never reacts, playtest says it feels brain-dead."


The producer is right but you should be clear *why* they're right. The Guard Captain's perception was, mechanically, faithful. The carpet hearing modifier was honest. The player's stealth was earned. So why is the playtest reaction "brain-dead"?


Because the design's believability target; implicit and unstated, was something like "the guards in this level are *alert*; getting past them feels like a small triumph." The engineering implemented "the guards are alert *to information they can honestly perceive*." Those are different targets. The engineering target produces a guard who fairly does nothing when the player is fairly invisible. The design target wants the player to feel like they got away with something: which requires a guard who *occasionally* turns around for no reason, *occasionally* spots a player who shouldn't have been spotted, *occasionally* fails to react when he should have.


The fix is the **stalked-by-player cheat** in the calibration matrix above: a small probability per tick that the Guard Captain "feels watched" and turns around. Mechanically, this is a few lines of code: every tick, with probability 0.001 (about 1% per second at a 10 Hz tick rate), the decision layer overrides with a `LOOK_AROUND` action that turns the Guard Captain to face the most likely direction of threat. Calibrated correctly, the player feels the danger; calibrated wrong, the player feels cheated.


This is the labor that makes shipped game AI hard. The code is trivial. The calibration is not.


A useful frame: **the engineering is in service of the design intent, not in service of the simulation's correctness.** Engineers raised in an academic AI tradition often struggle with this frame, they have been trained to treat the simulation's correctness as the criterion. Shipped game AI rejects that criterion. The criterion is the player's feeling. The engineering does whatever it takes to produce the feeling. Cheats included.


## 3.5 What Shipped Games Actually Do


Three games, three different uses of the believability-vs-realism lens. All citations are to public disclosures.


**Halo (the franchise, Bungie and 343).** In Damian Isla's GDC 2005 talk on Halo 2 AI, Isla discussed the principle that the AI's job is to produce "characters"; believable inhabitants of the game world, rather than to model intelligent agents abstractly. Halo's behavior trees and tactical-position queries (Chapter 19) are built around this principle: not "the Covenant Elite should choose optimal cover" but "the Covenant Elite should *look like* it's choosing cover thoughtfully, in a way that reads as a particular kind of military character." The realism of the Elite's cover algorithm is much lower than the believability target; the engineering invested is in making the Elite's choices read clearly to the player.


**F.E.A.R.**, Monolith's 2005 title. The relevant believability-vs-realism choice is that Orkin's GOAP planner produces emergent action sequences that *feel* deliberate — a soldier flips a table for cover and shoots from behind it, a sequence no designer scripted — and players read intentionality into them even though GOAP only chained low-level actions. The realism-of-cognition is low; the believability-of-tactical-intelligence is high. The full three-subsystem story (GOAP + squad coordinator + barks, each cheating differently) lives in §4.2 next chapter; the point here is that the believability target dictated the architecture, not the other way around.


**Hitman (the IO Interactive franchise, 2016 onward).** The Hitman series has, in various dev talks and postmortems, been refreshingly honest about cheating: NPCs in the WoA trilogy have hand-authored awareness rules, scripted set-pieces, and a "social stealth" system in which NPC awareness is largely driven by which costume the player is wearing rather than by simulated perception. Players read this as deeply intelligent NPC behavior, guards "see through" disguises in the right circumstances and not in others; when mechanically much of it is scripted designer decisions about which combinations of costume and area produce detection. The believability target is "the social space is dangerous and alive"; the implementation is much closer to authored scenes than to simulated cognition.


What unites these three: each design team decided their believability target first, then engineered toward it, with cheats and shortcuts as needed. The shipped AI is what it is because the design intent demanded it, not because the engineering was trying to be realistic and the cheats slipped in.


## 3.6 Exercises


### Concept Check


**Q1.** State the **believability target** as defined in this chapter and contrast it with **realism**. Give one phrase that captures the difference.


Hint
See §3.1. The targets differ in what is being optimized: the experience of one party versus the fidelity of a model.


**Answer:** The **believability target** is the experience the player should have when interacting with an NPC, stated in terms of the player's feelings and readings (e.g., "the player should feel hunted"). **Realism** is the target of faithfully modeling some real-world process (e.g., "the predator's behavior matches actual predator-prey dynamics"). The difference in one phrase: **believability targets the player's reading; realism targets the simulation's fidelity.** Shipped game AI almost always wants believability, the player's feeling is the spec, and engineering does whatever it takes to produce the feeling, including cheats where the player can't tell.


**Q2.** Name the four common over-engineering traps described in §3.2 and, for each, state in one sentence what the player-visible consequence of that engineering investment is.


Hint
The four traps share one error; modeling beyond what the player can read. For each, ask: what does the player actually perceive that they wouldn't perceive with the simpler version?


**Answer:** (1) **Sim-deep perception**, the player perceives no visible difference; the extra sensors don't connect to behaviors the player can distinguish from the simpler implementation's behaviors. (2) **Planning when reactive would do**, the player perceives no visible difference; the planner produces goal-directed-feeling behavior, but so does a well-tuned FSM, at a fraction of the cost. (3) **Learning when scripting would do**; the player perceives non-determinism the design didn't intend; trained behavior is unpredictable in ways that read as "the AI is broken" or "the AI is being mean" rather than "the AI is smart." (4) **Persistence the player won't notice**. The player almost never perceives the persistence at all; cross-chapter memory takes enormous engineering effort and produces only occasional player-noticed moments, most of which feel spooky or unintended.


**Q3.** What is a **calibration matrix**, and what are the two failure modes its existence prevents?


Hint
See §3.3. The matrix is the contract between design intent and implementation. The two failures both involve mismatched expectations between design and engineering.


**Answer:** A **calibration matrix** is a table listing each significant NPC behavior, its believability target, the design's decision about whether to model it faithfully or cheat, and the specific cheat being used (if any). It prevents two failure modes: (1) **Cheating without admitting it**, engineering adds a small cheat to fix a bug, no one writes it down, and later a contradictory design request creates debug-time confusion. The matrix surfaces every cheat at design-review time. (2) **Faithful when cheated would do**; engineering builds an expensive faithful subsystem because no one said it was OK to cheat, and the result feels worse than a cheated alternative would have. The matrix forces the design to take a position on every behavior, so that "we'll just simulate it properly" is not a default when "cheat in this specific way" is the right call.


### Application Problems


**Q1.** *Apply the calibration matrix.* You're designing a haunted-mansion NPC: a ghost that stalks the player through dark rooms. The believability target is "the ghost should feel like it's always behind the player." For each of the following behaviors, decide whether to model it faithfully or to cheat, and (if cheating) describe the specific cheat. (a) The ghost knowing which way the player is facing. (b) The ghost's hearing of player footsteps. (c) The ghost's pathing through walls or solid geometry. (d) The ghost's appearance in the player's peripheral vision when the player isn't looking.


Hint
For each behavior, ask: what would the player's reading be if we modeled this faithfully? If the answer is "the design intent breaks," cheat. Specify the cheat concretely.


**Answer:**
(a) **The ghost knowing which way the player is facing, CHEATED.** Faithful implementation requires the ghost to observe the player's body or head orientation; if the player turns quickly, the ghost has a brief window in which it doesn't know the new facing. Faithfully, the ghost can be caught in the player's vision arc by a fast turn. That breaks the believability target ("always behind"). Cheat: the ghost reads the player's input directly (controller stick / mouse delta) and reacts to the player's *intention* to turn before the rotation has visually finished, snapping behind the player faster than the camera can rotate. This is the standard horror-game cheat and it's exactly what makes ghosts feel ghostly.


(b) **The ghost's hearing of player footsteps: FAITHFUL.** The horror game wants the player to feel safe when they're silent and to feel observed when they're noisy. A faithful 10m hearing radius gives the player learnable mechanics ("don't run on creaky floorboards") and makes the gameplay deterministic in a satisfying way. No reason to cheat here, the cheat doesn't help the believability target.


(c) **The ghost's pathing through walls or solid geometry; CHEATED.** Faithful pathing requires the ghost to use the navmesh like any other agent, which means it can be blocked by closing doors and forced through long corridors. The believability target for a ghost wants no such constraints. Cheat: the ghost moves through any geometry, but with two design constraints: (i) it never appears to do so when the player is looking directly at the wall (broken immersion), and (ii) it never uses wall-clipping to teleport into the room with the player when the player would notice (instead it appears from behind something, or from a doorway). The cheat is the rule; the constraints are the polish.


(d) **Appearance in peripheral vision when the player isn't looking, CHEATED.** Faithful implementation requires the ghost to actually exist at the visible location, which means it has to physically navigate there, and the player can hear that. The believability target wants flicker-fast appearance ("did I see something?"). Cheat: the ghost is spawned in the periphery at the moment the player's focal vision sweeps elsewhere, then despawned a frame or two later before the player can refocus. The player reads ghostly presence; mechanically the entity barely existed. This is among the most heavily cheated mechanics in any horror game and is dead obvious once you know to look for it.


The pattern across all four: the believability target ("the ghost feels always behind, ungovernable, glimpsed") drives every cheat. Each cheat is specific, named, and limited. Together they produce the design intent at a tiny fraction of the cost of a faithful simulation.


**Q2.** *Apply to the Guard Captain.* The Guard Captain's calibration matrix in §3.3 has a row for "Reaction to a player who's been behind him for 10 seconds" (cheated, 1% per tick chance of feeling watched). Suppose a designer wants to change the believability target for this behavior to: "Guards should reliably notice players who stalk them for too long, so that stalking-from-behind is not a safe strategy." Re-design the cheat for the new believability target. State the new cheat concretely (e.g., probability per tick, scaling factor, threshold) and explain why a faithful implementation would still not meet the new target.


Hint
The current cheat is a small per-tick probability. To make stalking "not a safe strategy," the probability needs to grow with time-behind-guard. What's a reasonable curve?


**Answer:** **New cheat: time-scaled "feels watched" probability.** Each tick the Guard Captain has been continuously stalked from behind (i.e., the player has been in the rear 180-degree arc within 6 meters for some accumulated time T seconds), the probability per tick of "feeling watched" and turning around is `min(0.05, 0.001 * T)`. At T=0, no chance. At T=10 seconds, ~1% per tick (similar to the original cheat). At T=50 seconds, capped at 5% per tick, meaning the expected time to detection at maximum stalking duration is about 2 seconds (at a 10 Hz tick rate: E[ticks] = 1/0.05 = 20 ticks, E[time] = 20/10 = 2 s). With this curve, a player who briefly stalks is mostly safe; a player who stalks for long enough is practically guaranteed to be spotted.


**Why a faithful implementation would still not meet the target.** A faithful implementation would require the Guard Captain to actually perceive being stalked; which, mechanically, means modeling proprioceptive senses or "sixth sense" capabilities he doesn't have in the in-fiction world. The faithful version *cannot* spot a silent player on carpet in his rear arc because the honest sensors give him no information. The believability target ("stalking-from-behind is not safe") requires information the honest sensors don't provide, so any implementation that meets the target must cheat. The question is only *how* to cheat. The time-scaled probability cheat preserves the design intent that brief stalking is fine while sustained stalking gets you caught. A more nuanced cheat than "always 1% per tick", and is the kind of work designers do over many tuning passes to find the right feel.


### Think Deeper


**Q1.** The chapter argues that "modeling beyond what the player can read" is wasted engineering. But what about the *engineer's* satisfaction in building a system that's internally consistent and beautiful? Is there a legitimate place in shipped game AI for engineering investments that don't pay off in player-visible behavior?


**Discussion:** This is one of the most honest questions in game AI and the answer is nuanced.


The strict answer is no. The believability target is the spec, and shipping deadlines mean every hour of engineering not in service of the spec is an hour stolen from work that is in service of it. By that lens, internally-consistent-but-invisible engineering is a vanity project that the team can't afford.


The softer answer is *sometimes*. Internal consistency, even when invisible, can pay off in three concrete ways. First, **it reduces debugging cost over the long run**; a sensor-and-cheat layer that has clean separations is easier to modify in months 18 through 36 of a project than one that's a tangle of one-off hacks. The engineering rigor doesn't show in the player's experience, but it shows in the team's velocity, which eventually shows in the schedule, which eventually shows in the player's experience of the *whole game*. Second, **internal consistency can produce emergent behaviors no one designed for**, which occasionally produces a player-readable moment that justifies the investment. A famously emergent NPC behavior, the cat in *Stray*, perhaps; the rats in *Dishonored*: often comes from a system that had more internal structure than was strictly needed for the designed behaviors. Third, **it can support future design**: a robust perception layer can be built upon in DLC or sequels in ways an over-cheated layer cannot.


The trap to avoid is using these legitimate reasons as cover for the satisfaction-driven engineering the question really asks about. If you're building a beautiful sensor system because the design needs it to support future expansion, that's defensible. If you're building it because you'd be embarrassed to ship a hack, you're stealing from the schedule and the player will pay. The honest test: would you make the same engineering decision if no one but the player would ever see the code? Often, the answer reveals that the impulse was about engineer-readable beauty, not player-readable behavior.


The mature game-AI engineer is the one who has learned to take *real pride* in well-calibrated cheats, the way a stage magician takes pride in invisible mechanics. The trick is the same: when the audience sees the magic and not the wires, you've done a beautiful piece of engineering. That the wires are short, dirty, and specific is not a failure; it's the form the engineering has to take to produce the magic.


**Q2.** A common defense of realism is that "the engineering investment pays off when the player notices the *absence* of the realism." For example, if you don't model the guard's peripheral vision, a clever player will exploit the missing peripheral and the magic will break. Is this defense correct? When does it apply and when doesn't it?


**Discussion:** The defense has a real kernel of truth and the chapter has been a little uncharitable to it. Let's give it its full weight.


The kernel of truth: **shipped game AI bugs are often "missing realism" bugs.** A guard who doesn't react to a player visibly in their peripheral vision will feel broken, players have an intuitive expectation that peripheral vision should work, and the absence of it is a noticeable bug. Similarly, a guard who doesn't react to the player's gunshot from across the level (missing hearing range), or who fails to look at a body the player left in their patrol path (missing visual scan), feels broken. In each case, the "realism" is what the player intuitively expects, and the engineering investment is in *meeting* the player's expectation.


So when does the defense apply? **When the player's intuition is the spec.** Peripheral vision is a real thing humans have, and players intuitively expect NPCs to have it. Failing to implement it is failing the believability target, because the believability target is "the player should read the guard as a normal sensing creature", and normal sensing creatures have peripheral vision.


When does the defense *not* apply? **When the engineering goes deeper than the player's intuition.** A player has an intuitive expectation of peripheral vision; the player does not have an intuitive expectation of, say, "the guard's vision should be slightly worse in low contrast environments," or "the guard's ability to recognize a face should depend on cumulative familiarity." These deeper realism investments don't pay off because the player has no intuition to be either matched or violated.


The principle is: **build to the player's intuition, not beyond it.** The intuition is the spec for what realism to include. Realism beyond the intuition is wasted (the four traps). Failing to meet the intuition is a believability bug. These are the same principle: the player's expectation drives the engineering.


A clean way to apply this: every time you're tempted to add a "realism" feature, ask "would the player notice if this feature were missing?" If yes, add it. If no, don't. The Guard Captain has line-of-sight raycasting because players would notice a guard who saw through walls; he doesn't have body-language reading because players don't expect that and wouldn't notice its absence.


The clean answer to the original question: the defense applies when the missing realism would be intuitively noticed; it doesn't apply when the realism is deeper than the player's intuition. The four traps are all cases of the latter; the legitimate realism investments are all cases of the former.


## Chapter Summary


Shipped game AI optimizes the **believability target**, the experience the player should have, not realism. The believability target is stated in terms of the player's feelings and readings, not in terms of the NPC's internal computation. It is the spec; everything the engineer builds is implementation.


Four over-engineering traps follow from confusing believability with realism: **sim-deep perception**, **planning when reactive would do**, **learning when scripting would do**, and **persistence the player won't notice**. All four share the error of modeling beyond what the player can read.


A **calibration matrix** is the design document that makes the believable-vs-realistic decision explicit for each NPC behavior. For each behavior, the matrix names the believability target, the decision to model faithfully or cheat, and the specific cheat. The Guard Captain's matrix lists twelve behaviors and identifies the seven specific cheats his shipped version will use.


The cheats are the engineering, not failures of it. Halo, F.E.A.R., and Hitman have all shipped landmark NPC AI through carefully chosen cheats; including, in F.E.A.R.'s case, the often-misreported separation between GOAP (individual planning, no cheating), squad coordinator (rule-based slot assignment, cheating), and barks (audible coordination, cheating). The folklore that conflates them into "F.E.A.R.'s GOAP makes the soldiers flank" gets the engineering wrong.


The producer's complaint at the opening of this chapter. "the guards feel brain-dead" against a player who stealthily slipped past, is corrected by adding a calibration-matrix row for "stalking from behind" and a specific cheat (a 1%-per-tick chance of "feeling watched" after sustained stalking). The code is trivial; the calibration is what makes it ship.


Chapter 4 takes the cheating-vs-faithful axis introduced here and zooms in on one specific question: where is the line between *fair* cheating (cheating the player accepts in retrospect because it produced a good experience) and *unfair* cheating (cheating the player notices and resents)? The line is sharper than you'd think, and shipped games walk it knowingly. By the end of Chapter 5 we'll have all the conceptual foundations in place, and Chapter 6 will start writing the FSMs that turn theory into shipped behavior.


## Further reading


- Damian Isla, GDC 2005 — frames Halo's AI design as producing "characters" rather than modeling intelligence abstractly. Worth re-reading after this chapter's believability target framing.
- Jeff Orkin, MIT thesis (2006) — F.E.A.R.'s combination of GOAP, squad coordinator, and barks as different forms of cheating layered for believability.
- Hitman WoA trilogy dev talks (IO Interactive, various GDC and post-mortems) — the social-stealth system as a heavily-authored alternative to simulated perception.


---

© Socratopia — socratopia.app← PreviousPerception → Decision → ActionNext →The Believable-Cheating Spectrum•*The Captain's matrix lists twelve behaviors and seven specific cheats; the 「feeling watched」 trick is trivial code but the calibration is what ships. Chapter 4 sharpens the next question: where does fair cheating end and unfair cheating begin?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 4: The Believable-Cheating Spectrum


In Chapter 3 the Guard Captain got a calibration matrix with seven specific cheats. He reads squad alert globally without any in-fiction radio. He has a small per-tick probability of "feeling watched" when stalked. His reaction latency has a floor that the honest perception layer would skip past.


This chapter is about where the line is.


There is a sharp difference between cheats that the player accepts in retrospect (or doesn't notice at all) and cheats that the player resents. The cheats can look identical from the engineering side. A cheat that gives the NPC information it shouldn't have is a cheat regardless of how it's used. But from the player's side, and the player's side is the only side that matters; some cheats are charming and some are infuriating.


Engineers who haven't paid attention to this distinction tend to either cheat freely (and ship games that feel unfair) or refuse to cheat (and ship games that feel mechanical). The mature view is to map the cheating spectrum carefully and place every cheat on it knowingly.


By the end of this chapter you will have that map. You will have three correctly-attributed examples from shipped games. You will be able to distinguish independent reactive AI plus scripted set-pieces from actually-coordinated planning. And you will know why the difference matters more for engineering decisions than for player experience. And you will commit to the Guard Captain's cheat positions, with a clear rationale for each.


## 4.1 The cheating spectrum


Imagine a horizontal axis. On one end: **fair information**, the NPC knows only what it could plausibly perceive in fiction. On the other end: **designer omniscience**; the NPC has direct access to anything the designer wants it to know.


Between the ends, four labeled regions, each with characteristic cheats and characteristic player reactions.


### Region 1: Fair information


The NPC perceives only what its honest sensors return. Vision raycasts. Hearing radii. Memory of things actually witnessed. No back channels.


**Player reaction**: when the design supports it, players read the NPC as fair. They can plan against it. They feel a sense of competence when they outmaneuver it. They feel earned defeat when they fail.


**Where this fails**: in any design that requires NPCs to coordinate, to know about events they didn't witness, or to react to the player on timescales the honest perception layer can't support, fair information produces NPCs that feel mechanical or oblivious. The corridor scene from Chapter 3, the guard who doesn't notice the player creeping past on carpet: is a fair-information design failure.


**Where this excels**: in stealth games and tactical games where the player is meant to learn the NPCs as a system and exploit it, fair information is essential. *Splinter Cell* (especially *Chaos Theory*) and *Hitman* (in its sandbox levels) lean heavily on fair information because the player's joy is in finding and exploiting honest blind spots.


### Region 2: Lightly cheated


Small, specific cheats that resolve information gaps the honest layer couldn't. The Guard Captain's squad-broadcast cheat is here. So are perception-sharing optimizations (Chapter 2). So is the "feels watched" cheat from Chapter 3.


**Characteristic shape of cheats in this region**: each cheat is bounded, has a specific trigger, and produces a specific player-visible behavior. The cheat is justified by a believability target the honest implementation couldn't reach.


**Player reaction**: invisible. Players don't notice these cheats. They notice the *absence* of the behaviors the cheats produce, and read the presence of those behaviors as natural NPC intelligence.


**Engineering caution**: each cheat in this region should be itemized in the calibration matrix and reviewed periodically. Untracked light cheats accumulate into heavy cheating without anyone noticing the drift.


### Region 3: Heavily cheated


NPCs have substantial information they shouldn't have, but the cheats are camouflaged by careful design.


**Examples**: NPCs in *Hitman* knowing the player's "wanted" status across the level (no in-fiction communications system distributes this; the global wanted-flag is a cheat). NPCs in *Far Cry* recognizing the player at impossible distances (camera-perspective vision range exceeds what binoculars could see). The Guard Captain's "coordinated flanking" cheat; squad-coordinator picks roles from a global view; individual guards just follow assignments, sits here.


**Player reaction**: usually invisible to most players; noticed by a minority who study the systems. Players who notice often *enjoy* the discovery, "ahh, the awareness is actually a global flag, that's why they all change behavior at once"; without resenting it, because the game's coherence is improved by the cheat.


**Engineering caution**: cheats in this region need camouflage. If the cheat is visible. Say, the wanted-status indicator pops up in plain view, or guards on opposite sides of a wall instantly mirror each other's reactions, it crosses into the next region.


### Region 4: Designer omniscience


NPCs have information that has no in-fiction explanation and the cheat is visible.


**Examples**: enemies that always know exactly where the player is, regardless of stealth. Boss NPCs that target the player perfectly across the map. Racing-game opponents that have impossible cornering knowledge (the rubber-banding cheat that most racing games have shipped at one point or another). NPCs that *announce* knowledge they couldn't have ("I see you behind that crate" when there's no line-of-sight).


**Player reaction**: ranges from "the AI is cheating" to "this game is broken." Players resent this region viscerally. The discovery that an NPC has been cheating in a visible way often kills the player's investment in the rest of the game.


**Engineering caution**: any cheat that lands in this region is a bug, regardless of whether it was deliberate. The fix is to either move it back to Region 3 with better camouflage or remove it entirely.


### Definition: The Believable-Cheating Spectrum


The **believable-cheating spectrum** is the axis along which NPC cheats are placed, from **fair information** (NPC knows only what it could perceive) to **designer omniscience** (NPC has visible perfect knowledge). The midpoint regions; **lightly cheated** and **heavily cheated**, contain the cheats shipped games use to produce believable NPC behavior at sustainable engineering cost.


In plain language, this means: there's a sliding scale of how much your NPCs cheat, and shipped games sit somewhere in the middle. The job of the AI lead is to place every NPC behavior on this scale knowingly, document it in the calibration matrix, and audit it during playtest.


> ### Pattern vs Problem
>
>
> **The pattern**: "the squad of guards moves to flank the player when alerted."


> **The problem**: real flanking requires real coordination: guards need to communicate position, agree on roles, and execute a multi-step plan. The shipped version uses a global squad-coordinator that assigns roles, plus barks for audible coordination, plus per-guard reactive AI to execute role-assigned paths. The cheat is heavy (designer omniscience at the squad-coordinator level), but the result reads as coordinated tactical play. The pattern is the surface behavior; the problem is "make it feel like a squad without paying for a real squad."


## 4.2 Three correctly-attributed shipped examples


This section is one of the most important in the book and we are going to be unusually careful with sources. Every claim here is anchored in publicly disclosed dev work, talks, papers, postmortems. Where the popular memory of these games has drifted from the public record, we will say so.


### Example A: Halo 2's tactical-position queries (cited: Damian Isla, GDC 2005)


The widely-cited talk is **Damian Isla, "Handling Complexity in the Halo 2 AI," GDC 2005** (the talk is publicly available in slides form and has been widely summarized).


Isla's central architectural choice for Halo 2's AI was the **behavior tree** (we'll cover the structure in detail in Chapter 8), with a particular emphasis on what Isla called "tactical movement"; the placement of NPCs in geometrically meaningful positions relative to the player and to each other.


The specific cheat (in our terminology): the tactical-position query system gives the NPC, at decision time, access to a curated list of designer-annotated positions in the level, each tagged with attributes (covers from X, has-line-of-sight to Y, near-an-exit, etc.). The NPC asks the query system "find me a position that covers me from the player's current position" and the query system, working with full knowledge of the player's position, returns the best candidate.


Where on the spectrum: this is **lightly to moderately cheated**. The NPC isn't computing tactical positions from its own observations, it's reading from a designer-prepared pool with full world knowledge baked in. But the cheats are bounded: the NPC can only access positions the level designer marked up; the choice among them is still based on the NPC's own perceived state, and the result is camouflaged by the believability of the behavior ("the Elite moved to that exact piece of cover and crouched behind it!").


What gets misreported in folklore: the framing that "Halo's AI is smart" tends to attribute the felt intelligence to the planner or the FSM, when most of it is in the level-designer-curated tactical positions and the behavior-tree machinery that selects among them. Isla was clear about this in his talk. The "AI" doing the heavy lifting is half level design.


Why this matters for the Guard Captain: when we build tactical-position queries in Chapter 19, we'll follow the same pattern. The query system is allowed to know about positions the Guard Captain hasn't observed; it's allowed to score them with respect to the player's current location; the Guard Captain just *picks*. The cheat is in the query system; the believability is in the Guard Captain's pick.


### Example B: F.E.A.R.'s GOAP + squad coordinator + barks (cited: Jeff Orkin, MIT thesis 2006 + GDC 2006)


The widely-cited works are **Jeff Orkin, "Three States and a Plan: The AI of F.E.A.R.," GDC 2006**, and Orkin's master's thesis at MIT in 2006.


F.E.A.R.'s NPC architecture has **three layers**, often conflated in popular discussion:


1. **GOAP planner (per-NPC).** Each F.E.A.R. Replica soldier has a GOAP planner (Chapter 11) that, given a goal (e.g., "eliminate target"), composes an action sequence from a library of actions (e.g., "move to cover," "fire weapon," "throw grenade"). The planner runs per-NPC, on each NPC's own perception. It's substantially honest, the planner uses the NPC's actual perceptual state.
2. **Squad coordinator (per-squad).** A separate system at the squad level reads global squad state and assigns *roles* to squad members: who advances, who suppresses, who flanks, who holds. The coordinator has full squad-level information (positions of all members, last known player position, available cover points). When the coordinator assigns the "flanker" role to NPC #3, NPC #3's GOAP planner gets a new goal that includes "be at position X" (the designer-known flanking position). The coordinator is **heavily cheated**; full world knowledge, no per-NPC perception constraints.
3. **Barks (audible coordination).** Soldiers shout things like "He's pinned!", "Cover me, I'm moving!", "Flanking left!". These barks are triggered by the coordinator and the planner; they are *audible coordination*. The player hears them and reads the squad as coordinated. The barks are the most player-visible part of the feel of squad intelligence.


What gets misreported in folklore: the popular story is that "F.E.A.R.'s GOAP planner makes the soldiers flank." This is wrong on the engineering. GOAP doesn't flank; GOAP composes individual action sequences toward a goal. The *flanking* is done by the squad coordinator assigning the flanker role; the GOAP planner just executes the role's actions. The squad coordinator is the heavy cheating layer, and the barks are what sells the coordination feel to the player.


Why this matters: the engineering split between "individual planner" and "squad coordinator" is the key insight, and it's not unique to F.E.A.R. The Guard Captain's design will use the same split in Chapter 11. We will build him a per-Captain GOAP planner (substantially honest) and a squad coordinator (heavily cheated). The barks will sell it.


### Example C: BioShock's splicers, emergent character from FSM + audio priorities (cited: various Irrational Games dev talks and *Game AI Pro* contributor essays)


The Splicers in BioShock (Irrational Games, 2007 and its sequels) are widely cited as memorable AI characters; schizophrenic, theatrical, weird in a way the player remembers years later. The mechanical implementation, as discussed in various dev talks and *Game AI Pro* contributor essays by Irrational engineers, is **FSM-based with extensive audio priority work**.


The cheats here are largely **lightly cheated**, but the believability comes from a place orthogonal to perception: **state-driven audio**. The Splicer FSM transitions are paired with audio cues, the Splicer's idle muttering, their combat shouts, their post-combat "I should go home" lines. The state transitions are honest (the Splicer sees the player, transitions to combat, audio plays); the cheat is in the *audio priority system*, which ensures the right line plays at the right moment regardless of whether the line is mechanically appropriate to this specific encounter.


Where on the spectrum: **lightly cheated**. The cheat is in the audio system, not the perception system. The Splicers' AI is overwhelmingly state-machine-driven; the believability comes from layering state-correlated audio on top of the state machine.


What gets misreported in folklore: some popular discussion attributes Splicer believability to "personality systems" or "AI character modeling." The mechanical reality is that the Splicers have FSMs with a small number of states and *a lot* of well-curated audio per state. The "personality" is in the audio writing and the audio priority system, not in any algorithmic personality model.


Why this matters: this is the cheapest cheat in the book. Believability without algorithmic complexity. The Guard Captain will get a small version of this when we wire up his patrol mutters (lightly cheated audio that plays during the PATROL state and sells the boredom).


## 4.3 Independent reactive AI vs actually-coordinated planning


A specific confusion that the Halo and F.E.A.R. examples expose: in shipped games, the *feel* of coordination is often produced by NPCs that are not actually coordinating.


There are three production patterns that produce the feel of coordination, and they sit at very different points on the cheating spectrum.


### Pattern α: Independent reactive AI + scripted set-pieces


Each NPC has its own reactive behavior. The level designer scripts specific moments: "when the player enters this room, NPC #2 takes cover behind that crate; NPC #3 advances to the door; NPC #4 holds position", that the NPCs execute as overrides to their reactive behavior. Outside of the scripted moments, the NPCs revert to independent reaction.


**Where on the spectrum**: lightly to moderately cheated. The script is a cheat (it overrides the NPC's normal reactive behavior with designer-chosen actions), but the script is bounded to specific level moments.


**Player reaction**: the scripted moments read as "the squad came together at that point." Outside them, the NPCs read as individual actors. The player feels the squad-ness in the scripted beats; in between, they don't think about it.


**Shipped example**: This is the standard pattern for set-piece-heavy shooters (*Call of Duty*, *Uncharted*, *The Last of Us*). The "squad" is real in the scripted moments and individuated in between. The combination feels coordinated because the player remembers the scripted beats.


### Pattern β: Audible coordination via barks


Each NPC has its own reactive behavior. There's no global coordinator and no scripted moments. But each NPC, on state transitions, plays audio that *announces* coordination ("I'm flanking left!", "Suppressing!", "Watch your six!"). The audio creates the *impression* of coordination without there being any.


**Where on the spectrum**: lightly cheated (the cheat is in the audio system, not the AI logic). The barks are picked from a pool based on the NPC's state and the player's behavior, with no actual coordination among NPCs.


**Player reaction**: the barks sell the coordination *very* effectively. Players read "I'm flanking left!" + "Suppressing!" from two different NPCs as a coordinated tactical move, even when the NPCs have no shared knowledge.


**Shipped example**: many shooter NPC systems use this. F.E.A.R.'s barks are partially this (combined with the squad coordinator); many call-and-response NPC systems are entirely this.


### Pattern γ: Global squad coordinator with role assignment


A separate squad-level system assigns roles (advance, flank, suppress, hold) to NPCs based on a global view of the squad state and the player's position. Individual NPCs execute the assigned role using their own AI.


**Where on the spectrum**: heavily cheated (the coordinator has full world knowledge).


**Player reaction**: coordinated tactical behavior that responds to the player's position changes. Combined with audible coordination (β), this is the most-coordination-feel-per-engineering-dollar pattern in shipped games.


**Shipped example**: F.E.A.R.'s squad coordinator, documented in Orkin's GDC 2006 talk. Various tactical shooters since.


### The triplet at work


Pattern α (scripted) + Pattern β (barks) + Pattern γ (global coordinator) can be combined freely. Each contributes a different part of the coordination feel. Most shipped tactical-shooter NPC systems use some mixture of all three. Pure Pattern γ without barks (β) feels mechanical; pure barks (β) without any actual coordination (γ) feels like the NPCs are lying; pure scripts (α) without the in-between dynamics feel stilted.


The Guard Captain's coordinated raid response in Chapter 11 will use Pattern γ (squad-coordinator assigns roles) plus Pattern β (barks for audible coordination). We will mostly avoid Pattern α (scripted set-pieces) because the design of *The Long Watch* is more dynamic than scripted; the player's approach varies enough that scripted moments would break.


## 4.4 The Guard Captain's calibration positions


Now we commit. Each of the Guard Captain's behaviors gets a place on the cheating spectrum, with a rationale.


| Behavior | Region | Rationale |
|---|---|---|
| Vision-based detection | Fair information | Players need an honest perception model for stealth to be earnable. |
| Hearing-based detection | Fair information | Same; players need to learn surface-modifier effects. |
| Last-known-position memory | Fair information | The Guard Captain remembers what he saw; no cheating in the memory layer. |
| Squad alert level awareness | Lightly cheated | Global channel; saves the engineering of in-fiction comms; invisible to most players. |
| Reaction to being stalked | Lightly cheated | Per-tick "feels watched" probability; saves the engineering of a real proprioceptive sense; subtle in its visible effects. |
| Reaction latency floor | Lightly cheated | A 200 ms decision-layer floor prevents the Guard Captain from being instantaneously perfect, even though perception might be instantaneous. |
| Coordinated raid response | Heavily cheated | A squad-coordinator with global knowledge picks roles; individual Captains execute. Camouflaged by barks. |
| Pathing | Mostly fair | A* pathing on the honest navmesh. Cheats are limited to "avoid pathing to obviously irrelevant areas" rules at edge cases. |
| Tactical position selection | Moderately cheated (lightly to heavily, behavior-dependent) | Designer-curated tactical positions (Halo-style); the query system has world knowledge; individual Captains pick from the curated pool. |
| Audio cues during patrol/investigate/alert | Lightly cheated | State-driven audio (BioShock-style) with priority ranking; the cheat is in the audio system, not the AI logic. |


This is a complete specification. The implementation across Chapters 5 through 19 will deliver each row, and any deviation from this specification needs to be tracked as a design change.


### Common Misconception


It's tempting to assume that "heavily cheated" means "low quality" and that real game-AI engineering should aim for as much fair information as possible. The chapter argues the opposite: heavily cheated behaviors are often the engineering substrate of the most-loved NPC AI in shipped games. The squad-coordinator cheat at F.E.A.R. and the tactical-position-query cheat at Halo are both heavy cheats. They are not the *failures* of those systems; they are the *engineering choices* that made the systems shippable and the believability sustainable. The mature view is to evaluate each cheat by its position on the spectrum and the design intent it serves, not by some abstract notion of how much honesty an AI ought to have.


## 4.5 What Shipped Games Actually Do


The three examples in §4.2 (Halo 2, F.E.A.R., BioShock) are the primary citations for this chapter. One additional example, with appropriate care.


**Left 4 Dead's "Director" and its non-NPC cheats.** Valve's Left 4 Dead (2008) is sometimes invoked as an example of "smart AI" in the broad sense, and its **AI Director** (which we'll cover properly in Chapter 21) is real and is documented in Michael Booth's GDC talks. The Director is not an NPC AI per se; it's a *meta-AI* that observes the player and adjusts spawn rates, item drops, and pacing.


The Director's cheats are in a different conceptual category: it cheats not by giving NPCs knowledge they shouldn't have but by *changing the world* in response to player state. This is, in the framing of this chapter, beyond designer omniscience, the Director is *being* the designer at runtime, modifying the world to produce a target experience. We'll come back to whether this is legitimate "AI" or just dynamic difficulty in Chapter 21.


What the Director is *not*: it is not a coordinator for the zombie NPCs in any cited public-disclosure sense. The zombies in Left 4 Dead have their own per-NPC AI (largely reactive); the Director controls spawning and pacing. Some popular discussion conflates these into "the Director makes zombies coordinate", there is no public-disclosure record of this and it doesn't appear to be how the system works.


**The "real coordination" case study that almost doesn't exist.** A reasonable question after reading this chapter is: are there any shipped games where the NPCs *really* coordinate without cheating; where the squad behavior emerges from per-NPC honest communication? The short answer, as best the public record shows, is essentially no. Every shipped squad-AI system this book's research has identified uses some combination of patterns α, β, γ. Real per-NPC honest coordination is expensive enough to engineer, brittle enough to debug, and slow enough to react that no shipped game has chosen it over the cheated alternatives. If this changes in the next decade, the most likely driver is LLM-based NPC dialogue (Chapter 22), which can produce per-NPC honest communication cheaply enough to ship. Though it has its own believability problems.


## 4.6 Exercises


### Concept Check


**Q1.** Name the four regions of the believable-cheating spectrum and, for each, give one characteristic example of a behavior or cheat from this chapter that sits in that region.


Hint
See §4.1. The four regions are fair information, lightly cheated, heavily cheated, and designer omniscience.


**Answer:** (1) **Fair information**, the NPC perceives only what its honest sensors return. Example: the Guard Captain's vision-cone detection of a player in plain sight. (2) **Lightly cheated**; small bounded cheats resolving information gaps the honest layer couldn't. Example: the Guard Captain's squad-alert global channel (no in-fiction radio, but invisible to the player). (3) **Heavily cheated**, substantial information cheats, camouflaged by careful design. Example: the squad-coordinator pattern (F.E.A.R. and the Guard Captain in Chapter 11) that assigns roles with full world knowledge while individual NPCs execute them. (4) **Designer omniscience**: visible perfect knowledge with no in-fiction explanation. Example: enemies that always know exactly where the player is regardless of stealth, or racing AI with impossible cornering knowledge, both of which players read as "cheating" and resent.


**Q2.** Distinguish the three production patterns for "feel of coordination" introduced in §4.3; Pattern α (scripted set-pieces), Pattern β (audible coordination via barks), Pattern γ (global squad coordinator), by giving one signature trait of each.


Hint
The signature trait for each is what produces the coordination feel: pre-authored beats for α, audio for β, role assignment for γ.


**Answer:** (1) **Pattern α, independent reactive AI + scripted set-pieces.** Signature trait: at specific designer-chosen moments in the level (e.g., the player enters a particular room), individual NPCs execute pre-scripted overrides that look coordinated; outside these moments, each NPC reverts to independent reactive behavior. (2) **Pattern β; audible coordination via barks.** Signature trait: NPCs play audio lines ("Flanking left!", "Suppressing!") that *announce* coordination to the player even when no shared knowledge exists between the NPCs; the coordination feel comes from the player's ear, not from the NPC logic. (3) **Pattern γ. Global squad coordinator with role assignment.** Signature trait: a separate squad-level system, with full global knowledge of squad and player positions, assigns roles (advance, flank, suppress, hold) to individual NPCs, who then execute the assigned role using their own AI. The coordination is real but localized in the coordinator, not emergent from per-NPC communication.


**Q3.** Why is the F.E.A.R. folklore claim, "the GOAP planner makes the soldiers flank"; wrong on the engineering, and what is the correct decomposition?


Hint
See §4.2 Example B. F.E.A.R. has three subsystems; the flanking comes from a specific one.


**Answer:** The folklore is wrong because GOAP, by definition, composes individual action sequences toward a goal, it doesn't coordinate *across* NPCs. The flanking in F.E.A.R. comes from a separate **squad coordinator** system that (with full global knowledge of squad positions and the player's position) assigns role tags like "flanker" to individual soldiers; each soldier's GOAP planner then receives a goal that includes the position implied by the assigned role (e.g., "be at flanking position X"), and the GOAP planner composes actions to reach it. The audible coordination: barks like "Flanking left!", is a third subsystem that sells the coordination to the player's ear. The correct decomposition is: GOAP plans per-individual; squad coordinator picks roles globally; barks audibly announce the result. The popular conflation of these three into "GOAP plans flanking" is wrong on the engineering and obscures the actual lesson: F.E.A.R.'s shipped intelligence is the *interaction* of three subsystems with different cheat levels, not a single brilliant planner.


### Application Problems


**Q1.** *Pattern selection.* You are designing the NPC AI for a new tactical squad shooter. The design intent is "the player feels they are fighting a coordinated squad of competent soldiers." You have engineering budget for two of the three coordination patterns (α, β, γ) but not all three. Which two would you pick, and what is the cost of dropping the third?


Hint
Each pattern contributes a different part of the feel. Which two leave the player still reading "coordinated squad," and what becomes visible when one is missing?


**Answer:** Pick **γ (global squad coordinator)** and **β (barks)**. Drop **α (scripted set-pieces)**.


Why γ + β: the squad coordinator (γ) provides real tactical role-assignment that responds to the player's actions; NPCs actually do move to flanking positions, hold cover, advance, etc. Without γ, the squad's positioning is reactive at the individual level and does not adapt as a unit, which is the visible failure of "pure barks without coordination." Barks (β) provide the audible layer that the player's ear reads as squad communication, without barks, even a perfectly-coordinating γ system can feel mechanical because the player has no audible cue connecting the visible squad movement to a fictional explanation of *why* the squad is moving that way. The combination of γ (real spatial coordination) + β (audible coordination) covers the bulk of the believability target.


**Cost of dropping α (scripted set-pieces)**: the loss is in *signature moments*. Scripted set-pieces are what makes the squad "memorable" at specific level beats, the moment NPC #3 kicks open the door while NPC #4 throws a flashbang. Without scripts, the squad's behavior is competent but generic; the player doesn't have specific moments they tell their friends about. For a shipped game that's competing on memorable combat encounters this is a real loss; for a game competing on systemic tactical play (closer to a roguelike or sandbox), the loss is much smaller. Most AAA tactical shooters ship all three patterns precisely because the signature moments are a significant fraction of the game's marketability.


A reasonable secondary answer: pick α + β (skip γ). This works if the levels are small and the encounters are tightly designer-authored; the scripts (α) provide local coordination, barks (β) provide audible coordination. The cost is that the squad doesn't adapt to player choices outside the scripted moments; if the player approaches the scripted encounter from an unexpected direction, the script's coordination shape doesn't hold up. This is the right answer only if the levels are designed to funnel the player into the scripted moments.


**Q2.** *Apply to the Guard Captain.* The Guard Captain's "reaction to being stalked" is currently in the **lightly cheated** region with a per-tick "feels watched" probability. Suppose playtest reveals that players are repeatedly exploiting the stalking gap. They consistently follow the Guard Captain for 30+ seconds undetected, then attack from behind. The design lead wants to move this behavior toward "more reliably caught" but is worried about pushing it into Region 4 (visible designer omniscience). Propose a specific implementation that strengthens the cheat while keeping it in Region 2 (or moving to lower Region 3), and identify what would make this *fail* into Region 4.


Hint
The current cheat is small per-tick probability. To strengthen without making it visible, scale with elapsed time, add subtle behavioral cues, or correlate with the Captain's existing legitimate behaviors. What would tip the cheat into "the player notices"?


**Answer:** **Proposed implementation (stays in Region 2-3):**


Strengthen the "feels watched" cheat by making the per-tick probability scale with sustained stalking time: `p = min(0.05, 0.0005 * T^1.5)` where T is the continuous seconds of stalking. At T=10s, ~1.5% per tick. At T=30s, ~8% per tick (capped at 5%; effective expected detection time around 5 seconds after T=30s). Crucially, do not just have the Guard Captain instantly snap around, instead, add a *cue chain*: at the moment the cheat triggers, the Guard Captain first slows down slightly (`movement_speed *= 0.8` for 0.5s), then turns his head left or right (animation cue), then slowly rotates to face the most-likely-threat direction. The whole sequence takes 1-2 seconds. During this window the player can still try to break stealth and re-hide.


Why this stays in Region 2-3: the cheat is bounded (cap on per-tick probability), gives the player a window to react, and is camouflaged by behavioral cues that read as "the guard sensed something"; which is exactly the believability target the cheat is producing. The behavioral cues (slowdown, head turn, rotation) make the trigger *feel* like emerging perception rather than algorithmic omniscience.


**What would tip into Region 4 (visible designer omniscience):**


- *Instant snap to face the player.* If the Guard Captain rotates instantly to face the player's exact position the moment the cheat triggers, the player will read this as cheating, "he couldn't have known where I was." The slowdown-then-look-then-rotate sequence is what keeps it readable as perception.
- *Audio that names the cheat.* If the Guard Captain says "I felt someone behind me!" the player learns the cheat exists and starts gaming it. Better to use ambiguous audio ("Hm?", "What was that?") that sells perception, not omniscience.
- *Detection through impossible cover.* If the cheat triggers when the player is behind solid cover with no plausible line-of-sight-creating window, players will notice. The cheat should respect at least the *plausibility* of perception: only trigger when the Guard Captain's normal sensors *could* have registered something subtle.
- *Removing the time-scaling.* If the per-tick probability is high constantly (e.g., 8% always), short stalking is also dangerous, which breaks the believability target ("brief stalking is fine; sustained stalking gets you caught"). Players read constant high-probability as cheating; players read time-scaled probability as "I overstayed my welcome."


The principle: the cheat is judged not by its mechanical workings but by the player's reading of the visible behavior it produces. The implementation above keeps the visible behavior readable as emergent perception.


### Think Deeper


**Q1.** The chapter introduces a spectrum from "fair information" to "designer omniscience" and argues that most shipped games sit in the middle two regions. But there's an interesting case: stealth games (Splinter Cell, Hitman) are widely cited for *fair* NPC AI. How do these games handle the believability targets that other genres meet with cheats? What design choices make fair-information shipped game AI possible?


**Discussion:** This is one of the more interesting design questions in game AI and the answer reveals a lot about how design intent shapes engineering options.


Stealth games can ship with fair-information NPC AI because their design is *built around* the believability target of fair perception. Three specific choices make this possible.


**First, the player is given the tools to learn the perception model.** Splinter Cell's light meter explicitly shows the player how visible they are. Hitman's various awareness indicators (the white dot, the disguise-detection icons) tell the player which NPCs are noticing them. The player is meant to learn the perception system as a puzzle to be solved, and the design provides the UI to support that learning. In a shooter, you can't afford to expose the perception model, the pacing doesn't allow the player to study it. In a stealth game, the slow pacing makes perception study viable.


**Second, encounters are designed around perception's affordances.** Stealth game level designers think in terms of "vision cones" and "patrol routes" as building blocks. The level geometry is full of cover, line-of-sight breaks, and ambient noise sources that the player can use to manipulate NPC perception. The design intent presupposes that NPCs perceive honestly; if NPCs cheated, the level design would be undermined.


**Third, signature design features compensate for the lack of cheats.** Stealth games achieve squad coherence through scripted alarm phases (when one guard sees you, the alarm propagates through honest in-fiction means: shouts that other guards hear; alarm panels that get hit; in *Hitman*, the wanted-status flag is a cheat but it's framed in-fiction as "you became wanted" with NPC dialogue that explains it). The cheats that other genres use to produce squad coherence (the global squad-alert channel) are replaced by *fictionalized* coherence; alarm phases that the player can interact with.


The deeper lesson: which region of the cheating spectrum an NPC sits in is a *design* choice, not an engineering one. Stealth games chose fair perception because the design intent required learnable NPCs. Shooters chose heavy cheating because the design intent required readable coordination at combat pacing. The engineering serves the design intent. Neither choice is intrinsically better; both can ship landmark games.


A useful follow-up: ask yourself what the design intent of your current project requires the NPCs to *feel* like. Then ask yourself what region of the spectrum that feeling can be produced from. The answer to the first question dictates the answer to the second.


**Q2.** The chapter notes that "real per-NPC honest coordination", squads that actually share information through in-fiction communication, has essentially never been shipped because it's too expensive, too brittle, and too slow. It also notes that LLM-driven NPC dialogue (Chapter 22) is the most likely future driver of this. Sketch what a shipped game with LLM-driven honestly-coordinating NPCs might look like, and identify two new believability problems it would introduce.


**Discussion:** This is a forward-looking question and the answer is necessarily speculative; treat the following as one engineer's analysis, not as established practice.


A plausible LLM-driven coordinating squad design: each NPC has an LLM-backed dialogue and reasoning layer that consumes its own perception (vision-detected objects, audible events, ally communications) and emits both spoken dialogue and action intent. When NPC #1 sees the player, NPC #1's LLM produces speech ("Contact, west door!"). NPC #2 hears the speech in-fiction (its honest hearing sensor picks up NPC #1's audio), the LLM processes it as new information, and produces a response speech and action ("Moving to cover, holding south flank"). The coordination emerges from in-fiction communication.


What this fixes: the coordination is honest. There's no global squad coordinator; the squad's behavior emerges from honest comms. Players hearing the squad coordinate hear a system whose coordination they can interrupt; kill the squad leader and the squad fragments, jam the comms and the squad goes silent. The believability target shifts from "the squad feels coordinated" to "the squad's coordination is a thing I can interact with as a system."


**Two new believability problems introduced by this design:**


(1) **Inconsistent NPC personalities and reactions.** An LLM, even a fine-tuned one, will produce inconsistent reactions to the same situation. Player kills the squad leader once and the second-in-command shouts "I'll avenge him!"; player kills the squad leader again in a later encounter, second-in-command says "We need to retreat, we can't fight without him." The same character produces different reactions, which players read as inconsistent characterization. The traditional FSM-based NPC has perfectly consistent personality (it's the same FSM); the LLM-based NPC has variable personality. The believability target "the NPCs feel like consistent characters" becomes harder to hit.


(2) **Latency that breaks combat pacing.** Even with fast LLMs, the latency of inference is in the 50-500 ms range, often more. Squad coordination via in-fiction communication compounds the latency: NPC #1 takes 200 ms to formulate a callout, NPC #2 takes 200 ms to respond, NPC #2 then takes 200 ms to plan the response action. The squad's response time is 600 ms; the player's reaction time in combat is 200 ms. The squad is slower than the player and feels sluggish. Compare to the global squad coordinator, which can assign roles in microseconds. The believability target "the squad reacts at the speed of competent humans" requires latency below human reaction time, which LLM-driven honest comms may not be able to hit.


Both problems are believability problems, not engineering bugs. Both could in principle be mitigated (personality consistency via training and prompt engineering; latency via faster inference, predictive prefetching, or hybrid systems). But the mitigations all push back toward the heavy-cheating patterns the LLM was supposed to replace. And that's the deeper lesson: even if the technology changes, the patterns of believability engineering may not. The cheats are not artifacts of slow machines; they are responses to the believability targets shipped games hit.


This is the kind of question that Chapter 22 will tackle head-on. Hold this discussion in mind there; it's where the surveys of shipped ML in 2026 become directly relevant.


## Chapter Summary


The **believable-cheating spectrum** runs from **fair information** (NPC knows only what it could perceive) to **designer omniscience** (NPC has visible perfect knowledge). The two middle regions, **lightly cheated** and **heavily cheated**; are where almost all shipped game AI sits.


Three correctly-attributed shipped examples anchor the chapter's lessons:


- **Halo 2's tactical-position queries**, as described in Damian Isla's GDC 2005 talk, designer-curated tactical positions accessed by behavior-tree-driven NPCs. Lightly to moderately cheated; the camouflage is in the per-NPC pick from the curated pool.
- **F.E.A.R.'s GOAP + squad coordinator + barks**, documented in Jeff Orkin's 2006 MIT thesis and GDC talk: three subsystems with different cheat levels working together. The flanking comes from the squad coordinator (heavily cheated), not from GOAP (substantially honest). The barks (lightly cheated) sell the coordination feel.
- **BioShock's splicers** (various Irrational dev talks), FSM-based NPCs with extensive state-driven audio. The believability is in the audio layer, not the perception or decision layers.


The feel of squad coordination is produced by three production patterns: **Pattern α** (scripted set-pieces), **Pattern β** (audible coordination via barks), and **Pattern γ** (global squad coordinator with role assignment). Most shipped tactical-shooter NPC AI uses some mixture of all three. The Guard Captain will use γ + β in Chapter 11.


The Guard Captain's specific calibration positions across the spectrum have been committed: vision, hearing, and LKP memory are fair; squad alert, stalked-detection, and reaction-latency floor are lightly cheated; coordinated raid response is heavily cheated; tactical positions are moderately cheated. Each row of this matrix will be implemented in a specific later chapter.


A genre note: stealth games (Splinter Cell, Hitman) can ship with fair perception because their design is built around it. The cheating spectrum is a design choice, not a quality measure. Which region your NPCs sit in is determined by the believability target of your game.


Chapter 5 closes the conceptual foundations layer by arguing that what shipped game AI most fundamentally manages is *state*, not thought. This is the substrate the next four chapters' FSMs and BTs will sit on. By Chapter 6 we'll be ready to put the Guard Captain into his first FSM and start writing the actual decision-layer code that ships.


## Further reading


- Damian Isla, "Handling Complexity in the Halo 2 AI," GDC 2005 — the slides are the canonical primary source for the Halo TPQ + BT pattern that this chapter cites repeatedly.
- Jeff Orkin, "Three States and a Plan: The AI of F.E.A.R.," GDC 2006 + MIT thesis (2006) — both freely available; the canonical three-subsystem decomposition.
- Steve Rabin (ed.), *Game AI Pro* (multi-volume anthology) — many chapters revisit F.E.A.R.'s architecture; the BioShock Splicer FSM + audio pattern is also covered in Irrational contributor essays here.
- BioShock dev commentary and Irrational Games postmortems — the state-driven audio prioritization that this chapter cites is described in scattered talks rather than one canonical source.


---

© Socratopia — socratopia.app← PreviousBelievability vs RealismNext →State as the Real Subject of Game AI•*Each of the Captain's behaviors now sits at a committed point on the spectrum: vision and hearing fair, squad raid heavily cheated. Chapter 5 closes the foundations layer with the claim that what game AI really manages is state, not thought.

Download FreeSocratopia · No reading required · No language barrier

---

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

---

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

---

# Chapter 7: Hierarchical FSMs


A real-world story. A small studio is shipping a combat-focused stealth game. The Guard Captain ships in version 1.0 with the five-state FSM from Chapter 6. Reviews are positive. The team starts version 1.1, which adds: a melee-takedown response, a weapons-discarded response, a grenade-thrown response, three squad-tactic responses (advance, suppress, regroup), and a panicked-civilian behavior for when the player threatens an unarmed NPC.


The AI lead opens the FSM diagram. It used to fit on a sheet of paper. By the end of the version 1.1 design pass it covers two whiteboards. There are 23 states and roughly 90 transitions. Six of the transitions are duplicates of the form "if hit by surprise attack, go to FLINCH" repeated across every combat-relevant state. Two are "if squad leader dies, go to PANIC" repeated across every squad-member state.


The FSM still works. But nobody can read the diagram. New transitions take an hour to add because every change has to be reasoned about against the existing 90. Bugs become hard to localize. The AI lead and the producer agree: the FSM has hit its ceiling.


This chapter is what happens next: the **hierarchical FSM** (HFSM), the standard refactor when a flat FSM grows past comprehension. By the end you will have refactored the Guard Captain's ALERT cluster into a parent state with its own internal FSM, you will know the two hard rules of HFSMs (outer transitions trump inner; exit actions cascade), and you will be ready for Chapter 8's behavior trees as the next escalation past HFSMs.


## 7.1 What an HFSM is


### Definition: Hierarchical Finite State Machine


A **hierarchical finite state machine** is an FSM in which one or more states are themselves FSMs. A state that contains an internal FSM is called a **superstate**; the internal FSM's states are called **substates**. When the parent FSM enters a superstate, the superstate's internal FSM is initialized to its own start state; when the parent FSM exits the superstate, the internal FSM stops.


In plain language, this means: a state can contain a state machine. The superstate is the parent's view; the substates are the child's. The parent transitions among coarse modes (PATROL, COMBAT, FLEE); the child transitions among fine modes within COMBAT (ENGAGE, FLANK, RETREAT).


The structural change is small but the effect on readability is large. Where a flat FSM with 23 states and 90 transitions was unreadable, an HFSM with 5 top-level states (one of which contains 5 substates) and ~20 top-level transitions (plus ~15 substate transitions) is two readable diagrams instead of one unreadable one.


A useful mental model: HFSMs are to FSMs what nested folders are to one giant folder of files. You don't have more files; you have a navigable organization.


### A picture of the Guard Captain's HFSM


```
+---------------+      +---------------+      +---------------+
|   PATROL      |----->|  SUSPICIOUS   |----->|    COMBAT     |
+---------------+      +---------------+      |   (superstate) |
        ^                      |              |  +---------+  |
        |                      v              |  | ENGAGE  |  |
+---------------+      +---------------+      |  +---------+  |
|   RETURNING   |&#x3C;-----+               |      |    | ^        |
+---------------+                                  v |        |
                                              |  +---------+  |
                                              |  |  FLANK  |  |
                                              |  +---------+  |
                                              |    | ^        |
                                              |    v |        |
                                              |  +---------+  |
                                              |  | RETREAT |  |
                                              |  +---------+  |
                                              +---------------+
```


The new superstate **COMBAT** replaces the flat ALERT and RAID_RESPONSE states from Chapter 6. Inside COMBAT there's an internal FSM with three substates: ENGAGE, FLANK, RETREAT. The internal transitions among these substates are managed by the COMBAT superstate's own FSM logic. From the perspective of the top-level FSM, COMBAT is one state, it has one entry, one exit, and one set of transitions out to PATROL or SUSPICIOUS or RETURNING.


> ### Pattern vs Problem
>
>
> **The pattern**: "nest a small FSM inside a state."


> **The problem**: the COMBAT cluster has its own internal logic (move-to-cover, decide-to-flank, decide-to-retreat) and shouldn't pollute the top level. Without hierarchy, the COMBAT logic shares space with the patrol logic, the suspicious logic, the returning logic, and a change to one spills into the others. With hierarchy, COMBAT is a black box at the top level; designers and engineers reason about it as a unit.


## 7.2 The two hard rules


HFSMs work cleanly only when two rules are observed. Both are easy to state and surprisingly easy to violate.


### Rule 1: Outer transitions trump inner


When the agent is in a substate (say, COMBAT.FLANK) and a top-level transition trigger fires (say, the squad-coordinator orders a general retreat, requiring a transition from COMBAT to RETURNING), the top-level transition wins. The substate doesn't get to "veto" the outer transition.


This rule exists because the outer FSM represents higher-priority decisions. If the top level says "we're falling back," every substate falls back regardless of whatever the substate was doing.


In code, this means: the top-level FSM evaluates its transitions *first*, before delegating to the superstate's internal FSM. If a top-level transition fires, it triggers the superstate's exit (which cascades, see Rule 2), then the agent moves to the new top-level state.


A consequence of Rule 1: **outer transitions are typically simpler and faster to evaluate than inner transitions**. The top-level FSM is checked every tick; the substate FSM is checked only if no top-level transition fired. This is also why the top-level FSM tends to have a small number of well-defined transitions; the substates handle the per-tick chatter.


### Rule 2: Exit actions cascade from inner to outer


When the agent transitions out of a superstate to a different top-level state, the exit actions must run in this order: innermost substate exit, parent superstate exit, then the new state's entry. If we're in COMBAT.FLANK and we transition to RETURNING, FLANK.exit() runs first, then COMBAT.exit(), then RETURNING.enter().


This rule exists because exit actions typically tear down resources allocated by entry actions. The substate's entry might have requested a pathfinder query; its exit cancels the query. The superstate's entry might have raised a squad alarm; its exit lowers the squad alarm. If we skip exit actions or run them out of order, the agent leaks state and the next state inherits inconsistent conditions.


In code, this means: the FSM driver, when handling a transition that escapes the current superstate, walks the hierarchy from innermost to outermost calling exit. The entry on the new state runs only after every relevant exit has run.


A common bug is to skip the superstate exit when the transition happens to stay "within" the superstate. The rule only applies when the transition crosses a hierarchy boundary; transitions among siblings inside a superstate are handled by the substate FSM and don't trigger the superstate's exit.


### Definition: The Two Hard Rules of HFSMs


1. **Outer transitions trump inner**: top-level FSM transitions are evaluated before substate FSM transitions; if a top-level trigger fires, it always wins.
2. **Exit actions cascade from inner to outer**: when leaving a superstate, every nested substate's exit runs first (innermost to outermost), then the superstate's exit, then the new state's entry.


In plain language, this means: top wins over bottom for decisions; bottom-to-top order for cleanup.


## 7.3 The Guard Captain's HFSM, written


The refactor from Chapter 6's flat FSM is mostly mechanical. Three changes:


1. The flat ALERT and RAID_RESPONSE states become substates inside a new COMBAT superstate.
2. The COMBAT superstate has its own entry, exit, and substate FSM driver.
3. The top-level FSM driver is updated to evaluate top-level transitions first, delegate to the substate FSM if no top-level transition fired, and cascade exits properly.


Here is the COMBAT superstate as a class:


```
class CombatSuperstate(FSMState):
    name = "COMBAT"

    def __init__(self, initial_target_pos):
        # The substate FSM lives inside the superstate.
        self.substate = EngageSubstate(target_pos=initial_target_pos)

    def enter(self, captain):
        # NOTE on signature: production code threads `world` explicitly through
        # entry/exit/update for testability (see Ch 2 §2.4 and Ch 6 §6.5 for
        # the canonical signature `enter(self, captain, world)`). This chapter's
        # listings use an implicit `world` reference for brevity; treat it as
        # shorthand for "the world reference the FSM driver passed in."
        captain.set_animation_intent("alert")
        captain.movement_speed = captain.base_speed * 1.4
        captain.last_mode_change = world_time()
        if world.squad_alert_level[captain.squad_id] &#x3C; 1.0:
            world.squad_alert_level[captain.squad_id] = 1.0
        play_audio(captain, "alert_call")
        # Initialize the substate.
        self.substate.enter(captain)

    def update(self, captain, percept) -> 'FSMState | None':
        # Rule 1: top-level transitions trump inner transitions.
        # Top-level transitions out of COMBAT — checked first, before the substate.
        target = high_conf_target(percept)
        sustained_calm = (
            world_time() - self.substate.last_target_seen_time >= 15.0 and
            world_time() - self.substate.last_squad_alert_above_03_time >= 15.0
        )
        if sustained_calm and target is None and percept.squad_alert &#x3C; 0.3:
            return PatrolState()

        # Delegate to substate FSM.
        next_sub = self.substate.update(captain, percept)
        if next_sub is not None:
            self.substate.exit(captain)
            self.substate = next_sub
            self.substate.enter(captain)
        return None   # stay in COMBAT superstate

    def exit(self, captain):
        # Rule 2: cascade exits innermost-first.
        self.substate.exit(captain)
        # Now the superstate's own cleanup.
        # (no specific superstate cleanup beyond what substates handled)

    def action(self, captain, percept):
        return self.substate.action(captain, percept)
```


And the three substates, abbreviated:


```
class EngageSubstate(FSMState):
    name = "COMBAT.ENGAGE"

    def __init__(self, target_pos):
        self.target_pos = target_pos
        self.last_target_seen_time = world_time()
        self.last_squad_alert_above_03_time = world_time()
        self.shots_fired_this_engage = 0

    def enter(self, captain):
        play_audio(captain, "engaging_target")

    def update(self, captain, percept):
        target = high_conf_target(percept)
        if target is not None:
            self.target_pos = target.position
            self.last_target_seen_time = world_time()
        if percept.squad_alert >= 0.3:
            self.last_squad_alert_above_03_time = world_time()

        # If outnumbered (squad-coordinator-supplied flag), retreat.
        if captain.is_outnumbered:
            return RetreatSubstate()
        # If flanker role assigned by coordinator, transition to FLANK.
        if captain.raid_role == Role.FLANKER:
            return FlankSubstate()
        return None

    def exit(self, captain):
        # Cleanup: no pending pathfinder request to cancel.
        pass

    def action(self, captain, percept):
        return Action.ENGAGE(self.target_pos)


class FlankSubstate(FSMState):
    name = "COMBAT.FLANK"

    def __init__(self):
        self.flank_position = None
        self.last_target_seen_time = world_time()
        self.last_squad_alert_above_03_time = world_time()

    def enter(self, captain):
        # Query the tactical-position system for a flanking position.
        self.flank_position = query_flanking_position(captain, captain.target_pos)
        captain.path = world.pathfinder.request_path(
            captain.position, self.flank_position, urgency="combat"
        )
        play_audio(captain, "moving_to_flank")

    def update(self, captain, percept):
        # Inherit calm-detection from EngageSubstate's tracking idiom.
        target = high_conf_target(percept)
        if target is not None:
            self.last_target_seen_time = world_time()
        if percept.squad_alert >= 0.3:
            self.last_squad_alert_above_03_time = world_time()

        # Arrived at flanking position? Return to ENGAGE.
        if distance(captain.position, self.flank_position) &#x3C; 1.0:
            return EngageSubstate(target_pos=captain.target_pos)
        # Coordinator pulled the flank role? Return to ENGAGE.
        if captain.raid_role != Role.FLANKER:
            return EngageSubstate(target_pos=captain.target_pos)
        return None

    def exit(self, captain):
        # Cancel the path if we're abandoning it.
        pass

    def action(self, captain, percept):
        return Action.MOVE_TO(self.flank_position)


class RetreatSubstate(FSMState):
    name = "COMBAT.RETREAT"

    def __init__(self):
        self.retreat_position = None
        self.last_target_seen_time = world_time()
        self.last_squad_alert_above_03_time = world_time()

    def enter(self, captain):
        self.retreat_position = query_retreat_position(captain)
        captain.path = world.pathfinder.request_path(
            captain.position, self.retreat_position, urgency="urgent"
        )
        play_audio(captain, "falling_back")

    def update(self, captain, percept):
        target = high_conf_target(percept)
        if target is not None:
            self.last_target_seen_time = world_time()
        if percept.squad_alert >= 0.3:
            self.last_squad_alert_above_03_time = world_time()

        if distance(captain.position, self.retreat_position) &#x3C; 1.0:
            # Arrived at retreat position; do we re-engage or stay safe?
            if not captain.is_outnumbered:
                return EngageSubstate(target_pos=captain.target_pos)
        return None

    def exit(self, captain):
        pass

    def action(self, captain, percept):
        return Action.MOVE_TO(self.retreat_position)
```


And the top-level FSM driver, updated for Rule 1 and Rule 2:


```
def fsm_step(captain, percept, world):
    # Evaluate top-level transitions first (Rule 1).
    next_state = captain.fsm_state.update(captain, percept)
    if next_state is not None:
        # Cascade exits (Rule 2): the current state's exit handles any nested cleanup.
        captain.fsm_state.exit(captain)
        captain.fsm_state = next_state
        captain.fsm_state.enter(captain)
        captain.mode = Mode[next_state.name.split('.')[0]]   # top-level mode name
    return captain.fsm_state.action(captain, percept)
```


The driver is essentially unchanged from Chapter 6's. The hierarchy is implemented entirely *inside* the superstate, which is a deliberate choice: the FSM-driver layer doesn't need to know whether a state is flat or hierarchical. It just calls `update`, gets back either `None` or a next-state, and dispatches accordingly. The superstate's own `update` method handles inner FSM bookkeeping internally.


This is the canonical HFSM pattern. The "hierarchy" is in the data structure, not in the driver code.


### Common Misconception


Worth flagging: HFSMs are sometimes imagined as "FSMs of FSMs of FSMs" with arbitrary nesting depth, the assumption being that deeper nesting is better organization. In our experience, two or three levels of nesting is the practical maximum for shipped AAA NPCs; past that the cognitive load of "which superstate am I in, what substate, what sub-substate?" defeats the readability the HFSM was supposed to provide. Behavior trees (Chapter 8) handle arbitrary nesting more gracefully because each BT node is uniform in interface. HFSMs work best as two-layer hierarchies, one parent FSM with a handful of superstates, each containing a small internal FSM. If you find yourself wanting three or four nesting levels, that's a strong signal to switch to BTs.


## 7.4 Worked example: how a transition flows


To make Rules 1 and 2 concrete, walk through one tick where the Captain is in COMBAT.FLANK and a top-level transition fires.


Setup: Captain is in COMBAT.FLANK, moving to a flanking position. The substate's `flank_position` is set; the substate's last_target_seen_time was 8 seconds ago; the substate's last_squad_alert_above_03_time was 12 seconds ago. The squad has all gone calm: percept.squad_alert is 0.1 this tick.


Step 1: top-level FSM driver calls `captain.fsm_state.update(captain, percept)`. The fsm_state is the COMBAT superstate.


Step 2: COMBAT's update first checks the top-level "sustained_calm" condition: `(world_time() - 8 >= 15.0)` is False (only 8 seconds since target seen). So sustained_calm is False; no top-level transition fires. Good, top-level conditions haven't yet been met. The substate runs.


Step 3: COMBAT's update calls `self.substate.update(captain, percept)` for the FLANK substate. The FLANK substate checks its own transitions: target not visible, raid_role still FLANKER, hasn't arrived yet. Returns `None`. COMBAT returns `None`.


Step 4: top-level FSM driver sees `None`; calls `captain.fsm_state.action(captain, percept)`. COMBAT's action delegates to FLANK's action, which returns `Action.MOVE_TO(flank_position)`. Captain continues moving.


Now suppose 8 seconds later (and the Captain has not reached the flank position because of pathing complications), the situation has truly gone calm: `last_target_seen_time` is now 16 seconds ago, `last_squad_alert_above_03_time` is 20 seconds ago, squad_alert is 0.0. The transition fires on the next tick:


Step A: top-level FSM driver calls `captain.fsm_state.update(captain, percept)`.


Step B: COMBAT's update checks sustained_calm. Both clauses true. `target` is None. `percept.squad_alert &#x3C; 0.3`. The top-level transition fires: COMBAT returns `PatrolState()`. Rule 1 in action: the substate's update isn't even consulted.


Step C: top-level FSM driver sees `PatrolState` returned. Calls `captain.fsm_state.exit(captain)`. COMBAT's exit runs `self.substate.exit(captain)` first (Rule 2: innermost first). FLANK's exit runs, cleaning up any pending pathfinder cancellation. Then COMBAT's exit cleanup runs (none specific in our code, but if there were superstate-level cleanup, it would run here).


Step D: top-level driver runs `PatrolState.enter(captain)`. Captain's animation flips to patrol, movement_speed resets, last_mode_change updated.


Step E: top-level driver returns `PatrolState.action(captain, percept)` — `Action.PATROL_STEP()`.


End of tick: captain is now in PATROL. The HFSM has cleanly torn down both the substate and the superstate before entering the new state, in the correct order. Rule 1 ensured the top-level decision won over the in-progress flank; Rule 2 ensured cleanup was orderly.


## 7.5 Why the HFSM is one step on a longer road


The HFSM solves the *specific* problem of "I have a cluster of related substates and want to treat them as a unit." For the Guard Captain's COMBAT cluster, this is enough. The pattern ships.


It does *not* solve the more general problem of:


- Behaviors that have complex priorities and fallbacks across many top-level concerns simultaneously.
- Behaviors that need to be authored compositionally by designers using a graphical tool.
- Behaviors that need to interrupt, resume, and re-prioritize fluidly during execution.


For these problems, behavior trees (Chapter 8) are the next escalation. The HFSM stays a useful tool — many shipped behavior-tree systems still use HFSMs for individual leaf behaviors (a BT leaf that's itself a small HFSM is common). But the top-level decision pattern moves from HFSM to BT once the priority-and-fallback complexity grows past a handful of cases.


Chapter 8 takes this step. Chapter 10's six-question diagnostic will give a precise rule for when to take it.


## 7.6 What Shipped Games Actually Do


HFSMs are the half-step between flat FSMs and behavior trees. A few citable examples and a broad observation.


**StarCraft and the RTS lineage**, covering Blizzard's *StarCraft* (1998) and *StarCraft II* (2010). RTS unit AI has historically been described — in interview, postmortem, and dev-talk form — as HFSM-driven at the per-unit decision layer: top-level states like IDLE, MOVING, ATTACKING, with each cluster having internal substates (ATTACKING.PURSUE, ATTACKING.ENGAGE, ATTACKING.SPECIAL_ABILITY). The structural choice reflects the genre's combinatorics: hundreds of units onscreen, each needing simple-but-readable decision logic, where the substate grouping makes the per-unit state navigable. The precise architectural disclosures from Blizzard are sparser than Halo's — Bob Fitch's GDC talks on the WoW AI evolution (e.g., "The Continuing Evolution of World of Warcraft," GDC 2010) are the closest to a canonical citation; for the StarCraft lineage proper, the public record is mostly indirect (third-party reconstructions, modder analyses, and brief mentions in Blizzard postmortems).


**Halo's per-leaf behavior FSMs** are the second canonical use. The BT supervisor (Chapter 8) is the top layer; inside a BT leaf like "take cover," an HFSM handles move-to-cover → settle-in → peek-out → fire-from-cover as a small internal state machine. The HFSM thus lives at leaf scale rather than supervisor scale. Chapter 10 names this layered hybrid pattern formally.


**Animation state machines**. Almost every modern game engine ships an animation state machine (sometimes called "anim graph") that is hierarchical by design — a "movement" superstate containing walk/run/sprint substates, an "action" superstate containing aim/fire/reload substates, and so on. Animation HFSMs are so widespread they're invisible; engineers use them every day without thinking of them as "AI." But they are: the animation HFSM is the most-shipped HFSM-like structure in game development.


The broad observation: HFSMs are the natural FSM extension, and they appear at every layer of every shipped game's NPC stack. The fact that they've been largely supplanted at the *combat-AI supervisor* layer by behavior trees doesn't mean they've gone away. They've moved to leaf execution, animation state, and per-system bookkeeping. The engineer who can reach for an HFSM when a flat FSM is straining and reach for a BT when an HFSM is straining will ship most NPCs well.


## 7.7 Exercises


### Concept Check


**Q1.** Define a **hierarchical FSM** and identify the role of a **superstate** vs a **substate** in the Guard Captain's HFSM.


Hint
See §7.1. The HFSM nests one FSM inside a state of another. Match the structural pieces to the Captain's COMBAT cluster.


**Answer:** A hierarchical FSM is an FSM in which one or more states are themselves FSMs. A **superstate** is a state in the parent FSM that contains an internal FSM (its **substates**). When the parent FSM enters the superstate, the substate FSM is initialized to its own start state; when the parent exits the superstate, the substate FSM stops. For the Guard Captain: COMBAT is the superstate; ENGAGE, FLANK, and RETREAT are its substates. At the top level, the Captain's FSM transitions among PATROL, SUSPICIOUS, COMBAT, RETURNING; from the parent's view, COMBAT is one state with one entry and one exit. Inside COMBAT, an internal FSM transitions among ENGAGE / FLANK / RETREAT based on raid-role assignment and outnumbered status.


**Q2.** State the **two hard rules of HFSMs** and explain in one sentence what bug each rule prevents.


Hint
The rules are in §7.2. Each rule addresses a specific consequence of letting the substate or superstate operate independently.


**Answer:** **Rule 1: Outer transitions trump inner.** Top-level FSM transitions are evaluated before substate FSM transitions; a top-level trigger always wins. This rule prevents the bug where a substate "holds onto" the agent during a higher-priority decision (e.g., the FLANK substate continuing to execute even after the squad has been ordered to retreat). Without Rule 1, top-level decisions could be silently overridden by stuck substates. **Rule 2: Exit actions cascade from inner to outer.** When leaving a superstate, every nested substate's exit runs first (innermost to outermost), then the superstate's exit, then the new state's entry. This rule prevents the bug where substate-allocated resources (pathfinder queries, animation state, timers) leak across transitions because the substate's exit didn't run, leaving the next state with inconsistent leftover state from the previous substate.


**Q3.** Why does the chapter recommend two or three nesting levels as the practical maximum for HFSMs, and what is the standard escalation past that?


Hint
See §7.3 Common Misconception. The reason is cognitive, not technical.


**Answer:** Two or three nesting levels is the practical maximum because past that the cognitive load of "which superstate am I in, what substate, what sub-substate?" defeats the readability the HFSM was supposed to provide. The HFSM's value lies in making the structure navigable; deep nesting reintroduces the unreadability that motivated the refactor from flat FSM in the first place. The standard escalation past two or three levels is **behavior trees** (Chapter 8), which handle arbitrary nesting more gracefully because each BT node has a uniform interface (every node returns SUCCESS / FAILURE / RUNNING) and the composition rules are syntactic rather than semantic. HFSMs work best as two-layer hierarchies: one parent FSM with a handful of superstates, each containing a small internal FSM.


### Application Problems


**Q1.** *Pattern selection.* Suppose you're designing a delivery-drone NPC for a logistics simulation. The drone has these behaviors: IDLE_AT_BASE, OUTBOUND (substates: TAKE_OFF, FLY_TO_DESTINATION, LAND_AT_DESTINATION), DELIVERING (substates: HAND_OFF_PACKAGE, WAIT_FOR_SIGNATURE), RETURN (substates: TAKE_OFF, FLY_TO_BASE, LAND_AT_BASE), and ERROR (substates: SIGNAL_OPERATOR, AUTO_LAND_SAFE). State whether a flat FSM, an HFSM, or a BT is the right top-level pattern, and justify your choice using the §7.3 nesting guidance.


Hint
Count the top-level states and the substate complexity. Where does this map on the FSM → HFSM → BT escalation?


**Answer:** **HFSM is the right pattern.** Justification using the §7.3 guidance:


The drone has five top-level states (IDLE_AT_BASE, OUTBOUND, DELIVERING, RETURN, ERROR), each with a small number of substates (2-3 each). This is exactly the "two-layer hierarchy" sweet spot for HFSMs: a handful of superstates, each containing a small internal FSM, no further nesting required. The substate transitions within each superstate are sequential and well-defined (TAKE_OFF → FLY → LAND, etc.) and don't require the priority-and-fallback complexity that BTs are designed for.


A flat FSM would work but would have ~13 states and many redundant transitions (every state needs a transition to ERROR.AUTO_LAND_SAFE on critical failure; with an HFSM, this is one top-level transition from any superstate to ERROR). A BT would be overkill: the drone's behavior is linear within each phase, with no need for the BT's selector-fallback machinery. The HFSM hits the structural sweet spot.


The implementation would have OUTBOUND, DELIVERING, RETURN, and ERROR as superstates. The substates inside each superstate are FSM-internal. The top-level FSM transitions are: IDLE → OUTBOUND on dispatch order; OUTBOUND → DELIVERING on arrival; DELIVERING → RETURN on signature; RETURN → IDLE on landing; and the global transition: any-superstate → ERROR on critical failure. Rule 2 ensures that an in-flight transition to ERROR cleans up TAKE_OFF state correctly. This is canonical HFSM territory.


**Q2.** *Apply to the Guard Captain.* Walk through what happens when the Captain is in COMBAT.RETREAT (moving to a retreat position, hasn't arrived yet) and a high-confidence target appears at point-blank range (visible in his vision cone). What's the correct behavior, and which rule of HFSMs determines that behavior?


Hint
The current ALERT exit conditions, the substate's internal logic, and Rule 1 all interact. Trace through them in order.


**Answer:** Trace:


Step 1: top-level FSM driver calls `CombatSuperstate.update(captain, percept)`.


Step 2: COMBAT's update first checks the top-level "sustained_calm" exit condition. A target IS visible (high-confidence), so `target is not None`. The condition `target is None` fails; sustained_calm exit is blocked. No top-level transition fires *out* of COMBAT.


Step 3: COMBAT delegates to the RETREAT substate's update. The RETREAT substate has no transition to handle "target appeared at point-blank" — its only exit is "arrived at retreat position and not outnumbered → re-engage." So RETREAT's update returns `None`. The Captain continues moving toward the retreat position, even though a target is right in front of him.


The Captain's behavior: he keeps moving toward the retreat position. This is **wrong on the design** — he should respond to the immediate target. The bug is that the substate FSM doesn't have a transition for this case.


**Which rule of HFSMs determines this**: Rule 1 alone doesn't fire because no top-level transition is configured for "target appeared at point-blank." The behavior is correct *with respect to the rules* but wrong *with respect to the design*. The fix is to add a transition: either at the substate level (RETREAT → ENGAGE on point-blank target, overriding the retreat decision), or at the superstate level (top-level transition to re-enter a fresh COMBAT.ENGAGE substate when a high-confidence target is at short range — this would be Rule 1 working as intended).


The *better* design choice depends on what the design wants: if a retreating captain who suddenly sees a target should always re-engage, the substate-level transition is right. If only certain target conditions should interrupt a retreat, the superstate-level transition is right. Either way, the HFSM exposes this design decision cleanly: the missing transition is the bug, and adding it at the appropriate layer is the fix. A flat FSM would have made this fix harder to localize; the HFSM makes the place to add the transition obvious.


The deeper lesson: Rules 1 and 2 are *correctness* rules, not *design* rules. They tell you how the FSM behaves given its transitions; they don't tell you whether the transitions are designed well. Designing the right set of transitions remains the job of the AI lead.


### Think Deeper


**Q1.** The chapter argues that animation state machines (anim graphs) are HFSMs in disguise and have been shipping in every modern game engine for years. If this is true, why do many engineers still treat the AI HFSM and the animation HFSM as separate systems with separate authoring tools? What would a unified HFSM-authoring tool look like, and what are the tradeoffs of building one?


**Discussion:** This is a real engineering question and one that several studios have invested in (some successfully, most leaving the systems separate).


The reason the two are usually separate is that the *concerns* are different even when the *structure* is similar. The AI HFSM is about intent: what is the NPC trying to do? The animation HFSM is about presentation: which animation clip plays and how does it blend with neighbors? Authoring an AI state involves specifying decision logic; authoring an animation state involves selecting clips, blend curves, and event hooks. The skill sets are different (designer/programmer vs animator), the tools are different (text/code editors vs visual blend graphs), and the iteration speeds are different (AI iterates in seconds, animation iterates in artist-pass-day units).


A unified HFSM-authoring tool would, in principle, let designers see and edit both the intent layer and the animation layer in one diagram, with the AI state mapping cleanly to the animation state in a 1:1 or 1:N relationship. This would let designers see when a "take cover" AI state has 8 animation substates and reason about cover-take animation pacing in the same view as the AI logic.


**Tradeoffs of building one:**


Pros: cleaner mental model; designers see the full NPC behavior at once; bugs that span both systems (the AI says "fire" but the animation system has no fire clip for this stance) become visible during authoring rather than at runtime.


Cons: the tool has to handle two very different domain models. Animation has timing, blending, IK, root motion, and event hooks; AI has decision logic, transitions, blackboards. Cramming them into one tool typically means the tool is mediocre at both — animators find the animation editing inferior to their dedicated tool, AI engineers find the logic editing inferior to their dedicated tool. The result is a unified tool that satisfies nobody.


The middle ground that has shipped at some studios: the two systems remain separate authoring-wise but share a state-naming convention and a debug visualization. The AI HFSM and the animation HFSM both write to the same debug log; the runtime tooling shows side-by-side which AI state is active and which animation state is active. Bugs that span the two become visible at runtime even though authoring stays specialized. In our experience, this is the right tradeoff for most studios: respect that animators and AI engineers have different fluency, but invest in cross-system debugging so the integration is visible.


A useful follow-up question for anyone designing a tool like this: ask the animators on your team how they'd want to author. Their answer will be very different from how the AI engineers would want to author, and the right tool design is probably the one that defers to the more constrained discipline (usually animation, whose iteration speed and asset count make tool quality more painful when degraded).


**Q2.** Rule 1 says "outer transitions trump inner," meaning top-level decisions override in-progress substate work. But this is sometimes wrong on the design — the substate may have been doing something important (e.g., almost-complete reload of a weapon) that the top-level transition shouldn't interrupt. Suggest a way to "soften" Rule 1 for specific transitions without throwing out the principle.


**Discussion:** This is a real production tension and a few approaches have shipped.


**Approach A: substate "uninterruptible" flags.** The substate exposes a boolean `is_uninterruptible()` that the superstate checks before allowing a top-level transition. If the substate says it's uninterruptible (currently in mid-reload, for example), the superstate suppresses outgoing top-level transitions until the substate is ready. This is the simplest approach and ships in many games. The cost is that it requires the superstate's update to be substate-aware (it needs to call the substate's method before deciding), which is a minor violation of the clean separation that Rule 1 was meant to enforce.


**Approach B: deferred transitions.** When a top-level transition would fire but the substate is uninterruptible, the transition is recorded as "pending" and applied as soon as the substate is interruptible. This delays the transition until a safe moment. Cost: the agent might keep being shot at while finishing a reload, which can read as "frozen NPC" if the deferral takes too long.


**Approach C: transition priorities.** Each top-level transition has a priority level (e.g., "general retreat" = priority 2, "squad-leader-died-panic" = priority 10). The substate's "uninterruptible" status only applies to transitions below a certain priority threshold. A retreat order can be deferred to finish a reload; a panic-flee from a one-shot-kill threat cannot be deferred. Cost: priority systems require careful design and can themselves become unreadable.


**Approach D: substate cooperative checkpoints.** The substate periodically (e.g., once per second, or at natural "safe points" in its execution) reports "I'm at a checkpoint, you can interrupt me now." The superstate's transition logic waits for the next checkpoint. This is Approach B with smarter timing.


In production, Approach A + Approach C is a common combination: substates flag themselves uninterruptible during specific atomic operations, and the priority of the incoming transition determines whether to honor the flag. The Guard Captain in this book uses pure Rule 1 (no uninterruptible substates) because his current behaviors don't have atomic operations that would suffer from interruption. When we add reload-during-combat in Chapter 10's diagnostic discussion, we'll revisit this question and consider Approach A.


The deeper principle: **Rule 1 is right by default**. Higher-priority decisions should win. The soften-Rule-1 mechanisms are exceptions for specific cases where the cost of interruption is real (lost reload progress, broken animation chain, leaked resources). Apply them sparingly and always with a clear rationale; the default behavior of an HFSM should be Rule 1, and the exceptions should be documented.


## Chapter Summary


A **hierarchical finite state machine (HFSM)** is an FSM in which one or more states are themselves FSMs. A **superstate** is a top-level state containing an internal FSM; its **substates** are the internal FSM's states. The structural change is small; the readability gain is large. HFSMs are the standard refactor when a flat FSM grows past comprehension.


The Guard Captain's HFSM keeps PATROL, SUSPICIOUS, RETURNING at the top level and refactors the ALERT + RAID_RESPONSE cluster from Chapter 6 into a single COMBAT superstate with three substates: ENGAGE, FLANK, RETREAT. The top-level transitions among the four superstates are simple and well-defined; the COMBAT internal transitions handle the in-combat complexity without polluting the top level.


The **two hard rules of HFSMs** are: (1) outer transitions trump inner — top-level transitions are evaluated first and always win when they fire; (2) exit actions cascade from inner to outer — when leaving a superstate, every nested substate's exit runs first, then the superstate's exit, then the new state's entry. Rule 1 prevents stuck-substate bugs; Rule 2 prevents resource-leak bugs.


The HFSM driver code is essentially unchanged from a flat FSM driver. The hierarchy lives in the state data structure, not in the driver. The superstate's `update` method handles the internal FSM bookkeeping; the top-level driver just calls `update`, gets back a next-state or None, and dispatches accordingly.


HFSMs are the natural next step past flat FSMs, but they have practical limits: two or three nesting levels is the comprehension ceiling. Past that, behavior trees (Chapter 8) handle arbitrary nesting more gracefully because each BT node has a uniform interface. The HFSM stays useful at leaf scale (BT leaves that are themselves HFSMs are common) and in animation systems, but its role as a *supervisor* tends to give way to BTs in modern AAA combat AI.


Three shipped uses anchor the chapter: RTS unit AI (StarCraft and its lineage) shipping HFSMs at the per-unit decision layer; Halo's per-leaf behavior HFSMs underneath the BT supervisor; and animation state machines as ubiquitous, invisible HFSMs. The pattern is shipped everywhere; recognizing it across the layers is part of becoming fluent in game AI.


Chapter 8 takes the next step: the behavior tree. We'll see why BTs handle priority-and-fallback complexity better than HFSMs, how the SUCCESS / FAILURE / RUNNING return-code discipline produces clean compositional behavior, and how the Guard Captain's HFSM becomes a behavior tree without losing any of its structure. Chapter 9 then adds the blackboard as the BT's memory layer, and Chapter 10 will give the FSM-vs-HFSM-vs-BT-vs-hybrid diagnostic that lets you pick correctly for any new NPC.


## Further reading


- Various Blizzard RTS dev talks (StarCraft, StarCraft II) — RTS unit AI patterns at scale, including HFSM-driven unit behaviors.
- Damian Isla, GDC 2005 — HFSMs at BT leaves in Halo 2's combat AI.
- Unreal Engine animation graph documentation, Unity Mecanim documentation — the most-shipped HFSM-like structures in modern game development (animation state machines).
- David Harel, "Statecharts: A Visual Formalism for Complex Systems" (Science of Computer Programming, 1987) — the academic source for hierarchical state machines.


---

© Socratopia — socratopia.app← PreviousThe Finite State MachineNext →Behavior Trees•*Two or three nesting levels is the comprehension ceiling — past that, even Halo 2 demoted HFSMs to BT leaves. Want to climb to the behavior tree with me in Chapter 8 and rewrite the Captain's COMBAT cluster?

Download FreeSocratopia · No reading required · No language barrier

---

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

---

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

---

# Chapter 10: FSM vs Behavior Tree vs Hybrid


You have an NPC to design. You know the believability target. You have a calibration matrix. You have a sketch of the state struct. Now you need to pick the decision-layer pattern.


Four chapters ago we wrote a flat FSM (Chapter 6). Three chapters ago we hierarchized it (Chapter 7). Two chapters ago we refactored it into a behavior tree (Chapter 8). Last chapter we added a blackboard (Chapter 9). All four patterns are sitting on the table. Which one do you ship?


This chapter is the diagnostic. By the end you will have a six-question check that an AI lead can run against any new NPC requirement, with a defensible answer for FSM vs HFSM vs BT vs hybrid. We will run the diagnostic against the Guard Captain explicitly and commit to his shipping architecture. We will also name the **hybrid patterns** that real shipped games use, because the diagnostic almost always ends "use the hybrid" and you need to know which hybrid.


## 10.1 The six-question diagnostic


Six questions. Answer them honestly for the NPC you are designing. The answers map to a recommended pattern.


### Question 1: How many distinct top-level intent modes does the NPC have?


Count the high-level modes. PATROL, SUSPICIOUS, COMBAT, RETURNING is four. IDLE, OUTBOUND, DELIVERING, RETURN, ERROR (the delivery drone from Chapter 7) is five. A Sims-style NPC with EATING, SLEEPING, WORKING, SOCIALIZING, BATHING, COOKING, READING, ... can be 10-20.


The thresholds:


- **1-3 modes**: an FSM is unambiguously right. Anything more elaborate is over-engineering.
- **4-8 modes**: an FSM or HFSM is appropriate. Lean HFSM if any of the modes have substructure.
- **9-15 modes**: HFSM or BT. The flat FSM is straining; pick HFSM if the modes cluster naturally into a few superstates, BT otherwise.
- **16+ modes**: BT (with HFSM or FSM at the leaves). The mode count alone forces the BT.


### Question 2: How deep is the behavior nesting?


Behavior nesting is "behaviors that contain behaviors that contain behaviors." If your most complex behavior is COMBAT.FLANK.MOVE_TO_POSITION, that's three levels. If it's just COMBAT.ENGAGE, that's two.


- **1 level (flat)**: FSM ships.
- **2 levels (one nesting)**: HFSM or BT, either works.
- **3 levels**: BT strongly preferred. HFSM possible but mentally taxing.
- **4+ levels**: BT essentially required. HFSMs at this depth are unmaintainable.


### Question 3: How much priority-and-fallback complexity is there?


How often does the design intent take the form "try X; if X doesn't work, try Y; if Y doesn't work, try Z"? Count distinct fallback chains.


- **0-2 fallback chains, 2-3 alternatives each**: FSM handles this with transition priority.
- **3-10 fallback chains, or chains with 4+ alternatives**: BT, because selector is the right primitive.
- **10+ fallback chains**: BT essentially required.


### Question 4: How dynamic is the priority structure?


Are the priorities among behaviors fixed at design time, or do they change in response to game events? E.g., "normally combat is priority 1, but if the player has the protective shield powerup, combat drops to priority 4."


- **Static priorities**: FSM or BT, both handle this fine.
- **Dynamic priorities**: BT, because the tree can be modified at runtime more cleanly than FSM transition tables.
- **Per-NPC-instance priority tuning (each guard has slightly different priorities)**: BT with blackboard-driven priority modifiers.


### Question 5: How much designer-direct authoring is required?


Will designers (not engineers) author or modify the NPC behavior? In what tool?


- **Engineers only, source code**: FSM (Style A or C) works. BT works too.
- **Designers, via spreadsheet or data file**: FSM (Style B, table-based) is cleaner; BT works if there's a visual editor.
- **Designers, via visual node editor**: BT essentially required. The visual node editor is the BT's natural authoring interface.


### Question 6: How constrained is the runtime budget?


How many microseconds per tick does the NPC have, and how many NPCs run simultaneously?


- **Tight budget, hundreds of NPCs (RTS, large-crowd games)**: FSM. The per-tick cost of FSM is the lowest of the three patterns.
- **Moderate budget, dozens of NPCs (typical AAA shooter, RPG)**: any pattern works.
- **Generous budget, handful of NPCs (boss fights, key set-pieces)**: BT for the supervisor, FSM at the leaves.


### The diagnostic verdict


Aggregate the answers. If three or more questions point to BT, ship a BT. If three or more point to FSM, ship an FSM. If the answers split between FSM-friendly questions (1, 6 favor FSM) and BT-friendly questions (3, 4, 5 favor BT), the answer is **hybrid** — FSM at the leaf-behavior layer, BT at the supervisor. We'll cover hybrids in §10.3.


In practice, almost every shipped AAA combatant NPC ends in "hybrid." The diagnostic is most useful for the *border cases*: NPCs with moderate complexity where either FSM or BT could work and you want a principled answer.


> ### Pattern vs Problem
>
>
> **The pattern**: "compare FSM, HFSM, BT on six axes."


> **The problem**: production decisions need defensible answers, not gut calls. An AI lead picking a pattern based on "I like BTs" or "we've always used FSMs" is making an unprincipled choice that may not survive the next milestone. The six-question diagnostic provides a checklist that surfaces the real tradeoffs and produces a defensible answer the team can review.


## 10.2 The Guard Captain, scored


Let's run the diagnostic on the Guard Captain.


**Q1 (top-level modes)**: PATROL, SUSPICIOUS, COMBAT (with substructure), RETURNING. Four modes, with one having internal complexity. → 4-8 range, HFSM or BT.


**Q2 (nesting depth)**: At maximum, COMBAT → FLANK substate → move-to-position action. Three levels. → BT strongly preferred.


**Q3 (priority-and-fallback complexity)**: The combat subtree has retreat/flank/engage as a priority fallback. The investigate behavior has "if no LKP, look around" as a fallback. The version 2.0 requirement from Chapter 8 (cover, retreat-to-door, regroup, hold) adds another four-level fallback chain. → 3+ fallback chains, BT.


**Q4 (dynamic priorities)**: Priorities are mostly static. The squad coordinator can assign roles dynamically (changing the FLANK substate to ENGAGE based on raid role), but the top-level priorities (combat > investigate > return-home > patrol) don't change at runtime. → Mostly static; either pattern works.


**Q5 (designer authoring)**: The Guard Captain's behaviors need to be tunable by designers. The exact transition thresholds (suspicion thresholds, dwell times) are tuned in playtest; the tree's priority structure may also need designer attention. → designer-direct authoring → BT with visual editor.


**Q6 (runtime budget)**: 20 Captains in the level, ~150 μs per tick. Moderate budget; any pattern works.


**Verdict**: 4 of 6 questions favor BT (Q1, Q2, Q3, Q5). Q4 and Q6 are neutral. The clear answer is **BT with blackboard, with FSM at the leaf behaviors**. This is the hybrid pattern §10.3 will describe, and it is what the Guard Captain ships.


The BT in Chapter 8 (with the blackboard from Chapter 9) is the right architecture. The FSM in Chapter 6 was a useful stepping-stone but the diagnostic confirms it isn't the right shipping choice for an NPC of the Captain's complexity. The HFSM in Chapter 7 is closer but still loses on Q2 (nesting depth) and Q5 (designer authoring).


## 10.3 The hybrid patterns


When the diagnostic ends "hybrid," there are three named hybrid patterns. Most shipped AAA combat AI uses one of them.


### Hybrid A: BT-of-FSMs


**Top layer**: behavior tree (supervisor). **Leaf actions**: small FSMs that execute individual behaviors.


The BT handles priority-and-fallback, designer-direct authoring, and dynamic priorities. The FSMs handle per-behavior execution: "take cover" is a leaf in the BT, and inside the leaf is a small FSM (MOVE_TO_COVER → SETTLE → PEEK → FIRE → PEEK_OUT → ... → DISENGAGE).


This is **the most common hybrid in shipped AAA combat AI**. Halo, Far Cry, Crysis, and most BT-driven games use it.


Pros: BT's structural clarity at the top; FSM's tight execution semantics at the leaves; each layer's strengths play to type.


Cons: two patterns to maintain; engineers have to know both; debug tooling has to span both.


The Guard Captain ships this. The BT is the supervisor; the BT's leaves include actions like "engage target" which are themselves small FSMs (AIM → FIRE → POSITION_ADJUST → REPEAT, plus DEFEND_AGAINST_RETURN_FIRE).


### Hybrid B: FSM-of-BTs


**Top layer**: FSM with a small number of top-level modes. **Each top-level mode contains**: a behavior tree as the per-mode supervisor.


This is the *inverse* of Hybrid A and is much less common. It's used when the top-level mode distinction is more important than the per-mode behavior complexity: a vehicle AI with modes IDLE / PATROLLING / PURSUIT / ESCAPE, where each mode has rich behavior but the modes themselves are cleanly distinct and rarely interact.


Pros: clearer top-level mode separation; modes can be reasoned about independently.


Cons: less compositional than Hybrid A; the BTs within each mode can grow without bound and you've reintroduced the BT-vs-FSM question at one level down.


### Hybrid C: HFSM-with-BT-decorations


**Top layer**: HFSM. **One or two superstates**: replaced with mini-BTs to handle internal complexity.


Used when most of the NPC's modes are FSM-natural (clean state transitions, no priority complexity) but one or two modes (typically COMBAT) need BT-style priority-and-fallback.


Pros: minimal BT footprint; rest of the NPC stays simple FSM/HFSM.


Cons: still has the HFSM's nesting limitations; awkward to scale the BT portion.


The Guard Captain could be expressed as Hybrid C (HFSM for PATROL / SUSPICIOUS / RETURNING with a BT mini-tree replacing the COMBAT superstate). This is sometimes done in practice. The §10.2 diagnostic favored Hybrid A because the COMBAT subtree is large enough and the version 2.0 requirements complex enough that a full BT supervisor is justified.


### Definition: The Three Hybrid Patterns


1. **BT-of-FSMs (Hybrid A)**: BT supervisor over FSM leaf-behaviors. Most common in shipped AAA combat AI.
2. **FSM-of-BTs (Hybrid B)**: FSM top-level with BT inside each top-level mode. Less common; used when top-level mode distinction dominates.
3. **HFSM-with-BT-decorations (Hybrid C)**: HFSM most of the way, with BT replacing one or two complex superstates. Intermediate-complexity NPCs.


In plain language, this means: most shipped game AI is a layered combination of FSMs and BTs, not a pure form of either. The diagnostic ends in a hybrid for most non-trivial NPCs.


## 10.4 When the diagnostic disagrees with team familiarity


A real-world consideration: the diagnostic produces an *architecturally* correct answer, but production teams have skills, tools, and momentum that may push the answer differently.


A team that has shipped three games with a custom FSM framework, has a tuned authoring tool for it, and has trained QA staff to debug it can ship a 12-mode NPC with that FSM tool faster than they can ship a BT, even though the diagnostic favored BT. The team familiarity bonus is real and worth honoring.


Conversely, a team that has shipped three games with Unreal's BT-plus-blackboard pair will struggle with a custom FSM framework, even if the diagnostic favored FSM for a particular NPC. The BT habit is the right answer for that team.


The diagnostic should be read as: **this is the architecturally appropriate pattern; if your team has strong familiarity with a different pattern, factor in the familiarity bonus and decide.** A 50% familiarity bonus toward your team's pattern of expertise is typical; a 100% bonus is reasonable when the alternative pattern would require new tooling and training.


The discipline is: *consciously* trade off architectural correctness against familiarity, rather than picking by habit and rationalizing later. The diagnostic provides the conscious frame.


### Common Misconception


Worth flagging: the diagnostic does not produce a *final* answer, set and shippable. In production, the answer often changes as the project evolves. An NPC that started as FSM (because it had three modes) may grow to nine modes by milestone 4 and need to be refactored to BT. An NPC that started as BT may be simplified to FSM if the design team trims its scope. The diagnostic should be re-run periodically, not once at design time. The cost of re-running is small; the cost of shipping the wrong architecture and discovering it during certification is large.


## 10.5 The Guard Captain's shipping architecture, committed


Based on the diagnostic, the Guard Captain ships with:


- **Top-level supervisor**: behavior tree (the Chapter 8 tree, refined).
- **Blackboard**: NPC-local plus squad-shared scopes (the Chapter 9 design).
- **Leaf executions**: small FSMs for individual behaviors (engage-target, take-cover, move-along-path). Chapter 16's steering behaviors will be implemented in these leaf FSMs.
- **Planning module** (added Chapter 11): GOAP planner invoked from a specific BT subtree for coordinated raid response.
- **Tactical-position queries** (added Chapter 19): system invoked from BT nodes; results written to the blackboard.
- **Squad coordinator** (added Chapter 11): separate node that reads squad-shared blackboard, computes role assignments, writes them back. Single-writer-per-key semantics for the role assignments.


This is the canonical shipped AAA combat AI architecture. Halo ships this. Far Cry ships this. Most BT-driven game NPCs in the past decade ship this. The pattern was hard-won across years of production iteration, documented in dev talks and the *Game AI Pro* anthology. We're inheriting it, not inventing it.


What's not in the architecture: machine learning at runtime (Chapter 22 will explain why); persistence beyond the session (Chapter 3's calibration matrix doesn't need it); pure planning without reactive layers (Chapter 11 will explain why planning is sometimes invoked from the BT, not the architecture).


### Reconciliation: the Captain's complete architecture across chapters


Because Captain's architecture grew incrementally — flat FSM in Ch 6, HFSM in Ch 7, BT in Ch 8, blackboard in Ch 9, then this chapter's commitment to Hybrid A — readers benefit from one consolidated picture before Chapters 11-19 add planning and spatial layers on top. Here is the full architecture, with each piece tagged by the chapter that introduces it and the chapter that hooks into it next.


```
+----------------------------------------------------------+
| BT supervisor (Ch 8)                                     |
|   blackboard reads/writes (Ch 9)                         |
|                                                          |
|   Selector (root)                                        |
|   ├── Direct combat       → invokes COMBAT subtree       |
|   ├── Investigate                                        |
|   ├── Return-home                                        |
|   └── Patrol (default)                                   |
|                                                          |
|   COMBAT subtree (Ch 7 substates, kept as FSM leaves)    |
|   ├── ENGAGE substate                                    |
|   │     posture by raid_role: ATTACKER/SUPPRESSOR/HOLD   |
|   │     (raid_role assigned by squad coordinator, Ch 11) |
|   ├── FLANK substate                                     |
|   │     entered when raid_role == FLANKER                |
|   │     position from tactical-position query (Ch 19)    |
|   └── RETREAT substate                                   |
|         entered locally when is_outnumbered              |
|         position from tactical-position query (Ch 19)    |
|                                                          |
|   Planning module: GOAP (Ch 11)                          |
|     invoked from a specific BT leaf in COMBAT for the    |
|     coordinated raid-response goal                       |
|                                                          |
|   Spatial: A* + steering + boids + formations + TPQ      |
|     (Ch 15-19), invoked from substate actions            |
+----------------------------------------------------------+

External to the BT:
  - Squad coordinator (Ch 11)
      reads squad-shared blackboard; writes raid_role per member
      runs once per tick at the squad level
      RETREAT is not coordinator-assigned (per-Captain decision)
  - Audio subsystem (Ch 4-style state-driven barks, Ch 4 §4.2 BioShock pattern)
```


The arrows of incremental construction: **Ch 6 FSM → Ch 7 HFSM (COMBAT cluster) → Ch 8 BT (top-level supervisor; HFSM moves to leaf execution) → Ch 9 blackboard (data channel) → Ch 11 GOAP (specific subtree) + squad coordinator (external) → Ch 19 TPQ (invoked from substate actions)**. Each step is justified by the diagnostic above, and the final shape is what AAA combat AI ships.


A small note for readers who flipped back to Ch 7: the flat ALERT and RAID_RESPONSE states from Ch 6 don't survive as named pieces of the final architecture. ALERT was folded into the COMBAT superstate's three substates; RAID_RESPONSE was folded into Ch 11's GOAP module plus the coordinator's role-assignment system. The Captain's `mode` field at runtime now takes values from {PATROL, SUSPICIOUS, COMBAT, RETURNING}, and the rich combat behavior is inside COMBAT's substates rather than in a separate top-level state.


## 10.5.2 Non-stealth worked example: an RTS infantry squad


To check that the diagnostic generalizes off the stealth genre, run it on a typical NPC type from a different game shape: an RTS infantry squad member in a Company-of-Heroes-style tactical RTS. The unit's behaviors: idle stance, move-along-ordered-path, garrison-cover, exchange-fire, fall-back-on-low-morale, surrender-if-isolated.


**Q1 (top-level modes)**: IDLE, MOVING, IN_COVER, ENGAGED, RETREATING, SURRENDERED. Six modes. **4-8 range; FSM or HFSM.**


**Q2 (nesting depth)**: ENGAGED may have substates for fire pattern (rifle / grenade / suppressing) — 2 levels. **HFSM or BT.**


**Q3 (priority-and-fallback)**: SURRENDERED and RETREATING preempt others; ENGAGED preempts MOVING; otherwise transitions are sequential. **1-2 fallback chains, FSM/HFSM handles it.**


**Q4 (dynamic priorities)**: Static. Morale crosses thresholds; priorities don't otherwise shift. **Either pattern works.**


**Q5 (designer authoring)**: RTS designers tune unit stats (morale curves, accuracy, cover bonuses) via spreadsheets; the decision logic is engineer-authored. Style B (table-based FSM) is the natural fit. **FSM with data-driven transitions.**


**Q6 (runtime budget)**: 100-200 units per side simultaneously. Tick budget per unit is *tight* (a few μs). **Strongly favors FSM.**


**Verdict**: 4 of 6 favor FSM (Q1 at lower end of HFSM range, Q5 strongly, Q6 strongly, Q4 neutral lean). Q2 and Q3 are neutral-to-mild-BT. **Recommended pattern: table-based FSM (Style B), possibly HFSM if ENGAGED's fire pattern grows.** Most shipped RTS unit AIs are exactly this — small data-driven FSMs running at low tick rate at scale, with the morale and combat tuning living in spreadsheets the designers own. No BT supervisor is necessary; the unit's behavior is well within the FSM's reach.


This is the diagnostic at the opposite end from the Guard Captain. The Captain (4 modes, 3-level nesting, designer-direct authoring, moderate budget) lands on Hybrid A (BT-of-FSMs). The RTS infantry (6 modes, 2-level nesting, spreadsheet authoring, tight budget) lands on pure FSM. The six questions correctly distinguish them without having to consult the genre.


## 10.6 What Shipped Games Actually Do


The hybrid pattern is so ubiquitous in shipped AAA NPC AI that listing every example would be tedious. Three citations and a broad observation.


**Halo lineage** (Damian Isla, GDC 2005, and subsequent dev talks). Halo 2 onward: BT top-level supervisor, FSM-style execution at the leaves (move-to-cover, fire-pattern, animation states). The combination has shipped every Halo title since 2004.


**The *Game AI Pro* anthology** (multiple volumes, Steve Rabin editor, freely available PDFs on the contributors' sites). Many chapters across the volumes describe hybrid architectures from shipped games — *Far Cry*, *Crysis*, *F.E.A.R.* (where the GOAP planner sits next to FSMs and a separate coordinator), *Halo* successors, *Splinter Cell*, *Ghost Recon*. The patterns vary in details but the overall hybrid shape (BT supervisor, FSM leaves, blackboard, tactical-position queries) is remarkably consistent.


**Unreal Engine's standard NPC architecture**, documented by Epic since approximately 2014. The BT-and-blackboard pair is the recommended default; many shipped Unreal games (specifically the ones that don't use a custom AI framework) use this hybrid with FSMs at the animation and per-behavior layers.


What's *not* hybrid: very simple NPCs (vendor, civilian, scenery) ship as pure FSMs or pure reactive. The hybrid pattern is for combatant-or-quasi-combatant NPCs of moderate-to-high complexity. The diagnostic's reach is mostly in that complexity range; below it, the pure FSM is right; above it, the diagnostic still ends in hybrid, but the specific hybrid choice depends on the team and the design.


## 10.7 Exercises


### Concept Check


**Q1.** Name the six diagnostic questions for picking FSM vs HFSM vs BT vs hybrid, and identify which two questions usually push toward FSM and which two usually push toward BT.


Hint
The six are in §10.1. The pulls are: simplicity arguments favor FSM; complexity-management arguments favor BT.


**Answer:** The six questions are: (1) how many distinct top-level intent modes the NPC has; (2) how deep the behavior nesting is; (3) how much priority-and-fallback complexity there is; (4) how dynamic the priority structure is; (5) how much designer-direct authoring is required; (6) how constrained the runtime budget is.


The two questions that usually push toward **FSM** are: **(1) low mode count** — 1-3 modes is unambiguously FSM territory — and **(6) tight runtime budget** with hundreds of NPCs, where FSM's per-tick cost advantage matters. The two questions that usually push toward **BT** are: **(3) high priority-and-fallback complexity** — many fallback chains, or chains with 4+ alternatives, naturally fit the selector primitive — and **(5) designer-direct authoring via visual node editor**, where the BT is the natural editing model.


Questions 2 and 4 are scale-of-pull: deeper nesting (Q2) increasingly favors BT; more dynamic priorities (Q4) increasingly favor BT. None of the six pushes strictly toward FSM-only; the diagnostic's most common outcome for non-trivial NPCs is "hybrid" (BT at the supervisor, FSM at the leaves), which is why §10.3 covers the hybrids explicitly.


**Q2.** Define the three hybrid patterns (BT-of-FSMs, FSM-of-BTs, HFSM-with-BT-decorations) and identify which is the most common in shipped AAA combat AI.


Hint
See §10.3.


**Answer:** (1) **BT-of-FSMs (Hybrid A)**: top layer is a behavior tree (supervisor); leaf actions are small FSMs that execute individual behaviors. The BT handles priority-and-fallback and designer authoring; the FSMs handle per-behavior execution semantics. (2) **FSM-of-BTs (Hybrid B)**: top layer is an FSM with a small number of top-level modes; each top-level mode contains a BT as its per-mode supervisor. Used when top-level mode distinction dominates. (3) **HFSM-with-BT-decorations (Hybrid C)**: top layer is an HFSM; one or two complex superstates are replaced with mini-BTs to handle internal complexity. Used when most modes are FSM-natural but one or two need BT-style priority handling.


The most common in shipped AAA combat AI is **Hybrid A (BT-of-FSMs)**. Halo's BT-driven combat AI uses FSM leaves for take-cover, fire-pattern, and animation execution. Far Cry and Crysis use the same general shape. Unreal Engine's standard NPC stack is canonical Hybrid A. The pattern is dominant because the BT's priority-and-fallback strengths are most useful at the supervisor layer, while FSM's tight execution semantics are most useful at the per-behavior layer; layering them inverts the strengths to play to type at each scale.


**Q3.** Why does the chapter recommend running the diagnostic periodically rather than once at design time?


Hint
See §10.4 Common Misconception. NPCs evolve.


**Answer:** The diagnostic produces an answer based on the NPC's current complexity, which changes as the project evolves. An NPC that started with three modes (FSM territory) may grow to nine modes by a later milestone, at which point the FSM is straining and BT becomes the right architecture. Conversely, an NPC that started with rich design ambition may have its scope trimmed by milestone reviews, and a planned BT may be over-engineering for the simplified version. The cost of re-running the diagnostic is small (it's a one-page checklist), and the cost of catching an architectural mismatch late (e.g., during certification) is very high. Production teams that re-run the diagnostic at each milestone catch these mismatches early and refactor before they become expensive. Production teams that treat the diagnostic as a one-time decision typically end up with NPCs whose architecture no longer fits their behavior, which produces the "this NPC's code is a mess" team complaint that often precedes a quality crunch.


### Application Problems


**Q1.** *Pattern selection.* Run the six-question diagnostic on a stealth-game civilian NPC who: stands at one of several positions in a town square, occasionally walks to a nearby vendor or another NPC for a brief conversation, panics and flees if the player commits an open crime within 5 meters, recovers and returns to original behavior after 30 seconds. State your scores for each of the six questions and the recommended pattern.


Hint
Count modes, depth, fallbacks. The NPC is fairly simple but has one priority-shift on crime witnessing.


**Answer:**


**Q1 (top-level modes)**: STANDING, WALKING_TO_DESTINATION, CONVERSING, FLEEING, RECOVERING. Five modes. → 4-8 range; FSM or HFSM appropriate.


**Q2 (nesting depth)**: FLEEING might have substates (chose-direction, running, hiding) which adds one level; otherwise modes are flat. Maximum 2 levels. → HFSM or BT, either works.


**Q3 (priority-and-fallback complexity)**: FLEEING is highest priority and preempts other modes; one fallback chain. CONVERSING only happens if no panic. → 1-2 fallback chains, FSM handles this fine.


**Q4 (dynamic priorities)**: Static. FLEEING always wins when triggered; otherwise priorities are fixed. → either pattern works.


**Q5 (designer authoring)**: Designers may want to author the conversation choices and the schedule of which positions the civilian visits, but the AI logic itself is engineer-authored. Data tables for schedule are sufficient. → FSM Style B (table-based) works cleanly; visual BT editor not required.


**Q6 (runtime budget)**: A town square with 30-50 civilians. Per-NPC budget tight; civilians tick at maybe 5-10 Hz. → favors FSM (cheapest per-tick cost, runs cleanly at low tick rate).


**Score**: 3 questions favor FSM (Q1 at the lower end, Q5, Q6). Q2 and Q3 are neutral. Q4 is neutral. **Recommended pattern: FSM**, optionally HFSM if FLEEING develops more substructure during development.


The civilian NPC is exactly the case where reaching for BT would be over-engineering. The diagnostic's value here is producing a defensible "no, don't use BT" answer when team-default-instinct (in a BT-shop team) might otherwise reach for the BT-and-blackboard pair. A small FSM with a table-based transition file ships this civilian in a few hundred lines, runs at 1/10 the per-tick cost of a BT, and is faster to debug.


A follow-up to consider: if FLEEING grows substates (FLEE_TO_NEAREST_DOOR, HIDE_BEHIND_OBJECT, COWER_AGAINST_WALL), the diagnostic shifts. Q2 (nesting) increases; Q3 (priority fallbacks within fleeing: door → object → wall) increases. If the FLEEING subtree reaches 3-4 substates with priority-fallback structure, HFSM-with-BT-decorations (Hybrid C) becomes attractive: keep the outer FSM, replace FLEEING with a small BT. This is the canonical Hybrid C use case.


**Q2.** *Apply to the Guard Captain.* The Guard Captain currently ships with Hybrid A (BT-of-FSMs). Suppose midway through development the design changes: the squad coordinator gets removed (it was complicating QA), and instead the Captain must derive squad-level decisions purely from local perception and behavior-tree reasoning. Re-run the diagnostic with this change. Does the answer change? If yes, to what hybrid; if no, why does the architecture stay the same?


Hint
The squad coordinator was a Q4 (dynamic priorities) and Q3 (cross-NPC fallback) reason for BT. Without it, do those still apply?


**Answer:** Re-running the diagnostic:


**Q1 (modes)**: still 4 modes. Unchanged.


**Q2 (nesting depth)**: still 3 levels for combat. Unchanged.


**Q3 (priority-and-fallback)**: this one *increases* because without the squad coordinator, the Captain himself must do the squad-level priority reasoning. Previously the coordinator wrote `raid_role` to the blackboard and the Captain's BT branched on it; now the Captain must read squad-shared state directly and decide his own role based on local perception of squad needs. The fallback chains within combat grow: "if I'm closest to retreat-path, retreat; otherwise if I'm in flanker position, flank; otherwise engage." These were one-line condition checks before (read `raid_role` from blackboard); now they're substantive priority reasoning. **Q3 score increases**; BT pull strengthens.


**Q4 (dynamic priorities)**: this *also* increases. The coordinator's role assignments were static for the duration of an engagement; the Captain deriving role from local perception means priorities shift more frequently within combat. **Q4 score increases**; BT pull strengthens.


**Q5 (designer authoring)**: unchanged. Designers still want to tune.


**Q6 (runtime budget)**: per-Captain budget unchanged. Slight increase because the Captain is doing more work (squad-level reasoning). Still moderate.


**Verdict change**: the diagnostic's BT preference strengthens. The architecture stays Hybrid A (BT-of-FSMs), but the BT itself grows more complex — what was a simple combat selector now has a richer priority structure handling the role-derivation that the coordinator used to handle. Specifically: the BT acquires a new sub-selector for "what is my squad role right now?" that reads the squad-shared blackboard (squad position assignments, member status) and produces the local role decision.


The deeper point: the diagnostic's answer doesn't change shape (still hybrid A), but the *contents* of the BT change substantially. The squad coordinator's responsibilities migrate into the BT. This is fine architecturally — the BT is the right place for priority-and-fallback reasoning — but it makes the BT larger and slower. In production, the team would likely re-evaluate the decision to remove the coordinator: the simplification gained at the coordinator level is paid for in BT complexity. If the BT grows past a certain point, the team should consider re-adding the coordinator as a separate node that off-loads the squad-level reasoning, returning the BT to its previous simpler shape.


This is the typical kind of architecture conversation in production. The diagnostic doesn't make the decision; it surfaces the tradeoffs cleanly so the team can.


### Think Deeper


**Q1.** The chapter argues that team familiarity with a pattern is a legitimate factor in pattern choice, justifying a "50% bonus" toward the familiar pattern. But this is uncomfortable: it implies architectural decisions are made partly by the team's history, not purely by the NPC's needs. Defend or critique this framing.


**Discussion:** This is a legitimate tension in software engineering generally, not just game AI, and the answer matters for how engineering organizations make architectural decisions.


**Defense of the framing:**


Architectural correctness is a long-term consideration; production schedules are short-term. A team that "ought" to use BT for a particular NPC but has no BT tooling, no BT debug experience, and no BT-trained QA staff will ship the BT slower, debug it worse, and ship it buggier than a team that has those competencies. The architectural correctness premium is paid in defects, schedule slippage, and team morale; over a project, those costs can exceed the savings from picking the architecturally-correct pattern.


The deeper truth is: **the right architecture for your team is partly the architecture your team can ship.** A 10% better-suited pattern that ships in 18 months is worse than a 10% worse-suited pattern that ships in 12 months, all other things equal. The familiarity bonus quantifies this honestly.


This framing also respects the long-term investment teams make in tools and processes. A team that has spent years tuning their FSM framework has built tacit knowledge that doesn't transfer to a new BT framework overnight. Telling them "switch to BT because the diagnostic says so" treats their accumulated investment as nothing.


**Critique of the framing:**


It can become a rationalization for never adopting new patterns. A team that has shipped FSMs for five projects will always have the "familiarity bonus" toward FSMs; over time the bonus prevents them from learning the architectures that would improve their next five projects. The framing risks ossifying teams in their current practices.


It can also create perverse incentives. If "we know FSMs better" justifies picking FSM, individual engineers have no reason to learn BTs; over time the team's collective skill mix narrows; the team becomes less able to choose architectures on merits even when the merits are clear.


A more honest critique: the "50% bonus" number is made up. There's no empirical basis for it. The right bonus may be 10% in some cases (where the patterns are similar and tooling is reusable) and 200% in others (where the patterns are deeply different and the team would need to retrain). Quoting "50%" as if it's calibrated gives false precision.


**The honest synthesis:**


The framing is useful as a *check* against pure architectural perfectionism: "the diagnostic says BT, but our team will ship faster with FSM, and the architectural delta isn't large enough to justify the cost." It's harmful as a *default*: "we'll always use FSM because we know it." The discipline is to consciously trade off in each case, recognize that the trade depends on the size of the architectural advantage, and refresh team capabilities over time so the familiarity bonus doesn't become a calcification trap.


A practical heuristic: invest in learning a second pattern between projects, not during them. The first time you use a new architecture in production, accept that it will ship slower. The second time, you have the familiarity for it. Teams that systematically rotate which patterns they use over years (rather than for any single project) build a deeper toolkit and the familiarity-bonus problem becomes self-correcting.


**Q2.** The diagnostic's final question (Q6, runtime budget) is increasingly less relevant on modern hardware. CPU budgets have grown faster than NPC counts in most games. Is this question still useful, or has it become vestigial? If still useful, when?


**Discussion:** Q6 is genuinely less constraining than it was twenty years ago, but it has not become vestigial. Several cases keep it relevant.


**Case 1: large-crowd games.** A city-builder with 5000 simulated citizens, a battle royale with 100 simultaneous players, an RTS with 200-unit armies — these are still tight per-NPC budgets in 2026. CPU has grown, but per-NPC budgets in these genres haven't grown proportionally because the NPC count grew too. For a 5000-citizen city, the per-NPC budget is on the order of microseconds, and FSM is the only pattern that fits.


**Case 2: mobile and console-constrained platforms.** Mobile chips, Switch-class hardware, and older console platforms have CPU budgets that haven't grown as fast as PC budgets. Games shipping cross-platform sometimes have to assume the floor (the constrained platform) sets the budget, and Q6 reasserts itself.


**Case 3: high-tick-rate combat AI.** A combat NPC that needs to update at 60 Hz instead of 10 Hz costs 6× the CPU. In a game with 30 combat NPCs at 60 Hz, the per-NPC budget is still tight. AAA combat AI sometimes accepts this cost; indie combat AI sometimes can't.


**Case 4: server-side AI in multiplayer games.** A multiplayer game with server-authoritative NPCs runs the AI on shared server CPU; the budget per NPC depends on the player count per server instance. In a 64-player game with 100 NPCs per server, the per-NPC budget is constrained by how many server instances the publisher can afford to run. This is a real and growing constraint as multiplayer games scale.


What's *not* a Q6 case any more: single-player AAA shooters with 8 combat NPCs at a time on a current-gen console. Those have CPU to burn and Q6 doesn't constrain the architecture.


The deeper observation: Q6 isn't dead, but it's more *segmented* than it used to be. Twenty years ago it constrained almost every game; today it constrains certain genres heavily and others not at all. The diagnostic should weight Q6 by the genre and platform context, not as a uniform 1/6 weight. For city-builder, RTS, large-crowd, mobile, and multiplayer server, Q6 matters; for single-player AAA shooters with small NPC counts, it largely doesn't.


A useful follow-up: if you're designing for a genre where Q6 matters, the diagnostic's other questions don't disappear. Q3 (priority fallback) may still favor BT; Q6 may still rule out BT for performance reasons. The tension is real and forces a hybrid solution: smaller BTs, optimization of BT internals, perception-sharing across the squad to save the cost, lower tick rates for non-combat NPCs. The hybrid is still the answer; the specific hybrid is shaped by Q6.


## Chapter Summary


The **six-question diagnostic** picks among FSM, HFSM, BT, and hybrid for any new NPC: (1) number of distinct top-level intent modes; (2) depth of behavior nesting; (3) amount of priority-and-fallback complexity; (4) dynamism of the priority structure; (5) extent of designer-direct authoring; (6) tightness of runtime budget. Three or more questions favoring one pattern recommends that pattern; mixed results recommend a hybrid.


The Guard Captain scored: Q1 (4 modes), Q2 (3 levels deep), Q3 (3+ fallback chains), Q5 (designer authoring needed) all push toward BT; Q4 (mostly static priorities) and Q6 (moderate budget) are neutral. Four-of-six BT preference → **Hybrid A (BT-of-FSMs)** is the shipping architecture.


The three named hybrids: **BT-of-FSMs (Hybrid A)** is the most common in shipped AAA combat AI; **FSM-of-BTs (Hybrid B)** is less common; **HFSM-with-BT-decorations (Hybrid C)** is intermediate. The Guard Captain ships Hybrid A. Most AAA NPCs do.


**Team familiarity** is a legitimate factor in pattern choice and warrants a familiarity bonus toward whatever pattern the team can ship fastest. The bonus shouldn't become a calcification trap; teams should systematically rotate patterns across projects to refresh their toolkit. The diagnostic produces the architecturally-correct answer; the team factor produces the *shippable* answer.


The diagnostic should be re-run at each milestone, not once at design time. NPCs evolve in scope; what fit one architecture at milestone 1 may need refactoring by milestone 4. The cost of re-running is small; the cost of shipping the wrong architecture is large.


The Guard Captain's shipping architecture is committed: BT top-level, blackboard memory, FSM-leaf executions, GOAP planner invoked from a specific subtree (Chapter 11), tactical-position queries invoked from BT nodes (Chapter 19), squad coordinator writing role assignments (Chapter 11). This is the canonical shipped AAA combat AI shape, inherited from a decade of production iteration.


Chapter 11 takes the next step: the GOAP planner. We've punted "coordinated raid response" through the last several chapters as the place where planning sits. Now we build the planner: world state as a fact set, actions as STRIPS-style operators, A* over actions to find the plan, and the F.E.A.R. example correctly cited and explicitly distinguished from its squad coordinator. Chapter 12 then covers utility AI; Chapter 13 adds decision tables; Chapter 14 covers planning under uncertainty. By Chapter 15 we move into spatial AI and the Captain becomes spatially intelligent.


## Further reading


- Steve Rabin (ed.), *Game AI Pro* — multiple chapters on architectural-decision-making for specific shipped games, demonstrating the FSM/HFSM/BT/hybrid choices in practice.
- Damian Isla, GDC 2005 — discusses Halo's hybrid (BT-supervisor + FSM-leaves) as a deliberate layering, not a default.
- Unreal Engine and Unity documentation — both engines ship BT-and-blackboard as the recommended default for moderate-complexity NPCs, with animation FSMs at the execution layer.


---

© Socratopia — socratopia.app← PreviousBlackboardsNext →GOAP•*The Captain's committed shape — BT supervisor, blackboard memory, FSM leaves, GOAP planner, TPQs, squad coordinator — is the canonical AAA combat AI form from a decade of iteration. Want to build the GOAP planner together in Chapter 11?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: GOAP


The Guard Captain's BT can handle priority and fallback. The blackboard holds shared state. The FSM leaves execute behaviors. What the BT cannot do gracefully is **compose action sequences the designer didn't enumerate**.


Consider the Captain's response to a confirmed raid: he needs to RAISE_ALARM, MOVE_TO_ARMORY, GRAB_RIFLE, REGROUP_AT_RALLY, then ENGAGE. In a BT, this is a Sequence of five children. Fine. But what if the armory door is locked? Now the sequence needs a sub-branch: try door, if locked, find a key, if no key, break the door. What if the rally point is overrun? The sequence needs another branch. What if grabbing the rifle takes the captain past an armed civilian? Another branch.


Each "what if" adds a branch the designer must author. The combinatorial growth is real, and for behaviors where the *correct sequence depends heavily on the current world state*, the designer can't realistically enumerate every chain.


The planner solves this by composing the sequence at runtime. The designer authors a *library of actions* with preconditions and effects; the planner searches the action space for a chain that takes the current world state to a goal state. The designer writes once; the planner produces sequences for any starting condition.


This chapter is GOAP: **Goal-Oriented Action Planning**. By the end you will know the four components (world state, actions, goal, planner), see the Captain's five-action raid-response plan, and have the F.E.A.R. citation correctly attributed.


## 11.1 What GOAP is


### Definition: Goal-Oriented Action Planning


**GOAP** is a planning technique in which an NPC composes action sequences at runtime by searching a space of designer-authored actions, each with **preconditions** (facts that must be true before the action can run) and **effects** (facts that become true after the action runs), to find a chain that transforms the current world state into a desired goal state. The search is typically A* over the action space, with each candidate action as a node and the goal state as the target.


In plain language, this means: the designer writes a list of actions ("grab rifle: requires being at armory, produces having-rifle"); the planner is given a goal ("intruder eliminated"); the planner searches the actions to find a sequence that achieves the goal from the current state. The NPC executes the sequence.


GOAP has four components:


1. **World state**: a set of facts (boolean propositions or simple values) describing relevant aspects of the world. Examples: `at_armory`, `has_rifle`, `alarm_raised`, `intruder_visible`.
2. **Action catalog**: a designer-authored set of actions, each with preconditions, effects, and cost.
3. **Goal**: a desired subset of facts that the planner tries to achieve. Examples: `intruder_eliminated`, `at_safe_position`.
4. **Planner**: an A* search over the action catalog, treating actions as STRIPS-style operators (an operator can be applied if its preconditions are met; applying it transitions the world state via its effects).


The combination is unusual in shipped game AI: most NPC patterns we've covered (FSM, BT) are *reactive*, they respond to the current state. GOAP is *deliberative*, it plans a sequence into the future. Reactive systems can be fast; deliberative systems can compose sequences reactive systems can't.


### When GOAP buys something a BT can't


GOAP buys something *only* when:


- The space of possible action sequences is large enough that the designer can't enumerate them all.
- The world state determines which sequence is best, in a way that varies across game situations.
- The cost of running A* at runtime is acceptable.


When all three hold, GOAP shines. When any one fails, BT is cheaper and clearer.


For the Guard Captain, GOAP shines exactly for **coordinated raid response**: the sequence depends on whether the alarm is already raised, whether the armory is accessible, whether other guards are at the rally point, whether the intruder is currently visible, etc. The designer doesn't want to write a tree branching on every combination. GOAP composes the right sequence for the current situation.


For 90% of the Captain's behavior — patrol, investigate, return home, even most combat — GOAP would be over-engineering. The BT handles those. GOAP is invoked from a specific BT subtree only when the design intent demands planning.


> ### Pattern vs Problem
>
>
> **The pattern**: "plan a sequence by chaining preconditions and effects."


> **The problem**: the designer doesn't want to write every (situation, response) pair. The space of situations is too large; the response sequence depends on the situation in subtle ways. GOAP delegates the sequence-composition to a runtime planner; the designer only authors the action primitives. The cost is the runtime planner's CPU; the gain is sequences for every situation, including ones the designer didn't anticipate.


## 11.2 Actions as STRIPS operators


The action representation in GOAP is borrowed from STRIPS, a classical planning formalism from 1971 AI research. The borrowing is light: GOAP doesn't use STRIPS's full machinery, but the operator structure is the same.


Each action has:


- **Preconditions**: a set of (fact, value) pairs that must hold for the action to be applicable.
- **Effects**: a set of (fact, value) pairs that the action makes true (or false) after execution.
- **Cost**: a numeric value used by A* to compare candidate plans. Lower-cost plans are preferred.


The Guard Captain's raid-response action catalog:


```
RAISE_ALARM = Action(
    name="RAISE_ALARM",
    preconditions={"alarm_raised": False, "at_safe_position": True},
    effects={"alarm_raised": True},
    cost=1.0,
)

MOVE_TO_ARMORY = Action(
    name="MOVE_TO_ARMORY",
    preconditions={"at_armory": False, "armory_accessible": True},
    effects={"at_armory": True, "at_safe_position": False},
    cost=3.0,
)

UNLOCK_ARMORY = Action(
    name="UNLOCK_ARMORY",
    preconditions={"at_armory_door": True, "has_key": True, "armory_accessible": False},
    effects={"armory_accessible": True},
    cost=2.0,
)

GRAB_RIFLE = Action(
    name="GRAB_RIFLE",
    preconditions={"at_armory": True, "has_rifle": False},
    effects={"has_rifle": True},
    cost=1.0,
)

MOVE_TO_RALLY = Action(
    name="MOVE_TO_RALLY",
    preconditions={"has_rifle": True, "at_rally": False},
    effects={"at_rally": True, "at_armory": False},
    cost=3.0,
)

ENGAGE = Action(
    name="ENGAGE",
    preconditions={"has_rifle": True, "intruder_visible": True},
    effects={"intruder_eliminated": True},
    cost=5.0,
)

PURSUE_INTRUDER = Action(
    name="PURSUE_INTRUDER",
    preconditions={"has_rifle": True, "intruder_visible": False, "alarm_raised": True},
    effects={"intruder_visible": True},
    cost=4.0,
)
```


Seven actions. The cost values are designer-tuned, not derived. Designers tune the costs so that the planner prefers certain sequences: by setting MOVE_TO_RALLY to cost 3 and PURSUE_INTRUDER to cost 4, the planner prefers "regroup before pursuing" when both are viable, which matches the design intent.


This is a load-bearing point about GOAP: **the action costs are the design knob**. Tuning costs is how you tune emergent behavior. A planner with the same actions but different costs produces different sequences. The cost design is to GOAP what hysteresis tuning is to FSM.


## 11.3 The A* planner


The planner runs A* in the action space. The "graph" has nodes = world states and edges = applicable actions (with edge cost = action cost). The start node is the current world state; the goal node is any state where the goal facts are satisfied.


```
def goap_plan(start_state, goal_facts, action_catalog):
    """A* search over action space. Returns a list of actions or None."""
    # Nodes are (state, plan_so_far). The state is a frozenset of (fact, value) pairs.
    start = frozenset(start_state.items())
    if satisfies(start, goal_facts):
        return []   # already at goal

    # Priority queue: (estimated_total_cost, cost_so_far, state, plan)
    open_queue = [(heuristic(start, goal_facts), 0.0, start, [])]
    visited = {start: 0.0}

    while open_queue:
        _, g, state, plan = heappop(open_queue)
        if satisfies(state, goal_facts):
            return plan
        for action in action_catalog:
            if not preconditions_met(state, action.preconditions):
                continue
            new_state = apply_effects(state, action.effects)
            new_g = g + action.cost
            if new_state in visited and visited[new_state] &#x3C;= new_g:
                continue
            visited[new_state] = new_g
            new_plan = plan + [action]
            heappush(open_queue, (
                new_g + heuristic(new_state, goal_facts),
                new_g,
                new_state,
                new_plan,
            ))
    return None   # no plan found


def satisfies(state, goal_facts):
    for (fact, want_value) in goal_facts.items():
        if dict(state).get(fact) != want_value:
            return False
    return True


def preconditions_met(state, preconditions):
    sd = dict(state)
    for (fact, want_value) in preconditions.items():
        if sd.get(fact) != want_value:
            return False
    return True


def apply_effects(state, effects):
    sd = dict(state)
    sd.update(effects)
    return frozenset(sd.items())


def heuristic(state, goal_facts):
    """Number of unsatisfied goal facts. Admissible (each action satisfies at most one)."""
    sd = dict(state)
    return sum(1 for (k, v) in goal_facts.items() if sd.get(k) != v)
```


The planner is about 50 lines. Two implementation notes for readers who want to extend it:


- The `visited[new_state] &#x3C;= new_g` check assumes the heuristic is **admissible** — `heuristic(s) ≤` true optimal cost from `s` to goal. Our "unsatisfied goal facts" heuristic is admissible by the inline justification (each action satisfies at most one goal fact, so any plan from `s` must take at least `h(s)` actions). If you replace the heuristic with a domain-specific one that may overestimate, the visited check needs to be looser: re-open visited states when found with a lower `g`, otherwise the planner can miss optimal plans.
- Real production implementations have richer state representations (continuous-valued facts, hierarchical state), better heuristics (e.g., relaxed-planning-graph heuristics borrowed from AI planning research), and incremental re-planning. The structure above is the bones; production versions are 5-10× longer but follow the same skeleton.


For the Captain's raid response, the goal is `{"intruder_eliminated": True}`. The current world state might be `{"alarm_raised": False, "at_safe_position": True, "at_armory": False, "armory_accessible": True, "has_rifle": False, "at_rally": False, "intruder_visible": True}`.


The planner runs. It finds: RAISE_ALARM → MOVE_TO_ARMORY → GRAB_RIFLE → MOVE_TO_RALLY → ENGAGE. Total cost: 1 + 3 + 1 + 3 + 5 = 13. The Captain executes this plan, action by action.


If during execution the world state diverges (the alarm gets raised by someone else; the intruder disappears from view), the planner re-runs from the new state and produces a new plan. Re-planning is the standard pattern; classical GOAP frameworks re-plan every few seconds or on significant state changes.


## 11.4 The squad coordinator (Hybrid C-style)


The Guard Captain's design includes squad coordination. The §10.5 architecture commitment specified a separate **squad coordinator** node, distinct from the Captain's BT. Here is where it lives.


The coordinator runs once per tick at the squad level (not per-NPC). It reads the squad-shared blackboard, decides role assignments, and writes them back. Each squad member's BT reads the assigned role and acts.


```
def squad_coordinator_tick(squad, world):
    # Read squad state.
    members = world.npcs_in_squad(squad.id)
    living = [m for m in members if m.alive]
    enemies_known = world.squad_blackboard[squad.id].read("known_enemies")
    cover_points = world.squad_blackboard[squad.id].read("usable_cover")

    # Decide roles.
    if len(enemies_known) == 0:
        # No enemies known: clear roles.
        for m in living:
            m.raid_role = None
        return

    # Assign roles based on member-to-enemy positions and cover availability.
    # (Simplified; real coordinators use more sophisticated allocation.)
    flanker = pick_best_flanker(living, enemies_known, world)
    suppressor = pick_best_suppressor(living, enemies_known, world)
    attacker = pick_best_attacker(living, enemies_known, world)
    for m in living:
        if m == flanker:
            m.raid_role = Role.FLANKER
        elif m == suppressor:
            m.raid_role = Role.SUPPRESSOR
        elif m == attacker:
            m.raid_role = Role.ATTACKER
        else:
            m.raid_role = Role.HOLD
```


The coordinator is rule-based, not GOAP-based. It uses full squad-level knowledge (every member's position, every known enemy, every cover point) and writes role assignments. The roles influence the individual GOAP planning: the Captain's GOAP goal facts change based on his role. A FLANKER's goal includes `at_flanking_position: True` before `intruder_eliminated`; a SUPPRESSOR's goal includes `at_suppression_position: True`.


### How roles map to the Chapter 7 COMBAT substates


The four coordinator-assigned roles drive transitions inside the COMBAT superstate from Chapter 7. The mapping is:


| Role (Ch 11, assigned by coordinator) | COMBAT substate (Ch 7) | Posture inside substate |
|---|---|---|
| FLANKER | FLANK | move to flanking position, then engage |
| ATTACKER | ENGAGE | close distance to target, fire while advancing |
| SUPPRESSOR | ENGAGE | hold current line-of-sight, suppressing fire |
| HOLD | ENGAGE | stay at current position, fire when target visible |


RETREAT (the third COMBAT substate) is **not** assigned by the coordinator; it is triggered locally by each Captain when `is_outnumbered` becomes true, since retreat is an individual survival decision rather than a squad-tactical one. The coordinator does not override a Captain's own decision to retreat.


The `action_for_raid_role(captain, role, percept)` function dispatched from `RaidResponseState.action` (Ch 7 §7.3) is where the per-role posture is realized: same FSM state (ENGAGE for three of the four roles), different per-tick actions. This is the canonical "FSM with parameter" pattern from Chapter 6 §6.6's "aggressive state factoring" — collapsing what could have been four parallel substates into one substate with a role parameter.


This is the architecture **F.E.A.R. shipped** in 2005. The Replica soldiers had per-NPC GOAP planners; the squad coordinator (a separate system) assigned roles using full squad knowledge; the planners then composed individual sequences toward their assigned goals.


## 11.5 F.E.A.R., decomposed correctly (revisited)


Chapter 4 §4.2 told the full three-subsystem F.E.A.R. story (GOAP per soldier + squad coordinator + barks); the goal there was correctly attributing coordination. This section is the *planning-chapter* return visit: now that we've built a GOAP planner, we can be precise about what GOAP itself contributed and what it didn't. (§11.6 below is the broader "What Shipped Games Actually Do" survey; here we are still on F.E.A.R. specifically.)


The canonical sources are **Jeff Orkin's MIT master's thesis (2006)** and his **GDC 2006 talk, "Three States and a Plan: The AI of F.E.A.R."**.


Per-soldier, GOAP gave F.E.A.R.'s Replicas an action catalog of perhaps 10-20 actions (move-to-cover, fire-weapon, throw-grenade, take-cover, melee) and a goal-stack-based goal selector. Goals like "eliminate target" and "satisfy target proximity" drove the planner. The catalog is small; the combinatorial space of action sequences is large; the planner picks per-situation chains.


Orkin's key argument for GOAP, in his words and in the published-record sense, was that **emergent action sequences felt more believable than enumerated ones**. The player saw a soldier sequence ("turn over the table, fire from behind it, reload while crouched, throw a grenade over the table") that no designer had specifically scripted, and read intentionality into the sequence. The same NPC behavior implemented as a BT would have required the designer to anticipate that exact sequence; GOAP composed it from action primitives.


What GOAP did **not** do in F.E.A.R., despite folklore: it did not coordinate across NPCs (the squad coordinator did that), and it did not produce the audible coordination (barks did that). The GOAP planner is the per-soldier planner, period. Chapter 4 §4.2's full decomposition is the right place to revisit if the boundary is unclear.


A useful follow-up: the *Game AI Pro* anthology has chapters revisiting F.E.A.R.'s architecture and comparing it to later GOAP-derived systems in *Just Cause 2*'s open-world enemy AI, several Crytek games, and various indie titles whose developers cite Orkin's thesis. The GOAP technique is more durable than F.E.A.R.'s specific mythology.


### Common Misconception


Folklore claims that GOAP replaces behavior trees or FSMs as the supervisor pattern for NPC AI. It does not — GOAP is a planning module invoked from a supervisor (BT or FSM) for specific behaviors where planning is the right pattern. F.E.A.R.'s soldiers had GOAP for their main combat behavior, but the goal selection (which goal is active right now: pursue, suppress, take cover, retreat) was a higher-layer system that decided when to invoke planning toward which goal. The Guard Captain ships GOAP only inside the raid-response subtree; the rest of his decision-layer is BT. Reaching for GOAP as the top-level supervisor is the new-engineer mistake; the right framing is "GOAP is a specialized module for specific situations."


## 11.6 What Shipped Games Actually Do


GOAP has shipped in a non-trivial number of titles since F.E.A.R. The pattern is less ubiquitous than BT but well-established.


**F.E.A.R. (2005)** — Jeff Orkin, MIT 2006, GDC 2006. The canonical citation. The Replica soldiers' combat AI used GOAP per-NPC; the squad coordinator was separate; the barks were separate.


**Just Cause 2 (2010)** — Avalanche Studios, various dev talks and *Game AI Pro* contributors. Open-world enemy AI used GOAP for individual combatant decisions in dynamic combat scenarios where pre-authored behaviors couldn't cover all situations.


**S.T.A.L.K.E.R. series** (GSC Game World, 2007 onward). The "A-Life" simulation system, while not strictly GOAP in Orkin's sense, includes deliberative components that compose NPC actions based on goals and world state.


**Various Game AI Pro chapters** describe GOAP-derived systems in shipped titles, with the framing pattern consistent: top-level supervisor (BT or HFSM) invokes a GOAP planner for specific deliberative behaviors.


What's *not* GOAP-based: most modern shipped AAA NPC AI uses pure BT-and-blackboard, without a planner. GOAP is a tool used selectively, not a default. The cases where it ships are specifically the ones where designer-enumerated trees become unmaintainable.


The broad observation: GOAP is one of several deliberative planning patterns that have shipped (utility AI in Chapter 12 is another). None of them are dominant; all of them are specialized for situations where reactive patterns aren't sufficient.


## 11.7 Exercises


### Concept Check


**Q1.** Define **Goal-Oriented Action Planning (GOAP)** and name its four components.


Hint
See §11.1.


**Answer:** GOAP is a planning technique in which an NPC composes action sequences at runtime by searching a space of designer-authored actions, each with **preconditions** (facts that must be true before the action can run) and **effects** (facts that become true after the action runs), to find a chain that transforms the current world state into a desired goal state. The search is typically A* over the action space. The four components are: (1) **world state**, a set of facts describing relevant aspects of the world; (2) **action catalog**, a designer-authored set of actions with preconditions, effects, and cost; (3) **goal**, a desired subset of facts that the planner tries to achieve; (4) **planner**, an A* search over the action catalog that finds a sequence of applicable actions whose combined effects achieve the goal.


**Q2.** Why doesn't GOAP replace behavior trees as the top-level supervisor pattern? When is GOAP the right pattern?


Hint
See §11.1 "When GOAP buys something" and §11.5 Common Misconception.


**Answer:** GOAP is a specialized planning module, not a supervisor pattern. Three conditions must hold for GOAP to be the right pattern: (1) the space of possible action sequences must be large enough that the designer can't enumerate them all; (2) the world state must determine which sequence is best in ways that vary across game situations; (3) the runtime cost of A* must be acceptable. When all three hold, GOAP composes sequences a BT couldn't. When any one fails, BT is simpler and cheaper. Most NPC behaviors don't satisfy all three: patrol, investigate, take cover, and similar behaviors have a small enough action space that BTs handle them cleanly. GOAP shines for specific behaviors where designer enumeration breaks down, typically coordinated combat responses in dynamic situations. The Guard Captain ships GOAP only in his raid-response subtree; the rest of his decision-layer is BT.


**Q3.** What does the F.E.A.R. folklore version of squad coordination get wrong, and what's the correct decomposition?


Hint
See §11.5.


**Answer:** The folklore version says "F.E.A.R.'s GOAP planner makes the soldiers flank." This is wrong on two counts. First, GOAP by definition composes individual action sequences toward goals; it doesn't coordinate across NPCs. The *role* of "flanker" was assigned by the squad coordinator, a separate rule-based system with full squad-level knowledge. The flanker's GOAP planner then composed actions to reach the assigned flanking position; the GOAP was the per-individual executor, not the coordinator. Second, the *felt* coordination came substantially from the bark system, a third separate subsystem that played coordinated-sounding audio cues ("Flanking left!", "Cover me!"). Without the barks, the same GOAP-plus-coordinator combination would feel less coordinated even though mechanically identical. The correct decomposition: (1) GOAP per-soldier composed individual action sequences; (2) squad coordinator (rule-based, separate) assigned roles using full squad knowledge; (3) bark system (separate) played audio cues that sold the coordination to the player's ear. Three subsystems, each with a different cheat level on the Chapter 4 spectrum, together producing the high-water-mark combat AI of the mid-2000s.


### Application Problems


**Q1.** *GOAP action authoring.* Suppose you're designing a thief NPC whose goal is `{"escaped_with_loot": True}`. The thief starts in a state where `{"in_vault": False, "vault_accessible": False, "has_key": False, "has_loot": False, "at_exit": False, "guards_alerted": False}`. Design a five-action catalog (preconditions, effects, costs) that the GOAP planner could chain into a successful plan from this starting state. Then trace what the planner would find.


Hint
Think about the in-fiction sequence: get key, enter vault, grab loot, leave, escape. Each step needs a precondition and an effect.


**Answer:**


```
PICKPOCKET_GUARD = Action(
    name="PICKPOCKET_GUARD",
    preconditions={"has_key": False, "guards_alerted": False},
    effects={"has_key": True},
    cost=3.0,
)

UNLOCK_VAULT = Action(
    name="UNLOCK_VAULT",
    preconditions={"has_key": True, "vault_accessible": False},
    effects={"vault_accessible": True},
    cost=1.0,
)

ENTER_VAULT = Action(
    name="ENTER_VAULT",
    preconditions={"vault_accessible": True, "in_vault": False},
    effects={"in_vault": True},
    cost=2.0,
)

GRAB_LOOT = Action(
    name="GRAB_LOOT",
    preconditions={"in_vault": True, "has_loot": False},
    effects={"has_loot": True},
    cost=1.0,
)

ESCAPE = Action(
    name="ESCAPE",
    preconditions={"has_loot": True, "at_exit": False},
    effects={"escaped_with_loot": True, "at_exit": True},
    cost=4.0,
)
```


Planner trace: starting state has nothing useful (`has_key: False`, etc.). Goal is `escaped_with_loot: True`. The planner searches actions backward from the goal: ESCAPE achieves the goal but requires `has_loot: True`; GRAB_LOOT achieves `has_loot` but requires `in_vault: True`; ENTER_VAULT achieves `in_vault` but requires `vault_accessible: True`; UNLOCK_VAULT achieves `vault_accessible` but requires `has_key: True`; PICKPOCKET_GUARD achieves `has_key` from `False` and has no further preconditions on the listed facts (well, it requires `guards_alerted: False`, which holds in the starting state).


The found plan: PICKPOCKET_GUARD → UNLOCK_VAULT → ENTER_VAULT → GRAB_LOOT → ESCAPE. Total cost: 3 + 1 + 2 + 1 + 4 = 11. The thief executes this sequence.


Note an interesting GOAP property: if the starting state had `has_key: True` already (e.g., the thief picked it up earlier from a body), the planner would skip PICKPOCKET_GUARD and start with UNLOCK_VAULT, producing a shorter plan (cost 8). The same action catalog produces different plans based on the starting state — that's GOAP's value over enumerated branches.


A follow-up to consider: if you add a SMASH_VAULT_DOOR action with high cost (effect: `vault_accessible: True`; no `has_key` precondition; cost 8), the planner would prefer SMASH_VAULT_DOOR only when picking the key is impossible (e.g., the guard is already dead). This is the cost-as-design-knob principle: by tuning costs, designers tune which alternative the planner prefers in each situation.


**Q2.** *Apply to the Guard Captain.* The Guard Captain's GOAP catalog from §11.2 produces the plan RAISE_ALARM → MOVE_TO_ARMORY → GRAB_RIFLE → MOVE_TO_RALLY → ENGAGE for a typical raid-response situation. Suppose the design wants to add: "if the armory is breached (armory_accessible: False AND someone is in it), bypass the rifle and engage with the sidearm." Add an action or modify the catalog to support this, and explain why the planner would now pick the new path when armory_breached is True.


Hint
The bypass produces an alternative path to the goal. Cost tuning determines which path is chosen when both are available.


**Answer:** Add one action and add a fact to the world state:


```
# New fact in the world state: "armory_breached".

ENGAGE_WITH_SIDEARM = Action(
    name="ENGAGE_WITH_SIDEARM",
    preconditions={"intruder_visible": True, "armory_breached": True},
    effects={"intruder_eliminated": True},
    cost=8.0,    # higher than ENGAGE (with rifle) because the sidearm is weaker
)
```


First-cut cost analysis (and why the obvious cost is wrong):


When `armory_breached` is True, MOVE_TO_ARMORY's precondition `armory_accessible: True` is no longer satisfied. The original plan (RAISE_ALARM → MOVE_TO_ARMORY → GRAB_RIFLE → MOVE_TO_RALLY → ENGAGE, cost 13) is blocked at step 2. The planner searches for alternatives: ENGAGE_WITH_SIDEARM has `armory_breached: True` and `intruder_visible: True` as preconditions and produces `intruder_eliminated: True`. The new plan is RAISE_ALARM → ENGAGE_WITH_SIDEARM, cost 1 + 8 = 9.


So far so good — *when armory is breached*. But check the case where the armory is **accessible** (`armory_breached: False` and `armory_accessible: True`): both paths are viable, and the planner picks the cheaper one. With ENGAGE_WITH_SIDEARM at cost 8, the sidearm path totals 9 and the rifle path totals 13; the planner picks the sidearm path even when the rifle is available, which is **wrong** on the design intent ("prefer rifle when available").


The fix is to raise ENGAGE_WITH_SIDEARM's cost so the sidearm plan is always more expensive than the rifle plan when both are viable. The rifle plan is 13; setting ENGAGE_WITH_SIDEARM = 15 makes the sidearm plan 16, so the planner picks the rifle path whenever the rifle path is feasible and falls back to the sidearm only when the rifle path is blocked. The corrected catalog entry is `ENGAGE_WITH_SIDEARM(..., cost=15)`.


The cost-tuning lesson in miniature: GOAP's behavior is controlled by cost. The same catalog with different costs produces different plans. The design intent ("prefer rifle when available, sidearm when blocked") translates to a cost constraint (sidearm cost > rifle-path total cost). When adding actions to a GOAP catalog, always verify that the planner picks the new action *only* in the intended situations, then tune costs until it does.


### Think Deeper


**Q1.** GOAP composes action sequences at runtime; BTs execute pre-authored trees. Both can produce the same observable behavior in many cases. When is the cost of GOAP's runtime planning justified, and when is a BT's authored branching the better engineering choice? Argue for one specific case in each direction.


**Discussion:** The tradeoff sits in *combinatorial branching*. A BT branch must be authored once; a GOAP action must be authored once. If the design has 5 actions that combine into 8 plausible sequences, both patterns work; the BT may be slightly simpler since the eight sequences are explicit. If the design has 20 actions that combine into thousands of plausible sequences (the F.E.A.R. case, where each soldier's situation is unique), GOAP wins because the planner composes the right sequence without the designer enumerating.


**Case for GOAP being justified**: a F.E.A.R.-style combat scenario where each soldier's actions depend on the soldier's position, cover availability, ammo state, squad-role assignment, current threats, and tactical objective. Across these variables, the space of "correct" action sequences is genuinely huge. Pre-authoring each sequence in a BT would require thousands of branches; many would be redundant or contradictory; maintenance would be a nightmare. GOAP composes sequences from action primitives; the designer authors 15-20 actions; the planner produces sequences for every situation. This is the GOAP win condition and it's why F.E.A.R. used it.


**Case for BT being the better choice**: a Guard Captain's patrol behavior. The actions are limited (walk to next waypoint, pause, look around, mutter). The "plan" is essentially fixed: walk the route, look at the boundaries, repeat. Pre-authoring this as a BT loop is ten lines; running a GOAP planner each tick for "achieve patrol-complete" produces the same sequence but pays planner overhead. Even more: the design intent for patrol is intentionally repetitive; the planner's flexibility (producing different sequences each run) would actively hurt the believability target of "boring routine guard work." The BT's fixed structure matches the design intent.


The deeper principle: **GOAP shines when the design needs *emergent* sequences; BT shines when the design needs *authored* sequences.** Combat is emergent; patrol is authored. Most NPCs have some of each, which is why production stacks layer GOAP inside specific BT subtrees rather than choosing one or the other. The Guard Captain ships exactly this layering: BT supervisor with a GOAP module invoked from the raid-response subtree.


A useful follow-up: if you're designing a new NPC and unsure whether to reach for GOAP, ask "how many distinct action sequences does this NPC need to produce?" If the answer is in single digits, BT is fine. If the answer is in the dozens or hundreds, consider GOAP for that specific behavior. The threshold is "would I get tired of authoring all the sequences explicitly?"


**Q2.** The chapter describes action costs as "the design knob" for tuning GOAP behavior. But cost-as-design-knob has limitations: tuning costs is non-intuitive, and changing one cost can have surprising side effects on other plans. What are some alternatives to cost-based tuning, and what tradeoffs do they introduce?


**Discussion:** Cost-based tuning is the classical GOAP knob and it works, but it has real ergonomic problems for designers.


**Limitation 1**: costs are *globally* compared. Increasing the cost of one action makes that action less preferred everywhere, not just in the situation the designer was tuning for. A designer who increases ENGAGE_WITH_SIDEARM cost to discourage its use in the rifle-available case also discourages its use in legitimate sidearm-only cases, possibly to the point where the planner returns "no plan found."


**Limitation 2**: costs are *non-intuitive*. A designer wanting "always prefer rifle over sidearm" has to figure out the right cost delta. Too small a delta and the planner still picks sidearm sometimes; too large and the planner overflows or finds weird workarounds. The right delta depends on the rest of the catalog's costs.


**Limitation 3**: costs *interact*. Changing one cost can shift the planner's preference across many other situations, and the interactions aren't obvious without running the planner against many starting states.


Alternatives:


**Alternative A: Goal-stack priority.** Instead of a single goal, the NPC has a stack of goals with priorities. The planner tries the highest-priority goal first; if no plan exists, it falls to the next. This separates "what we're trying to achieve" from "how to achieve it." F.E.A.R. used this; goals like "satisfy target proximity" and "eliminate target" sat in a priority stack with rules for activation. Tradeoff: now you have to design the goal stack as well as the actions; the design complexity moves rather than shrinks.


**Alternative B: Precondition-based selection.** Instead of cost-based preference, certain actions have *exclusive* preconditions that make them mutually exclusive paths. ENGAGE_WITH_SIDEARM with precondition `has_rifle: False` would be picked only when the rifle path is impossible; cost becomes irrelevant for path selection. Tradeoff: requires careful precondition design, and edge cases where neither path applies become "no plan found" failures that need handling.


**Alternative C: Hierarchical task networks (HTN).** A different planning formalism where high-level tasks are decomposed into subtasks via designer-authored decomposition rules. The designer authors the decomposition, not the costs; the planner navigates the hierarchy. HTN ships in some commercial titles and feels more designer-friendly for behavior trees with planned subtrees. Tradeoff: HTN's expressive power and authoring model are different; the planner-search shape changes.


**Alternative D: Utility-based action selection** (Chapter 12 preview). Each action scores itself with a utility function; the highest-scoring action is picked. The "plan" is implicitly the sequence of highest-utility actions over time. Tradeoff: utility doesn't produce explicit multi-step plans the way GOAP does; behaviors that require committing to a sequence (move to armory, then grab rifle — both are needed; doing either alone is incomplete) are harder to express.


In production, hybrids of these alternatives are common. F.E.A.R. used GOAP costs combined with a goal-stack priority; many post-F.E.A.R. games used HTN or utility selection layered on top of BT supervisors; some used GOAP only for very specific subtrees with heavily-tuned costs and treated other behaviors with BT-only logic.


The deeper lesson: **planning systems are about tradeoffs between authorability, computational cost, and emergent quality.** No formalism is dominant; the choice depends on the design intent, the team's skills, and what shipped well in similar games. GOAP is one option; utility is another (Chapter 12); HTN is a third; pure BT is a fourth. The book covers GOAP and utility because they're the most-shipped; HTN is a worthwhile follow-up read if your design needs more authored structure than GOAP provides.


## Chapter Summary


**Goal-Oriented Action Planning (GOAP)** lets an NPC compose action sequences at runtime by searching a space of designer-authored actions, each with **preconditions** and **effects**, to find a chain that transforms the current world state into a desired goal state. The search is A* over the action space with action cost as edge cost. The pattern is borrowed from STRIPS, a 1971 AI formalism.


Four components: **world state** (a set of facts), **action catalog** (designer-authored), **goal** (a desired subset of facts), **planner** (A* over actions). The action representation has preconditions, effects, and a designer-tuned cost. The cost is the design knob: by tuning costs, designers shift which alternative the planner picks across situations.


The Guard Captain's raid-response plan composes from a seven-action catalog (RAISE_ALARM, MOVE_TO_ARMORY, UNLOCK_ARMORY, GRAB_RIFLE, MOVE_TO_RALLY, ENGAGE, PURSUE_INTRUDER) and ships as a specific subtree inside his BT. The BT supervisor invokes the GOAP planner when raid-response goals are active; the rest of his decision-layer remains pure BT. **GOAP is a specialized module, not a supervisor**.


The **squad coordinator** is rule-based, separate from GOAP. It uses full squad-level knowledge to assign roles (FLANKER, SUPPRESSOR, ATTACKER, HOLD) to squad members; the assigned role modifies each member's GOAP goal facts. This is the F.E.A.R. architecture — and the **F.E.A.R. folklore** ("GOAP makes the soldiers flank") is wrong on the engineering. Jeff Orkin's MIT thesis (2006) and GDC 2006 talk are the canonical citations; the correct decomposition is GOAP per-soldier + rule-based squad coordinator + bark system for audible coordination.


GOAP has shipped in *F.E.A.R.* (2005), *Just Cause 2* (2010), various Crytek and Avalanche titles, and a number of indie games whose developers cite Orkin's thesis. The pattern is less ubiquitous than BT but well-established for situations where designer enumeration breaks down.


When GOAP buys something a BT can't: large action-sequence spaces, world-state-dependent best sequences, acceptable A* runtime cost. When BTs are sufficient: authored sequences, small action spaces, fixed behavior intent. Most NPCs have both; production stacks layer GOAP inside specific BT subtrees rather than choosing one or the other.


Chapter 12 covers **utility AI**, a different planning approach where actions score themselves with utility functions and the NPC picks the highest scorer. The Sims is the canonical example. The Guard Captain will get utility AI for his off-duty behavior selection (deciding among PATROL, EAT, CHAT, SMOKE based on need values). Chapter 13 adds decision tables and trees as designer-authored alternatives; Chapter 14 covers planning under uncertainty. By Chapter 15 we move into spatial AI.


## Further reading


- Jeff Orkin, "Three States and a Plan: The AI of F.E.A.R.," GDC 2006 + MIT master's thesis (2006) — both freely available; the canonical GOAP shipped reference.
- Richard Fikes and Nils Nilsson, "STRIPS: A New Approach to the Application of Theorem Proving to Problem Solving" (Artificial Intelligence, 1971) — the academic source for the operator representation GOAP borrows.
- Avalanche Studios dev talks on *Just Cause 2* enemy AI — GOAP in an open-world combat context.
- Steve Rabin (ed.), *Game AI Pro* — multiple chapters on shipped GOAP-derived systems with implementation details.


---

© Socratopia — socratopia.app← PreviousFSM vs Behavior Tree vs HybridNext →Utility AI•*The F.E.A.R. folklore "GOAP made the soldiers flank" is wrong on the engineering — flanking came from a separate squad coordinator plus the bark system. Chapter 12 hands the Captain to utility AI for his off-duty choices. Want to score behaviors together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: Utility AI


A designer at a Sims-like studio once described the problem this way: "imagine a character with twelve drives, each with its own decay curve, and forty possible actions in the room they're in right now. You don't want to write a BT for that — you'll have a thousand branches and tuning will be impossible. You want to *score* the options."


The Guard Captain has a small version of the same problem. Between patrol shifts he can: continue patrolling (the conscientious choice), walk to the mess hall and eat (if hungry), find Guard B and chat (if bored), step outside for a smoke (if his fatigue is high), or, if the design lead's joke about this gets approved, sleep at his post (he gets in trouble if seen).


The behaviors are not strictly ordered by priority. The right choice depends on multiple continuous signals: how hungry is he, how tired is he, how socially deprived, how visible is his sergeant, how many smoke breaks has he already had this shift. Authoring this as a BT means lots of weighted conditions and threshold comparisons. Authoring it as GOAP means defining goal states for each behavior (eaten, slept, etc.) and switching among goals on tick-by-tick triggers, which is awkward.


**Utility AI** is the natural pattern. Each candidate action scores itself with a utility function based on the current state; the NPC picks (or weighted-samples) the highest-scoring action. The decision is a single argmax over continuous-valued scores rather than a tree of discrete branches.


The pattern was made famous by *The Sims* (Will Wright, Maxis, 2000 onward), where Sims decide what to do next by scoring objects in their environment against their internal needs. By the end of this chapter you will know utility-AI's structure, the four standard utility components, when to use weighted-random vs argmax selection, and you will have built an off-duty behavior selector for the Captain that picks among five behaviors using need-and-object-affordance scoring.


## 12.1 What utility AI is


### Definition: Utility AI


**Utility AI** is a decision pattern in which each candidate action is scored by a **utility function** based on the current world and agent state, and the agent picks the highest-scoring action (or samples weighted by score). The utility function combines factors like the agent's needs, the action's affordances, situational modifiers, and urgency signals into a single numeric score per candidate.


In plain language, this means: utility AI is "everyone votes; the winner acts." Each action says "given the current state, my score is X"; the system picks the action with the highest X. The voting is continuous-valued, which means the agent's choice changes smoothly as the underlying state changes.


The four standard utility components, layered into the score:


1. **Need**: how much does the agent want this kind of outcome right now? (Hunger, social need, fatigue.)
2. **Object affordance**: what does the action offer? (The fridge offers EAT; the bed offers SLEEP; a sergeant offers REPORT.)
3. **Modifier**: situational factors. (Eating is less appealing if the food smells bad; sleeping is less appealing if the bed is wet.)
4. **Urgency**: time-pressure or threshold-crossing factors. (At critical fatigue, sleep gets a big urgency bonus.)


Combining the four:


```
score(action) = (need_satisfaction × object_quality × modifier) ^ urgency_exponent
```


There are many variants. The Sims used a specific multiplicative form; other systems use additive, polynomial, or sigmoidal combinations. The principle is the same: a small number of factors combine continuously into a single score.


> ### Pattern vs Problem
>
>
> **The pattern**: "score each option with a utility function and pick."


> **The problem**: designers want to tune continuous tradeoffs, not branches. When the design says "the Captain should eat sometimes but not when he's exhausted, unless he's also very hungry, in which case he should still eat first," writing this as a BT requires nested conditions and tweaking the thresholds. Writing it as utility AI requires tuning curves: how steep is the hunger curve? How does fatigue dampen the hunger score? Designers tune the curves, the system picks among options accordingly, and the same curves produce smooth behavior across all situations.


## 12.2 Utility curves


The signature of utility AI is **curves**: each input (need value, situational signal) is converted to a 0-1 score via a curve, and the curves multiply or combine into the overall utility.


Common curve shapes:


**Linear**: score scales linearly with input. Simple but rarely the right answer for need signals.


```
linear(x) = clamp(x, 0, 1)
```


**Sigmoid**: score is low at low values, rises steeply through a midpoint, saturates at high values. Standard for "threshold-like" decisions where the response should be flat-then-sudden.


```
sigmoid(x, midpoint=0.5, steepness=10) = 1.0 / (1.0 + exp(-steepness * (x - midpoint)))
```


**Piecewise**: explicit control points define a custom shape. Designer-tuned tables (e.g., "at hunger=0, score=0; at hunger=0.4, score=0.1; at hunger=0.7, score=0.6; at hunger=1.0, score=1.0") allow per-behavior tuning.


**Power**: score is `x^n` for `n > 1` (concave-up) or `0 &#x3C; n &#x3C; 1` (concave-down). Concave-down (e.g., square root) is used when small inputs should have proportionally large effect; concave-up is used when only large inputs matter.


The Captain's hunger-to-EAT-score curve might be a sigmoid centered at 0.6 with steepness 8: low effect when hunger is below 0.5, rapidly rising effect above. The fatigue-to-SMOKE-score curve might be a piecewise: 0 below 0.3, 0.4 at 0.6, 0.9 at 0.9 (smoking only attractive when fatigue is substantial).


The curves *are* the design knobs. Tuning them is to utility AI what hysteresis tuning is to FSMs and cost tuning is to GOAP. Designers spend most of their utility-AI time on curves.


## 12.3 Object affordances


The Sims' insight: actions don't exist in a vacuum; they live in objects.


A bed offers SLEEP. A fridge offers EAT_MEAL. A toilet offers RELIEVE_BLADDER. A bookshelf offers READ. A guard's sergeant offers REPORT_FOR_DUTY. An NPC's possible actions are determined by what objects are within range, and the actions' attributes (need-satisfaction amount, time to complete, quality) are attributes of the objects.


This is **object-driven utility AI**. The action catalog is not a fixed list per NPC; it's derived from the surrounding objects each tick. The NPC's "decide" function iterates over nearby objects, calls each object's `affordances` to get candidate actions with their utility components, scores each candidate, and picks.


```
def utility_decide(npc, world):
    nearby = world.objects_near(npc.position, radius=15.0)
    candidates = []
    for obj in nearby:
        for affordance in obj.affordances:
            if affordance.preconditions_met(npc, obj):
                score = compute_utility(npc, obj, affordance)
                candidates.append((score, obj, affordance))
    # Optionally include "do nothing" or default behaviors.
    candidates.append((default_utility(npc), None, IdleAction()))
    # Pick the highest-scoring candidate.
    candidates.sort(key=lambda x: x[0], reverse=True)
    return candidates[0]
```


Object-driven utility AI scales naturally with the world: add a new object type (a vending machine, say), tag it with affordances (BUY_SNACK, satisfies hunger), and every NPC near a vending machine has a new option without changes to NPC code.


It also enables emergent variety: an NPC in a sparse environment has few candidates; an NPC in a rich environment has many. The Sims's distinctive feel — "let me see what's around and pick the most appealing thing" — comes directly from this object-driven structure.


### Definition: Object Affordance


In utility AI, an **affordance** is an action that an object offers to nearby NPCs, with attributes describing what need it satisfies, how much, with what quality, and what preconditions it requires. The set of affordances available to an NPC each tick is determined by what objects are within interaction range.


In plain language, this means: actions are attached to objects in the world, not to the NPC. The NPC picks among nearby-object affordances; if a new object enters range, new affordances become available; if an object leaves range, its affordances disappear.


## 12.4 The Guard Captain's off-duty utility selector


The Captain's off-duty behaviors as utility candidates. The relevant needs are `hunger`, `fatigue`, `social_need`, and `risk` (visibility of the sergeant). Behaviors:


```
# Behavior: PATROL (default; always available)
def utility_patrol(captain, world):
    base = 0.3   # baseline appeal of being conscientious
    # Higher when other needs are low (nothing more interesting to do).
    nothing_else_score = (1 - captain.hunger) * (1 - captain.fatigue) * (1 - captain.social_need)
    return base + 0.5 * nothing_else_score


# Behavior: EAT (requires nearby mess hall object)
def utility_eat(captain, mess_hall):
    if mess_hall is None:
        return 0
    need = sigmoid(captain.hunger, midpoint=0.5, steepness=8)
    quality = mess_hall.food_quality   # 0 to 1
    fatigue_modifier = 1 - 0.3 * captain.fatigue   # eating less appealing when very tired
    urgency = 1.5 if captain.hunger > 0.85 else 1.0
    return (need * quality * fatigue_modifier) ** urgency


# Behavior: CHAT_WITH_GUARD_B (requires Guard B nearby and idle)
def utility_chat(captain, guard_b):
    if guard_b is None or guard_b.is_busy():
        return 0
    need = sigmoid(captain.social_need, midpoint=0.6, steepness=6)
    sergeant_visible_penalty = 0.3 if captain.sergeant_visible() else 1.0
    return need * sergeant_visible_penalty


# Behavior: SMOKE (requires not-sergeant-visible)
def utility_smoke(captain):
    if captain.sergeant_visible():
        return 0   # can't risk it
    fatigue_score = piecewise(captain.fatigue, points=[(0, 0), (0.3, 0), (0.6, 0.4), (0.9, 0.9), (1.0, 1.0)])
    smoke_break_cooldown = 0 if captain.smokes_this_shift >= 3 else 1
    return fatigue_score * smoke_break_cooldown


# Behavior: SLEEP_AT_POST (very high risk, satisfies fatigue immediately)
def utility_sleep_at_post(captain):
    if captain.sergeant_visible():
        return 0   # not even tempted with the sergeant watching
    fatigue_score = piecewise(captain.fatigue, points=[(0, 0), (0.8, 0), (0.95, 0.3), (1.0, 0.7)])
    risk_modifier = 0.4   # constant penalty: even at max fatigue, this is risky
    return fatigue_score * risk_modifier
```


Each tick, all five utility functions run; the highest score wins; the Captain executes the chosen behavior. As his hunger climbs, the EAT score crosses the PATROL score and he heads to the mess hall. As his fatigue grows during a long alert shift, SMOKE becomes attractive, then SLEEP_AT_POST. As Guard B comes off duty and idles nearby, CHAT becomes available and may win.


The behaviors don't need explicit transitions among them. The utility function is the transition rule. As state changes continuously, the chosen action shifts smoothly, sometimes dramatically (a sudden hunger spike crosses a threshold and EAT wins decisively), sometimes gradually.


## 12.4.1 Non-stealth worked example: a 4X civilization choosing a next research target


The Captain's off-duty selector picks among 5 small behaviors using 4 emotional indicators. Utility AI scales up cleanly to much bigger decisions; the canonical case is 4X strategy. Consider a Civilization-style AI civilization picking which technology to research next out of 12 available techs. The decision is strategic, not reactive; it's made once per turn, not per tick. But the structure is identical.


```
def utility_research_tech(civ, tech, world):
    # Component 1: Strategic need — does this tech serve the civ's current goals?
    if civ.current_focus == Focus.MILITARY:
        if tech.category == Category.MILITARY:
            need = 0.9
        elif tech.category == Category.ECONOMIC:
            need = 0.4    # economy supports war indirectly
        else:
            need = 0.1
    elif civ.current_focus == Focus.SCIENCE:
        need = 1.0 if tech.category == Category.SCIENCE else 0.3
    # ... etc for other foci

    # Component 2: Prerequisite progress (object affordance, spatial version)
    # Techs that complete a tech tree branch the civ is already invested in score higher.
    completes_branch_bonus = 0.3 * civ.investment_in_branch(tech.branch)

    # Component 3: Modifier — opponent posture.
    # If a neighbor is significantly ahead in military, defensive tech is more valuable.
    defensive_modifier = 1.5 if civ.is_threatened_by_neighbor() and tech.is_defensive else 1.0

    # Component 4: Urgency — turn-count pressure.
    # Late game: techs that win the science victory get a huge multiplier.
    if world.turn_count > 250 and tech.is_victory_path:
        urgency = 2.0
    else:
        urgency = 1.0

    return (need * (1 + completes_branch_bonus) * defensive_modifier) ** urgency
```


Each turn, the civ runs this utility on all 12 candidate techs and picks argmax. Across the four components — need (strategic focus alignment), affordance (tech tree position), modifier (opponent posture), urgency (game-stage pressure) — the same four-component schema from §12.1 carries over directly to a 4X strategic decision that has nothing to do with stealth or NPC patrol.


What changes between this and the Captain's selector: the **timescale** (per-turn vs per-tick), the **action space size** (12 candidates vs 5), and the **action interpretation** (a decision that plays out over dozens of turns vs a behavior the NPC will switch out of in seconds). What doesn't change: the structure of the utility function, the curve-tuning workflow, or the argmax-vs-weighted-random tradeoff (§12.5). 4X games typically use argmax with a small "personality bias" added per civ to produce variety across civilizations (Aggressive Caesar prefers military techs slightly even when the math doesn't quite favor it; Scientific Gandhi prefers science).


This is the diagnostic generalization: utility AI is a *decision pattern*, not a stealth-game-specific tool. The Sims uses it for life-sim NPCs (§12.3 object affordances). The Captain uses it for off-duty behavior. 4X games use it for strategic choices. Sports games use it for play-calling (Ch 13 §13.7 has the basketball example). The pattern works wherever continuous-valued scoring beats discrete branching, which is most places designers want to tune by curves rather than thresholds.


## 12.5 Argmax vs weighted-random selection


The standard utility-AI selection is **argmax**: pick the action with the highest score. But weighted-random selection (sampling proportional to score) is also common.


**Argmax**: deterministic; the same scores produce the same choice. Predictable, debuggable, but can produce repetitive behavior when scores are close to each other.


**Weighted-random (typically softmax with a temperature parameter)**: stochastic; multiple actions get probabilistic shares of selection. Produces variety, makes NPCs feel less mechanical, harder to predict.


The choice depends on design intent. The Sims used weighted-random with a temperature low enough that high-scoring actions dominated but low-scoring options occasionally surprised. The Guard Captain's off-duty selector probably wants argmax: the believability target is "he picks the most-appealing thing"; randomization would feel like indecision.


A common compromise: argmax with a **tie-breaking randomness**. When the top two scores are within 5% of each other, randomize; otherwise take argmax. This eliminates the "two scores hovering at 0.6" deterministic-flip problem (the Captain switches behaviors as the scores cross each other every tick) while keeping behavior crisp when one action is clearly best.


## 12.6 What Shipped Games Actually Do


Utility AI has shipped in a notable handful of titles. A few citations.


**The Sims (Maxis / EA, 2000 onward).** The canonical example. Will Wright's design philosophy emphasized object-affordance-driven utility; Ken Forbus's published academic work on Sims AI describes the architecture in detail. The Sims's distinctive "let me see what's around and pick" behavior comes directly from utility AI. The franchise has shipped six major versions and many spinoffs; the utility-AI substrate has been remarkably durable.


**Sims-like and life-simulation genres.** The Sims's success spawned many imitators and successors: *Tropico*, *Project Zomboid*'s civilian NPCs, various survival-game neutrals, and (most of) the life-sim genre. Utility AI is the genre's default.


**Civilization series NPC AI** (Sid Meier's design philosophy; various Firaxis dev talks). Civilization's AI civilizations use utility-style scoring for many high-level decisions: which technology to research, which city to build next, which diplomatic action to take. The scoring is hand-tuned and the action space is large; pure BT or pure GOAP would struggle.


**Various AAA NPCs' high-level goal selection.** Many BT-driven combat NPCs use utility scoring *inside* their BT to pick the highest-scored among multiple combat tactics. F.E.A.R.'s goal selector had utility-flavored prioritization; many post-F.E.A.R. games' GOAP goal selectors do too. Utility AI in this role is "utility at the *meta* layer; reactive or planning at the execution layer."


**Galactic Civilizations and 4X NPCs** (Stardock dev talks). Strategic-layer AI in 4X games has used utility scoring for decades, often with elaborate scoring functions for evaluating moves across long time horizons.


What's *not* utility-AI-based: most reactive combat AI (BT is the dominant pattern). Most simple NPCs (FSM is sufficient). Procedural-content systems (Chapter 20 is a different conversation). The AI Director (Chapter 21 is utility-AI-flavored but at the experience layer, not the NPC layer).


### Common Misconception


It's tempting to assume utility AI is a "soft" or "fuzzy" alternative to BTs and GOAP, suitable mainly for simulations like The Sims and not for "serious" combat AI. The truth is more nuanced: utility AI is excellent for *picking among continuous-valued alternatives* whether the alternatives are life-sim or combat. Many shipped AAA combat AIs use utility scoring for tactical decisions (which cover position is best, which combat tactic to invoke); it's just that the *supervisor layer* of those AIs is usually BT, with utility nested inside specific subtrees. The misconception leads engineers to underuse utility for tactical decisions where it would shine. The right framing: utility AI is one tool in the toolbox; BT and GOAP are others; combine them based on which decision needs which pattern.


## 12.7 Exercises


### Concept Check


**Q1.** Define **utility AI** and name the four standard utility components.


Hint
See §12.1.


**Answer:** Utility AI is a decision pattern in which each candidate action is scored by a **utility function** based on the current world and agent state, and the agent picks the highest-scoring action (or samples weighted by score). The utility function combines factors into a single numeric score per candidate. The four standard components are: (1) **need**, how much the agent wants this kind of outcome right now (hunger, fatigue, social need); (2) **object affordance**, what the action offers (the bed offers SLEEP; the fridge offers EAT); (3) **modifier**, situational factors that scale the score (eating is less appealing when food is bad); (4) **urgency**, time-pressure or threshold-crossing factors (at critical fatigue, sleep gets a big urgency bonus). Common combinations are multiplicative (`need × object_quality × modifier ^ urgency`) or additive; the exact form is one of the design knobs.


**Q2.** Explain the difference between **argmax** and **weighted-random** (softmax) selection in utility AI, and identify when each is appropriate.


Hint
See §12.5. Both have legitimate uses.


**Answer:** **Argmax** selection deterministically picks the action with the highest score; the same scores produce the same choice. It is predictable, debuggable, and crisp. It is appropriate when the design intent is "the agent picks the best option"; randomness would read as indecision. The Guard Captain's off-duty selector uses argmax because the believability target is decisive choice.


**Weighted-random** (typically softmax with a temperature parameter) samples among actions proportional to their scores. The agent sometimes picks a sub-optimal option, producing variety and unpredictability. It is appropriate when the design intent values *variety* over *optimality*: NPC behaviors that should feel non-mechanical, repeat-play simulations where the player should see different choices on different runs, or agents whose believability target is "casually undecided" (e.g., the Sims' Sims, where part of the charm is watching them occasionally pick odd things).


A common compromise is **argmax with tie-breaking randomness**: when the top two scores are within a small threshold (5%, say), randomize among the top; otherwise take argmax. This eliminates the "two scores hovering near a tie" deterministic-flip problem while keeping behavior crisp when one option is clearly best.


**Q3.** What is an **object affordance**, and how does object-driven utility AI scale naturally with the game world?


Hint
See §12.3.


**Answer:** An object affordance is an action that an object offers to nearby NPCs, with attributes describing what need it satisfies, how much, with what quality, and what preconditions it requires. The set of affordances available to an NPC each tick is determined by what objects are within interaction range. Object-driven utility AI scales naturally with the game world because adding new content automatically expands NPC behavior: tag a new object (e.g., a vending machine) with its affordances (BUY_SNACK, satisfies hunger by 0.4, costs money), and every NPC near that object has a new option without changes to NPC code. Removing or moving objects similarly updates the action space without code changes. NPCs in sparse environments have few candidates; NPCs in rich environments have many. The pattern's distinctive "let me see what's around and pick" feel comes from this object-driven structure.


### Application Problems


**Q1.** *Utility function design.* Design a utility function for a Sims-style NPC's decision to WATCH_TV. The relevant need is `entertainment_need` (0-1). The TV is the affording object, with attributes `picture_quality` (0-1) and `currently_showing_interesting_show` (boolean). The TV is in the same room as the NPC; the room is shared with another NPC who is currently sleeping (so volume should be a modifier). Write the utility function with at least three components and explain each.


Hint
Need, object affordance, modifier, urgency. Sleeping NPC suggests a modifier.


**Answer:**


```
def utility_watch_tv(npc, tv, room):
    # Component 1: Need (sigmoid on entertainment_need, midpoint 0.5, steepness 6)
    need = 1.0 / (1.0 + math.exp(-6 * (npc.entertainment_need - 0.5)))

    # Component 2: Object affordance
    # Quality based on picture quality + interesting-show bonus.
    quality = tv.picture_quality
    if tv.currently_showing_interesting_show:
        quality = min(1.0, quality + 0.3)

    # Component 3: Modifier - sleeping NPC in room dampens score
    sleeping_modifier = 0.6 if any(other.sleeping for other in room.occupants if other != npc) else 1.0

    # Component 4: Urgency - if entertainment_need very high, push score up
    urgency = 1.3 if npc.entertainment_need > 0.85 else 1.0

    return (need * quality * sleeping_modifier) ** urgency
```


Explanation of components:


**Need**: a sigmoid on `entertainment_need` with midpoint 0.5 and steepness 6. At low need (below 0.3), the score is near 0; at high need (above 0.7), the score saturates near 1. The sigmoid shape produces "flat-then-rapid-rise" behavior matching the believability target: when not bored, watching TV is unappealing; when bored, it becomes appealing fast.


**Object affordance** (quality): based on the TV's picture quality, with a bonus when the show is interesting. The bonus is capped at 1.0 to prevent over-flow. This is the affordance attributes of the TV being incorporated into the score.


**Modifier** (sleeping NPC): the score is multiplied by 0.6 if any other room occupant is sleeping. This represents the social-cost modifier: watching TV at high volume when someone is sleeping is rude, so the NPC is somewhat dissuaded. The exact value (0.6) is a design knob; tuning it determines how strongly NPCs avoid disturbing sleepers.


**Urgency**: at very high need (above 0.85), the score is raised to power 1.3, pushing it up to crowd out alternatives. This produces "decisive boredom" behavior: at extreme boredom, the NPC will watch TV even with the sleeping-NPC penalty.


The function combines four components multiplicatively (then exponentiated by urgency), matching the Sims' general utility form. Designers tune the sigmoid midpoint and steepness, the modifier value (0.6), and the urgency threshold/exponent to dial in the behavior across playtest. The function is small and readable; that's by design — utility AI's strength is in many small functions that compose, not in one big function.


**Q2.** *Apply to the Guard Captain.* The off-duty utility selector in §12.4 has five candidates. Suppose playtest reveals an issue: the Captain spends too much time chatting with Guard B at the expense of patrolling. The design wants to dampen CHAT_WITH_GUARD_B without eliminating it. Three options are proposed. **Option A**: lower the social_need-to-score curve. **Option B**: add a "time since last chat" cooldown modifier (chat is less appealing right after a previous chat). **Option C**: raise the PATROL baseline. Which option preserves the design intent best, and why might Options A and C have unintended consequences?


Hint
Each option shifts the relative ordering of behaviors. Some shifts are local (affect only one comparison), others are global. Identify which is which.


**Answer:** **Option B (cooldown modifier on CHAT) preserves design intent best.**


Why Option B is right: the cooldown modifier is *local* to CHAT, affecting only how often the Captain chats. It does not change how he weighs eating, smoking, sleeping, or patrolling. A cooldown of, say, 5 minutes since last chat (with score reduced by half during cooldown) makes CHAT less attractive right after a chat without affecting any other behavior balance. After the cooldown elapses, CHAT returns to normal scoring. The design intent — "chat sometimes, not too often" — is exactly encoded.


Why Option A (lower the social_need curve) has unintended consequences: changing the social_need curve dampens CHAT *globally*, including in cases where the design intent is "the Captain should chat when his social_need is genuinely high after a long shift." Dampening the curve enough to fix the "chats too much" complaint may make CHAT not score high enough even in the cases where chat is the right call. The intervention is in the wrong place: the problem is *frequency*, not *threshold*, so fixing the threshold creates a tradeoff between "chats too much" and "rarely chats even when very lonely." The cooldown approach (B) targets frequency directly.


Why Option C (raise the PATROL baseline) has unintended consequences: raising PATROL's baseline makes PATROL beat *every* other behavior more often, not just CHAT. The Captain would now also patrol when he's hungry (skipping EAT), fatigued (skipping SMOKE), or should be sleeping. The intervention affects every behavior pairing, not just the CHAT-vs-PATROL pairing that's the actual problem. The "fix" creates new bugs: now the Captain skips meals and smoke breaks too.


The deeper lesson: utility AI's interactions are global (every behavior is compared against every other), so local tuning interventions (cooldowns on one specific behavior) are usually preferable to global tuning interventions (changing baselines or curve shapes). Option B is a local intervention; A and C are global. When playtest reveals a specific frequency or balance issue, prefer local interventions: per-behavior cooldowns, per-behavior decay modifiers, per-behavior caps. They produce predictable changes; the global interventions produce surprising side effects.


A useful follow-up: if the design specifies that the Captain should chat at most once every 10 minutes regardless of how lonely he is, the cooldown is the natural mechanism. If the design specifies that the Captain should chat less often *and* be slightly more diligent about patrol, *both* B (cooldown) and a small C (modest baseline raise) might be the right combination. The right answer is usually a combination of small local interventions rather than one large global change.


### Think Deeper


**Q1.** Utility AI's central appeal is "designers tune curves, not branches." But curves have their own complexity: shape, midpoint, steepness, modifier weights. Is "curve tuning" really easier than "branch tuning"? Argue both sides and identify the design-team-skill prerequisites for each pattern.


**Discussion:** This is a real tension and the answer depends on the team's skills and the design problem at hand.


**Argument that curve tuning is easier:**


A single sigmoid curve replaces multiple if/elif branches with thresholds. Instead of `if hunger > 0.4: eat_priority = 1; elif hunger > 0.7: eat_priority = 5`, the designer tunes the sigmoid's midpoint (where the steep rise is) and steepness (how fast the rise). Two parameters replace multiple branches; the resulting behavior is continuous and natural. Designers who think in terms of curves and gradients find this intuitive.


Curve tuning also handles edge cases automatically. The sigmoid produces a smooth transition; the branched version has discrete jumps at each threshold. The smoothness is the design intent (the NPC's interest should rise gradually, not jump); the branches require designers to explicitly tune each threshold to avoid jumps.


And the math composes: the curve outputs combine multiplicatively into the overall score. Designers don't have to think about "if hungry AND tired, what's the priority?" — the curves handle it via score multiplication.


**Argument that curve tuning is harder:**


Many designers have trained on rule-based and BT-style thinking. Curves are a different mental model — continuous, mathematical, harder to reason about. A junior designer asked "make the NPC chat less" can intuitively find the chat branch and change a threshold; the same designer asked the same thing in a utility-AI system has to identify which curve component to adjust (the need curve, the modifier, the urgency exponent) and tune it without being sure which one is producing the observed behavior.


Curves also interact in non-obvious ways. Changing the hunger curve's midpoint may affect not just EAT scoring but also EAT-vs-SLEEP comparisons in cases where both are high. The interactions are global (every pair of utility scores is compared), so local changes can have non-local effects (the §12.7 Q2 case above). Branch-based systems have cleaner local-changes-have-local-effects properties.


And debug tooling for curves is harder. A branch can be inspected in code; a curve's effect requires plotting the curve at various input values, which requires more sophisticated tooling.


**The honest synthesis:**


Curve tuning is easier for designers who think in continuous terms; branch tuning is easier for designers who think in discrete terms. Most modern game design has elements of both. The Sims's design culture was strong on continuous-tuning; many shooter design cultures lean discrete-tuning.


The team-skill prerequisite for utility AI: a design culture that's comfortable thinking about needs, modifiers, and tradeoffs as continuous values; designers who can read and adjust curves; engineering tooling that lets designers see curve shapes and their interactions live.


The team-skill prerequisite for BT-based tuning: a design culture that's comfortable with priority lists and threshold values; designers who can read trees and modify conditions; engineering tooling that lets designers see the tree structure and edit it.


Neither is intrinsically better. Teams should pick patterns that match their design culture and invest in tooling that supports the chosen pattern. The Guard Captain in this book uses BT for most behaviors (matching most studios' BT habit) and utility AI for one specific behavior cluster (off-duty selection) where utility is the natural fit. The hybrid is the realistic shipped reality: most patterns appear, mixed in each NPC, depending on which specific decision needs which pattern.


**Q2.** Object affordances enable "behaviors scale with content" — adding objects adds NPC options without code changes. Is this a pure win, or does it create new problems? When might you *want* to restrict object affordances rather than let NPCs respond to every object in their environment?


**Discussion:** Object affordances are powerful but not a pure win. Several real production problems arise.


**Problem 1: NPCs distracted by every nearby object.**


If every object offers affordances, NPCs in a busy environment have many candidates each tick. Sometimes this is the design intent (Sims's "look around and pick something" charm). Sometimes it's a bug: an NPC walking through a marketplace passes hundreds of objects, scores them all every tick, and frequently picks low-priority options that derail their actual purpose ("the Captain was patrolling but stopped to chat with each Guard he passed; he never finishes his patrol"). The CPU cost is real (hundreds of affordance evaluations per tick) and the behavioral effect is broken.


**Problem 2: Object affordances cross NPC types inappropriately.**


A vending machine designed for civilians might offer EAT_SNACK; the Guard Captain shouldn't be using vending machines (different fiction, different equipment). Without filtering, the Captain would treat civilian objects as candidates and behave incoherently. The fix is per-NPC-type affordance filtering, which is one form of restriction.


**Problem 3: Game-breaking affordance combinations.**


A vending machine offers EAT_SNACK. A bomb offers DETONATE_NEARBY. A guard patrolling between them shouldn't ever pick DETONATE (he has no reason); but if the affordance system is purely score-driven and the bomb's affordance happens to score high (under some edge case in the utility function), the guard might pick a behavior that's nonsense in fiction. Fictional coherence requires either per-affordance NPC filters (only saboteurs can detonate) or per-NPC behavior whitelists (the guard's catalog explicitly excludes destructive options).


**When you want to restrict object affordances:**


1. **NPC-class filters**: each NPC type has an authoritative list of affordance categories it can respond to. The Captain responds to food, social, and patrol-related affordances; not to civilian-amenity or destructive affordances.
2. **Range gating**: affordances are only considered if the NPC is within a behavior-appropriate range, not just within some general radius.
3. **Time-of-day or context gating**: certain affordances are only available during certain times (NPCs don't try to sleep at noon unless very tired).
4. **State-gating**: NPCs in certain intent modes don't consider certain affordances. The Captain in ALERT mode does not score WATCH_TV; he's not even looking.
5. **Budget gating**: only the top-N nearest objects' affordances are evaluated per tick, to control CPU cost.


The pattern in shipped Sims and Sims-like games is heavy on filters. The naive "every object's affordances are considered" doesn't ship cleanly; production systems are layered with NPC-type filters, state-gates, and range limits to produce coherent behavior at acceptable cost.


The deeper lesson: **object affordances are a powerful primitive that requires careful curation to ship.** The "every object affords everything" instinct produces NPCs distracted by their environment. The right shipped pattern is "every NPC has a curated set of affordance categories they respond to, and within those, the object-affordance scoring is dynamic and rich." This combination preserves the "behaviors scale with content" win while preventing the chaos.


## Chapter Summary


**Utility AI** is a decision pattern where each candidate action scores itself with a **utility function** based on the current state, and the agent picks the highest-scoring action (or samples weighted by score). The standard four components are **need** (how much the agent wants this), **object affordance** (what the action offers), **modifier** (situational factors), and **urgency** (time-pressure factors). The components combine into a single numeric score, typically multiplicatively.


**Utility curves** are the design knob. Common shapes are linear, sigmoid, piecewise, and power. Designers tune curve midpoints, steepnesses, and modifier weights — the equivalent of FSM hysteresis tuning or GOAP cost tuning. Curve tuning is the bulk of utility-AI design work and what the design culture must be comfortable with.


**Object affordances** are actions attached to objects in the world rather than to NPCs. NPCs derive their candidate-action set each tick from nearby objects' affordances. The pattern scales naturally with content (new objects automatically give NPCs new behaviors) but requires curation (NPC-class filters, state gates, range limits) to ship cleanly.


The Guard Captain's off-duty utility selector picks among PATROL, EAT, CHAT_WITH_GUARD_B, SMOKE, and SLEEP_AT_POST based on hunger, fatigue, social_need, and sergeant-visibility signals. The five utility functions, each combining need, object affordance, modifier, and urgency, replace what would be a complex BT or GOAP planner. As state changes continuously, the chosen action shifts smoothly.


**Argmax vs weighted-random** is the selection-policy choice. Argmax is deterministic and crisp; weighted-random is stochastic and produces variety. The Sims used weighted-random; the Guard Captain uses argmax with tie-breaking randomness as a compromise.


**The Sims** is the canonical shipped example (Will Wright, Maxis, Ken Forbus's published academic work). Sims-like and life-simulation genres use utility AI as the default. AAA combat AI uses utility scoring at the meta-layer (tactical decision selection) with BT supervisors — a layered hybrid. 4X games and Civilization-style strategic AI also use utility heavily.


Chapter 13 adds **decision trees and decision tables** as designer-authored alternatives. Chapter 14 covers **planning under uncertainty** (POMDPs, MDPs) and why most games skip it. Chapter 15 starts the **Spatial AI** layer: pathfinding from the AI's side, what the NPC does with the path. The Guard Captain becomes spatially intelligent in Chapters 15-19.


## Further reading


- Kenneth Forbus's academic publications on The Sims AI and object affordances (1990s–2000s, multiple ACM venues) — the formal treatment of object-driven utility AI.
- Will Wright dev talks (Maxis) — the design philosophy behind utility-driven life simulation.
- Sid Meier talks on Civilization design (multiple GDC) — utility-style scoring in strategic AI.
- Dave Mark, *Behavioral Mathematics for Game AI* (Cengage, 2009) — book-length treatment of utility AI for game programmers.


---

© Socratopia — socratopia.app← PreviousGOAPNext →Decision Trees and Decision Tables•*The Captain's off-duty selector picks among PATROL, EAT, CHAT, SMOKE, SLEEP_AT_POST. The Sims used weighted-random; the Captain uses argmax with tie-breaking. Chapter 13 brings designer-authored decision tables — want to walk those next?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: Decision Trees and Decision Tables


The Guard Captain has a threat-classification problem. Given (1) the distance to a perceived contact, (2) whether he has line-of-sight, (3) whether the contact appears to be carrying a weapon, and (4) the current squad alert level, classify the contact as CIVILIAN, SUSPICIOUS, HOSTILE, or IMMEDIATE_THREAT.


The classification feeds into his BT: HOSTILE escalates him to ALERT; IMMEDIATE_THREAT to ENGAGE; SUSPICIOUS triggers investigation; CIVILIAN is ignored. The classification rules are tactical, designer-tunable, and likely to change during playtest as the team finds edge cases.


Three patterns from the previous chapters could handle this. A BT subtree could branch on the four inputs (Chapter 8). A utility function could score each classification (Chapter 12). A GOAP precondition could be authored (Chapter 11). But the cleanest pattern for this kind of decision is older and humbler: a **decision table**, a spreadsheet of rules with priorities.


Decision tables (and the closely related decision trees) are the designer-authored end of the planning spectrum. The designer specifies all the rules; there's no search, no scoring, no plan composition. The runtime just looks up the answer. The pattern is unfashionable but extremely useful for the right problems, and it ships in more shipped games than dev talks would lead you to believe.


By the end of this chapter you will know the difference between a decision tree (a hierarchy of branches) and a decision table (a grid of rules), how to choose between them, when to migrate from a decision table to utility AI as the input dimensions grow, and you will have built the Captain's threat-classification table with its five rules. The chapter is shorter than the previous ones because the pattern is structurally simpler; that doesn't make it less important.


## 13.1 Decision trees


### Definition: Decision Tree (the AI structure, not the ML algorithm)


A **decision tree** is a hierarchy of branch nodes, each splitting on the value of one input, with leaves containing decisions. To classify or decide, you descend from the root by following the branch matching each input's value; the leaf you arrive at is the answer.


In plain language, this means: a decision tree is a flowchart of if-then-else. Each internal node is one condition; the leaves are the conclusions. You start at the top and follow the conditions down to a leaf.


This is the same data structure as the decision trees in machine learning, but used differently: in ML, the tree is *learned* from data; here, the tree is *authored* by designers.


The Captain's threat classification as a decision tree:


```
Is contact within 10m?
├── YES → Has line of sight?
│   ├── YES → Visible weapon?
│   │   ├── YES → IMMEDIATE_THREAT
│   │   └── NO → Is squad alert >= 0.6?
│   │       ├── YES → HOSTILE
│   │       └── NO → SUSPICIOUS
│   └── NO → SUSPICIOUS
└── NO → Visible weapon?
    ├── YES → HOSTILE
    └── NO → CIVILIAN
```


The tree is readable top-down. The Captain classifies a contact by answering each question along a path; the leaf is the classification.


**Strengths of decision trees**: explicit, debuggable (you can trace any classification back to the conditions that produced it), low runtime cost (one traversal per classification).


**Weaknesses**: trees grow unbalanced when some inputs are more frequently queried than others; adding a new input requires restructuring the tree; rules that don't fit the tree's branch shape are awkward.


## 13.2 Decision tables


### Definition: Decision Table


A **decision table** is a grid of rules, where each row is a rule and each column is an input condition (with the rightmost column being the decision). To classify or decide, you match each row's conditions against the current inputs; the first matching row's decision is the answer.


In plain language, this means: a decision table is a spreadsheet of rules. Each row says "if these conditions hold, the answer is X." You scan rows top-to-bottom (or in some priority order) and take the first match.


The Captain's threat classification as a decision table:


| Priority | Distance | LoS | Weapon | Squad alert | → Classification |
|---|---|---|---|---|---|
| 1 | &#x3C;10m | yes | yes | * | IMMEDIATE_THREAT |
| 2 | &#x3C;10m | yes | no | ≥0.6 | HOSTILE |
| 3 | &#x3C;10m | yes | no | &#x3C;0.6 | SUSPICIOUS |
| 4 | &#x3C;10m | no | * | * | SUSPICIOUS |
| 5 | ≥10m | * | yes | * | HOSTILE |
| 6 | ≥10m | * | no | * | CIVILIAN |


Six rules. `*` means "any value." Rules are evaluated in priority order; the first match wins.


The table can be edited in a spreadsheet, exported as CSV, and loaded by the game at runtime. Designers tune the table without touching code; designers add new rules by inserting new rows. The runtime is a small interpreter:


```
def classify(contact, captain, table):
    for row in sorted(table.rows, key=lambda r: r.priority):
        if row_matches(row, contact, captain):
            return row.classification
    return DEFAULT_CLASSIFICATION
```


About 5 lines. The complexity is entirely in the table data, not in code.


**Strengths of decision tables**: data-driven (designers tune via spreadsheet), uniform structure (no branch-tree skew), easy to add or reorder rules.


**Weaknesses**: row count grows multiplicatively with input dimensions; rules can be redundant or conflicting in subtle ways; no implicit hierarchy (everything is flat).


## 13.3 When trees beat tables and when tables beat trees


The two patterns express the same information differently. Choose based on:


**Tree wins when**:


- Some inputs are tested *much* more often than others. The tree puts the common test at the top; rare cases live deep in branches.
- The decisions cluster naturally by one input ("if it's a CIVILIAN, then ...; otherwise figure out which hostile type").
- The decision logic is naturally hierarchical (some decisions are sub-questions of others).


**Table wins when**:


- All inputs are roughly equally important.
- The rules don't fit a hierarchical structure (rules read more like patterns than branches).
- Designers should edit in a spreadsheet, not a node editor.


In practice, the Captain's threat classification fits both, but the **table** is the better choice here because designers may want to add or reorder rules without restructuring a tree, and because the input dimensions (4) are small enough that the row count (6 rules, scaling up to maybe 15 as edge cases are found) stays manageable.


> ### Pattern vs Problem
>
>
> **The pattern**: "rules in a spreadsheet."


> **The problem**: the designer wants to balance threat levels without touching code. The implementation should be a CSV file the design lead can edit during playtest, with the game hot-reloading it. A decision table fits exactly this shape: data, not code, with a tiny interpreter.


## 13.4 When the table becomes utility AI


Decision tables grow when input dimensions are added. A table with 4 binary inputs has at most 16 rules; with 5 binary inputs, 32; with 6, 64. Add continuous-valued inputs (each broken into bins) and the row count climbs much faster. Past ~5-6 inputs and ~30 rules, the table becomes unreadable and hard to maintain.


The standard escalation: migrate to **utility AI**. Instead of the table assigning a classification per rule, each candidate classification is given a utility function that scores how well it fits the current inputs. The migration replaces the table's discrete rules with continuous-valued scoring.


A worked migration: the Captain's table-based classifier becomes a utility-based classifier:


```
def utility_immediate_threat(contact, captain):
    distance_factor = clamp(1 - contact.distance / 10.0, 0, 1)
    los = 1.0 if contact.line_of_sight else 0.2
    weapon = 1.0 if contact.visible_weapon else 0.3
    return distance_factor * los * weapon

def utility_hostile(contact, captain):
    return contact.visible_weapon * (0.5 + 0.5 * captain.squad_alert)

def utility_suspicious(contact, captain):
    return (1 - contact.visible_weapon) * (1 - contact.line_of_sight * (contact.distance &#x3C; 10))

def utility_civilian(contact, captain):
    return (1 - contact.visible_weapon) * 0.5
```


Each classification has its own utility; the highest scorer wins (argmax, see Chapter 12). The migration is most useful when the rules in the table become numerous and start having edge cases the designer can't enumerate; utility scoring covers the space continuously.


**The migration is not always right.** Decision tables ship at high quality when the input space is small and the rules are clear. Utility AI's continuity buys nothing in that case and pays the cost of more design tuning (the curves). Migration is the answer when the table is straining; not by default.


### Common Misconception


Worth flagging: utility AI is sometimes considered "more advanced" than decision tables and therefore always better. The two patterns serve different design intents. Decision tables encode *explicit rules* that designers wrote and can audit; utility AI encodes *continuous tradeoffs* that designers tune via curves. Neither is strictly superior. For threat classification where the rules are clear and the input dimensions are small, the table is cleaner, faster, and more debuggable. For off-duty behavior selection where the tradeoffs are continuous and the input dimensions interact, utility AI is cleaner. Pick by problem fit, not by perceived sophistication.


## 13.5 Tooling and the "designer with a spreadsheet" workflow


The signature production workflow for decision tables: the designer opens a Google Sheet or Excel file, edits rows, the file syncs to the game build, the game hot-reloads the table at the next checkpoint. Iteration time: minutes.


The signature workflow for decision trees: the designer opens a visual node editor, drags conditions and connections, the tree is saved to a file, the game hot-reloads. Iteration time: similar.


Both workflows put the design control with designers. Code changes are rare. Engineers maintain the *interpreter* (which is tiny) and the *integration* (where the table or tree fits into the BT or FSM).


The workflow matters because it determines who can change behavior and how fast. A studio that ships decision tables can adjust threat classification in minutes during playtest; a studio that ships hard-coded if/elif chains requires an engineer commit, build, and review for each change. Over a project, the difference is many days of iteration speed.


## 13.6 The Captain's threat-classification table, in the BT


The classification table integrates into the Captain's BT as a leaf action that writes the result to the blackboard. Subsequent BT nodes read the classification and branch accordingly.


```
Sequence: "classify and react to contact"
├── Condition: contact perceived this tick
├── Action: classify contact via decision table
│       reads: contact distance, line-of-sight, visible_weapon, squad_alert
│       writes: bb.local["contact_classification"] = result
├── Selector: "react to classification"
│   ├── Sequence: "respond to IMMEDIATE_THREAT"
│   │   ├── Condition: bb.local["contact_classification"] == IMMEDIATE_THREAT
│   │   ├── Action: engage immediately
│   │   └── Action: raise alarm with high urgency
│   ├── Sequence: "respond to HOSTILE"
│   │   ├── Condition: bb.local["contact_classification"] == HOSTILE
│   │   ├── Action: enter ALERT mode
│   ├── Sequence: "respond to SUSPICIOUS"
│   │   ├── Condition: bb.local["contact_classification"] == SUSPICIOUS
│   │   └── Action: investigate
│   └── Sequence: "ignore CIVILIAN"
│       ├── Condition: bb.local["contact_classification"] == CIVILIAN
│       └── Action: NO_OP
```


The decision table replaces what would have been a deeply-nested branch structure inside the BT. The BT's structure stays clean (one classify action, one selector dispatching on result); the messy details live in the table data. This is the canonical way to integrate decision tables with BTs.


## 13.7 What Shipped Games Actually Do


Decision trees and tables ship in many games, often invisibly. A few citations and observations.


**Sid Meier's Civilization series** (Firaxis, various Sid Meier dev talks). Civilization's AI civilizations use decision tables for many strategic decisions: which technology to research, which city improvement to build. The tables are tunable per civilization (so different civs have different priorities), and the workflow uses spreadsheet-style designer tools.


**Sports games** (FIFA, NBA 2K, Madden series — EA Sports and 2K dev talks). Sports games make heavy use of decision tables for play-calling decisions. A football team's AI play-caller selects a play based on down, distance, score, time remaining, opponent tendencies — all dimensions of a multi-input decision table. The tables are tuned per team-personality so different teams feel different.


**XCOM-style turn-based tactics** (Firaxis dev talks on XCOM Enemy Unknown). Many turn-based tactics games use decision tables (or close variants) for per-unit move selection. Each rule says "if these conditions hold, this is the move's priority"; the highest-priority valid move is selected. This is utility-flavored decision-table.


**Animation state selection in many engines.** Animation systems often use small decision tables for blend selection: given the character's current movement vector, weight values, and recent actions, select the right animation clip. This is decision-table use at the per-frame level.


**Card games and board game AIs.** Solitaire, freecell, classic chess engines (the pre-deep-learning ones), and many card-game AIs use decision tables for move evaluation.


What's *not* decision-table-based: most reactive combat AI (BT). Most procedural systems (Chapter 20). The pattern shines for *classification* and *rule-based selection*, less for *sequence composition* (GOAP) or *priority-and-fallback* behavior (BT).


The broad observation: decision tables ship in many games but are often invisible — they don't show up in dev talks as much as BTs because the pattern is "boring" (no impressive algorithmic story). The shipped reality is that any game with significant per-frame or per-event classification probably uses decision tables somewhere.


## 13.8 Exercises


### Concept Check


**Q1.** Define a **decision tree** and a **decision table**, and describe one situation where each is the better choice.


Hint
See §13.1 and §13.2. The two patterns express the same information differently.


**Answer:** A **decision tree** is a hierarchy of branch nodes, each splitting on the value of one input, with leaves containing decisions; classification descends from the root by following branches matching the inputs. A **decision table** is a grid of rules, each row a rule and the rightmost column the decision; classification scans rows in priority order and takes the first matching row's decision.


Decision trees are better when **some inputs are tested much more often than others**: the tree puts the common test at the top, rare cases deep in branches, so most classifications terminate quickly. Example: classifying a contact starts with "is it within combat range?"; if not, most attributes don't matter, and the tree exits at that level. Tree-friendly when one input dominates the classification.


Decision tables are better when **all inputs are roughly equally important and designers want to edit in a spreadsheet**: the table's uniform row-structure is naturally CSV-friendly, designers can add or reorder rules without restructuring branches, and the row-by-row priority semantics are easy to reason about. Example: the Guard Captain's threat classification with four inputs (distance, LoS, weapon, squad_alert) where designers may want to tune any rule independently — the table puts the tunable structure into a designer-readable grid.


**Q2.** When does a decision table become unwieldy, and what's the standard escalation?


Hint
See §13.4.


**Answer:** A decision table becomes unwieldy when input dimensions grow past about 5-6 and rule count climbs past about 30. At that scale, the table is hard to read, hard to audit for conflicts, and hard to ensure coverage of all input combinations. The standard escalation is **utility AI** (Chapter 12): each candidate decision gets a utility function that scores it continuously based on the inputs, replacing the table's discrete rules. The migration is most natural when the table's rules start being many small variations on similar themes (suggesting the discrete classification is approximating a continuous scoring function), and when designers find themselves repeatedly tweaking rules to fix edge cases (suggesting they want curves, not branches). The migration is not automatic: tables ship at high quality when the input space is small and rules are clear; utility AI is the answer when the table is straining, not by default.


**Q3.** Why does the chapter emphasize the "designer with a spreadsheet" workflow as a primary advantage of decision tables?


Hint
See §13.5. The advantage is workflow speed.


**Answer:** The "designer with a spreadsheet" workflow puts the design control with designers and removes engineers from the iteration loop. A designer who wants to adjust a threat classification can open the table, edit a row, save, and see the change in playtest within minutes. An engineer-mediated workflow (designer files a ticket, engineer changes code, code reviews, builds, deploys) takes hours to days. Over a project, the iteration-speed difference is many days of design tuning. The decision table's pattern naturally enables the spreadsheet workflow because the rules are uniform-structured data, not code; loading a CSV at runtime is trivial; hot-reloading on file change is small engineering work. The pattern's structural simplicity (vs more sophisticated planning patterns) is exactly what enables the workflow speed; sophistication often makes designer-iteration slower.


### Application Problems


**Q1.** *Decision table authoring.* Design a decision table for a basketball point-guard NPC's decision of whether to PASS, DRIVE, or SHOOT. Relevant inputs: distance to basket (close/mid/far), defender position (open/contested/double-teamed), shot clock remaining (low/medium/high), teammate-quality-open (yes/no). Write at least six rules in priority order. Justify the order.


Hint
Highest priorities first: critical situations (shot clock low, defender double-teamed) usually have decisive answers.


**Answer:**


| Priority | Distance | Defender | Shot clock | Teammate open | → Decision |
|---|---|---|---|---|---|
| 1 | * | double-teamed | * | yes | PASS |
| 2 | * | * | low | * | SHOOT |
| 3 | close | open | * | * | SHOOT |
| 4 | * | double-teamed | * | no | DRIVE |
| 5 | mid | open | * | yes | PASS |
| 6 | mid | open | * | no | SHOOT |
| 7 | mid | contested | * | yes | PASS |
| 8 | far | * | * | yes | PASS |
| 9 | far | open | * | no | SHOOT |
| 10 | close | contested | * | yes | PASS |
| 11 | close | contested | * | no | DRIVE |


Justification:


**Priority 1**: a double-teamed point guard with a teammate open should pass immediately. This is the highest-priority basketball logic: if you're double-teamed, getting rid of the ball to the open teammate is correct on most possessions. Override before anything else.


**Priority 2**: shot clock low forces a shot regardless of other conditions. The shot may be bad but no shot is worse.


**Priority 3**: close to the basket with an open shot is the highest-percentage situation; take it.


**Priority 4**: double-teamed without a teammate open is a forced drive (you can't pass safely).


**Priorities 5-7**: mid-range decisions, with passing preferred when teammates are open. Justification: passing is generally higher-quality than mid-range shooting unless the shooter has an opening.


**Priorities 8-9**: far shots are low-percentage; prefer passing to teammates when available; settle for the far shot only if nothing else works.


**Priorities 10-11**: close-but-contested cases. Pass if a teammate is open (likely a better look); drive if not (force a foul or get inside).


Note the priority ordering encodes basketball strategy: "out of trouble first, then high-percentage shots, then move-the-ball options, then low-percentage settling shots." A designer tuning this table for a specific team can shift priorities: a "scoring point guard" team might bump SHOOT priorities up; a "playmaking" team might bump PASS priorities up. The table data captures the team's tactical identity.


A follow-up consideration: at 11 rules with 4 inputs, the table is comfortably within decision-table territory. If more inputs are added (defender height, fouls remaining, score differential), the table will start to grow toward the utility-AI threshold; designers should be alert to that transition.


**Q2.** *Apply to the Guard Captain.* The Captain's threat classification table from §13.2 has six rules. Suppose the design wants to add a rule for "if the contact is the player's known ally NPC, classify as SUSPICIOUS regardless of other conditions." Where does this new rule go, and what does it tell you about decision-table maintenance?


Hint
The new rule needs the highest priority. What does this say about how priority ordering encodes design intent?


**Answer:** **The new rule becomes Priority 0 (highest priority), overriding all other rules:**


| Priority | Distance | LoS | Weapon | Squad alert | Special | → Classification |
|---|---|---|---|---|---|---|
| 0 | * | * | * | * | is_player_ally | SUSPICIOUS |
| 1 | &#x3C;10m | yes | yes | * | * | IMMEDIATE_THREAT |
| 2 | &#x3C;10m | yes | no | ≥0.6 | * | HOSTILE |
| ... (existing rules continue, all shifted down) |  |  |  |  |  |  |


Why it goes at priority 0: the design intent is "regardless of other conditions, this contact is SUSPICIOUS." That phrasing matches "highest-priority override" semantics. In the priority-ordered scan, rule 0 matches first and the lower-priority rules don't get to run.


**What this tells about decision-table maintenance:**


(1) **Priority order encodes design intent.** Each rule's priority is a statement about its precedence relative to other rules. New rules with "override" semantics go at high priorities; new rules that should only fire when other rules don't apply go at low priorities. Maintaining the priority order coherently across many additions is a non-trivial design task.


(2) **The table can be edited safely as long as priorities are stable.** Adding rule 0 doesn't break rules 1-6; they all still fire when rule 0 doesn't match. The table's row-by-row semantics make additions naturally safe.


(3) **Special-case columns (`is_player_ally`) grow with new requirements.** The original table had four input columns; the new rule needs a fifth column for the special-case predicate. Decision tables can grow column count as new conditions are needed; this is the natural way the table extends.


(4) **The pattern's debug story is excellent.** When a contact gets classified as SUSPICIOUS in a case the designer didn't expect, the trace is: "rule 0 matched because is_player_ally was True." The designer can immediately see which rule fired and why. Compare to a BT's nested conditions where tracing why a leaf returned a particular value requires walking the tree's state. Decision-table debug visibility is one of the pattern's underrated advantages.


(5) **As rule count and column count both grow, the table is heading toward the §13.4 utility migration.** If the Captain's threat classifier accumulates 20+ rules with 8+ columns, the designer should consider migrating to utility AI. The current 7-rule, 5-column table is well within table territory.


### Think Deeper


**Q1.** Imagine the following scene at your studio. You propose using a decision table for the Captain's threat classifier. A senior engineer pushes back hard: "Data-driven logic is a maintenance nightmare. When a bug fires, I have to trace through CSV rows in priority order — and a year from now, when the original designer has left and we're hunting a regression, that table will be impenetrable. I've seen this go wrong twice in past projects. Just write the conditions in code where I can grep them." How do you respond? Argue both directions: when this engineer is right (and you should accept the pushback), and when this engineer is wrong (and you should push to keep the table). Then propose a synthesis the two of you could ship.


**Discussion:** This is a real conversation that happens in real studios, and how you handle it determines whether your team ships at speed or in friction.


**When the engineer is right (accept the pushback):**


The risk the engineer is naming is real. Decision tables become opaque without tooling: a 30-row table is impossible to audit by eye for dead rules, conflicts, or priority drift. If your team has *no* decision-table tooling (the audits §13.8 Q2 in Application Problems describes), the senior engineer is correct that the table will accumulate bit-rot faster than code does — code at least has compile-time and static-analysis support. The pushback is also correct in domains where the input space is small (≤4 inputs, ≤10 rules) and the rules naturally form a hierarchy: in those cases a decision *tree* (Style: code with named functions) ships just as fast as a table and is more grep-able.


When you should accept the pushback: when the team has no tooling investment to make and the classifier is small enough that hardcoded logic doesn't suffer.


**When the engineer is wrong (push to keep the table):**


The pushback misses the iteration speed of the designer-in-loop workflow (§13.5). If the threat classifier will be tuned during playtest — which it will be, since "what counts as suspicious" depends on level pacing and difficulty curves — the table lets designers iterate in minutes; the code path forces engineer-mediated iterations measured in hours. Over a 12-month project this is the difference between dozens of tuning iterations and hundreds. The engineer's "I can grep it" argument is real for engineers but irrelevant for designers, who can't grep code at all.


The engineer's "I've seen this go wrong twice" carries weight, but it might point to a *tooling gap* in the previous projects rather than to a flaw in the pattern. If the tooling is built (the §13.8 Q2 dead-rule detector and conflict reporter), the pattern's downside is bounded.


When you should push back: when the classifier will be tuned often, when designers need to own the rules, and when the team can budget the tooling.


**Synthesis you can ship:**


Propose a three-part deal: (a) use the decision table for the classifier; (b) commit (with explicit engineering hours allocated) to building the dead-rule detector and conflict reporter as part of the integration, not as a "we'll get to it"; (c) institute a quarterly table audit where the senior engineer reviews the table for drift. Part (a) gets the iteration speed; part (b) addresses the engineer's real concern; part (c) gives the engineer ongoing ownership of the table's quality. If the senior engineer won't accept (b), reconsider — they may be telling you the team can't afford the tooling, in which case the table will indeed rot. If they won't accept (c), they were never going to engage with the pattern and your synthesis won't hold.


The deeper lesson: pattern choice in a team isn't unilateral. The "right" pattern depends on what tooling investment the team will sustain and on which roles need iteration speed. A senior engineer's resistance often points to a real constraint (tooling, time, expertise) rather than to a categorical wrong opinion. Treat their pushback as data about the team's capacity, negotiate the conditions under which the pattern ships, and accept the alternative when the conditions can't be met.


**Q2.** Decision tables encode rules in priority order — the first matching rule wins. But this creates a subtle issue: rule conflicts can be silently masked. If rules 3 and 5 both match a particular input combination, rule 3 wins because it has higher priority, but the existence of rule 5 (which would have produced a different decision) is hidden. How might a production decision-table tool surface or prevent these conflicts?


**Discussion:** This is a real production issue and several tooling approaches exist.


**Approach 1: dead-rule detection.** A static analysis on the table identifies rules that can never fire because higher-priority rules subsume them. If rule 3 always matches when rule 5 would match, rule 5 is dead — it can never be the winning row. The tool warns the designer: "rule 5 is unreachable; either it's redundant with rule 3 or rule 3's conditions are too broad." The designer either deletes rule 5 (it was redundant) or narrows rule 3's conditions (it was over-matching).


**Approach 2: conflict reporting.** For each input combination where multiple rules could match, the tool reports which rule wins. This is essentially a coverage report: "for input (close, contested, low, no), rules 3 and 7 both match; rule 3 wins." The designer can audit the report and confirm the priorities produce the intended decisions.


**Approach 3: priority gaps and overlap audits.** The tool detects rules with overlapping conditions (one rule's input space includes another's) and flags them. The designer reviews each flagged pair and decides whether the overlap is intentional (a clear priority dominance) or a bug.


**Approach 4: rule-coverage testing.** The tool generates test inputs across the input space and reports which rules fire for each. Designers can verify that each rule fires in the cases it's meant to.


**Approach 5: visualization.** The tool renders the input space (for small dimensionality) as a colored grid, with each cell colored by which rule fires there. Designers see the rule-coverage shape at a glance; gaps and unexpected overlaps are visually obvious.


In practice, production decision-table tools at experienced studios have some combination of these — typically dead-rule detection (cheapest to implement, catches the most embarrassing bugs) and conflict reporting (catches subtle bugs). The visualization approach is rare but powerful when the input space is small enough.


**The deeper lesson**: decision tables are a data-driven pattern, and like all data-driven patterns, they need tooling to stay maintainable as the data grows. A 6-row table can be audited by eye; a 60-row table needs static analysis. Studios that ship decision-table-heavy AI invest in the tooling; studios that shop without tooling accumulate dead rules, conflicts, and unmaintainable tables that eventually get rewritten in code (often as BTs). The pattern is simple; the tooling around the pattern is what makes it ship at quality. This is true of every data-driven AI pattern, but decision tables are the most overlooked case.


## Chapter Summary


**Decision trees** are hierarchical branch structures: descend from root by matching inputs, arrive at a leaf containing the decision. **Decision tables** are grids of rules: scan rows in priority order, take the first match. Both encode authored rules without runtime search or scoring. They are the designer-authored end of the planning spectrum.


Decision **trees win** when one or two inputs are tested much more often than others (the tree puts common tests at the top) or when decisions naturally cluster hierarchically. Decision **tables win** when inputs are roughly equally important, the rules don't fit a tree's branch shape, and designers want to edit in a spreadsheet. The Guard Captain's threat classification uses a table.


The **table interpreter is tiny** (about 5 lines of code); the complexity lives in the table data. This enables the **"designer with a spreadsheet" workflow**: designers tune behavior by editing a CSV; the game hot-reloads. Iteration speed is minutes, not days. Over a project, the speed difference is large.


Decision tables become **unwieldy past ~5-6 inputs and ~30 rules**. The standard escalation is **utility AI**: each candidate decision gets a continuous-valued utility function. Migration is the answer when the table is straining; not by default. Tables ship at high quality for small, clear classifications.


The Guard Captain's threat-classification table has six rules across four inputs (distance, LoS, weapon, squad_alert). It integrates into the BT as a classify action that writes the result to the blackboard; subsequent BT nodes branch on the classification. The BT structure stays clean; the messy details live in the table.


Shipped examples include **Civilization**, **sports games** (FIFA, NBA 2K, Madden), **XCOM-style turn-based tactics**, **animation state selection** in many engines, and **card / board game AIs**. The pattern is widespread but under-talked-about in dev culture; it lacks a marquee story like F.E.A.R. for GOAP or Halo 2 for BTs. This under-talk leads new engineers to reach for sophisticated patterns when decision tables would suffice; the practical consequence is slower iteration and unjustified complexity.


**Production decision-table tooling** needs dead-rule detection, conflict reporting, and coverage audits to scale past 10-20 rules. The pattern is simple; the tooling around the pattern is what makes it ship at quality.


Chapter 14 covers **planning under uncertainty** (MDPs, POMDPs) and why most shipped games don't use it. The chapter is structurally short — it explains the technique abstractly and the reasons for its rare use in production. Chapter 15 then starts the **Spatial AI** layer with pathfinding, and the Captain becomes spatially intelligent through Chapters 15-19.


## Further reading


- Firaxis dev talks on Civilization and XCOM AI — decision-table-style strategic AI in shipped 4X and turn-based tactics games.
- EA Sports and 2K Sports developer presentations — sports-game play-callers using decision tables for situation-driven decisions.
- Decision tables as a software-engineering pattern: see textbooks on requirements engineering (Brooks, "The Mythical Man-Month" mentions the pattern; many SE textbooks formalize it).
- Steve Rabin (ed.), *Game AI Pro* — has chapters on per-frame classification and rule-based selection that are effectively decision tables.


---

© Socratopia — socratopia.app← PreviousUtility AINext →Planning Under Uncertainty•*Civilization, FIFA, and NBA 2K quietly ship decision tables but never brag about it on the GDC stage; next chapter we ask why almost nobody ships POMDPs either.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Planning Under Uncertainty


The Guard Captain's GOAP planner from Chapter 11 assumes a deterministic world. RAISE_ALARM, if applicable, raises the alarm. MOVE_TO_ARMORY, if applicable, gets him to the armory. The plan composes actions and the actions do what the planner predicted.


Real games are not deterministic. Actions can fail (the path gets blocked). Observations are incomplete (the Captain doesn't know if the intruder is still in the building). The "world state" the planner reasons about may be wrong. A planner that ignores these uncertainties produces brittle plans.


The standard answer in academic AI is **planning under uncertainty**: a family of techniques that explicitly model probability distributions over outcomes, beliefs about hidden state, and expected utility over uncertain futures. The two formalisms are **Markov Decision Processes (MDPs)** for known-state-uncertain-outcomes problems and **Partially Observable MDPs (POMDPs)** for unknown-state problems.


The standard answer in shipped games is: **don't use them**. Almost no commercial game ships POMDP solvers in its NPC AI. The reasons are computational cost, designer authoring cost, debuggability, and the fact that a well-tuned heuristic beats a POMDP solver for nearly all believability targets at a fraction of the engineering effort.


This is the shortest chapter in the book and it argues for restraint. By the end you will know what MDPs and POMDPs are at a definitional level, know the rare cases where they ship, and know why most shipped game AI substitutes heuristics for planning under uncertainty without losing visible quality.


## 14.1 The MDP


### Definition: Markov Decision Process (MDP)


An **MDP** is a formal model of decision-making in a stochastic environment, defined by a tuple `(S, A, T, R)`:


- `S`: a set of states (the world's possible configurations).
- `A`: a set of actions available to the agent.
- `T(s, a, s')`: a transition probability function, the probability that taking action `a` in state `s` leads to state `s'`.
- `R(s, a)`: a reward function, the immediate reward for taking action `a` in state `s`.


The agent's goal is to find a **policy** `π: S → A` that maximizes expected cumulative reward (often discounted by a factor `γ` per future step) starting from the current state.


In plain language, this means: an MDP says "the world is in some state; you take an action; the action has a known probability of moving you to each next state; each (state, action) gives some reward; pick actions to maximize total expected reward over time."


Solving an MDP, finding the optimal policy, is well-studied; the standard algorithms are **value iteration** and **policy iteration**, both of which converge to the optimal policy in polynomial time per iteration but require enumerating the state space.


The state-space-enumeration is where MDPs hit the wall for games. A modest game-AI MDP might have thousands of states (combinations of NPC position, target position, ammunition state, alert level). Value iteration on thousands of states is fast; on millions, it's not; on the combinatorial state spaces game AI actually has (continuous positions, multiple NPCs, dozens of fact variables), it's intractable.


## 14.2 The POMDP


### Definition: Partially Observable Markov Decision Process (POMDP)


A **POMDP** extends an MDP with **observations**: the agent doesn't know the true state directly; it receives observations that are stochastically related to the state. The tuple becomes `(S, A, O, T, R, Z)`:


- All of MDP's components plus:
- `O`: a set of possible observations.
- `Z(o | s', a)`: the probability of receiving observation `o` after action `a` led to state `s'`.


The agent maintains a **belief state**: a probability distribution over true states, updated by Bayes's rule each tick using the new observation. Policies are functions over belief states rather than over true states.


In plain language, this means: a POMDP says "you don't know the true state; you have a probability distribution over what it might be; observations update the distribution; pick actions to maximize expected reward where 'expected' means averaging over your belief distribution."


POMDPs are vastly more expensive to solve than MDPs. Belief state space is continuous (a probability distribution over the discrete state space). Optimal solutions are intractable for all but tiny problems. **Approximate POMDP solvers** exist (Monte Carlo Tree Search variants, point-based value iteration) and are an active research area, but they remain expensive.


For most game-AI uses, the cost of building, tuning, and running even an approximate POMDP solver dwarfs the benefit over a well-tuned reactive system.


## 14.3 Why most games don't bother


Concretely, here is what a POMDP for the Guard Captain's "raid response" would look like, and why it's not worth shipping.


**The states**: each combination of (captain position bin, intruder position bin, alarm raised, has rifle, squad alert level, ...). Even crude binning produces hundreds of thousands of states.


**The actions**: the 7-action GOAP catalog from Chapter 11.


**The transition probabilities**: each (state, action) needs a probability distribution over next states. Pathfinding may succeed (95% probability) or fail because the navmesh disagrees with the requested path (5%). Engaging the intruder may eliminate them (60%, depending on weapons and cover) or fail (40%). These probabilities have to come from somewhere, measured from playtest data (expensive) or invented by designers (just a different kind of cost tuning).


**The observations**: each tick the Captain's perception layer returns a partial view of the state.


**The rewards**: the design team has to author a reward function. "Intruder eliminated: +100. Captain dies: -1000. Captain spends time looking around with no contact: -0.1 per second."


**The solver**: an approximate POMDP solver runs in the background. Per-tick cost: milliseconds. Per-NPC cost: significant. Across 20 Captains in a level: 20× the cost.


**The result**: a policy that picks actions matching the designer's reward function under the belief distribution. The policy is, in principle, more "intelligent" than the GOAP planner. In practice:


- The designer can't audit the policy. It emerges from the reward function and transition probabilities; the connection from "I want the Captain to flank when outnumbered" to "specific reward function value" is hard to reason about.
- Debugging is a nightmare. When the Captain does something weird, tracing "why" requires understanding the belief state and the policy's reasoning, neither of which is human-readable.
- Designers can't tune via the spreadsheet workflow. They have to retune the reward function, the transition probabilities, or the belief-update rate. Each adjustment may have non-local effects on the policy.
- The CPU cost is real. The Captain's BT-and-GOAP combination from Chapter 11 costs about 150 μs per tick; a POMDP solver costs 1-10 ms even with aggressive approximation.


Compare to the BT-and-GOAP approach: explicit, designer-tunable, debuggable, cheap to run, and adequate for the believability target. The "uncertainty" the Captain faces (path may fail, intruder may have moved) is handled by **reactive re-planning**: if the path fails, re-request; if the intruder moves out of view, fall back to LKP. The reactive layer absorbs uncertainty without modeling it explicitly.


This is the deep reason most shipped game AI doesn't use planning under uncertainty: **reactive heuristics beat planning under uncertainty for the believability targets games actually have, at a fraction of the engineering cost.** The Captain doesn't need to be optimal under uncertainty; he needs to be *believable*. A heuristic plus re-planning produces the believable behavior; a POMDP solver may produce the same behavior at 10× the cost.


> ### Pattern vs Problem
>
>
> **The pattern**: "model probability distributions over outcomes."


> **The problem**: in practice, a heuristic plus reactive re-planning beats a POMDP solver every time for game-AI believability targets. The cost of building, tuning, and running the solver doesn't pay back in player-visible behavior. The honest answer for almost every shipped game NPC is: don't model uncertainty explicitly; absorb it with reactive layers.


## 14.4 The rare cases where uncertainty IS modeled


Three classes of shipped game AI do model uncertainty (or close enough), and they share one feature: the believability target rewards optimal-under-uncertainty behavior, so the investment pays back. **Forza's Drivatar lineage** uses offline-trained models on human driving data; the training optimizes a reward under uncertainty and the runtime is a fast learned policy that *encodes* the uncertainty-handling. **Modern poker bots** (Pluribus, others) use approximations of Bayesian belief-state reasoning over opponents' hidden cards — POMDP-like in spirit. **4X strategy AI** (Civilization and similar) uses lightweight uncertainty reasoning at the strategic layer ("how aggressive should I be?") where decisions are per-turn and the budget allows slow reasoning.


The common thread: each domain has a measurable optimality target (lap time, winrate, conquest victory), abundant training data or a small enough state space, and a time scale that fits the cost. Typical shooter/stealth/RPG NPCs have none of these — the believability target rewards "looks deliberate," not "is optimal," and reactive heuristics produce visually-identical behavior at a tiny fraction of the cost.


> **Forza Drivatars, viewed through the POMDP lens.** The neural Drivatars Forza ships from *Forza Motorsport 5* (2013) onward (see Ch 22 §22.3 for the citation discipline) can be read as a *compile-time approximate POMDP solver*: the offline training amortizes the expensive uncertainty reasoning (over driver behavior, track conditions, opponent moves) into a learned policy; at runtime the agent does deterministic inference, no belief-state machinery, no Bayesian updates. The runtime cost is what a BT leaf would cost; the uncertainty handling is in the trained weights. This is one of the few production patterns that gets a POMDP-flavored shipping result without paying POMDP-style runtime cost. Most domains can't pay the training cost; racing's measurable optimality target plus abundance of player-replay data is what makes it viable. Don't generalize from this case to "we should train a model for the Guard Captain too" — the believability targets aren't comparable.


> **A note on MCTS.** Monte-Carlo Tree Search is the technique sitting between the deliberative search of §14.1 and the learned policies above. MCTS underlies AlphaGo and AlphaZero, ships in several modern board-game AIs (commercial chess engines on the strongest setting are usually MCTS+NN), and is occasionally cited as the "way to do POMDPs cheaply." For NPC AI in shipped commercial action/stealth/RPG games, MCTS faces the same authorability barrier as POMDPs themselves: it produces emergent action sequences that designers can't easily tune, and the per-tick cost (even with aggressive pruning) is higher than BT-with-blackboard. MCTS ships brilliantly where the believability target *is* "plays optimally" (board games); it doesn't ship for "behaves like a believable guard." Same lesson as §14.3, different formalism.


### Common Misconception


An engineer fresh from an academic AI course will often argue that "real" AI must model uncertainty explicitly and that shipped game AI is somehow primitive for not doing so. This gets the engineering wrong: shipped game AI is *appropriate* to its believability targets, which mostly don't require uncertainty modeling. The Guard Captain's BT + GOAP + LKP-decay + reactive re-planning absorbs the uncertainty he faces; a POMDP solver would produce no visibly better behavior at 10× the cost. Model uncertainty when the believability target demands it; absorb it with reactive layers in every other case.


## 14.5 What Shipped Games Actually Do


Most shipped games don't use planning under uncertainty. The exceptions discussed in §14.4 are the recurring categories. A few additional citations.


**Forza Motorsport / Forza Horizon Drivatars** (Microsoft Research, Turn 10 Studios, various public-disclosure talks from Drivatar engineers). Offline-trained per-player driving models that replicate individual humans' driving styles. The closest shipped example to "ML-trained planning under uncertainty" in a mainstream commercial game.


**Pluribus**, Facebook AI Research's 2019 result — a six-player no-limit Texas hold'em poker bot that defeated professional players. Heavily relies on counterfactual regret minimization and Bayesian belief-state reasoning. Not a shipped game per se; an academic research result, but the techniques have informed subsequent commercial card-game AIs.


**Various strategy-game AI civilizations** (Civilization, Total War series, others). Heuristic uncertainty modeling at the strategic layer. Usually scoring functions with uncertainty terms rather than full POMDPs.


**Most other shipped game AI does not model uncertainty.** Reactive layers absorb it. The Guard Captain's BT-and-GOAP architecture from Chapters 8-11 is the typical shipped pattern.


## 14.6 Exercises


### Concept Check


**Q1.** Define a **Markov Decision Process (MDP)** and identify the four components of the tuple.


Hint
See §14.1.


**Answer:** An MDP is a formal model of decision-making in a stochastic environment, defined by the tuple `(S, A, T, R)` where: (1) `S` is a set of states (the world's possible configurations); (2) `A` is a set of actions available to the agent; (3) `T(s, a, s')` is a transition probability function giving the probability that taking action `a` in state `s` leads to state `s'`; (4) `R(s, a)` is a reward function giving the immediate reward for taking action `a` in state `s`. The agent's goal is to find a policy `π: S → A` that maximizes expected cumulative reward (often discounted by a factor `γ` per future step) starting from the current state. Standard solution algorithms are value iteration and policy iteration. The state-space-enumeration requirement is what limits MDPs in games: combinatorial state spaces become intractable.


**Q2.** What does a **POMDP** add to an MDP, and why is solving POMDPs so much harder than solving MDPs?


Hint
See §14.2. The key addition is observations and belief states.


**Answer:** A POMDP extends an MDP with **observations**: the agent doesn't know the true state directly but receives observations stochastically related to the state. The tuple becomes `(S, A, O, T, R, Z)`, adding `O` (set of possible observations) and `Z(o | s', a)` (observation probability function). The agent maintains a **belief state**, a probability distribution over true states, updated by Bayes's rule each tick using new observations. Policies are functions over belief states rather than over true states.


POMDPs are vastly harder to solve than MDPs because the belief-state space is **continuous**: a probability distribution over the discrete state space lives in a continuous simplex of dimension `|S| - 1`. Even with a small state space, the belief space is infinite. Optimal POMDP solutions are intractable for all but tiny problems. Approximate solvers (point-based value iteration, MCTS variants) exist and are an active research area, but they remain expensive enough that they are rarely used in shipped game AI.


**Q3.** Why do most shipped games substitute reactive heuristics for planning under uncertainty?


Hint
See §14.3.


**Answer:** Reactive heuristics produce behavior indistinguishable from optimal-under-uncertainty for the believability targets games actually have, at a fraction of the engineering and runtime cost. The believability target is "the NPC behaves believably under uncertain conditions"; a reactive layer that re-plans when situations change produces this behavior. The Captain doesn't need to *optimally* model the intruder's possible positions; he needs to *believably* search for the intruder. A well-tuned LKP decay plus reactive re-planning produces the believable searching; a POMDP solver would produce the same searching at 10× the engineering cost, with much harder debugging, much slower iteration, and a policy designers can't audit. The deeper reason is that the believability target doesn't have a "right" answer that planning under uncertainty would find; it has a "reads well" answer that reactive heuristics produce at low cost. POMDPs ship in domains where the believability target *does* reward optimal-under-uncertainty behavior (Forza Drivatars, poker bots, some strategy AIs), and those exceptions are exactly where the formal pattern pays back.


### Application Problems


**Q1.** *When to model uncertainty.* Suppose you're designing AI for two different NPC types in two different games. (a) A racing-game opponent that needs to drive a track competitively against the player. (b) A horror-game stalker that needs to maintain pressure on the player without being too predictable. For each, decide whether to model uncertainty explicitly (MDP / POMDP / offline-trained model) or to absorb uncertainty with reactive heuristics. Justify each choice.


Hint
Look at the believability target. Does it reward optimal-under-uncertainty behavior, or does it reward "feels right"?


**Answer:**


**(a) Racing-game opponent, model uncertainty explicitly, via offline-trained model (Drivatar-style).**


The believability target is "drives competently against the player; feels like a real driver." Driving has a strong optimality dimension: there is a *best* line through each corner, a *best* throttle profile through each section. An NPC that doesn't approximate this best behavior reads as obviously worse than the player. A reactive heuristic for driving (slow down for corners, accelerate on straights) can produce competent-but-uninteresting opponent behavior; offline-trained models capture the nuances of human driving lines, braking points, and overtaking behavior that reactive heuristics miss.


The offline-trained approach is right because: (i) racing has a measurable optimality dimension (lap time); (ii) the training cost is one-time and benefits all subsequent races; (iii) the runtime is fast (model inference); (iv) Forza has demonstrated the approach ships.


A pure POMDP-at-runtime is not the right approach for racing because the per-frame runtime cost is too high; the offline-training model absorbs the uncertainty handling at training time and ships a deterministic policy at runtime. This is the Drivatar pattern.


**(b) Horror-game stalker, absorb uncertainty with reactive heuristics.**


The believability target is "feels like a stalker, always present but unpredictable, never quite caught up but never quite gone." Horror games' design wants the stalker to *seem* anticipatory; mechanically, the cheap implementation is "scripted set-pieces plus position-favoring rules plus cheats that let the stalker appear in plausible places at plausible times" (Chapter 3, Chapter 4's cheating spectrum).


A POMDP for the stalker would model "where is the player likely to go next?" probabilistically and pick actions to maximize "expected dread." The engineering cost is huge; the result would be a stalker that mathematically optimizes some "dread function." The cheaper reactive approach: hand-author specific scares triggered by player position, plus a "stalker is always behind you" cheat (Chapter 3's horror-game example), plus state-driven reactive behavior. The cheap approach ships at higher quality because horror is largely about pacing and timing of specific moments, not about optimal-under-uncertainty positioning.


The deeper point: racing rewards optimization; horror rewards authoring. Optimization-driven games benefit from explicit uncertainty modeling (offline trained); authoring-driven games benefit from reactive heuristics layered with designer-authored moments. Both are correct given the design intent; both ship games that hit their believability targets.


**Q2.** *Apply to the Guard Captain.* Suppose the design lead decides that the Captain should "anticipate the player's movements during combat", predicting where the player is likely to be in 2-3 seconds and pre-aiming there. This is a kind of opponent-prediction-under-uncertainty problem. Three implementation options are on the table. **Option A**: full POMDP solver with belief state over player position. **Option B**: simple Kalman-filter-style prediction (linear extrapolation from player's velocity, with confidence decay). **Option C**: scripted "pre-aim" behaviors triggered when the player approaches specific designer-marked positions. Which option ships, and why?


Hint
Compare the engineering cost, iteration speed, and visible-quality of each. The believability target is "pre-aims at where the player is likely to be."


**Answer:** **Option B (Kalman-filter-style prediction) is the right answer for most cases; Option C (scripted pre-aim) is the right answer for specific high-quality moments.**


**Why Option A (POMDP) doesn't ship**: the engineering cost is wildly disproportionate to the believability gain. A POMDP belief state over player position requires state-space enumeration, transition probabilities for player movement (which depend on player intent, which is unknown), and a runtime solver. The result is "pre-aim at the most-likely-future-position under the belief distribution." The simple Kalman extrapolation produces the same pre-aim direction in most cases, the player's recent velocity is the strongest signal for their next-second position. The POMDP machinery contributes near-zero visible improvement and costs 10-100× the runtime.


**Why Option B (Kalman extrapolation) is the right default**: cheap to implement (a few lines: predict position = current_position + velocity × prediction_time, with confidence decay over prediction_time), gives the Captain a pre-aim direction every tick, integrates naturally into the existing BT (a leaf action: "aim at predicted player position; confidence-weighted by prediction time"). The believability target is hit: the Captain pre-aims at where the player is *likely* to be, looking competent without being uncanny. Designers tune the prediction time (longer = more aggressive pre-aim; shorter = more reactive). Iteration speed is fast.


**Why Option C (scripted pre-aim) is the right answer for specific moments**: signature combat encounters where the design wants the Captain to *seem* clairvoyant, pre-aimed at the exact door the player is about to come through — are best as scripted set-pieces. The script doesn't predict; it *knows* (designer omniscience, the heavy-cheating end of Chapter 4's spectrum). The combination of B everywhere plus C at specific designer-marked moments gives "competent baseline pre-aim plus signature surprise moments." This is the canonical pattern for set-piece-heavy combat.


The shipping implementation is B as the default with C added at specific encounter moments. The combined cost is a small fraction of A's cost, with visible quality at least as good (probably better, because the designer-controlled moments are tuned to look right).


The deeper lesson: planning under uncertainty in the *formal* sense (MDP / POMDP) is rarely the right tool even when the design involves anticipation. Simple extrapolation handles the common case; scripted moments handle the high-quality moments; the formal techniques are reserved for the narrow domains where they pay back (offline training for racing; game-tree search for chess and poker; not for the typical shooter NPC). The Guard Captain ships with B-and-C, not A.


### Think Deeper


**Q1.** POMDPs ship in racing (Drivatars), poker bots, and some strategy AIs. What changes in the design landscape would make POMDPs (or close approximations) worth shipping more broadly?


**Discussion:** Three plausible trends could shift the balance. **Cheaper inference for approximated planners** — if neural-network-based POMDP solvers reach BT-class per-tick cost, the runtime barrier drops, though design and tuning costs remain. **Training-time POMDPs producing runtime models** is already the Forza Drivatar pattern: training happens offline with uncertainty reasoning; the runtime is a learned model. As training infrastructure becomes accessible to smaller studios, more game AI may follow this pattern. **LLM-driven NPCs with implicit uncertainty reasoning** (Chapter 22) bring a different flavor — the LLM's training reflects human reasoning under uncertainty; an NPC powered by an LLM may exhibit human-like belief reasoning without explicit POMDP machinery. The cost is inference latency; the quality could be qualitatively new. Net assessment for the next decade: formal POMDP solvers stay rare, training-time uncertainty reasoning (Drivatar-style) grows, LLM-driven NPCs bring something new to specific games, and reactive heuristics remain dominant for the bulk of shipped NPC AI because believability targets don't change.


**Q2.** Suppose POMDP authoring tools become as accessible as BT-and-blackboard tooling, with visual editors and hot-reload. Would POMDPs then displace BT-and-GOAP for typical combat AI?


**Discussion:** Probably not — even with accessible tools, POMDPs introduce a tuning surface (reward functions, transition probabilities) that's harder to design intuitively than BT priorities or utility curves. Designers think in terms of "what should the NPC do?" not "what reward function would make the NPC do that?" The cost of designing the reward doesn't disappear with tooling; it's intrinsic to reward-based formulations. POMDPs would expand into niches where reward-based reasoning is natural (strategic AI, opponent modeling) and not displace BT-and-blackboard for typical reactive combat NPCs. The more interesting near-term direction is hybrid tools that let designers compose BT priorities at the top with POMDP-driven leaves at specific subtrees — analogous to today's BT-supervisor / GOAP-subtree pattern. The BT supervisor would persist; only the leaf-pattern would change.


## Chapter Summary


**MDPs** are `(S, A, T, R)`: states, actions, transition probabilities, rewards. The agent finds a policy maximizing expected cumulative reward. **POMDPs** add observations stochastically related to the true state; the agent maintains a belief state (probability distribution over true states) updated by Bayes's rule. Optimal POMDP solutions are intractable for all but tiny problems; approximate solvers exist (point-based value iteration, MCTS variants) and remain expensive.


The Captain doesn't get a POMDP. His BT + GOAP architecture absorbs uncertainty via reactive re-planning — when the planned path fails, re-plan; when the intruder moves out of view, fall back to LKP-based searching. The reactive layer produces behavior indistinguishable from an idealized POMDP solver, at a small fraction of the cost. This is the typical shipped reality for shooter/stealth/RPG NPCs: the believability target rewards "looks deliberate," not "is optimal," and reactive heuristics hit it.


Where games **do** model uncertainty: offline-trained driving models (Forza Drivatars), card-game and board-game AI (chess engines, poker bots like Pluribus), and strategic AI civilizations (Civilization, 4X games at the per-turn timescale). What unites them: the believability target rewards optimal-under-uncertainty behavior, training data or state space is bounded enough to make it tractable, and the time scale allows the cost.


Chapter 15 starts the **Spatial AI** layer with pathfinding from the AI's side. Chapters 16-19 cover steering, flocking, formations, and tactical positioning; the Captain becomes spatially intelligent and his Thread A spine closes. Chapters 20-22 cover modern layers (PCG, AI Director, ML survey) with new case studies.


## Further reading


- Richard Sutton and Andrew Barto, *Reinforcement Learning: An Introduction* (MIT Press, 2nd ed. 2018) — the standard textbook on MDPs and RL.
- Noam Brown and Tuomas Sandholm, "Superhuman AI for multiplayer poker" (Science, 2019) — the Pluribus paper, with the belief-state reasoning that handles partially observable card games.
- Microsoft Research and Turn 10 talks on Forza Drivatars — offline-trained driving models as a shipped uncertainty-modeling approach.
- Leslie Kaelbling, Michael Littman, and Anthony Cassandra, "Planning and acting in partially observable stochastic domains" (Artificial Intelligence, 1998) — the academic POMDP foundation.


---

© Socratopia — socratopia.app← PreviousDecision Trees and Decision TablesNext →Pathfinding from the AI's Side•*Forza Drivatars, Pluribus, and Civ pay back the cost because their believability targets reward optimal-under-uncertainty; next up, the Captain enters the Spatial AI layer with pathfinding.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: Pathfinding from the AI's Side


This is not a pathfinding tutorial. There are excellent pathfinding tutorials elsewhere; if you want to learn the inner workings of A* or how to build a navmesh from level geometry, read Amit Patel's website on red blobs and pathfinding, or any of the many *Game AI Pro* chapters on the topic. This chapter is about what an NPC *does* with a path after the pathfinder returns it.


The Guard Captain has used the pathfinder informally through the first 14 chapters. He requests a path; the pathfinder returns a sequence of waypoints; he follows it. What this skipped is the four post-path operations every shipped NPC needs: **path smoothing**, **partial recompute**, **off-path emergency steering**, and **path invalidation**. Each is the difference between a pathfinder that works in tutorials and a pathfinder that works in shipped games.


By the end of this chapter you will have one-page reminders on A* and navmeshes (the substrate), the four post-path operations the Captain needs, the async-path-request pattern (because pathfinding takes longer than one tick), and a clean wiring of the pathfinder into the Captain's BT-and-blackboard architecture. Chapter 16 then covers the per-tick movement (steering) that turns waypoints into continuous motion.


## 15.1 The substrate, briefly


### A* in one page


**A*** is a graph search algorithm that finds the shortest path from a start node to a goal node in a weighted graph. At each step it expands the unexplored node with the lowest estimated total cost `f(n) = g(n) + h(n)`, where `g(n)` is the cost from start to `n` and `h(n)` is a heuristic estimate of cost from `n` to goal. If `h` is admissible (never overestimates true cost), A* finds the optimal path; if `h` is consistent (satisfies the triangle inequality), the path is found without revisiting nodes.


For game pathfinding, nodes are typically navmesh polygons or grid cells; edges connect adjacent polygons/cells; edge weights are distances; the heuristic is straight-line distance to goal. This produces near-optimal paths in milliseconds for typical level sizes.


That's the whole algorithm. Implementations vary in data structures (priority queues, hash maps) and tuning (heuristic weighting, early termination) but the structure is the same.


### Navmeshes in one page


A **navigation mesh (navmesh)** is a polygonal representation of walkable surfaces in a 3D level. It's generated (offline or at level-load) from the level geometry by an algorithm like **Recast** (Mikko Mononen's widely-used open-source implementation). The output is a set of convex polygons covering all walkable surfaces, with adjacency information.


NPCs path-find on the navmesh: A* over polygons, with edge weights computed as polygon-center distances or as the lengths of "portal" segments between adjacent polygons. The resulting path is a sequence of polygon traversals; the NPC walks through them.


Why navmeshes over grids: navmeshes adapt to arbitrary geometry, produce smoother paths (large polygons in open areas, smaller in cluttered areas), and scale to large levels. They're the standard substrate for modern AAA pathfinding.


The Guard Captain's level (the east wing of *The Long Watch*) has a navmesh of perhaps 200-500 polygons. A* on this size returns in well under 1 ms.


## 15.2 The four post-path operations


A pathfinder hands the Captain a sequence of waypoints. That's not enough to ship.


### Operation 1: Path smoothing


A* on a navmesh produces a polygon-traversal sequence. The naive interpretation, "walk to the center of each polygon in order", produces jagged, hugging-the-walls paths. The Captain looks like he's bouncing off invisible barriers.


The standard fix is **funnel-algorithm path smoothing** (also called string-pulling). The algorithm takes the polygon sequence and the two "portals" (shared edges) between consecutive polygons, and computes the straight line that would be taken by pulling a string tight from start to goal through the portals. The output is a sequence of *corner waypoints*, only the points where the path bends.


A minimal readable version (the heart of the algorithm, omitting numerical-edge-case handling):


```
def smooth_path(polygon_path, start, goal):
    """Funnel-based smoothing. Returns corner waypoints.
    polygon_path: list of (left_edge, right_edge) portals — shared edges between
    consecutive polygons in the A* result. Each portal has a left and right vertex
    seen from the path's direction of travel.
    """
    waypoints = [start]
    apex = start
    portal_left = start
    portal_right = start
    apex_index = left_index = right_index = 0

    portals = [(start, start)] + list(polygon_path) + [(goal, goal)]

    i = 1
    while i &#x3C; len(portals):
        left, right = portals[i]
        # Right side: does new right narrow the funnel?
        if triangle_area_2d(apex, portal_right, right) &#x3C;= 0:
            if apex == portal_right or triangle_area_2d(apex, portal_left, right) > 0:
                portal_right = right
                right_index = i
            else:
                # Right crossed left — emit a corner at portal_left, restart.
                waypoints.append(portal_left)
                apex = portal_left
                apex_index = left_index
                portal_left = portal_right = apex
                left_index = right_index = apex_index
                i = apex_index
                i += 1
                continue
        # Left side: symmetric.
        if triangle_area_2d(apex, portal_left, left) >= 0:
            if apex == portal_left or triangle_area_2d(apex, portal_right, left) &#x3C; 0:
                portal_left = left
                left_index = i
            else:
                waypoints.append(portal_right)
                apex = portal_right
                apex_index = right_index
                portal_left = portal_right = apex
                left_index = right_index = apex_index
                i = apex_index
                i += 1
                continue
        i += 1

    waypoints.append(goal)
    return waypoints

def triangle_area_2d(a, b, c):
    """Signed 2D area; positive if (a,b,c) winds counter-clockwise."""
    return (b.x - a.x) * (c.z - a.z) - (c.x - a.x) * (b.z - a.z)
```


The structure: maintain a "funnel" with an apex (current position) and two side rays (left and right portal edges). For each new portal, see whether it narrows the funnel (good — update the side) or crosses to the other side (bad — emit the previous opposite side as a waypoint and restart the funnel from there). Production versions add numerical-tolerance handling and per-portal width constraints. Amit Patel's pathfinding articles and *Game AI Pro* contributors' chapters cover the variants. After smoothing, the Captain walks in straight lines between corner waypoints; his movement looks natural.


### Operation 2: Partial recompute


The world changes between path requests. A door slams shut in the middle of the Captain's path; an ally drops dead in his way; the player breaks a window and creates a new shortcut. The original path is now wrong.


The naive fix is "request a new path from scratch when something changes." The cost is the full A* search again, which may not fit in the per-tick budget. The standard fix is **partial recompute**: keep the unaffected prefix of the original path, re-search only from the point where the path becomes invalid.


```
def partial_recompute(captain, path, world):
    """Re-search from the first invalid waypoint."""
    # Find first waypoint that's now unreachable.
    for i, wp in enumerate(path):
        if not world.is_reachable_from(path[i-1] if i > 0 else captain.position, wp):
            # Re-search from path[i-1] (or captain.position) to goal.
            new_suffix = world.pathfinder.request_path(
                path[i-1] if i > 0 else captain.position,
                path[-1],
            )
            return path[:i] + new_suffix
    return path   # path still valid
```


Partial recompute typically reduces re-search cost by 50-80% compared to full recompute, depending on where the invalidation hit. In production it's a major performance optimization.


### Operation 3: Off-path emergency steering


The NPC is walking along the path. A dynamic obstacle (another NPC, a thrown object, a sudden physics event) crosses the path. The path itself is still valid (the obstacle wasn't there when the path was computed), but the NPC will collide with it if it doesn't react.


The fix is **off-path emergency steering**: the NPC temporarily deviates from the path to avoid the obstacle, then returns to the path. The deviation is computed by Chapter 16's steering behaviors (specifically, obstacle-avoidance steering); we'll cover the math there. From the pathfinder's perspective, the operation is "temporarily ignore the next path waypoint; let steering handle local avoidance; resume on the path once clear."


The key engineering point: the pathfinder doesn't recompute. The NPC reacts locally and then resumes. This is the difference between "every dynamic obstacle triggers a full pathfind" (too expensive) and "dynamic obstacles are handled per-tick by steering, the path stays valid."


### Operation 4: Path invalidation


Sometimes a path becomes globally invalid: the goal is no longer reachable (the path leads to a now-inaccessible area), the NPC has fallen too far off the path to resume, or the path has been stale longer than the design wants.


The fix is **explicit path invalidation**: a check each tick (or every few ticks) that the current path is still meaningful. If invalidated, the NPC requests a fresh path. Invalidation conditions are usually:


- Goal no longer reachable from current position.
- Distance to next waypoint exceeds a threshold (NPC is off-path).
- Path is older than a designer-tuned staleness threshold.
- An explicit "invalidate" signal from elsewhere (e.g., the BT decides to abandon the current target).


```
def is_path_invalid(captain, path, world, max_path_age_seconds=10.0, off_path_distance=5.0):
    if not path:
        return True
    next_wp = path[0] if captain.path_index >= len(path) else path[captain.path_index]
    if distance(captain.position, next_wp) > off_path_distance:
        return True
    if world.now - captain.path_request_time > max_path_age_seconds:
        return True
    if not world.is_reachable(captain.position, path[-1]):
        return True
    return False
```


These are the four post-path operations. Each is a few lines of code; together they're the difference between a pathfinder that works in a tutorial and one that ships.


### Definition: The Four Post-Path Operations


1. **Path smoothing**: convert polygon-traversal sequences into corner waypoints via the funnel algorithm.
2. **Partial recompute**: re-search only from the point where the path becomes invalid, preserving the valid prefix.
3. **Off-path emergency steering**: react to dynamic obstacles locally without recomputing the path.
4. **Path invalidation**: detect when the path is globally invalid (goal unreachable, NPC off-path, path stale) and request a fresh one.


In plain language, this means: after the pathfinder returns waypoints, the NPC needs four more pieces of machinery to actually use them. Each is small individually; together they make shipped pathfinding work.


## 15.3 Async path requests


Pathfinding takes time. A typical A* on a 500-polygon navmesh takes 0.5-2 ms; in a level with 20 NPCs, having them all request paths in the same tick produces a 10-40 ms spike that breaks the frame budget.


The standard fix: **async path requests**. The NPC's BT action calls `world.pathfinder.request_path(start, goal)` which returns a *handle*, not a path. The pathfinder processes the request over the next few ticks in a worker thread (or in a time-budgeted main-thread queue), then completes the request with the path.


```
class PathfinderAsync:
    def __init__(self):
        self.pending_requests = []   # FIFO queue
        self.budget_per_tick_ms = 2

    def request_path(self, start, goal, urgency="normal"):
        handle = PathRequestHandle()
        self.pending_requests.append((handle, start, goal, urgency))
        return handle

    def tick(self):
        """Process pending requests within the per-tick CPU budget."""
        start_time = monotonic_ms()
        while self.pending_requests and monotonic_ms() - start_time &#x3C; self.budget_per_tick_ms:
            handle, start, goal, urgency = self.pending_requests.pop(0)
            path = compute_a_star(start, goal)
            handle.complete(path)
```


NPCs that have requested paths check the handle each tick. If the path is ready, they begin following it; if not, they stand still (or do an interim behavior like "look at the goal direction" or "shuffle slowly toward it"). The path typically arrives within 1-3 ticks; the visible effect is the NPC pausing briefly before walking.


For high-priority requests (combat-active NPCs, the Captain in ALERT mode), the priority queue places them first; their paths return in 1 tick. For low-priority requests (background civilians), the path may arrive in 5-10 ticks; the slight delay is invisible.


This is the most common production pathfinder shape. The sync `request_path` is a lie; in shipping code it's always async with priority queuing.


## 15.4 The Captain's pathfinder wiring


The Captain's BT-and-blackboard architecture from Chapter 9 integrates the pathfinder via blackboard keys:


| Blackboard key | Type | Set by | Read by |
|---|---|---|---|
| `path_request_handle` | PathRequestHandle | Action: request path | Action: follow path |
| `current_path` | list[Vec3] | Pathfinder completes handle | Action: follow path |
| `path_request_time` | TimeStamp | Action: request path | Action: invalidate path |
| `path_index` | int | Action: follow path | Same |


The relevant BT subtree:


```
Sequence: "move to target"
├── Condition: target position set on blackboard
├── Selector:
│   ├── Sequence: "have valid path"
│   │   ├── Condition: current_path exists and not invalid
│   │   └── Action: follow path (returns RUNNING while moving, SUCCESS on arrival)
│   ├── Sequence: "request new path"
│   │   ├── Condition: no current request OR previous request completed
│   │   ├── Action: request path async (writes handle to blackboard)
│   │   └── Condition: wait for path completion (RUNNING until ready)
│   └── Action: interim behavior (look at target while waiting; returns RUNNING)
```


The selector's children handle the three cases: I have a valid path → follow it; I need a new path → request and wait; I'm waiting for a path → do something visible in the meantime.


The "interim behavior" is what most NPCs ship without and what makes the rest look broken. While a path is being computed, the NPC should *do something visible*, face the goal, slow-shuffle in its direction, play a "thinking" animation cue. Without this, the NPC stands frozen for 1-3 ticks while the pathfinder works, which reads as a bug.


> ### Pattern vs Problem
>
>
> **The pattern**: "request a path, follow it."


> **The problem**: A* hands you waypoints; the player needs continuous, believable movement. The waypoints are the substrate; smoothing, partial recompute, off-path steering, and invalidation are the layers that turn the substrate into the visible behavior. The Captain's pathfinding ships only because all four layers are working; remove any one and the visible behavior breaks.


## 15.5 The async-path interim-behavior problem


Worth dwelling on. The interim behavior, what the NPC does while a path is being computed, is one of the most-missed details in shipped game AI.


If the Captain requests a path to a new position and the pathfinder takes 3 ticks (100 ms) to return, the Captain has 100 ms in which his BT's "follow path" action returns RUNNING with no actual movement. Without an interim behavior, his last frame of movement persists (he keeps walking in the previous direction) or he freezes mid-stride (visible animation glitch). Either is bad.


Standard interim behaviors:


- **Face the target.** Cheap; the Captain rotates to face the requested position. Looks like "I noticed something; I'm considering it."
- **Slow shuffle toward target.** Move very slowly in the goal direction without committing to a path. Looks like "I'm starting to move."
- **Idle animation.** If the request will take longer than a tick or two, play an idle stance. Looks like "I'm thinking."


The right choice depends on the urgency. Combat re-paths should use slow-shuffle or face-target (the Captain looks engaged). Background path-requests can use idle stance (the Captain looks bored).


Engineering note: the interim behavior is a BT leaf, not a special pathfinder feature. The pathfinder's responsibility is to compute paths; the NPC's responsibility is to do something visible while waiting. Keeping the separation clean is important; conflating them leads to engineering knots.


### Common Misconception


Folklore claims pathfinding is "solved" once you have A* and a navmesh. The reality is that A* and the navmesh are 30% of the engineering. The other 70% is path smoothing, partial recompute, off-path steering, path invalidation, async requests with priority queuing, interim behaviors during waits, debug visualization, navmesh dynamic updates for changing geometry, off-mesh links for jumps and ladders, and pathfinder budgeting across hundreds of NPCs. Shipped games have all of these; tutorial code has none. Engineers who underestimate the post-pathfinder work end up with NPCs who path-find correctly but visibly broken: jagged paths, sudden freezes during requests, NPCs walking through closed doors that opened after their path was computed. The mature engineering view: the pathfinder is one of several pathfinder-adjacent systems, and shipping any of them in isolation produces obvious bugs.


## 15.6 What Shipped Games Actually Do


Pathfinding is one of the most-discussed components of game engineering. A few specific citations.


**Recast and Detour** (Mikko Mononen, open-source). Recast generates navmeshes from level geometry; Detour runs A* on the result. The pair has shipped in many games, *Crysis*, various Bethesda games (Skyrim's open-world pathfinding is Recast-derived), countless indie games using Unity (which integrates Recast). Mononen's papers and blog posts describe the algorithms in detail.


**Game AI Pro pathfinding chapters** (multiple volumes). Many contributors describe pathfinding implementations in shipped games: hierarchical pathfinding for large worlds, dynamic navmesh updates, off-mesh links for jumps, path-corridor optimization. The collected wisdom is enormous; a few weeks of reading the relevant chapters covers what most production studios have learned.


**Halo's pathfinding** (various Bungie/343 talks). Halo's path system includes per-NPC corridors (the NPC walks within a corridor around the path, allowing local steering deviations), tactical-position queries (Chapter 19), and dynamic obstacle handling. Damian Isla and other Bungie engineers have described pieces of this in GDC talks and *Game AI Pro* chapters.


**Hierarchical pathfinding in large worlds** (various contributors, especially for open-world games). When the navmesh has 100,000+ polygons, flat A* is too slow. Hierarchical pathfinding decomposes the navmesh into clusters; A* runs at the cluster level first, then refines within clusters. Several *Game AI Pro* chapters cover this for specific shipped games.


**Crowd simulation pathfinding** (various). For NPCs in dense crowds, individual A* requests would overload the pathfinder; crowd algorithms (e.g., the ORCA family) share path computations across nearby NPCs and use density-aware steering.


What's *not* pathfinder-specific in shipped games: most NPCs use a path-then-steer pattern with the same four post-path operations. The implementations differ in detail; the structure is universal.


## 15.7 Exercises


### Concept Check


**Q1.** Why does the chapter argue that A* and the navmesh are "30% of the engineering" of shipped pathfinding? Name the four post-path operations that comprise the other 70%.


Hint
See §15.2 and §15.5 Common Misconception.


**Answer:** A* and the navmesh produce a polygon-traversal sequence, raw waypoints from a graph search. To turn that into the believable, robust movement that ships, the NPC needs four post-path operations: (1) **Path smoothing** (typically funnel-algorithm string-pulling) converts the polygon traversal into corner waypoints so the NPC walks in straight lines through open polygons instead of bouncing between polygon centers. (2) **Partial recompute** keeps the unaffected prefix of the path and re-searches only from the point of invalidation when the world changes, saving 50-80% of recompute cost vs full re-search. (3) **Off-path emergency steering** lets the NPC deviate locally to avoid dynamic obstacles without triggering a full re-pathfind; Chapter 16's steering behaviors handle the math. (4) **Path invalidation** detects when the path is globally invalid (goal unreachable, NPC off-path, path stale) and triggers a fresh request. Together with async pathfinder requests and interim behaviors during waits, these are what makes shipped pathfinding feel right; without them, NPCs path-find correctly but visibly broken.


**Q2.** What is **async path request** and why is it essentially required in shipped games?


Hint
See §15.3. The budget arithmetic forces async.


**Answer:** An async path request is a pattern in which the NPC requests a path via a non-blocking call that returns a *handle* immediately; the pathfinder processes the request in subsequent ticks (in a worker thread or time-budgeted main-thread queue), then completes the request with the path. The NPC checks the handle each tick to see if the path is ready; while waiting, it executes an interim behavior (face target, slow-shuffle, idle animation).


Async is essentially required because pathfinding takes time. A typical A* on a 500-polygon navmesh takes 0.5-2 ms; in a level with 20 NPCs requesting paths on the same tick, that's a 10-40 ms spike, breaking the 16.7 ms frame budget at 60 fps. Async distributes the cost across ticks: the pathfinder processes a fixed per-tick CPU budget (e.g., 2 ms), pulls requests off the queue in priority order, completes them as time allows. High-priority requests (combat-active NPCs) complete in 1 tick; low-priority requests (background civilians) may take 5-10 ticks. The visible effect is the NPC pausing briefly before walking, which the interim behavior (§15.5) makes look natural rather than broken.


**Q3.** Why is the **interim behavior** (during async path waits) considered one of the most-missed details in shipped game AI?


Hint
See §15.5. The cost of missing it is visible.


**Answer:** When a path is being computed asynchronously, the NPC's BT "follow path" action returns RUNNING without producing movement. Without an interim behavior, three bad things visibly happen: (1) the NPC freezes mid-stride (animation glitch); (2) the NPC continues its previous-tick movement direction even though that's now wrong; or (3) the NPC's BT cascades through fallbacks producing erratic behavior. All three read as bugs to the player. A proper interim behavior — face the target, slow-shuffle in the goal direction, play an idle stance — produces a brief but readable "I'm considering" moment that looks intentional. The detail is missed because it's easy to test pathfinding with synchronous calls (path arrives instantly; no waiting) and only notice the problem in production with the real async pathfinder. Engineers without async-pathfinder experience consistently underestimate the work, and the result is shipped NPCs with visible freezes and animation glitches at every path request. The fix is small (a BT leaf that runs while the path is being computed) but the absence of the fix is consistently the biggest single source of "the NPCs look broken when they move" complaints in tested games.


### Application Problems


**Q1.** *Apply the post-path operations.* The Guard Captain requests a path to LKP at position (50, 0, 30). The pathfinder returns the polygon-traversal sequence [P1, P2, P3, P4]. As he begins following it, an ally (Guard B) is killed at the boundary between P2 and P3, blocking the path with a corpse. Walk through which post-path operations fire and in what order.


Hint
The path needs smoothing first. Then a dynamic obstacle appears. Which operation handles it?


**Answer:** The sequence of operations:


**Step 1: Path smoothing fires first (immediately after path is returned).** The funnel algorithm converts [P1, P2, P3, P4] into corner waypoints. Suppose the smoothed path is [W1, W2, W3] (three corner positions, not four polygon centers). The Captain begins walking from his current position toward W1, then W2, then W3.


**Step 2: Off-path emergency steering fires when the corpse appears.** As the Captain approaches W2 (which is in or near the corpse's position at the P2/P3 boundary), his per-tick steering layer (Chapter 16) detects the obstacle within avoidance range. The steering layer generates an avoidance force; the Captain veers around the corpse locally without involving the pathfinder. He passes the corpse and resumes movement toward W2.


**Step 3: Path invalidation may fire if the corpse fully blocks the corridor.** If the corpse is at a narrow chokepoint and there's no room to steer around it (e.g., the corridor is exactly one body-width wide and the corpse occupies it), the off-path steering can't find a clear path. After a few ticks of failed avoidance (Captain trying to push past, no progress made), the path-invalidation check detects "distance to next waypoint exceeds threshold and not progressing"; the path is marked invalid.


**Step 4: Partial recompute fires.** The BT, seeing the path invalid, re-requests a path. The pathfinder, doing partial recompute from the current position, sees that the original path from W2 onward is blocked but the path from current position to W3 via an alternative route may be available. It re-searches the affected suffix, returning a new path that goes around the blocking corpse.


**Step 5: Smoothing fires on the new path.** The smoothing algorithm runs on the new polygon sequence, producing fresh corner waypoints.


**Step 6: The Captain follows the new path.**


The whole sequence happens in 1-3 ticks if the corpse is encountered cleanly, or 5-10 ticks if the off-path steering attempts a few failed avoidances first. The visible effect: the Captain slows or pauses briefly at the blockage, then routes around it. The blockage is handled smoothly without the pathfinder triggering a full re-search.


Critical observation: at no point in this sequence is the *entire* path recomputed from scratch. The smoothing handles the polygon-to-waypoint conversion; the steering handles the dynamic obstacle locally; partial recompute handles the part of the path that became invalid. This is what makes pathfinding cheap in shipped games — the work is distributed across the layers, not concentrated in one expensive A* run.


**Q2.** *Pattern selection.* You're designing the pathfinder for a large open-world game with 200+ NPCs visible at once, in a world with 50,000 navmesh polygons. The naive "every NPC runs A* on the full navmesh" approach is too slow. Identify three optimizations that would bring the cost into budget, and explain how they interact.


Hint
Hierarchical pathfinding, async with priority, and crowd-sharing are all in §15.6. Each handles a different scaling axis.


**Answer:** Three optimizations and their interactions:


**Optimization 1: Hierarchical pathfinding.** Decompose the 50,000-polygon navmesh into clusters (say, 100 clusters of 500 polygons each). For each path request, run A* at the cluster level first (100 nodes — very fast) to find the cluster sequence; then run A* within each transit cluster to find the polygon-level path within. This reduces the effective search space per request from 50,000 to a small handful of cluster-level searches plus small intra-cluster searches. Cost reduction: roughly 10-50× for typical paths.


**Optimization 2: Async path requests with priority queuing.** Each NPC's path request is queued; the pathfinder processes a fixed CPU budget per tick (say, 2 ms). High-priority NPCs (combat-active, on-screen, currently interacting with the player) complete in 1-2 ticks; low-priority NPCs (background, off-screen, distant) may wait 10-50 ticks. The total pathfinder cost per tick is bounded by the budget, not by the request count. Cost reduction: bounds the per-frame spike at the cost of latency for low-priority requests.


**Optimization 3: Crowd-sharing for nearby NPCs.** When multiple NPCs are walking similar paths in close proximity (e.g., a crowd in a city plaza all heading toward the gate), share the path computation. One A* run produces a "corridor" through the cluster sequence; multiple NPCs follow the same corridor with local steering for individual variation. Cost reduction: turns N pathfinds into 1 pathfind + N cheap steering computations.


**How they interact:**


- **Hierarchical + async**: hierarchical reduces per-request cost; async bounds per-tick total cost. They compose naturally — async processes hierarchical requests with the per-request cost already reduced. The combined effect is much lower per-tick pathfinder cost than either alone.


- **Hierarchical + crowd-sharing**: at the cluster level, NPCs in similar areas can share cluster-sequence results (they're going through the same clusters); at the polygon level, they may diverge based on individual avoidance. The composition saves both cluster-level and polygon-level work.


- **Async + crowd-sharing**: the async queue can deduplicate requests for nearby NPCs going to similar destinations. Instead of N queued requests, the pathfinder serves N NPCs with one batched computation. Combined with hierarchical (which already reduced each request's cost), this can push the total per-frame pathfinder cost to single-digit milliseconds even for 200 NPCs.


In production for open-world games, all three (and more) are typically used. The path-finder is one of the most-optimized subsystems precisely because the scale makes it necessary. Hierarchical alone gets you to maybe 50 NPCs; add async and you reach 100-150; add crowd-sharing and you hit 200+. Beyond that, more sophisticated techniques (path-cached corridors, density-aware steering, on-demand navmesh streaming) are necessary.


The deeper lesson: shipped pathfinding for large-scale games is a *system* of optimizations, not a single algorithm. The chapter's "post-path operations" list is the baseline; large-scale games add several more layers on top. Reading the *Game AI Pro* chapters on open-world pathfinding is the right deep-dive for any engineer building this.


### Think Deeper


**Q1.** The chapter argues that pathfinding is "30% A*+navmesh, 70% post-path operations and async machinery." But pathfinding tutorials and academic AI courses spend most of their time on A* and navmesh-construction. Why the disconnect, and what does it tell us about how the field should teach pathfinding?


**Discussion:** The disconnect is real and has several causes.


**Cause 1: A* is *interesting*.** It's an elegant algorithm with provable optimality properties, a clean conceptual story (priority queue, heuristic, expand cheapest first), and a well-defined relationship to graph theory. Academic courses gravitate toward what has elegant theory; A* fits.


**Cause 2: Navmesh construction is *visual*.** Generating a navmesh from level geometry produces compelling demos: take a complex 3D scene, run Recast, see the walkable polygons highlighted. The visual makes a good tutorial.


**Cause 3: Post-path operations are *boring*.** "Funnel-algorithm smoothing" doesn't make a compelling lecture. "Async request handles" doesn't make a compelling lecture. "Interim behaviors during path waits" doesn't make a compelling lecture. These are essential engineering but not glamorous; they don't get teaching time.


**Cause 4: Post-path operations are *embedded* in shipping games.** A* and navmeshes can be taught in isolation; post-path operations need a working game context (animation, BT, blackboard) to demonstrate. The isolation is convenient for teaching; the embedding is needed for the engineering reality.


**What this tells us about how the field should teach pathfinding:**


(a) **Teach pathfinding as a system, not an algorithm.** The pathfinder is one of several systems (with steering, BT, blackboard, animation) that work together to produce visible movement. Teaching pathfinding in isolation produces engineers who can implement A* but can't ship navigation.


(b) **Spend course time proportional to engineering reality.** If 70% of the work is post-path, courses should spend 70% of the time on post-path. They mostly don't; the disconnect is a teaching failure.


(c) **Demos should include async, smoothing, and interim behaviors.** A demo that shows A* finding a path is far less educational than one showing an NPC reacting to a dynamic obstacle mid-path, with smoothing and interim behaviors both visible. The latter teaches the system; the former teaches one component.


(d) **Bring industry's accumulated wisdom into curricula.** The *Game AI Pro* anthology has hundreds of pages on pathfinding engineering. Most of it doesn't make it into academic curricula. Closing that gap would produce graduates more useful in production.


A useful follow-up: if you're a new engineer learning game AI, supplement any pathfinding tutorial with the post-path operations chapter of the engineer-focused *Game AI Pro* anthology. The combination produces the system view that pure academic treatments miss.


**Q2.** Async path requests are essentially required in shipped games. But they introduce *uncertainty* about when the path will arrive. If we are being honest, the NPC during a path-wait has incomplete information about its own near-future movement. Is this a planning-under-uncertainty problem (Chapter 14) in disguise, and if so, why does the reactive solution (interim behavior) work so well?


**Discussion:** This is a subtle observation and the answer illuminates Chapter 14's argument.


**Yes, in a formal sense, async path requests introduce uncertainty.** The NPC doesn't know exactly when the path will arrive (1 tick? 5 ticks?), doesn't know exactly what the path will be (the goal might be further than expected, the path might be longer than predicted), and doesn't know what to do if the path never arrives (deadlock case). A formal treatment would model this as a POMDP: belief state over "when will the path come back, what will it look like."


**But the reactive solution (interim behavior) handles it cheaply.** The interim behavior doesn't reason about expected arrival time or expected path; it just provides plausible behavior during the wait. The believability target — "the NPC looks engaged while thinking" — is reachable with a face-target or slow-shuffle behavior; no probabilistic reasoning is required.


**Why this works** is the same argument as Chapter 14: **reactive heuristics produce believable behavior at much lower cost than formal uncertainty modeling.** The Captain's interim behavior (face the target) is a few lines of code; a POMDP for "what to do during a path wait" would be hundreds of lines and produce no visible improvement in behavior. The reactive layer absorbs the uncertainty without modeling it.


**Where this argument can fail**: if the design intent demands optimal-under-uncertainty behavior — e.g., a racing-game opponent that needs to make optimal decisions about whether to overtake before the pathfinder finishes evaluating two options — formal uncertainty modeling may be justified. For typical guard / civilian / combatant NPCs, the believability target doesn't have this property, and the interim behavior is sufficient.


The deeper point reinforces Chapter 14's argument: most uncertainty in game AI is handled implicitly by reactive layers. Pathfinding's async-wait uncertainty is one specific case; the same logic applies to combat outcome uncertainty, perception confidence uncertainty, and opponent move uncertainty. Reactive systems eat them all. The formal techniques are reserved for the small number of cases where the design intent demands more.


A useful follow-up: try sketching out what would change if the Captain *did* use a formal model for path-wait reasoning. Probably nothing visible; the visible behavior is determined by the interim behavior's animation and direction. The formal model would produce policy-consistent decisions about wait-or-act, but those decisions don't change what the player sees. This is why we don't ship the formal model.


## Chapter Summary


This chapter is not a pathfinding tutorial; it's a chapter about **what the NPC does with the path**.


**A*** is graph search with `f(n) = g(n) + h(n)`; **navmeshes** are polygonal representations of walkable surfaces, generated by tools like Recast. Together they produce polygon-traversal sequences. That's 30% of shipped pathfinding.


The other 70% is **four post-path operations**: **path smoothing** (funnel-algorithm string-pulling produces corner waypoints from polygon sequences); **partial recompute** (re-search only from invalidation point, preserving valid prefix); **off-path emergency steering** (local avoidance of dynamic obstacles without re-pathfinding); **path invalidation** (detect global invalidity and trigger fresh requests). Together these are what makes pathfinding ship.


**Async path requests** are essentially required. The pathfinder takes 0.5-2 ms per request; 20 simultaneous requests would break the frame budget. The async pattern queues requests, processes within a per-tick CPU budget, completes high-priority requests in 1 tick and low-priority in 5-10 ticks.


The **interim behavior** during async path waits is one of the most-missed details in shipped game AI. Without it, NPCs freeze or animation-glitch during path computation. With a simple face-target or slow-shuffle, the wait looks like "I'm considering" rather than "I'm broken."


The Captain's pathfinder integrates into his BT-and-blackboard architecture via specific blackboard keys (`path_request_handle`, `current_path`, `path_request_time`, `path_index`); the BT's "move to target" subtree handles the request-wait-follow pattern with interim behavior.


Shipped examples include **Recast and Detour** (Mononen — open-source, used in Crysis, Skyrim, many Unity games), Halo's pathfinding-with-corridors pattern, the **Game AI Pro** anthology's many chapters on hierarchical, dynamic, and crowd-shared pathfinding for shipped games.


Chapter 16 takes the per-tick movement: **steering behaviors**. Once the pathfinder returns waypoints, steering converts them into continuous force-based movement. Reynolds's six classical steering behaviors (seek, flee, arrival, wander, pursue, evade) compose to produce believable motion. The Captain's full movement layer is steering-based.


## Further reading


- Amit Patel, "Red Blob Games" pathfinding articles (redblobgames.com) — the best introductory deep-dive on A*, navmeshes, and path smoothing currently available.
- Mikko Mononen, Recast and Detour (github.com/recastnavigation/recastnavigation) — open-source navmesh generation and pathfinding; reads in many production games.
- Steve Rabin (ed.), *Game AI Pro* — multiple chapters on hierarchical pathfinding, dynamic navmesh updates, off-mesh links, and crowd-shared pathfinding for shipped games.
- Bungie/343 dev talks on Halo's pathfinding-with-corridors pattern (various GDC and post-mortems).


---

© Socratopia — socratopia.app← PreviousPlanning Under UncertaintyNext →Steering Behaviors•*Async path waits look like "I'm considering" instead of "I'm broken" if you just add a face-target shuffle; next chapter, Reynolds's steering turns those waypoints into continuous motion.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: Steering Behaviors


The pathfinder hands the Guard Captain a sequence of corner waypoints. Now he needs to walk between them.


The naive implementation is "set position += direction × speed × dt each tick." This produces robotic, sliding-on-ice movement: the Captain teleports through space along straight lines, makes 90-degree turns at corners, doesn't slow down for arrivals. He moves but he doesn't *move*. The believability target, "moves like a person", is missed by an order of magnitude.


The fix is **steering behaviors**, introduced by Craig Reynolds in his 1987 *Computer Graphics* paper "Flocks, Herds, and Schools: A Distributed Behavioral Model." Reynolds's framework treats each behavior (seek, flee, arrival, wander) as a *force vector* applied to the NPC; per tick, all active behaviors' forces are summed, clamped, and integrated into velocity and position. The result is continuous, weight-feeling motion that looks alive.


By the end of this chapter you will know Reynolds's framework, the six classical steering behaviors (SEEK, FLEE, ARRIVAL, WANDER, PURSUE, EVADE), how forces compose via weighted blending, the **oscillation problem** when conflicting steering behaviors are blended, and three standard mitigations. The Guard Captain will get a steering stack: WANDER on patrol (so he doesn't look robotic), ARRIVAL at last-known-position (so he slows believably), and SEPARATION from other guards (so they don't clump).


## 16.1 Reynolds's framework


### Definition: Steering Behavior


A **steering behavior** is a function that produces a desired velocity (or force vector) for an NPC based on the current world state. The vector represents what the NPC "wants" to do this tick: seek a target, avoid an obstacle, wander randomly. Multiple steering behaviors can be active simultaneously; their force vectors are summed (with weights) and clamped by a maximum acceleration before being integrated into the NPC's velocity and position.


In plain language, this means: each behavior says "I want to move this way with this strength"; the NPC sums all the wants, picks a single direction (clamped by physical limits), and moves. The summation is continuous, so the resulting motion is continuous; the cap on acceleration is what gives the motion *weight*.


Reynolds's structural choice was to keep each behavior small and composable. SEEK doesn't know about FLEE; both contribute force vectors to a sum. The composition rule (weighted blend, clamp, integrate) handles the merger. This is the same principle as utility AI's continuous scoring: small functions, composable; the system picks among them by summing continuous-valued contributions.


The per-tick math:


```
def steering_update(npc, dt):
    # Each behavior produces a desired velocity or a force vector.
    forces = []
    for behavior in npc.active_behaviors:
        forces.append((behavior.weight, behavior.compute_force(npc)))
    # Sum the weighted forces.
    total_force = sum(w * f for (w, f) in forces)
    # Clamp by max force.
    if magnitude(total_force) > npc.max_force:
        total_force = normalize(total_force) * npc.max_force
    # Integrate into velocity.
    acceleration = total_force / npc.mass
    npc.velocity = npc.velocity + acceleration * dt
    # Clamp by max speed.
    if magnitude(npc.velocity) > npc.max_speed:
        npc.velocity = normalize(npc.velocity) * npc.max_speed
    # Integrate into position.
    npc.position = npc.position + npc.velocity * dt
```


About 20 lines. The integration is **forward Euler**, which is fine for game-AI accuracy. The clamps on force and speed are what give the motion weight: a sudden change in desired direction doesn't teleport the NPC; it gradually changes velocity over multiple ticks.


The model is loosely Newtonian, forces produce acceleration, acceleration changes velocity, but the "mass" and "max force" values are tuned for believability, not for real-world physics. A Guard Captain with mass 1.0, max_force 5.0, max_speed 4.0 has the right *feel* even though those numbers don't correspond to anything physical.


## 16.2 The six classical steering behaviors


### SEEK


The simplest behavior. Compute a force vector pointing from the NPC to the target, scaled to maximum speed.


```
def seek(npc, target_pos):
    desired_velocity = normalize(target_pos - npc.position) * npc.max_speed
    return desired_velocity - npc.velocity   # steering force = desired - current
```


The "desired_velocity − current_velocity" is the steering force: it pushes the NPC's velocity toward the desired direction. If the NPC is already moving toward the target at max speed, the force is small; if moving away, the force is large.


SEEK is the building block of pursuit behaviors. ARRIVAL refines it; PURSUE adds prediction; FLEE inverts it.


### FLEE


The inverse of SEEK: compute a force pushing away from the target.


```
def flee(npc, threat_pos):
    desired_velocity = normalize(npc.position - threat_pos) * npc.max_speed
    return desired_velocity - npc.velocity
```


Used for panic behaviors, retreating from danger, or moving away from blocked positions.


### ARRIVAL


SEEK with deceleration as the NPC approaches the target. Without ARRIVAL, the NPC zooms toward the goal at max speed, overshoots, then has to circle back, comedy clump territory.


```
def arrival(npc, target_pos, slowing_radius=3.0):
    to_target = target_pos - npc.position
    distance_to_target = magnitude(to_target)
    if distance_to_target &#x3C; 0.01:
        return -npc.velocity   # stop here
    # Speed scales with distance, up to max_speed.
    desired_speed = npc.max_speed
    if distance_to_target &#x3C; slowing_radius:
        desired_speed = npc.max_speed * (distance_to_target / slowing_radius)
    desired_velocity = normalize(to_target) * desired_speed
    return desired_velocity - npc.velocity
```


The Captain's investigate behavior uses ARRIVAL at the LKP position: he approaches, slows, and stops naturally at the location. Without ARRIVAL, he zooms to the LKP, overshoots, and looks frantic.


### WANDER


Random-looking motion within a constraint. The standard implementation projects a small "wander circle" in front of the NPC, picks a random point on the circle, and SEEKs toward it. The point drifts each tick (random walk on the circle's surface), producing curving paths that look natural.


```
def wander(npc, wander_jitter=0.5, wander_radius=1.0, wander_distance=2.0):
    # Project the wander circle's center in front of the NPC.
    circle_center = npc.position + normalize(npc.velocity if magnitude(npc.velocity) > 0 else forward(npc)) * wander_distance
    # Drift the wander target by a small random amount.
    npc.wander_angle += random.uniform(-wander_jitter, wander_jitter)
    target_offset = Vec3(cos(npc.wander_angle) * wander_radius,
                         0,
                         sin(npc.wander_angle) * wander_radius)
    wander_target = circle_center + target_offset
    return seek(npc, wander_target)
```


WANDER is essential for patrol behavior. Without it, the Captain walks a perfectly straight line between patrol waypoints, looking robotic. With WANDER weighted at 0.3, his patrol movement has natural drift: small course corrections, looks like he's actually walking through a corridor rather than gliding through it.


### PURSUE


SEEK with prediction. Instead of seeking the target's current position, predict where the target will be in a short time (based on its velocity) and seek there. Effective for chasing moving targets.


```
def pursue(npc, target, prediction_time=0.5):
    predicted_position = target.position + target.velocity * prediction_time
    return seek(npc, predicted_position)
```


The prediction time can be made adaptive: longer prediction for fast-moving targets, shorter for slow ones. The Captain doesn't use PURSUE for typical behavior (he's not chasing fast movers), but combat AI for fast NPCs does.


### EVADE


The inverse of PURSUE: predict where the threat is going and flee from the predicted position rather than the current.


```
def evade(npc, threat, prediction_time=0.5):
    predicted_threat_position = threat.position + threat.velocity * prediction_time
    return flee_force_from(npc, predicted_threat_position)
```


Used for NPCs running from pursuers. Doesn't apply to the Captain in this design, but classic for prey-like NPCs.


> ### Pattern vs Problem
>
>
> **The pattern**: "sum force vectors and clamp."


> **The problem**: the player should feel weight in the NPC's movement. Robotic teleporting motion breaks the believability target; weight-feeling motion holds it. Steering's force-summation model produces weight at low engineering cost; the clamps are what produce the *feeling* of weight even though no physics is being simulated.


## 16.3 Weighted blend and the oscillation problem


The Captain often has multiple steering behaviors active at once. While walking the patrol path, he uses ARRIVAL (toward the next waypoint), WANDER (for natural drift), and SEPARATION (from nearby Guard B). The three forces sum each tick.


```
def patrol_steering(captain):
    forces = [
        (1.0, arrival(captain, captain.next_waypoint)),
        (0.3, wander(captain)),
        (0.5, separation(captain, nearby_guards)),
    ]
    return sum(w * f for (w, f) in forces)
```


The weights (1.0, 0.3, 0.5) are designer-tuned. Heavier weight on ARRIVAL means the path-following dominates; lighter weight means WANDER and SEPARATION have more influence on the path.


The **oscillation problem** appears when two behaviors have *conflicting* directions and similar weights. Suppose the Captain's ARRIVAL pulls him left (toward the waypoint), while OBSTACLE_AVOIDANCE pulls him right (away from a wall). If the weights produce a sum that fluctuates around the wall's edge, the Captain may oscillate left-right each tick, visible jitter.


Three standard mitigations:


### Mitigation 1: Priority arbitration


Instead of always summing all forces, designate certain behaviors as having *priority*. When a high-priority behavior produces a nonzero force, lower-priority behaviors are ignored or attenuated.


```
def priority_steering(captain):
    # High priority: obstacle avoidance.
    avoidance_force = obstacle_avoidance(captain)
    if magnitude(avoidance_force) > threshold:
        return avoidance_force   # avoidance dominates; ignore other behaviors.
    # Normal priority: blend ARRIVAL, WANDER, SEPARATION.
    return sum_normal_behaviors(captain)
```


Priority arbitration produces predictable behavior at the cost of compositional simplicity. It's common in production for high-stakes behaviors like obstacle avoidance.


### Mitigation 2: Exclusive locks


A behavior can "lock" the steering for a brief period, preventing other behaviors from contributing. Useful for short atomic motions like a sidestep or a quick turn.


### Mitigation 3: Blend dampening


Smooth out the per-tick force changes with a low-pass filter. Instead of using this tick's raw sum directly, blend it with the previous tick's output:


```
def damped_blend(captain, raw_force, smoothing=0.7):
    captain.smoothed_force = smoothing * captain.smoothed_force + (1 - smoothing) * raw_force
    return captain.smoothed_force
```


Smoothing factors of 0.6-0.8 are typical. The result eliminates per-tick oscillation while still letting the steering respond to changes over several ticks. This is the cheapest mitigation and ships in many games as a default.


The Guard Captain uses **blend dampening** plus **priority arbitration for obstacle avoidance**. Obstacle avoidance has its own non-negotiable priority (don't walk into walls); other behaviors compose normally with damping.


### Common Misconception


Worth flagging: steering behaviors are sometimes dismissed as "old-fashioned" — Reynolds wrote the paper in 1987, after all. The truth is the opposite: nearly every shipped NPC movement system in 2026 is steering-based, sometimes with the Reynolds names (SEEK, FLEE) and sometimes hidden under different terminology (e.g., Unity's "NavMeshAgent" has built-in steering equivalent to SEEK + ARRIVAL + OBSTACLE_AVOIDANCE). The pattern has lasted because it works at the right level of abstraction: small composable forces produce believable motion at low computational cost. Newer alternatives (predictive motion planning, learned motion controllers) are appropriate for specific niches but haven't displaced steering as the default; for most shipped NPCs, steering is the answer.


## 16.4 Obstacle avoidance: the workhorse beyond Reynolds


Reynolds's classical six don't include obstacle avoidance, he covered it in follow-up work. In shipped games, obstacle avoidance is the most-used steering behavior beyond the basic six.


The standard implementation is **predictive avoidance**: project the NPC's path forward by a short distance ("feelers" or "look-ahead"), check for collisions with obstacles, generate an avoidance force perpendicular to the path if a collision is predicted.


```
def obstacle_avoidance(npc, lookahead_distance=2.0, lookahead_width=1.0):
    forward = normalize(npc.velocity) if magnitude(npc.velocity) > 0 else forward_vector(npc)
    # Cast a ray forward; if it hits an obstacle, generate avoidance.
    hit = raycast(npc.position, forward, lookahead_distance)
    if hit is None:
        return Vec3(0, 0, 0)
    # The avoidance force is perpendicular to forward, toward the side with more clearance.
    perpendicular = perpendicular_vector(forward, hit.normal)
    avoidance_magnitude = (1.0 - hit.distance / lookahead_distance) * npc.max_force
    return perpendicular * avoidance_magnitude
```


The Captain combines obstacle avoidance with ARRIVAL during pathfinder-guided movement. The pathfinder's path goes through clear navmesh polygons; obstacle avoidance handles dynamic obstacles (other NPCs, thrown objects) that weren't in the navmesh when the path was computed. This is the "off-path emergency steering" from Chapter 15.


A subtle point: obstacle avoidance is *local*. It doesn't replace the path; it temporarily diverts. The Captain veers around the obstacle, then ARRIVAL pulls him back onto the path. Persistent obstacles (the corpse from Chapter 15's exercise) need pathfinder-level handling; transient ones are handled by steering.


## 16.5 What Shipped Games Actually Do


Steering behaviors are universal in shipped game AI. Several citations.


**Reynolds's original 1987 paper** ("Flocks, Herds, and Schools: A Distributed Behavioral Model," *Computer Graphics* / SIGGRAPH 1987) is the canonical citation. The paper introduced the framework that essentially every game-AI movement system has used since. Reynolds's follow-up work in the 1990s extended the framework with obstacle avoidance, leader-following, and group behaviors (boids in Chapter 17).


**Unity's NavMeshAgent and Unreal's CharacterMovementComponent** both ship steering-based movement under the hood. The components hide the Reynolds machinery behind a "set destination, the agent moves" API, but the per-tick math is steering, SEEK toward path waypoints, ARRIVAL at the destination, obstacle avoidance against nearby agents.


**Game AI Pro** chapters on steering, movement, and crowd simulation describe shipped implementations from many studios. The patterns are remarkably consistent: weighted blending of behaviors with priority arbitration for high-stakes cases (obstacle avoidance), damped output for smooth motion.


**ORCA and reciprocal velocity obstacles** (van den Berg et al., academic papers and *Game AI Pro* contributors). For dense crowds, ORCA produces collision-free motion by treating each agent as constrained by the velocities of nearby agents. It's a more sophisticated alternative to plain steering and ships in crowd-heavy games. Steering is still used for non-crowd cases.


The broad observation: anywhere an NPC moves continuously in a shipped game, steering behaviors are involved. The framework's longevity (40 years and counting) is its strongest endorsement.


## 16.6 The AI-animation boundary


We have hinted at this layer several times — Ch 7 §7.6 noted that animation systems ship as hierarchical FSMs in every modern engine; Ch 15 §15.5 named "animation glitches" as one of the visible failure modes of bad async-path handling; this chapter has been talking about "weight-feel" as a phenomenology produced by steering's clamps. The boundary between AI decision-making and animation execution is worth stating explicitly, because most "AI feels off" complaints in shipped games actually trace to mishandled AI-animation handoff rather than to AI bugs proper.


**The contract.** The AI layer outputs **intent**: a small set of named animation intents (`patrol`, `suspicious`, `alert`, `flank`, `take_cover`, `melee`, etc.) plus a handful of continuous-valued parameters on the blackboard (`movement_speed`, `facing_target`, `lean_amount`, `weapon_state`). The animation layer takes intent + parameters and produces **visible motion**: it selects clips, blends between them, drives IK targets, fires animation events. The two layers communicate only through the intent + parameter channel; neither knows the other's internals.


```
+-----------------------+
| AI decision layer     |
|   BT / FSM / TPQ      |
|   produces:           |
|   - animation_intent  |
|   - blackboard params |
+-----------+-----------+
            |
            v
+-----------------------+
| Animation layer       |
|   Anim graph / HFSM   |
|   selects clips,      |
|   blends, IK, events  |
+-----------------------+
            |
            v
        visible motion
```


**Why the decoupling matters.** If the AI directly drove specific clips (the BT says "play `take_cover_left_low.fbx` starting at frame 12"), every animation asset change would propagate into AI code. With the intent contract, animators can swap clips, retarget, and adjust blending without touching AI; AI engineers can change decision logic without touching animation. Each discipline iterates at its own speed.


**Where the contract breaks.** Two specific failures recur in shipped games and are worth recognizing:


1. **Intent gaps.** The AI requests an intent the animation system doesn't have a clip for. The animation system either does nothing (NPC freezes mid-action) or falls back to a generic clip that doesn't match (the Guard Captain says "draw weapon" but the animator only authored "holster weapon"; the NPC plays the holster animation in reverse, which looks bizarre). Fix: maintain a canonical list of supported intents per NPC class; AI authoring tools warn when a new intent appears that animation hasn't covered.
2. **Parameter drift.** The AI's parameter expectation (movement_speed in m/s) doesn't match the animation's blend curves (locomotion blend tree expects 0-1 normalized). The NPC's run animation plays at the wrong speed for its movement, foot-sliding ensues. Fix: agree on the parameter unit system at the contract boundary; document units in the blackboard key list.


The layered hybrid Halo / Far Cry / Unreal stack uses exactly this boundary: BT supervisor at the top, BT leaves emit intents, animation HFSM consumes intents, low-level clip selection and blending happen entirely inside animation. The boundary is invisible when it works and obvious when it doesn't — and the obvious failures are what playtest reports as "the AI looks broken."


## 16.7 The Captain's steering stack


The Captain's complete steering during patrol:


| Behavior | Weight | When active |
|---|---|---|
| ARRIVAL at next path waypoint | 1.0 | Always while moving on a path |
| WANDER | 0.3 | During PATROL and SUSPICIOUS modes only |
| SEPARATION from other guards | 0.5 | Always when other guards are within 3 m |
| OBSTACLE_AVOIDANCE | priority | When forward raycast detects obstacle |
| FLEE from threat | 0.8 (overrides others) | During RETREAT substate in combat |


The combination produces believable patrol motion: the Captain walks along his patrol path with slight natural drift (WANDER), arrives at each waypoint smoothly (ARRIVAL), avoids clumping with other patrolling guards (SEPARATION), reacts to dynamic obstacles (OBSTACLE_AVOIDANCE). During combat retreat, FLEE takes priority and ARRIVAL/WANDER are dropped.


The implementation lives in the Captain's FSM-leaf execution layer (Chapter 10's Hybrid A architecture). The BT decides what target the Captain is moving to; the steering layer handles how he gets there.


## 16.8 Exercises


### Concept Check


**Q1.** Define **steering behavior** in the Reynolds sense and explain why the force-summation model produces believable motion.


Hint
See §16.1. The key is the relationship between continuous forces, weight feel, and visible motion.


**Answer:** A steering behavior is a function that produces a desired velocity (or force vector) for an NPC based on the current world state. Multiple steering behaviors can be active simultaneously; their force vectors are summed (with weights) and clamped by a maximum acceleration before being integrated into the NPC's velocity and position.


The force-summation model produces believable motion because: (1) the clamps on maximum force and maximum velocity give the motion *weight*, a sudden change in desired direction doesn't instantly change the NPC's velocity; the change is bounded by the force limit, producing the visible "settling into a new direction" that reads as physical weight. (2) The continuous summation of forces produces continuous motion; small changes in the world produce small changes in trajectory, which reads as natural. (3) The framework is compositional: each behavior is small and independent (SEEK doesn't know about FLEE; both contribute to the sum), so adding new behaviors doesn't require modifying existing ones. The composition rule (weighted sum, clamp, integrate) handles the merger automatically. Together these properties produce the weight-feeling, continuous, modifiable motion that the believability target demands at minimal engineering cost.


**Q2.** Name the six classical Reynolds steering behaviors and give a one-sentence design use for each.


Hint
See §16.2.


**Answer:** (1) **SEEK**, force toward a target position; used as the building block of pursuit, approach-to-target, and most other "move toward something" behaviors. (2) **FLEE**, force away from a threat position; used for panic behaviors, retreating, or moving away from dangerous areas. (3) **ARRIVAL**, SEEK with deceleration as the NPC approaches the target; used to produce natural slow-down-and-stop motion at destinations, eliminating overshoot. (4) **WANDER**, random-walking motion within a constraint that produces natural curving paths; used for patrol, idle motion, and "looking alive" behaviors. (5) **PURSUE**, SEEK with prediction of where a moving target will be; used for chasing moving targets where pure SEEK lags behind. (6) **EVADE**, FLEE with prediction of where a moving threat will be; used for prey-like NPCs running from pursuers.


**Q3.** What is the **oscillation problem** in steering blending, and what are three standard mitigations?


Hint
See §16.3.


**Answer:** The oscillation problem appears when two steering behaviors produce conflicting forces with similar weights. Consider an NPC with ARRIVAL pulling left (toward a waypoint) and OBSTACLE_AVOIDANCE pulling right (away from a wall): if the weights produce a sum that fluctuates around the wall's edge, the NPC oscillates left-right each tick, visible as jitter. Three standard mitigations:


(1) **Priority arbitration**, designate certain behaviors as having priority; when a high-priority behavior produces a nonzero force, lower-priority behaviors are ignored or attenuated. Common for OBSTACLE_AVOIDANCE which always overrides normal blending.


(2) **Exclusive locks**, a behavior can lock the steering for a brief period, preventing other behaviors from contributing. Useful for short atomic motions like a sidestep.


(3) **Blend dampening** — smooth out the per-tick force changes with a low-pass filter, blending this tick's raw sum with the previous tick's output (smoothing factor 0.6-0.8 typical). The cheapest mitigation, ships in many games as a default.


The Guard Captain uses blend dampening as the default with priority arbitration for OBSTACLE_AVOIDANCE; this combination handles the oscillation problem cleanly without over-restricting the steering composition.


### Application Problems


**Q1.** *Steering stack design.* Design a steering stack (list of behaviors with weights and conditions) for a fleeing prey NPC (e.g., a deer being chased). State at least four steering behaviors with weights and conditions.


Hint
The prey wants to flee while avoiding obstacles, and likely should head toward known safe areas (cover, water).


**Answer:**


| Behavior | Weight | Condition |
|---|---|---|
| FLEE from threat | 1.0 | Always, while threat is within detection range |
| SEEK toward nearest safe zone | 0.6 | If a safe zone is known and within ~30m |
| OBSTACLE_AVOIDANCE | priority | When forward raycast detects obstacle |
| WANDER | 0.2 | Always, for slight unpredictability |
| ARRIVAL at safe zone | 0.4 | When within 5m of a safe zone (overrides SEEK toward it) |


Explanation:


- **FLEE** with weight 1.0 is the dominant behavior: get away from the threat. The threat's position drives the direction.
- **SEEK toward nearest safe zone** with weight 0.6 modifies the FLEE direction toward an actual destination (a thicket, behind a rock). Without this, the prey runs in a straight line away from the threat, which may take it into dangerous open ground. With this, the prey runs toward safety while fleeing.
- **OBSTACLE_AVOIDANCE** with priority handles dynamic obstacles (trees, other prey, fallen logs). Prevents the prey from running into things while panicking.
- **WANDER** with weight 0.2 adds small unpredictability, producing the realistic "darting" flight pattern of real prey animals. Without it, the flight path is too smooth and predictable.
- **ARRIVAL at safe zone** activates when the prey is close enough to the safe zone that it should slow and dive in rather than overshoot. Overrides the SEEK toward the same zone (which would keep the prey at max speed and miss the entrance).


The combination produces believable prey behavior: panic flight in the threat-away direction, biased toward known safety, with realistic dart-pattern movement and obstacle avoidance. Tuning the FLEE-vs-SEEK weights determines how much the prey "thinks" about safety vs purely "panics." A more skittish prey weights FLEE higher (1.5) and SEEK lower (0.3); a more intelligent prey reverses this.


A follow-up: if the prey's safe zones are not known in advance (no designer-marked safe positions), the system needs to identify "good places to hide" at runtime — typically a tactical-position-query for cover (Chapter 19). This adds a query cost; for many games the cost is justified by the richer prey behavior. The alternative is designer-marked safe zones, which is cheaper but requires level-design work per environment.


**Q2.** *Apply to the Guard Captain.* The Captain's current steering stack from §16.7 has WANDER active only during PATROL and SUSPICIOUS modes, not during ALERT. Suppose playtest reveals a complaint: "during alert mode, the Captain feels too robotic — he walks in straight lines toward the LKP without any natural drift." Should you (a) add WANDER to ALERT mode, (b) add a different "tense walking" behavior, or (c) leave it alone? Justify your choice.


Hint
Consider what WANDER produces (idle drift) and what the design intent of ALERT mode is.


**Answer:** **Option (b): add a different "tense walking" behavior. Don't reuse WANDER directly.**


Why not (a) — add WANDER to ALERT: WANDER produces *idle, casual* drift. The wander circle, jitter, and small magnitudes communicate "I'm not really paying attention to where I'm going; I'm meandering." In ALERT mode, the Captain *should* be paying attention. Adding WANDER produces idle-feeling drift in a context where the believability target wants focused, tense movement. The complaint ("walks in straight lines, feels robotic") is real, but WANDER's drift signature is wrong for the design intent.


Why (b) — add a tense walking behavior: the right behavior for ALERT is something like "small, deliberate course corrections that look like the Captain is scanning his environment." Implementation: a much smaller WANDER (jitter 0.1, radius 0.3) combined with a "look-target" behavior that periodically shifts the Captain's facing to scan a wider area. The visible result: he walks roughly straight but with small course adjustments and active scanning, reading as alert focus rather than idle wandering.


Why not (c) — leave it alone: the complaint is real and playtest-confirmed. Ignoring playtest feedback on believability is the standard production mistake. The fix is small (a few lines of new behavior) and the visible quality improvement is large.


The deeper lesson: steering behaviors are *signaling devices*. The choice of which behavior to use (and with what tuning) communicates what the NPC is thinking. WANDER says "I'm not really thinking about this"; a tense small-drift-plus-scanning says "I'm paying close attention." Designers tune behaviors to match the NPC's mental state as it should read to the player. Reusing a behavior across modes when its signaling is wrong for the mode produces the kind of subtle "feels off" complaints that playtest catches and the fix is to add a mode-specific behavior, not to dial up the existing one.


### Think Deeper


**Q1.** Steering behaviors have been the dominant NPC movement model for nearly 40 years. What kinds of game design or technology change might displace them, and from what direction?


**Discussion:** Several plausible displacement directions exist.


**Learned motion controllers.** ML-trained models (often called "motion matching" with ML extensions in production tools) that take a goal and surrounding state and produce frame-by-frame animation parameters. Unlike steering, these models can produce contextually-rich motion (handling stairs, leaning into turns, varying gait by speed). They've shipped in some recent AAA titles for specific characters. The cost: training pipelines, model inference, less designer control. The benefit: motion quality higher than steering for human-like characters.


**Physics-based movement.** Ragdoll-and-motor systems where the NPC's body is simulated as a constrained physics object and "motion" is the control signal to the motors. Used for some games requiring believable physical interactions; can produce stunningly natural movement. The cost: tuning is brutal; debugging is harder. Hasn't displaced steering for typical NPCs but has expanded in specific genres.


**Predictive motion planning.** Instead of reactive force summation, plan a short-term motion trajectory ahead (e.g., 1-2 seconds) using techniques from robotics (RRT, optimization-based trajectory generation). Produces smoother motion through cluttered environments. The cost: more CPU; more sophisticated algorithms. Has shipped in some specialized NPC scenarios (precise platforming AI, vehicle AI in driving games) but not displaced steering for the general case.


**LLM-driven movement** (speculative). If LLMs become fast enough, an NPC might "describe what to do next" in natural language and a translation layer maps this to movement. Highly speculative for the near term; would compete on movement variety and contextual richness rather than smoothness.


**What none of these have displaced**: the *baseline* movement for typical NPCs. Steering's combination of cheapness, debuggability, designer tunability, and believability-at-low-cost is hard to beat. The displacers tend to be for specific niches (high-fidelity character animation, vehicle AI, crowd simulation). Steering remains the default for "an NPC walks across a room"; the displacers handle "an NPC performs a complex contextual motion."


Over the next decade, the most likely shift is **hybrid stacks**: steering for the baseline movement, learned motion controllers for character-rich motion (running, jumping, contextual transitions), with the two stacks layered. The displacers don't replace steering; they layer on top.


**Q2.** The chapter argues that steering's force-summation model produces "weight-feeling" motion. But weight is a physical quantity; force summation isn't really physics. Why does the model feel weighted to players?


**Discussion:** This is a fun question and the answer connects to phenomenology.


The model produces *visible analogs* of weight: NPCs don't instantly change direction, don't accelerate instantly, don't stop on a dime. The clamps on force and velocity produce these effects. Players watching the motion observe behaviors that match their experience of physical objects — a heavy object resists sudden direction changes, an object in motion takes time to stop, an accelerating object reveals its mass through how fast it gains speed.


Players don't separately verify "is this physics?" Their visual system pattern-matches the behavior against their experience of physical objects. The Reynolds model produces behaviors that match the pattern; the pattern-match produces the "feels weighted" sensation even though no physical simulation is happening.


This is the same phenomenology as Chapter 3's intentional stance. Players don't verify whether NPCs actually have intent; they pattern-match against their experience of intentional beings. Players don't verify whether NPCs have mass; they pattern-match against their experience of massive objects. The engineering produces the visual evidence; the player's perception produces the inferred property.


The lesson generalizes beyond steering: most game AI is in the business of producing visual evidence that triggers player perceptions of properties NPCs don't actually have. Intent (from Chapter 1), mass (from this chapter), consciousness, emotion, planning — all are inferred from patterns. The engineering produces the patterns at minimum cost. The patterns work because human perception is forgiving of close approximation.


This is also why simulated physics is overkill for NPC movement most of the time. Players are pattern-matching on visual evidence, not measuring physical accuracy. A steering model that produces correct-looking acceleration and clamps will feel as weighted as a fully-physical character to nearly all players. The remaining 5% who would notice — physics professors, hardcore simulation fans — are not the believability target's primary audience.


Steering's longevity is exactly this insight: producing the *perception* of physical movement at a tiny fraction of the cost of producing the actual physics. The lesson reaches far beyond steering and is one of the central design insights of practical game AI engineering.


## Chapter Summary


**Steering behaviors** — Craig Reynolds's 1987 framework — treat each movement behavior as a force vector; per tick, all active behaviors' forces are summed, clamped, and integrated into velocity and position. The result is continuous, weight-feeling motion at low computational cost. The framework has been the default for NPC movement for nearly 40 years and remains dominant in 2026.


The **six classical behaviors**: SEEK (force toward target), FLEE (force away from threat), ARRIVAL (SEEK with slow-down at destination), WANDER (random walk on a projected circle), PURSUE (SEEK with prediction), EVADE (FLEE with prediction). Each is small and composable; together they cover most of the movement vocabulary shipped NPCs need.


**Weighted blending** sums multiple behaviors' forces with designer-tuned weights. The **oscillation problem** appears when conflicting behaviors with similar weights produce per-tick jitter. Three mitigations: **priority arbitration** (high-stakes behaviors override others), **exclusive locks** (brief steering monopoly for atomic motions), and **blend dampening** (low-pass filter, smoothing factor 0.6-0.8 typical). The Captain uses dampening as default plus priority arbitration for OBSTACLE_AVOIDANCE.


**Obstacle avoidance** is the most-used steering behavior beyond Reynolds's classical six. Implementation: project the NPC's path forward (raycast or feelers), generate a perpendicular avoidance force when collision is predicted. Handles the dynamic obstacles that the pathfinder didn't know about (Chapter 15's off-path emergency steering).


The Captain's **steering stack** during patrol: ARRIVAL at next path waypoint (weight 1.0), WANDER (weight 0.3, PATROL/SUSPICIOUS only), SEPARATION from nearby guards (weight 0.5), OBSTACLE_AVOIDANCE (priority), FLEE during retreat (weight 0.8, overrides others). The combination produces believable patrol with natural drift, smooth waypoint arrivals, and clean obstacle handling.


Shipped examples: every modern game engine's NPC movement is steering-based, sometimes named (Unity's NavMeshAgent, Unreal's CharacterMovementComponent), sometimes implicit. Reynolds's 1987 paper has shaped 40 years of shipped game AI through the §16.5 mechanism: small composable forces hit the believability target at low cost.


The deeper lesson connects to Chapter 3's believability target: steering produces the *perception* of physical weighted motion at a fraction of the cost of actual physics. Players pattern-match on visual evidence; steering produces the evidence. Most of game AI engineering is in this business: producing perceptions through pattern, not properties through simulation. Steering is one of the cleanest examples.


Chapter 17 takes the next step: **flocking and group behavior**. Reynolds's boids (separation, alignment, cohesion) extend the steering framework to multi-agent emergent motion. The three-guard squad converging on the Captain's reported intruder will avoid the "comedy clump" via boid rules. Chapters 18 (formations) and 19 (tactical positioning) close out the Spatial AI layer; Chapter 20 begins the modern layers (PCG, AI Director, ML survey).


## Further reading


- Craig Reynolds, "Flocks, Herds, and Schools: A Distributed Behavioral Model," *Computer Graphics* / SIGGRAPH 1987 — the foundational paper; reynolds.com hosts an archive of related work.
- Unity NavMeshAgent documentation and Unreal CharacterMovementComponent documentation — the productionized steering implementations most engineers actually use.
- Steve Rabin (ed.), *Game AI Pro* — multiple chapters on steering composition, blend dampening, and obstacle avoidance for shipped games.
- Ian Millington, *AI for Games* (3rd ed., CRC Press 2019) — book-length treatment of steering, pathfinding, and movement systems for game programmers.


---

© Socratopia — socratopia.app← PreviousPathfinding from the AI's SideNext →Flocking and Group Behavior•*The Captain's final recipe — ARRIVAL 1.0, WANDER 0.3, SEPARATION 0.5 — produces believable patrol; next chapter, three guards converge without piling into the comedy clump.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 17: Flocking and Group Behavior


Three guards converge on the Guard Captain's reported intruder. They run from three sides of the corridor, paths computed independently, steering tuned identically. They arrive at the same point at the same time. They stop in a tight 1-meter cluster, knocking against each other, animation glitching as their collision capsules overlap. The player sees three guards turn into one wobbling mass: the **comedy clump**.


This is the squad-coordination problem that pathfinding and individual steering don't solve. Each guard's path is correct; each guard's steering is correct; the *interaction* among them is wrong. Solving it requires a different layer of behavior: rules that govern how nearby agents move *relative to each other*.


Reynolds wrote the canonical paper on this in 1987, the same paper that introduced steering. The framework is called **boids** (a contraction of "bird-oids"), and it consists of three simple rules that, applied independently by each agent, produce globally-coordinated motion that looks remarkably like real flocks of birds, schools of fish, or herds of mammals. The rules also apply, with weight tuning, to squads of guards converging on an intruder.


By the end of this chapter you will know Reynolds's three boid rules (separation, alignment, cohesion), how to tune the weights for different group behaviors (flock, herd, crowd, squad), the **comedy clump** problem and its fix, and how the Captain's three-guard squad uses boid rules plus formation constraints (Chapter 18) to converge believably rather than clumsily.


## 17.1 Reynolds's three rules


### Definition: Boid


A **boid** ("bird-oid") is an agent in Reynolds's flocking model that follows three local rules based on the positions and velocities of nearby boids:


1. **Separation**: steer to avoid crowding nearby boids.
2. **Alignment**: steer toward the average heading of nearby boids.
3. **Cohesion**: steer toward the average position of nearby boids.


In plain language, this means: each boid tries to (1) not bump into neighbors, (2) move in roughly the same direction as neighbors, and (3) stay close to the group. Three rules, applied independently, produce emergent global flock motion.


The remarkable feature: each boid only looks at *nearby* boids (within a perception radius). There's no global coordinator, no leader, no central plan. The flock behavior emerges from local interactions. This is one of the cleanest examples of emergent behavior in game AI.


### The three rules in code


```
def separation(npc, neighbors, separation_radius=2.0):
    """Steer away from neighbors that are too close."""
    force = Vec3(0, 0, 0)
    count = 0
    for n in neighbors:
        if n is npc: continue
        diff = npc.position - n.position
        d = magnitude(diff)
        if d &#x3C; separation_radius and d > 0:
            # Stronger force for closer neighbors.
            force += normalize(diff) * (separation_radius - d) / separation_radius
            count += 1
    return force / count if count > 0 else Vec3(0, 0, 0)


def alignment(npc, neighbors, alignment_radius=5.0):
    """Steer toward the average heading of nearby boids."""
    avg_velocity = Vec3(0, 0, 0)
    count = 0
    for n in neighbors:
        if n is npc: continue
        if magnitude(npc.position - n.position) &#x3C; alignment_radius:
            avg_velocity += n.velocity
            count += 1
    if count == 0:
        return Vec3(0, 0, 0)
    avg_velocity = avg_velocity / count
    # Zero-guard: if all neighbors are stationary, alignment has no preferred direction;
    # return zero force rather than dividing by zero in normalize().
    if magnitude(avg_velocity) &#x3C; 1e-6:
        return Vec3(0, 0, 0)
    return normalize(avg_velocity) * npc.max_speed - npc.velocity


def cohesion(npc, neighbors, cohesion_radius=8.0):
    """Steer toward the average position of nearby boids."""
    avg_position = Vec3(0, 0, 0)
    count = 0
    for n in neighbors:
        if n is npc: continue
        if magnitude(npc.position - n.position) &#x3C; cohesion_radius:
            avg_position += n.position
            count += 1
    if count == 0:
        return Vec3(0, 0, 0)
    avg_position = avg_position / count
    return seek(npc, avg_position)
```


Three small functions. Each runs independently for each agent each tick. The composition (weighted sum) produces the emergent behavior.


The standard composition:


```
def boid_steering(npc, neighbors):
    return (
        separation(npc, neighbors) * 1.5 +
        alignment(npc, neighbors) * 1.0 +
        cohesion(npc, neighbors) * 0.7
    )
```


The weights (1.5 / 1.0 / 0.7) are the design knobs. Different combinations produce different group behaviors.


> ### Pattern vs Problem
>
>
> **The pattern**: "three local rules produce global motion."


> **The problem**: the squad should move like soldiers, not like a school of fish. Without group-behavior rules, three guards converging on a point produce the comedy clump. With boid rules and tuned weights, three guards converge while maintaining spacing and shared heading, producing the squad-feeling movement. The pattern's elegance is its locality: no global coordinator is needed; the squad behavior emerges from local interactions.


## 17.2 Tuning the three weights


The boid behavior shape depends entirely on the weights. Different weight combinations produce different group archetypes.


### Flock (high cohesion, moderate alignment, low separation)


Weights: separation 0.5, alignment 1.0, cohesion 1.5.


Result: tight group, all moving together, only loose spacing. Looks like a flock of birds or a school of fish, the group acts as a unit.


Use case: NPC wildlife, birds, schools, herds of fleeing creatures.


### Crowd (high separation, low alignment, very low cohesion)


Weights: separation 1.5, alignment 0.3, cohesion 0.2.


Result: agents stay loosely near each other but don't synchronize. People moving through a marketplace: spacing is maintained, but everyone has their own destination. Separation is high (1.5) but distinctly below the squad value (2.0 — the next subsection); the contrast is what makes squad-like motion read as more disciplined than crowd-like motion.


Use case: civilian crowds, city scenes, market environments.


### Squad (high separation, moderate alignment, moderate cohesion)


Weights: separation 2.0, alignment 0.8, cohesion 0.5.


Result: agents maintain definite spacing (no clumping), share general direction (working as a unit), but don't huddle together. Looks like soldiers moving in formation.


Use case: the Guard Captain's three-guard squad converging on the intruder. The high separation weight specifically prevents the comedy clump.


### Wandering pack (high separation, low alignment, low cohesion)


Weights: separation 1.5, alignment 0.5, cohesion 0.3.


Result: agents stay loosely near each other but move with substantial individual variation. Looks like a pack of dogs or scattering animals.


Use case: wandering wildlife, exploring groups.


These four are starting points; production teams tune within and across them per NPC type. The key insight: **the three rules are universal; the weights encode the group's character**.


## 17.3 The comedy clump and its fix


The comedy clump is the specific failure mode that motivated this chapter. Three guards path-find independently to the same point, follow their individual steering, and arrive simultaneously. Without separation, they overlap; without cohesion to push back, they stay overlapped.


The fix is **separation with adequate weight and adequate radius**. The default boid weights (separation 1.5) handle modest crowding; for squads, raise to 2.0+. The default radius (2 m) is fine for civilians; for soldiers in tactical formation, 2.5-3 m maintains believable spacing.


Beyond weights and radius, two additional engineering touches help:


**Minimum spacing constraint**: a hard rule that NPCs don't approach within a minimum distance (say, 1.0 m) of each other regardless of steering. Implemented as a final-step position adjustment: after the steering layer produces a tentative new position, check it against other NPCs' positions; if too close, push back along the inter-NPC axis to maintain minimum spacing. This is a "safety net" beyond the steering's soft force.


**Arrival staggering**: when multiple NPCs are converging on the same goal, randomize their effective arrival positions slightly. Instead of all three guards trying to stand on exactly the same point, each gets a position within a small radius of the goal (1.5 m, say). The three guards arrive at three slightly-different positions, naturally creating spacing.


Together, boid rules with squad weights, minimum spacing constraint, and arrival staggering, the comedy clump becomes a converging-with-spacing motion that reads as competent squad action.


## 17.4 The Guard Captain's three-guard squad


The Captain commands a squad of three. When the alarm raises and the squad converges on a target, here's what happens.


Each guard has the same BT and steering stack. Each runs the boid behaviors with squad weights (separation 2.0, alignment 0.8, cohesion 0.5). Each is also pursuing the target via the pathfinder (which returns an individual path) and using ARRIVAL near the target.


Per-tick composition for each guard:


```
def squad_member_steering(guard, neighbors):
    target_forces = arrival(guard, guard.target_position) * 1.0
    boid_forces = boid_steering(guard, neighbors)
    return target_forces + boid_forces
```


The target forces drive the convergence on the goal; the boid forces prevent clumping and produce squad-feeling movement.


Three guards converging on the intruder:


- Their paths from different starting positions are individually correct.
- As they approach the target, separation kicks in: each guard veers slightly to avoid overlapping neighbors.
- Alignment makes them share heading (all moving roughly toward the target).
- Cohesion prevents them from fragmenting (stragglers catch up).
- Arrival slows them at the goal position.
- Minimum spacing ensures they end up in distinct positions around the target, not on top of each other.


The visible result: three guards rush in from three directions, converge on the target while maintaining spacing, arrive in a tactical triangle. The comedy clump is gone; the squad reads as competent.


### Common Misconception


A common misconception is that boid rules are useful only for "animals", flocks, schools, herds. The chapter shows they're equally useful for any group of agents that need to share space and direction: soldiers, civilians in a marketplace, cars in traffic. The rules are universal; the *weights* encode the group's character. Engineers who limit boid rules to wildlife AI miss applying them to squads, crowds, and traffic, all of which benefit. The boid framework is a general group-behavior tool, not an animal-specific one.


## 17.5 Beyond boids: leader-follower, herd-of-different-species


Reynolds's three rules are the core. Several extensions are common in shipped games.


### Leader-follower


One agent is the leader (often a designer-designated NPC or the squad captain). Other agents are followers; their boid behaviors are biased toward the leader's position and velocity. Cohesion becomes "stay near the leader"; alignment becomes "match the leader's heading."


Used for: squads with a clear hierarchy, hero-and-companions setups, named-NPC-with-followers groups. The Ghost Recon and Rainbow Six series have shipped variants of this for the player's NPC teammates; the player is the implicit leader and teammates' boid weights are biased toward the player's facing and pace.


### Herd-of-different-species


In games with multiple NPC types (sheep + dogs, civilians + soldiers), boid rules are species-aware: separation applies more strongly to other species; alignment and cohesion mostly within species.


Used for: ecology simulations, mixed-NPC crowds, predator-prey scenarios. *Far Cry* and *Red Dead Redemption*-style open worlds with mixed wildlife and human NPCs use species-aware boid rules to keep cougars and deer from clumping together absurdly.


### Perception-radius variation


Different agents have different perception radii, a leader sees further; followers see less. Production teams use this to create implicit hierarchy without explicit leader designation. The trick scales gracefully: with N agents and varied radii, no single agent dominates, but the agents with larger radii naturally become local "decision anchors" that others align toward. *Spore*'s creature-flocking demonstrated this; many fish-school renderings in film (where Reynolds's framework originated) also use it.


### Predator influence


Boids respond to predators (or threats) with a separate steering term: panic-flee force activated when a predator is within range. The boid rules continue to apply for in-group behavior, but predator influence dominates the resulting motion.


Used for: prey reactions in ecology simulations, civilian panic behavior in stealth/horror games. *Hitman*'s civilian crowds use boid-with-predator-influence when the player produces a public threat (firing a weapon, exposing a corpse): the crowd's normal milling-about boid rules give way to flee-from-threat with much higher separation weight, producing the classic "the crowd scatters away from the gunfire" effect.


## 17.6 What Shipped Games Actually Do


Boid-based behaviors ship in many games. A few citations.


**Reynolds's 1987 paper** ("Flocks, Herds, and Schools: A Distributed Behavioral Model," *Computer Graphics* SIGGRAPH 1987). The canonical citation. Reynolds's framework was originally for film animation (most famously the bat flocks in *Batman Returns*, 1992) and migrated into games soon after.


**Disney's *The Lion King* film (1994)** used Reynolds-style boid flocking for the wildebeest stampede; Reynolds himself contributed to that shot. That sequence is film, not game — but it was the moment the boid framework entered wider game-industry awareness, and game developers (including Reynolds in his subsequent 1999 GDC talk) regularly cite it as the proof point that local-rule flocking could produce shippable visual quality. The earliest substantive *game* uses came later, in the late-90s shooter and RTS waves.


**Half-Life series (Valve, 1998 onward)** uses boid-style rules for some NPC group behaviors, especially the headcrab swarms and tightly-grouped enemy encounters. Various Valve dev talks discuss the patterns.


**Modern crowd-simulation games** (Hitman, Assassin's Creed, *Dishonored*, *Watch_Dogs*). Civilian crowds in these games use boid-derived rules combined with high-level objective scoring (Chapter 12's utility AI) and pathfinding (Chapter 15). The civilians appear to mill about purposefully because the boid rules produce believable group motion while individual utility AI drives specific destinations.


**Crowd simulation papers** (van den Berg, Geraerts, others, academic work on ORCA and reciprocal velocity obstacles). For very dense crowds, ORCA produces collision-free motion more reliably than basic boid separation. Production crowd simulators in *Hitman* and similar games often layer ORCA on top of boid rules for the dense cases.


**Squad-AI in tactical shooters**. Many shipped squad-AI systems use boid rules with squad weights to maintain spacing and shared heading during movement. The specifics differ by studio; the pattern is consistent.


The broad observation: boid rules are everywhere in shipped game AI, often hidden inside larger systems. The same Reynolds 1987 paper gave us both boids and steering (Chapter 16), and both have lasted 40 years for the same structural reason — right level of abstraction, right computational cost.


## 17.7 Exercises


### Concept Check


**Q1.** Name Reynolds's three boid rules and state, in one sentence each, what they accomplish.


Hint
See §17.1.


**Answer:** (1) **Separation**, steer to avoid crowding nearby boids; this prevents agents from clumping together or overlapping. (2) **Alignment**, steer toward the average heading of nearby boids; this makes the group move in roughly the same direction as a unit. (3) **Cohesion**, steer toward the average position of nearby boids; this keeps the group from fragmenting, pulling stragglers back. Each boid applies all three rules locally, looking only at neighbors within a perception radius. There is no global coordinator; the flock behavior emerges from independent local interactions, which is the framework's signature property.


**Q2.** What is the **comedy clump** problem, and what two engineering touches (beyond boid weights) are commonly used to prevent it?


Hint
See §17.3.


**Answer:** The comedy clump is the failure mode where multiple NPCs path-finding to the same goal arrive simultaneously and stack on top of each other in a tight overlapping cluster, looking like one wobbling mass instead of a group of distinct agents. Two engineering touches beyond boid weights commonly prevent it:


(1) **Minimum spacing constraint**, a hard rule that NPCs cannot approach within a minimum distance (e.g., 1.0 m) of each other regardless of what steering wants. Implemented as a final-step position adjustment: after steering produces a tentative position, check against other NPCs and push back if too close. This is a safety net beyond steering's soft separation force.


(2) **Arrival staggering**, when multiple NPCs converge on the same goal, randomize their effective arrival positions slightly (each gets a target within a small radius of the goal). Three guards arriving at three slightly-different positions naturally create spacing.


Together with appropriate boid weights (separation 2.0, alignment 0.8, cohesion 0.5 for squad behavior), these touches turn the comedy clump into a tactical convergence with maintained spacing.


**Q3.** How do you tune the three boid weights to produce different group archetypes (flock, crowd, squad)?


Hint
See §17.2.


**Answer:** The three weights (separation, alignment, cohesion) encode the group's character:


- **Flock** (high cohesion, moderate alignment, low separation): weights ~0.5 / 1.0 / 1.5. Result: tight group acting as a unit. Use for birds, fish, herd animals.
- **Crowd** (high separation, low alignment, low cohesion): weights ~1.5 / 0.3 / 0.2. Result: agents stay near each other but don't synchronize. Use for civilians in a marketplace.
- **Squad** (high separation, moderate alignment, moderate cohesion): weights ~2.0 / 0.8 / 0.5. Result: definite spacing maintained, shared general direction. Use for soldiers in formation.
- **Wandering pack** (high separation, low alignment, low cohesion): weights ~1.5 / 0.5 / 0.3. Result: loose grouping with substantial individual variation. Use for pack animals.


The key insight: the same three rules produce wildly different group behaviors depending on the weight ratios. Designers don't write new behaviors for new group types; they tune the weights. This makes the framework dramatically more efficient than implementing each group archetype as a separate behavior.


### Application Problems


**Q1.** *Group behavior design.* Design boid weights for the following NPC group: a pack of wolves hunting a deer. The wolves should (a) stay coordinated as a pack while approaching, (b) spread out to encircle the prey when close, and (c) avoid running into each other. State the weights for separation, alignment, cohesion, plus any additional behaviors needed beyond boid rules.


Hint
The behavior is two-phase: approach (cohesive) then encircle (spread out). Consider how the weights might shift between phases.


**Answer:** This is a two-phase behavior; the boid weights shift between phases.


**Phase 1 (approach, before close enough to encircle)**: weights ~0.8 / 1.2 / 1.0 (separation / alignment / cohesion).


- Separation 0.8: enough to prevent overlap, not enough to spread out.
- Alignment 1.2: high — wolves coordinate heading, moving together as a pack.
- Cohesion 1.0: keeps the pack together; stragglers catch up.


Plus an additional behavior: **PURSUE toward the deer** with weight 1.5 (or appropriately high to dominate). The pack moves together toward the prey.


**Phase 2 (encircle, when within ~10 m of the deer)**: weights shift to ~2.5 / 0.5 / 0.3.


- Separation 2.5: high — wolves spread out around the deer rather than clustering on it.
- Alignment 0.5: low — wolves face the deer (different individual angles), not each other.
- Cohesion 0.3: low — the pack should fan out around the deer, not bunch up.


Plus additional behaviors: each wolf SEEKs toward a designated **encirclement slot** around the deer (computed by a simple radial-position algorithm or tactical-position query from Chapter 19). The slot positions ensure the pack surrounds the deer rather than approaching from one direction.


Phase-transition trigger: distance to deer crosses 10 m threshold. Implementation: a state in each wolf's FSM that drives which weights and which behavior set are active.


The two-phase design produces believable wolf-pack hunting: cohesive approach (the player sees the wolves running together as a pack), then spread-out encirclement (the wolves surround the deer, each from a different angle). Without the phase transition, either the wolves would arrive in a clump (no encirclement) or would never coordinate the approach (the deer hears them coming from one direction and just runs).


The deeper lesson: complex group behaviors often emerge from *phase transitions* in boid weights rather than from new rules. The wolf pack's hunting is two boid behaviors stitched together with a phase-transition trigger. The framework's compositional simplicity is exactly what makes this possible.


**Q2.** *Apply to the Guard Captain.* The three-guard squad converging on the intruder uses boid weights 2.0 / 0.8 / 0.5 (separation / alignment / cohesion). Playtest reveals that the squad arrives in a triangle around the intruder but the triangle is too wide — the guards stand 5 m apart, which reads as "they're not committed." The design wants tighter formation. Which weights would you adjust and how, and what would the visible result be?


Hint
The triangle is too wide; the guards are spaced too far apart at the goal. Which rule controls inter-agent spacing?


**Answer:** **Lower the separation weight from 2.0 to 1.2-1.5, and possibly lower the separation radius from 2.5 m to 1.5-1.8 m.**


Why these changes: separation directly controls how strongly each guard pushes away from neighbors. A high separation weight (2.0) plus a moderate radius (2.5 m) produces strong "stay away" forces that maintain 4-5 m spacing around the goal. Reducing the weight reduces the force strength; reducing the radius reduces the range over which the force applies. Both changes produce tighter inter-agent spacing.


Visible result with weights 1.5 / 0.8 / 0.5 and separation radius 1.5 m: the guards still maintain distinct positions (no comedy clump), but arrive in a tight 2-3 m triangle around the intruder. The formation reads as "they're closing on him decisively" rather than "they're standing back."


What *not* to adjust: don't raise cohesion to pull them together. Higher cohesion would make them clump on top of each other rather than form a triangle. The believability target wants spread-out triangle, just tighter than current; this is a separation-tuning problem, not a cohesion-tuning problem.


Additionally consider: the minimum spacing constraint from §17.3 should be lowered from 1.0 m to 0.8 m (or whatever value still prevents collision capsule overlap). The minimum spacing constraint was previously masking the separation tuning — even with lower separation, the constraint might enforce a wider triangle than designed. Lowering both in coordination is the cleanest fix.


A follow-up to consider: this kind of tuning is exactly what playtest-driven iteration looks like. The first cut had 2.0 / 0.8 / 0.5 weights as reasonable defaults; playtest revealed a specific complaint; the targeted adjustment (lower separation) fixes the complaint without affecting other behaviors. This is the local-intervention discipline from Chapter 12's exercises applied to boid weights. The trap to avoid is "lower everything by 50%" which would produce a comedy clump again; local intervention on the specific rule controlling the specific behavior is the discipline.


### Think Deeper


**Q1.** Boid rules produce emergent group motion from local rules with no central coordinator. This is structurally similar to Chapter 9's blackboard scopes — specifically, NPC-local-only state. Is the boid framework an example of "what NPCs can accomplish without shared state," and if so, what are the limits?


**Discussion:** Yes, the boid framework is an excellent example of emergence from local-only state. Each boid reads only the positions and velocities of nearby boids (perception, not shared state); each writes only its own velocity (local state, not shared). No global coordinator, no shared blackboard for the group state. The flock-feeling emerges from local interactions.


**The limits of local-only emergence:**


(1) **Behaviors that require explicit coordination (role assignment) don't work.** If the design requires "one guard takes the high ground, one guards the door, one approaches from behind," no amount of local boid rules will produce that. Role assignment is intrinsically a coordinator-level decision; emergent flocking can't generate it. The Guard Captain's squad coordinator (Chapter 11) does this role assignment using shared state; the boid rules handle the movement *within* assigned roles.


(2) **Behaviors that require global knowledge.** "Always have a guard within line-of-sight of the alarm" requires knowing where all guards are and where the alarm is — global information. Local boid rules can produce approximate behaviors that look like this in some cases but can't reliably achieve global constraints.


(3) **Behaviors that require precise positioning.** Boid rules produce approximate group behaviors; they don't produce precise formations. Chapter 18's formation movement uses explicit slot assignments (which require coordination) to achieve precise positions. Boid rules handle approximate convergence; formations handle precise positions.


(4) **Scale limits**: for very large groups (hundreds of agents), pure boid rules become expensive (each agent checks all neighbors, an O(N²) cost). Production large-crowd simulators use spatial-acceleration structures and aggregate behaviors to handle scale.


**The pattern across these limits**: emergence from local rules works for *approximate group character* (flock-ness, squad-ness, crowd-ness), not for *precise coordinated outcomes* (specific roles, exact positions, global constraints). Where the design intent is "feels like a flock," boids ship. Where the intent is "achieves a specific coordinated outcome," coordination (Chapter 11) and formations (Chapter 18) are required.


The deeper insight: the choice between emergence and coordination is a *design intent* question, not an engineering question. The believability target determines which is right. Boid rules are wonderful when the target is character; explicit coordination is required when the target is outcome.


**Q2.** Boid rules are 40 years old — Craig Reynolds first published them in 1987. The pattern is so durable in shipped games that it suggests something fundamental about group movement. What's fundamental about it, and what would have to change about game design before boids became obsolete?


**Discussion:** The fundamental insight in boid rules is the *separation of concerns* between agent-level decisions and group-level outcomes. Each agent makes local decisions based on what's nearby; the group-level outcome emerges. This separation is profound because it scales: 3 boids work; 30 boids work; 300 boids work. The agent-level code doesn't change with group size; the emergent behavior does.


The framework also matches how humans actually move in groups. We don't compute a global plan and then execute our slot in it. We watch our neighbors, maintain comfortable spacing, drift toward where the group is going. The boid rules approximate this. The pattern works in games because it works in life; players recognize the resulting motion as natural because their experience of human and animal groups matches the same general shape.


**What would have to change for boids to become obsolete:**


(1) **A unified motion-prediction model that handles both individual and group dynamics together.** Some recent research in motion planning produces individual trajectories that are jointly optimized for group-level outcomes — predicting the whole group's motion at once rather than emerging from local rules. If these techniques become fast enough for runtime use, they could produce smoother, more globally-coordinated group motion than boids. But they would still need to be cheap enough for hundreds of agents and tunable enough for designers; the current research doesn't ship at AAA scale yet.


(2) **A world where group behaviors are fully scripted rather than emergent.** If every NPC's motion is hand-authored (motion capture, scripted scenes), boids are unnecessary. This is the direction *cinematic* games go for set-piece moments. But fully scripted worlds don't scale to systemic gameplay; for any game where NPCs interact unpredictably, emergent group motion is needed.


(3) **A change in player expectations.** If players come to expect *non-natural* group motion (e.g., crystalline lattices of NPCs in a fantasy game), boids' biological feel becomes a liability. Some game designs already use non-boid motion deliberately for stylization. As more games experiment with stylized motion, the boid default may shift to "boid by default, stylized when intended."


(4) **A shift to ML-based motion controllers** at the group level. If learned models can produce group motion that's both natural and computationally cheap, they may displace boids in the same way they're displacing per-agent steering for specific characters. The training cost is the barrier; the runtime cost may eventually be competitive.


**The honest prediction**: boids will persist as a default for the foreseeable future. Specialized cases (cinematic set-pieces, crowd simulation, learned motion for hero characters) will use other techniques. The framework's combination of cheap, tunable, designer-friendly, and biologically-faithful is hard to beat at the cost it provides. Like steering, it's a 40-year-old idea that's likely to be 60-year-old in 2047 — still shipping, still dominant for the same reasons.


## Chapter Summary


**Boids**, introduced by Craig Reynolds in 1987, are agents in a flocking model that follow three local rules based on nearby boids' positions and velocities: **separation** (avoid crowding), **alignment** (match average heading), **cohesion** (steer toward average position). Each rule is computed locally; the global flock behavior emerges from independent local interactions. There is no central coordinator.


The **three weights** encode the group's character. Different combinations produce flocks (high cohesion), crowds (high separation), squads (high separation + moderate alignment), wandering packs, and many other archetypes. The same three rules produce wildly different visible behaviors via weight tuning.


The **comedy clump** is the failure mode where multiple NPCs converging on a goal stack on top of each other. The fix combines boid separation with adequate weight, **minimum spacing constraint** (hard collision avoidance beyond steering's soft forces), and **arrival staggering** (randomized arrival positions around the goal). Together these turn the clump into a tactical convergence with maintained spacing.


The Guard Captain's **three-guard squad** converges on the intruder using boid weights tuned for squad behavior (separation 2.0, alignment 0.8, cohesion 0.5) combined with per-guard pathfinding and target-arrival forces. The result reads as a competent squad: cohesive approach, spread-out arrival, distinct positions around the target.


**Boid extensions** include leader-follower (one designated leader influences others), herd-of-different-species (species-aware separation), perception-radius variation (different agents see different ranges), and predator influence (panic-flee added to boid rules). Production stacks layer these extensions for specific NPC types.


Shipped examples span 40 years: Reynolds's original (1987) for film; *The Lion King* (1994) for the wildebeest stampede; *Half-Life* series for swarm behaviors; modern crowd-simulation games (*Hitman*, *Assassin's Creed*, *Dishonored*, *Watch_Dogs*) for civilian crowds combined with utility AI and pathfinding; many tactical shooters' squad-AI systems.


The framework's longevity reflects something fundamental about how groups move: agent-level local decisions producing group-level emergent outcomes. The boid rules are an approximation of how humans and animals actually move in groups, which is why the resulting motion looks natural to players. Like steering, boids are unlikely to be displaced from the default-NPC-movement role anytime soon.


Stop and notice what we did not need: a global coordinator, a shared blackboard for the squad's collective movement, or any direct communication between guards. Three rules per guard, evaluated against nearby neighbors only, produced what the player will read as "they're closing on me as a unit." That gap — between trivial agent-level mechanics and rich-feeling group behavior — is one of the most reliably surprising effects in shipped game AI. The next chapter will give it up: formations sacrifice the elegance of pure local rules to get precise positioning, because some design intents (a disciplined V-shape behind the leader) cannot be reached emergently. The Guard Captain's two-guard sweep with a third on overwatch in Chapter 18 is the trade made explicit; Chapter 19 then closes the spatial AI cluster with tactical-position queries.


## Further reading


- Craig Reynolds, "Flocks, Herds, and Schools: A Distributed Behavioral Model," SIGGRAPH 1987 — same paper as Ch 16; the boid rules are introduced here.
- Craig Reynolds, "Steering Behaviors For Autonomous Characters," Game Developers Conference 1999 — Reynolds's extension of the 1987 framework with leader-following, path-following, and group behaviors; bridges boids into the steering vocabulary games actually use.
- Jur van den Berg, Ming Lin, Dinesh Manocha, "Reciprocal Velocity Obstacles for Real-Time Multi-Agent Navigation" (ICRA 2008) — the academic foundation for ORCA, mentioned at the end of §17.6.
- IO Interactive Hitman crowd-simulation talks (multiple GDC and post-mortems) — civilian crowds with boid-style rules + objective-driven utility AI.


---

© Socratopia — socratopia.app← PreviousSteering BehaviorsNext →Formation Movement and Squad Coordination•*No global coordinator, no shared blackboard, just three local rules — and players read "they're closing as a unit"; next chapter formations trade that elegance for precise positioning.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: Formation Movement and Squad Coordination


The three-guard squad from Chapter 17 converges on the intruder with boid rules and arrives in a tactical triangle. The believability target is met for the *converging* part. But suppose the design adds a new requirement: when the Guard Captain leads a two-guard sweep through the east wing, the two flankers should walk a precise V-formation behind him, with a third guard holding overwatch at a tactically meaningful position.


Boid rules can't produce precise V-formation. Their emergent group motion has the right *character* (squad-like, no clumping) but doesn't achieve the right *outcome* (specific positions in formation). For precise positioning, we need explicit slot assignments: "guard #2 stands 3 m behind the captain on the left; guard #3 stands 3 m behind the captain on the right; guard #4 takes overwatch at the cover position."


This chapter is **formation movement**. By the end you will know how formations are computed (slot positions in formation-local space, transformed to world space each tick by the formation anchor), the four standard formation shapes (line, wedge, column, scatter), the obstacle-collision problem (slot positions may be unreachable due to geometry), and three responses (skip slot, find substitute, break formation). The Guard Captain's sweep formation will combine wedge-style slot assignments with a third guard on overwatch, foreshadowing Chapter 19's tactical position queries.


## 18.1 What a formation is


### Definition: Formation


A **formation** in game AI is a set of relative positions (slots) defined in a coordinate frame attached to a formation anchor (typically a leader NPC). Each squad member is assigned to a slot; the slot's world-space position is computed each tick by transforming the slot's local coordinates by the anchor's current position and heading. Members move toward their assigned slots using normal steering (Chapter 16) plus boid rules (Chapter 17), with the slot as their target.


In plain language, this means: a formation is "stand here relative to the leader." Each guard has a slot (e.g., "3 m behind leader, 1.5 m to the right"). As the leader moves, the slot moves; each guard steers toward their current slot position. The formation maintains shape as the leader moves.


The crucial insight: **formations are not a separate steering system**. They reuse pathfinding, steering, and boid rules. What's new is the *target* for each NPC, the slot position rather than a path-found destination. The slot is recomputed each tick from the anchor's pose.


### Slot positions in formation-local space


A V-formation might define slots as:


```
WEDGE_FORMATION = [
    Vec3(0, 0, 0),       # leader (no offset)
    Vec3(-2, 0, -3),     # left wing, 2 m left, 3 m back
    Vec3(2, 0, -3),      # right wing, 2 m right, 3 m back
    Vec3(0, 0, -5),      # rear, 5 m back
]
```


Each slot is a local-frame position (x, y, z) relative to the formation anchor. The first slot is the anchor itself (leader at origin); subsequent slots are offsets.


To compute the world-space target for slot i:


```
def slot_world_position(anchor, slot_local):
    """Transform slot's local position to world by the anchor's pose."""
    forward = anchor.facing  # unit vector
    right = perpendicular(forward)
    world_pos = (anchor.position
                 + forward * slot_local.z   # z is forward in formation-local
                 + right * slot_local.x)    # x is right
    return world_pos
```


Each tick, each squad member computes their slot's world position and steers toward it using ARRIVAL. As the leader moves, the slot moves with them; the formation maintains shape.


## 18.2 The four standard formation shapes


### Line


Slots arranged side-by-side perpendicular to the formation's forward direction.


```
LINE_FORMATION = [Vec3(x, 0, 0) for x in [-3, 0, 3]]  # three abreast
```


Used for: defensive lines, parade formations, squads advancing across an open area.


### Wedge (V-shape)


Leader at the point; flankers behind on the left and right.


```
WEDGE_FORMATION = [Vec3(0, 0, 0), Vec3(-2, 0, -3), Vec3(2, 0, -3)]
```


Used for: small tactical units, scouts, the Guard Captain's sweep formation.


### Column


Members in single file behind the leader.


```
COLUMN_FORMATION = [Vec3(0, 0, -i*2) for i in range(4)]  # four in column
```


Used for: moving through narrow corridors, stealth approaches, long-distance travel.


### Scatter


Members spread out around the leader at irregular positions.


```
SCATTER_FORMATION = [Vec3(rand(-5,5), 0, rand(-5,5)) for _ in range(N)]
```


Used for: civilian crowds following a leader figure, loose military formations crossing dangerous open ground.


These four cover most shipped game uses. Custom formations are possible by defining new slot arrangements; they all use the same machinery.


> ### Pattern vs Problem
>
>
> **The pattern**: "compute slots in formation-local space; transform to world per tick."


> **The problem**: the squad should feel disciplined, not robotic. Boid rules produce loose grouping; formations produce precise positioning. The combination, formations for shape, boid rules for inter-slot smoothing, produces disciplined movement that maintains shape but doesn't read as mechanical. The local-frame computation makes the formation move with the leader without per-tick reassignment.


## 18.3 The obstacle-collision problem


A wedge formation through an open courtyard works perfectly. The same wedge through a doorway 2 m wide doesn't: the left and right wing slots are outside the navmesh of the doorway. The formation breaks down.


Three standard responses:


### Response A: Skip slot


The unreachable slot is temporarily abandoned. The agent assigned to that slot drops out of formation for the duration of the obstacle, returns when the slot is reachable again.


```
def assign_slot(member, slot_pos, world):
    if world.is_reachable(member.position, slot_pos):
        member.target = slot_pos
    else:
        # Slot unreachable; member follows the leader directly.
        member.target = leader.position - leader.facing * 2  # behind leader
```


The visible behavior: the formation passes through the doorway with the wing members tucking in behind, then re-spreads on the other side. The formation is briefly broken but the overall shape persists.


### Response B: Find substitute


The member finds a nearby reachable position that approximates the slot. The substitute is computed by sampling positions near the original slot and picking the closest reachable one.


```
def find_substitute(member, slot_pos, world, search_radius=2.0):
    candidates = sample_positions_near(slot_pos, search_radius)
    reachable = [p for p in candidates if world.is_reachable(member.position, p)]
    if not reachable:
        return None
    return min(reachable, key=lambda p: distance(p, slot_pos))
```


The substitute keeps the member roughly in formation even when the exact slot is blocked. The visible behavior: members shift slightly to fit around obstacles.


### Response C: Break formation


When obstacles make the formation untenable, the formation explicitly breaks: members go to a "follow leader" or "individual pathing" mode until the formation can re-form.


```
def break_formation_check(squad):
    blocked_count = sum(1 for m in squad if m.target is None)
    if blocked_count > len(squad) / 2:
        squad.formation_active = False
        squad.broadcast("formation_broken")
```


The squad's BT, on receiving "formation_broken," switches to individual movement until the leader signals "reform" (typically after passing through the obstacle).


In production, the response is usually a **combination**: try substitute first (Response B); if no substitute available, skip slot (Response A); if too many slots can't be filled, break formation (Response C). The combination handles narrow doorways (substitutes), single-tile obstacles (skip), and severe terrain (break) appropriately.


### Formations and ORCA: who does what


For dense crowds (Chapter 17 §17.6 mentioned ORCA — Reciprocal Velocity Obstacles), the question "do I need formations, ORCA, or both?" comes up enough to address directly.


ORCA is collision-avoidance machinery: each agent computes a velocity that won't collide with neighbors over a short look-ahead window. Formations are positioning machinery: each agent has a slot to occupy. The two solve different problems and combine naturally:


- For squads of 3-12 NPCs moving in a designed shape (V, line, column): **formations primary, boid SEPARATION for fine spacing**. ORCA is overkill at this scale.
- For dense crowds of 50+ NPCs that have approximate cohesion but no specific shape (a marketplace, a parade): **ORCA primary** (or boid rules with high SEPARATION), no formation.
- For a squad of 3 NPCs moving *through* a dense crowd (the Captain's sweep formation cutting through civilians on its way to an objective): **formations for the squad members, ORCA between squad and crowd**. The two systems coexist; each squad member has a formation slot as its target, and ORCA handles the collision-avoidance against non-formation NPCs in its path. This is the cleanest layering.


In production, the formation system writes the *target* velocity (toward the slot); ORCA modifies that target velocity to avoid imminent collisions; steering integrates the result. The formation stays the design knob; ORCA stays a safety net.


## 18.4 The Guard Captain's sweep formation


The Captain's sweep through the east wing uses a three-position formation: Captain at the point, Guard B 2 m left and 3 m behind, Guard C 2 m right and 3 m behind. A fourth guard, Guard D, holds overwatch at a tactical position (computed via Chapter 19's query system) some distance away.


```
SWEEP_FORMATION = [
    Vec3(0, 0, 0),     # Captain (anchor)
    Vec3(-2, 0, -3),   # Guard B (left wing)
    Vec3(2, 0, -3),    # Guard C (right wing)
]
# Guard D is not in the formation; he's at an independent tactical position.
```


Each guard's BT has a "formation-following" subtree:


```
Sequence: "follow formation slot"
├── Condition: assigned to a formation slot
├── Action: compute slot world position from anchor
├── Action: check slot reachable
│   ├── If yes: target = slot position
│   └── If no: find substitute or fall back to leader-following
└── Action: move toward target (ARRIVAL + boid SEPARATION)
```


The BT integrates formation-following with the rest of the Captain's combat behavior. When the squad enters COMBAT mode, the formation BT subtree activates; when the squad disperses (e.g., taking cover after spotting the intruder), the formation breaks and individual combat behavior takes over.


Guard D's behavior is different: instead of slot-following, he runs a tactical-position-query each tick (Chapter 19) and moves to whichever overwatch position best covers the sweep formation's current path. He's not in formation; he's *outside* it, in a designer-meaningful spatial relationship.


This combination, formation for the close squad, tactical positioning for the overwatch, is exactly what shipped tactical-shooter NPC AI produces. Different members have different spatial roles, all coordinated to produce the squad-feeling movement the design wants.


### Common Misconception


It's tempting to assume formations are "rigid" and break the moment the world gets complex. With the substitute / skip / break combination from §18.3, formations are remarkably resilient: they handle doorways, single obstacles, and crowds of NPCs without explicit per-environment tuning. The "rigidity" complaint is usually about formations that *only* use Response A (skip slot); the combined approach handles most environments smoothly. Engineers who give up on formations after a frustrating doorway test should instead invest in the substitute-finding code; the result is formations that ship cleanly even in cluttered levels.


## 18.5 What Shipped Games Actually Do


Formation movement appears across many genres.


**RTS unit formations** (StarCraft II, Total War series, Company of Heroes, Age of Empires). RTS games are the most visible users of formations. Players select a group of units and order them to move in formation, line, column, wedge. The implementation is standard slot-based formation with substitute / skip handling for obstacles.


**Squad-AI in tactical shooters** (Ghost Recon series, Rainbow Six series, *XCOM*). Squad members move in formation behind the player or a leader NPC. The formations are smaller (3-5 members) and the shapes are simpler (wedge, line) but the machinery is the same. The Rainbow Six series in particular has discussed its formation system in various dev talks.


**Lord of the Rings franchise games** (especially the strategy games) use formations for orc swarms, cavalry charges, and infantry blocks. The shapes are designed for fantasy-aesthetic readability rather than military realism, but the technique is identical.


**Sports games' on-field formations** (FIFA, NBA 2K, Madden). Sports games use formations heavily: defensive formations, offensive formations, set-piece arrangements. Each formation is a slot pattern; players are assigned to slots; movement during play modifies the formation dynamically.


**Cinematic and march sequences in many games**. Boss-march scenes, parade scenes, escort missions all use formations for "the group moves together." The cinematic versions often hand-author the slots per scene; the gameplay versions use generic formation systems.


The broad observation: formations ship everywhere a designer wants precise multi-NPC spatial coordination. The machinery is simple (slot positions in local space; transform per tick); the design knob is the slot pattern. RTS games have used essentially the same machinery since the 1990s; small-squad games inherited it without naming the inheritance.


## 18.6 Exercises


### Concept Check


**Q1.** Define a **formation** as used in game AI, and identify how the slot positions move with the leader.


Hint
See §18.1.


**Answer:** A formation is a set of relative positions (slots) defined in a coordinate frame attached to a formation anchor (typically a leader NPC). Each squad member is assigned to a slot; the slot's world-space position is computed each tick by transforming the slot's local coordinates by the anchor's current position and heading. Members move toward their assigned slots using normal steering plus boid rules, with the slot as their target.


Slot positions move with the leader because they are defined in formation-local space, not world space. Each tick, the slot's world position is computed by transforming the local offset by the anchor's pose: `world_pos = anchor.position + anchor.forward * slot.z + anchor.right * slot.x`. As the anchor moves, the slot position moves with them; as the anchor turns, the formation rotates around them. The members continuously target these moving slot positions, producing the visible behavior of the formation tracking with the leader.


**Q2.** Name the four standard formation shapes and give one use case for each.


Hint
See §18.2.


**Answer:** (1) **Line**, members side-by-side perpendicular to forward direction. Used for defensive lines, parades, advancing across open ground. (2) **Wedge** — leader at the point, flankers behind on left and right. Used for small tactical units, scouts, the Guard Captain's sweep formation. (3) **Column** — members in single file behind the leader. Used for moving through narrow corridors, stealth approaches, long-distance travel. (4) **Scatter** — members spread out at irregular positions around the leader. Used for civilian crowds following a leader figure, loose military formations crossing dangerous ground. These four cover most shipped game uses; custom formations are possible via new slot arrangements and use the same machinery.


**Q3.** What is the **obstacle-collision problem** in formations, and name the three standard responses.


Hint
See §18.3.


**Answer:** The obstacle-collision problem occurs when a slot's world position is unreachable due to level geometry (e.g., the wing slot of a wedge formation falls outside a 2 m doorway). Three standard responses:


(1) **Skip slot** — the unreachable slot is temporarily abandoned; the assigned member follows the leader directly until the slot is reachable again. Result: the formation briefly tucks members in behind the leader through obstacles, re-spreads on the other side.


(2) **Find substitute** — sample positions near the original slot, pick the closest reachable position as a substitute target. Result: members shift slightly to fit around obstacles while staying roughly in formation.


(3) **Break formation** — when too many slots are unreachable, the formation explicitly disbands; members switch to individual movement until the leader signals reform. Result: the squad temporarily moves as individuals through severe terrain, reforms when terrain allows.


In production, the response is usually a combination: try substitute first (handles narrow doorways), then skip slot (handles single-tile obstacles), then break formation (handles severe terrain). The combination handles most environments without per-level tuning.


### Application Problems


**Q1.** *Formation design.* Design a formation for a four-NPC escort mission where the player is the leader and three guards must protect them. The design intent: one guard ahead (scouting), one guard on each side at the player's level, no guard behind (to keep the player's rear view clear). Write the formation slot positions and identify what happens when the player makes a 90-degree turn.


Hint
Define slots relative to the player. Then think about how those slots move when the player rotates.


**Answer:**


```
ESCORT_FORMATION = [
    Vec3(0, 0, 0),      # Player (anchor; not a guard slot)
    Vec3(0, 0, 4),      # Scout: 4 m ahead
    Vec3(-3, 0, 0),     # Left guard: 3 m left, at player's level
    Vec3(3, 0, 0),      # Right guard: 3 m right, at player's level
]
```


**What happens when the player makes a 90-degree turn:**


As the player rotates 90 degrees right, their forward and right vectors rotate too. The slot positions are computed each tick as `slot_world = player.position + player.forward * slot.z + player.right * slot.x`, so:


- The scout slot (4 m ahead) was originally to the north; after the turn it's to the east (the player's new forward). The scout, who was actually positioned to the north, must move ~5.6 m east to reach the new scout slot.
- The left guard slot (3 m left) was to the west; after the turn it's to the north (the player's new left). The left guard moves from west to north.
- The right guard slot (3 m right) similarly moves from east to south.


Each guard targets their new slot position; the formation rotates around the player. The visible result: as the player turns, the guards run to their new positions; over a few seconds the formation re-establishes itself in the new orientation.


**Edge cases worth considering:**


(1) **Rotation speed.** If the player turns very rapidly (e.g., pivots 180 degrees in 0.5 seconds), the guards can't reach their new slots quickly. The formation lags behind the player's turn. The fix is "low-pass filter on the formation's orientation" — the formation's effective orientation lerps toward the player's orientation over 1-2 seconds, so rapid player turns don't cause guards to flail. Many shipped games use this; it makes formation following feel less responsive but more believable.


(2) **Player turning into a wall.** If the player turns into geometry that makes the new slots unreachable, the substitute / skip / break responses from §18.3 fire. The formation handles the wall gracefully.


(3) **Player moving while turning.** If the player moves and turns simultaneously, the slot positions are both translating and rotating. The guards target the moving rotating slots; the formation slips behind the player slightly during sharp turns-while-moving, which reads naturally as "the guards are catching up."


The design considerations are interesting: the formation looks responsive when the player turns slowly (guards follow); awkward when the player turns rapidly (guards flail or formation lags). The low-pass-filter trick is one of the small details that makes escort missions ship cleanly.


**Q2.** *Apply to the Guard Captain.* The Captain's sweep formation has three guards (Captain, Guard B, Guard C) and Guard D on overwatch. Suppose the sweep encounters a Y-junction: the corridor splits into two paths. The Captain wants to send Guard B down one path and Guard C down the other, then regroup at the next intersection. How would you modify the formation system to support this split-and-rejoin behavior?


Hint
The standard formation has all members tracking slots relative to one anchor. Splitting means temporarily breaking the formation.


**Answer:** Three approaches, each with tradeoffs:


**Approach A: Explicit "branch" behavior, suspending the formation.**


When the Captain detects the Y-junction (designer-marked waypoint or runtime detection), he broadcasts a "split" command. The formation is suspended; Guards B and C are assigned to individual destinations (their respective paths' next waypoints). They run individual pathfinding and steering. At the rejoin point (another designer-marked waypoint or the convergence of the two paths), the Captain broadcasts "reform"; the formation reactivates with B and C re-assigned to their slots.


Pros: clean separation of concerns; the formation system handles the "in formation" cases; an explicit BT subtree handles the split. Cons: the split is binary (in or out of formation); the transitions are jarring if the player can see the moments of activation/deactivation.


**Approach B: Per-member assignments to sub-formations.**


The Captain has two sub-formations: "left branch" (Captain + Guard B) and "right branch" (only Guard C). Both anchored to the Captain's position but with different slot patterns. At the split, the Captain enters the "left branch" formation (so he and Guard B move down the left path together), and Guard C is independently assigned to the "right branch" formation (anchored to Guard C's own trajectory). At the rejoin, both branches merge into the original three-member sweep formation.


Pros: each branch is a real formation, so the within-branch behavior stays coordinated. Cons: the framework needs to handle "anchors that aren't always the Captain"; more complex than Approach A.


**Approach C: Hierarchical formations.**


The top-level "patrol unit" has a formation slot for the Captain (with Guard B in tow as a sub-formation) and a separate slot for Guard C as a solo member. The sub-formation handles the Captain+B pair; Guard C is in the main unit but treats Guard C as its own anchor for individual movement.


Pros: very general; handles arbitrary squad-hierarchy split-and-rejoin patterns. Cons: maximum complexity; only worth it for games with elaborate squad-tactic systems.


**Recommended approach for the Guard Captain**: Approach A (explicit branch with formation suspension). The game's design (a small squad with occasional branch maneuvers) doesn't justify B or C's complexity. The visible behavior is fine: at the Y-junction, the squad visibly splits (Guard B goes left with the Captain, Guard C peels off to the right); at the rejoin, the squad visibly reforms (Guard C catches up; the formation snaps back to the wedge). The brief "out of formation" moment reads as tactical decision rather than as a bug.


The deeper lesson: formations are not a single tool but a *system* that interacts with BT-level tactical decisions. Splits, rejoins, formation changes (wedge → column to enter a corridor) are BT-driven; the formation machinery handles the "in formation" math. The split between BT (tactical decisions) and formation system (spatial math) is the canonical engineering separation, and it's the reason both systems stay tractable.


### Think Deeper


**Q1.** Formations are precise (slot positions); boid rules are emergent (local interactions). They feel like opposite ends of a spectrum. How do they coexist in the Guard Captain's squad, and what does the coexistence tell us about engineering trade-offs?


**Discussion:** The coexistence is real and illuminating.


The Captain's squad uses **formations for shape** and **boid rules for smoothing**. Each guard's target each tick is their formation slot's world position (the precise outcome); their steering toward that target uses ARRIVAL plus boid SEPARATION (the local smoothing). Without formations, the squad would be approximate; without boid SEPARATION, two guards converging on adjacent slots through a narrow corridor would collide.


The combination produces motion that is both shape-precise (the formation looks right) and inter-agent-smooth (no collision, no clump). The boid rules don't replace the slot assignments; they handle the *fine-grained* spacing while the slot assignments handle the *coarse-grained* positioning.


This pattern — "explicit assignments for coarse outcomes, emergent rules for fine details" — appears throughout game engineering. Pathfinding gives explicit paths (coarse); steering smooths the movement (fine). Behavior trees give explicit priorities (coarse); blackboards smooth the data sharing (fine). FSMs give explicit states (coarse); hysteresis smooths the transitions (fine). At every layer, the pattern is "explicit for the high-level outcome, emergent or smoothed for the low-level details."


The engineering trade-off: explicit machinery is debuggable and controllable but expensive to author at scale; emergent machinery is cheap to ship but harder to reason about. Combining them gives you control where you need it and emergence where you don't.


A useful follow-up: when designing a new NPC AI subsystem, ask "what's the coarse outcome I want to control explicitly, and what details can I leave to emergence?" The split usually maps to "explicit for what designers tune; emergent for what just needs to look right." This split is the meta-principle behind most successful game-AI engineering.


**Q2.** Section 18.5 notes that formations are most visible in RTS games. But shipped formations exist in many genres at smaller scales (3-5 NPCs). Why don't formations show up more prominently in dev talks for shooter and stealth games, given they're shipped widely?


**Discussion:** The under-visibility is real and parallels Chapter 13's argument about decision tables.


**Cause 1: small-scale formations don't read as "formations" to players.** When a player sees three guards moving in a tight V, they read it as "a squad moving together," not "a formation." The formation machinery is invisible because it's subtle. RTS formations are visible because the player explicitly orders them and watches large groups respond; small-scale formations in shooters look like "the AI is good at spacing." The visibility difference makes formations less talked about in non-RTS contexts.


**Cause 2: small-scale formations are part of the squad-AI bundle.** Dev talks on squad AI tend to cover behavior trees, blackboards, GOAP, tactical positions — and formations are one piece of the bundle that gets mentioned in passing rather than featured. The formation system's contribution to "the squad looks coordinated" is real but not headline-worthy.


**Cause 3: formations look "old-fashioned" relative to BTs and ML.** A dev talk that says "we use behavior trees and machine learning for our squad AI" sounds modern; "we use formations" sounds like 1990s RTS. The truth (modern combat AI uses formations alongside BTs and sometimes ML) doesn't make a marketable talk.


**Cause 4: formations are simple enough not to be interesting.** "Compute slot positions in local space and transform per tick" doesn't make a 45-minute talk. The machinery is small; the talk has to focus on something else.


**Practical consequences:**


(1) Engineers building squad AI for shooter / stealth games often don't think of formations as a distinct subsystem; they re-implement formation-like behavior with ad hoc code, sometimes badly.


(2) The wisdom around obstacle-collision handling (substitute / skip / break) doesn't propagate cleanly; engineers re-derive it for each project.


(3) Formations get "discovered" repeatedly by teams who try ad hoc squad coordination, find it's brittle, look up RTS techniques, and recognize that formations were already the right tool.


**A useful follow-up**: when designing squad AI, audit which parts of the design require precise multi-NPC spatial coordination. For those parts, formations are likely the right tool, regardless of genre. The technique scales gracefully from 2 NPCs to 200; the obstacle-handling extensions handle most environments; the implementation is small. Engineers who shop without the formation tool in their kit accept more ad hoc squad-coordination code; engineers who know the technique reach for it appropriately. The pattern is shipped widely but under-talked; that's a teaching gap worth closing.


## Chapter Summary


A **formation** is a set of relative positions (slots) defined in a coordinate frame attached to a formation anchor (typically a leader NPC). Each member is assigned to a slot; the slot's world position is computed each tick by transforming the local offset by the anchor's pose. Members steer toward their slot using ARRIVAL plus boid SEPARATION. The formation maintains shape as the anchor moves.


The **four standard formation shapes** are **line**, **wedge**, **column**, and **scatter**. Each fits a different design intent: line for defensive ranks, wedge for tactical units, column for narrow corridors, scatter for loose groups. Custom formations are possible via new slot patterns; all use the same machinery.


The **obstacle-collision problem** appears when slot positions become unreachable due to geometry. Three standard responses: **skip slot** (member follows leader directly until slot is reachable), **find substitute** (member moves to nearest reachable position near the slot), **break formation** (members switch to individual movement until reform signal). Production combinations layer the three: try substitute first, then skip, then break.


The Guard Captain's **sweep formation** is a three-position wedge (Captain + Guard B left wing + Guard C right wing) with Guard D on overwatch (independent tactical position, not in the formation). The combination of formation-following for the close squad and tactical positioning for overwatch is the canonical shipped pattern for tactical squad AI.


Formations coexist with **boid rules** in the Captain's squad: formations control shape (coarse positioning); boid rules handle inter-agent spacing (fine smoothing). The pattern of "explicit assignments for coarse outcomes, emergent rules for fine details" appears throughout game engineering and is the meta-principle behind most successful subsystems.


Shipped examples include **RTS unit formations** (StarCraft II, Total War, Company of Heroes, Age of Empires), **tactical-shooter squad AI** (Ghost Recon, Rainbow Six, *XCOM*), **fantasy-strategy** (LotR games), **sports-game formations** (FIFA, NBA 2K, Madden), and many escort/march sequences in many genres. The technique is widely shipped but under-talked-about in non-RTS contexts; the resulting wisdom around obstacle-handling propagates poorly between teams.


Chapter 19 closes the Spatial AI layer with **tactical-position queries** (cover, ambush, retreat). Guard D's overwatch position from this chapter's sweep formation is computed via Chapter 19's machinery. After Chapter 19 the Guard Captain's spine ends; Chapters 20-22 (PCG, AI Director, ML survey) cover modern layers with different case studies.


## Further reading


- Blizzard StarCraft II dev talks and Total War / Creative Assembly dev talks — RTS unit formations at scale.
- Steve Rabin (ed.), *Game AI Pro* — formation-system chapters with obstacle-handling details from shipped games.
- Ubisoft Rainbow Six and Tom Clancy series dev talks — tactical squad formations in shooter contexts.
- Christer Ericson, *Real-Time Collision Detection* (Morgan Kaufmann, 2005) — for the geometric primitives underlying formation-position validation and obstacle handling.


---

© Socratopia — socratopia.app← PreviousFlocking and Group BehaviorNext →Tactical Position-Finding•*The Captain's sweep is a tiny case of the meta-principle 「explicit assignments for coarse outcomes, emergent rules for fine details」 — can you think of subsystems in your own project that quietly follow the same recipe?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19: Tactical Position-Finding


The Guard Captain's BT has a leaf called "take cover." Inside the leaf, the question is: cover *where*? Behind which column? Crouched behind which crate? In which doorway? The leaf can't pick at random, the wrong cover position (one with no line-of-sight breaks, or one that doesn't cover the right threat angle) breaks believability. The right cover position requires reasoning about geometry, threat direction, and tactical desiderata.


This is the **tactical position query (TPQ)** problem: given an NPC, a threat, and a level, find a position that satisfies a set of constraints, covers from the threat, has line-of-sight to a target, is near an exit. The standard solution is to generate candidate positions, score each candidate against the constraints, and pick the best one. The pattern is universal in AAA combat AI; Halo's contribution — discussed by Damian Isla at GDC 2005 — was popularizing it; *Game AI Pro* contributors have detailed implementations across many shipped games.


By the end of this chapter you will know the TPQ structure (candidate generator + scoring function + argmax selector), the three classical queries (cover, ambush, retreat), and how to wire TPQs into the Guard Captain's BT to close out his Thread A spine. With this chapter the Captain becomes fully spatially intelligent. Chapters 20-22 then leave the Captain behind and cover the modern layers (PCG, AI Director, ML survey) with different case studies.


## 19.1 The TPQ structure


### Definition: Tactical Position Query


A **tactical position query (TPQ)** is a system that, given an NPC and a query specification (the threat, the desired tactical attributes, additional constraints), returns a position in the world that best matches the specification. The standard implementation has three components: (1) a **candidate generator** that produces a list of plausible positions; (2) a **scoring function** that evaluates each candidate against the desired attributes; (3) a **selector** (typically argmax) that picks the highest-scoring candidate.


In plain language, this means: "find me a good spot to crouch behind something that covers me from the player." The query system generates plausible spots (sample positions around the NPC; use designer-marked tactical positions), scores each (does it block line-of-sight to the player? does it have an escape route?), and picks the best.


The TPQ pattern's strengths: designer-tunable (the scoring function is the design knob); composable (multiple queries can be run for different intents); cheap (per-tick cost is dominated by candidate count, not by world size).


> ### Pattern vs Problem
>
>
> **The pattern**: "generate candidates, score them, pick the best."


> **The problem**: the NPC should feel like it's thinking spatially. Reading the world's geometry and selecting a tactically meaningful position is what produces this feeling. Without TPQs, the NPC takes cover behind whatever's nearest, which often produces visible nonsense ("he's standing in plain sight pretending to be in cover"). With TPQs, the NPC picks the cover position that actually covers from the right direction.


## 19.2 Candidate generators


Three classes of candidate generators are common.


### Grid sampling


Sample positions on a regular grid around the NPC (e.g., 8 positions at 5 m radius, 8 at 10 m radius, 16 at 15 m radius). Each grid point that's on the navmesh is a candidate.


Cheap, general, doesn't depend on designer markup. Used when the level designer hasn't pre-tagged tactical positions or for fall-back queries.


```
def grid_candidates(npc, radius_steps=[5, 10, 15], angular_steps=8):
    candidates = []
    for r in radius_steps:
        for i in range(angular_steps):
            angle = 2 * math.pi * i / angular_steps
            pos = npc.position + Vec3(r * cos(angle), 0, r * sin(angle))
            if world.is_on_navmesh(pos):
                candidates.append(pos)
    return candidates
```


### Navmesh-polygon centers


Sample the center of each nearby navmesh polygon. This is a sparser, more environment-adapted set than grid sampling.


```
def polygon_candidates(npc, radius=20):
    candidates = []
    for poly in world.navmesh.polygons_within(npc.position, radius):
        candidates.append(poly.center)
    return candidates
```


### Designer-tagged tactical positions


Level designers annotate specific positions in the level as "good for cover" or "ambush position" or "overwatch spot." The candidate generator returns these tagged positions when they're within a reasonable radius.


```
def designer_tagged_candidates(npc, tag, radius=20):
    return [p for p in world.tagged_positions(tag) if distance(p, npc.position) &#x3C; radius]
```


This is **Halo's pattern** (as discussed by Isla, GDC 2005). Designer markup is expensive but produces the highest-quality candidates because each position has been thought about by a human. The combination of designer-tagged positions plus grid-sampled fall-back is what most shipped tactical-shooter games use.


In production, the candidate generator is usually a **layered combination**: designer-tagged first, navmesh-polygon centers second, grid as fall-back. Each layer adds candidates; the scoring function picks the best across all layers.


## 19.3 Scoring functions


The scoring function is the design knob. Each tactical query has a different scoring function reflecting its intent.


### Cover query


A position is good for cover if it blocks the threat's line-of-sight to the NPC and provides escape routes.


```
def score_cover(candidate, threat_pos, npc):
    # Component 1: Line-of-sight broken between threat and candidate?
    if world.line_of_sight_clear(threat_pos, candidate):
        return 0   # not cover; no points
    # Component 2: Distance from current position (closer is faster to reach).
    distance_penalty = max(0, 1 - distance(candidate, npc.position) / 20.0)
    # Component 3: Escape route exists (another covered position within 10 m).
    has_escape = any(
        not world.line_of_sight_clear(threat_pos, p)
        for p in candidates_near(candidate, 10.0)
    )
    escape_bonus = 0.3 if has_escape else 0
    return distance_penalty + escape_bonus
```


The scoring components: must break line-of-sight (gate), penalize distance, bonus for escape routes. Designers tune the component weights to balance "take nearest cover" vs "take strategically good cover."


### Ambush query


A position is good for ambush if it has line-of-sight to the *predicted* path of the target (where the player is going), the target doesn't have line-of-sight to it (the player can't see the ambush from their current position), and the position has cover.


```
def score_ambush(candidate, target_predicted_path, npc):
    # Component 1: Line-of-sight to a point on the predicted path.
    has_los_to_path = any(
        world.line_of_sight_clear(candidate, p) for p in target_predicted_path
    )
    if not has_los_to_path:
        return 0
    # Component 2: Target's current view doesn't see this position.
    if world.line_of_sight_clear(target_predicted_path[0], candidate):
        return 0   # visible to target now; no good for ambush
    # Component 3: Cover (line-of-sight broken from likely angles).
    cover_score = 1.0 if has_cover_value(candidate) else 0.4
    return cover_score
```


Ambush requires *predicting* where the target is going, a small "predicted path" derived from the target's velocity and last-known intent. This is the Chapter 14 §14.6 question about uncertainty: the Captain doesn't formally model uncertainty, but a simple Kalman-style prediction gives him a path to ambush along.


### Retreat query


A position is good for retreat if it is far from the threat, near an exit or extraction point, on the navmesh (path-reachable), and ideally covered.


```
def score_retreat(candidate, threat_pos, exits, npc):
    # Component 1: Distance from threat (farther is better).
    distance_from_threat = magnitude(candidate - threat_pos)
    distance_score = clamp(distance_from_threat / 30.0, 0, 1)
    # Component 2: Distance to nearest exit (closer is better).
    nearest_exit = min(exits, key=lambda e: distance(candidate, e))
    exit_score = max(0, 1 - distance(candidate, nearest_exit) / 20.0)
    # Component 3: Covered from threat.
    covered = not world.line_of_sight_clear(threat_pos, candidate)
    cover_bonus = 0.3 if covered else 0
    return 0.5 * distance_score + 0.5 * exit_score + cover_bonus
```


Retreat balances "get away" with "head to safety", pure distance-from-threat would send the NPC running into an open field; the exit-proximity term keeps the retreat directed toward something useful.


### Definition: TPQ Components


A tactical position query is built from three components:


1. **Candidate generator**: produces plausible positions (grid sample, navmesh polygons, designer-tagged points).
2. **Scoring function**: evaluates each candidate against the query's intent; returns a numeric score (0 = unsuitable; higher is better).
3. **Selector**: picks the highest-scoring candidate (argmax) and returns its position.


In plain language, this means: TPQs are utility AI applied to spatial positions. Each candidate position is a candidate "action"; the scoring function is the utility function; argmax is the selection. The pattern is utility AI in spatial form.


## 19.4 The three classical queries


Cover, ambush, retreat. These three appear in nearly every shipped tactical-shooter game's NPC AI. Their scoring functions vary in detail but the structure is consistent:


| Query | Scoring components | Typical use |
|---|---|---|
| Cover | LoS broken from threat; distance penalty; escape routes available | NPC under fire; needs to take cover |
| Ambush | LoS to predicted target path; target can't see candidate; covered | NPC patient and waiting; sets up an ambush |
| Retreat | Distance from threat; distance to exit; covered | NPC outnumbered or low health; falls back |


Additional queries that ship in many games:


- **Flank**: position with LoS to target from the side; opposite angle from where teammates engage from.
- **Overwatch**: position with broad LoS coverage of an area; designed for static guarding.
- **Rally**: position central to teammates; near reinforcement source.


Each adds a scoring function; the rest of the TPQ machinery is identical.


## 19.5 Wiring TPQs into the Captain's BT


The Captain's BT integrates TPQs via blackboard writes. A TPQ-running BT leaf computes the query and writes the result to the blackboard; subsequent BT nodes read the result and act on it.


```
Sequence: "take cover"
├── Action: run cover-query targeting current threat
│       writes: bb.local["selected_cover"] = query_result.position
├── Condition: bb.local["selected_cover"] is not None
├── Action: move to selected_cover
└── Action: hold position
```


The pattern from Chapter 9 §9.6 in detail. The query runs once at the start of "take cover"; the result is reused for the duration of the cover behavior. When the cover behavior ends (e.g., the threat moves or the squad orders advance), the BT leaves the sequence; the next time "take cover" is invoked, a fresh query runs.


For the full Captain's combat behavior:


```
Selector: "combat behaviors"
├── Sequence: "retreat if outnumbered"
│   ├── Condition: is_outnumbered
│   ├── Action: run retreat-query
│   ├── Action: move to retreat position
├── Sequence: "ambush if patient mode active"
│   ├── Condition: ambush_mode (assigned by coordinator)
│   ├── Action: run ambush-query for predicted target path
│   ├── Action: move to ambush position
│   └── Action: hold position until target arrives
├── Sequence: "take cover if confident but exposed"
│   ├── Condition: in_combat AND no_cover_currently
│   ├── Action: run cover-query
│   ├── Action: move to selected cover
└── Action: engage from current position (default)
```


The combat selector's children are tactical alternatives; each runs a TPQ as part of its sequence; the BT picks the highest-priority child whose query returned a usable result.


This is the canonical shape of tactical combat AI in shipped games. The BT supervises which tactic is active; the TPQ produces the position for that tactic; the steering and pathfinder produce the movement to the position.


## 19.6 The Halo TPQ pattern (cited correctly)


The Halo lineage's TPQ system is widely cited (Damian Isla, GDC 2005; later contributors in *Game AI Pro* volumes). What Halo introduced:


(1) **Designer-tagged tactical positions** (covered above). Level designers tag positions with attribute lists; the TPQ candidate generator pulls from the tagged pool.


(2) **Threat-aware scoring**. The scoring functions take the threat position as input and compute LoS, cover, and tactical desiderata relative to the threat. This is the structure described in §19.3.


(3) **BT-level integration**. The TPQ is invoked from BT leaves; the result is written to the blackboard; subsequent BT nodes act on the result. The integration pattern is what we've covered in §19.5.


(4) **Per-NPC-class scoring variations**. Different NPC types (Marine, Elite, Grunt in the Halo case) have different scoring functions for the same query type, reflecting different tactical preferences. The Elite scores cover differently than the Marine, different preferred angles, different escape weighting, different distance preferences.


What Halo's discussion did *not* claim: that the TPQ replaces planning or supervisor logic. The TPQ is a *spatial decision* module; the supervisor (BT) decides when to invoke which query; the supervisor handles the high-level decision logic. The TPQ is a worker, not a supervisor.


This pattern, BT + TPQ + steering + pathfinder + animation, is the canonical AAA combat AI shape. Halo introduced the public discussion; many shipped games since have used variants. The *Game AI Pro* anthology has multiple chapters describing specific shipped TPQ implementations from many studios.


### Common Misconception


An engineer reading dev talks about Halo's TPQ system might conclude it's an "exotic" or "AAA-only" technique that small studios can't afford. The reality is that TPQs are conceptually simple (generate candidates, score, pick best) and the engineering cost is modest. The expensive part is the *design work*: tagging tactical positions in the level, tuning scoring functions for the design intent, integrating with the BT. Engineers who think TPQs are exotic underestimate how broadly applicable the pattern is, any NPC that needs to choose among spatial alternatives benefits from TPQs. The Guard Captain's "cover" and "investigate position" and "patrol next waypoint" can all be expressed as TPQs with different scoring functions. The pattern is the right tool for any spatial-decision problem in NPC AI.


## 19.7 What Shipped Games Actually Do


TPQs are central to AAA combat AI. A few specific citations.


**Halo 2 onward** (Damian Isla, GDC 2005, and successor talks). The canonical citation. Halo's TPQ system introduced the public discussion; the pattern has been the basis for many AAA combat AI implementations since.


**The *Game AI Pro* anthology** has multiple chapters describing TPQ implementations from shipped games: *Far Cry*, *Crysis*, various tactical shooters, *Splinter Cell* lineage's stealth AI uses TPQs for AI awareness states. The patterns are consistent: candidate generation from designer-tagged positions; scoring functions tuned per NPC class; BT-level integration.


**The "Environment Query System" in Unreal Engine** is Epic's productionized TPQ pattern (Epic Games documentation, since approximately 2015). It exposes designer tools for creating queries with named filters and weights, and integrates with Unreal's BT-and-blackboard system. Many shipped Unreal games use it as a turnkey TPQ implementation.


**Tactical stealth games** (Splinter Cell series, *Hitman* WoA trilogy). Guard NPCs use TPQs for awareness behaviors: where to investigate, where to set up overwatch, where to retreat to when alarmed. The patterns are similar to combat TPQs with stealth-specific scoring functions.


**Open-world games with combat AI** (Far Cry, GTA, Red Dead Redemption). Outpost AI and street-combat AI use TPQs for cover selection in dynamic outdoor environments. The challenge is generating good candidate positions in open environments (where designer-tagged positions are sparse); the typical solution combines designer-tagged positions in key areas with navmesh-polygon-center fall-back.


The broad observation: TPQs are universal in AAA combat AI. The pattern has been stable for 20 years; the variations are in candidate generation (designer-tagged vs sampled), scoring function tuning, and integration with the BT-and-blackboard system. The pattern's persistence reflects the same insight as steering, boids, and FSMs/BTs: it captures the right level of abstraction at the right cost.


## 19.8 Exercises


### Concept Check


**Q1.** Define a **tactical position query (TPQ)** and identify its three components.


Hint
See §19.1.


**Answer:** A tactical position query is a system that, given an NPC and a query specification (the threat, the desired tactical attributes, additional constraints), returns a position in the world that best matches the specification. The three components: (1) a **candidate generator** that produces a list of plausible positions (grid sample, navmesh polygon centers, designer-tagged tactical positions); (2) a **scoring function** that evaluates each candidate against the desired attributes; (3) a **selector** (typically argmax) that picks the highest-scoring candidate. The pattern is utility AI applied to spatial positions: candidate positions are the "actions"; the scoring function is the utility; argmax is the selection. The pattern's strengths are designer-tunable (the scoring function is the design knob), composable (multiple queries for different intents), and cheap (per-tick cost is dominated by candidate count, not world size).


**Q2.** Name the three classical TPQs and identify the design intent of each.


Hint
See §19.4.


**Answer:** (1) **Cover query**, design intent: "find a position that breaks line-of-sight from the current threat while being reachable and having escape routes." Used when the NPC is under fire and needs to take cover. (2) **Ambush query**, design intent: "find a position with line-of-sight to the target's predicted path, that the target can't currently see, ideally with cover." Used when the NPC is patient and setting up an attack on a moving target. (3) **Retreat query**, design intent: "find a position far from the threat, near an exit or extraction point, on the navmesh, ideally covered." Used when the NPC is outnumbered or low-health and falls back. Together these three cover most tactical positioning needs; additional queries (flank, overwatch, rally) are added per-game for specific tactical patterns.


**Q3.** How are TPQs integrated into the Guard Captain's BT?


Hint
See §19.5.


**Answer:** TPQs are invoked from BT leaf actions; the query result is written to the blackboard; subsequent BT nodes read the result and act on it. Specifically: the BT's combat selector has child sequences for different tactics (retreat, ambush, cover, engage). Each sequence's first action runs the corresponding TPQ; the result is written to the blackboard under a key like `selected_cover`. The sequence then checks that the result is valid (the query may return null if no good position was found), then moves to the position and holds it. The BT supervisor decides which tactic is active; the TPQ produces the position for that tactic; steering and pathfinding produce the movement. The pattern integrates TPQs cleanly with the BT's control flow without requiring TPQs to be a special primitive — they're just actions that write to the blackboard, like any other action.


### Application Problems


**Q1.** *TPQ design.* Design a scoring function for a "best sniper position" TPQ. The intent: find a position that has line-of-sight to a wide area (good visibility), is at higher elevation than the surrounding area (commanding view), and has cover. State at least three scoring components with rationale.


Hint
Visibility, elevation, cover. Each component should map to a measurable property of the candidate position.


**Answer:**


A sketch of the scoring function with components 1 and 2 fully written and components 3 and 4 left as exercises for you to complete:


```
def score_sniper_position(candidate, threat_area_center, world):
    # Component 1: Visibility — how much of the threat area is visible.
    # Sample positions across the threat area; count how many the candidate can see.
    sample_positions = sample_positions_around(threat_area_center, radius=15, count=12)
    visible_count = sum(
        1 for p in sample_positions
        if world.line_of_sight_clear(candidate, p)
    )
    visibility_score = visible_count / len(sample_positions)

    # Component 2: Elevation — height advantage over the threat area.
    # Clamp at 5m advantage = full score (diminishing returns above that).
    avg_threat_elevation = mean(p.y for p in sample_positions)
    elevation_diff = candidate.y - avg_threat_elevation
    elevation_score = clamp(elevation_diff / 5.0, 0, 1)

    # Component 3: Cover — line-of-sight broken from likely return-fire angles.
    # YOUR EXERCISE: sample candidate return-fire positions around the threat area
    # and score by fraction of them that *don't* have line-of-sight to the candidate.
    cover_score = ...   # 0.0 = fully exposed; 1.0 = covered from all likely angles

    # Component 4: Distance — moderate distance preferred.
    # YOUR EXERCISE: too close (&#x3C; 15m) exposes the sniper; too far (> 60m) loses
    # impact. Implement a peaked curve centred at the designer's preferred range
    # (start with peak = 30m; clamp tails to zero).
    distance_score = ...

    return visibility_score * 0.4 + elevation_score * 0.25 + cover_score * 0.25 + distance_score * 0.1
```


Component rationale:


**Visibility (weight 0.4)**: the highest weight because the core intent of a sniper position is seeing the threat area. A position that sees most of the area is dramatically better than one that sees only a small slice. Sample multiple positions in the threat area; score by fraction visible.


**Elevation (weight 0.25)**: elevation advantage gives commanding view and protects from many return-fire angles. The clamp at 5 m advantage = full score reflects that beyond 5 m the marginal value drops; the sniper doesn't need to be on the roof when a 5 m vantage suffices.


**Cover (weight 0.25)**: the sniper still wants to be hard to hit. Hint for your implementation: mirror the visibility component's structure, but flip the sense — *count positions from which the candidate cannot be seen* (likely return-fire angles failing line-of-sight), then divide by sample count.


**Distance (weight 0.1)**: a low-weight modifier preferring moderate distance (around 30 m). Hint for your implementation: a triangular peak `max(0, 1 - abs(d - peak)/peak)` is the simplest form; tune `peak` per weapon type. Too close exposes the sniper; too far reduces effectiveness even with high visibility.


Together these produce a TPQ that picks positions with high visibility, elevation, cover, and moderate distance — characteristics that match the intent of "sniper position." A designer could tune the weights to shift preferences: more weight on elevation for a more aggressive sniper; more weight on cover for a more defensive one. The scoring function is the design knob, exactly as in §19.3.


A worthwhile second pass after you implement components 3 and 4: change the peak distance from 30 m to 50 m for a long-range rifle, and notice how the chosen positions shift in your level. That kind of one-knob tuning is what designers do in TPQ work all day.


**Q2.** *Apply to the Guard Captain.* The Captain's cover query from §19.3 returns null when no position scores above 0 — meaning no candidate breaks line-of-sight from the threat. Suppose the Captain finds himself in an open environment where this is the case (no buildings, no cover objects). What should happen? Sketch the BT behavior, including the fall-back path.


Hint
The BT's cover sequence will fail; what should the selector fall through to?


**Answer:** The BT's behavior under "no cover available":


The "take cover" sequence's structure:


1. Run cover-query (writes result to blackboard; may be null).
2. Check result is not null.
3. If null, sequence fails.
4. If valid, move to position, hold.


When the cover-query returns null, step 3 fails the sequence. The combat selector (the parent of the cover sequence) falls through to the next child. The fall-through children, in priority order, might be:


```
Selector: "combat behaviors" (with the failed cover branch)
├── Sequence: "take cover"
│   ├── Action: run cover-query
│   ├── Condition: cover-query result valid   ← FAILS in open environment
│   ├── ...
├── Sequence: "retreat if cover impossible"   ← NEW: fires after cover fails
│   ├── Action: run retreat-query (a retreat query doesn't require cover)
│   ├── Action: move to retreat position
├── Sequence: "engage with maximum aggression"   ← Final fall-through
│   ├── Action: move toward threat (avoid being a static target)
│   └── Action: fire-and-move pattern
```


The fall-through cascades:


1. Cover failed (no good cover position) → sequence fails.
2. Retreat tried (find a position far from threat, near exit, even without cover) → sequence might succeed if exits exist.
3. If retreat also fails (no exit accessible), final fall-through to engage-aggressively (move toward threat firing).


The visible behavior: the Captain attempts to find cover; finding none, attempts to retreat; finding no retreat option, engages aggressively. The cascade reads as "he assessed the situation and committed to a fight" rather than "he stood still confused."


**Engineering note**: the cascade depends on **each TPQ returning null cleanly** when no good position exists. The scoring functions in §19.3 do this: the cover query returns 0 score when LoS isn't broken (and the BT treats 0 as "no result"); the retreat query returns 0 when no candidate has both distance and exit characteristics. The cleaner the null semantics, the cleaner the fall-through cascade. This is part of why TPQs ship cleanly: the contract for "no result" is well-defined and BT cascades naturally handle the fallback.


A useful follow-up: the design might also want an *interim* behavior between cover-fail and retreat-attempt — something visible that signals "the Captain noticed there's no cover and is processing." A 0.5-second pause with a "look around" animation, before the retreat query, would smooth the transition. This is the same "interim behavior" pattern from Chapter 15 §15.5; it applies to BT transitions, not just async path waits. Many shipped games add these small transition moments precisely because they make NPC decisions read as deliberate rather than reactive.


### Think Deeper


**Q1.** TPQs are utility AI applied to spatial positions. The chapter notes this connection but doesn't explore it deeply. What does this connection tell us about the design of TPQs, and what lessons from utility AI (Chapter 12) transfer to TPQ design?


**Discussion:** The TPQ-as-utility-AI framing is illuminating and several Chapter 12 lessons transfer directly.


**Lesson 1: scoring components matter more than the algorithm.** Chapter 12 argued that utility AI's design knobs are the curves, not the algorithm. TPQ design has the same property: the scoring function is the knob; the candidate generator and selector are mechanics. Two TPQ implementations with the same candidate generator and the same argmax selector can produce wildly different behaviors via different scoring functions. Spending effort on scoring tuning vs algorithm optimization is almost always the right tradeoff.


**Lesson 2: argmax vs weighted random.** Chapter 12 discussed the tradeoff between argmax (deterministic, predictable) and weighted random (variety, less mechanical). TPQs almost always use argmax — players don't want NPCs picking suboptimal cover for the sake of variety. But for some TPQs (e.g., patrol position selection for a wandering guard), weighted random produces visible variety in NPC patrol patterns that reads as natural. The choice depends on the believability target.


**Lesson 3: tie-breaking randomness.** Chapter 12 mentioned that argmax with tie-breaking randomness avoids the "two scores at 0.6 each, NPC oscillates" problem. The same applies to TPQs: when multiple candidates score very close, randomizing among them prevents the NPC from picking the same exact spot every time, which can read as artificial determinism. Most production TPQs apply this.


**Lesson 4: object affordances generalize to spatial affordances.** Chapter 12's object affordances were "actions attached to objects in the world." The spatial equivalent is "tactical attributes attached to positions in the world" — designer-tagged tactical positions are precisely this. A position tagged "good cover, line-of-sight to room A, escape via north door" is a spatial affordance, just as a fridge tagged "EAT, satisfies hunger by 0.4" is an object affordance. The Halo TPQ pattern with designer-tagged positions is utility AI's affordance pattern in spatial form.


**Lesson 5: filters and constraints.** Chapter 12's "NPC-class filters" (different NPCs respond to different affordance categories) directly applies. A Marine TPQ and an Elite TPQ have different scoring functions; the same candidate generator can be filtered per NPC class to produce class-specific position selections.


**The deeper insight**: many game-AI techniques are versions of utility AI in different domains. Decision tables are utility AI with discrete rules. TPQs are utility AI on positions. Combat tactic selection (Chapter 11's role assignment) can be utility AI on roles. Once you see this pattern, designing new AI subsystems often reduces to "what are the candidates, what's the scoring function, how do they get presented to the selector?" — which is the same three-question framework.


The Chapter 12 lessons that transfer well are the ones about *design discipline*: keep scoring components small, tune the curves not the algorithm, use local interventions (per-component tweaks) rather than global ones (changing weights everywhere), prefer argmax with tie-breaking when possible. These principles are utility AI's craft knowledge and they apply across many subsystems including TPQs.


**Q2.** TPQs require designer-tagged tactical positions for high-quality results. In small studios or in procedurally-generated environments where designer markup isn't feasible, what alternatives produce acceptable quality? What's lost without the designer markup?


**Discussion:** This is a real production constraint and several alternatives exist.


**Alternative 1: navmesh-polygon-center sampling.** Use polygon centers as candidates; the scoring function does all the work. Quality is lower than designer-tagged because the polygon centers may not be tactically meaningful, but acceptable for many cases.


**Alternative 2: runtime tagging via geometric analysis.** Analyze the level geometry at load time to identify positions with tactical attributes: corners (likely cover), elevated platforms (likely sniper positions), narrow passages (likely chokepoints). Generate "auto-tagged" positions with rough attribute annotations. The implementation requires geometric reasoning but is one-time at load.


**Alternative 3: continuous scoring without categories.** Instead of tagging positions as "cover" or "ambush" categorically, the scoring functions evaluate any candidate's cover-ness or ambush-ness numerically. The TPQ machinery is unchanged; the candidate pool is broader (every polygon center) but the scoring discriminates. Quality depends entirely on scoring sophistication.


**Alternative 4: ML-trained scoring.** Use ML models trained on designer-tagged examples (in a sample of levels) to score candidates in new levels (where tagging isn't available). The trained model captures the design intent from examples; it generalizes to new geometry. Has shipped in some recent games for procedural environments; the cost is training infrastructure.


**What's lost without designer markup:**


(1) **Hand-picked excellence**: designer-tagged positions are individually thought about. A designer who tags "this corner is good cover with an escape route along the wall" encodes geometric judgment that's hard to automate. Auto-tagged positions are good on average but rarely as well-chosen.


(2) **Style and intent**: designers tag positions matching the level's tactical *intent* — they tag the positions a competent NPC should prefer for that specific level's combat flow. Auto-tagging produces positions that look correct geometrically but don't always match the design intent.


(3) **Coverage of edge cases**: designers tag positions in spots where geometric heuristics miss (unusual angles, half-cover spots, "approach from below" positions). Without designer tagging, these edge cases are missed.


**The honest synthesis**: small studios and procedural-environment games can ship TPQs with auto-tagging plus continuous scoring; the quality is good enough for most cases. The visible difference vs designer-tagged is "NPCs pick reasonable positions but not always the *best* position." For AAA combat-intensive games, designer tagging produces noticeable quality wins worth the effort. The choice depends on budget, scope, and how prominent combat is in the game.


A useful follow-up: even small studios can do *targeted* designer tagging — tag the 10-20 most important positions per level (key encounter areas) and use auto-tagging for the rest. This is the 80/20 approach: most of the visible quality comes from a small number of well-chosen tagged positions; the rest is automatic. The combination is shippable for studios without the resources for full designer-tag coverage.


## Chapter Summary


A **tactical position query (TPQ)** finds a position in the world that best matches a query specification. The three components: **candidate generator** (grid sample, navmesh polygon centers, designer-tagged positions), **scoring function** (evaluates each candidate against intent), **selector** (typically argmax). The pattern is utility AI applied to spatial positions.


**Three classical queries** ship in nearly every tactical-combat AI: **cover** (LoS broken from threat, escape routes), **ambush** (LoS to predicted target path, target can't see candidate, covered), **retreat** (far from threat, near exit, covered). Additional queries (flank, overwatch, rally) extend the vocabulary for specific tactical patterns.


The Guard Captain's BT integrates TPQs via blackboard writes: a query-running BT leaf computes the position and writes it to the blackboard; subsequent BT nodes read and act on it. The combat selector's children are tactical alternatives, each with a TPQ as its first action. The BT supervisor decides which tactic is active; the TPQ produces the position; steering and pathfinder produce the movement.


**Halo's TPQ pattern** (Damian Isla, GDC 2005, subsequent Bungie/343 talks, *Game AI Pro* anthology) introduced the public discussion of this pattern at AAA scale. The Halo system contributed designer-tagged positions, threat-aware scoring, BT-level integration, and per-NPC-class scoring variations. The pattern has been the basis for many shipped tactical-shooter AIs since.


**TPQs are utility AI on positions**, and Chapter 12's lessons (scoring components > algorithm, argmax with tie-breaking, affordances as design primitives) transfer directly. Designing TPQs is largely a scoring-function design problem.


Shipped examples include the Halo lineage, *Far Cry*, *Crysis*, *Splinter Cell* lineage, **Hitman** WoA trilogy, Unreal Engine's "Environment Query System" as a productionized TPQ implementation, and open-world games with combat AI. The pattern is universal in AAA combat AI.


For small studios and procedural-environment games, auto-tagging plus continuous scoring is a viable alternative to designer-tagged positions; the quality is good for most cases. Targeted tagging of key encounter positions plus auto-tagging elsewhere is the 80/20 approach for resource-constrained projects.


**The Guard Captain's spine ends here.** Across Chapters 1-19, he has gained: an autonomous-agent identity, a perception-decision-action loop with calibrated cheating, fifteen state fields, a BT-with-blackboard supervisor, FSM-leaf executions, GOAP planning for raid response, utility AI for off-duty selection, decision tables for threat classification, pathfinding with the four post-path operations, steering with weighted blends, boid rules with squad weights, formation movement with obstacle handling, and tactical position queries for cover, ambush, retreat. He ships.


Chapter 20 begins the **modern layers** with **procedural content generation as design-time AI**. Layer V (Chapters 20-22) uses different case studies — an original roguelike level generator, an original wave-based shooter Director, and an honest survey of ML in shipped games as of 2026. The Guard Captain's spine doesn't naturally extend into these layers; new examples take over.


## Further reading


- Damian Isla, "Handling Complexity in the Halo 2 AI," GDC 2005 — the canonical TPQ-in-AAA-game-AI introduction; the designer-tagged tactical positions are described here.
- Steve Rabin (ed.), *Game AI Pro* — multiple chapters on TPQ implementations from *Far Cry*, *Crysis*, *Halo* successors, and others.
- Unreal Engine Environment Query System (EQS) documentation — Epic's productionized TPQ pattern, freely available.
- IO Interactive Hitman series dev talks — TPQs for stealth-game awareness behaviors (different scoring functions than combat TPQs).


---

© Socratopia — socratopia.app← PreviousFormation Movement and Squad CoordinationNext →Procedural Content Generation as Design-Time AI•*After this chapter the Captain ships — nineteen chapters of patterns, from intentional stance to TPQ, all stacked. Layer V drops him and brings in PCG, the Director, and an honest ML survey. Want to walk into the modern layers together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 20: Procedural Content Generation as Design-Time AI


The Guard Captain shipped. He patrols the east wing of *The Long Watch*, investigates, alerts, coordinates with his squad, takes cover, and falls back to tactical positions. Across nineteen chapters we built a complete tactical NPC. He fits a single hand-authored level.


What if the design wants a hundred levels? A different level for every run?


This is the **procedural content generation (PCG)** question, and it's a different kind of AI than the Captain. Where the Captain is a *runtime* AI making per-tick decisions in service of his believability target, PCG is **design-time AI** making generation decisions in service of producing *content*, levels, items, enemy compositions, quest structures. The Captain answers "what should I do right now?"; PCG answers "what should this thing be?"


The Guard Captain doesn't generalize to PCG. Layer V (Chapters 20-22) drops the Captain entirely and uses new case studies. This chapter's running example is a roguelike mining-station level generator: a small tile-based map with rooms, corridors, enemy spawns, and item placements, with the hard constraint that the spawn room must be reachable from the exit room. Chapter 21 covers the AI Director pattern with a different original case (a wave-based shooter). Chapter 22 surveys ML in shipped games as of 2026.


By the end of this chapter you will know PCG reframed as design-time AI (the designer encodes constraints; the generator produces content within them), the three classical PCG techniques (rule-based, constraint-solving via Wave Function Collapse, parameterized noise), the three failure classes (unfair, unfun, unsolvable) and their standard fixes, and a worked roguelike level generator.


## 20.1 PCG as design-time AI


### Definition: Procedural Content Generation


**Procedural content generation (PCG)** is the algorithmic creation of game content, levels, items, quests, enemy compositions, environments, according to designer-specified constraints, aesthetic preferences, and reachability guarantees. The pattern reframes the designer's role from "author every level" to "author the *rules* that produce levels"; the generator instantiates the rules at runtime or build-time.


In plain language, this means: instead of hand-crafting each level, write the rules for what a level should be, and let the generator produce levels matching the rules. The designer's effort moves from authoring instances to authoring constraints.


The reframe is significant. Hand-authored content has fixed cost per piece; PCG has fixed cost for the rules but variable cost per piece (mostly compute). For games that need many variations (roguelikes with per-run generation; open-world games with vast environments), PCG is the only feasible approach.


### The design-time AI framing


PCG is "design-time AI" in the sense that the *intelligence*, the decisions about what makes a good level, is encoded by the designer in the generator's rules, scoring functions, or constraints. The generator runs the designer's rules; the generator doesn't decide what's good. The "AI" is the designer's encoded judgment.


This contrasts with runtime AI (the Guard Captain) where the agent's decisions emerge from algorithms operating on dynamic state. PCG decisions are made at build-time or instantiation-time; runtime AI decisions are made tick-by-tick. The patterns and tooling differ.


What unites them: both produce believable, design-intent-matching outcomes from designer-encoded specifications. The Captain's believability target is "feels like a competent guard"; the level generator's believability target is "feels like a designer-authored level even when no designer authored this specific one."


> ### Pattern vs Problem
>
>
> **The pattern**: "generator runs designer's rules to produce content variations."


> **The problem**: hand-authoring a hundred levels is impossible at most studios' budgets, but players want variation. PCG encodes the designer's intent as rules and produces variations within the intent. The designer authors once; the generator produces many. The cost is variance in quality (some generated levels are better than others) and the engineering of the constraint system.


## 20.2 The three classical PCG techniques


### Rule-based generation


The designer authors explicit rules for how content is assembled. For levels, rules might be "place 4-6 rooms; connect with corridors; place the spawn room in a corner; place enemies in larger rooms; place items in rooms near corridors."


The generator instantiates the rules procedurally, often using random choices within rule constraints.


Pros: predictable outputs (constrained by rules); designer-tunable (modify the rules); debuggable (each rule's effect can be inspected).


Cons: variety bounded by the rule complexity; large rule sets become hard to maintain.


The classic shipped example is Derek Yu's **Spelunky** (2008 and 2012, with a 2020 sequel). Spelunky's level generator uses a rule-based template system: each "screen" of a level is one of a handful of template types; the templates are placed in a grid; the generator pieces them into a navigable level. Yu's book *Spelunky* describes the system in detail.


### Constraint-solving (Wave Function Collapse)


The designer specifies *local constraints* (which tiles can be adjacent to which); a constraint-propagation algorithm collapses the possibilities into a globally-consistent layout.


**Wave Function Collapse (WFC)**, popularized by Maxim Gumin's 2016 open-source implementation, is the canonical algorithm. Given an input "example" pattern (a hand-authored tile arrangement showing the desired style), WFC generates new patterns that respect the same local adjacency rules. The result is varied but structurally consistent: every generated layout looks like it could have been hand-authored from the same designer.


Pros: minimal designer specification (the example pattern is the spec); produces stylistically-consistent outputs; well-understood algorithm.


Cons: can fail (no consistent layout exists for some constraints); slow for large outputs; constraint authoring is non-trivial.


WFC has shipped in several indie games — *Bad North* (Plausible Concept, 2018) is the most-cited commercial example whose developers have discussed WFC-derived techniques publicly — and many ProcJam entries. The technique's influence on the broader PCG field is substantial even where the *shipped* commercial uses remain modest; many shipped procedural generators borrow the constraint-propagation idea without using Gumin's specific algorithm.


### Parameterized noise


For terrain, environment textures, and continuous landscapes, the standard approach is layered noise functions (Perlin noise, simplex noise) combined and parameterized to produce realistic-looking variation.


```
def terrain_height(x, y):
    return (
        perlin_noise(x * 0.01, y * 0.01) * 50    # large-scale features
        + perlin_noise(x * 0.05, y * 0.05) * 10  # medium-scale variation
        + perlin_noise(x * 0.2, y * 0.2) * 2     # fine detail
    )
```


The parameters (frequencies, amplitudes) are the design knobs. Combining multiple octaves of noise at different frequencies produces fractal-like terrain that reads as natural.


Pros: cheap; deterministic per-seed; designer-tunable; scales infinitely.


Cons: pure noise produces "natural" but not "designed" content; needs to be combined with rule-based logic for game-specific structure.


The canonical shipped example is **Minecraft** (Mojang, 2009 onward). Minecraft's terrain uses layered noise as the substrate; biome rules and structure placement (caves, villages, temples) overlay rule-based logic on the noise. The combination produces the recognizable Minecraft world feel. **Hello Games' No Man's Sky** (2016 onward) uses similar techniques at planet scale.


## 20.3 The mining-station roguelike: a worked example


Let's build a small level generator. The design: a mining-station roguelike level, tile-based (say, 40 × 30 tiles), with 4-7 rooms connected by corridors, a spawn room, an exit room, items in some rooms, enemies in others. The hard constraint: the spawn room must be reachable from the exit room.


### Step 1: Rule-based room placement


```
def generate_level(seed):
    rng = Random(seed)
    grid = [['#' for _ in range(40)] for _ in range(30)]   # all walls

    # Place 4-7 rooms.
    n_rooms = rng.randint(4, 7)
    rooms = []
    for _ in range(n_rooms):
        for attempt in range(20):
            w = rng.randint(4, 8)
            h = rng.randint(3, 6)
            x = rng.randint(1, 40 - w - 1)
            y = rng.randint(1, 30 - h - 1)
            new_room = Rect(x, y, w, h)
            if not any(new_room.overlaps(r) for r in rooms):
                rooms.append(new_room)
                carve_room(grid, new_room)
                break

    # Step 2: Connect rooms with corridors.
    for i in range(1, len(rooms)):
        connect_rooms(grid, rooms[i-1].center, rooms[i].center)

    # Step 3: Place spawn and exit.
    spawn_room = rng.choice(rooms)
    exit_room = max(rooms, key=lambda r: distance(r.center, spawn_room.center))
    grid[spawn_room.center.y][spawn_room.center.x] = 'S'
    grid[exit_room.center.y][exit_room.center.x] = 'E'

    # Step 4: Validate reachability (Step 5 fixes if needed).
    if not is_reachable(grid, spawn_room.center, exit_room.center):
        return generate_level(seed + 1)   # retry

    # Step 5: Place items and enemies.
    for room in rooms:
        if room is spawn_room or room is exit_room:
            continue
        if rng.random() &#x3C; 0.5:
            place_item(grid, room, rng)
        if rng.random() &#x3C; 0.7:
            place_enemies(grid, room, rng, count=rng.randint(1, 3))

    return grid
```


This is the rule-based approach. The designer authored the rules (room count, sizes, corridor connections, item/enemy placement, reachability guarantee); the generator produces a level matching the rules per seed.


A sample run (with seed 42) produces something like:


```
########################################
#......#####################...........#
#..S...#                  ##...........#
#......#                  ##....e....i.#
########                  ###..........#
       #####              ###..........#
           ###############        ######
             #........###
             #....e...###
             #........###
             #........###
             #........#####################
             ##########                  ##
                      #................i##
                      #......e.........###
                      #................###
                      #................###
                      #...........E....###
                      ###################
```


Legend: `#` = wall, `.` = floor, `S` = spawn, `E` = exit, `e` = enemy, `i` = item. Four rooms, three corridors, spawn in the upper-left room, exit in the lower-right (the farthest room from spawn — that's a §20.3 Step 3 rule). One enemy in each non-spawn/non-exit room (probability-driven; §20.3 Step 5), one item in the upper-right room. Reachability validated by Step 4. A different seed would shift everything; the *shape* is consistent because the rules constrain it.


The reachability check is the crucial step: it validates that the level is **solvable** before returning. If not, retry with a new seed. The retry pattern handles the "constraint violation" case cleanly.


### Step 2: Add WFC for room interiors


The basic generator produces blocky rectangular rooms. To add visual variety, replace some rooms with WFC-generated interiors using a tile palette and example pattern. The WFC fills the room with a stylistically-consistent layout, mining equipment, support beams, scattered crates, that matches the design intent.


This is the hybrid pattern: rule-based for the level structure (rooms, corridors, spawn/exit); WFC for the visual variety within each room.


### Step 3: Designer-author critical sections


Some sections of a level, the boss room, the tutorial sequence, the unique reward chamber, are hand-authored, not generated. The generator places them at designer-marked positions in the level structure. The designer-authored sections provide "signature moments" that pure generation rarely produces.


This is the **80/20 PCG**: generate 80% of the content; designer-author 20% of the most critical pieces. The combination ships at higher quality than pure PCG.


## 20.4 PCG's three classes of failure


PCG fails in three predictable ways. Each has a standard fix.


### Unfair generation


The generated content is technically solvable but unfair to the player: the spawn room has 5 enemies; the only path goes through a 1-tile corridor; the first item is at the far end of the level. The player loses immediately or finds the run trivially impossible.


The fix: **constraint-aware generation** that respects fairness rules. Maximum enemy density per area; minimum corridor width; difficulty curves matched to player skill at this stage of the run. The constraints are designer-authored fairness rules.


The Spelunky generator (Yu's book) describes detailed fairness constraints: no enemy spawns within X tiles of the player start; no spike pits without alternative routes; certain enemy combinations forbidden together.


### Unfun generation


The content is fair but uninteresting. Six identical rooms in a line. The same enemy in every room. Items that don't matter.


The fix: **variety constraints** explicitly requiring distinct content. Each generated level must have at least N different room types; at least 1 unique enemy; at least 1 special item. These are designer-encoded variety rules.


### Unsolvable generation


The generated level cannot be completed: the spawn room is disconnected from the exit; an item required for progress is in an unreachable area; the difficulty curve is impossible.


The fix: **validate-and-retry**. After generation, validate that the level is solvable (reachability, progression, difficulty). If not, retry with a new seed. The validation is designer-authored solvability rules; the retry loop bounds the cost.


The **Spelunky** generator famously uses a "test runner", an automated solver that attempts to complete each generated level. If the solver fails, the level is regenerated. This ensures every shipped level is solvable.


### Common Misconception


Folklore claims PCG "removes the designer." The opposite is true: PCG *concentrates* the designer's effort into rule authoring rather than instance authoring. A good PCG system has more designer input than a hand-authored equivalent, just compressed into the rules. Studios that adopt PCG without realizing this end up with generic generators producing uninspired content. The shipping reality: PCG amplifies designer judgment when the rules are well-crafted; it amplifies designer absence when the rules are sloppy. The "PCG removes designers" framing is wrong on the engineering and dangerous in practice.


## 20.5 What Shipped Games Actually Do


PCG is widespread across many genres.


Derek Yu's **Spelunky** (2008/2012, with *Spelunky 2* in 2020). The canonical rule-based level generator for platformers. Yu's book *Spelunky* describes the generator in detail. The pattern (template screens assembled into navigable levels with fairness constraints and test-runner validation) has been widely emulated.


**Roguelike genre broadly** (*NetHack*, *Dungeon Crawl Stone Soup*, *Caves of Qud*, *Dwarf Fortress*, *The Binding of Isaac*, *Dead Cells*, modern roguelike-likes). All use PCG for level layouts; the techniques vary from rule-based to WFC-derived to noise-driven.


**Minecraft** (Mojang, 2009 onward) and the broader **voxel/sandbox genre** (*Terraria*, *7 Days to Die*). Layered noise for terrain; rule-based for structures (villages, dungeons); designer-authored for unique structures (Strongholds, End Cities). The hybrid approach is canonical.


**No Man's Sky** (Hello Games, 2016 onward). Planet-scale procedural generation: terrain, biomes, flora, fauna, weather. The team has discussed the techniques publicly. The procedural universe is the game's signature feature.


**Wave Function Collapse demonstrations and shipped indie games**. Gumin's 2016 open-source release inspired many ProcJam entries and several indie titles, with *Bad North* (Plausible Concept, 2018) as the most-cited commercial example. The technique has shipped less prominently than rule-based PCG but has had significant influence on how engineers think about constraint-propagation as a PCG primitive.


**Map generation in strategy games** (Civilization, Age of Empires, various 4X games). Procedural map generation has been standard in strategy games since the 1990s. The techniques are rule-based with terrain-noise for elevation and resource placement.


What's *not* PCG-generated: most hand-crafted narrative content (story missions, scripted encounters), most signature levels (boss arenas, tutorial sequences), most character art. PCG is for *systemic* content where variation is the design intent; it's not for *narrative* content where authorial control matters more than variation.


## 20.6 Exercises


### Concept Check


**Q1.** Define **procedural content generation (PCG)** and explain the "design-time AI" framing.


Hint
See §20.1.


**Answer:** Procedural content generation is the algorithmic creation of game content (levels, items, quests, enemy compositions, environments) according to designer-specified constraints, aesthetic preferences, and reachability guarantees. The pattern reframes the designer's role from "author every level" to "author the rules that produce levels"; the generator instantiates the rules at runtime or build-time.


The "design-time AI" framing means: the intelligence in PCG (decisions about what makes a good level) is encoded by the designer in the generator's rules, scoring functions, or constraints. The generator runs the designer's rules; the generator doesn't decide what's good. This contrasts with runtime AI (e.g., the Guard Captain) where decisions emerge tick-by-tick from algorithms operating on dynamic state. PCG decisions are made at build-time or instantiation-time; runtime AI decisions are made per-frame. Both produce believable, design-intent-matching outcomes from designer-encoded specifications, but the timing and tooling differ.


**Q2.** Name the three classical PCG techniques and give one shipped example for each.


Hint
See §20.2.


**Answer:** (1) **Rule-based generation**: the designer authors explicit rules for content assembly; the generator instantiates with random choices within rule constraints. Shipped example: Derek Yu's **Spelunky** (2008/2012) uses a template-and-rules system for platformer levels; Yu's book describes the generator in detail. (2) **Constraint-solving (Wave Function Collapse)**: the designer specifies local constraints (tile adjacencies); a constraint-propagation algorithm collapses possibilities into a globally-consistent layout. Shipped example: indie games following Maxim Gumin's 2016 open-source WFC implementation, many ProcJam entries; the technique has had significant academic and indie influence. (3) **Parameterized noise**: layered noise functions (Perlin, simplex) combined and parameterized to produce continuous variation. Shipped example: **Minecraft** (Mojang, 2009 onward) for terrain generation; **No Man's Sky** (Hello Games, 2016 onward) for planet-scale generation.


**Q3.** Name PCG's three classes of failure and the standard fix for each.


Hint
See §20.4.


**Answer:** (1) **Unfair generation**, content is technically solvable but unfair (too many enemies on spawn, narrow corridors, items inaccessible). Fix: **constraint-aware generation** with designer-authored fairness rules (max enemy density per area, minimum corridor width, difficulty curves matched to game stage). (2) **Unfun generation**, content is fair but uninteresting (identical rooms, same enemy everywhere, items that don't matter). Fix: **variety constraints** explicitly requiring distinct content (minimum room-type diversity, at least one unique enemy, at least one special item per level). (3) **Unsolvable generation** — content cannot be completed (spawn disconnected from exit, required item unreachable). Fix: **validate-and-retry** with designer-authored solvability rules and a generator-retry loop; in extreme cases, an automated solver (Spelunky's "test runner") confirms each level is completable. Together these fixes are what turns naive PCG into shippable PCG.


### Application Problems


**Q1.** *Generator design.* Design a PCG system for a card game's daily challenge — a unique 30-card deck the player must build a strategy around each day. The deck should be (a) solvable (winnable with optimal play), (b) varied across days (no two days have identical decks), (c) fair (no obvious unbeatable combinations). State at least three constraints and the validation step.


Hint
Each property maps to a constraint or a validation. Think about what could go wrong and what rule prevents it.


**Answer:**


**Constraints:**


(1) **Solvability constraint** (and validation step): the generated deck must support at least one viable strategy that, played optimally against a designer-defined "average opposing deck," wins with > 60% probability. Implementation: a **mini-solver** plays 100 simulated games using a simple heuristic strategy; the deck must win at least 60. This is Spelunky's test-runner pattern applied to card-game decks.


(2) **Variety constraint**: the deck must differ from the last 14 days' decks by at least 30% of card selections. Track recent deck histories; reject decks that overlap too much with recent ones.


(3) **Fairness constraint** (combo-veto): the deck must not contain known unbeatable combinations from a designer-curated blocklist. Each newly-discovered exploit during playtest gets added to the blocklist; the generator rejects decks containing the combo.


(4) **Cost-curve constraint**: the deck's cost distribution must match a designer-authored curve (e.g., 8 low-cost cards, 14 medium-cost, 8 high-cost). This prevents both "no early plays possible" and "no late game" failures.


(5) **Mechanical-diversity constraint**: the deck must contain at least 4 different keyword mechanics (e.g., "Charge," "Discover," "Battlecry") to ensure strategic variety. Prevents the failure mode where every card has the same mechanic.


**Validation step**: after generation, the deck is run through:


- The mini-solver (must hit 60% win rate against the test opponent).
- The combo-blocklist check.
- The variety-vs-history check.
- The cost-curve check.
- The mechanical-diversity check.


If any check fails, regenerate. The retry loop bounds the cost: cap at 100 retries per generation; if no valid deck found in 100 tries, fall back to a designer-authored "safe" deck for the day. The fallback ensures the game ships even if the generator can't find a solution; the rare fallback days are not a problem.


The deeper design point: the constraints + validation pattern produces a generator with a *quality floor* — every generated deck meets all the constraints, so the worst day is still acceptable. The cost is engineering time on the constraint system and the mini-solver; the benefit is a daily-challenge system that ships at predictable quality across hundreds of days without designer intervention.


**Q2.** *Apply to the roguelike.* The mining-station generator from §20.3 produces a level that passes reachability but a playtest reveals two issues: (1) some levels have the spawn room in a closed-off corner where the player can only see one corridor and feels trapped; (2) some levels have the exit room 30 tiles away with 5 enemy-filled rooms between them, which feels too long. Add two constraints to address each issue and explain how the generator should handle constraint violations.


Hint
Each playtest issue maps to a constraint about specific properties of the generated level. What property captures "feels trapped" or "feels too long"?


**Answer:**


**Constraint for issue 1 (spawn-feels-trapped)**: **spawn room visibility constraint** — the spawn room must connect to at least 2 corridors. Single-corridor spawn rooms are explicitly forbidden. Implementation: after placing rooms and corridors, check that the spawn room has ≥ 2 corridor connections; if not, either add a corridor or relocate the spawn to a more-connected room. This addresses the "trapped feel" by ensuring the player has a visible choice from the spawn.


**Constraint for issue 2 (path-too-long)**: **spawn-to-exit difficulty constraint** — the shortest path from spawn to exit must pass through at most 3 enemy-filled rooms, and the total path length (in tiles) must be between 15 and 25. Implementation: after placing spawn/exit/enemies, compute the shortest path; count enemy-filled rooms along it; measure tile length. If outside the bounds, regenerate enemy placements (cheap) or, if persistently failing, regenerate the entire level (more expensive). This addresses the "too long" feel by capping the path's difficulty and length to designer-authored ranges.


**Handling violations:**


The standard pattern: try cheap fixes first; escalate to expensive fixes if needed.


For constraint 1 (spawn connections): cheap fix is to add a corridor from the spawn room to the nearest other room. The generator can do this with a single A*-style search and corridor-carving. If the spawn room is in a position where no second corridor fits geometrically (rare), relocate the spawn to a different room.


For constraint 2 (path length and difficulty): cheap fix is to reduce enemy placement along the spawn-to-exit path. The generator can identify which rooms are on the shortest path and avoid placing enemies in them (or reduce enemy counts). If the path is *too short* (under 15 tiles), the generator can re-locate the exit to a more-distant room. If neither cheap fix works, regenerate the whole level.


**The retry-bounding loop**: as in §20.4, cap the regeneration at some limit (e.g., 50 retries). If exceeded, fall back to a designer-authored "safe" level. The fallback ensures the game always ships a playable level, even when the generator can't find a perfect one.


**Deeper design point**: each playtest-driven constraint adds engineering work but also adds quality. The constraints become the designer's encoded judgment. As the game iterates, the constraint set grows; the generator becomes increasingly opinionated. Spelunky's published constraint list (in Yu's book) is famously dense; that density is exactly what makes Spelunky's levels feel hand-crafted despite being procedurally generated. The lesson: **PCG quality grows with constraint quality, not with algorithmic sophistication**. A simple rule-based generator with rich constraints produces better levels than a sophisticated algorithm with thin constraints.


### Think Deeper


**Q1.** PCG is famously hard to "get right." Many games attempt it and produce uninspiring results. What distinguishes the successful examples (Spelunky, Minecraft, No Man's Sky) from the failures? What lessons should an engineer take from the successful examples?


**Discussion:** Several factors distinguish successful PCG.


**Factor 1: heavy designer investment in constraints.** The successful examples all have remarkably detailed designer-authored constraints. Spelunky's "no enemy within X tiles of spawn" rule is one of dozens; Minecraft's biome rules are dozens of pages of design specifications; No Man's Sky's procedural species follow detailed taxonomic constraints. Failures usually have thin constraints — "place rooms randomly and connect them" — and produce uninteresting content.


**Factor 2: validation loops.** Successful PCG validates output rigorously. Spelunky's test runner; Minecraft's "exit if not generated cleanly" patterns; No Man's Sky's species-validity checks. Failures often ship the first generation result without validation, accepting whatever the algorithm produced.


**Factor 3: designer-authored signatures.** The 80/20 pattern: successful PCG mixes procedural generation with hand-authored signature moments. Minecraft has procedural terrain with designer-authored Strongholds and End Cities. Spelunky has procedural levels with hand-authored idol rooms and the dark cave secrets. The hand-authored pieces give players "I remember that moment" experiences that pure PCG rarely produces.


**Factor 4: iteration on the rules, not the algorithm.** The successful PCG teams iterate heavily on constraint authoring during playtest. They don't switch from rule-based to WFC mid-development; they refine the rules. Failures often try to switch algorithms when results disappoint, when the actual problem is insufficient constraint richness.


**Factor 5: scope match.** Successful PCG matches game scope: Spelunky's per-level generation is tractable; Minecraft's per-chunk generation scales; No Man's Sky's per-planet generation is bounded by the visit-cycle. Failures often attempt PCG at scopes where the engineering doesn't pay back (e.g., procedural quests in a narrative-heavy RPG, where the variety isn't worth the loss of narrative control).


**Lessons for engineers:**


(1) **Invest in constraints**, not in algorithm sophistication. A simple rule-based generator with rich designer constraints beats a sophisticated WFC-or-noise system with thin constraints.


(2) **Build validation early**. Without a way to confirm "this generated level is good," the team can't iterate on quality.


(3) **Don't abandon the designer**. PCG amplifies designer judgment; without strong designer input, PCG produces generic content.


(4) **Match scope to ambition**. Don't attempt procedural generation of content types where authorial control matters more than variety.


(5) **Use hybrids**. Pure rule-based / pure WFC / pure noise are rarely shipping answers; layered combinations with hand-authored signatures are.


A useful follow-up for any engineer about to start a PCG project: study Spelunky's generator design (Yu's book) before any code. Yu's design discussion of fairness, variety, and validation is decades of accumulated wisdom in a digestible form; reading it before starting saves many wrong turns.


**Q2.** The chapter argues PCG is "design-time AI" distinct from "runtime AI" (the Guard Captain). But increasing numbers of games blur this line — using runtime systems that *generate* content during play (dynamic difficulty adjustment, procedural side quests, real-time level evolution). What happens when design-time and runtime PCG merge? What new design problems arise?


**Discussion:** The merging is a real trend and worth analyzing.


**The traditional split**: design-time PCG generates content offline or at level-start; runtime AI makes per-tick decisions during play. They use different patterns (rule-based / WFC / noise for PCG; FSM / BT / GOAP / TPQ for runtime).


**The merging**: increasingly games generate content *during* play in response to player state. **Dynamic difficulty adjustment** modifies enemy spawns or item drops as the player progresses. **Procedural side quests** assemble new quest objectives mid-session. **Real-time level evolution** (some recent roguelikes) modify the level's structure as the player explores.


When design-time and runtime merge:


**New design problem 1: temporal coherence.** Generated content can't contradict what's already on screen. If the player can see Room A, the generator can't decide retroactively that Room A doesn't exist. Runtime PCG must respect the player's existing observations; design-time PCG has no such constraint.


**New design problem 2: pacing.** Runtime PCG must produce content at the rate the player consumes it. The generator's compute time competes with the rest of the runtime budget. Design-time PCG can take minutes; runtime PCG has frames.


**New design problem 3: player gaming.** When players notice runtime PCG, they may game it (lure spawns to convenient locations; trigger difficulty drops by performing poorly). Design-time PCG happens before the player sees it; runtime PCG is exposed to player manipulation.


**New design problem 4: believability of generated content.** Design-time PCG can use rejection-and-retry; runtime PCG must succeed on the first try (the player is watching). The first-try quality bar is higher.


**Patterns that handle the merge:**


- **Streaming generation**: prepare content several "steps" ahead of the player; commit to it before the player sees it; rebuild ahead as the player advances. Many open-world games use this.
- **Constrained mutation**: the runtime PCG only modifies content the player hasn't observed yet. Maintains temporal coherence.
- **Designer-authored fallbacks**: if runtime generation fails, fall back to designer-authored content. Guarantees a baseline quality floor.
- **Pre-validated chunks**: the runtime PCG assembles pre-validated chunks (each chunk is design-time generated and validated); the runtime only handles assembly.


The Left 4 Dead AI Director (Chapter 21, next chapter) is an example of "runtime PCG of a sort" — the Director isn't generating levels but is generating pacing decisions (spawn rates, item drops, special-infected appearances) in real time based on player state. The patterns Chapter 21 covers are exactly the merging case.


**The deeper trend**: as games become more dynamic and player-responsive, the distinction between design-time and runtime PCG blurs. The patterns and tooling will continue to evolve. Engineers working on dynamic-content systems should expect to handle problems that neither pure design-time PCG nor pure runtime AI literature directly addresses; the hybrid space is still being mapped.


## Chapter Summary


**Procedural content generation (PCG)** is the algorithmic creation of game content according to designer-specified constraints, aesthetic preferences, and reachability guarantees. The **design-time AI** framing emphasizes that PCG encodes designer intelligence into rules; the generator runs the rules; the generator doesn't decide what's good. This contrasts with runtime AI (the Guard Captain) where decisions emerge tick-by-tick from algorithms operating on dynamic state.


The **three classical PCG techniques**: **rule-based generation** (designer authors explicit assembly rules; canonical Spelunky), **constraint-solving via Wave Function Collapse** (designer specifies local adjacency constraints; Gumin's 2016 algorithm popularized this), **parameterized noise** (layered noise functions for continuous variation; canonical Minecraft and No Man's Sky).


The chapter's worked example is a **mining-station roguelike level generator**: rule-based room placement, corridor connection, spawn/exit placement, reachability validation, item/enemy placement. The generator combines rule-based structure with potential WFC enhancement for room interiors and designer-authored signature sections (boss rooms, tutorial sequences) at marked positions.


**Three failure classes** with standard fixes: **unfair generation** fixed by constraint-aware generation with designer-authored fairness rules; **unfun generation** fixed by variety constraints requiring distinct content; **unsolvable generation** fixed by validate-and-retry with designer-authored solvability rules (Spelunky's test runner is the canonical solver-validation pattern).


PCG **amplifies designer judgment**; it doesn't replace designers. Successful PCG (Spelunky, Minecraft, No Man's Sky) is characterized by heavy designer investment in constraints, validation loops, designer-authored signatures (80/20 pattern), iteration on rules not algorithms, and scope match between PCG capability and game ambition.


Shipped examples span the roguelike genre (Spelunky, NetHack, Dungeon Crawl Stone Soup, Caves of Qud, modern roguelike-likes), voxel/sandbox genre (Minecraft, Terraria, 7 Days to Die), open-world games (No Man's Sky), strategy-game map generation (Civilization, Age of Empires), and many indie WFC experiments.


The chapter is **the first of Layer V (Modern Layers)**. The Guard Captain doesn't appear; PCG operates at design-time on content, not at runtime on NPC decisions. Chapter 21 takes the AI Director pattern — runtime PCG-like supervisor decisions about player experience pacing. Chapter 22 closes the book with an honest survey of ML in shipped games as of 2026.


## Further reading


- Derek Yu, *Spelunky* (Boss Fight Books, 2016) — book-length treatment of the Spelunky generator's design and constraint authoring.
- Maxim Gumin, Wave Function Collapse implementations and tutorials (github.com/mxgmn/WaveFunctionCollapse) — canonical WFC reference.
- Hello Games dev talks on No Man's Sky's procedural generation (multiple GDC and post-mortems).
- Mojang dev talks on Minecraft terrain generation, and the Minecraft community wiki on biome generation.
- Tanya Short and Tarn Adams (eds.), *Procedural Generation in Game Design* (CRC Press, 2017) — collected essays from PCG practitioners.


---

© Socratopia — socratopia.app← PreviousTactical Position-FindingNext →Adaptive Difficulty, The AI Director Pattern•*Spelunky, Minecraft, No Man's Sky all share one secret — heavy designer investment in constraints. PCG amplifies judgment; it doesn't replace designers. Want to dig into Derek Yu's test-runner validation pattern together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 21: Adaptive Difficulty, The AI Director Pattern


Imagine two players running the same Left 4 Dead campaign. Player A is a veteran; she's clearing rooms cleanly, conserving ammo, never below 70% health. Player B is on his fifth attempt; he's been at 25% health for the last three minutes, ammo running low, anxious. Both players are eight minutes into a campaign authored to take twelve. What should happen next?


If the game spawns the same wave for both — say, a 30-zombie horde at minute eight as the level's static script demands — Player A is bored and Player B dies. Static content can't read the room. What's needed is a system that *watches the players* and decides, in real time, that Player A gets a horde plus a tank, while Player B gets ten seconds of silence, a health pickup tucked in the next room, and a slightly delayed horde.


That system is the **AI Director**: a runtime supervisor that observes the player and adjusts spawn rates, item drops, enemy compositions, and pacing decisions to keep the player in a target experience band. The pattern's most-cited shipped example is **Left 4 Dead's AI Director** (Valve, 2008; Michael Booth, GDC talks). The principle is general; the pattern ships in many games beyond L4D.


This chapter's running example is an original wave-based space-station shooter (not Left 4 Dead). By the end you will know the Director's three knobs (spawn rate, spawn density, resource drop rate), the three player signals it reads (recent damage, time since last threat, ammunition state), the "invisible Director" design rule (if players notice the Director, it's broken), and how to wire a Director into a wave-based shooter.


## 21.1 What the AI Director is


### Definition: AI Director


An **AI Director** is a runtime supervisor that observes the player's current state (stress, performance, position, resources) and modulates game-level decisions (spawn rates, enemy compositions, item drops, pacing) to keep the player in a target experience band. The Director is not an NPC; it operates at the experience layer, shaping the player's moment-to-moment session.


In plain language, this means: the Director is "an invisible designer running the level in real time, deciding when to push the player and when to relax based on what's happening." It is a level-modulation system rather than an in-fiction AI.


The framing is "runtime PCG of a sort" (see Chapter 20 §20.6 Think Deeper Q2 for the merging discussion). The Director isn't generating levels but is generating pacing decisions: which wave to spawn next, how many enemies, what type, where they appear, what items drop.


### What the Director is not


It is *not*:


- An NPC. The Director doesn't move, attack, or interact in-fiction.
- A puzzle solver. The Director doesn't reason about optimal play; it shapes the experience.
- A static difficulty selector. The Director adjusts continuously, not at level-start.
- Visible. Players should not notice the Director; if they do, the immersion breaks.


The fourth point is the design constraint that distinguishes good Directors from bad. A Director that's visibly active produces gaming behaviors (players intentionally take damage to trigger easier waves; players intentionally rest to push back the next wave) that the design didn't intend. The Director must be invisible.


> ### Pattern vs Problem
>
>
> **The pattern**: "observe the player, modulate level decisions to maintain target experience."


> **The problem**: static difficulty produces both bored and frustrated players in the same level (the bored ones cruise; the frustrated ones can't progress). Dynamic difficulty adjustment by the Director keeps each player in their personal sweet spot. The challenge is doing this without the player noticing; the believability target for the Director is exactly "invisible adjustment."


## 21.2 The Director's three knobs


A typical Director has three main knobs to adjust:


### Knob 1: Spawn rate


How often new enemies appear. In a wave-based shooter: time between waves. In a stealth game: time between patrol cycles. In a horror game: time between scare events.


A relaxed player (low stress) sees the next event slightly sooner; a stressed player (high stress) gets more time before the next event.


### Knob 2: Spawn density


How many enemies appear per spawn event. Distinct from rate: a single event can have 1 enemy or 10.


A capable player (high recent performance) faces denser waves; a struggling player faces sparser ones.


### Knob 3: Resource drop rate


How frequently the player finds ammunition, health, and other resources. The Director increases drops when the player is running low; decreases when they're flush.


The knobs combine: when the Director wants to push the player, it shortens the time between waves *and* increases density *and* slows resource drops. When it wants to relax, the opposite.


## 21.3 The three player signals


The Director reads three primary signals from the player:


### Signal 1: Recent damage taken


How much damage has the player taken in the last 30-60 seconds? Heavy recent damage indicates stress; low damage indicates the player is doing well.


### Signal 2: Time since last threat


How long since the last enemy spawn or significant event? Long quiet periods indicate the player is recovering or exploring; short periods indicate sustained pressure.


### Signal 3: Resource state


How much ammunition, health, and other consumables does the player have? Low resources increase stress; full resources reduce it.


The signals combine into a **stress score** that drives the knobs:


```
def compute_stress(player, game_state):
    # Component 1: Recent damage normalized.
    damage_score = min(1.0, player.damage_in_last_60s / player.max_health)

    # Component 2: Time-since-threat (low time = more stress).
    time_since_threat = game_state.now - player.last_threat_time
    threat_recency_score = max(0, 1.0 - time_since_threat / 60.0)

    # Component 3: Resource scarcity.
    ammo_low = max(0, 1.0 - player.ammo / player.max_ammo)
    health_low = max(0, 1.0 - player.health / player.max_health)
    resource_stress = (ammo_low + health_low) / 2

    return (
        damage_score * 0.5 +
        threat_recency_score * 0.3 +
        resource_stress * 0.2
    )
```


A stress score near 1.0 means the player is under heavy pressure; near 0.0 means they're cruising. The Director uses this score to decide whether to push or relax.


## 21.4 The pacing graph


The Director's goal is to keep the player on a designer-authored **pacing graph**: a curve over session time describing how the experience should feel.


A typical pacing graph for a 20-minute wave session:


```
Stress
1.0 |              .   .
0.8 |          .       .       .
0.6 |       .              .       .
0.4 |    .                     .       .
0.2 |  .                            .       .
0.0 |.________________________________.________
    0    5      10      15     20 minutes
       calm  build  peak  resolve  victory
```


The pacing graph defines: "by minute 5, stress should be around 0.4; by minute 10, around 0.8; etc." The Director's job is to manipulate the knobs to push the player's actual stress toward the graph.


The graph is designer-authored per level or per session type. Different game modes get different graphs: a hectic survival mode might have a graph that climbs to 0.9 by minute 3 and stays there; an exploration mode might oscillate gently between 0.2 and 0.5.


The Director tick:


```
def director_tick(player, game_state, pacing_graph):
    current_stress = compute_stress(player, game_state)
    target_stress = pacing_graph.value_at(game_state.session_time)

    if current_stress &#x3C; target_stress - 0.1:
        # Under target — push.
        decrease_time_to_next_wave(game_state)
        increase_spawn_density(game_state)
        decrease_resource_drop_rate(game_state)
    elif current_stress > target_stress + 0.1:
        # Over target — relax.
        increase_time_to_next_wave(game_state)
        decrease_spawn_density(game_state)
        increase_resource_drop_rate(game_state)
    # else: in tolerance band, no change.
```


The Director runs at low frequency (typically once per second or once per few seconds), not every frame. The knobs change gradually; the player's experience evolves smoothly toward the target.


## 21.5 The wave-based shooter: a worked example


The original case study is a wave-based space-station shooter. The player defends a hub from waves of alien attackers; each wave varies in enemy count, type, spawn timing, and resource availability.


The Director's data structures:


```
class WaveDirector:
    def __init__(self, pacing_graph):
        self.pacing_graph = pacing_graph
        self.next_wave_time = 30.0    # seconds until next wave
        self.next_wave_density = 3    # enemies per wave
        self.resource_drop_chance = 0.3
        self.last_director_tick = 0.0

    def tick(self, player, game_state):
        if game_state.now - self.last_director_tick &#x3C; 2.0:
            return
        self.last_director_tick = game_state.now

        stress = compute_stress(player, game_state)
        target = self.pacing_graph.value_at(game_state.session_time)

        delta = target - stress
        # Adjust knobs by the delta.
        self.next_wave_time = clamp(self.next_wave_time - delta * 5.0, 15.0, 60.0)
        self.next_wave_density = clamp(self.next_wave_density + int(delta * 2), 1, 8)
        self.resource_drop_chance = clamp(self.resource_drop_chance - delta * 0.1, 0.1, 0.6)

    def should_spawn_wave(self, game_state):
        return game_state.now - game_state.last_wave_time >= self.next_wave_time

    def spawn_wave(self, game_state):
        for _ in range(self.next_wave_density):
            enemy_type = self.choose_enemy_type(game_state)
            spawn_position = self.choose_spawn_position(game_state)
            game_state.spawn_enemy(enemy_type, spawn_position)
        game_state.last_wave_time = game_state.now
```


The Director adjusts wave timing, density, and resource drops based on the stress delta. When the player is overperforming (low stress vs target), waves come faster, denser, with fewer drops. When underperforming, the opposite.


The enemy-type and spawn-position choices add additional design knobs:


```
def choose_enemy_type(self, game_state):
    stress = compute_stress(game_state.player, game_state)
    if stress > 0.7:
        return EnemyType.STANDARD   # don't pile on
    if stress &#x3C; 0.3:
        return random.choice([EnemyType.ELITE, EnemyType.SWARM])
    return random.choice([EnemyType.STANDARD, EnemyType.STANDARD, EnemyType.ELITE])

def choose_spawn_position(self, game_state):
    candidates = game_state.valid_spawn_positions()
    # Prefer positions out of the player's current view (surprise).
    out_of_view = [c for c in candidates if not game_state.player.can_see(c)]
    if out_of_view:
        return random.choice(out_of_view)
    return random.choice(candidates)
```


The Director can choose to spawn elite enemies when the player is doing well, swarms when they're cruising, and ordinary enemies under sustained pressure. It can spawn out-of-view for surprise, or in-view for telegraphing.


The combination of three knobs plus enemy-type and spawn-position selection gives the Director enough levers to shape any 20-minute session toward the target pacing graph.


A typical 20-minute session, annotated with what the Director does and when:


```
Minute:    0----2----4----6----8---10---12---14---16---18---20
Target:    .2   .3   .4   .5   .65  .8   .85  .9   .8   .6   .3
Waves:     -    W1   .    W2   .    W3   W4   W5   .    W6   END
                (3)       (4)       (6)  (8)  (8)       (5)
Drops:     a            a/h        a              h/a       h
Notes:     calm setup,  build,     peak push,     relief,
           tutorial-    Director   waves shorter  bigger gap
           safe waves   shortens   + denser       before final
                       gaps,
                       picks
                       ELITE
                       enemy mix
```


W1..W6 are spawn events (the number in parens is wave density); `a` = ammo drop, `h` = health drop. Notice the Director's knobs in action: time between waves shrinks from ~3 min early to ~1.5 min at peak; density climbs from 3 to 8; drops cluster around peak stress and resolve. The pacing graph from §21.4 is the spec; the wave/drop annotation above is what the Director's knobs produce on this particular session — a different player's session would look different in detail (more drops if they're struggling, sparser waves if they're being cautious) while tracking the same target curve.


## 21.6 The invisible-Director design rule


The Director must be invisible. Visible Directors get gamed.


What "visible" means in practice:


**Cause 1: detectable patterns.** Players notice that "every time my health drops below 30%, a med kit drops next." They game it by intentionally taking damage. The fix: add randomness to drop placement; vary the threshold dynamically; ensure drops don't pop into existence when the player is looking.


**Cause 2: sudden changes.** Players notice when the wave timing changes abruptly. The fix: gradient adjustments; the Director's knobs change slowly; the player perceives evolution, not steps.


**Cause 3: contradicting player perception.** A player feeling exhausted suddenly gets pelted with the toughest wave yet. The fix: weight the stress score toward player-perceived stress (recent damage and resource state) over abstract metrics; respect the player's felt experience.


**Cause 4: telegraphed Director moves.** The "rubber-banding" pattern in racing games (where opponents speed up when behind, slow when ahead) is a Director-like pattern that is often *visible* and resented. The fix: subtle, asymmetric adjustments; let some games be won decisively and others lost decisively rather than always equalizing.


In Left 4 Dead's documented Director, Valve was attentive to invisibility through careful tuning. The Director runs continuously; its decisions are smoothed; its effects are aggregated over multiple seconds; players rarely call out specific Director moves but consistently report that the game's pacing "feels right."


### Common Misconception


It's tempting to assume the AI Director is just a "difficulty slider" or "dynamic difficulty adjustment" (DDA) system. Some Director implementations are DDA, but the Director pattern is broader: it modulates experience, not just difficulty. A Director can decide to give a player a quiet exploration moment after a tense fight (not because the player is doing poorly, but because the pacing graph says they need a breather), or to introduce a surprising new enemy type when the player has gotten comfortable. DDA is one Director use; experience-pacing is the broader pattern. Engineers who think "Director = make it harder when winning, easier when losing" miss the design space.


## 21.7 What Shipped Games Actually Do


The AI Director pattern ships in several genres.


Valve's **Left 4 Dead** and **Left 4 Dead 2** (2008 and 2009). The canonical citation. Michael Booth's GDC talks describe the Director in detail. The Director observes player position, health, ammo, and stress; modulates infected spawns, special-infected appearances, item drops, and the pacing of the campaign. Booth's talks discuss the design philosophy ("we wanted every playthrough to feel different but always within designer intent") and the engineering. The L4D Director is widely regarded as one of the most influential PCG-flavored systems in shipped games.


Capcom's **Resident Evil 4** (2005) used a Director-like system for enemy spawns and ammo distribution. The team has discussed this in postmortems; the system is less elaborate than L4D's but follows the same principles.


**The Last of Us** (Naughty Dog, 2013, 2020 sequel) uses Director-like pacing for stealth-and-combat sections. NPC awareness, infected appearances, and ammo placement are dynamically modulated.


Creative Assembly's **Alien: Isolation** (2014) uses a Director-like system for the Alien's appearances and the player's tension. The Director observes player position and recent fear-events; the Alien's behavior is modulated to keep the player at high but not unbearable tension. The team has discussed this in dev talks.


**Many roguelikes and procedural games** use lightweight Director patterns. Dead Cells's adaptive difficulty, Hades's heat-gauge-driven enemy variations, and various Spelunky-likes all have Director-flavored systems.


**Many MMOs** use Director-like systems for raid encounter pacing: boss enrage timers, add-spawning triggered by player performance, loot-drop modulation based on raid composition.


What's *not* Director-driven: most static-difficulty single-player games (Mario Bros, Sonic, traditional platformers). Games where the design intent is "the level is fixed; learn it" don't benefit from Director modulation and often suffer if it's added.


The broad observation: the AI Director pattern is well-established but selectively applied. It's most valuable when the design intent is "every player should have a personalized experience within designer-authored bounds." For other design intents (mastery of fixed challenges; competitive PvP), Directors are inappropriate.


## 21.8 Exercises


### Concept Check


**Q1.** Define the **AI Director** and explain why it's distinct from an NPC.


Hint
See §21.1.


**Answer:** An AI Director is a runtime supervisor that observes the player's current state (stress, performance, position, resources) and modulates game-level decisions (spawn rates, enemy compositions, item drops, pacing) to keep the player in a target experience band. It operates at the experience layer rather than the in-fiction layer.


It's distinct from an NPC because: NPCs are in-fiction entities (guards, enemies, allies) that move, perceive, and act within the game world; the Director is an out-of-fiction *supervisor* that shapes the world's events without being a character in it. NPCs are visible to the player (the player sees the NPC's actions); the Director is *invisible* (the player should not notice the Director's adjustments). NPCs make tick-by-tick decisions about their own behavior; the Director makes session-level decisions about the game's pacing. The Guard Captain is an NPC; the wave-based shooter's Director is not.


**Q2.** Name the Director's **three knobs** and **three player signals**.


Hint
See §21.2 and §21.3.


**Answer:** **Three knobs**: (1) **Spawn rate**, how often new enemies appear (time between waves). (2) **Spawn density**, how many enemies per spawn event. (3) **Resource drop rate**, how frequently the player finds ammunition, health, and other consumables. The Director combines these to push the player (shorter rate + higher density + lower drops) or relax them (the opposite).


**Three player signals**: (1) **Recent damage taken**, how much damage in the last 30-60 seconds; indicates current pressure. (2) **Time since last threat**, how long since the last significant event; long quiet periods indicate the player needs more action. (3) **Resource state**, current ammunition, health, consumables; low resources increase felt stress. The signals combine into a single stress score (typically a weighted sum); the Director compares the score to a designer-authored target and adjusts the knobs to bring actual stress toward target.


**Q3.** Why is the **invisible-Director design rule** essential, and what gaming behaviors does a visible Director produce?


Hint
See §21.6.


**Answer:** The invisible-Director rule says the player should not notice the Director's adjustments. It is essential because *visible* Director moves get gamed by players, producing behaviors the design didn't intend.


Gaming behaviors include: (1) **Intentional damage**, players notice that health drops appear when their health is low, so they intentionally take damage to trigger drops. (2) **Strategic resting**, players notice that wave timing extends when they're inactive, so they sit still to push back the next wave. (3) **Rubber-banding awareness**, in racing games with visible Director-style catch-up, players notice they can lose-then-win on the last lap due to rubber-banding, producing predictable race shapes that destroy genuine competition. (4) **Trust erosion**, once players know the Director is adjusting, they question whether their successes were earned or handed to them, undermining the satisfaction of overcoming challenge.


The fixes (per §21.6): add randomness to placement; use gradient adjustments rather than steps; weight the stress score toward player-perceived stress over abstract metrics; let some games be won or lost decisively rather than always equalizing. The Left 4 Dead Director's careful smoothing and aggregation are what kept it invisible despite running continuously.


### Application Problems


**Q1.** *Director design.* Design a Director for a horror walking simulator where the player explores a haunted mansion. The Director's job: produce scary moments (creaking floorboards, distant whispers, flickering lights) at a rate that keeps the player in "moderate dread" without becoming numb to the scares. Define the Director's signals, knobs, and pacing graph. State the invisibility considerations.


Hint
The signals here aren't combat-derived. What does "moderate dread" mean and how would you measure it?


**Answer:**


**Signals:**


(1) **Time since last scare**, the longer it's been, the more "ready" the player is for another. After 60 seconds of quiet, the next scare lands harder; after 5 seconds, the player is desensitized.


(2) **Player movement pattern** — slow movement and frequent looking around (mouse/camera turns) indicate engagement; rapid linear movement indicates the player is rushing and may be overwhelmed.


(3) **Player position in level** — proximity to specific designer-marked "scare hotspots" (a window, a doorway, a stairwell) determines available scare types.


(4) **Recent player startle response** — if available (some games detect this via mouse jerks or controller spikes), recent startles indicate the player is at peak dread; the next scare should be delayed.


**Knobs:**


(1) **Scare interval** — time between scare events (designer range: 15-120 seconds).


(2) **Scare intensity** — quiet (creak, whisper), medium (door slam, sudden light), high (apparition, full audio sting). The Director picks from a designer-authored escalation ladder.


(3) **Scare type** — atmospheric (audio only), visual (movement at periphery), or direct (visible threat). Some scares require specific player positions; the Director picks from the currently-available pool.


**Pacing graph:**


The dread curve over a 90-minute session might look like:


- 0-10 minutes: dread climbs slowly from 0.2 to 0.5 (orienting phase; gentle atmosphere)
- 10-40 minutes: oscillates between 0.4 and 0.7 (exploration phase; varied scares)
- 40-60 minutes: builds to 0.8 (climax approach)
- 60-75 minutes: peaks around 0.85-0.95 (climax; sustained high tension)
- 75-90 minutes: drops to 0.4 (resolution; release)


The Director adjusts scare interval, intensity, and type to push the player toward the curve.


**Invisibility considerations:**


(1) **Scare delivery cannot be on-demand.** If the player triggers a scare by entering a marked area, the scare must feel "this place is haunted" rather than "I caused that to happen." Implementation: scares triggered by area entry must have an audio or visual buildup (1-2 seconds of ambient escalation) before the payload, so the player perceives the area as scary rather than perceiving themselves as causing it.


(2) **Quiet periods cannot be too quiet.** If the Director extends quiet to relax the player, the silence must still contain ambient atmospheric audio (wind, distant creaks). Pure silence reads as "nothing's happening; this game is boring." The Director relaxes via *softer* scares, not no scares.


(3) **Patterns must not be detectable.** The Director must avoid producing patterns like "every time I enter a doorway, something happens." Randomize trigger points across multiple scare-eligible locations; don't reuse the same location for the same scare type in a session.


(4) **Player movement signals must not be visibly responded to.** If the player slows down (indicating engagement) and the next scare comes within 5 seconds, the player will notice the correlation. Use the signals as *biases* on the next-scare-time calculation rather than as direct triggers.


The deeper design point: horror's Director is even more invisibility-critical than action's Director, because horror's effect depends entirely on the player's belief that the haunting is *independent* of them. The moment a player notices "this is responding to me," the haunting becomes a system rather than a presence, and the dread evaporates.


**Q2.** *Apply to the wave-based shooter.* The §21.5 Director uses three knobs (wave time, density, drop rate). Playtest reveals a specific complaint: "after a really tough wave, the game is too generous immediately — I get a health drop and 10 seconds of quiet, which feels like the game is babying me." Modify the Director to fix this without going back to "no adjustment after tough waves."


Hint
The complaint is about visible babying. The Director's response to high stress is correct but too obvious. Soften the response.


**Answer:** Three modifications to soften the post-tough-wave adjustment:


**Modification 1: smoothed stress response.**


Instead of the Director responding to *current* stress, it responds to a smoothed average of stress over the last 30-60 seconds. After a tough wave (stress spikes to 0.95), the smoothed stress is still around 0.6-0.7 for a while as the spike averages with previous lower values. The Director's response is to the smoothed stress, which is moderate, producing a moderate relaxation rather than a sharp one.


```
def compute_smoothed_stress(player, game_state, window=30):
    recent = game_state.stress_history[-window:]
    return sum(recent) / len(recent) if recent else 0
```


**Modification 2: asymmetric adjustment speeds.**


The Director's knobs can change quickly in the "push" direction but slowly in the "relax" direction. After a tough wave, the wave-time and density relax over 20-30 seconds rather than instantly. The drop-rate similarly increases gradually rather than jumping. The player perceives gradual easing rather than sudden babying.


```
def adjust_knobs(self, delta, dt):
    if delta > 0:   # need to push
        relax_speed = 0.05 * dt
    else:           # need to relax
        relax_speed = 0.02 * dt   # slower
    # ... use relax_speed in knob adjustments
```


**Modification 3: variation in the relaxation response.**


Instead of always giving a health drop right after a tough wave, the Director picks a *variety* of relaxations: sometimes the next wave is delayed; sometimes it's smaller; sometimes it has weaker enemies; sometimes it has a generous resource drop. Each individual relaxation type happens only ~30% of the time. The player can't predict "tough wave → health drop"; the relaxation feels organic.


```
def choose_relaxation(self):
    options = ["delay_next_wave", "smaller_next_wave",
               "weaker_enemies_next_wave", "drop_health", "drop_ammo"]
    chosen = random.sample(options, k=2)   # pick 2 of 5
    return chosen
```


**Combined effect:**


The smoothing slows the perceived response speed; the asymmetric adjustment makes the relaxation gradual; the variation prevents the predictable babying pattern. After a tough wave, the player experiences: 5-10 seconds of normal play (the smoothing hasn't responded yet); then slightly slower next wave timing (gradual relaxation); maybe a health drop in 25-40 seconds (variety; not every tough wave gets a drop). The player perceives "the game adjusts subtly to my state" rather than "the game babies me after hard moments."


The fix is exactly the invisibility-rule application from §21.6: smooth the response, vary the response, slow the response, and the Director becomes invisible despite the same underlying intent. The deeper design point: the *intent* (relax after tough waves) is correct; the *implementation* was too direct. The fix is in the engineering of the response curves, not in the Director's overall behavior.


### Think Deeper


**Q1.** The chapter argues that the AI Director is "invisible" while making meaningful gameplay decisions. But invisibility is hard to achieve in practice. Players in the Left 4 Dead community famously discovered Director patterns over time and gamed them. Is true invisibility achievable, or is the goal just "invisible for the average player's first dozen sessions"?


**Discussion:** This is a real and important question and the honest answer is the latter.


**The argument for "true invisibility is impossible":**


Any Director that influences gameplay decisions creates *patterns* the dedicated player can eventually detect. If health drops more often when health is low, repeated playthroughs reveal the correlation. If wave timing varies with player movement, careful observation finds the rule. Players spend hundreds of hours in games like Left 4 Dead; they reverse-engineer mechanics whether the Director wants them to or not.


The L4D Director was eventually documented in extensive detail by the community: spawn patterns, special-infected timing rules, common-infected wave shapes, even rough parameter ranges. Booth's GDC talks confirmed many of these. The Director was never truly invisible; it was invisible to the first-time player and gradually revealed itself over many sessions.


**The argument for "invisibility is the right target anyway":**


Even if dedicated players reverse-engineer the Director eventually, the *experience* of the first dozen sessions is what most players have. Designing for that experience is the right design intent. The dedicated player who has reverse-engineered the system is a tiny minority; the Director's invisibility-for-most-players is what determines the game's broad reception.


Also, even reverse-engineered Directors can preserve the design intent if the patterns are sufficiently complex. Players know "the Director spawns more enemies when I'm doing well," but they can't precisely predict *when* and *which*. The remaining uncertainty preserves enough surprise to keep the experience engaging even for veterans.


**The honest synthesis:**


The Director's invisibility target is: "the typical player, in typical sessions, doesn't consciously notice the Director's adjustments and doesn't game them." Dedicated players will eventually reverse-engineer; the design accepts this and focuses on the common case. The L4D Director succeeded because most players had memorable, well-paced sessions; the fact that competitive players eventually documented the mechanics didn't undermine the casual experience.


The lesson for new Director engineers: aim for the casual-player invisibility; expect dedicated players to find patterns; accept that the Director will be partially documented eventually. Design the visible patterns to be *interesting* rather than exploitable when discovered. The Left 4 Dead community's Director documentation became a meta-game in itself, which is fine — the casual game stays intact.


A useful follow-up: contrast this with games where Director discovery *did* undermine the casual experience. Racing games with rubber-banding are often cited; once players knew rubber-banding existed, the racing felt fake regardless of how casual the player was. The line between "interesting discovery" and "trust-eroding discovery" is the difference between Directors that ship at quality and Directors that backfire.


**Q2.** The Director pattern is increasingly applied beyond combat: pacing for narrative beats, music dynamics, even tutorial timing. What's the general principle, and what new design problems arise when the Director's domain expands beyond difficulty?


**Discussion:** The general principle is **adaptive pacing**: any aspect of the player's experience that benefits from real-time modulation based on player state can use a Director-like pattern.


Beyond combat difficulty, the pattern applies to:


**Narrative beats**: a Director observes player exploration speed and triggers story beats when the player is engaged. If the player rushes through, story beats fire less frequently to give breathing room; if the player explores carefully, beats fire more often to reward attentiveness.


**Music dynamics**: adaptive soundtracks that swell during combat, fall back during exploration, layer in tense underscore during stealth. Implemented as a music Director observing player state and modulating audio layers.


**Tutorial timing**: a Director decides when to introduce new mechanics based on player demonstrated competence. Players struggling with the current mechanic get more time; competent players advance faster. Tutorial Directors are increasingly common in mobile and AAA games.


**Companion behavior**: NPC companions decide when to comment on the environment, when to offer help, when to stay silent. A Director-like supervisor reads player state and decides whether the companion should speak now.


**New design problems when the Director's domain expands:**


(1) **Cross-system conflicts.** A music Director might want to swell to tense music; the narrative Director might want a calm moment for a story beat. The two Directors disagree. Resolution requires either explicit priority or a meta-Director coordinating them.


(2) **Multiple invisibility constraints.** Combat Director's invisibility (don't notice the adjustment) is hard enough. Music Director's invisibility (don't notice the music decisions) is hard differently. Narrative Director's invisibility (don't notice the story-beat timing) is even harder because narrative is more author-conscious. Stacking multiple Directors multiplies the invisibility risks.


(3) **State coordination.** Each Director needs to read player state; multiple Directors reading the same state creates coupling. A change to the stress-score computation affects all Directors. The architecture needs careful state management to keep the Directors decoupled.


(4) **Designer authoring complexity.** A single Director's pacing graph is already non-trivial; multiple Directors each with their own graphs (combat pacing, music pacing, narrative pacing) is a lot for designers to author and tune. The risk is graph-tuning becoming a dominant cost.


(5) **Cumulative invisibility erosion.** Each individual Director is mostly invisible, but the cumulative effect of multiple Directors all adjusting subtly produces a game that feels uncanny — many small things changing in coordination. Players sense the meta-pattern even when no individual Director is visible.


**A useful framing for engineers**: when adding Directors beyond combat, prefer fewer, more coordinated Directors over many independent ones. A single "experience Director" with multiple output channels (difficulty, music, narrative timing) is easier to design and tune than four separate Directors. The single-Director architecture also gives a unified place for cross-domain resolution.


The deeper design point: the Director pattern's success in combat has led to enthusiasm for applying it everywhere, sometimes in places where the design intent doesn't actually need real-time modulation. Static music can be fine; static tutorials can be fine; static narrative pacing is the norm in most great games. The Director pattern is the right tool for "the design intent benefits from real-time adaptation"; engineers should ask whether that's true for each domain before applying the pattern.


## Chapter Summary


The **AI Director** is a runtime supervisor that observes the player's current state and modulates game-level decisions (spawn rates, enemy compositions, item drops, pacing) to keep the player in a target experience band. It operates at the experience layer rather than the in-fiction layer; it is not an NPC. The Director must be **invisible** — players who notice the Director game it, undermining the design intent.


The Director's **three knobs** are spawn rate, spawn density, and resource drop rate. The **three player signals** are recent damage taken, time since last threat, and resource state. The signals combine into a **stress score**; the Director compares the score to a designer-authored **pacing graph** (a curve of stress over session time) and adjusts the knobs to bring actual stress toward target.


The chapter's worked example is an **original wave-based space-station shooter** (not Left 4 Dead). The Director adjusts wave timing, density, drop rates, enemy types, and spawn positions based on the stress delta. Combined with smoothed stress responses, asymmetric adjustment speeds (relax slowly, push quickly), and varied relaxation types, the Director shapes 20-minute sessions toward the designer's pacing intent.


The **invisible-Director design rule** is achieved through several discipline patterns: detectable patterns avoided via randomization and variety; sudden changes avoided via gradient adjustments; contradictions with player perception avoided via weighting toward player-perceived stress; telegraphed moves avoided via subtle asymmetric adjustments. True invisibility is impossible against dedicated players who reverse-engineer eventually; the target is invisibility for typical players in typical sessions.


**Left 4 Dead's AI Director** (Valve, 2008; Michael Booth's GDC talks) is the canonical citation. The L4D Director observes player position, health, ammo, and stress; modulates infected spawns and pacing; remains invisible enough that most players have memorable sessions without consciously noticing the Director. The pattern has been widely emulated: **Resident Evil 4**, **The Last of Us**, **Alien: Isolation** (with horror-specific tension modulation), **Dead Cells**, **Hades**, many MMO raid encounters, and many roguelike-likes.


The Director pattern is **selectively applied**. It's most valuable when the design intent is "every player gets a personalized experience within designer bounds." For mastery-of-fixed-challenges games (Mario, traditional platformers) or competitive PvP, Directors are inappropriate.


Expanding the Director's domain beyond difficulty (narrative beats, music dynamics, tutorial timing, companion behavior) introduces new design problems: cross-system conflicts, multiple invisibility constraints, state coordination, designer-authoring complexity, cumulative invisibility erosion. The recommended architecture is **fewer, more coordinated Directors** rather than many independent ones.


Chapter 22 closes the book with **ML in shipped games as of 2026**: an honest survey of what's actually working, what's still research, what's marketing. The Guard Captain shipped using patterns from Layers I-IV; that's how 99% of shipped game AI is built. Chapter 22 closes by surveying the remaining 1% where ML has genuinely arrived and where it hasn't, with the §0 fact-checkable red line applied as hard as anywhere in the book.


## Further reading


- Michael Booth, "Replayability in Left 4 Dead," GDC 2009 + "The AI Systems of Left 4 Dead," various Valve dev posts — the canonical AI Director references.
- Left 4 Dead and Left 4 Dead 2 developer commentary (in-game) — Valve's own framing of the Director's design intent and tuning choices.
- Creative Assembly Alien: Isolation dev talks — the Director-like Alien-tension modulation system.
- Capcom Resident Evil 4 post-mortems — early Director-style enemy and ammo modulation.


---

© Socratopia — socratopia.app← PreviousProcedural Content Generation as Design-Time AINext →ML in Shipped Games as of 2026•*The Director's iron rule is 「if players notice it, it's broken」 — and it only fits designs aiming for personalized experience, not mastery-of-fixed-challenges games like Mario. Next chapter: an honest survey of what ML has actually shipped by 2026.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 22: ML in Shipped Games as of 2026


The Guard Captain shipped using patterns from Layers I-IV. That's how 99% of shipped NPC AI is built. This chapter is about the other 1%.


We have made one consistent argument across twenty-one chapters: **patterns over learning**. Reactive systems, behavior trees, planners, utility AI, decision tables, steering, boids, formations, tactical position queries, Directors. None of them are machine learning. Together they produce essentially all the believable NPC behavior in shipped commercial games.


So why does this chapter exist? Because ML is no longer hypothetical for shipped game AI. As of 2026, several specific applications have crossed the threshold from research into commercial use. Not many, and the bar of "shipped in a mainstream commercial game" remains high, but enough that an honest survey is warranted. This chapter is the survey.


The §0 fact-checkable red line applies as hard as anywhere in the book. Every claim about specific shipped games is sourced to public dev disclosures, papers, or official communications. Where the popular narrative outruns the public record, we say so. Where something is currently research rather than shipped, we say that too. Hype is the dominant noise in this domain; this chapter tries to filter it.


By the end you will know what ML has actually shipped in commercial games as of 2026, the three honest reasons to use ML in a game, the four failure modes that have killed real ML-in-games attempts, and a clean view of what's likely to ship over the next decade.


## 22.1 What "ML in games" means


"ML in games" is too broad a phrase to be useful. Let's break it into four distinct applications, each with very different shipped reality.


### Application 1: NPC behavior at runtime


Trained models that determine NPC actions during gameplay. The most-imagined application: NPCs whose combat behavior emerges from reinforcement learning rather than from FSMs or BTs.


**Shipped reality as of 2026**: rare. A handful of cases exist (see §22.3 driving models, §22.5 LLM-driven dialogue). For typical combat NPCs, this has not shipped at scale. The patterns from Layers I-IV produce better-feeling combat AI than current ML alternatives at much lower engineering cost.


### Application 2: Content generation


ML models that generate game content (levels, items, environments, art, sound). The most-shipped form: AI-assisted art and asset creation tools used during development.


**Shipped reality as of 2026**: substantial in dev pipelines, modest in shipped runtime systems. Studios increasingly use ML tools to accelerate art creation, animation, and procedural asset generation; the resulting content is hand-finalized and shipped statically. Runtime content generation using ML is rarer but growing, Hello Games' No Man's Sky has discussed ML-touched generation; some recent indie titles use ML-trained level generators.


### Application 3: Player-side conveniences


ML for player-facing features that aren't about NPCs or content: upscaling (DLSS, FSR), frame generation, anti-cheat, matchmaking, accessibility (auto-aim tuning), churn prediction in live services.


**Shipped reality as of 2026**: ubiquitous. DLSS and FSR ship in many games. Matchmaking is ML-driven in essentially every multiplayer game. Anti-cheat increasingly uses ML for behavioral detection. These are widespread but operationally different from "NPC AI", they're infrastructure-side features, not gameplay AI.


We mention these for completeness but they're not the focus of this chapter. This book is about NPC and gameplay AI; player-side ML is a different conversation.


### Application 4: Dialogue and narrative


LLM-driven NPC dialogue. Generated narrative beats. AI-flavored interactive fiction.


**Shipped reality as of 2026**: emerging. Several titles ship LLM-driven NPC dialogue (see §22.5). The technique is genuinely new for runtime game AI; quality, latency, and design questions remain open. This is the most active area of "ML in shipped games" in 2025-2026.


The rest of the chapter focuses on Applications 1 (NPC behavior), 2 (content generation), and 4 (dialogue). Application 3 is essential but tangential to game AI's traditional concerns.


> ### Pattern vs Problem
>
>
> **The pattern**: "use ML to produce game outcomes the patterns can't."


> **The problem**: most game-AI outcomes the patterns *can* produce, and produce well. ML's value in shipped games comes specifically where the patterns hit walls: human-like driving behavior, varied procedural content at large scale, non-deterministic dialogue. The §22.6 honest reasons are exactly the cases where the pattern alternative is missing or much worse.


## 22.2 The four failure modes


ML-in-games attempts have failed in predictable ways. Knowing them by name reduces the chance of re-walking the same paths.


### Failure 1: Out-of-distribution generalization


The trained model performs well in situations resembling the training data and fails in situations that don't. For NPC combat AI, the training data covers some range of player behaviors; players encountering the shipped NPC do things outside the training distribution, and the NPC's responses become weird. The failure is hard to predict, hard to debug, and hard to fix without retraining.


The pattern alternative (FSM, BT) doesn't have this failure mode: its responses are explicitly authored for every situation the designer considered. The patterns don't fail surprisingly outside their authoring; ML fails surprisingly outside its training.


### Failure 2: Exploit discovery by RL agents


When training reinforcement-learning agents for combat NPCs, the agents tend to discover *game exploits* rather than human-like tactics. They find positions where they can never be hit; they discover that pressing button X 200 times per second always wins; they exploit physics edge cases. The exploits are technically optimal under the reward function but produce NPCs that don't play the game as designed.


Fixes (reward function engineering, training data curation) are expensive. The pattern alternative doesn't have this failure: designers author the NPC's behavior to match the intended play patterns.


### Failure 3: Training cost the studio can't justify


Training a competitive RL agent or LLM model for a specific game can cost millions of dollars in compute. The cost is paid up-front; the benefit is uncertain. Most studios can't justify the spend except for tentpole AAA titles or live-service games with long expected revenue tails.


The pattern alternative ships at a fraction of the cost.


### Failure 4: Debug and authorability


Trained models are opaque. Designers can't open the model and see why it did something; bug fixes require retraining; behavior changes require new training runs. The iteration speed is days or weeks, not minutes (as in BT tuning).


The pattern alternative gives designers per-tick authoring control. The difference is a 10-100× productivity gap during the months of polish where shipped game AI is actually tuned.


### Common Misconception


A common misconception is that "ML will eventually solve game AI." The framing assumes that game AI is a *technical* problem that better algorithms will solve. The problem the patterns solve is mostly a *design* problem: producing believable behavior to a designer's specification at a budget the studio can afford. ML may eventually contribute to this problem in specific domains (and §22.6's three honest reasons identify where), but it doesn't replace the design problem. Studios that adopt ML expecting "no more designers, the AI just learns what to do" produce broken games. The pattern alternative respects that the design intent is the spec; ML applied without respecting this consistently underperforms.


## 22.3 Application 1: shipped NPC behavior (rare exceptions)


The rare cases where ML-trained NPC behavior has shipped commercially.


**Forza's Drivatar lineage** has two distinct technical phases that are easy to conflate. The **original Drivatar** (*Forza Motorsport*, 2005) was a record-and-replay system: it captured each player's racing line and behavior parameters and replayed them against other players, with no learned model. The **modern neural Drivatar** began in *Forza Motorsport 5* (2013, Microsoft Research with Turn 10 Studios) — that's where actual machine learning entered the franchise: per-player models trained on cloud-aggregated driving data, producing opponents that generalize across tracks the original Drivatar pattern couldn't reach. When this chapter cites "Forza Drivatars" as the canonical shipped-ML example, it's the 2013-onward neural version that counts, not the 2005 system. Multiple public talks from Microsoft Research and Turn 10 describe the modern architecture; specifics like "exactly which model architecture" remain partly proprietary; the broad pattern (offline training on human data; runtime inference with deterministic policy) is public.


Why this works: racing has measurable optimality (lap time) that rewards optimal-under-uncertainty behavior. Training data is abundant (players race a lot). Runtime cost is low (model inference, not search). Believability target is "drives like a human" which trained models naturally hit.


**FIFA / EA Sports' player AI** (EA, various titles). EA has discussed ML-flavored techniques in player AI in promotional materials and a small number of conference talks, with the public framing suggesting ML supplements traditional rule-based logic at specific subtasks rather than replacing it. The technical details are largely proprietary; the cite is included for completeness, but the public record does not support strong claims about exactly what ships. Readers who want the harder evidence will find more from Forza than from FIFA.


**Small-studio tactical games**. A handful of small-studio titles have shipped trained models for opponent decision-making in tactical games; public dev disclosures are sparse and no canonical AAA example exists. The shipped quality varies; the niche is small.


**Nothing else mainstream**. As of 2026, "trained NPC combat AI in a shipped AAA action title" is essentially not a thing. Searches for the canonical example return empty. The technology has been used for prototypes and academic demos; the production transition has not happened at scale.


What's *not* shipped (despite being often discussed):


- **OpenAI Five and AlphaStar**: research demos that played Dota 2 and StarCraft II respectively. Neither shipped in a commercial game's runtime. Their lessons informed subsequent research but didn't migrate to shipped titles.
- **"AI Dungeon"-style trained NPC behavior** (Application 4 is where this lives; Application 1 hasn't seen it).
- **Combat-AI replacements**: many startup pitches; few shipped products.


Current status (2026): ML for runtime NPC combat behavior remains research with rare commercial exceptions. The exceptions are domain-specific (racing, sports) where training data is abundant and the optimality target matters.


## 22.4 Application 2: shipped content generation


ML for content generation has more shipped uses than NPC behavior, though most are in dev pipelines rather than runtime systems.


**Hello Games' No Man's Sky** (2016 onward) has discussed ML touches in their procedural generation, particularly for flora and fauna. The runtime generation uses traditional algorithms (Perlin noise, rule-based assembly) primarily; ML contributes to specific aspects of variety and style. The combination is documented in various dev talks.


**AI-assisted art tools in dev pipelines**. Many studios use Stable Diffusion-style tools to generate concept art, texture variations, and reference material during development. The shipped game's art is then hand-finalized; the ML's role is acceleration, not shipping. Public discussion is limited (studios are cautious about ML-art controversies) but the practice is widespread.


**Dwarf Fortress-style emergent narrative**. Some recent procedural games use small ML models to generate emergent narrative elements (NPC backstories, event descriptions, world history). The text is shipped statically per generation seed.


**Spelunky-style level generation with ML scoring**. A few recent roguelikes have used ML-trained scoring functions to evaluate generated levels for fairness and fun. The training data is human playtest sessions; the trained model scores candidate levels and the rule-based generator picks the best.


**ML-assisted procedural music**. Some games use trained models for adaptive music generation, layered with traditional sample-based systems. *AI Dungeon*-style narrative audio is emerging.


What's *not* shipped:


- **Full ML-generated levels in mainstream titles**: training cost and quality consistency haven't crossed the shippability threshold yet.
- **Hand-replacement art for shipped titles**: studios consistently hand-finalize art for shipping; ML contributes to development but not directly to the shipped product (with rare exceptions in specific genres).


Where this stands in 2026: ML for content generation has shipped, mostly in dev pipelines and small parts of procedural systems. Full ML-replaces-PCG-or-hand-art in shipped games remains rare.


## 22.5 Application 4: shipped LLM-driven dialogue


The newest and fastest-moving application. LLM-driven NPC dialogue has crossed from research into commercial use in the 2024-2026 window.


**Suck Up!** (Proxima Enterprises, 2024 onward). A small-studio game where the player attempts to talk their way into NPC houses; each NPC is driven by an LLM that responds to the player's typed (or spoken) input. The game shipped commercially with positive reviews; LLM-driven dialogue is the central mechanic. The studio has been public about the architecture: a per-NPC system prompt encoding the character; an LLM that generates responses; light moderation for safety.


**NVIDIA ACE demos** (NVIDIA, 2023 onward). NVIDIA's ACE (Avatar Cloud Engine) is a technology demonstration of LLM-driven NPC dialogue. Several game developers have built ACE-based demos; commercial shipped products using the full ACE stack are emerging but not yet at AAA scale as of 2026. The technology is real; the commercial productization is in progress.


**Inworld AI and similar middleware** (Inworld AI and similar startups). Several middleware providers offer LLM-driven NPC dialogue as integration packages. A growing number of indie and mid-sized studios are shipping titles using these middleware solutions. The pattern is: middleware provides the LLM-driven dialogue layer; the game integrates with traditional engine systems.


**Convai, Spirit AI, and similar competitors** offer broadly similar capabilities, though each company's specific focus drifts (Spirit AI, for example, historically led with toxicity-moderation tooling before LLM-dialogue middleware became the headline use case). The middleware space is competitive and consolidating rapidly; the *specific* vendor list dates faster than the *pattern* of "LLM dialogue middleware layered on traditional engine systems," which is the durable observation. Treat the company names below as a 2026-snapshot of who's in the space, not as a long-term vendor recommendation.


**The Sims 4 and similar life-simulation games** have experimented with LLM-driven NPC interactions in mods and unofficial extensions. Official integration is being discussed; nothing has shipped in the base game as of 2026 to public knowledge.


What's *not* shipped:


- **LLM-driven NPC combat behavior**: the combination of LLM-driven dialogue with LLM-driven combat actions has been demoed but not shipped at quality. Latency and consistency issues remain.
- **Full procedural conversations replacing voice acting in AAA titles**: voice acting cost is high but the believability target favors hand-authored voice acting; LLM-driven dialogue is in supplement, not replacement, role.
- **Persistent NPC memory across sessions in commercial titles**: technically feasible; design implications are still being worked out.


As of 2026: LLM-driven NPC dialogue has commercially shipped in small-to-mid-sized games; AAA integration is in progress; the design space is being actively explored. This is the most dynamic area of ML-in-games.


## 22.6 Three honest reasons to use ML in a game


After filtering hype and surveying actual shipped uses, the honest reasons to use ML in a game in 2026 reduce to three.


### Reason 1: Offline-trained behavior models for human-like opponents


When the believability target is "behaves like a real human" and human training data is abundant, offline-trained models produce results that pattern-based approaches struggle to match.


Forza's Drivatar is the canonical example. Other domains where this applies: sports games (player AI), competitive games with replays available (combat opponent variety), some strategy games (AI civilizations modeled on human play styles).


**Pattern alternative**: well-tuned FSM/BT-driven AI. The pattern alternative produces competent opponents but rarely the human-quirkiness that trained models capture.


### Reason 2: Content generation tools for the dev team


ML accelerates development without changing the shipped runtime. Concept art generation, asset variation, texture creation, music sketching, dialogue drafting. The dev team uses ML during creation; the shipped product is hand-finalized.


This is the most-shipped ML use category, but it's about dev productivity rather than gameplay AI. Almost every modern studio uses ML for some aspect of development.


**Pattern alternative**: hand-creation. ML doesn't replace; it accelerates.


### Reason 3: LLM-driven dialogue for non-deterministic NPC speech


When the design intent is "the player can talk to NPCs naturally and get varied, in-character responses," LLM-driven dialogue is the only viable production technique. Hand-authoring every possible conversation is intractable at the breadth players expect from natural-language interfaces.


The shipped reality (§22.5) suggests this is the fastest-growing application. The design questions (personality consistency, latency, safety, integration with traditional game systems) remain active.


**Pattern alternative**: branching dialogue trees with hand-authored content. The pattern alternative produces high-quality dialogue at the cost of conversational breadth.


### What's not on this list


**Not on the list**: "Trained ML for runtime NPC combat behavior in typical action games." The cost, debug, and quality issues haven't crossed the threshold. The pattern alternative wins for the vast majority of NPCs.


**Not on the list**: "Trained content generation for full levels in shipped games." Quality consistency hasn't crossed the threshold. Designer-authored constraints + traditional PCG produces better results.


**Not on the list**: "ML-driven world AI for emergent gameplay." Genuinely interesting research; not a shipped commercial technique.


The three reasons that are on the list represent the honest, current frontier. They are domain-specific; they are not a general "ML revolution in game AI."


## 22.7 Looking forward: what's likely to ship in the next decade


Speculation with appropriate humility. The author's view, not a prediction.


**Likely**: LLM-driven dialogue will continue to expand. Within five years, expect AAA titles with substantial LLM-driven NPC dialogue at scale. The quality bar will be high; integration with traditional voice acting and design systems will be sophisticated; the pattern of "LLM dialogue layered on top of BT-and-blackboard NPC AI" will become standard.


**Likely**: ML-assisted content generation will become standard in dev pipelines. By 2030, expect most AAA studios to use ML tools for concept art, texture variation, and asset draft generation as routinely as they use Photoshop today.


**Uncertain**: ML for runtime NPC combat behavior. The pattern alternative (BT + blackboard + GOAP + TPQ) is strong and improving. ML's path to displacement requires either dramatic cost reductions in training, dramatic improvements in debug tooling, or a new category of behavior the patterns can't produce. Possible in the 2030s; unlikely sooner.


**Uncertain**: ML-driven persistent NPC personalities across sessions. The design implications are still being worked out; the technical capability exists. Whether commercial games will adopt this depends on whether the design questions get good answers.


**Unlikely**: "AGI-style" NPCs that exhibit general intelligence. Not because it's technically impossible eventually, but because the design intent of most games doesn't reward AGI-level NPCs. The Guard Captain doesn't need to reason about the meaning of life; he needs to patrol the east wing believably. AGI-NPC research is fascinating but its product-market fit for games is unclear.


**Unlikely**: ML replacing the design role. The design intent is the spec; engineers and designers translate it into systems. ML may automate translation in some cases but doesn't generate the spec. As long as games are designed products with intent, designers will be central. ML supplements; it doesn't replace.


## 22.8 What Shipped Games Actually Do


The summary of this chapter is itself a "what shipped games actually do" survey. The specific citations:


**Forza's Drivatars** (Microsoft Research / Turn 10, 2005 onward, *Forza Motorsport* franchise). The most-established ML-in-games application; multiple public talks from MS Research and Turn 10. Offline-trained per-player driving models; runtime deterministic inference.


**No Man's Sky's ML-touched generation** (Hello Games, 2016 onward). Some ML in the procedural generation pipeline; traditional algorithms primarily. Various dev talks describe the architecture.


**Suck Up!**, Proxima Enterprises' 2024 title. Commercially-shipped game with LLM-driven NPC dialogue as central mechanic. Studio has been public about the architecture.


**NVIDIA ACE technology demonstrations** (NVIDIA, 2023 onward). Technology stack for LLM-driven NPC avatars; commercial productization in progress.


**Inworld AI and similar middleware** (various startups). LLM-driven dialogue middleware shipping in growing number of indie and mid-sized games.


**EA Sports FIFA** has discussed limited ML use in player AI; specifics are proprietary.


**Various indie and academic experiments** continue to push the boundaries.


The pattern across these: ML is *additive* to traditional game AI, not replacement. Forza's Drivatars sit alongside traditional race-AI subsystems. Suck Up!'s LLM-driven dialogue layers over traditional engine systems. No Man's Sky's ML touches augment traditional procedural generation. The pattern of "ML for specific domains where it shines; traditional patterns for everything else" is the shipped reality.


The 99/1 framing from the chapter's opening is a rhetorical estimate, not a measured ratio — nobody has tallied "what fraction of shipped NPC AI uses ML" across the industry, and the number would depend heavily on what counts as ML (does ambient anti-cheat? matchmaking? a single neural-network leaf?). The framing's intent is the rough direction, not the precise number: the patterns covered in Layers I-IV are the foundation of essentially all shipped NPC AI today, and ML adds specific capabilities in specific domains. Read "99/1" as "the vast majority / a small but growing minority" and the chapter's argument stands.


## 22.9 Exercises


### Concept Check


**Q1.** Distinguish the four applications of "ML in games" introduced in §22.1, and identify which is most actively growing as of 2026.


Hint
The four are NPC behavior at runtime, content generation, player-side conveniences, and dialogue/narrative.


**Answer:** (1) **NPC behavior at runtime**, trained models determining NPC actions during gameplay (rare in shipped commercial games; exceptions are racing-game driving models and some sports-game player AI). (2) **Content generation**, ML for generating levels, items, environments, art (substantial in dev pipelines; modest in shipped runtime systems). (3) **Player-side conveniences**, ML for upscaling (DLSS, FSR), frame generation, anti-cheat, matchmaking, accessibility (ubiquitous but operationally different from gameplay AI). (4) **Dialogue and narrative**, LLM-driven NPC dialogue and generated narrative (emerging; *Suck Up!*, NVIDIA ACE demos, Inworld AI middleware).


The most actively growing application as of 2026 is **dialogue and narrative (Application 4)**. The 2024-2026 window has seen LLM-driven NPC dialogue cross from research demos into commercially shipped games (Suck Up!), middleware availability (Inworld AI, Convai, others), and AAA integration in progress (NVIDIA ACE). The technical capability exists; the design questions (personality consistency, latency, integration with engine systems) are being actively explored; commercial adoption is accelerating. The other applications continue at slower paces.


**Q2.** Name the four failure modes of ML-in-games attempts and explain why the pattern alternative (FSM, BT) doesn't suffer them.


Hint
See §22.2.


**Answer:** (1) **Out-of-distribution generalization**, trained models fail in situations not represented in training data; the pattern alternative explicitly authors responses for every situation the designer considered, so it doesn't fail surprisingly outside authoring. (2) **Exploit discovery by RL agents**, RL agents tend to find game exploits rather than human-like tactics; the pattern alternative is authored to match intended play patterns, not optimal play. (3) **Training cost**, training competitive RL or LLM models costs millions of dollars; the pattern alternative ships at a fraction of the cost with predictable engineering effort. (4) **Debug and authorability**, trained models are opaque (bug fixes require retraining; iteration in days/weeks); the pattern alternative gives designers per-tick control with minutes-of-iteration speeds.


The pattern alternative succeeds where ML struggles because the patterns are *aligned with the design problem*: designers author intent; the patterns execute the intent. ML produces *emergent* behavior that may not align with intent and may not be controllable by designers. For games where the design intent is the spec (which is most games), the patterns are structurally better matched to the problem.


**Q3.** What are the three honest reasons to use ML in a game in 2026, and what makes them honest (as opposed to hype)?


Hint
See §22.6.


**Answer:** (1) **Offline-trained behavior models for human-like opponents**, when the believability target is "behaves like a real human" and abundant human training data exists. Forza's Drivatars are canonical. (2) **Content generation tools for the dev team**, ML accelerates development without changing shipped runtime; concept art, texture variation, dialogue drafting. Almost every studio uses ML for some aspect of development. (3) **LLM-driven dialogue for non-deterministic NPC speech**, when the design intent is natural-language NPC interaction with varied responses, hand-authoring is intractable; LLM is the only viable production technique.


These are honest reasons (as opposed to hype) because: (a) each identifies a specific domain where ML solves a problem the pattern alternative *can't solve well*, not just one where ML is technically applicable; (b) shipped commercial examples exist for each, demonstrating the techniques work at production quality; (c) the cost-benefit balance favors ML in these domains specifically; (d) the patterns covered in Layers I-IV produce better outcomes for everything else. Hype-driven reasons typically claim general ML superiority across many domains; the honest reasons specify exactly where ML wins and where it doesn't.


### Application Problems


**Q1.** *ML applicability assessment.* For each of the following game features, decide whether ML is the right tool and justify the choice. (a) NPCs in a fantasy RPG that should react believably to a wide variety of player conversation inputs. (b) Combat AI for a competitive online tactical shooter where players will play for thousands of hours. (c) Procedural fantasy creature design for a creature-collector game where players expect huge variety. (d) The opponent AI in a chess engine.


Hint
Apply the three honest reasons + four failure modes filter.


**Answer:**


(a) **NPC conversation in fantasy RPG: YES, ML is right.** This matches Reason 3 (LLM-driven dialogue). The design intent (varied, natural-language responses) is intractable to hand-author at the breadth players expect. LLM-driven dialogue with per-NPC system prompts is the canonical approach (matching Suck Up! and Inworld AI middleware). The limitations (latency, personality consistency, safety moderation) are known and have engineering responses. The pattern alternative (branching dialogue trees) produces higher individual quality but can't cover the breadth.


(b) **Combat AI for competitive tactical shooter: NO, patterns are right.** This matches the §22.3 caveats: trained NPC combat AI hasn't shipped at scale for typical action games. The reasons: out-of-distribution generalization (players' creative tactics produce weird responses); exploit discovery (RL agents find unintended dominant strategies); debug and authorability (designers can't tune ML for specific tactical balance changes). For a *competitive* shooter where players will play thousands of hours, the patterns (BT + GOAP + TPQ + steering) produce predictable, debuggable, balanceable AI. ML would introduce unpredictability that's net-negative for competitive design.


(c) **Procedural fantasy creature design: PARTIAL, ML in dev pipeline, traditional generation at runtime.** ML for creature design (concept art, texture variations, sound generation) shines as a development accelerator (Reason 2). The shipped runtime should probably use traditional procedural generation (Chapter 20's PCG techniques) with ML-assisted asset libraries. Pure runtime ML generation hasn't shown shippable consistency for assets players keep; pre-generated ML assets paired with rule-based assembly is the canonical pattern. The §22.4 status applies: ML in dev pipelines is widely shipped; full runtime ML generation is uncommon.


(d) **Chess engine opponent AI: COMPLICATED, depends on the design intent.** If the design intent is "strongest possible play," ML-driven chess engines (AlphaZero-style) are dominant since 2017 and ship in some commercial engines. If the design intent is "human-like play at adjustable strength" (the more common commercial game design), traditional Stockfish-style search engines with strength tuning ship at higher quality and lower cost. Most commercial chess game opponents use the traditional approach; the ML approach is the choice for "AI strongest engine" niches like Lichess's strongest AI tier or competitive engine research. Note this is a case where the "pattern alternative" (minimax + alpha-beta + heuristics) has been *partially* displaced by ML in a specific niche (top engine strength); the displacement matched the believability target shift (from "feels like a strong human" to "is as strong as possible").


The deeper lesson across (a)-(d): the ML-or-pattern decision depends on (i) the design intent — what believability target are you hitting, (ii) the existence of training data — does the data exist to train an ML model well, (iii) the value of debuggability — does the design require designer-authored control, and (iv) the cost-benefit balance — is the engineering and training cost justified by the quality improvement over patterns. The three honest reasons capture domains where these factors all align in ML's favor; the rest of game AI sits in pattern territory.


**Q2.** *Architecture decision.* Suppose you're designing a stealth game's guard NPCs. The design lead wants to "use modern AI" to make them feel smart. Propose a layered architecture that uses patterns from Layers I-IV at the core but allows ML to contribute in specific places. Justify each layer's choice.


Hint
Use the Guard Captain's architecture as the baseline; identify which subsystems could benefit from ML and which should stay pattern-based.


**Answer:**


**Proposed architecture** (extending the Guard Captain's Hybrid A from Chapter 10):


```
Top-level: BT supervisor (pattern, unchanged from Chapter 8)
├── Combat subtree
│   ├── GOAP planner (pattern, Chapter 11)
│   ├── TPQ for cover/ambush/retreat (pattern, Chapter 19)
│   └── Steering and formation (pattern, Chapters 16-18)
├── Investigate subtree (pattern)
├── Patrol subtree (pattern)
└── DIALOGUE subtree (NEW: LLM-driven)
    ├── Condition: player approaches and initiates conversation
    ├── Action: LLM-driven response generation (ML)
    └── Action: speak the response with TTS or voice samples
```


**Layer-by-layer justification:**


(1) **Top-level BT supervisor: pattern.** Reason: design needs explicit priority control over guard behaviors; designers must be able to tune "investigate before alarm; alarm before pursuit; etc." BT gives this control with debuggability. ML alternatives don't provide this control without major regression in iteration speed.


(2) **Combat GOAP / TPQ / steering: pattern.** Reason: combat behavior must be predictable enough for the player to plan against (stealth game's design intent requires learnable AI). Pattern-based approaches give the predictability; ML would introduce unpredictability that hurts the design.


(3) **Investigate / patrol subtrees: pattern.** Reason: standard guard behavior that the Layers I-IV patterns handle well. No design value in ML.


(4) **Dialogue subtree: ML (LLM-driven).** Reason: matches §22.6 Reason 3. Stealth games sometimes have guards who can be talked past, bribed, or distracted via conversation; LLM-driven dialogue lets the player attempt natural-language social engineering. The design value is high; the alternatives (branching dialogue trees) can't cover the natural-language breadth. Integration is via a BT leaf that calls the LLM service; the response is constrained by a per-NPC system prompt (encoding the guard's personality, rank, current state) and returned as both text and a "suggested action" the BT can execute.


**Additional ML contributions** in the dev pipeline (per §22.6 Reason 2):


- Concept art for guard visual variations (development only; final art is hand-finalized).
- Voice sample variations for ambient guard mutters (a small ML-generated library of mutters that the patrol BT randomly selects from).
- Playtest analytics: ML to analyze playtest logs and identify common stealth-failure patterns; designers use the analysis to tune perception cones, hearing radii, and patrol patterns.


**What's deliberately not ML:**


- Combat behavior (per the patterns).
- Movement and positioning (per the patterns).
- Squad coordination (per the patterns; the squad coordinator is rule-based).
- Threat classification (per Chapter 13's decision table).


**Justification of the overall architecture**: this layered approach gives the design lead "modern AI" (the LLM-driven dialogue is genuinely cutting-edge and player-visible) while keeping the core gameplay AI on the patterns where they ship reliably. The architecture is shippable in 2026; the LLM integration adds a moderate engineering cost but produces a design-visible feature (talking to guards is novel). The pattern of "patterns at the core, ML at specific player-facing capabilities" is the canonical 2026 hybrid and is what most studios integrating LLM-driven NPCs are converging toward.


The deeper lesson: the design lead's request to "use modern AI" is best satisfied by adding ML where it shines (dialogue), not by replacing patterns where they ship (everything else). The layered architecture lets both contribute; the patterns provide reliability and the ML provides novelty.


### Think Deeper


**Q1.** The chapter argues that 99% of shipped game AI is built from the patterns in Layers I-IV. Will this ratio shift dramatically by 2035? In which direction, and why?


**Discussion:** Likely a modest shift; the patterns aren't going away.


The ratio of 99/1 is approximate; in 2026 it might be more like 97/3 if we include LLM-driven dialogue and various ML touches. By 2035, my best guess (humbly) is 85/15 or 90/10 — significant ML expansion in specific domains but patterns still dominant.


**Reasons the patterns won't be displaced fully:**


(1) **The design problem persists.** Games are designed products with intent; the patterns map cleanly to designer-authored intent. ML's strength is emergent behavior; emergence is sometimes the design intent but more often is not. The pattern alternative will continue to serve the "designer authors intent" use case.


(2) **Debug and iteration speed matter.** Until ML models can be debugged and iterated as quickly as BT priorities or utility curves, the patterns will win for behaviors that require heavy playtest tuning (which is most behaviors).


(3) **Cost asymmetries.** ML training costs millions for AAA-quality models; pattern-authored AI costs the engineer's time. The cost asymmetry will narrow as ML costs drop, but won't disappear within a decade.


(4) **The patterns are good enough.** The Guard Captain we built is genuinely competent. Players believe in him. The marginal value of replacing him with ML is small because the patterns hit the believability target.


**Reasons ML will expand:**


(1) **Dialogue.** LLM-driven dialogue is the clearest new capability ML brings. Within 5-10 years expect 50%+ of AAA games with NPCs that talk to feature significant LLM-driven dialogue. The dialogue-percentage of game AI grows; the combat-percentage stays patterns-based.


(2) **Content generation in dev pipelines.** Continues to expand; eventually most studios use ML routinely.


(3) **Tooling improvements.** ML-driven debug tools (suggesting why an NPC made a decision, identifying playtest issues automatically) will spread. These are ML *helping* the patterns, not replacing them.


(4) **Niche shipped applications.** A few more domains may cross the threshold like racing did. Sports games, strategy games, maybe driving games beyond Forza will see ML expansion. Each domain adds a few percent to the ML side.


**The unlikely big shift:** ML replacing combat AI in typical action games. Could happen if a new technique (currently unknown) solves the debug-and-authorability problem dramatically. Hard to predict; my guess: not within ten years.


**The likely path**: the 99/1 ratio becomes 85/15 across many small wins for ML in specific domains plus dialogue's significant footprint. The patterns remain the foundation; ML adds capabilities in specific places. Both will be necessary engineering skills for 2035-era game AI engineers.


**Q2.** Throughout this book we've argued that game AI is fundamentally about believability targets and designer intent. As LLM-driven NPCs become more capable, the "believability" of NPC dialogue may begin to *exceed* human authoring (an LLM can produce more contextually-rich responses than scripted dialogue trees in many cases). What happens to design intent when the AI is better than the designer at producing the intended experience?


**Discussion:** This is one of the most interesting questions in 2026's game AI landscape, and candidly, we don't fully know yet.


**The traditional framing**: designer intent is the spec; AI translates spec to implementation. When AI is strictly less capable than the designer's vision, the AI is the bottleneck; the designer's role is unambiguous (specify what should happen).


**When AI exceeds the designer**: the designer becomes the *curator* and *constraint-setter* rather than the *author* of every line. The designer says "the guard should feel suspicious of a noble"; the LLM produces dialogue that's more varied and contextually-rich than any human writer could hand-author for every interaction. The design intent is met more fully by the AI than by the human author.


Several plausible models of the designer's evolving role:


**Model 1: Designer as personality architect.** The designer authors the *who* (personality, voice, mannerisms, values); the LLM generates the *what* (specific lines in context). This is essentially what Suck Up!'s design model is. The designer's craft moves from writing lines to specifying personalities.


**Model 2: Designer as story orchestrator.** The designer authors narrative beats, story arcs, key moments; the LLM fills in the dialogue between them. The designer controls the macro-narrative; the LLM produces the micro-dialogue. This pattern is emerging in some AAA design discussions.


**Model 3: Designer as moderator and quality controller.** The designer reviews LLM outputs, flags issues, retrains the model. The designer's role shifts from creator to curator. This model has skeptics (creators don't love curator roles) but may be commercially dominant in the medium term.


**Model 4: Designer as collaborator with the AI.** The designer and the AI work together iteratively; the designer guides; the AI proposes; the designer refines. This is the model that resembles current AI-assisted art workflows. Probably the most likely steady-state.


**What doesn't change**: the design intent still matters. Even when the LLM is more capable than the human writer in specific dimensions (variety, contextual richness), the LLM doesn't produce *intent*. The intent ("the guard should feel suspicious of a noble") is the designer's contribution; the execution is the LLM's. The designer becomes more important, not less, because intent is the rare commodity.


**What changes**: the skills required of designers shift. From "write thousands of lines of dialogue" to "specify personalities and constraints rigorously enough that the LLM produces the right output." This is a different craft and not everyone trained as a dialogue writer will excel at it. Studios will need new design hires with hybrid skills.


**The deeper question**: when the AI is "better than the designer" at some task, the designer's job evolves; it doesn't disappear. The patterns we've covered in this book (FSM, BT, GOAP, etc.) are tools that match certain design problems; LLMs are tools that match other design problems; the designer's craft is choosing tools and specifying intent. That craft persists even as the tools get more capable.


A useful follow-up: the same question applies to other arts. When digital tools made painting "easier," painters didn't disappear; they shifted skills (concept work, art direction, tool mastery). When DAWs made music production "easier," musicians evolved (production, arrangement, sound design). The same evolution is likely in game design with LLM-driven NPCs. The craft persists; the form changes.


## Chapter Summary


**ML in shipped games as of 2026** is selectively applied across four applications: NPC behavior at runtime (rare; racing-game Drivatars are the canonical exception), content generation (substantial in dev pipelines, modest in runtime), player-side conveniences (ubiquitous; DLSS, matchmaking, anti-cheat — operationally different from gameplay AI), and dialogue/narrative (emerging; the fastest-growing area in 2025-2026).


**Four failure modes** have killed real ML-in-games attempts: out-of-distribution generalization, exploit discovery by RL agents, training costs studios can't justify, and debug/authorability gaps. The pattern alternative (FSM, BT) doesn't suffer these because it's authored to match design intent rather than emerging from training.


**Three honest reasons** to use ML in a 2026 game: (1) offline-trained behavior models for human-like opponents (Forza Drivatars); (2) content generation tools for the dev team (ubiquitous in development; not in shipped runtime); (3) LLM-driven dialogue for non-deterministic NPC speech (Suck Up!, NVIDIA ACE, Inworld AI middleware). Each represents a domain where ML solves a problem the patterns can't.


The **99/1 framing** holds: 99% of shipped game AI is built from the patterns covered in Layers I-IV; 1% involves ML in specific domains. The 1% is growing — by 2035, likely 10-15% — but the patterns remain the foundation. ML is *additive* to traditional game AI, not replacement.


**Shipped examples**: Forza Drivatars (Microsoft / Turn 10; offline-trained driving models), Hello Games' No Man's Sky (ML-touched procedural generation), Suck Up! (LLM-driven NPC dialogue as central mechanic), NVIDIA ACE technology demos and emerging commercial integrations, Inworld AI and similar middleware shipping in growing indie and mid-sized titles.


**Looking forward**: LLM-driven dialogue continues to expand (likely AAA scale within 5 years); ML-assisted content generation becomes standard in dev pipelines; ML for runtime NPC combat behavior remains uncertain (likely 2030s if at all); AGI-style NPCs are unlikely because the design intent of most games doesn't reward general intelligence. The pattern-based foundation persists because the design problem (designer authors intent; engineering implements) doesn't change with ML.


The Guard Captain shipped using patterns from Layers I-IV. He patrols, investigates, alerts, coordinates with his squad, takes cover, falls back to tactical positions. He doesn't use machine learning. He represents how 99% of shipped game NPC AI is built — and how it will continue to be built for the foreseeable future. The 1% is interesting and growing; the 99% is the foundation. Both are necessary; the patterns are the starting point. Players who know the patterns can look at any NPC in any game and name the technique. That's the goal this book has been working toward across twenty-two chapters; the Captain's example completes it.


---


**A closing note on what this book set out to do.** Every chapter took one class of AI problem, named the patterns that solve it, and showed how the same NPC behavior could be built with different patterns each with different tradeoffs. Students who finish this book can look at any NPC in any game and say "that's a behavior tree with a blackboard for memory" or "that's GOAP" — and know why each pattern was the right call for that game. The Guard Captain has been the through-line; the patterns have been the subject; the believability targets have been the spec. If you can now design new NPCs by choosing patterns to match design intent, the book has done its job. Welcome to the field.


---


## The whole book, on one page


A single table mapping each chapter to its pattern, the design intent the pattern serves, the typical NPC class that wants it, and a canonical citation. Use this for review; use it as a decision aid when you're picking patterns for a new NPC.


| Ch | Pattern | Design intent it serves | Typical NPC class | Canonical citation |
|---|---|---|---|---|
| 1 | The agent definition + intentional stance | Player attributes intent to code | Any NPC | Dennett, *The Intentional Stance* (1987) |
| 2 | Perceive → Decide → Act loop | Per-tick three-layer architecture | Any NPC | Standard across industry |
| 3 | Believability target + calibration matrix | "Feels right" vs "is right" | Any NPC | Isla GDC 2005 (framed as characters) |
| 4 | Cheating spectrum | Heavy cheats hidden well > thin cheats badly | Any NPC | Orkin 2006 (F.E.A.R. decomposed) |
| 5 | State as the real subject | Continuity makes intelligence | Any NPC | Forbus on Sims AI |
| 6 | Finite state machines + hysteresis | Small mode count, clean transitions | Vendors, civilians, simple combat | Quake monster FSMs |
| 7 | Hierarchical FSMs | Clusters of related substates | RTS units, anim graphs | Statecharts (Harel 1987); StarCraft lineage |
| 8 | Behavior trees | Priority-and-fallback with visual authoring | AAA combat NPCs | Isla GDC 2005 |
| 9 | Blackboards | BT data flow + shared squad knowledge | Anything BT-driven | Unreal docs; Gat 1998 |
| 10 | The six-question diagnostic + Hybrid A | Pick FSM/HFSM/BT/hybrid by NPC properties | Architecture decision | Layered AAA practice |
| 11 | GOAP | Compose action sequences the designer didn't enumerate | F.E.A.R.-style combat | Orkin MIT thesis 2006 |
| 12 | Utility AI | Continuous scoring of many options | Sims, life sim, off-duty selection | Will Wright / Forbus |
| 13 | Decision trees + tables | Designer-tunable classification | Threat classifiers, sports play-callers | Sid Meier (Civ); sports games |
| 14 | MDPs / POMDPs (and why not to ship them) | Restraint | None (mostly) | Sutton &#x26; Barto |
| 15 | Pathfinding + 4 post-path operations | Path → usable movement | Anything that walks | Mononen Recast/Detour |
| 16 | Steering behaviors + AI-animation boundary | Continuous, weight-feeling motion | Anything that walks | Reynolds SIGGRAPH 1987 |
| 17 | Boids (separation, alignment, cohesion) | Multi-agent emergent motion | Squads, crowds, wildlife | Reynolds SIGGRAPH 1987 |
| 18 | Formations (slot-based) | Precise multi-NPC positioning | Squads, RTS units, escorts | RTS lineage; Rabin *Game AI Pro* |
| 19 | Tactical position queries | Spatial decision under intent | Combat NPCs picking cover/ambush/retreat | Isla GDC 2005 |
| 20 | PCG (rule-based, WFC, parameterized noise) | Many levels from one designer | Roguelikes, voxel worlds, 4X maps | Yu *Spelunky*; Mojang; Hello Games |
| 21 | AI Director | Real-time experience pacing | The whole session | Booth (Valve) GDC 2009 |
| 22 | ML in shipped games | Specific domains where the patterns hit walls | Racing AI, LLM dialogue | Forza Drivatars; *Suck Up!* (2024) |


The Guard Captain ships using Layers I-IV (Ch 1-19). The modern layers (Ch 20-22) drop the Captain — different problems, different examples.


---


## Where to read next


The patterns in this book are the foundation. The depth is in the practitioner literature. Honest recommendations for the next book on each subject, with no overlap with what we've already cited heavily:


- **Movement, pathfinding, steering** → Ian Millington, *AI for Games* (3rd ed., CRC Press 2019). The most thorough book-length treatment of the spatial layer. Read after Ch 15-18.
- **Behavior trees and their formal properties** → Michele Colledanchise &#x26; Petter Ögren, *Behavior Trees in Robotics and AI: An Introduction* (CRC Press, 2018). The rigorous academic treatment; complements Ch 8 nicely. Worth reading if you'll be defending architectural choices to skeptical reviewers.
- **Procedural content generation** → Tanya Short &#x26; Tarn Adams (eds.), *Procedural Generation in Game Design* (CRC Press, 2017). Collected practitioner essays; the breadth of PCG approaches not covered in Ch 20.
- **Utility AI in depth** → Dave Mark, *Behavioral Mathematics for Game AI* (Cengage, 2009). The book-length treatment of utility curves, response curves, and consideration-based decision making.
- **Shipped engineering practice** → Steve Rabin (ed.), *Game AI Pro* (multi-volume, free PDFs on contributors' sites). This is the single most-cited source in this book for good reason — hundreds of postmortem-quality chapters on specific shipped systems.
- **Research frontiers (ML in games)** → IEEE Computational Intelligence and Games (CIG) conference proceedings, freely available. The research venue most likely to predict the next decade's shipped techniques.
- **Foundations** — three classics worth reading whole, not just citing: Reynolds 1987 ("Flocks, Herds, and Schools"), Isla 2005 ("Handling Complexity in the Halo 2 AI"), Orkin 2006 ("Three States and a Plan"). Each is short and freely available. Each will shift how you read the rest of the literature.


If you read three of those over the next six months and write one production-quality NPC implementing patterns from Ch 6-19, you'll be ready to ship game AI for any studio that hires for it. The path is well-mapped; this book has been the introductory tour.


## Further reading


- Microsoft Research and Turn 10 dev talks on Forza Drivatars — the canonical shipped-ML-in-NPCs reference; focus on the *Forza Motorsport 5* (2013) and onward versions for the neural-network architecture.
- Noam Brown and Tuomas Sandholm, "Superhuman AI for multiplayer poker" (Science, 2019) — the Pluribus paper.
- Proxima Enterprises dev posts on *Suck Up!* (2024) — LLM-driven NPC dialogue as central mechanic; the studio has been public about the architecture.
- NVIDIA ACE documentation (developer.nvidia.com/ace) — Avatar Cloud Engine technology stack for LLM-driven NPC avatars.
- Inworld AI documentation and integration examples — middleware shipping LLM-driven NPC dialogue in indie and mid-sized games.
- For the broader "where ML meets game AI" topic, the IEEE Computational Intelligence and Games (CIG) conference proceedings are the main academic venue.


---


*© SocraLab. This book is published exclusively on [Socratopia](https://socratopia.app) and is intended for personal learning use only. Reproduction, redistribution, or commercial use of this content — in whole or in part — is prohibited without written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousAdaptive Difficulty, The AI Director Pattern•*Read three foundations — Reynolds 1987, Isla 2005, Orkin 2006 — and within six months ship one production-quality NPC built from Chapter 6-19 patterns. The introductory tour ends here; the path is well-mapped. Walk it.

Download FreeSocratopia · No reading required · No language barrier

---