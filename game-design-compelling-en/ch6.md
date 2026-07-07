# Chapter 6: Concepting, How Game Ideas Become Pitchable Designs


A game idea, on the morning it arrives, looks like a sentence. *I want to make a game about a lighthouse keeper.* Or *I want to make a game where you race trains across continents.* Or *I want to make a game like Stardew Valley but underwater.* That sentence is the start, and most people who have wanted to make a game have stopped there.


The concepting phase of design is the work that turns the sentence into a design. By the end of it, you should have a one-page document that any reader can pick up cold, in five minutes, and come away with a clear sense of (1) what the player will do, second to second; (2) why they will keep doing it; (3) what feeling the game is producing; and (4) why anyone should care. That document is the input to paper prototyping (chapter 7). Until you have it, you do not yet have a designable game; you have an idea that is going to fight you every time you try to make a decision.


This chapter is about how to get from the sentence to the one-pager. It treats concepting as a practice with specific techniques: the elevator pitch as a clarification tool, the one-page design document, killing-darlings discipline, and the seed-versus-surround distinction. Most working designers will do this work many times for ideas they end up cutting before any code is written. The cost of doing concepting badly is months of work on a game that did not deserve them.


This is the first chapter of **Layer II — The Designer's Process**. Layer I gave the vocabulary for *what* designs are (design as a discipline, MDA, the core loop, the mechanics-fantasy-theme triangle, the intent-experience gap). Layer II is the working-designer practice: how a design idea moves from a morning sentence to a shipped game, through concepting, paper prototyping, digital prototyping, playtesting, and iteration. The five Layer II chapters can be read independently of Layer I if you are itching to make a game right now, though each leans lightly on Layer I's vocabulary.


## 6.1 The Sentence and Its Discontents


The starting sentence, the one that arrives in the morning, is doing two things at once. It is naming something the designer wants to make, and it is hiding a thousand decisions the designer has not yet made.


*A game where you race trains across continents* hides: how does the racing actually work? Real-time piloting, or strategic route planning? Single-train or fleet? What is the failure state? Is this an arcade game or a simulation? Are there other players or AI competitors or just the clock? What is the player's goal across many races (a campaign, a leaderboard, a story)? What does the player look at when playing (a top-down map, a cockpit view, a side-scrolling profile)? What does the player do with their hands (steering, switching tracks, managing fuel)? Each of those is a decision, and each one significantly changes what the game becomes.


A designer who jumps from the sentence to making the game without surfacing these decisions will make most of them by default. Default decisions are usually genre conventions inherited from whichever games the designer most recently played. A train-racing idea will, by default, become a side-scrolling arcade game with a fuel meter, because that is what most train games adjacent to the designer's reading have looked like. The default is not always wrong, but it is rarely chosen. A designer who concepts carefully will identify which defaults to confirm and which to break, and the game becomes a specific design rather than a vague genre wish.


The concepting phase is the systematic surfacing of those hidden decisions. The deliverable is not the answer to every question, but a coherent enough set of answers that the next questions (paper prototype, then digital prototype, then playtest) can begin without confusion.


## 6.2 The Elevator Pitch as Clarification


A designer's first concepting technique is also their cheapest: try to say what the game is in one or two sentences, out loud, to a real person.


This is not the elevator pitch of marketing, where you are selling the game. It is the elevator pitch of design, where you are clarifying for yourself what you actually mean. The audience can be a colleague, a partner, a sibling, a stranger on a train; what matters is that the listener is patient enough to ask one or two follow-up questions and not so polite that they fake understanding.


The discipline is to say the sentence and watch what the listener does with it. If they nod and ask a follow-up question that is obvious to you and ambiguous to them, you have just learned where your idea is fuzzy. If they ask a follow-up that surprises you ("oh, like a city builder?"), you have just learned where your sentence has invited an expectation you did not intend. If they ask "wait, what?" and you find yourself adding caveats and qualifications, you have just learned that your sentence does not communicate the game, and the next question is which version of it does.


