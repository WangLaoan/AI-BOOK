# Chapter 2: Your First Idea Is Too Big: Calibrated Scoping


Alex has committed to Candidate B, the rule-shifting puzzle game. The selection problem is closed. We are now at month 0, week 3. Alex sits at the kitchen table and writes a one-page feature list for the project.


The list has 47 items. There are 12 puzzle types, with 8 rule-transformation operators. There is a narrative frame with three branching paths. There is a soundtrack of 22 tracks. There is a level editor for community puzzles. There is an achievement system. There is a daily challenge. There is a hint system that learns the player's solving style. There is a metacognitive progression layer where solving puzzles unlocks meta-puzzles about your own solving history.


Alex reads the list, feels excited, and underlines the items they are most excited about. They underline 39 of the 47.


This is the moment, in month 0, week 3, that the project's scope has just been decided. Not by Alex, but by the absence of any forcing function that would make Alex decide. By default, the scope is the union of everything Alex finds exciting, and the union of everything you find exciting is always too big to ship. Always.


My subject here is that default and the work of replacing it with a deliberate scope. The work is hard not because the math is hard (the math is grade-school subtraction) but because the discipline is hard: the discipline of choosing a smaller version of your project not because you have to, but because the smaller version is the version that ships, and the unshipped version is just a forever-WIP.


We are going to do honest math on what one person can finish in 12 months. We are going to identify the cut list. We are going to draw the distinction between small and thin. By the end, Alex's 47-item list will be a 9-item list, and the 9-item version will be a better game than the 47-item version, because the 9-item version will exist.


## 2.1 The Math That Nobody Does


Time math is the first discipline of indie scoping. It is also the discipline indies refuse to do, because doing it produces uncomfortable answers. Let us do it anyway.


A solo indie developer working full-time on a project (no day job, full eight hours per day on the project, five days per week) has roughly 2,000 productive hours per year. That number assumes no sick days, no vacation, no admin overhead, and no day-job-equivalent friction. In practice, most full-time solo indies achieve 1,200 to 1,500 productive hours of *project work* per year. The rest goes to email, support, taxes, business admin, marketing setup, illness, fatigue, life.


A solo indie developer with a day job has roughly 200 to 400 productive hours per year of project work. That assumes two to four nights per week of 2 to 3 hours each, plus occasional weekend sessions. The variance is large because day-job demands, partner and family commitments, and energy after work all vary. Most day-job indies overestimate this number by a factor of two when they start.


A 12-month project, full-time, is therefore about 1,400 hours of work. A 12-month project, day-job-side, is about 300 hours of work. These numbers should be written down. Most indies have a vague sense that "12 months should be enough"; the vague sense has no relation to the actual hour count.


Now the harder math. How many hours is a typical small commercial indie game? Honest answer: 1,500 to 4,000 hours, depending on the genre and on what counts as "small." A narrative-first short story game can come in around 1,500. A small roguelike with substantial content can require 3,000. A puzzle game with 100 puzzles and a polish layer can require 2,500. A 2D platformer with 30 levels and decent juice can require 3,000. A pixel-art RPG of 6-hour length can easily require 5,000 to 8,000.


The implications of those two pieces of math are blunt. A full-time solo indie can ship one small game per year, *if* they have already calibrated and they pick a small scope. A day-job indie can ship one small game in three to five years, *if* they have calibrated and picked a small scope. The two-year solo indie project everyone seems to be making is in fact a two-year project only because the scope is being held to about half of what the developer originally imagined; the original imagined scope was a five-year project. Almost nobody knows this, because the only data on it is from finished games, where the original scope has already been forgotten and replaced by the as-shipped scope.


These numbers are not edicts. They are the bare arithmetic of how hour counts work. If your numbers are different, you can run yours. The point is to run *some* numbers, in writing, against your actual project scope, before you commit. Indies who do not run the numbers commit to projects that are physically impossible to finish given their available hours, and then they spend two years discovering this empirically, project by project.


### Common Misconception


