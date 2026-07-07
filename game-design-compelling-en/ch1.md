# Chapter 1: What Design IS, and What Distinguishes It From Programming, Art, and Audio


A friend hands you a controller and says, "Try this." It is Dark Souls. You walk into a courtyard, an enemy with a sword the size of a refrigerator door notices you, and ninety seconds later you are dead. You try again. You die again. On the fourth attempt you start to learn, the enemy's overhead swing has a wind-up you can read, you can roll through it if you commit, and on the way down you stab once and disengage. You are not enjoying yourself, exactly. You are also unable to put the controller down.


What just happened to you?


The easy answer is that Dark Souls is a video game and video games are entertainment. That answer explains nothing. The interesting question is which specific things about that ninety seconds produced that specific experience, the wanting-to-stop-but-not-stopping, the way the enemy's wind-up began to feel readable, the way your fourth death somehow felt different from your first. Each of those is the result of a decision somebody made. Someone decided that overhead swing's wind-up should be that long. Someone decided that rolling has invulnerability frames. Someone decided that the courtyard places the enemy where you can see him from a distance, so you have time to register him before he registers you. Someone decided that when you die, you respawn at the bonfire you last rested at, instead of at the start of the level.


This book is about those decisions. Not about how to enjoy games, not about how to code them, not about why brains respond to variable rewards. About the decisions. The craft of game design is the craft of seeing the decisions other designers made, choosing decisions for your own games, and recognizing that the choice you make is what produces the felt experience your player has.


## 1.1 Design as a Distinct Discipline


A game team typically has programmers, artists, audio designers, writers, and designers. The first four are sometimes easier to identify because they are defined by an output: programmers ship code, artists ship visuals, audio designers ship sound, writers ship text. The designer's output is harder to name, which is why designers are sometimes thought to do "everything" or "nothing in particular."


Here is the cleanest distinction the book will use. **Design is the practice of choosing among possible decisions about how a game's systems behave and what experiences those systems produce.** The programmer asks "how do I implement this?" The designer asks "what should this be?" The artist asks "what should this look like?" The designer asks "what should this *feel* like to play, and what specific things about the system would produce that feeling?"


This is not a strict division of labor. On small teams, one person often does many of these jobs. On large teams, the boundaries are blurred by lead-programmer-with-strong-design-instincts and director-who-storyboards. But the *kind of thinking* the designer does is distinct: it is decision-thinking, and it is anchored in the felt experience of play.


A worked example: the bonfire in Dark Souls. The programmer implemented the save-and-respawn system, which is a technical question with technical answers. The artist designed how the bonfire looks. The audio designer chose the bonfire's ambient sound. The designer chose that the bonfire would be a save point that also refills your healing flasks and respawns the enemies you have killed. That last clause, *and respawns the enemies you have killed*, is the design decision. It is the one that makes Dark Souls Dark Souls. The programmer could implement a bonfire that does not respawn enemies; that is the same code with one line different. The decision to respawn the enemies is not a technical fact. It is a chosen position on the question "what should resting at a bonfire mean to the player?"


The answer, the designers chose, is: it means the world is fresh again, every enemy in front of you, every patrol resumed. The healing is real, the safety is real, the cost is that the trial is renewed.


### Definition: Game Design


Game design is the practice of choosing among possible decisions about a game's systems and content in order to produce specific player experiences.


Put plainly: the designer's job is to decide what the game is. Not the words on the box. The decisions about what the player does, what the systems do back, what the player can choose between, what the player cannot do, what failure costs, what success looks like. Every one of those is a decision, and the designer is the person whose job is to choose.


### Common Misconception


The most common misconception is that game design is "having ideas for games." Having ideas is the easy part. The hard part is, given an idea, recognizing the hundreds of subordinate decisions the idea forces on you, and choosing each of them deliberately, in a way that supports the central idea instead of accidentally undercutting it.


