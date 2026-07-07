# Chapter 8: Digital Prototyping, the First Playable and What It Actually Means


There is a phrase that working game-development teams use to describe the milestone where the game first becomes a thing somebody can actually pick up and play: **first playable**. The phrase sounds simple. In practice it is one of the most loaded milestones a design team encounters, because almost every team interprets it differently, and the misinterpretations are expensive.


Some teams treat first playable as a deadline: "we need to show something playable by April." This often produces a build where the player can press buttons and see things happen, but where almost none of the design's interesting questions are answerable from playing it. The team has hit the milestone but missed the point.


Some teams treat first playable as the start of the shipping game: "this build is the foundation we'll iterate to ship." This often produces a build that is too tightly written to throw away, in code that the team grows to hate, with design decisions hardened in early that the team later wishes they could revisit. The team has built the wrong thing carefully.


The treatment this chapter argues for: **first playable is a test, not a ship**. The build's purpose is to let a stranger play the core loop and produce data about whether the loop, in its digital form, has the feel and pace the design is targeting. Once that data is in hand, the first playable has done its job. The shipping game will be built on top of fresh foundations, taking what the first playable taught and discarding what was built to test it.


This chapter is about how to plan, build, and use a digital prototype that serves this purpose: the 80/20 rule of digital prototyping, the discipline of throwaway code, the difference between testing the seed and testing the surround, and how to know when the prototype's job is done.


## 8.1 What "Digital Prototype" Means Here


Throughout the chapter, *digital prototype* means a small, focused, in-engine build whose purpose is to test specific design hypotheses about the feel and pace of the core loop. It is built with placeholder art (cubes, stick figures, free-asset library models), placeholder audio (no music, basic sound effects, or none at all), and engine code that the team writes knowing it will likely be thrown away.


The prototype is not the alpha. The alpha is a much later milestone, where the shipping game is in playable form with most systems present. The prototype is the much earlier milestone where the game exists for the first time as something with hands on it.


The prototype is also not the demo. The demo is a public-facing slice meant to attract players or publishers; it is polished within its scope and is built with the shipping game's quality bar in mind. The prototype is not for anyone outside the development team and a small playtester pool.


These distinctions matter because the same word ("prototype" or "playable" or "build") is used loosely across the industry, and the conversations between team members, between studios and publishers, between designers and investors, can collapse if the participants mean different things. When this chapter says *first playable*, it means the small, focused, in-engine build whose purpose is to test specific design hypotheses. Nothing more.


### Definition: First Playable


A first playable is a small in-engine build of the game, with placeholder art and placeholder audio, whose primary purpose is to let a stranger play the core loop for long enough that the design team can assess whether the loop's feel and pace match the design's targets. It is built to test, not to ship.


Put plainly: it is the smallest possible version of your game that lets a real human have the experience the design is promising, with no production polish to hide behind.


## 8.2 The 80/20 Rule of Digital Prototyping


A working principle for scoping the first playable: **build the 20 percent of mechanics that test 80 percent of the design risk**.


The design risk is the set of decisions the team has made on paper that they are not yet sure will work in the digital medium. Some of those decisions are low-risk: simple HP-and-damage systems, basic movement, menu structures. Some are high-risk: the specific feel of the core combat, the rhythm of a new control scheme, the way the unusual progression system will land, the moment of recognition the unusual narrative mechanic depends on. The first playable should focus its effort on the high-risk decisions.


This is harder than it sounds. The natural tendency, especially for teams used to thinking of "the game" as a complete artifact, is to build a vertical slice that represents the full game in miniature: a small amount of every system, all working together at low fidelity. This vertical slice is sometimes useful for publisher pitches, but it is the wrong tool for the design question. The vertical slice spreads the team's effort across all systems, including the low-risk ones, and underbuilds the high-risk parts.


A first playable scoped to test design risk looks instead like a deep slice of *one* part of the game. Its menu system might be a single button labeled "Start." Its inventory might be hardcoded. Its progression might not exist. But the core combat loop might be built deeply enough that a player can spend 30 minutes in it without exhausting the test. That is the trade: build narrow and deep on the parts that test the design's high-risk decisions, build wide and shallow (or skip entirely) the parts that do not.


