# Chapter 7: Paper Prototyping, Testing Core Mechanics Before Code


A small confession from working game designers, the kind of confession that lands in postmortems years after a game ships: *we should have paper-prototyped this earlier.* The phrase appears in postmortem after postmortem, almost as a refrain. The team built the digital prototype for six weeks, found a fundamental design problem, threw it out, and went back to paper to figure out the actual design. The six weeks were not wasted, but most of what they learned could have been learned in three days of paper-prototyping that the team did not bother with because they thought paper was beneath them.


This chapter is about paper prototyping: building a card-based, board-based, or pen-and-paper version of your game and playing it with friends, *before any code is written*. The reasons to do this are practical, not nostalgic: paper catches design problems weeks earlier than code can, costs almost nothing, and clarifies which design questions are actually about the rules versus which are about the digital implementation. Most experienced designers paper-prototype their core mechanics before opening an engine.


Paper has limits. It cannot test feel; it cannot test pace; it cannot test the moment-to-moment moment we will talk about in Layer III. What it can test is the *decision skeleton* of the game: whether the player has interesting choices to make in the loop, whether the choices have meaningful consequences, whether the difficulty curve sketches out reasonably, whether the systems interact in ways the designer intended. These are precisely the things that are most expensive to fix in code. Paper lets you fix them when fixing them is cheap.


## 7.1 What Paper Can and Cannot Test


The clearest way to start is to be honest about the medium.


**What paper can test.** The *decisions* the player makes. If the player picks one of three options and the chosen option meaningfully changes what happens next, paper can model this. The *information* the player has and does not have. If hidden information matters (a fog of war, a deck of unknown cards, a die roll), paper models hidden information cleanly with face-down cards or dice. The *consequence structure*: how one decision propagates into the next. If the player wins a fight but takes damage, paper tracks the damage. If the player goes one direction and the world responds, paper handles the response with simple lookup tables.


**What paper cannot test.** *Feel.* Whether the sword swing has the right weight, whether the controls feel responsive, whether the visual feedback lands at the right moment: paper has nothing to say about any of these. *Pace.* Real-time pressure, the rhythm of fast action, the second-by-second flow: paper is turn-based and cannot model real-time pressure usefully. *Production fidelity.* The art, the audio, the polish: paper is dirty. *Most loops shorter than 5 seconds.* If your core loop is 2 seconds long, the friction of moving cards by hand makes paper impractical at that scale.


The implication is that paper prototyping is most useful for games whose core design questions are about the decision structure, not about the feel. Strategy games, deckbuilders, RPG systems, narrative-choice games, and simulation games all paper-prototype well. Pure action games, platformers, rhythm games, and twitch shooters paper-prototype poorly. Most games sit between these poles, and the designer's question is which *parts* of the game can be paper-prototyped (the systems and economies, almost certainly) and which cannot (the combat feel, the controls).


For a game like Hades, the decision skeleton (which Boons to take, which weapon to use, which path through the underworld to try) is paper-prototypable. The combat feel is not. So a Hades-shaped paper prototype tests the Boon-economy and the build-construction loop, not the action of fighting. This is fine and useful: those are precisely the systems where Hades has its design subtlety, and paper-prototyping them surfaces issues that the digital prototype's combat polish would otherwise distract from.


### Definition: Paper Prototyping


A paper prototype is a physical, non-digital approximation of a digital game's decision and consequence structure, built from cards, tokens, dice, boards, or pen-and-paper, and played with at least one other person. Its purpose is to expose design issues in the rules, choices, and consequence flow before any code is written.


Plainly: build the game's bones out of stationery, play it, see what is broken, fix the bones, play again. Open the engine only when the bones are right.


## 7.2 A Worked Example: A Roguelike on Index Cards


The cleanest way to learn paper prototyping is to walk through one. Here is a hypothetical roguelike that a small team might paper-prototype on the way to a digital version. The design exercise is *not* the eventual game; it is the bones the team would use to find out whether the eventual game's seed actually works.


