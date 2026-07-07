# Chapter 2: The MDA Framework, Mechanics into Dynamics into Aesthetics


In chapter 1 we said the designer's job is to choose decisions that produce experiences. That formulation hides a problem the working designer runs into within their first week of trying. *You cannot author an experience directly.* You can author the rules of the game, and then the rules play out in the player's hands, and the playing produces the experience. The chain has three links, not one. The designer's hands are on the first link. The player's hands are on the third. The middle link, the one where the rules turn into behavior the player sees, is where most design surprises live.


This chapter introduces a small vocabulary for that three-link chain. It comes from a 2004 paper by Robin Hunicke, Marc LeBlanc, and Robert Zubek called "MDA: A Formal Approach to Game Design and Game Research" (presented at the 2004 AAAI Workshop on Challenges in Game AI), which became one of the working game-design field's most-used analytic frames. The paper's own framing is worth keeping in mind: as the authors put it, "from the designer's perspective, the mechanics give rise to dynamic system behavior, which in turn leads to particular aesthetic experiences. From the player's perspective, aesthetics set the tone, which is born out in observable dynamics and eventually, operable mechanics." The same chain, read from both ends. We will use a streamlined version of this frame as the book's analytic spine. Every chapter from here on assumes you have this vocabulary.


## 2.1 Three Layers


Here are the three layers, in working-designer language.


**Mechanics** are the rules. The numbers, the actions the player can take, the way pieces of the system are wired to each other. In Tetris, the mechanics include the seven tetrominoes, the ten-column playing field, the rotation rules, the line-clear rule, and the rule that the falling speed increases over time. In Dark Souls, the mechanics include the stamina cost of attacks, the wind-up frames on swings, the lock-on system, the souls-on-death rule, the bonfire-as-save-point rule. Mechanics are the part of the game you can describe on paper without playing it.


**Dynamics** are what happens when the mechanics meet a player. The runtime behavior of the system. In Tetris, the dynamics include the gradual loss of breathing room as the speed increases, the tension of a tall stack waiting for the long piece you need, the rhythm of clearing lines to buy back room. None of these are stated in the rules. They are what the rules produce in the playing. In Dark Souls, the dynamics include the pattern of approach-and-retreat that careful players adopt, the way enemy patrols force you to commit before you have full information, the tactical importance of doorways and corners. Dynamics emerge when the mechanics run in the presence of a player making decisions.


**Aesthetics** are what the player feels while playing. Not "aesthetics" in the sense of visual style, but in the older sense of *aisthesis*: sensation, what is perceived. Tetris produces aesthetics that include calm-then-anxiety, a sense of control briefly recovered after each line clear, the satisfaction of the long bar (the I-piece) finally arriving when you need it. Dark Souls produces aesthetics that include weight, fear, hard-earned competence, the world's hostility softening as the player's geographic mastery grows. These are the felt experiences. They are what the player came for.


These three layers are nested in their causal direction: Mechanics produce Dynamics produce Aesthetics. The designer's leverage is at the Mechanics layer. The player's experience lives at the Aesthetics layer. Connecting them is the middle layer, Dynamics, which the designer can model but cannot directly write down.


### Definition: Mechanics, Dynamics, Aesthetics


Mechanics are the formal rules of the game, statable independent of any play session. Dynamics are the runtime behavior of those rules in the presence of a player. Aesthetics are the felt player experiences that the dynamics produce.


Said simply: the rules go in at one end, the player plays the rules, and the feelings come out the other end. The designer writes the rules. The player has the feelings. The middle stretch, what the rules do when actually played, is where the surprises live and where the design either earns the feelings it wanted or fails to.


## 2.2 The Designer's Leverage Problem


Here is the consequence of the three-layer structure, and it is the central craft problem of game design.


**A designer can author Mechanics directly, but only produces Aesthetics indirectly through Dynamics.**


You can decide that the roll has 8 invulnerability frames, or that the line clear awards 100 points, or that the player's max HP is 1000. These are mechanical decisions you write down. You cannot, in the same direct way, decide that the player will feel weight in their swings, or feel calm-tipping-to-anxiety as the stack grows, or feel that they have earned their mastery. Those are aesthetic outcomes. They will happen, or fail to happen, only when the mechanics you wrote run through a player.