A case in detail. Imagine a team has spent 6 weeks paper-prototyping a stealth-action game where the player's footsteps make sound that varies by surface, and where enemy AI uses the sound to investigate. On paper, this works: the decisions to walk, run, or sneak across different surfaces produce meaningful trade-offs. The high design risk is whether the *feel* of moving across different surfaces, with different audio feedback and different consequences from AI, lands in the digital medium.


The first playable to test this should: build a single small level with three or four surface types (carpet, wood, gravel, water), implement footsteps with real audio variation, implement an AI that hears sound and investigates, and let the player play through the level. It does not need: a menu, a save system, a cutscene framework, multiple weapons, a story, more than one level, polished art. Skip all of that. The data the first playable should produce is: when players play this level for 20 to 40 minutes, do they feel the sound-and-surface mechanic? Does it produce the kind of tense, deliberate movement the design is targeting? Are the AI investigations readable?


The 80/20 rule has a corollary: if a system can be tested *without* being built, do not build it for the first playable. Hardcode it. If the prototype needs a difficulty curve, hardcode three difficulty presets instead of building a tuning system. If the prototype needs an inventory, hardcode the player's loadout instead of building a UI. The shipping game will need these systems; the first playable does not. Building them early steals attention from the high-risk parts.


## 8.3 Code You Mean to Throw Away


A discipline most early-career designers and engineers struggle with: **the first playable's code is meant to be thrown away**.


This is unintuitive. Programmers are trained to write maintainable code, to think about architecture, to avoid hardcoding. Writing throwaway code feels wrong. But the first playable's purpose is to produce design data, and the fastest way to produce design data is to write the simplest possible code that runs the prototype's specific scope, with no consideration for extensibility, reusability, or long-term maintenance.


The reason this matters is that *resisting throwaway-ness in the first playable's code is one of the most common ways teams end up with a shipping game that they hate*. The team builds the first playable carefully, finds that some design hypothesis didn't hold, and is then unable to throw away the carefully written code because the team has emotionally invested in it. The result is a shipping game built on a first-playable foundation that everyone knows is wrong but nobody wants to rip out. This is one of the worst patterns in software development, and game development is particularly susceptible to it.


The fix is cultural and partly technical. Culturally: the team agrees, before the first playable starts, that the code is for testing the design and will be rewritten when the design has been validated. The team's velocity expectations during the first playable phase are about *learning*, not about building. Technically: the prototype is often built in a separate code repository, on a separate branch, or in a separate engine instance, so that throwing it away does not require touching the eventual shipping codebase.


Some teams build the first playable in a different engine than the shipping game uses. Unity is common for prototypes even when the shipping game will use Unreal; Godot's lightness makes it attractive for quick prototypes; Construct, GameMaker, and similar are sometimes the right tool for a prototype even when nobody on the team plans to ship in them. The medium is not the shipping medium; the medium is the prototype medium, optimized for fast iteration on design questions.


A practical move: budget two to four weeks for the first playable's build, treat the budget as a hard cap, and do not let scope creep extend it. The deeper the team goes into the first playable, the harder it becomes to throw it away. Four weeks of throwaway code is psychologically easy to discard. Sixteen weeks is psychologically impossible.


### Common Misconception


Throwaway code does not mean *bad* code. It means *narrow* code. Code that solves only the specific problem the prototype faces, with no abstractions for problems the prototype does not yet have, with no error handling for cases that cannot occur in the prototype's small scope, with no flexibility for variations the prototype does not need. Throwaway code can be (and should be) clean within its narrow scope; it is just not general-purpose. The maintainability the prototype does not need is the maintainability the shipping game will be designed for *separately*, based on what the prototype taught.


## 8.4 What the First Playable Tests


The first playable should be designed to test specific hypotheses, not to "see how the game feels." The latter framing is too vague; it produces a build that the team plays for a while, agrees feels "fine," and then continues building on top of, with no specific learning captured.


Better hypotheses are specific. A few examples of well-formed hypotheses:


- *The deliberate combat loop produces a tense, weighty feel even with placeholder art and audio.* If the prototype shows this is true, the design proceeds. If it shows the feel is twitchy or weightless without polish, the design has a problem polish alone may not solve, and the team needs to revisit the mechanics.


