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