The hypothetical game's seed: *the player explores a dungeon where each room is unknown until entered, choosing routes that trade safety for loot, with permadeath at the end of each run.*


The paper prototype's components:


- A deck of 60 *room cards*, each describing a single room. Most rooms have one or two enemies and a small reward; some rooms have a special encounter (a shop, a shrine, a boss). Some rooms have a higher danger tier (gold-cornered cards) and offer higher rewards.
- A deck of 30 *item cards*, each granting an ability or stat boost (an extra attack, a healing potion, an armor token).
- A small character sheet for the player, tracking HP (a token pool), Gold (paper tally), and Items (cards in hand).
- Index cards as a visible map: when the player enters a room and chooses to continue, the room card stays out; new room cards are drawn for the branches that follow.


The cards themselves can be hand-drawn on index stock in a few minutes. A single item card might look like this:


```
┌─────────────────────┐
│   EMBER DRAUGHT     │
│   ─────────────     │
│   Cost: 1 use       │
│   Effect: heal 4    │
│   HP. If used in a  │
│   shrine room, also │
│   restore 1 lost    │
│   item slot.        │
│                     │
│   [uncommon]        │
└─────────────────────┘
```


The sketch is deliberately ugly. Block letters, a hand-drawn border, a single rule and a single conditional clause. That is enough for a player to read the card, decide whether to use it now or later, and feel the consequence at the table. Spending an hour styling the card with calligraphy and color is exactly the procrastination the chapter warns against later.


The play loop:


1. The player is in their current room. They look at the room card and resolve any encounter: roll dice against the enemy's strength (a simple opposed roll on a d6 plus modifiers), take damage if they lose, deal damage if they win.
2. After resolution, the player sees the two or three possible "doors" from this room. Each door is represented by a face-down card. The player chooses one (or two, if they want to commit to a branching exploration).
3. The chosen door's face-down card is flipped; that is the next room.
4. If the player's HP hits zero, the run ends. If the player reaches the boss room and defeats it, the run is won.


What this paper prototype is testing: the *decision shape* of the room-to-room loop. Is it interesting to look at two face-down doors and have to pick one without information? Does the trade-off between safe paths and risky paths (signaled by the corner colors of the room cards) produce interesting choices? Does the item economy work, or do players hoard items and never use them? Does the difficulty curve feel right as players descend?


What it is *not* testing: how combat feels in real time, how the dungeon looks, what music plays, how the controls respond. Those are out of scope.


Play the prototype with three or four people across an afternoon. Watch what they do. Listen to what they comment on. Take notes on every "wait, what does this card mean?" (signal-clarity problem) and every "I wish I could..." (mechanical gap) and every "oh, this is interesting" (mechanic working).


After the afternoon, you have data. Real data. Not "I imagined this would work." Actual humans played the rules you wrote, and you watched what they did. The data tells you whether the room-economy is too generous, whether the door-choice is interesting or arbitrary, whether the item system needs work, whether the difficulty curve sketches out correctly. You can make changes on paper (literally add a card, remove a card, edit a number) within minutes and play again in the same afternoon.


This is the value of paper prototyping. The cycle time from "I want to try a change" to "we are playing the changed version" is on the order of minutes. In a digital prototype, the same cycle is hours or days. In a shipping codebase, it can be weeks. Paper is fast because it does not require building anything.


## 7.3 The Decision Skeleton


A useful concept: the **decision skeleton** of the game is the set of all decisions the player makes during play, abstracted from how those decisions are presented. The decision skeleton of Hades is: which Boon to take, which weapon to start with, which path through the underworld to take, which mirror upgrades to invest in, which microdecision to make in combat each second. The decision skeleton of Tetris is: where to place each piece. The decision skeleton of Stardew Valley is: how to spend each day, what to plant when, which villager to invest in.