This is why "I want the player to feel X" is the *start* of design, not the end. The student who says "I want the player to feel powerful" has stated an aesthetic. The designer's question is then: which mechanics, played out as dynamics, would produce that aesthetic? Many candidate answers exist. A weapon that one-shots most enemies might do it (a power-fantasy game). A weapon that requires careful setup and lands devastating finishers might do it (Sekiro). A character with a slow-charging ultimate that, when used, clears the room might do it (Doom). Each of these produces "feeling powerful," but each produces a different *kind* of feeling powerful. The designer's job is to pick the kind, and then choose mechanics that, when played out, will yield it.


This is the leverage problem. The lever is in the Mechanics layer. The thing you want to move is in the Aesthetics layer. The lever's effect on the thing is mediated by Dynamics, which depends on the player, and which you can only partially predict. So you write rules, watch the dynamics play out (in playtesting), see whether the aesthetics actually arrive, and iterate.


## 2.3 The Spine Games Decomposed


Let us put each spine game through the M / D / A decomposition.


**Tetris.** Mechanics: seven tetrominoes, a ten-column field twenty rows deep, a fixed rotation system, line clears when a row fills, gravity that increases with level, game-over when pieces stack out of the top. Dynamics: the slow accumulation of mistakes manifested as gaps in the stack, the tension between clearing now (safe) and waiting for the I-piece to land a four-line "Tetris" (greedy), the way the stack's growing height compresses the player's reaction window. Aesthetics: calm, vigilance, mild panic, brief relief, the desire to play one more game.


**Dark Souls.** Mechanics: stamina-bar combat, attack-with-wind-up animations, lock-on targeting, the bonfire save-and-respawn rule, the souls-on-death rule with one chance to retrieve them, a limited number of estus flask charges, interconnected world geometry, level design with shortcuts that bypass long paths once unlocked. Dynamics: the cautious approach pattern, the route-learning that grows session to session, the risk-management of when to push deeper versus when to bank progress, the geometric mastery that turns a once-hostile area into a familiar route. Aesthetics: weight, dread, the slow-growing sense of *I belong here now*, the satisfaction of a path mastered.


**Stardew Valley.** Mechanics: a four-season cycle of 28 in-game days each, an energy budget per day, crops with growing times tied to seasons, NPC villagers with heart-level relationship tracks, mineable resources, a fishing minigame, a community-center restoration objective with bundle requirements. Dynamics: the daily routine that emerges (water crops, deliver, mine, talk, sleep), the long-arc planning across a season ("I should plant blueberries early because they yield over a longer window"), the relationship-building that becomes habitual, the late-game shift from "what do I need to do?" to "what do I want to do?" Aesthetics: cozy purpose, the slow accumulation of competence and capital, fondness for the villagers, a kind of contentment that is rare in games.


**Hades.** Mechanics: action-roguelite combat with attack, special, cast, dash; randomized rooms; Boons (god-powers offered between rooms) with synergies; the Mirror of Night meta-progression that persists across runs; story dialogue triggered by deaths, returns, and milestone progress. Dynamics: the per-run build that emerges as the player accepts certain Boons and locks in synergies, the room-to-room risk-reward of choosing the next encounter type, the meta-progression that makes early failure feel like investment, the dialogue tree that the player wants to keep harvesting. Aesthetics: the rare combination of "I just lost again" with "and I cannot wait to start the next run," the warmth of returning to a House full of voices, the legible accumulation of capability.


**Disco Elysium.** Mechanics: a CRPG skill system in which skills are personality voices (Logic, Empathy, Volition, etc.); a dialogue tree that branches by skill check; a thought-cabinet mechanic that lets the protagonist internalize an idea over time; very few combat rules (there is one combat-shaped encounter). Dynamics: the build-the-detective dynamic where leveling Logic high produces a Sherlockian voice and leveling Empathy produces a different one; the way skill checks gate or open large branches of investigation; the way thoughts in the cabinet quietly reshape later dialogue. Aesthetics: the disorienting and seductive feeling that the detective's mind is genuinely a coalition of voices; intellectual play of a kind few games attempt; an unusual variety of authorial voices speaking through a single character.


These are not exhaustive. They are sketches meant to show what the decomposition looks like when you do it. You should be able to do it for any game you know. The exercises will ask you to.


### Common Misconception