- *Players who play the prototype for 15 minutes can identify the rotation of three weapons as offering meaningfully different combat styles, not just stat-different ones.* This tests whether the weapon-as-language design (chapter 12) is landing. If players cannot articulate the difference after 15 minutes, the weapons need more mechanical differentiation.


- *Players who play three runs of the roguelite, with the build-construction Boon system in place, can describe their builds in one sentence each, and at least one of the three runs feels noticeably different from the other two.* This tests whether the build-variety target is being met by the prototype's Boon set.


Each of these is specific enough that a 30-minute observation produces an answer. Each is targeted to a high-risk design decision. Each tells the team something they cannot learn from concepting or paper alone.


The first playable should test two to four hypotheses, not ten. Too many hypotheses means each one gets diluted attention and no clean answer emerges. Two to four is what fits in a 20- to 40-minute test session with a small pool of playtesters.


## 8.5 What the First Playable Does *Not* Test


A balanced view of the medium's limits.


The first playable does *not* reliably test long-arc design. A 30-minute play session cannot tell you whether the game's 30-hour campaign will hold up. A 40-minute combat-loop test cannot tell you whether the player will get bored by hour 8. Long-arc questions need either much longer playtests (which the first playable's scope cannot support) or proxies (which are imperfect).


The first playable does *not* reliably test difficulty curves across the full game. The prototype tests the feel of one difficulty point. The full curve is built and tuned later.


The first playable does *not* test most economy design. If your game has a 60-hour economy of upgrades and resources, the prototype can hardcode the player's loadout and skip the economy entirely. The economy gets tested with a different prototype, or a different phase of testing entirely.


The first playable does *not* test how the game looks. Placeholder art is intentional and useful: it forces the team to evaluate the design without leaning on visual polish. But it also means visual-design hypotheses cannot be tested in this phase. That comes later.


These limits are features, not bugs. The first playable is for testing specific things; it is allowed and required to ignore others.


## 8.6 What If You Changed This?


A counterfactual at the practice level. Imagine a team that skips the first playable entirely and goes straight from paper prototype to a "real" engine build with intended-for-ship code from day one.


Mechanically: the team writes more careful code earlier. Their codebase grows in a maintainable shape from the start. The early systems are designed with the shipping game's architecture in mind.


What is lost: the speed of iteration. When the team finds that the deliberate-combat loop does not feel right in the digital medium (something they could not have learned without trying it), they now face a much higher cost to change it. The maintainable code they wrote assumed certain things about the combat loop. Changing the assumptions means refactoring or rebuilding parts of the code, which is expensive.


The team's velocity, over the first several months, is now misallocated. They spent effort on long-term code quality before they knew what the long-term code should support. They will spend additional effort, later, fixing the architecture to match what the design actually became.


This is a recurring pattern in game development. Skipping the first-playable phase looks like discipline (we are building real code, not prototype code) but functions as premature optimization (we are committing to an architecture before we know what it should be). Teams that skip first playable often end up shipping later, with worse-feeling games, than teams who throw away their first three months of work after learning what they needed to learn.


Now imagine the opposite: a team that prototype-builds indefinitely, never moving to a shipping codebase. The first-playable becomes the second-playable becomes the third, each one adding features and getting better, but with throwaway-code foundations that are not designed to scale. This team ships a game eventually, but the code is unsustainable, the team's velocity declines as the codebase grows, and post-launch maintenance is painful. The first playable's code was meant to be thrown away; the team did not throw it away; they paid for it.


What works is the disciplined middle: build the first playable cheaply, throw it away once it has produced its data, then build the shipping game with a clear understanding of what the architecture needs to support. Both ends of the spectrum (skipping prototyping, never moving past it) produce worse results.


## 8.7 The 80/20 Rule, Concretely Applied to the Spine Games


A useful exercise: imagine the first-playable scope for each spine game. A caveat before the sketches begin. The four scopes below are plausible reconstructions of what these teams' first playables likely looked like, given the published timelines and what teams of this size and tooling typically scope for first-playable. The actual internal documents — the milestone definitions, the build branches, the design memos around each prototype — are not public for any of these games. Treat the sketches as illustrative rather than documentary. The point is to see what the 80/20 rule produces when applied to a known design, not to claim insider knowledge of how each studio actually worked.