Paper prototyping is fundamentally about testing the decision skeleton. The premise is that if the decision skeleton works (the choices are interesting, the consequences are meaningful, the difficulty curves out), then the digital implementation will work *if* the feel and pace are properly tuned in the digital phase. If the decision skeleton does not work, the digital implementation will not save it.


This is why paper prototyping is so effective: it isolates the variables. The designer is asking, "are the decisions interesting?" without the confounds of "are the controls good?" and "does the art look polished?" The latter questions matter, but they cannot be answered until the former is settled. A game with bad decisions and beautiful art is still a game with bad decisions, and the player will eventually notice.


A consequence: when paper-prototyping, do *not* spend time on visual polish. The cards do not need to look good. They need to be legible enough that players can use them. Beautiful prototype cards are usually a sign that the designer is procrastinating from the harder work of testing the decisions. Ugly prototypes that get played are infinitely better than beautiful prototypes that get refined for another week before play.


The historical example par excellence is Tetris itself. Alexey Pajitnov designed it in 1984 while working at the Computing Center of the Soviet Academy of Sciences, on an Electronika 60 — a Soviet PDP-11 clone whose display was text-mode only, with no graphics and no color. The seven tetrominoes were rendered as bracket characters because the machine could not draw filled blocks; falling pieces were strings of `[ ]` shuffling down a terminal window. The constraint was severe enough that no visual or aesthetic question could even be asked: the only thing left to test was the decision skeleton — where the player places each piece, how the field fills, when the cascade of clears releases. That skeleton turned out to hold the entire design. Everything later (color, sound, the Game Boy port, the music) was polish on a core loop the bracket-character prototype had already proved. It is the cleanest case in the medium's history of testing the core loop before building any polish, and it should be the picture in mind when a designer is tempted to start with the art.


### Common Misconception


One thing paper prototyping is not for: visualizing the game. It is not a *concept art* for the rules. It is for *playing* the rules, with real friction and real choices. A designer who paper-prototypes by writing out the rules in detail without then playing them has missed the technique entirely. The play is what produces the data. A document of rules is not a paper prototype; it is a design document with cards stapled to it. The paper prototype is the play session, and the play session must actually happen, with humans making choices and the designer watching what they do.


## 7.4 Playing the Prototype Honestly


A few practical notes on how to actually run a paper prototype playtest.


**Do not be the only player.** A paper prototype played alone by the designer tells you almost nothing. The designer knows what they intended, and their hands will move accordingly. The point is to see what someone *without* the designer's intent does with the rules. Recruit at least two other people, ideally three or four.


**Do not coach during play.** When a player picks a wrong door (in the sense that the designer thought it was wrong), do not say "are you sure you want to go that way?" The wrong choice is data. Why did the player think that door was the right one? The answer reveals a signal-clarity problem, an information-asymmetry problem, or a genuinely interesting alternative path the designer had not considered. Coaching destroys the data.


**Do tell the player they can ask rules questions.** The distinction between "what does this card mean?" (rules question, fair) and "what should I do?" (strategic question, not fair) matters. Answer the first, deflect the second.


**Take notes during play, not after.** Memory of a play session degrades within hours. A small notebook open during play, capturing "P2 hesitated for 12 seconds before picking door A; said 'I have no idea which one is safer'" is gold. Notes after the session capture only the things that surprised you enough to remember, which is a fraction of what mattered.


**Iterate within the session.** If a clear problem emerges 20 minutes in, stop, edit the rules, play again. The point is to learn, not to finish a complete play-through of a broken design. Three iterations in one afternoon teach more than one complete play-through plus next-week iteration.


**Limit yourself to one design hypothesis per session.** Most paper-prototyping sessions try to test too many things at once. Better to test *one* specific question: "is the door-choice interesting?" or "does the item economy produce hoarding?" or "does the difficulty curve work?" When you have an answer to one question, move to the next session.


