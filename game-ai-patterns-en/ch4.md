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