A natural misreading of MDA is to think of the three layers as descriptions of the same thing at different zoom levels. They are not. They are causally distinct. Mechanics are stipulations. Dynamics are behavior. Aesthetics are perception. A change in Mechanics may or may not change Dynamics, and a change in Dynamics may or may not change Aesthetics. A designer who imagines that tightening some mechanical number will *automatically* tighten the felt experience is committing this misreading. Sometimes the change cascades through and the player feels it. Sometimes the change is invisible at the aesthetic layer because the dynamics absorb it. (For instance, halving a small bonus that almost nobody notices changes Mechanics but does not change Dynamics, and so does not change Aesthetics.) Working with the leverage problem honestly means accepting that the path from your decision to the player's feeling has slack in it.


## 2.4 What If You Changed This?


A counterfactual to make the layers vivid. Consider Tetris.


Mechanics of Tetris are very lean, which is why the example is sharp. Suppose we change one mechanic: we add a fourth pivot rotation rule so that the S- and Z-pieces can be flipped horizontally as well as rotated. The mechanical change is small. What changes downstream?


At the Dynamics layer: the player now has a way out of certain stack configurations that previously trapped them. The S-piece sitting on top of a row with a gap in the wrong place was, in classic Tetris, an event you had to plan around or take damage from. With horizontal flipping, the player has a recovery move available. The dynamics shift: the game becomes a little more forgiving in mid-game stack management. The "panic" dynamic where you accept a sub-optimal placement to avoid worse becomes rarer.


At the Aesthetics layer: the calm-to-panic curve flattens slightly. The Tetris feel of "I am at the edge of recovery" is less acute, because there is a recovery you previously did not have. The game is now somewhat different in feel, even though only one mechanical rule changed. Whether the change is good or bad depends on what you wanted the game to be. If you wanted to soften Tetris for a beginner audience, this change helps. If you wanted to preserve the classic Tetris brutality, this change hurts.


The counterfactual reveals what the original mechanic was doing. The "no horizontal flip" rule was producing the panic-and-recovery dynamic, and therefore the aesthetic of brink-and-relief. Take it away, and the aesthetic shifts. You have just learned something about what mechanical decision was doing aesthetic work.


Run the same exercise on Dark Souls. Suppose we change one mechanic: the rule that you lose your souls on death (and have one chance to retrieve them) becomes "souls persist regardless of death." At Mechanics, one rule changes. At Dynamics, the careful-approach pattern weakens because the cost of dying drops sharply. The risk-management decision of "push deeper or bank now" loses much of its force, because there is no banking pressure anymore. The geometric mastery still happens, but it is now an exploration project rather than a survival project. At Aesthetics, the weight and dread soften considerably. The game is still Dark Souls in surface, but the felt experience has moved meaningfully. The single mechanical decision was doing a lot of aesthetic work.


This is what we will do throughout the book: ask, of every important decision, *what is this mechanic producing at the dynamics layer, and at the aesthetics layer?* The counterfactual is how we find out.


## 2.5 Designing Top-Down vs Bottom-Up


A working consequence of MDA. Designers tend to start from one end or the other.


**Top-down design** starts from an intended aesthetic. "I want the player to feel they have earned every inch of progress." From there, the designer asks: what dynamics would produce that? Probably risk-taking with real cost, sustained focus, route-learning. What mechanics would produce those dynamics? Probably costly failure, deliberate combat, persistent geography. The designer walks down from aesthetic to mechanic, picking candidates at each step, and writes the mechanics that they think will roll up to the aesthetic.


**Bottom-up design** starts from an interesting mechanic. "What if attacks consumed stamina, and stamina recharged slowly?" The designer plays it, watches the dynamics that emerge (a fight rhythm of commit-and-recover, a strategic question of when to attack and when to wait), and asks: what aesthetics is this producing? Probably weight, deliberateness, possibly tension. Is that an aesthetic the designer wants to pursue? If so, the designer adds more mechanics that reinforce it; if not, the designer cuts the mechanic and tries another.


Both are valid. Most experienced designers do both, sometimes within the same project. The mistake is to do only top-down (you will write systems that look right on paper but feel dead in play) or only bottom-up (you will write systems that are interesting in isolation but never add up to a game with a coherent felt experience). MDA gives you the vocabulary to move between the two modes deliberately.


## 2.6 What MDA Cannot Do


A note of honest limitation. MDA is a useful frame, not a magic decoder. The three layers' boundaries are sometimes fuzzy. Is "the lock-on camera commits to one target" a mechanic or a dynamic? It is stated as a rule (a mechanic), but its effect on combat geometry is dynamic. Different practitioners draw the lines slightly differently, and that is fine: MDA is a thinking tool, not a taxonomy with sharp edges.