## 7.5 What Carries to Digital


After paper prototyping has settled the decision skeleton, the next question is what carries to the digital prototype and what does not.


**What carries cleanly.** The rules. The numbers (though they will need digital re-tuning). The system interactions. The pacing of decisions (though not the speed of action). The information architecture (what the player can see, when, and at what cost).


**What does not carry.** The way the rules feel under your hands. The pace. The visual and audio language. The controls. Each of these will need to be discovered fresh in the digital prototype (chapter 8). A paper-prototyped roguelite that played well across an afternoon will not automatically feel right in real time; the digital prototype needs its own period of finding the feel.


The transition from paper to digital is a moment where many designers stumble. They have a paper prototype that works, and they assume the digital implementation is just a translation. It is not. The digital prototype is a different artifact with different problems, and chapter 8 is about treating it as such.


A useful mid-step: some designers use a tabletop-simulator-style digital tool (Tabletop Simulator, Tabletopia, or a simple web prototype) to bridge between paper and engine. These are essentially digital paper prototypes, played remotely or asynchronously, that share paper's strengths (cheap to iterate, easy to change rules) while removing paper's friction (no physical cards to manage, easier to host distributed playtests). They have their place. They are not, however, a substitute for the digital prototype that tests the feel.


## 7.6 What If You Changed This?


A counterfactual on Hades. Suppose Supergiant had skipped paper-prototyping their Boon-and-weapon system entirely, going straight to a digital prototype of the combat with placeholder Boons.


Mechanically the digital prototype might have worked from day one: Hades's combat feel is one of the things Supergiant does well, and a placeholder Boon set would have let combat be tested early. But the *interesting* part of Hades, the Boon-build construction across a run, would have remained untested by the design until much later, when the digital implementation was mature enough to support real Boon variety.


What would have changed? Probably, the Boon-build's design subtlety would have come later and been less refined. The Boon-economy needs many iterations to get right: how often Boons are offered, how synergies cluster across gods, how many duo-Boons exist and when they appear, how the player's choices propagate through a 30-minute run. Each of these needs many test plays to settle. If those test plays only became possible in late development, the iteration cycles would have been weeks each instead of hours. The Boon system that shipped would have been thinner.


Hades's actual development used a long early-access period — a kind of large-scale digital playtesting with real players, not paper prototyping at all, but serving the related function of cheap iteration on real-world data — to refine the Boon economy. But the design's underlying decision skeleton was likely tested earlier on something approximating paper or a prototype designed for fast iteration on the rules. The result is one of the genre's deepest build-construction loops, and the depth comes from many iterations on the decision-skeleton question, which paper prototyping is uniquely good at supporting.


Now do the same for Stardew Valley. Eric Barone famously developed Stardew Valley as a solo project over several years. The game's depth in its decision systems (crops vs animals, mining vs farming, relationships vs profit, the bundle goals) was refined across that period. Some of that refinement was in-engine: Barone iterated on a working game. But some of the decisions, especially the long-arc ones about how the seasons should interact and how the bundles should structure the year, are decisions whose interactions plausibly required notebook-and-pen sketching before committing them to code, whether or not Barone has described them that way. The economy of "if I plant cauliflower in spring, when will it pay off, and how much energy will it cost across the season?" is the kind of arithmetic that paper handles cleanly and that becomes expensive to retune once the digital game is wired up.


The counterfactual: if Barone had tried to discover all of Stardew Valley's economy purely in-engine, the years of solo development would have been less productive than they were. The hidden infrastructure of designer notebooks, paper spreadsheets, and conceptual paper-prototyping is what made the development tractable for one person.


## 7.7 When Not to Paper-Prototype


A balanced view. Some games and some game-parts should not be paper-prototyped.


**Pure action games.** A game whose seed is "the feeling of moving and shooting at 60 frames per second" has nothing for paper to test. The seed is the feel, and paper cannot test feel. For such a game, the right first step is a quick digital prototype with placeholder art, not a paper prototype that would be testing the wrong question.