The misconception is that working harder solves a scope problem. Productive solo dev is not bottlenecked on typing speed; it is bottlenecked on design decisions per day, bug-hunting per week, and the energy budget per month. Past about 6 hours of high-quality work per day, returns drop sharply and burnout accelerates: you can put in 12 hours and get the work of 7. You cannot bend the scope-vs-time relation by effort; you can only bend it by cutting scope.


## 2.2 Calibrated Scoping


Calibrated scoping means picking a scope that has a defensible relationship to your actual hour budget, with a margin for surprises, and that produces a coherent product. The word "calibrated" matters: it is not "small" in the abstract, it is small *relative to what you can actually do*. A scope appropriate for a full-time experienced solo dev is way too large for a first-time day-job indie. Calibration is per developer.


### Definition: Calibrated Scoping


Calibrated scoping is the act of choosing a project scope such that the projected hour requirement, after multiplication by a contingency factor of 1.5 to 2.0, fits within the developer's realistic hour budget for the planned project window. The contingency factor accounts for unanticipated work, scope discovery during development, and the empirical observation that solo indie projects consistently overrun their initial estimates.


A worked sketch for Alex: Alex has a day job and intends to use a 6-month sabbatical at month 12. So for months 1 through 12, Alex has roughly 300 hours of project work (day-job mode). For months 13 through 18 (sabbatical), Alex has roughly 800 hours. Project total: 1,100 hours, give or take. With a 1.5 contingency factor on the work side, Alex can plan a project whose unbiased estimate is 700 hours. A 1,100-hour project would require a 2.0 contingency factor and would still be tight. A 1,500-hour project does not fit. Alex's 47-item list, conservatively estimated, is a 3,000-hour project. It does not fit. It needs to be cut by a factor of four.


This is the moment of pain. Cutting your project by a factor of four feels like cutting the soul out of it. It feels like making a worse game. The reframing that helps: you are not cutting the project; you are picking which version of the project will exist. The 47-item version will not exist. The 9-item version will. The 9-item version is therefore strictly better than the 47-item version, because the 47-item version's quality is zero (it is unbuilt) and the 9-item version's quality is whatever you can make of nine items. You are not making the project smaller; you are making the project *real*.


## 2.3 The Cut List


The cut list is the practical tool of calibrated scoping. It is a document that lives next to your feature list throughout the project. Every feature has a row. Every row has three columns: **core** (the feature is part of the minimum coherent game), **wishlist** (the feature would be nice and you will add it if you have spare time), and **cut** (the feature is not in this game).


The discipline of the cut list is that it forces you to make explicit decisions. The default is *not* "I haven't decided yet"; the default is "cut." A feature is core only if you can defend why removing it makes the game incoherent. A feature is wishlist only if you can name what you would specifically cut from core to make time for it. Everything else is cut.


For Alex's project, the cut-list discipline runs roughly like this:


- *12 puzzle types*: Of these, only the 3 that demonstrate the rule-shifting mechanic at distinct depths are core. The other 9 are cut. (If 3 is not enough to support 6 hours of play, the game is not the rule-shifting puzzle game; it is something larger that Alex cannot afford. Better to ship the 3-type version honestly than to fail at the 12-type version.)
- *Narrative frame with three branching paths*: Cut. The game's value is the puzzle design, not the narrative. The branching paths add narrative work without adding to the puzzle work. They go.
- *Soundtrack of 22 tracks*: Cut. Replace with 4 to 6 tracks, licensed or commissioned in batch from a single composer with a fixed budget. The 22-track ambition is musical pride, not game requirement.
- *Level editor*: Cut. Level editors triple the QA workload by giving the player infinite ways to break the game. Level editors also signal a "we can't keep making content, so let the community make it" plan, which usually backfires because community content is sparse without a giant player base.
- *Achievement system*: Wishlist. Steam achievement integration is a few days of work, but only if the rest of the game is shipping; the day's work spent on achievements is the day's work *not* spent on puzzle 11. If puzzles 1-10 are done and there is calendar room, do this. Otherwise cut.
- *Daily challenge*: Cut. Maintains a server commitment Alex cannot afford post-launch.
- *Adaptive hint system that learns player solving style*: Cut. The hint system is core, but "learns the player's style" is a research-grade feature that would consume the entire project budget by itself. The core hint system is static: each puzzle has three tiers of hint, hand-written. Hand-written hints with three tiers are excellent and finite.
- *Metacognitive progression layer*: Cut. Beautiful idea. Not in this game. Maybe in a sequel after this game ships.