The framework also says less about narrative-heavy games than about systems-heavy games. Disco Elysium is harder to MDA-decompose than Tetris, because much of its design lives in authored text rather than rules. The three layers still apply, but the Mechanics layer is thinner and the Aesthetics layer is heavily shaped by writing decisions that MDA was not designed to talk about.


Use MDA for what it is good at: clarifying which layer a decision lives at, and asking what one layer's choices produce at the next layer down (or up). When it stops being useful for the question you are asking, set it aside.


## 2.7 Exercises


### Concept Check


**Q1.** In your own words, distinguish Mechanics, Dynamics, and Aesthetics.


Hint
One is the rules, one is the runtime behavior, one is the player's felt experience.


**Answer:** Mechanics are the formal rules of the game, stated independently of any play session. They are what you could write on a piece of paper as "this is how the game works." Examples: the seven tetrominoes, the lock-on rule, the line clear, the souls-on-death rule. Dynamics are what happens when those mechanics meet a player and run. They include the patterns of behavior that emerge, like the cautious approach in Dark Souls, the long-piece-waiting tension in Tetris, the per-run build in Hades. The same mechanics can produce different dynamics with different players, and exploring the space of dynamics is a substantial part of what playtesting reveals. Aesthetics are the felt experiences the dynamics produce in the player: weight, dread, calm-to-panic, cozy purpose. These are what the player came for. The three are causally chained: Mechanics produce Dynamics, Dynamics produce Aesthetics. The designer authors the first layer directly and produces the third layer only indirectly through the second.


**Q2.** Why does the chapter call the relationship between Mechanics and Aesthetics a "leverage problem" for designers?


Hint
Where is the designer's hand? Where is the outcome the designer wants?


**Answer:** The designer's hand is on the Mechanics layer: that is what the designer can directly author. The outcome the designer wants (the felt experience the player has) lives in the Aesthetics layer. Between them is the Dynamics layer, where the mechanics actually play out, mediated by the player's behavior. Changes in Mechanics may or may not propagate cleanly through Dynamics to produce the intended Aesthetics. A mechanical change might be absorbed at the Dynamics layer and never reach the player's experience; conversely, a small mechanical tweak might cascade into a noticeably different feel. The designer has leverage on the Aesthetics layer, but it is indirect: the lever is in one place and the thing being moved is two layers away. This is the central craft problem because it means the designer's plans about what the game will feel like remain hypotheses until the system is played. Playtesting (chapter 9) is what verifies whether the hypothesis held up.


**Q3.** Why does the chapter warn that MDA layers' boundaries are sometimes fuzzy?


Hint
Where do you place "the lock-on camera commits to one target"?


**Answer:** The example given is the lock-on camera. As a stated rule ("when locked on, the camera focuses on a single target until the player breaks the lock"), it is mechanical. But the effect of that rule on the geometry of combat (one-on-one fights feel like duels, fights against two or more become geometrically harder) is dynamic. The same fact can be described at the Mechanics layer (as a rule) and at the Dynamics layer (as a runtime consequence). The boundary is therefore not sharp. The chapter's point is that MDA is a thinking tool rather than a strict taxonomy. The value comes from asking "which layer is this decision living at, and what does it produce at the next layer?" If you spend too much energy debating whether something is "really" Mechanics or "really" Dynamics, you have lost the use of the framework. Treat the layers as functional and accept that the borders are fuzzy.


### Application Problems


**Q1.** Pick one of the four spine games (Dark Souls, Stardew Valley, Hades, Tetris) and describe one mechanic, one dynamic that emerges from it, and one aesthetic that the dynamic produces. The three should be causally chained: the mechanic produces the dynamic which produces the aesthetic. Be specific.


Hint
This is just the M to D to A chain run on one element of one game. Pick a small element and trace it carefully.