**Games where the system interactions are obvious.** Some games have decision skeletons so clear that paper-prototyping would be redundant. A Tetris clone with one mechanical variation can probably be reasoned about on paper without playing; the design space is well-understood. Paper-prototyping a Tetris clone is not wrong, but it is paying a cost (time, friends' goodwill) for information you mostly have.


**Late-stage tuning.** Once a digital prototype is working and the question shifts from "does the decision skeleton hold up?" to "is the seventh Boon's effect tuned correctly?", paper is the wrong tool. Late-stage tuning needs the digital prototype to feel the change, not paper that abstracts the feel away.


**Games whose seed is the audio-visual experience.** Some games (a music game, a visual-novel-leaning narrative game, a horror atmosphere piece) have seeds whose paper-prototypable parts are small. Concept the game, then move to digital, then iterate there.


The general rule: paper-prototype when the design question is about decisions, choices, consequences, and information. Move to digital when the design question is about feel, pace, and audio-visual presentation. Most games need both phases. Some games can skip paper. Few games can skip the digital prototype, which is chapter 8.


## 7.8 Exercises


### Concept Check


**Q1.** What can paper prototyping test, and what can it not test?


Hint
The split is roughly between decisions and feel.


**Answer:** Paper prototyping can test the decision structure of a game: what choices the player makes, what information they have when making them, what consequences each choice produces, how systems interact, and how the difficulty curve sketches out over a play session. It cannot test how the game *feels* under the player's hands, how the pace lands moment to moment, how the visuals and audio shape the experience, or how the controls respond. The split corresponds roughly to the Mechanics layer of MDA (which paper handles well, because rules can be modeled on cards and tokens) and parts of the Aesthetics layer that depend on real-time, audio-visual, or kinesthetic delivery (which paper cannot represent). This means paper is the right tool for testing the design's bones (system economy, choice structure, consequence flow) and the wrong tool for testing the design's flesh (the feel, the pace, the polish). Most digital games benefit from both a paper phase that settles the bones and a digital phase that finds the flesh.


**Q2.** What is a "decision skeleton," and why does paper prototyping focus on it?


Hint
Strip away the presentation. What is left?


**Answer:** The decision skeleton of a game is the set of all decisions the player makes during play, abstracted from how those decisions are presented. The decision skeleton of Hades is the cluster of choices about Boons, weapons, paths, and microdecisions in combat. The decision skeleton of Tetris is the choice of where to place each piece. The decision skeleton of Stardew Valley is the cluster of choices about how to spend each day, what to plant, which villager to invest in. Paper prototyping focuses on the decision skeleton because the skeleton is the structural part of the design: if the decisions are interesting and meaningful and the consequences are real, the digital implementation can be polished to land well; if the decisions are boring, irrelevant, or arbitrary, no polish can save the game. Paper isolates the skeleton from the confounds of feel, art, and pace, letting the designer test "are the decisions interesting?" without the distraction of "do the controls feel good?". The latter question matters but cannot be properly answered until the former is settled.


**Q3.** Why does the chapter warn against the designer being the only player of their paper prototype?


Hint
What does the designer know that the eventual player will not?


**Answer:** Because the designer knows what they intended, and their hands will move accordingly. The designer cannot un-know the design and play it cold. When the designer's hand reaches for a card, it reaches for the card the design *meant* for them to reach for. When the designer interprets a rule, they interpret it the way they wrote it. Neither of those operations is available to the eventual player, who comes to the rules cold. The whole point of paper-prototyping playtests is to surface what happens when a person without the designer's intent encounters the design: what they misread, what they ignore, what they reach for unexpectedly. A designer playing solo bypasses all of this and learns mostly that the design works the way they imagined, which is not useful information. The recommendation is at least two other players (ideally three or four), no coaching during play, and careful notes on every hesitation, mistake, and unexpected choice. The cost of recruiting friends for an afternoon is small; the cost of skipping this step is that the paper prototype is testing the designer's expectations rather than the design.


### Application Problems


**Q1.** Sketch a paper prototype for one of the spine games (Dark Souls, Stardew Valley, Hades, Tetris). Decide what design question the prototype is testing, which components you would need (cards, dice, tokens, board, tally sheet), what the play loop looks like, and what you would consider a successful or unsuccessful result.


Hint
The full game is too big for one prototype. Pick a specific design question.


**Answer:** A worked sketch for paper-prototyping Hades's Boon-economy, on the assumption that combat feel is being handled separately.


Design question: does the choice between two Boons in a "Boon room" produce interesting decisions, and does a run's accumulated Boons form coherent builds across a 30-minute play session?


Components: a deck of about 60 Boon cards, each representing one Boon (with the giving god, the affected attack type, and the numerical effect noted compactly); a small player sheet tracking which Boons the player currently has; a deck of 20 "Room" cards that abstract combat as a simple resolution check (roll a die plus the relevant Boon modifiers, compare to room difficulty); a token pool for HP; a tally for Obol (Hades's in-run currency); a separate small deck of about 12 "Boon offer" cards that prescribe which gods can offer in a given room.


Play loop: (1) Draw a room card. Resolve combat with simple rolls modified by your current Boons. Take HP damage on failed rolls; collect Obol on successful clears. (2) After the room, if the room offered Boons (most do), draw the relevant Boon-offer card; draw three candidate Boons from that god's pool; choose one. (3) Continue to the next room. (4) After 20 rooms (one chamber's worth), end the run, see what build was assembled, and assess whether the build feels coherent.


Successful result: a player plays through 20 rooms in about 30 minutes, hesitates meaningfully on at least 5 Boon choices, ends with a build they can describe in one sentence ("the Aphrodite-Zeus weak-shock build" or "the Athena-Demeter defensive freeze build"), and wants to play again with a different starting weapon to see how the build space changes. Multiple players across multiple runs produce noticeably different builds.


Unsuccessful result: players pick Boons mostly at random because the choices feel equivalent; the build at the end does not feel like a *build*, just a pile of bonuses; runs feel similar to each other. If this is what shows up, the design question is whether the Boon space has enough internal structure (synergies, conflicts, specializations) to produce interesting choices, or whether the offered triples are not well-distributed.


This sketch is paper-prototypable in a long afternoon with three friends. Multiple iterations could refine the offered Boon-pool weights, the synergy structures, the per-god identities. None of this requires touching combat feel, which is a separate problem.


**Q2.** A design exercise. Consider the marine biologist game from chapter 4's discussion (or your own Aphelion Park concept from chapter 6, if you wrote one): a player exploring a coastline and tagging species across a 16-week ranger rotation. (a) Identify one design question that paper prototyping could meaningfully answer. (b) Identify one design question that paper prototyping *cannot* meaningfully answer and that requires the digital prototype. (c) Sketch the paper prototype for the answerable question.


Hint
Decisions go to paper. Feel goes to digital.


**Answer:** (a) An answerable design question for paper: does the structure of "16 weeks, each week with a finite number of useful days, each day with a finite number of useful tasks" produce interesting trade-offs about how to spend time across the rotation? The player has to choose which species to prioritize tagging, which habitats to maintain, which visitors to attend to, and the choices have to add up to something meaningful by week 16. This is a decision-skeleton question and paper handles it well.


(b) An unanswerable-on-paper question: does the daily walk through the park produce the *feeling of attention to a strange place*? This is an aesthetic question about the second-by-second feel of the walking, the visual rendering of the bioluminescent fauna, the audio of the park, the sense of being there. Paper cannot model any of it. The digital prototype is the right tool.


(c) A paper prototype sketch for the answerable question. Components: a 16-week board with a slot for each in-game day (about 7 slots per week, so 112 slots total); a set of "task cards" representing the kinds of tasks the player could do each day (tag species, observe habitat, talk with visitor, repair path); a set of "consequence cards" that resolve weekly: for each unfinished task type, the park's state degrades in specific ways. The player chooses 2 tasks per day from their available task cards. Each task has a cost in player energy (a small token pool that refills overnight) and a benefit in some progress tracker (species log, visitor satisfaction, habitat health). At the end of each week, draw a consequence card, which describes what happened in the park during the week given the player's neglect or attention.


Play loop: 5 minutes per week, 16 weeks per run, about 80 minutes per full run. Successful result: players hesitate on task choices (especially around weeks 3 to 10, when neglect compounds become visible), feel pressure on the time budget without being overwhelmed, and end the rotation having developed a recognizable "ranger style" (more conservation-focused, more visitor-focused, more research-focused) that they can describe.


This sketch is testable in two long afternoons with two or three friends. The result tells the team whether the 16-week structure produces the trade-off pressure the design wants, before any digital implementation is built. If the test fails (the choices feel arbitrary, the consequences feel disconnected, the rotation has no shape), the team has saved themselves months of digital work on a structure that did not work.


**Q3.** A counterfactual exercise. Take a recent game whose paper-prototype history you have no information about. Imagine it had a thorough paper-prototyping phase and identify one specific way that phase might have improved the eventual design. Then imagine it had no paper-prototyping at all and identify one specific way the eventual design might have suffered.


Hint
The question is what paper would have caught and what only digital play would have caught.


**Answer:** Slay the Spire (Mega Crit, 2019) is interesting here as a counterfactual: Mega Crit's publicly documented iteration story runs largely through Early Access player data, not paper. What paper prototyping likely would have caught earlier are the kind of card-on-card interaction problems that only emerge in actual play — interactions a small team would otherwise discover through patches over months of Early Access. Card games are unusually well-suited to paper rounds because the mechanical primitive (a card with text on it) maps directly to a physical artifact.


Imagining no paper-prototyping. Without paper, Slay the Spire's card economy would have had to be discovered entirely in-engine. Each card adjustment requires a build, each test play requires a full run, each iteration cycle is hours instead of minutes. The card pool that shipped, with its careful balance of common cards that work alone and rare cards that enable specific strategies, would have taken much longer to refine, and the refinement would have been less thorough. The game might still be good, but the depth that distinguishes Slay the Spire from competent-but-thinner deck-builders is exactly the depth that paper-style iteration produces best.


The pattern is general. Games whose seeds are systemic and choice-based gain enormously from paper iteration, because the bottleneck on quality is the number of times you can change the rules and see what happens. Paper makes that number much higher.


### Think Deeper


**Q1.** Section 7.7 distinguishes games with systemic seeds (where paper prototyping helps most) from games with feel-based seeds (where it helps least). But some action games have systemic seeds underneath their feel (Hades is action, but its design depth is the Boon-build system). Pick an action game you know and identify whether it has a paper-prototypable seed under its feel, or whether the seed and the feel are inseparable.


**Discussion:** A productive question. A few examples.


Devil May Cry has a feel-based seed: the moment-to-moment combat expressiveness is what the series is about. Underneath, there is a small systemic layer (weapon-switching, style ranking, enemy variety), but most of what makes Devil May Cry Devil May Cry is the kinesthetic experience of the combat. Paper-prototyping the systemic layer would be possible but small, and the actual design depth would be found only in-engine.


Hades, by contrast, has a paper-prototypable seed (the Boon-build construction) running underneath its feel-based seed (combat polish). The two seeds coexist, and Supergiant clearly worked on both. The Boon system's depth is paper-discoverable; the combat feel is in-engine-discoverable. Hades is unusual in having two strong seeds that complement each other; most action games have one or the other.


A game like Super Hexagon has only a feel seed: the entire game is the second-by-second reaction-pattern experience. Paper-prototyping Super Hexagon would test almost nothing useful.


A game like XCOM has only a systemic seed: the combat is turn-based and the design's interest is in the tactical choices. Paper-prototyping XCOM would be highly productive (and likely happened, given Firaxis's iterative process), while the "feel" question is small.