A student says: "I want to make a game about being a samurai." Fine. Now the questions begin. Is the combat slow and deliberate or fast and acrobatic? Either is "being a samurai." Does the player die in two hits or twenty? Either is "being a samurai." Does failure end the run or just dent your honor score? Either is "being a samurai." Each answer pulls the game in a different direction, and the student who waves them away and says "well, it should be fun" has not yet started designing. The student who says "deliberate, two hits, run ends, because I want the player to feel the weight of every duel" has started designing. Each choice is now defensible, and the game is starting to become a specific game and not a vague genre wish.


## 1.2 The Five Spine Games


This book uses five games as its recurring case studies. They are picked to span genre, scope, era, and design philosophy. You will see them again and again, dissected from different angles. If you have not played them, you do not need to, the book describes them where needed, but playing at least one before you finish the book will deepen everything.


**Dark Souls**, published by FromSoftware in 2011, is the punishment-as-teaching game. Combat is deliberate, failure is costly, and the world is interconnected in a way that turns mastery of geography into a competence the player visibly accumulates. (A historical note worth getting right: the punishment-mastery structure, the "you-died" / "*you died*" failure screen, the costly soul-currency loop, and the design stance of refusing to soften failure were already present in FromSoftware's *Demon's Souls* (2009), which used **Archstones** as the hub-and-respawn checkpoint system and **grasses** — consumable herbs collected from the world or bought from merchants — as healing items. Dark Souls's specific innovations on top of that lineage were the **bonfire** (rest-point that refills healing, respawns enemies, and serves as level checkpoint) and the **estus flask** (a rechargeable healing item tied to the bonfire), plus the interconnected Lordran geometry. When this book treats bonfires and estus flasks as design objects, those are Dark Souls's; when it treats the broader punishment-mastery stance, that goes back to *Demon's Souls*.)


**Stardew Valley**, released in 2016 — the PC version published by Chucklefish; Barone has self-published on platforms since — is the cozy-game indie example. It was made primarily by one person, Eric Barone, working under the name ConcernedApe. There is no failure state in the conventional sense, your farm can fail to thrive, but you do not die and you do not lose. The structure is the seasonal cycle, the heart-level relationships, and the slow accumulation of capability. The game keeps players for hundreds of hours without aggressive escalation.


**Hades** (Supergiant Games, 2020 in its full 1.0 release; in early access from 2018) is the narrative-roguelite synthesis. You die a lot, that is the roguelite part, but every death sends Zagreus back to the House of Hades, where new dialogue advances the story. Failure is plot. You also keep meta-progression upgrades through the Mirror of Night, so the next attempt is meaningfully different.


**Tetris**, designed by Alexey Pajitnov in 1984, is pure mechanical design at its most distilled. Seven tetrominoes, ten columns, the speed gradually increases, and you cannot win, you can only lose less slowly. Tetris will be a Layer I-IV spine in this book. It does not have narrative or agency-of-choice content, so it will be set aside in Layers V and VI in favor of Disco Elysium.


**Disco Elysium** (ZA/UM, 2019) is the Layer V-VI narrative spine. It is a role-playing game in which there is no combat (one optional fight aside). The player's skills are voices in the protagonist's head, and the "decisions" of the game are which voices you let speak loudly. It is genuinely difficult to describe what kind of game it is, which is part of what makes it useful to study.


These five are not a complete catalog. Other games will appear, Hollow Knight, Celeste, Outer Wilds, Inside, Portal, Hades II, Returnal, the Witcher 3, Papers Please, This War of Mine, and many others. But the spine five are the ones that will come back across the layers.


## 1.3 Felt vs Designed


Here is the method the book will use again and again. We will call it Felt-vs-Designed. (The term is the book's own working label for a habit that has been practiced informally by working designers for decades; it is not a citation of any standard framework. We adopt it because the two-column move it names is useful and the field lacked a short label for it.)


The **Felt** column is what the player noticed: how the game felt at a particular moment. "It felt tense." "It felt heavy." "It felt like the enemy could read my movement." The Felt column is honest reportage of the player's experience.


The **Designed** column is the specific decision that produced the felt experience. "The enemy has a wind-up animation longer than the player's roll, so a player who reads the wind-up always wins the trade." "The character moves at 4 meters per second walking and 7 meters per second sprinting, so sprinting has a clear time-cost relationship the player feels." "The combat camera locks onto a target at a fixed distance, so closing the distance has a felt rhythm."


Players, when they describe games, usually live in the Felt column. They say a game is fun, or punishing, or fair, or unfair. These are not designer-vocabulary. They are real and they matter, the player's feeling is the ground truth of whether the design worked, but the player almost never sees the Designed column. They see the result, not the decisions that produced it.


The designer's job is to live in the Designed column while caring about the Felt column. The designer who only cares about the Designed column makes games that are "elegant" but cold. The designer who only cares about the Felt column has nothing but wishes, they want the player to feel a thing but cannot say what specific design choices would produce it.


The companion using this textbook will work with you in exactly this register. It will not just describe Dark Souls, it will ask you what Dark Souls felt like to play, then walk you back to the decisions that produced the feeling.


A worked example. Many players have said Dark Souls combat "feels like a real fight." That is the Felt column. The Designed column includes:


- Attack animations have wind-up frames during which you cannot cancel out, committing to a swing has a cost.
- Your stamina is finite; you cannot infinitely roll out of every threat.
- The enemy's attacks are telegraphed by readable wind-ups that the player has time to recognize once.
- The roll has invulnerability frames so that, *if you commit at the right moment*, the dodge succeeds; if you commit too early or too late, you eat the swing.
- The lock-on camera commits to one target, so a fight against one enemy is a duel and a fight against three is geometrically harder, not just numerically harder.


Each of those is a decision. Each of those could have gone the other way. Combine them, and you get the felt experience of "a real fight." Change any one of them, and the felt experience changes. Remove the wind-up frames, and the fight feels twitchy. Remove the stamina, and the fight feels weightless. Remove the telegraphed enemy wind-ups, and the fight feels unfair. Remove the roll invulnerability, and the player feels they have no answer to anything.


The decisions, in combination, produce the feel.


## 1.4 Counterfactual Analysis


We now meet the second of the book's two signature moves. The first is Felt-vs-Designed. The second is **counterfactual analysis**, asking what would change if a particular design decision had gone the other way.


Counterfactuals make decisions visible. When the design works, players (and reviewers, and even sometimes the designers themselves) treat the design as inevitable: of course this is how Dark Souls works. Counterfactual analysis is the discipline of refusing inevitability. *What if Dark Souls had infinite continues?* That is the same game except for one decision. What would change?


You can probably already feel the answer beginning. Infinite continues, with no cost to dying, would mean failure is meaningless. The player would not learn the route, they would brute-force it. The enemies' wind-ups would not matter as much, because the cost of being hit is much lower if dying costs nothing. The bonfires would lose their meaning, because they would not be the resumption point of a costly trial, they would just be checkpoints in an arcade game. The interconnected geography of Lordran, which currently rewards careful exploration because dying means losing your souls, would just be a level layout.


The whole game starts to come apart under that single change. Which is the point. The design decision "you lose your souls when you die, and you have one chance to retrieve them before the next death takes them permanently" turns out to be the spine of the design. Pull it, and a great many other decisions stop making sense.


A good counterfactual is *close to the original*: close enough to be assessable, far enough to be informative. "What if Dark Souls had been a Japanese RPG with random encounters?" is too far, too many decisions change, you cannot trace what does what. "What if Dark Souls had infinite continues?" is the right scale. Counterfactuals are tests, not stories, the goal is not to imagine the alternative game in detail, but to ask whether the original design *needs* the decision it made.


The counterfactual is, in a way, the Socratic question the book will use most often. We will ask, of every important decision, what would change if it had gone the other way. By the end of the book you should be able to ask this question of any game you play, and the answer should tell you something about why the game works.


### Common Misconception


A confusion to clear up early. People sometimes hear "counterfactual" and think it means "imagining a better game." That is not what we are doing. We are imagining a *different* game produced by changing one decision, and asking what we learn from the difference. The alternative game might be better, worse, or simply different. The counterfactual's job is to show what the original decision was doing.


## 1.5 What This Book Is Not


A short list of things this book is not, because clearing them away helps clarify what it is.


It is **not a how-to-make-a-game** manual. The Layer II chapters (6-10) teach the working designer's process, concepting, prototyping, playtest design, iteration, but those chapters teach the process at a granularity that prepares you to read other designers' work, not at the granularity of "here is which engine to use." The book talks about decisions; the engine you use is a tool question downstream of the decisions.


It is **not a list of "ten rules"** like "be juicy" or "respect the player." Rules are conclusions. The book is about decisions and their consequences. If you want to know whether your game should be juicy, the answer is: that is a decision, and Hades and Tetris made it opposite ways for good reasons in each case. We will get to both.


It is **not a behavioral-psychology book** about why players keep playing. There is a separate Socratopia book on that, B127 *Game Design: The Science of Why You Can't Stop*. That book takes the player-side view: why brains respond to variable rewards, why losing streaks register more than winning streaks, why "almost won" is psychologically distinct from "lost." This book takes the designer-side view: how the designer produces the system that the brain responds to. There is overlap in topic, but the angle is different, when this book touches juice (ch. 11) or failure design (ch. 19) or flow (ch. 18), it is from the designer's craft side. Where you might want the player-side angle, the book will note a "see also B127" pointer.


It is **not an academic survey** of game studies. There is a venerable academic-game-studies literature on play, narrative, and form. This book draws on the same observable phenomena but writes for a working-designer audience. It is the designer's craft, not the literature on the craft.


## 1.6 How to Read This Book


A few practical notes.


The chapters can be read in order, and that is the recommended path. Layer I (chs. 1-5) establishes the vocabulary every later chapter will assume. Layer II (chs. 6-10) is the working-designer process, it can be read independently if you are itching to make a game right now, but it leans lightly on Layer I. Layers III-VI build on each other in ways that make the in-order read easier than skipping around.


Every chapter from chapter 3 onward includes a substantive "What If You Changed This?" segment, a counterfactual analysis of one of the chapter's design decisions. These are not optional sidebars. They are how the chapter teaches.


Exercises matter in this book. They are not review questions. They are invitations to the same kind of designerly thinking the chapter has been doing. The Concept Check exercises verify you know what the chapter said. The Application Problems exercises ask you to apply the chapter's lens to a different game. The Think Deeper exercises pose open counterfactuals to reason through. Every exercise has a worked solution, because the companion that will teach you using this book reads the solutions and uses them to walk you through the reasoning.


A note on the format. From Layer III onward (chapters 11 through 30), every Concept Check question is followed by both a **Short answer** (the one-sentence takeaway) and an **Elaboration** (the longer worked-through reasoning). A human reader skimming the exercises can use the Short answer to check their understanding; the Socratopia companion AI that reads this textbook draws on the Elaboration when guiding a learner through the reasoning. Both forms exist on purpose. In Layers I-II the Concept Check answers are kept as single blocks because the questions are vocabulary-establishment exercises where the takeaway and the reasoning are essentially one thing. The longer Application Problems and Think Deeper sections throughout the book retain their original single-block form, because their value is in the worked example rather than in a takeaway.


By chapter 30, you should be a different reader of games. That is the book's promise. You should be unable to play a game the way you did before, because you will see the decisions, including, sometimes, decisions the designers themselves may not have noticed they were making.


## 1.7 Exercises


### Concept Check


**Q1.** In your own words, what distinguishes the work of a game designer from the work of a programmer on the same team?


Hint
Think about whose question is "how do I implement this?" and whose question is "what should this be?"


**Answer:** The programmer's work is the implementation of a chosen system: given a specification, the programmer produces working code. The designer's work is choosing the specification, choosing what the system should do and what experiences it should produce. The programmer asks "how?"; the designer asks "what?" and "why?" The programmer's deliverable is functioning software; the designer's deliverable is a sequence of decisions about the game's content, rules, and feel. These are different jobs even when one person does both. On a small team where one person wears both hats, the *kind* of thinking they do in the design hat is still distinct from the kind of thinking they do in the code hat. The chapter's bonfire example illustrates the distinction: the programmer can implement a bonfire whether or not it respawns enemies; the decision to respawn the enemies is the designer's, and it is what makes Dark Souls Dark Souls. Crucially, the design decision is not derivable from any technical fact, it is a chosen position on what the game should feel like.


**Q2.** What is the Felt-vs-Designed method, and why is it useful for a student of game design?


Hint
One column captures the player's experience; the other captures the cause of that experience.


**Answer:** Felt-vs-Designed is the method of placing two columns side by side. The Felt column records the player's noticed experience: it felt tense, it felt fair, it felt heavy. The Designed column records the specific design decisions that produced the felt experience: this animation has a long wind-up; this dodge has invulnerability frames; the lock-on camera commits to one target. The method is useful for two reasons. First, it forces you to distinguish your reactions (Felt) from the causes of your reactions (Designed). Players almost always describe games in the Felt column, but designers need to live in the Designed column. Second, it forces specificity. "It felt unfair" by itself is not actionable. "It felt unfair because the enemy's attack arrived without a visible wind-up" tells the designer exactly what to consider changing. Felt-vs-Designed is the bridge between the player's honest reaction to the game and the designer's working list of decisions that could be revisited.


**Q3.** The chapter calls the Dark Souls decision "you lose your souls when you die" *load-bearing*. What does load-bearing mean in this context?


Hint
What other decisions would lose their meaning if this one were changed?


**Answer:** "Load-bearing" means that other design decisions in the game depend on this one for their meaning, the way a load-bearing wall in a building supports the floors above it. Pull such a wall and the structure collapses; pull such a decision and a number of other decisions stop making sense. In Dark Souls, the "you lose your souls on death" decision is structural in exactly this way: it gives weight to many other decisions — the bonfire being the resumption point of a costly trial, the careful exploration of geography to find safe spots and shortcuts, the readable enemy wind-ups mattering because the cost of being hit is real, the choice of whether to push deeper now or rest now. If you removed the souls-loss decision (the counterfactual the chapter walks through), bonfires become arcade checkpoints, exploration becomes navigation, and combat becomes twitch trading. The chapter's point is that this is what counterfactual analysis is for, pulling on a decision to see what else moves with it tells you which decisions are doing structural work for the design.


### Application Problems


**Q1.** Pick a game you have played for at least a few hours. Identify one specific moment from your play that produced a clear felt reaction (frustration, satisfaction, surprise, anything specific). Now make the two columns: what was the Felt reaction, and what is your best guess at the Designed decisions that produced it? You will probably guess imperfectly; that is fine. Name at least three Designed-column candidates.


Hint
Look for components like: animation timing, control inputs, audio cues, camera framing, the cost of failure, the visibility of information. Each is a place a designer made a decision.


**Answer:** A worked example, since your game will differ. A reader who played Hades and reported "the moment when I finally beat Theseus and Asterius felt huge" might break this down as follows. The Felt column: the win felt earned, climactic, and emotionally weighty (not just mechanically satisfying). The Designed column candidates: (1) Theseus and Asterius are gatekeeper bosses at the end of the Elysium chamber, which the designer chose to make the third major biome (so reaching them requires consistent play through two prior biomes, meaning the player has invested 25-40 minutes before the fight, and that investment is what makes the win feel like it cost something). (2) The fight is a two-on-one duel against named, voiced characters with their own banter, which the designer chose to write as adversaries with personality rather than as faceless bosses, so the win is against opponents you have come to know. (3) The arena has a specific architecture (a small, contained colosseum) that prevents kiting, so the win must be by direct engagement. (4) The victory plays a specific musical sting and triggers Theseus's defeat lines, which the designer chose to script with grace rather than humiliation (Theseus is a sore loser, which is funnier and more humanizing than a generic boss collapse). The Felt-vs-Designed cross-check is the work: take the felt reaction (it felt earned, climactic, weighty) and ask which decisions in the Designed column produced each adjective.


This is the kind of analysis the rest of the book will do over and over. Your candidates may be wrong in the specifics, you might guess the wrong wind-up frame, or attribute weight to the music when it is actually the camera, but the *practice* of trying is what trains the lens. Refine across multiple games and your guesses will improve.


**Q2.** A friend says: "Dark Souls is just a hard game; the difficulty is the whole appeal." Why is this an incomplete description of the design? Name at least two decisions Dark Souls makes that would not be entailed by "the game is hard."


Hint
"Hard" is a description of an effect. The decisions that produce it are what we are after, and many "hard" games make those decisions differently.


**Answer:** "Hard" describes an outcome, the player dies a lot, without identifying the decisions that produce it or distinguish Dark Souls from other hard games. Two decisions that are not entailed by "the game is hard":


First, the *checkpoint structure*. Dark Souls puts bonfires at deliberate intervals that are far enough apart to make each section a sustained trial, but close enough that the player can learn the path between them with practice. This is a specific decision. Cuphead, which is also "hard," puts the retry point at the start of each bossfight specifically, so the player reattempts the boss, not the path to it. Celeste, which is also "hard," puts the retry point one screen back, so failure is instant and screen-local. All three games are "hard," and all three make different decisions about how failure interrupts play. Dark Souls's decision is not entailed by hardness; it is a particular shape of hardness.


Second, the *learnability of enemy attacks*. Dark Souls enemy attacks have wind-up frames the player can read, animations that telegraph the attack type, and a recovery period after each attack during which the enemy is exploitable. That is a specific decision: the game is hard, but it is *legible*. Bullet-hell games, also hard, make the opposite decision, the threat is so dense that pattern memorization, not real-time reading, is the player's path. Roguelikes are hard partly through randomness, which is a different kind of hardness again. Dark Souls's legibility is not entailed by hardness; it is a particular choice about *what kind* of hard the game wants to be.


"Hard" is a felt-column description. The Designed column has many decisions that could produce "hard," and Dark Souls picked specific ones that gave the game its character. Saying "Dark Souls is just hard" mistakes the effect for the cause.


### Think Deeper


**Q1.** A design exercise. Imagine a small game in which the player explores an underwater cave with a single oxygen tank. Air depletes slowly while you are moving, faster while you are swimming hard, and refills at scattered surface-bubble pockets. The player can find a treasure at the cave's end, but only by descending past three branching tunnels, only one of which leads to the treasure.


Now design two specific decisions about *what happens when the player runs out of oxygen*. The two decisions should be substantively different from each other, and each should produce a recognizably different felt experience. For each, describe (a) the decision, (b) the felt experience you expect it to produce, and (c) one other decision in the game that would have to change in sympathy if you picked this option.


**Discussion:** This exercise lets you do design work yourself, immediately, without waiting for chapter 6. There is no single correct pair. Here are two possible decisions and the analysis they invite, both of which are defensible:


*Decision A: Running out of oxygen ends the run instantly. You respawn at the cave entrance, having lost any treasure not yet brought to the surface, and the branching tunnels reshuffle.*


The felt experience: each oxygen reading is a calculation against a no-second-chances clock. Players will plan routes conservatively, surface often even when they think the path is right, and remember the branching tunnels' geometry across runs because forgetting costs a full attempt. The game feels like a tense puzzle of risk management.


Sympathetic decision that has to change: the branching tunnels probably should not reshuffle on death. If the player loses everything every time *and* the geometry changes, the game becomes punishingly opaque, the player cannot learn the tunnels because they are never the same twice. If you keep the harsh ending, you probably want consistent geometry so the player can learn. The reshuffle is a roguelike-style decision and pairs uncomfortably with harsh failure unless the rest of the game is built around it.


*Decision B: Running out of oxygen does not kill you, instead, you start losing collected treasure in reverse order until your air refills. If you have no treasure to lose, you take one screen of damage and resurface automatically.*


The felt experience: oxygen is a resource to manage, not a death timer. The player will push deeper, knowing the cost of overreach is treasure rather than restart. The game feels like a series of "can I make it back with all of this, or should I take some of it and ascend now?" decisions, closer to a deck-management game than a survival game.


Sympathetic decision that has to change: the treasure now must be granular and somewhat valued individually, not a single end-of-cave bigger-fish. If the only treasure is the one big treasure at the cave's end, then "losing collected treasure in reverse order" does nothing, because either you have the big treasure or you do not. The decision only matters if treasure is collected gradually along the path. So picking decision B forces a related decision about how treasure is structured in the cave.


This is exactly the analysis the rest of the book will do: every decision is connected to other decisions, and changing one almost always forces another. Counterfactual reasoning is the practice of seeing those connections.


**Q2.** The chapter says the book's promise is that by chapter 30 you will be a different reader of games, that you will see the decisions designers made, including ones they may not have noticed they made. Pick one specific decision in a game you love that you suspect the designer may not have consciously chosen. Explain why you think it was probably default-inherited or unexamined rather than deliberately made. (You may be wrong about the designer's awareness, that is fine. The exercise is to develop the lens.)


**Discussion:** This is an open prompt with many honest answers; you are not expected to know what the designers actually thought. The point is to practice noticing decisions that look so "natural" they could only have been the default. Some examples that often turn out to be more inherited than chosen:


- The default control mapping for jump = A button (or X on PlayStation, or spacebar on keyboard). This is a convention inherited from the platforming genre that almost no designer reconsiders, even when the game is not really a platformer. Sometimes the game would benefit from a different mapping (Death Stranding remaps things deliberately; Octodad makes the controls themselves the joke), but most designers leave the convention alone.
- The default health-bar position in the upper-left corner of the screen. This is a holdover from arcade-era games. Many modern games keep it without examining whether the upper-left is the best place for the player's eye to find the information.
- The default "press X to interact" prompt that appears as a floating icon above interactable objects. This is a convention so deep that even games whose worlds would benefit from less UI clutter often leave the prompts on by default.


You will sometimes pick a decision that turns out to have been very deliberate, and that is informative too, the exercise is to develop the eye for "this looks unexamined" versus "this looks chosen." Over time, you will get better at the distinction. Both kinds of decisions exist in every game, and recognizing which is which is part of seeing designs as designs.


## Chapter Summary


Game design is the practice of choosing among possible decisions about a game's systems in order to produce specific player experiences. It is distinct from programming (which implements specifications) and from art and audio (which produce visual and aural outputs). The designer's deliverable is a sequence of decisions, and on a small team or a solo project, the designer is still doing this distinct kind of work even when also writing the code.


Two methods this book will use over and over were introduced: **Felt-vs-Designed** (separate the player's noticed experience from the design decisions that produced it) and **counterfactual analysis** (ask what would change if a particular decision had gone the other way).


The five spine games, Dark Souls, Stardew Valley, Hades, Tetris, and Disco Elysium, were introduced as the recurring case studies. Each will reappear, dissected from different angles, throughout the book.


The book is not a how-to-make-a-game manual, not a list of design rules, not a behavioral-psychology book about why players keep playing, and not an academic survey. It is the designer's craft of recognizing decisions and choosing among them.


The next chapter introduces the **MDA framework** — Mechanics, Dynamics, Aesthetics — a more formal analytic spine for decomposing any game into its rules, the system-behavior those rules produce, and the felt experience the system delivers. Designers can author Mechanics directly but only indirectly produce Aesthetics, and that gap is the central leverage problem of the craft.

© Socratopia — socratopia.appNext →The MDA Framework, Mechanics into Dynamics into Aesthetics•*Next up is MDA — the book's analytic spine for separating rules, runtime behavior, and felt experience. Want to try the frame on a game you're playing right now before turning the page?

Download FreeSocratopia · No reading required · No language barrier