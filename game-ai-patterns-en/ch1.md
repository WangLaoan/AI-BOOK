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