Alex's 47-item list resolves to: 3 puzzle types covering rule-shifting at increasing depth, 30 to 60 hand-designed puzzles, 4 to 6 music tracks, a static hint system, a clean menu, Steam achievement integration as wishlist, no level editor, no narrative branching, no metacognitive layer. This is a 9-item list. It is also a coherent game.


Calibrated scope is the 9-item list. The 9-item list fits within the hour budget with margin. The 47-item list does not fit, and the 47-item version of the project would consume Alex's two years and ship at zero percent done.


This is the cut-list discipline. It is the most painful step in early project work. It is also the step that most reliably distinguishes projects that ship from projects that do not.


## 2.4 Small vs Thin


There is a counter-failure to scope-cutting, which is to cut scope so aggressively that the resulting game has no meat on its bones. This is *thin*, and it is distinct from *small*. Small and thin look similar from the outside (both are short, both have a small feature set) but they feel completely different to play.


### Definition: Small vs Thin


A *small* game is one that has a focused set of features, each developed to a satisfying depth. A *thin* game is one whose feature set is reduced beyond the point at which the remaining features are fun. A small game is a complete experience; a thin game is a sketch.


In plain language: small is when you cut the side characters and leave the protagonist; thin is when you cut the protagonist's personality and ship a stick figure. Both are short; only one is a game.


The diagnostic for the difference is to ask: of the features that remain, is each one developed enough that it carries the player for the time the player spends on it? Alex's 3-puzzle-type game can be a great game if each type has 10 to 20 well-designed puzzles. Alex's 3-puzzle-type game can be thin if each type has 3 puzzles and the player runs out in 20 minutes. The same 3-type structure can produce either, depending on the depth of each feature.


The cut-list discipline therefore has a second pass. After you have made the cuts that fit your hour budget, you re-examine: does the remaining feature set support enough depth to be fun? If not, you have not yet cut enough scope from the *width* of the game (number of features) to leave room for *depth* (development of remaining features). Go back to the cut list and remove another feature.


For Alex, the math is: 30 to 60 puzzles divided across 3 types yields 10 to 20 puzzles per type, which is on the edge of enough but not generous. A more conservative cut would be 2 puzzle types with 25 puzzles each, which leaves more depth per type at the cost of slightly less variety. Whether to cut to 3 with less depth or 2 with more depth is the kind of decision the cut-list discipline is designed to force into explicit consideration before the project is built.


## 2.5 What the Postcard View Doesn't Show


The published narrative of indie game development is dominated by stories of how much a single developer can do. Stardew Valley solo for four-plus years. Dwarf Fortress for two decades. Cave Story solo for five years. The narrative impression you absorb from reading the literature is that solo indies routinely produce enormous projects, and that you should not feel that your project is too big.


What the narrative does not show is what was *not* in those projects. Most of the published solo-indie successes are content-dense in one or two dimensions and feature-sparse in every other dimension. The successful long-term solo projects are usually focused obsessively on one thing — Stardew Valley on farming sim depth, Dwarf Fortress on simulation density, Cave Story on level and boss craft — with nearly everything else absent or minimal. They look like enormous projects because the focused dimension is enormous; they are not enormous *across the board*.


The narrative also does not show the projects that died from scope overrun. For every famously enormous solo project that shipped, there are hundreds that started equally enormous and never shipped. Those projects do not get postmortems; nobody writes about them; they are invisible. The published record is therefore biased toward solo projects that survived their ambition. Reading the published record and concluding "solo indies can ship anything they want" is reading the surviving cases as if they were the general case.


A more honest reference point: ask any indie community where developers congregate (Discord servers, forums, in-person meetups) how many of them have a half-finished project sitting on a hard drive that they have not touched in two years. The answer is "most of them." The half-finished project is the median outcome of indie ambition, not the shipped game. The published record does not reflect this because half-finished projects do not get blog posts written about them.


This is the survivor-bias antidote applied to scope. The famous indies' enormous scope ambitions are not a model. The unfinished hard-drive projects are the model — and the only way out of being one is calibrated scoping at the start.