The general lesson: identify whether your design has a systemic seed, a feel seed, or both. Paper-prototype the systemic seed; in-engine-prototype the feel seed; budget accordingly.


**Q2.** A counterfactual at the practice level. Imagine a game-development culture in which paper prototyping was the *only* legitimate prototype, and digital prototyping was considered premature and disreputable. What kinds of games would this culture produce well, and what kinds would it produce poorly?


**Discussion:** A useful thought exercise.


Games produced well in such a culture: strategy games, turn-based RPGs, deckbuilders, simulation games, narrative-choice games, anything whose seed is in the choice structure. The paper-only culture would produce these with great refinement, because the iteration cycle on the choice structure would be tight and the design would benefit from many rounds of human testing.


Games produced poorly: action games of any kind, platformers, rhythm games, music games, atmospheric narrative games whose seed is the audio-visual experience, anything where feel does the structural work. The paper-only culture would produce these clumsily or not at all, because the medium is incapable of testing the seed.


The point is that prototyping medium and game type are correlated. A culture that uses only paper will be biased toward producing certain kinds of games and unable to produce others. The same is true in reverse: a culture that skips paper entirely will be biased toward producing feel-heavy games with thin systemic depth (which is a recognizable pattern in some studios). The mature designer uses both kinds of prototyping in the proportions the design demands.