A case in detail. A designer says: *I want to make a game like Stardew Valley but underwater.* The listener nods and asks: *Cool, so are you farming kelp?* The designer realizes the kelp question is the kind of question they have not answered yet. Is farming the core loop, or is it exploration? Are there NPCs, or is this a more solitary game? The "like Stardew Valley but" framing was hiding a lot of decisions. The designer goes back and tries again: *I want to make a game where you are a marine biologist tagging species in a small underwater valley over a year, with daily small tasks and slow-growing relationships with the few people who live in the harbor town above*. That is a different sentence with different decisions baked in (tagging not farming, biology not subsistence, a small social cast but not Stardew's village). The listener can now ask follow-ups that test those choices.


The elevator pitch is the cheapest playtest you will ever run. You do not need a prototype. You need a willing listener and the discipline to update your sentence based on what you hear.


### Definition: Elevator Pitch (as a Design Tool)


A design-stage elevator pitch is a one- or two-sentence statement of what the game is, used to clarify the designer's own understanding through the act of speaking it to a listener. The listener's responses (confusion, expectation mismatch, surprising follow-up questions) reveal where the design is still vague, ambiguous, or implicitly relying on unstated genre defaults.


Put another way: say your idea out loud to a real person and listen to what they think you said. The gap between what you meant and what they heard is your design's first to-do list.


## 6.3 The One-Page Design Document


When the elevator pitch has been iterated until it lands cleanly with two or three listeners, the next step is the one-page design document. This is the working designer's tool, not a marketing document.


The one-pager has a few standard sections. Different designers vary the format; the substance is roughly stable. A working template:


**1. The pitch.** Two or three sentences. This is the iterated elevator pitch from the previous section. It says what the game is in language anyone can understand.


**2. The core loop.** One paragraph describing what the player does every few seconds in active play. (See chapter 3.) This is the structural part of the document. If the loop is unclear, the whole document is unclear.


**3. The fantasy and theme.** One paragraph naming the player's imagined role and situation (the fantasy) and one or two sentences naming what the game is *about* (the theme). (See chapter 4.) This is where the document checks that the triangle is at least roughly aligned.


**4. The arc.** Three to five sentences describing the overall shape of the player's experience over the game's full length: how the early hours feel, how the middle hours feel, how the late hours feel, and what the player has earned by the end. This is where the document checks that there is a *progression*, not just a loop.


**5. The audience.** One paragraph naming who this game is for, in language specific enough to be useful: "people who played Stardew Valley and want a smaller, more atmospheric variant" is more useful than "people who like indie games." The audience description should be honest about the size of the market and whether the designer is competing with established giants in this audience or finding an under-served corner.


**6. The differentiator.** One or two sentences naming what this game has that nothing else has. Be honest with yourself here. If the differentiator is *nothing in particular, this is just a clean entry in a familiar genre*, then say so; that is a real position and a real strategy, especially for a first project. If the differentiator is something specific (a mechanic, a setting, a tone), name it precisely.


**7. The scope estimate.** Three to five sentences honestly assessing how big the game is. Number of major mechanics. Number of zones or levels. Approximate hours of gameplay. Approximate art budget. This is where the document checks against the iterated practice of *killing darlings* (next section). In our experience, first one-pagers often describe games too big to ship. The scope check forces an honest reckoning.


The one-page constraint is critical. If you cannot fit the design on a page, the design is not yet clear enough to be a one-pager; it is a vague set of intentions plus a thousand undecided things. The exercise of fitting it on a page forces the decisions to be made.


A worked one-pager is in the exercises at the end of this chapter. You should write your own, for any idea you are seriously considering, before you proceed to paper prototyping.


## 6.4 Killing Darlings, Early


The phrase "kill your darlings" comes from prose writing, where it means cutting a beloved sentence or scene because it does not serve the work. In game design, killing darlings means cutting a mechanic, system, or feature that you love because it does not serve the game.


The cheap moment to do this is at the concepting stage, before any work has been done on the darling. The expensive moment is six months in, when the darling has art assets and code support and the team is invested. The brutal fact of game development is that almost every game ships with fewer features than its early one-pager promised, and the cuts that happen late are much more painful and wasteful than the cuts that happen early.


Three characteristic kinds of darling that early concepting should kill:


**The cool-mechanic-that-does-not-fit.** Every designer has a list of mechanics they love and want to use someday. When concepting a new game, the temptation is to slot one of these mechanics in. Sometimes it fits. Often it does not, and the designer was reaching for it because they wanted to use it, not because the game needed it. The test is to ask: would the game be worse without this mechanic? Not "would it be different"; would it be *worse*? If the answer is no, the mechanic is a darling, and the game is better without it.


**The genre-expectation-the-game-does-not-need.** First-time designers concept too many features because they think the genre requires them. A cozy game must have an in-game calendar of festivals because Stardew does, right? A roguelite must let you upgrade between runs because Hades does, right? Genre conventions are inherited decisions (chapter 28 will treat them at length), and many of them are not actually doing structural work for the design. The test is to ask: what does this convention contribute to the *specific* game I am designing? If the answer is "the genre expects it," not "the design needs it," then the convention is a darling worth questioning. Sometimes it stays anyway, with a clear reason. Sometimes it goes.


**The setpiece-with-no-mechanic-attached.** The mountain-climbing chase sequence. The boss fight on top of a moving train. The dialogue scene with the dying mentor. These are scenes the designer can picture in vivid detail and which sound exciting in the pitch. The question is whether the *mechanic* of each setpiece serves the rest of the design. A setpiece whose mechanics are bespoke (built for this one moment and used nowhere else) is enormously expensive and often disposable in retrospect. The discipline is to ask: would this setpiece work using mechanics the player has already learned, or does it require new ones? If it requires new ones, what is the cost of teaching them for one use?


The darlings the designer kills at the concepting stage are paid for by attention and by the brief pain of saying goodbye to an idea they liked. The darlings the designer kills late are paid for in months of wasted work. Choose the cheap kill.


### Common Misconception


Killing darlings is not the same as cutting weak ideas. Weak ideas are easy to cut; everyone agrees they are weak. Darlings are *strong* ideas that the designer loves and that the game does not need. The hard part is recognizing that being a strong, beloved idea is not the same as being non-removable for *this* design. Many darlings would be perfect features of a different game, the one the designer is not actually making. Cut them now; save them for later. Some designers keep an "idea graveyard" file where darlings go to wait for the project that will deserve them.


## 6.5 Seed vs Surround


A useful conceptual distinction at the concepting stage: every game has a **seed** and a **surround**. The seed is the design's irreducible center — the one thing that, if removed, would mean the game is no longer this game. The surround is everything else: the systems that support that center, the content that fills it out, the polish that makes it shine.


Tetris's seed is the falling-tetrominoes-into-a-well loop. Everything else in Tetris is surround. You could change Tetris's visual style, its soundtrack, its level progression, its scoring rules, and it would still be Tetris. Change what the design centers on (make the pieces fall sideways, or use polyominoes other than tetrominoes, or change the well to a non-rectangular shape), and you have a different game (Polyminis, Hexcells, something else).


Dark Souls's seed is harder to name in one sentence; the closest is "deliberate combat with high cost of failure in interconnected geography." Strip that and you have a different game even if you keep the bonfires, the lore, and the art.


Stardew Valley's seed is something like "small daily acts of care accumulating into a year-long inhabitation of a small place." The farming is one expression of this; the relationships are another; both serve that anchoring choice.


The discipline at concepting time is to ask: what is the *one* thing this game is, such that removing it would mean abandoning the project? Everything else is negotiable.


This matters because the surround is the part the designer will spend most of their time on, and the surround is the part the team will most easily get lost in. Knowing the design's center tells you what to defend at all costs and what to cut when the schedule slips. It is what, when the producer says "we have to cut 30 percent of the features," you do not cut. The surround is where the 30 percent comes from.


A first-time designer's most common mistake is to fail to name this center clearly, then end up defending parts of the surround as if they were essential, then ship a game bloated with surround that the central idea never demanded.


## 6.6 What If You Changed This?


A counterfactual at the concepting layer. Imagine Stardew Valley's concepting document had named the seed as "cozy farming" rather than as "small daily acts of care accumulating into year-long inhabitation."


The downstream consequences are visible. With cozy farming as the anchoring choice, the NPC relationships might have been smaller, the village more decorative. The community center and its bundles, which give the small daily acts a cumulative direction toward a meaningful goal, might not have been designed at all. The seasons might have been a backdrop rather than a structural element.


The game would still be recognizably in the cozy-farming space. It would be a perfectly nice cozy-farming game. But it would not be Stardew Valley specifically, because Stardew Valley's specific power comes from the *accumulation* aesthetic that the broader framing produces. Farming alone does not produce that; farming-plus-relationships-plus-seasons-plus-community-center does, and they all came from a center that named the accumulation as the irreducible thing.


This is the value of getting the seed right at concepting time. What the design centers on selects everything downstream. A vague or wrong center produces a game that does many things competently but lacks the force that a sharper one would have provided.


Run a similar counterfactual on Tetris. Imagine the concepting document had named the seed as "puzzle game" rather than as "shapes falling into a well at increasing speed." The first is too broad; "puzzle game" admits a thousand possible designs. The second is specific enough to constrain. Under "puzzle game," the design team would have generated dozens of plausible directions: tile-matching, word-finding, logical deduction, spatial arrangement, all of which are puzzle-game directions and none of which is Tetris. The specific shape of Tetris depends on a specific anchoring.


The general lesson: a vague seed is the same as no seed. It is only useful if it is specific enough to *constrain* the design. If yours admits a hundred different games, it is the wrong one.


## 6.7 The Concepting Anti-Pattern: Endless Concepting


A final warning. The danger of concepting is that it can become a way to avoid making the game.


The concepting phase produces a one-pager. It does not produce a prototype, working code, art, or a playable experience. A designer who is anxious about whether their idea will actually work can hide in concepting for months, refining the one-pager, holding more clarification meetings, producing more documents about the game-as-it-might-be. This is sometimes called *paralysis by perfecting the pitch*, and it is a way to make zero progress while feeling busy.


The fix is to set a hard time budget for concepting. For a small project (one to six months), a few days. For a medium project (six months to two years), a week or two. Beyond that, push to paper prototype even if the concept is not perfect. Paper prototyping (chapter 7) will surface design issues that concepting cannot. Holding the project in concepting because the document is not yet immaculate is a form of fear management, not a form of design.


The signal that you have spent enough time concepting is roughly: the elevator pitch lands cleanly with three listeners, the one-pager fits on a page and reads coherently, the seed is named, and the major darlings have been killed. At that point, stop. Go to paper.


## 6.8 Exercises


### Concept Check


**Q1.** What is the purpose of the design-stage elevator pitch, and how is it different from a marketing elevator pitch?


Hint
Who is the audience, and what are you trying to learn from them?


**Answer:** The design-stage elevator pitch is a one- or two-sentence statement of what the game is, used by the designer to clarify their own understanding through the act of speaking it to a listener. The audience is a real human, often a colleague or partner, who is patient enough to ask follow-up questions. The designer's goal is not to sell the game; it is to learn where the design is fuzzy, where it implies expectations the designer did not intend, and where it relies on unstated genre defaults. The marketing elevator pitch, by contrast, is aimed at a publisher, investor, or potential customer, and its goal is to make the listener want the game. The two pitches use similar surface structure (one or two sentences) but answer different questions: the design pitch asks "what is my game?" and the marketing pitch asks "why should you care?" A useful working practice is to draft the design pitch first; only after the design is clear can the marketing pitch be honest. Most first-time designers conflate the two and end up with sentences that sell a vague idea, which is the worst combination.


**Q2.** What is the difference between the *seed* and the *surround* of a game, and why does naming the seed matter at concepting time?


Hint
One is irreducible; the other supports it.


**Answer:** The seed is the design's irreducible center — what the game is fundamentally about, such that removing it would mean the game is no longer this game. The surround is everything else: the systems that support the center, the content that fills it out, the polish that makes it shine. Tetris's seed is the falling-tetrominoes-into-a-well loop; its scoring, levels, visual presentation, and soundtrack are surround. Stardew Valley's seed is the accumulation of small daily acts of care; its farming, relationships, seasons, and community center are different surrounds that all serve the same center. Naming the seed matters at concepting time because it is what you defend at all costs when scope pressure arrives, and the surround is where you cut. A team that has not named theirs will defend pieces of the surround as if they were essential, often cutting parts that turn out to be structural while keeping parts that the central idea never demanded. The seed is also the test for whether new features should be added: a feature that serves it is a candidate; a feature that does not is a darling, and the test of section 6.4 should be applied. A vague seed (like "puzzle game") admits too many possible designs and provides no constraint; a useful one is specific enough that hundreds of related games would *not* satisfy it.


**Q3.** Why does the chapter warn against "endless concepting"?


Hint
What does concepting produce, and what does it fail to produce?


**Answer:** Because concepting produces documents, not games. The one-pager, the iterated elevator pitch, the seed name, the killed darlings are all valuable, but none of them is a playable experience. A designer who keeps refining the concept can stay busy for months without ever exposing the design to play, and play is the first place where the design's actual problems show up. The instinct to perfect the pitch before prototyping is often a form of fear management: the designer is anxious that the idea will not survive contact with reality and would rather keep it in the safe space of documents. The chapter's recommended fix is a hard time budget on concepting (a few days for a small project, one to two weeks for a medium one) and a forcing function to move to paper prototyping even when the concept is not perfect. Paper prototyping will surface design issues that concepting cannot, and the cost of being wrong on paper is cheap. The signal that concepting has done its job is roughly: the elevator pitch lands cleanly with three listeners, the one-pager fits on a page and reads coherently, the seed is named, and the major darlings have been killed. After that, push to paper.


### Application Problems


**Q1.** Write a one-page design document for an imaginary game of your choice. Use the seven sections described in section 6.3 (pitch, core loop, fantasy and theme, arc, audience, differentiator, scope estimate). Honor the one-page constraint: if it does not fit, the design is not yet clear.


Hint
Start with the elevator pitch. Then the loop. Then check the triangle.


**Answer:** A concrete sample, since your design will differ.


**Project: Aphelion Park**


*Pitch.* A small, contemplative simulation in which you maintain a public park on a moon of a gas giant, balancing the needs of human residents with the strange behavior of native bioluminescent fauna, across a 16-week shift before your rotation home.


*Core loop.* Each in-game day is about 8 real-time minutes. You walk a route through the park, observe what needs doing (a path overgrown, a bench broken, a visitor lingering near a glowing creature, a habitat in distress), choose one or two tasks to do this morning and one or two to do this afternoon, and watch the consequences of your choices the next day. The loop is about 30 to 90 seconds per task, with the day-arc adding cumulative weight.


*Fantasy and theme.* You are a junior park ranger on a 16-week off-world rotation, learning the place. The theme is *attention to a strange place*: the park rewards looking carefully and forgives those who do not look enough, but it is poorer for being overlooked. The triangle is approximately aligned: walking, observing, and choosing are mechanics that enact attention; the ranger fantasy frames the player as someone whose job is attention; the theme of "a strange place rewards attention" emerges from the play.


*Arc.* The first week is orientation, the player overwhelmed by the strangeness. Weeks 2-6 are the slow acquisition of competence: the player begins to recognize patterns, understand the fauna, develop favorite spots. Weeks 7-12 are the middle, where the player is competent and the game becomes about the small choices of how to spend each day. Weeks 13-16 are the wind-down, the player preparing for handoff to the next ranger, the small private grief of leaving a place known. By the end, the player has been changed by the park.


*Audience.* People who liked Stardew Valley's cozy structure but wished for less mechanical density and more atmospheric attention. People who enjoyed Outer Wilds's epistemic exploration and want a smaller, less time-pressured variant. A plausible niche-success range for a small-team atmospheric indie at 20 USD, if the visual and audio direction lands. A more niche audience than Stardew's, deliberately.


*Differentiator.* The 16-week rotation. Most cozy games have no end; Aphelion Park does. The fact that the player will leave the place gives the time spent there a different weight, and most cozy games do not have anywhere to put that weight. The bioluminescent fauna are second: they are designed as *characters* with quiet personalities the player can come to know, but they are not anthropomorphic and the relationship-tracker is hidden.


*Scope.* Three biomes (forest, lake, meadow), six fauna species, four mechanical systems (path maintenance, visitor support, fauna observation, habitat care), about 50 hand-authored visitor characters with brief recurring appearances, no procedural generation. Estimated 18-month development for a 3-person team. Soft scope, allowing for cuts to two biomes if needed.


This document fits on a page (if formatted tightly) and a reader can come to it cold and know what the game is. Most importantly, it commits to specific decisions: the 16-week structure is decided, not a vague "long playtime," and the attention theme is decided, not a vague "cozy." The next step would be paper prototyping the daily walking-and-observation loop to test whether 8 minutes of real-time walking around a park map produces the engagement the design assumes.


**Q2.** A design exercise on killing darlings. Imagine you are working on the Aphelion Park concept above and a junior team member proposes the following addition: a *crafting system* in which the player can collect bioluminescent fungi to make jewelry to sell to visitors for credits the player can then spend on park improvements. Use the chapter's three-darling-test framework and the seed-vs-surround distinction to evaluate whether this should be cut at the concepting stage.


Hint
What is the seed? Does crafting serve it?


**Answer:** Let us walk the test.


First, is the crafting system a cool-mechanic-that-does-not-fit? The mechanic is fine in itself; crafting systems are well-understood and players like them. The question is whether Aphelion Park needs one. The game's center is *attention to a strange place* enacted through observation and choice. Crafting introduces an economic loop (collect, craft, sell, spend) that pulls the player's attention from observation to optimization. The player on a crafting path is no longer attending to the park as a strange place; they are extracting from the park for credits. This is a misalignment: the mechanic does not serve what the design centers on.


Second, is the crafting system a genre-expectation-the-game-does-not-need? Crafting is heavily expected in cozy and farming-adjacent games, and the junior team member may be reaching for it because the genre uses it. But the game's audience description explicitly wants "less mechanical density" than Stardew. Importing Stardew's crafting because the genre uses it is exactly the convention-as-default move the chapter warns against.


Third, is the crafting system a setpiece-with-no-mechanic-attached? Less clearly so; crafting is a recurring system, not a setpiece. But the crafting-jewelry-from-bioluminescent-fungi premise leans hard on a specific visual moment (the glowing jewelry display, the visitor's delighted reaction) that may be the actual attractor for the proposer. If the proposer cares about that moment, ask whether the moment can be served by a different mechanic (a visitor commenting on a glowing flower the player has noticed, say) that does not introduce the whole crafting loop.


Fourth, the irreducibility test: does cutting crafting damage what the design centers on? No. The center is attention-to-strange-place. The game without crafting is more aligned to that center, not less.


Conclusion: the crafting system should be cut at the concepting stage, despite being a reasonable mechanic that some team member loves. The junior team member should be thanked, the idea recorded for a future project that needs an economic loop, and Aphelion Park should proceed without crafting. The conversation should be explicit about *why*: the design selects for attention over extraction, and crafting selects for extraction. Naming this teaches everyone on the team how to make similar decisions in the future without the conversation.


This is what killing-darlings-early looks like in practice. The cost is the brief social friction of saying no to a colleague's idea. The benefit is months of saved work on a system that would not have served the game.


**Q3.** A design exercise. Take any of the four spine games (Dark Souls, Stardew Valley, Hades, Tetris). Write a single sentence that you believe is its seed, then list three pieces of its surround. Justify why the listed seed is the irreducible core and why the surround items, while important, are not.


Hint
The seed test: if you remove the candidate, is the game still recognizably this game?


**Answer:** Hades, in detail.


Seed candidate: *Every death in combat returns Zagreus to a hub where dialogue advances the story.*


Surround items: (1) The Boon system from the Olympian gods; (2) The art and visual direction by Jen Zee; (3) The specific weapons (Stygius the sword, Coronacht the bow, etc.).


Justification. The Boon system is one of Hades's strongest individual mechanics, and it would be a real loss to lose it, but the game would still be Hades without Boons; it would be a leaner Hades with a different per-run construction loop, and the death-as-story spine would be intact. Similarly, the art is iconic and contributes enormously to the game's appeal, but the seed survives a redrawn Hades. The specific weapons could be replaced with a different weapon set, even a single weapon, and the seed still holds: the Pact of Punishment runs that experienced players choose are often single-weapon, single-aspect runs, and the death-as-story loop is preserved. The meta-progression (Mirror of Night upgrades, keepsakes, the slow accumulation of permanent power) is arguably *also* surround on this reading — it deepens the loop but the loop's identity precedes it. Many other parts of Hades, however beloved, are surround.


A different reader might define the seed differently. "The synthesis of action-roguelite combat with character-driven dialogue" is also defensible. The exercise is to pick one and justify it by the irreducibility test, not to find the One True Seed. Working designers often find that naming the seed is a conversation, and reasonable colleagues will draw it differently. Naming a defensible one and arguing for it is the work.


### Think Deeper


**Q1.** Section 6.2 recommends testing elevator pitches on real listeners. But the listeners' reactions are influenced by their own knowledge, biases, and recent media exposure. A listener who just played Stardew Valley last week will read your underwater-Stardew pitch differently from a listener who has never played Stardew. How should a designer interpret listener reactions when listeners are not a representative sample of the eventual audience? Is the technique still useful?


**Discussion:** This is a genuine concern, and it is worth thinking through.


The technique is still useful, but in a specific way. The listener's reactions are useful for clarifying the *internal coherence* of the pitch (does it land as a single idea, or does the listener have to ask three follow-up questions to understand the basic shape?) rather than for predicting the *eventual audience's reception* (does this idea appeal to the kind of person who will buy it?). The pitch test is a tool for catching ambiguity and unstated assumptions, not for market research.


A working compromise is to test the pitch on multiple listeners with different backgrounds. Some who know the relevant genre, some who do not. Some who play heavily, some who play casually. The pattern across listeners is what tells you something useful: if all listeners ask the same follow-up question, the pitch is missing that detail. If different listeners ask different questions, the pitch may have multiple ambiguities or may simply be hitting different listeners' different priors.


The technique becomes less useful (and more dangerous) when used as a proxy for the eventual audience's response. A designer who pitches the underwater-Stardew idea to ten friends and gets enthusiastic responses should not conclude that the audience will buy it; the friends are friends, and their enthusiasm is partly social. Audience-validation is a different practice (alpha tests, wishlist counts, store-page conversion, eventually purchase data) that the elevator-pitch test does not substitute for.


So: yes, the listener-bias problem is real; no, the technique is still useful for what it is designed for; and the boundary between "clarifying the design" and "predicting the audience" must be respected.


**Q2.** A counterfactual exercise. Pick a famous game whose concepting story you know something about (interviews, GDC talks, postmortems). Imagine the concepting phase had been done badly: the seed had been wrongly identified, the elevator pitch had been vague, the darlings had not been killed. How might the game have ended up different? Be specific.


**Discussion:** An open prompt. Hades again, since the project's public iteration history makes the counterfactual concrete.


Supergiant's Hades, by the team's public accounts, went through several years of refinement during early access. The early access version emphasized the roguelite loop and the action combat; the narrative-as-mechanic insight (every death advances the story) emerged and was refined during the years of player feedback. If the concepting phase had identified the seed as "an action-roguelite by the Supergiant team" and not as "an action-roguelite whose deaths are narrative beats," the design might have stayed in the action-roguelite genre at large rather than finding its specific identity.


The game would still have been good; Supergiant's craft is high. It would not have been Hades, the cultural phenomenon that broke out of the genre and reached audiences who do not normally play action-roguelites. The differentiator that made Hades reach those audiences was the narrative-as-mechanic center, and if that center had been narrower (just "action-roguelite") or vaguer (just "Supergiant's next game"), the differentiator would have been thinner.


The counterfactual reveals a general pattern about the relationship between an irreducible center and its audience: an anchor specific enough to constrain the design also tends to be specific enough to *find* an audience the genre at large was not reaching. A vague one produces a competent genre entry; a specific one produces a game with a chance to mean something to people the genre was not yet for.


This is a useful pattern for designers thinking about their own concepts. If your seed is "a roguelite," you are probably doing concepting too coarsely. If it is "a roguelite whose [specific narrative or mechanical feature] gives every loss meaning in a way the genre does not have," you have a chance.


## Chapter Summary


Concepting is the practice that turns a starting sentence (*I want to make a game about X*) into a designable plan. The deliverable is a one-page design document containing seven sections: pitch, core loop, fantasy and theme, arc, audience, differentiator, and scope estimate. Until the one-pager is coherent on a single page, the design is not yet clear.


Two key practices structure the work. The **elevator pitch** is a design tool, not a marketing tool: speak the idea out loud to a real listener and listen to how they hear it. The **seed-vs-surround** distinction names the design's irreducible center (the seed) and separates it from everything that supports it (the surround). The center is what you defend; the surround is where you cut when scope demands it.


**Killing darlings** is the discipline of cutting strong, beloved ideas that do not serve what *this* game is fundamentally about. Three characteristic darling kinds are worth watching for: cool mechanics that do not fit, genre conventions the game does not need, and setpieces with no mechanic attached. The cheap moment to kill a darling is at concepting, not six months later.


**Endless concepting** is the anti-pattern of staying in documents because the prototype is scary. The cure is a hard time budget on concepting and a forcing function to move to paper prototyping when the signals indicate the document has done its job: elevator pitch lands with three listeners, one-pager fits on a page, the seed is named, major darlings are killed.


Chapter 7 takes up **paper prototyping**: turning the one-pager into a physical paper or card or board approximation of the digital game, played with friends, to test the core loop and its decision structure before any code is written. The cost of being wrong on paper is cheap; the cost of being wrong six months into digital development is enormous.

© Socratopia — socratopia.app← PreviousDesigner Intent vs Player Experience, When the Designed Game Isn't the Played GameNext →Paper Prototyping, Testing Core Mechanics Before Code•*Chapter 7 takes us into paper prototyping — but only once the elevator pitch lands with three listeners, the one-pager fits on a page, the seed is named, and the major darlings are killed. Want to check your own concept against those four signals together?

Download FreeSocratopia · No reading required · No language barrier