**Dark Souls's first playable.** The design risk is whether the deliberate combat loop, with its specific stamina-and-wind-up rhythm, produces the weighty feel the design needs. Scope: one enemy type (a basic sword-wielding humanoid), one weapon (a one-handed sword), one room, no menu, hardcoded HP and stamina, no save system, no progression. The player walks into the room, fights the enemy, and the encounter resolves. The data the first playable should produce: does combat against this single enemy, with this single weapon, feel as the design intends? If yes, more enemies and more weapons can be designed knowing the core feel is right. If no, the foundation has a problem.


**Stardew Valley's first playable.** The design risk is whether the daily farming loop, with its small actions and accumulating consequences, produces the cozy purpose the design needs. Scope: a single small farm plot, one crop type, one watering can, one day in spring. The player wakes up, walks around, waters crops, sees them grow over the day, ends the day, watches them progress overnight. The data the first playable should produce: does this small daily loop, played for 10 to 20 minutes, produce the *feel of cozy purpose*? Are players engaged? If yes, more crops, more days, more seasons can be designed. If no, the basic loop has not been designed correctly.


**Hades's first playable.** The design risk is twofold: the combat feel and the Boon-driven build-construction. The first playable might split into two prototypes (each testing one risk), or might combine them. Scope: a few rooms with a few enemy types, one weapon, a small Boon pool with three or four gods, the simple meta-progression of choosing rooms and accumulating Boons. The data the first playable should produce: does the combat feel land? Do the Boon choices produce interesting decisions? If both yes, the design has a strong foundation. If one fails, that is the focus of the next iteration.


**Tetris's first playable.** Tetris is unusual in that almost the entire game is the core loop, so the first playable is almost the whole game. Scope: the seven tetrominoes, the 10-column field, gravity, line clears, the increasing speed. No menus, no scoring, no level transitions. The data the first playable should produce: does the loop, played for 5 to 10 minutes, produce the calm-to-panic-to-relief curve the design needs? Tetris's prototype is dense because Tetris is dense.


The pattern: in each case, the first playable scope is the smallest thing that lets the high-risk design hypothesis be tested. Anything not serving that hypothesis is out of scope.


## 8.8 Exercises


### Concept Check


**Q1.** Why does the chapter argue that "first playable is a test, not a ship"?


Hint
What is the build's purpose, and what would happen if it were treated as the foundation of the shipping game?


**Answer:** Because the first playable's purpose is to produce design data: to let a stranger play the core loop and to surface whether the loop's feel and pace match the design's targets. Once the data is collected, the first playable has fulfilled its purpose. Treating the build as the foundation of the shipping game produces two failure modes. First, the team hardens architectural and design decisions before knowing whether the design works, which means later changes become expensive in a way they did not need to be. Second, the team grows emotionally and economically invested in code that was never designed to scale, making it hard to rebuild from cleaner foundations even when everyone agrees the rebuild would help. Treating the first playable as a test, with the understanding that the build will be discarded after producing its data, frees the team to write narrow throwaway code that solves the specific testing question fast, and to make the shipping game's architecture decisions on the basis of what the prototype taught. The shipping game is then built fresh, with the design questions settled and the architecture aimed at what the game actually needs to support.


**Q2.** What is the 80/20 rule of digital prototyping?


Hint
What fraction of mechanics test what fraction of design risk?


**Answer:** Build the 20 percent of mechanics that test 80 percent of the design risk. The design risk is the set of decisions the team has made on paper that they are not yet sure will work in the digital medium. The first playable should concentrate the team's effort on the high-risk decisions and skip, hardcode, or skeletonize the low-risk ones. In practice this means a deep slice of one part of the game (typically the core loop with its specific mechanical character) rather than a vertical slice that spreads thin coverage across all systems. The rule has a corollary: if a system can be tested without being built, do not build it for the first playable. The shipping game will need menus, a save system, a tuning interface, multiple weapons, and so on; the first playable typically needs none of these. Hardcoding the player's starting state, skipping the menu, and limiting the prototype's scope to the high-risk slice are all moves that the rule encourages. The reason the rule matters is that prototyping time is the most valuable time in the project (it is where the design questions are answered), and spreading it across all systems instead of concentrating it on the high-risk ones wastes the leverage the prototype gives you.