This is also a useful diagnostic for any individual designer. If you are stuck on a game whose seed is systemic and you have been working in-engine for months without making progress on the system, the answer is probably to go back to paper. Conversely, if you have been working on a feel-based seed in your notebook for months without playing anything, the answer is to put the notebook down and prototype in-engine. The medium needs to match the seed.


## Chapter Summary


Paper prototyping is the practice of building a non-digital approximation of a game's decision and consequence structure and playing it with at least one other person, before any code is written. The medium is fast, cheap, and uniquely good at surfacing problems in the *decision skeleton* of the game (choices, consequences, information, system interactions). The medium cannot test feel, pace, or audio-visual presentation; those wait for the digital prototype.


The hypothetical roguelike on index cards illustrated the practice: build the components, set up a play loop, run it with three or four friends, take careful notes, iterate within the session. Three iterations in one afternoon teach more than one complete play-through plus next-week iteration.


The discipline of playing the prototype honestly includes: do not be the only player, do not coach during play, take notes during not after, iterate within the session, and limit yourself to one design hypothesis per session. Each rule corresponds to a common failure mode in early-career designers.


After paper has settled the decision skeleton, what carries to digital is the rules and the system interactions; what does not carry is the feel, the pace, and the audio-visual language. The transition is a fresh design phase, not a translation.


Not every game benefits equally from paper. Pure action, late-stage tuning, and games whose seeds are audio-visual benefit less. Games with systemic seeds benefit enormously. A mature designer picks the prototyping medium that matches the seed.


Chapter 8 takes up **digital prototyping**: building the first playable build of the game in an engine, with throwaway code and placeholder art, to test the feel and pace that paper could not address. We will see the 80/20 rule of digital prototyping, the distinction between "first playable" as a test versus as a ship, and the discipline of writing code that you mean to throw away.

© Socratopia — socratopia.app← PreviousConcepting, How Game Ideas Become Pitchable DesignsNext →Digital Prototyping, the First Playable and What It Actually Means•*Chapter 8 picks up where paper can't go: feel, pace, audio-visual language. Want to talk through your own seed first and figure out whether it belongs on index cards or straight in an engine?

Download FreeSocratopia · No reading required · No language barrier