**Answer:** A worked example on Hades. Mechanic: the Boon system, in which after each cleared room the player is offered a choice of Boons (god-given powers) from one of several Olympian gods, often with synergy-bearing types (Demeter's Chill stacks combined with Zeus's chain lightning — the *Cold Fusion* duo Boon — and so on). Dynamic: the player begins each run choosing one direction (toward Zeus's lightning chains, or toward Dionysus's poison stacks, or toward Athena's defensive reflects), and then within that direction selects which specific Boons most amplify the build. The choice between two Boons offered after a room becomes a strategic question shaped by what has come before. Across runs, the player's recognition of synergies grows, so the decisions get deeper without the mechanics changing. Aesthetic: the player feels they are *building* a character within a run, even though that character will die at the end. There is a sense of constructive momentum that is unusual in roguelites, where each run often feels disposable. The Boon system is doing a lot of aesthetic work, and that work is mostly done at the Dynamics layer, where the choices the player makes turn into a felt narrative of "this run is the lightning run; next room I should grab the Special boost from Artemis if it shows up."


You can do this for any element of any game you know. The discipline is to be specific at each layer and to make the causal chain explicit.


**Q2.** A game-design colleague says, "I want the player to feel powerful. Therefore I should give the player a one-shot-kill weapon." Use the MDA frame to critique their reasoning. What are they getting right, and what are they missing?


Hint
"Feel powerful" is an aesthetic. "One-shot-kill weapon" is a mechanic. What sits between?


**Answer:** The colleague has identified an aesthetic ("feel powerful") and a candidate mechanic ("one-shot-kill weapon"). The reasoning is incomplete because they have jumped past the Dynamics layer entirely. The right question is: what dynamics does a one-shot-kill weapon produce, and do *those dynamics* produce the aesthetic of feeling powerful?


In some games, the answer is yes. A sniper rifle in a stealth shooter, where the player has worked to set up the angle, produces the dynamic of patient setup followed by decisive resolution, and the aesthetic is power-with-craft. In other games, the answer is no. A one-shot weapon in a game whose other enemies are similarly fragile produces the dynamic of trivial encounters and the aesthetic of *boredom*, not power. A one-shot weapon in a game where every enemy is also one-shot to the player produces the dynamic of twitchy parity and the aesthetic of high-tension fragility, not power. Doom Eternal feels powerful, but not because the player one-shots enemies; it feels powerful because the player has a wide expressive vocabulary of attacks that they orchestrate moment to moment.


The colleague is right that mechanics produce aesthetics. They are wrong to assume that any mechanic with the right *name* will automatically produce the named aesthetic. The Dynamics layer is the test: what does this rule actually produce in play, and does that produce the feeling the designer is targeting? Playtest, observe, iterate.


**Q3.** A design exercise. Sketch the M / D / A decomposition of a small game you imagine: a game in which the player has 60 seconds per round to type as many real English words as possible using only the letters that appear in a randomly drawn 7-letter rack. State 4-5 mechanical rules; describe 2-3 dynamics you expect; and describe the central aesthetic you would hope for.


Hint
Mechanics first. Then close your eyes and imagine someone playing for thirty seconds. What patterns do you see? What is the feeling at the end of the round?


**Answer:** A worked sketch.


Mechanics. (1) Each round draws 7 letters from a weighted bag where common letters appear more often. (2) The player has 60 seconds to type valid English words using only those letters; each letter can be reused. (3) Score per word is letter count squared, so 7-letter words are 49 points and 3-letter words are 9 points. (4) Submitting a word the player already used in this round scores zero. (5) Submitting an invalid word costs 2 seconds.


Dynamics. (1) The player burns through "warmup" short words first (CAT, CAR, AT), accumulating safe-but-modest points, then hunts for longer combinations. The player who jumps straight to long words risks invalid-word penalties and runs out of time. (2) Late in the round, when easy words are exhausted, the player starts trying unusual letter combinations and risks more invalid words for higher scores. (3) The 7-letter pangram is the white whale of each round; if it exists, finding it is a sharp moment of relief.


Aesthetic. The hoped-for feeling is something like "vocabulary stretching." The round produces a brief, bounded creative pressure that is satisfying when it pays off and frustrating when it does not. It is a small game; the aesthetic is small; that is appropriate. The exercise is showing that even the simplest game has three layers, and that thinking about all three at design time helps you predict what the game will feel like when played.


This kind of sketch is how Layer II's prototyping chapters (6-8) will have you working: imagine the mechanics, walk through the dynamics in your head, and predict the aesthetic. Then play the actual prototype and see whether the prediction held.


### Think Deeper


**Q1.** The MDA paper was published in 2004, and two decades later the working game-design field has largely absorbed its vocabulary while also moving past it in some ways. One persistent critique is that MDA describes systems-heavy games well and narrative-heavy games less well. Pick a narrative-heavy game you know (Disco Elysium, Outer Wilds, Inside, The Witcher 3, Hades' narrative thread, anything) and consider: where do the writing decisions sit in the MDA frame? Are they Mechanics? Dynamics? Aesthetics? Something else?


**Discussion:** This is a genuinely open question. Several honest answers exist.


One answer is that writing decisions sit in the Mechanics layer in a broadened sense: the dialogue tree is a structure of rules ("if the player has done X, then this branch unlocks"), the choices the player can make are formal moves in a system, and the system happens to be authored in text rather than in numbers. By this reading, Disco Elysium has very rich Mechanics that include not just skill checks but the entire branching structure of every conversation. The MDA frame then applies as usual: those Mechanics produce Dynamics (the player's investigation pattern, the build-the-detective effect) and those produce Aesthetics (the felt coalition-of-voices, the political-philosophical undertow).


Another answer is that writing decisions sit largely outside MDA. The aesthetic effect of a particular voice-actor performance, the specific word choice of a line of dialogue, the cumulative emotional weight of a sustained tonal register through fifteen hours, none of those are produced by mechanical rules running through a player. They are produced by writing craft, which has its own laws. By this reading, MDA describes the systems half of the game; the writing half needs a different vocabulary, perhaps drawn from prose or screenwriting craft.


A third answer is hybrid: most narrative games have a layer of system (which MDA describes well) and a layer of authored content sitting on top, and the felt aesthetic is the product of both. Hades is a good example: the roguelite system is well-described by MDA, but the felt warmth of the House of Hades comes from Supergiant's writing and casting, which MDA does not have direct vocabulary for.


All three answers are defensible. The point of the exercise is to recognize that MDA is a tool with a domain. Use it where it works; supplement it with other vocabulary where the question outruns the tool.


**Q2.** A counterfactual at the framework level. Suppose MDA had been the *only* analytic frame the field adopted, and no other vocabulary had developed alongside it. What aspects of game design would have been under-discussed in the field? Give one or two examples.


**Discussion:** This is the question of what MDA does *not* see well. A few honest answers:


Production-process design (Layer II of this book, the working-designer practices) is barely touched by MDA. How a designer concepts an idea, paper-prototypes it, runs a playtest, manages iteration cycles, decides when to ship: none of that is rules-becoming-dynamics-becoming-experience. MDA describes the artifact. The process by which the artifact comes to exist is a different subject, and a field that only had MDA would talk about it less than the field actually does.


Audience-context decisions (who is this game for, what genre conventions will they bring, what will they tolerate) are weakly served by MDA. The same mechanic in a game targeted at hardcore Souls fans and the same mechanic in a game targeted at casual mobile players produces different dynamics and aesthetics not because the mechanics differ but because the audience differs. MDA's player layer is treated as essentially uniform, which is an idealization.


Commercial constraints (budget, scope, the live-service question, monetization) are not in MDA at all. Those decisions shape every working designer's daily life, and a field whose only frame was MDA would have impoverished vocabulary for them.


The exercise is to notice that a useful frame is also a constraining frame: by helping you see certain things clearly, MDA also makes other things harder to see. The honest designer keeps multiple frames available and chooses among them by question.


## Chapter Summary


The MDA framework distinguishes three causally chained layers: **Mechanics** (the formal rules), **Dynamics** (the runtime behavior the rules produce in the presence of a player), and **Aesthetics** (the felt experience that emerges). The designer authors Mechanics directly and produces Aesthetics indirectly through Dynamics. This is the central leverage problem of game-design craft.


We decomposed each spine game into a sketch of its three layers. The exercise will become routine throughout the book: any game can be put through MDA, and doing so makes the design decisions visible at the right altitude.


Two working ways to use MDA were noted: top-down design (start from intended Aesthetics, work down to candidate Mechanics) and bottom-up design (start from interesting Mechanics, watch what Aesthetics emerge). Most experienced designers do both, sometimes within one project.


The framework's limits were also noted. The layer boundaries are fuzzy in practice, and narrative-heavy games are harder to MDA-decompose than systems-heavy ones. MDA is a thinking tool, not a strict taxonomy.


We pick up the **core loop** in chapter 3 — the smallest repeating action-feedback cycle the player encounters, typically every 1-10 seconds, and the thing the player actually spends most of their time doing. The core loop sits at the intersection of Mechanics and Dynamics, and identifying it is the first diagnostic a designer should run on any game, including their own.

© Socratopia — socratopia.app← PreviousWhat Design IS, and What Distinguishes It From Programming, Art, and AudioNext →The Core Loop, the Second-by-Second Experience the Player Has•*The chapter ends on the central leverage problem: you author Mechanics directly but only produce Aesthetics through Dynamics. Want to try MDA-decomposing a game you love and see where the gap shows up?

Download FreeSocratopia · No reading required · No language barrier