**Q3.** Why does the chapter call resisting throwaway-ness in prototype code "one of the most common ways teams end up with a shipping game that they hate"?


Hint
What happens psychologically when carefully written code turns out to be the wrong code?


**Answer:** Because once code is carefully written, it acquires emotional and economic value that makes it hard to discard. A team that has spent six weeks writing careful, maintainable code for a first-playable system, and then learns from playtesting that the system needs to be substantially different, faces a hard choice. The honest choice is to throw the code away and rebuild, but rebuilding feels like wasted effort; the team grew attached to the code; the schedule does not have slack for a rebuild; the team's morale would take a hit. The dishonest choice is to keep the code and modify it incrementally toward the new design, which produces a codebase that is patched together from the old design's foundation. The latter choice is more common because it appears cheaper in the short term. It is more expensive in the long term, because the team will live with a foundation that does not support the actual shipping game's needs, and every future change will be harder than it needed to be. The cycle ends with a shipped game whose code the team has come to hate. The fix is to commit to throwaway-ness from the start, write narrow code that does the prototype's specific job without caring about long-term architecture, and budget for a full rewrite when the design is settled. This is uncomfortable but produces better games.


### Application Problems


**Q1.** A team is paper-prototyping a tactics game (turn-based combat on a grid, with unit positioning, line-of-sight rules, and a small roster of unit types). The paper prototype has validated that the unit types produce interesting tactical choices. Now the team is planning the first playable. What should be in scope and what should be out of scope?


Hint
What is the high-risk design decision that the paper could not test? What can be hardcoded or skipped?


**Answer:** The paper prototype has settled the decision-skeleton question (the tactical choices are interesting). What it could not test is the *digital feel* of those choices: how moving a unit on a grid feels with mouse or controller input, how the camera should frame the battlefield, how the readability of unit threat ranges and line-of-sight feels in real time as the player hovers over options, how the resolution of an attack (animation, audio, screen feedback) lands.


In scope: one small map (say, 12 by 12 grid), the three or four unit types that produced the most interesting paper tactics, a basic camera, mouse-driven unit selection and movement, a simple visual indicator for movement range and threat range, basic attack resolution with placeholder visual and audio feedback. Two or three turns per side, two pre-built scenarios, no campaign frame, no menu beyond a "Start Scenario" button.


Out of scope: a campaign system, a save system, AI of any sophistication (the prototype can use scripted enemy behavior tied to the specific scenarios), a unit-progression system, an economy, character cosmetics, multiplayer, options menus, a settings menu, an inventory, any tutorial. All of these will be needed for the shipping game, but none of them tests the high-risk design hypotheses about how grid tactics feels in real time with digital inputs.


What the first playable should produce: data on whether the digital implementation of grid tactics feels engaging, whether the threat-range visualization is readable, whether the player can intuit movement and combat without instruction, whether the unit-type variety that worked on paper still produces interesting choices in a digital medium where the player's interaction with options is mouse-hover rather than card-pick.


This scope is realistic for a 3 to 6 week build by a small team. Building any of the out-of-scope systems steals attention from the in-scope ones and adds nothing to the data the prototype is supposed to produce.


**Q2.** A design exercise. A team is designing a rhythm-action game (the player presses inputs in time with music to defeat enemies). They have no paper prototype because rhythm and feel cannot be paper-prototyped. State a clear hypothesis for the first playable, define its scope, and identify two things the first playable will *not* be able to tell the team.


Hint
What does the prototype need to test, and what is out of scope for it?


**Answer:** Hypothesis: when the player presses an attack input in time with a beat, the resulting attack lands with felt synchronization between input, on-screen animation, and audio cue, and the synchronization produces the sense of *playing the music* rather than the sense of *tapping over the music*.


Scope: one 90-second track of music with a clear beat structure (a steady 4/4 pattern, BPM in the 110-140 range), one enemy or target type, one input-attack mapping, on-screen visual indicators for the beats (a pulsing reticle or rhythm bar), audio response on every input, visual feedback on hit and miss. No menu beyond "Start," no scoring system beyond a counter, no progression, no enemy variety. The single track plays in a loop while the player interacts.