My closing framing: cutting features feels harsh ("I'm killing my best ideas"), but the alternative — the un-cut 47-item version — kills all of them at once by ensuring the project never ships. The cut list is choosing which subset of ideas to give the gift of existence. Quarterly re-examination catches the scope that has crept in (Chapter 6).


## 2.6 Decided vs Defaulted


The Defaulted path on scope is to skip the math. The feature list is whatever the developer found exciting; the hour budget is assumed sufficient; the contingency factor is absent. Months 1-3 feel productive because all early work is design work, which compresses well. Months 4-8 reveal the gap between scope and time, by which point the cut list would have to retroactively remove finished work. The developer either shrinks scope under duress (cutting work they have already built) or extends the timeline indefinitely; the project becomes a multi-year affair that may or may not ship.


The Decided path is the cut list as a written document with the contingency factor applied against an honest hour budget, examined before commitment. Features are explicitly classified core / wishlist / cut, with cut as the default for anything that has not earned its way to core. The Decided path also writes the *projected* cumulative cost of all core items before commitment, so the developer can see whether the scope fits the budget on paper before fitting it in reality.


Defaulted feels generous to the design ("I'll figure out which to drop later"). Decided feels harsh upfront and saves the year of grinding on a scope that was never going to fit. Most aspiring indies do Defaulted because the discipline of the cut list at week 3 feels like artificial constraint on creative work; the structural cost arrives at month 8 and is paid in the rest of the project.


## 2.X Exercises


### Concept Check


**Q1.** What is the contingency factor in calibrated scoping, what range do I recommend, and why is it not optional?


Hint
The factor is a multiplier on the estimated work. The reason it is needed is empirical.


**Answer:** The contingency factor is a multiplier (1.5 to 2.0) applied to the unbiased work estimate when comparing it to available hours. It is not optional because solo indie projects consistently overrun initial estimates — from work invisible at planning time (integration, bug-fixes, design rework, scope discovery within features) and from systematic over-optimism about task durations. A project whose unbiased estimate exactly matches available hours almost certainly will not ship in the planned window. A project whose contingency-corrected estimate matches available hours has a reasonable chance.


**Q2.** Define the difference between a *small* game and a *thin* game in your own words. Give a concrete example for each.


Hint
The difference is about depth of remaining features, not width.


**Answer:** A small game has a tight focus and few features, each developed to satisfying depth. A thin game has the same tight focus and few features, but each one is so underdeveloped that the game feels like a sketch rather than a finished work. Width is similar; depth differs.


Concrete examples: A small game might be a puzzle game with one mechanic and 40 hand-designed puzzles that explore that mechanic from many angles, plus a clean menu and one music track. The mechanic is fully explored; the puzzles are well-crafted; the experience is short but complete. A thin game might be a puzzle game with one mechanic and 8 puzzles, no music, placeholder menu art, and a half-finished hint system. The puzzles do not explore the mechanic in depth, the player runs out in 15 minutes feeling unsatisfied, and the absence of supporting polish makes the experience feel unfinished. The difference is that a small game ends and you wish there was more; a thin game ends and you feel cheated.


**Q3.** Why is the 9-item version of Alex's project "strictly better" than the 47-item version?


Hint
The argument is about what counts as the alternative.


**Answer:** Because the 47-item version's quality is zero — it does not exist and will not, given Alex's hour budget. The 9-item version's quality is whatever Alex can make of nine items, which is a positive number. The comparison is between an unbuilt project and a buildable project, not between two different finished projects. Phrased differently: the 9-item version is not the *smaller* version of the 47-item project; it is the *only* version of the project Alex will be able to make. The 47-item version is a fantasy and does not deserve to be treated as a comparison case.


### Application Problems


**Q1.** Re-do Alex's hour math for a different developer: a full-time indie with no day job, who has shipped one small game previously and is planning a second project lasting 18 months. What hour budget should they use, and how does the appropriate scope differ from Alex's case?


Hint
Use the numbers given above for full-time indies; apply them, then apply the contingency factor.