What the prototype can answer: does the input-feedback-audio chain produce the sync feel the design needs? Is the visual rhythm guidance readable? Do players, after 5 to 10 minutes, report the experience as "playing the music" or as "tapping along to music?"


What the prototype *cannot* answer: (1) Whether the game's full track list will hold up across many tracks of varying genre, BPM, and complexity. The single track does not test the breadth of musical coverage. (2) Whether the game's long-arc engagement (an hour, three hours, a campaign) will hold up; the prototype only tests the second-by-second feel for short sessions. Both questions matter for the shipping game; both require later prototypes (a music-variety prototype testing several tracks across the design space, and longer-form playtests later in development).


This is a clean first-playable scope. The hypothesis is testable in 5 to 10 minutes per session, the scope is small enough to build in 3 to 4 weeks, and the limitations are honestly named. The team will know what they learned and what they did not.


**Q3.** A design exercise. You are working on a game and have a paper-prototype-validated core loop that involves cooking dishes to order in a small restaurant, with a clock that ticks down on each ticket. Now you are scoping the first playable. (a) Identify two high-risk hypotheses the first playable should test. (b) Identify three systems that should be out of scope. (c) Describe what data the team will look at to assess each hypothesis.


Hint
The paper has settled the choices. The digital is testing feel and pace.


**Answer:** (a) Two hypotheses. Hypothesis 1: the kitchen layout (player walks between stations to chop, cook, plate) produces a sense of *spatial flow* under the ticking clock, rather than feeling clumsy or frustrating. Hypothesis 2: the ticking clock on each order produces sustained mild pressure rather than continuous panic; that is, the clock's pacing creates the right amount of stress for the cozy-stressful aesthetic the game is targeting.


(b) Three out-of-scope systems. (1) The day-to-day economy: the prototype hardcodes a single shift with a fixed ticket list, no money tracking, no buying ingredients. (2) The customer-tier system: all customers in the prototype are generic, no patience varying by customer type, no special-order regulars. (3) The recipe-progression system: the prototype uses three to five recipes, all available from the start, no recipe unlocks, no recipe tree.


(c) Data collection for each hypothesis. For Hypothesis 1: watch where the player walks and whether their movement feels intentional or hesitant; ask post-session whether the kitchen felt navigable; time how many trips the player makes between stations in 5 minutes of play and whether the count seems comfortable. For Hypothesis 2: observe the player's posture during the play (relaxed body language vs hunched shoulders); ask post-session whether the clock felt motivating or stressful in a bad way; count how many tickets the player completed and how many they failed, and watch how their facial expressions changed when failure happened.


The data is qualitative. That is appropriate. Quantitative data ("completion rate is 73 percent") sounds rigorous but does not tell the team whether the feel is right; qualitative observation does. The first playable's job is to surface the feel, and feel is read primarily through human observation.


### Think Deeper


**Q1.** Section 8.3 holds that throwaway code should be cheap to throw away. But what if a team has limited engineering capacity, and the difference between "throwaway code" and "shipping-quality code" looks like the difference between "no game" and "a game"? Defend or rebut the chapter's position for the case of a small team where engineering bandwidth is the binding constraint.


**Discussion:** A real tension worth thinking through.


The chapter's position holds even for small teams, but the implementation must be adapted. The principle is that the first playable is for testing the design, and rushing it as if it were the shipping game leads to a worse shipped game. For a small team, the time saved by skipping prototyping is paid back later, often at a higher cost, because the design problems are harder to fix once the architecture has hardened.


But "throwaway" does not have to mean "duplicate effort." There are several strategies that preserve the principle while honoring the bandwidth constraint.


One strategy: build the first playable in a different, faster engine. GameMaker, Construct, or Godot can produce a playable prototype in days that would take weeks in Unreal. The throwaway is the prototype; the shipping engine is whatever the team will actually ship in. The small team's engineering effort during the prototype phase is on testing the design, not on producing reusable code.


Another strategy: build a "throwaway-friendly" architecture in the shipping engine, where the first playable's code lives in a separate folder that the team can delete cleanly. The shipping game's architecture is roughed in (entity systems, scene management, input handling) but the prototype's specific game logic is isolated. The team can throw away the game logic without throwing away the engine plumbing.


A third strategy: accept that the first playable code will be patched and refactored toward the shipping game rather than thrown away wholesale. This is the compromise the chapter warns against, but it is sometimes the only practical option. If the team chooses this path, they should at least be honest about it: the architectural decisions made for the prototype are now structural for the shipping game, and the design hypotheses the prototype tests should be chosen with this in mind. Test only the things the shipping game can actually flex toward.


The chapter's principle survives in each strategy. The principle is: do not let the prototype's code constrain the design. The implementation varies.


**Q2.** A counterfactual at the team level. Imagine two teams developing the same game from the same one-page design document. Team A spends 8 weeks paper-prototyping and 4 weeks on the first playable. Team B spends 0 weeks paper-prototyping and 12 weeks on the first playable. After 12 weeks, both teams have first playable builds. Which team is in a better position to ship a good game in another 12 months, and why?


**Discussion:** Team A is in a better position, but the analysis is worth working out carefully.


Team A's paper phase has validated the decision skeleton: which choices the player makes, how the systems interact, what the difficulty curve looks like, what the long-arc structure can support. The first playable can then focus narrowly on testing the digital feel, with the systemic questions already settled. After 12 weeks, Team A has design validation across both decision-structure (from paper) and feel (from prototype). They know what the game is and what it feels like.


Team B has built a first playable that took 12 weeks instead of 4 because each design decision in the prototype was a discovery process. Many of the decisions that Team A settled on paper had to be discovered in code, which is slower. Team B's first playable is probably more polished than Team A's (since they spent 3x more time on it), but the design underneath is shakier, because the systemic depth was not refined the way Team A refined it.


In the next 12 months: Team A starts the shipping game with a clear design, ready to focus on production. Team B keeps iterating in the prototype's codebase, discovering issues that Team A already resolved, and either rebuilds (paying the throwaway cost late) or carries forward shaky decisions. Team A ships a better game, on time. Team B ships a less-deep game, possibly late.


The exception: if the game's seed is feel-based and has no systemic depth, the paper phase is less useful and Team A's advantage shrinks. For a pure action game, the comparison narrows. But most games have systemic depth somewhere, and the paper phase is valuable for that part of the design even when the feel-based parts cannot use it.


The general lesson: time spent on the right kind of prototyping early pays off many-fold later. Time spent on the wrong kind of prototyping early (or no prototyping early) costs many-fold later. The trick is matching the prototype type to the design's seed.


## Chapter Summary


The first playable is a small, focused, in-engine build whose purpose is to test specific design hypotheses about the feel and pace of the core loop. It is built with placeholder art and audio, with throwaway code, scoped to the smallest thing that can produce useful design data. It is a test, not a ship.


The **80/20 rule of digital prototyping**: build the 20 percent of mechanics that test 80 percent of the design risk. Hardcode, skeletonize, or skip the low-risk systems. Concentrate the team's effort on the high-risk decisions, which are the ones the prototype can answer cheaply and which the shipping game cannot afford to discover late.


The **throwaway-code discipline** is cultural as much as technical. The team commits to discarding the prototype's code once it has produced its data, freeing them to write narrow, fast code that solves only the prototype's specific question. Resisting throwaway-ness is one of the most common ways teams end up with shipping games whose architectures they hate.


The first playable should test two to four specific hypotheses, not ten. Each hypothesis should be specific enough that a 20- to 40-minute playtest can produce an answer. Hypotheses should be aimed at high-risk design decisions, where the team is genuinely unsure whether the digital implementation will deliver the design's promise.


What the first playable does *not* test: long-arc design, full difficulty curves, full economies, visual design. These come later, with later prototypes or with the shipping game's own iteration.


Chapter 9 takes up **playtest design**: how to run the test sessions that the first playable enables. The design of the test is itself a design move, and most early-career designers run playtests badly. We will see why "the test is the design move" and how to ask questions that surface design problems rather than aesthetic preferences.

© Socratopia — socratopia.app← PreviousPaper Prototyping, Testing Core Mechanics Before CodeNext →Playtest Design, the Test Is the Design Move•*Chapter 9 picks up playtest design — because first playable only matters if someone tests it well. Want to list your own design risks first and pick the 20 percent of mechanics worth prototyping?

Download FreeSocratopia · No reading required · No language barrier