**Answer:** A full-time solo indie achieves 1,200 to 1,500 productive project hours per year. Over 18 months, that is 1,800 to 2,250 hours. With a 1.5 contingency factor, the unbiased project estimate should be 1,200 to 1,500 hours. With a 2.0 contingency factor (more conservative, recommended for a developer whose previous project may have been small enough that their calibration is still uncertain), the unbiased project estimate should be 900 to 1,125 hours.


This is substantially more scope than Alex has access to (Alex's 1,100 hours allowed a 700-hour unbiased project). The full-time indie can support a meaningfully larger game: perhaps 5 puzzle types instead of 3; 80 to 100 puzzles instead of 30 to 60; a richer hint system; perhaps a Steam Workshop integration if the game type supports it. They could also support a fully different genre: a small roguelike with substantial content, or a 4-hour narrative-driven 2D platformer.


Critical caveat: the calibration warning still applies. A developer whose first project was a 6-month game-jam-scale project should *not* use the full 1,500-hour second-project budget on a single ambitious scope; they should use it on a more conservative scope and bank the slack against the overrun they are statistically likely to encounter. Calibration improves across projects, but slowly, and never to perfection. The full-time second-time indie should still write a cut list and still resist the temptation to use the entire hour budget on width.


**Q2.** Advance the spine project: Alex has completed the cut list and has a 9-item scope. Three months into development (month 3), Alex realizes the 3-puzzle-type design is producing fewer compelling puzzles than expected because two of the three types overlap mechanically more than predicted. Alex considers three responses: (a) add a fourth puzzle type to recover variety, (b) cut one of the overlapping types and double down on the remaining two, (c) push through with the original three types and accept that the puzzle space is smaller than hoped. Walk through the calibrated-scoping analysis for each, and recommend a response.


Hint
The right response depends on what the realization tells you about the cut-list assumptions.


**Answer:**


Response (a) — add a fourth puzzle type. This is the temptation, and it is the wrong response. Adding scope at month 3 because a problem emerged is the canonical scope-creep failure mode (Chapter 6 will return to this). The hour math has not changed; the budget is still what it was. Adding a fourth puzzle type means spending hours on it that come out of *some other core feature*, which will then be underdeveloped. Alex has not earned the extra hours; they are not floating around uncommitted. Response (a) trades a known scope problem for an unknown scope problem at the cost of project coherence.


Response (b) — cut to two types, double down on each. This is the response that respects the cut-list discipline. Alex has discovered, via real implementation, that the assumption "3 types provides enough variety" was wrong because two of the types overlap. The honest move is to update the cut list with the new information: cut the overlapping type into the surviving better type's design space, and use the recovered hours to expand the depth of the two remaining types. The result is a game with 2 puzzle types, each more deeply developed — closer to the *small* rather than *thin* end of §2.4. The variety claim that the cut to 2 types loses is partly recovered because the better-developed types can support more puzzle variation within themselves. Recommended.


Response (c) — push through unchanged. This is the conservative-looking response that is actually wrong. The realization at month 3 is *new information*; it is information that the original cut list did not have. Refusing to update the cut list on new information is not discipline; it is rigidity. The result of response (c) is a game with 3 puzzle types where 2 of them overlap mechanically and feel redundant to the player. The redundancy is a perceived-quality problem (Chapter 10 will address this) and is worse than 2 clean types in a smaller game.


Recommendation: response (b). The cut-list discipline is not "never change scope after the cut list is written"; it is "make every change to scope explicit, in writing, with reasoning, against the same hour budget." Response (b) does this; response (a) does not (it adds work without adding hours); response (c) does not update on real evidence.


**Q3.** A reader argues: "Calibrated scoping is fine in theory, but solo indies cannot accurately estimate hours for tasks they have never done. The contingency factor is just acknowledging that the estimation is hopeless. Why not abandon estimation entirely and use the simpler rule 'finish a thing every six months no matter what state it is in'?"


Hint
The reader's claim about estimation accuracy is partly right. The conclusion does not follow from the premise.


**Answer:** The reader's premise is partly correct: solo indies are bad at estimating hours for novel tasks, and the contingency factor is a partial admission of that. But the reader's conclusion is wrong, and the failure of estimation accuracy is not an argument for abandoning estimation.


Why estimation still has value despite its inaccuracy: it forces explicit confrontation with the *order of magnitude* of the project. A solo indie who runs the hour math and arrives at 3,000 hours for a 1,100-hour budget has not estimated to the hour, but they have learned that their scope is about three times too big — and this rough finding is robust to even quite poor estimation accuracy. The math does not need to be precise to do the work of revealing scope mismatch. A factor of two or three is plenty to make a different decision.


Why the alternative rule "finish a thing every six months" is worse: it abandons the question of *what to finish*. The rule says, in effect, "ship the version of the project that exists at six months, whatever that is." This produces unfinished-feeling shipped games (the version at six months will have whatever was easy to build first plus nothing else, in arbitrary configuration). It also breaks the relationship between scope and ambition: every project becomes the same size regardless of what the project needed. Some games genuinely need 1,000 hours; some genuinely need 2,500. A timer-based rule erases this.


A better synthesis: do imperfect estimation, apply a generous contingency factor, accept that the result is approximate to within a factor of about 1.5, and use it for the order-of-magnitude question (is my scope wildly off the rails?) rather than for fine planning. Re-estimate every three months as real data accumulates from doing the work. The estimation accuracy improves over the project; the calibration improves over a career. Neither will ever be precise. Neither needs to be precise to be load-bearing on scope decisions.


The reader's frustration with imprecise estimation is understandable, but the cure they propose is worse than the disease.


**Q4. (Spine-project)** Alex now considers wishlist items. The current wishlist is: Steam achievements, Steam Workshop integration for community puzzles, a "puzzle of the week" web hub. Apply the rules of the cut list to each wishlist item, and decide whether each remains wishlist, gets promoted to core, or gets demoted to cut.


Hint
The rule was: wishlist items can be added only if a core item finishes early; promotion requires reasoning, not just preference.


**Answer:**


*Steam achievements*: Remain wishlist. Steam achievements are a few days of work, provide modest player engagement, and are technically easy to add late in development. They do not add server commitment. The rule says they can be added if puzzle 30 ships ahead of schedule; that is a defensible "if." Keep on wishlist.


*Steam Workshop integration for community puzzles*: Demote to cut. Workshop integration depends on the level editor that was already cut in §2.3. Even if a basic editor were re-added, Workshop integration adds substantial ongoing maintenance (moderation, community management, server costs) that Alex cannot afford post-launch. The wishlist label is dishonest here because the realistic path to actually adding this feature in Alex's hour budget is implausible. The honest move is cut, not wishlist. (Wishlist items should be items you would *actually* add if there were time; if there is no realistic path, they are cut and should be labeled cut.)


*Puzzle of the week web hub*: Demote to cut. A web hub requires a server, an ongoing hosting commitment, content updates after launch (someone has to make the weekly puzzle), and infrastructure work that has nothing to do with the game design. Each of these is independently a project. The web hub is a different project pretending to be a wishlist item. Cut.


The lesson: wishlist is not a place to put aspirational features that you "might" do. Wishlist is for features that you *will* do if a core item ships early. Aspirational features go on the cut list, where they belong, and where they can be honestly resurrected after the current project ships if they still feel relevant — as the seed of a different project, not as overflow on this one.


### Think Deeper


**Q1.** Consider the claim that the cut-list discipline is the most reliable distinguisher between projects that ship and projects that do not. Is this claim consistent with the existence of famous indies who shipped enormous projects (Stardew Valley, Dwarf Fortress, Cave Story)? Or do those cases falsify the claim?


**Discussion:** A survivorship-bias question disguised as a counterexample question. The falsifying framing treats Stardew, Dwarf Fortress, and Cave Story as a representative sample of indie projects, which they are not. Among solo indies who attempted enormous projects, the vast majority did not ship; the survivors are visible and the failures invisible. That visibility does not change the underlying base rate. The cut-list discipline drastically improves your odds against that base rate. The famous cases are extreme tail events you cannot reproduce by intention; the cut-list discipline produces median outcomes you *can* reproduce by intention. Picking your strategy to match the tail is a category error.


Even the famous enormous-scope indies had specific supporting traits — extreme focus on a single dimension, willingness to ship in alpha for many years, a community funding the work, or obsessive temperament. Most aspiring indies have none of those; aspiring to the outcome without the underlying conditions is the canonical setup for the unshipped hard-drive project.


The claim survives. The cut-list discipline is the reliable distinguisher *on average*. Outliers exist; they are not the case to plan for.


**Q2.** Reflect on your own current or planned project. What is your feature list? Roughly how many items? Do an honest first pass at a cut list: which items are core, which are wishlist, which would honestly be cut? What does the result tell you about your scope versus your hour budget?


**Discussion:** A self-diagnosis only you can do. Two patterns to watch.


First, most readers' first-pass *core* list is still too big. A feature feels essential because removing it breaks a beloved imagined experience, but the cumulative hour cost of "all of these are core" is several times the budget. The honest second-pass move: put each core item against the budget and ask, if I had to remove half this list and still ship, which half would I cut? The half you would cut is the actual wishlist; the half you would keep is the actual core.


Second, readers list features at vastly different granularities. "Combat system" is one item; "main menu" is one item. Re-list at task granularity (enemy AI, weapons, damage feedback, balancing, animations, audio cues) and re-tally hours. Most discover their core list, granulated, has twice as many tasks as they thought.


If even your minimum coherent core does not fit the hour budget — this is the discovery I want you to make, before you commit. Your options: increase the budget (extend the window, quit your day job earlier), reduce scope further (the version you want may be a future-you project), or look for a different filter-pass candidate from Chapter 1. Uncomfortable, but better to discover it in week 3 than month 8.


**Q3.** I recommend a contingency factor of 1.5 to 2.0. Some methodologies in software engineering recommend factors of 3 or higher. Why pick a lower factor than software engineering generally does, and what would be the case for using a higher factor in indie game development specifically?


**Discussion:** Why I recommend 1.5 to 2.0: at higher contingency factors, the eligible scope becomes so small that most indies conclude their imagined project is impossible and reject the discipline entirely. A too-high factor gets ignored. 1.5 to 2.0 is the highest most readers accept as reasonable — a pragmatic compromise between accuracy and adoption.


The case for higher: indie game development has heavy design rework (a feature may need three redesigns before it is fun), playtesting reveals nontrivial fixes, the developer is often doing tasks for which they have no calibration data, and integration costs are high as features interact unexpectedly. A factor of 3 would be more empirically accurate for first- and second-time solo indies. I accept the under-estimate to keep the framework usable.


Honest synthesis: if you can stomach 3, use it — smaller scope, more relaxed development, higher shipping probability. If 3 makes you reject the discipline, use 1.5 to 2.0 and accept that you are running closer to the failure margin. Either beats the default, which is no factor at all.


A career-long pattern: track planned vs realized hours each project. After two or three, your right factor becomes visible. Until then, generous is safer than tight.


## Chapter Summary


A first feature list is always too big. Solo indies have far fewer productive hours than they imagine; most small commercial indie games take far more hours than they assume; the gap is large enough that the unbiased plan does not fit. The cure is calibrated scoping: an explicit cut list (core, wishlist, cut), with a 1.5-2.0 contingency factor applied to the work estimate against the actual hour budget. Wishlist items are not "we'll see" — they will be added only if a core item ships early.


The cut list has a second pass: remaining features must be developed deeply enough that the game is *small* (focused but complete) rather than *thin* (sketched and unsatisfying). If the first cut produces too much width, cut more width.


Alex's 47-item list resolves to 9 items. The 9-item version is shippable; the 47-item version is not. The cut list is the document defended against creep in Chapter 6, the polish-priority list in Chapter 10, and the demo-content source in Chapter 13.

© Socratopia — socratopia.app← PreviousThe "Must Exist" Filter: Why You Want to Make a Game vs Why You Should Make THIS GameNext →Indie vs Side-Project: Two Fundamentally Different Ambitions, Different Rules•*The 47-item list resolves to 9 not because you have to cut but because the 9-item version is the version that ships. Want to grab your own feature list and sort it into core, wishlist, and cut together, then run the 1.5x contingency math on what's left?

Download FreeSocratopia · No reading required · No language barrier