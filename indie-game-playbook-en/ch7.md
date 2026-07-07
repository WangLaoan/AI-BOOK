# Chapter 7: The "We Should Rebuild It" Temptation: When Refactoring Is Procrastination


Alex, month 7. Twenty puzzles are built. The code that runs them grew organically over the past months and is showing it. The rule-transformation system has three different ways of expressing the same idea, because Alex tried different approaches as the design evolved. The save system has a comment that says "TODO: refactor before puzzle 30." The build pipeline is held together with three shell scripts and a cron job. None of this is broken; all of it works; players will never see any of it.


On a Saturday morning, Alex sits down with coffee and thinks: I should rebuild the rule-transformation system. Cleanly this time. With the architecture I now understand. It would only take three weeks, and it would make the next twenty puzzles much easier to build. The current code is a mess and it slows me down every time I touch it.


The thought feels productive. The thought feels mature (Alex is taking responsibility for technical debt). The thought feels like the right move (Alex now knows what they did not know at month 0, and should refactor to reflect the new understanding). The thought passes Alex's own quality check and seems honest.


My subject here is that thought, and why it is almost always wrong at month 7 of an 18-month project. The rebuild temptation is one of the most expensive failure modes in indie game development specifically because it does not look like a failure mode. It looks like good engineering. It looks like the responsible move. And in the abstract, it sometimes is. But in the indie context, in the middle of a project, it almost always isn't. The rebuild costs more than predicted, fails to deliver the promised speedup, and consumes the months that should have gone to making the game.


## 7.1 What the Rebuild Temptation Actually Is


The rebuild temptation has three components that need to be named separately, because they are different things bundled into a single feeling.


*Component 1 — Real technical debt*: There is real debt in Alex's code. The rule-transformation system does have three ways of expressing the same idea. The save system does need attention. The build pipeline is fragile. The debt exists; the developer is not imagining it.


*Component 2 — A different and better way of organizing the work, visible from where you are now*: Alex did not know at month 0 what they know at month 7. The architecture they would design if they were starting today would be different and probably cleaner. This is also real and is not a flaw in Alex; it is the normal consequence of having learned from doing the work. The developer is not imagining this either.


*Component 3 — Procrastination wrapped in the language of engineering responsibility*: This is the third component, and it is the one the developer cannot easily see. The desire to rebuild is partly the desire to avoid the next twenty puzzles, the marketing work that is approaching, the playtesting transition that is coming. Rebuilding is a way to be productive without making forward progress. It produces real artifacts (cleaner code) without requiring the developer to do the unrewarding implementation work of finishing the game.


The trap is that components 1 and 2 are real, and the developer can argue for the rebuild on the basis of those components alone. The argument sounds responsible and sound. Component 3, the procrastination component, is invisible from inside. The developer does not feel like they are procrastinating; they feel like they are doing engineering work. The procrastination is hidden by the legitimate reality of components 1 and 2.


### Common Misconception


The misconception is that rebuilding is the right response to technical debt. In multi-year production systems where debt compounds across maintenance, sometimes it is; in an indie project at month 7 of 18, it almost never is. The project is *finite*: the total code is bounded; post-launch maintenance is bounded (Chapter 19). The standard "pay down debt to avoid compounding cost" reasoning does not apply directly. The calculation is whether the rebuild's cost in remaining-project-hours is less than its savings in remaining-project-hours — and it almost never is, because rebuilds reliably take 1.5-3x their estimate while savings accrue over a shorter horizon.


## 7.2 The Ship-the-Ugly-Version-First Decision Rule


The decision rule is: **ship the ugly version first.** Then, if the project succeeds enough to warrant a sequel or a major post-launch overhaul, rebuild for that. Until then, the ugly code stays.


### Definition: Ship the Ugly Version First


A decision rule that says: when faced with a choice between (a) refactoring existing working code that has design problems but works, and (b) using the remaining time to add features and polish, choose (b) until the project is shipped. The ugly version is shippable; the rebuilt version may or may not be. The shipped game has revenue and player feedback; the rebuilt code has neither.


The rule has exceptions, but they are narrow. The exception is when the ugly code is producing concrete, measurable, ongoing cost in your daily implementation work that the rebuild would eliminate, *and* the rebuild cost is less than the projected ongoing cost over the remaining project duration. Note the strict structure: concrete (not "it feels bad"), measurable (you can name how many hours per week you lose), ongoing (the cost recurs), and the rebuild has been honestly estimated against project remaining time.


Most rebuild urges fail this strict test. The ugly code does not actually cost measurable hours per week; it costs vague feelings of dissatisfaction. The rebuild has been mentally estimated at three weeks; in reality, it will take eight or twelve weeks, will introduce new bugs that take additional time to find and fix, and will eat into the polish phase. The savings, even if accurately estimated, accrue over the remaining 11 months at a rate that does not pay back the rebuild's cost.


For Alex's rule-transformation system specifically: yes, the system has three ways of expressing the same idea. Is the redundancy actually slowing puzzle 21 down measurably? Probably not. Alex can build puzzle 21 by picking one of the three ways and using it. The redundancy is aesthetic; the puzzle work is unaffected. Cut. Ship the ugly version.


## 7.3 The Rebuild Has Hidden Costs


When indies estimate the cost of a rebuild, they almost always estimate only the *implementation cost* of the new version: how long it takes to write the new code. The estimate misses several other significant costs.


*Cost A — Regression introduction*: the new code will have bugs that the old code did not. Some of these bugs will be subtle and will take days to find. The new system may not exactly reproduce a behavior of the old system that you depended on without realizing. The discovery and fix of these regressions is real, large, and almost never budgeted.


*Cost B — Test rewrites*: the existing code has tests (formal or informal; even "I know the existing puzzles work because I have played them" is a kind of test). The new code does not have the same tests. Rebuilding the test coverage takes nontrivial time and is often skipped in haste, which then converts to additional regression cost in cost A.


*Cost C — Loss of recent context*: the rebuild requires you to re-learn parts of the system you had recently internalized. The original code's idiosyncrasies were in your head; the new code's idiosyncrasies have to be developed. This is a productivity hit during the months immediately after the rebuild.


*Cost D — Opportunity cost*: the rebuild's hours come out of the project's hour budget. If you spend 8 weeks on a rebuild that delivers 4 weeks of savings, you have net-lost 4 weeks. The opportunity cost is the work you did not do during the rebuild.


*Cost E — Demoralization risk*: rebuilds often coincide with motivation phases. A rebuild that drags on starts to feel like the original symptom (the loss of forward motion that prompted it) without the original cause (working on game features). Some rebuilds end with the developer abandoning the project entirely, because the rebuild consumed the rest of the developer's motivation and produced no shippable output to refuel it.


Stacking these costs, the honest expected cost of a "three-week rebuild" is typically 8 to 14 weeks of project time, with material risk of project abandonment. The honest expected savings, even if the rebuild is perfectly successful, are typically 1 to 3 weeks of accumulated convenience over the remaining project. The trade is not close. The rebuild is almost always net negative.


## 7.4 The Sunk-Cost Wrapping


A related dynamic: rebuilds are sometimes promoted by a sunk-cost reasoning in disguise. The developer has invested seven months in the project. The code is ugly. The developer feels the investment requires that the codebase be "worthy" of the effort. The rebuild is framed as "honoring" the investment by producing code that does justice to the seven months.


This is sunk-cost reasoning wrapped in aesthetics. The seven months are gone; nothing the developer does now changes that. The next 11 months can be used to ship a game with ugly code (which honors the seven months by producing the shipped game) or to rebuild and possibly ship with cleaner code (which honors the seven months by producing... nicer code, possibly without the shipped game). The first option is the one that converts the investment into actual outcome.


Honoring sunk effort is a feeling, not a strategy. The strategy is shipping. The shipped game is what the investment was for.


## 7.5 Worked Application: Alex's Saturday Morning


Alex, on the Saturday morning when the rebuild temptation arrives, runs through the three components.


*Components*: the technical debt is real (component 1); the better architecture is visible (component 2); and the procrastination question (component 3) is the one to check. Alex asks honestly: is the rebuild the thing I am most attracted to right now because it lets me avoid building puzzle 21, which I have been putting off for two days? After honest reflection: yes, that is part of why the rebuild idea is attractive this morning. Component 3 is present, even if not the whole story.


*Ship-the-ugly-version-first test*: is the rule-transformation system's redundancy producing measurable hours per week of slowdown? Alex tries to estimate: maybe 30 minutes per week of confusion when picking which expression to use. Annualized, that is about 25 hours over a year. The rebuild's honest estimate is 8 to 12 weeks of project time, which is 240 to 480 hours of effort. The ratio is one to ten or worse. The rebuild does not pay back.


*Exception check*: does the ugly code produce concrete, measurable, ongoing cost? No. Does the rebuild's cost honestly fit within the remaining project budget? No, not without displacing planned core work.


*Decision*: do not rebuild. The rule-transformation system stays as is. Alex commits to building puzzle 21 today, with one of the three available expressions, and accepts that the choice produces 30 minutes per week of low-grade friction for the rest of the project. The friction is paid; the rebuild is avoided; the project moves forward.


Alex also adds the rebuild idea to a "post-launch / sequel ideas" file, where it can be reconsidered if the game ships and warrants a sequel. The sequel codebase, if it happens, can be designed with the architecture Alex now sees. The current codebase will not be that architecture, and that is fine.


## 7.6 When Is a Rebuild Actually Right


There is a narrow band of cases where the rebuild is right, and they should be named so that the recommendation is not absolute.


*Case 1 — The code does not actually work*: if the existing implementation has structural bugs that prevent it from doing what the game requires (not aesthetic flaws but functional failure), the rebuild may be necessary because the alternative is shipping broken code. The diagnostic: are players going to notice this as a bug? If yes, the rebuild is justified. If no, the rebuild is aesthetic.


*Case 2 — The remaining project requires capability the current system genuinely cannot provide*: if the project's later features need a capability that the existing architecture cannot support without rebuild, the rebuild may be necessary. The diagnostic: can you actually demonstrate the existing system's limit (try to add the capability and see what breaks), or is the limit assumed? Many "the system can't do X" claims dissolve under direct attempt; the system can do X, awkwardly. Awkwardly working is fine for a shippable project.


*Case 3 — The cost is genuinely small and the savings are large*: a one-week refactor that saves three weeks of remaining work is a clear win. These cases are rarer than the developer's estimate of them, because rebuild costs are reliably underestimated and savings are reliably overestimated, but they do exist. The diagnostic: have you actually done a similar rebuild before and can you honestly estimate the cost based on that history?


In all three cases, the rebuild should be budgeted explicitly, with a hard time limit. "Two weeks; at the two-week mark we evaluate whether to continue or to revert to the original code." The time limit prevents the rebuild from consuming the project under its normal cost-overrun pattern.


The cases above account for maybe 10% of rebuild urges. The other 90% are the ship-the-ugly-version-first situation, where the right move is to leave the code alone.


The cultural framing matters one last time before the exercises: in software engineering generally, taking technical debt seriously is a virtue. In indie game development, taking the *bounded nature of the project* seriously is the virtue; over-applying production-system engineering principles to a finite project is a category error. The shipped game's code is almost always ugly. The ugly code is the cost of shipping; the clean code is the cost of not shipping. When you hear an indie say "the rebuild was the best decision I made," respect the experience but do not generalize: the base rate of mid-project rebuilds going well is much lower than published cases suggest.


## 7.7 What the Postcard View Doesn't Show


The published indie discourse contains occasional retrospectives celebrating mid-project rebuilds: "we switched engines at month 10 and it saved the project"; "the refactor at month 14 was the best decision we made"; "we threw out six months of code and rebuilt cleanly, and it shipped." These retrospectives exist; they are real; they describe genuine experiences.


What is structurally invisible is the median outcome of mid-project rebuilds, which is project abandonment. For every retrospective celebrating a successful mid-project rebuild, there are many developers whose rebuilds consumed the project's remaining time and energy, who never shipped, and who never wrote a retrospective. The unshipped projects do not produce content; the developers move on (to other projects, to non-game work, away from indie entirely) without publishing the postmortem. The published record systematically over-represents the successful rebuild and under-represents the project that was killed by a rebuild urge.


The cumulative effect on aspiring indies is that the rebuild urge appears more likely to succeed than it actually is. The developer in the middle of a rebuild urge reads the celebratory retrospectives and concludes "this seems to work for others"; what they cannot read is the much larger population of similar urges that ended badly. The selection effect is the same one §1.4 warned about for project selection and §2.5 warned about for solo-scope ambition: the visible cases are unrepresentative tail events; planning your behavior to match them reproduces the failure mode that the tail events survived through luck.


The honest reference: when you read a successful mid-project rebuild retrospective, ask what conditions made it work — narrow scope, specific time budget that was actually held, a single demonstrated limitation rather than a vague feeling, real new information that updated the original architecture decision. If the conditions are absent in your case, the retrospective does not generalize; the median outcome is the relevant calibration, and the median is project loss.


## 7.8 Decided vs Defaulted


The Defaulted path on the rebuild urge is to follow the urge whenever it feels strong enough. The urge arrives on a Saturday morning; the developer begins refactoring without explicit time budgeting or success criteria; the refactor expands as new structural problems become visible; the original two-week estimate becomes six weeks; the rest of the project is compressed against a launch date that no longer fits. The rebuild's hidden costs (§7.3) are paid one at a time, each one feeling smaller than the totaling reveals.


The Decided path is the three-component check (real debt, visible better architecture, procrastination component honestly assessed) applied before any refactoring begins. If components 1 and 2 are real but component 3 is present, the urge is procrastination wearing engineering clothes; cut the urge, leave the code alone, ship the ugly version. If a rebuild is genuinely justified by the narrow exception cases (functional failure, demonstrated capability gap, honestly bounded cost), the rebuild is time-budgeted explicitly: a hard time limit (one to four weeks depending on scope), an explicit success criterion at the limit, and a commitment to revert to the original code if the limit is exceeded without success.


Defaulted is what happens when the rebuild's local feedback (cleaner code, clearer architecture, the satisfaction of fixing something that bothered you) is the only signal the developer uses; the global cost (remaining project budget, opportunity cost on planned work) is invisible in the moment. Decided is the structural defense: the global cost is made visible at the start, and the rebuild is approved or rejected against the global cost rather than the local satisfaction.


## 7.X Exercises


### Concept Check


**Q1.** Name the three components of the rebuild temptation. Which one is hardest to see from inside, and why?


Hint
Two are visible reasons; one is hidden.


**Answer:** The three components: (1) real technical debt in the existing code; (2) a visible-from-now better architecture the developer didn't know at the start; (3) procrastination wrapped in the language of engineering responsibility. The hardest to see from inside is the third — the developer doesn't experience it as procrastination but as engineering responsibility, with components 1 and 2 providing real cover. The rebuild feels honest because parts of it are honest; the procrastination is hidden inside the honest parts.


**Q2.** Why does standard "technical debt should be paid down" reasoning not apply directly to indie projects?


Hint
The cost structure differs.


**Answer:** Standard technical-debt reasoning is calibrated to production systems with multi-year maintenance horizons, where debt compounds across years. In an indie project the horizon is finite: ship, then bounded post-launch patches (see Chapter 19). Debt's cost doesn't compound across years because there aren't years of maintenance. The calculation reduces to: does the rebuild's cost (in remaining-project-hours) exceed its savings? Almost always yes — rebuild costs reliably exceed estimates by 1.5-3x and savings accrue over a shorter horizon than the rebuild covers. The cost structure of a 6-to-12-month finite project is simply different.


**Q3.** What is the ship-the-ugly-version-first decision rule, and under what conditions does it admit an exception?


Hint
The exception conditions are narrow and structural, not aesthetic.


**Answer:** When choosing between refactoring existing working code and using remaining time to add features and polish, choose the latter until shipping. The shipped game produces revenue, player feedback, and career progress; rebuilt code does not. The narrow exceptions: (1) existing code doesn't actually work and would ship broken (functional failure, not aesthetic); (2) later cut-list features require a capability the current system genuinely cannot provide (demonstrated by attempt, not assumed); (3) the rebuild's cost is honestly small and savings honestly large, calibrated by past rebuilds. In all exceptions, budget the rebuild explicitly with a hard time limit. Without all conditions honestly met, the ugly version ships.


### Application Problems


**Q1. (Spine-project)** Alex finished the Chapter 7 analysis on Saturday morning and decided not to rebuild the rule-transformation system. On Monday, Alex starts puzzle 21 and finds that they are spending 90 minutes deciding which of the three expression styles to use, and another 30 minutes implementing in their chosen style. The friction is worse than Alex predicted on Saturday. Should Alex revisit the rebuild decision?


Hint
New data can change a decision. The question is whether this data changes it.


**Answer:** Alex should revisit the analysis, but the revisit should be careful and structured, not impulsive.


The new data: actual measured friction for one puzzle is 90 + 30 = 120 minutes of overhead, which is higher than Alex's Saturday estimate of 30 minutes per week. If this is the new baseline, the annualized friction is much higher: about 5 hours per puzzle remaining (assume 30 puzzles remaining at one per week), totaling roughly 150 hours over the remaining project. Compared to a rebuild estimate of 240 to 480 hours, the friction-vs-rebuild trade is closer but still favors not rebuilding (the rebuild cost still exceeds the friction cost).


But the analysis should not depend on a single data point. The first puzzle's friction may be unusually high (Alex was deciding fresh; subsequent puzzles can reuse the chosen style and avoid most of the 90-minute decision time). The honest revisit:


1. Continue puzzles 21, 22, 23 with the *same* chosen expression style. Measure the friction for each, and see whether the 90-minute decision time was puzzle-specific (it will not recur) or recurring (it will).
2. After three puzzles, re-estimate the annualized friction with real data.
3. Re-run the rebuild trade-off calculation with the updated estimate.


If the friction stays high (say, more than 60 minutes per puzzle of overhead), the rebuild trade gets close, and a narrower scoped refactor (not a full rebuild but a deliberate effort to consolidate to one expression style across the existing puzzles, taking maybe 2 weeks) becomes a reasonable option. This narrow refactor differs from the full rebuild Alex was considering on Saturday: it does not redesign the architecture; it just eliminates the redundancy. The narrow refactor's cost is lower and its savings are achievable.


If the friction drops after the first puzzle (because the decision-time was puzzle-specific), the original decision stands.


What Alex should not do: rebuild the whole system on the basis of one puzzle's overhead. Single data points produce noise; decisions on single data points reproduce the same overoptimistic-estimation problem that the rebuild's full-cost analysis was designed to avoid. Three puzzles' worth of data is the smallest honest sample.


**Q2.** A developer is at month 11 of an 18-month project and is considering a rebuild of their save system because they have just discovered that the save system will not support a planned feature in months 14-15 (the planned feature is on the cut list as core; cutting it is not an option). Apply the rule: is this rebuild justified?


Hint
This sounds like exception case 2, but check it carefully.


**Answer:** This case maps to exception case 2 (the project's later features require a capability the current system genuinely cannot provide), and the rebuild may be justified. But the rule demands careful checking, not acceptance at face value.


The checks:


1. *Is the limitation demonstrated, not assumed?* Has the developer actually attempted to add the planned feature to the existing save system and observed the specific failure, or is the conclusion based on inspection of the code? If demonstrated by attempt, the limitation is real. If assumed by inspection, attempt it first; the assumed limitation often dissolves under direct attempt.


2. *Is the planned feature core, or is it cuttable?* The case says the feature is core and cutting is not an option. But the instinct to ask is: under what conditions would it be cuttable? If the developer is willing to compromise the feature (a simpler version that the existing save system can support), the rebuild may not be needed. If the feature is genuinely uncompromisable (the project's value depends on it), the rebuild is necessary; if the feature is core only because the developer is attached to it, the cut may be the cheaper move.


3. *Can a narrower fix work?* A full rebuild of the save system is a large undertaking; a narrow change (extending the existing save system with the specific capability needed for the planned feature) is often possible. The diagnostic: can you write down exactly what capability is missing, and design the minimum change that adds it without rebuilding the rest? If yes, the narrow change is the right move; if no, the rebuild may be the right answer.


4. *Is the rebuild's cost honestly fit within remaining time?* At month 11 of an 18-month project, 7 months remain. A rebuild estimated at 8 weeks (Alex's earlier estimate) leaves 5 months for the remaining work plus the rebuilt feature. Is that enough? Honest estimation of remaining work suggests probably not; the launch will slide. Is the slide acceptable, or does the launch date matter (it usually does)?


If the limitation is demonstrated, the feature is genuinely uncompromisable core, the narrower fix is not possible, and the cost honestly fits the remaining time: the rebuild is justified. The recommendation: do the rebuild, with a hard time limit (e.g., 4 weeks, after which revert if not done), and accept the launch slide if the rebuild succeeds.


If any of the conditions fail: the rebuild is not justified yet. The honest move is to address whichever condition fails (demonstrate the limitation, reconsider the feature's necessity, attempt the narrow fix), and then re-evaluate.


The case for the rebuild is the strongest the rule recognizes, but the conditions must still be checked rather than assumed. Real rebuilds at month 11 often run into the cost-overrun pattern and consume month 17 of an 18-month project, with the result that the project ships late or unfinished.


**Q3.** A developer argues: "You're too cautious. Writing ugly code feels bad and produces worse work. A clean codebase makes me more productive. The rebuild is worth it for the productivity boost alone." Defend or push back.


Hint
The argument has a real component and an unsupported component.


**Answer:** The argument's real component is the productivity effect of working in clean code. This is genuine; aesthetic experience of code does affect developer state and probably affects output quality somewhat. The argument should not be dismissed entirely.


The argument's unsupported component is the magnitude claim. The productivity boost from working in clean code is, empirically, modest in most cases — maybe 5 to 15% over the long run. The cost of the rebuild that produces the clean code is large: typically 8 to 14 weeks of explicit project time, plus regression-finding costs, plus opportunity cost. For the productivity boost to pay for the rebuild, the boost would have to produce time savings exceeding the rebuild cost, applied to the remaining project. A 10% productivity boost over the remaining 5 months produces approximately 2 weeks of savings; a rebuild costing 10 weeks net-loses 8 weeks. The trade is not close.


The argument also conflates two effects: working in clean code feels better (aesthetic and mood effect) and produces better output (quality effect). The first is real and probably correct. The second is much weaker than developers tend to assume; the dominant determinant of indie project output quality is consistent forward motion, not codebase aesthetics. Most shipped indie games have ugly code by their own developers' admission. The ugly code does not visibly compromise the games; the consistent forward motion is what produced the games.


A useful synthesis: the developer's preference for clean code is legitimate and should be respected when the cost is small (small refactors during natural breaks in the work, between phases, or during very low-energy days that are not productive for game work anyway). It should not justify a multi-week rebuild that consumes a meaningful fraction of the remaining project, because the productivity boost does not pay for that cost. The caution against rebuilding is not aesthetic preference for ugly code; it is the structural calculation about the cost of large rebuilds in finite projects. The calculation does not change because the developer feels strongly about it.


**Q4. (Self-diagnosis)** Think about your own current or past projects: have you done a mid-project rebuild? If yes, did it pay back as expected, or did it consume more time than predicted and contribute to a late or abandoned project? What would you do differently now?


Hint
The honest answer is often that the rebuild was a step toward project trouble.


**Answer:** This is a self-diagnosis; the answer is yours. Patterns commonly seen:


If you have done a mid-project rebuild that worked (delivered on its promise, project shipped well, retrospect feels positive): congratulations; you are in the minority that the public retrospectives are drawn from. But check: was the rebuild small in scope and time-budgeted, or was it large? Small budgeted rebuilds work more often than large unbudgeted ones. If the rebuild was small, it would have qualified as one of the narrow exceptions; if the rebuild was large and still worked, you are in the rare-success population, which is real but is not the basis for planning future rebuilds.


If you have done a mid-project rebuild that did not pay back (took longer than expected, project shipped late or did not ship, retrospect is mixed or negative): you are in the more common population, and the analysis here is calibrated to your experience. The pattern is recognizable: the rebuild felt right at the time, was justified by component 1 (real debt) and component 2 (visible better architecture), proceeded under the procrastination motivation of component 3, exceeded its estimated cost, and consumed time the project needed elsewhere. Future you can apply the three-component check before the next rebuild urge: check for component 3 honestly; estimate the cost realistically (multiply your gut estimate by 2); confirm the savings are real and accrue over enough of the remaining project to pay back the cost. Often the answer will be: do not rebuild.


If you have not done a mid-project rebuild but have felt the urge and resisted: good. The instinct is right. The urge will return; the three-component check gives you a reliable way to evaluate it each time.


If you are currently in a rebuild and reading this chapter mid-rebuild: finish what you started (the sunk cost is committed) but evaluate whether to continue past the next checkpoint. Set a time limit (1 to 2 weeks from now); at the time limit, evaluate honestly whether the rebuild is on track to deliver. If yes, continue with a fresh time limit. If no, revert to the original code; the rebuild's partial work is sunk and cannot be recovered, but the remaining project can be saved.


Across cases: the rebuild urge is one of the most reliable forms of motivated reasoning in indie work, and developing a reliable way to evaluate it (and the willingness to apply it honestly) is one of the most important judgment skills the slog teaches.


### Think Deeper


**Q1.** I'm arguing that the rebuild urge is partly procrastination wrapped in engineering responsibility. If this account is right, what *other* common engineering practices in indie work might be similarly dual-purpose?


**Discussion:** Several candidates.


*Comprehensive test-suite building mid-project*: testing is good, but "writing tests" can serve as productive-feeling work that avoids design and content work. Honest indie test discipline is selective — test what is hard to verify by playing, test what regresses repeatedly, skip what is easy to check by hand.


*Documentation-writing mid-project*: in solo indie work the developer will not re-read most of it (they remember the system), and no one else ever will. Honest documentation is one-line comments where future-you will be confused, plus one "decisions made" file. Beyond that, it is the rebuild urge in a different form.


*Engine or framework migration*: always justified by a real limitation, always more expensive than estimated. Ship in the original tools; migrate, if at all, for the next project.


*Build-pipeline polish*: sophisticated CI, deploy automation, asset pipelines. Good in production systems; in a solo finite project, the rebuild urge in infrastructure form.


The common pattern: legitimate engineering practice + finite-project context = the practice may not be worth its cost. Developers who came from larger-team work are at higher risk of importing practices designed for situations the indie project is not in.


**Q2.** I'm claiming that ugly code at ship time is the configuration shipped indie games are actually in. If this is true at the population level, what does it suggest about how developers should psychologically prepare for shipping?


**Discussion:** If shipping with ugly code is the norm, the developer's psychological work is partly accepting this in advance. The implicit comparison standard — clean code at ship — is one almost nobody meets; accepting the gap removes a pre-launch anxiety that is not warranted by the situation.


This implies preparing for the post-launch experience of looking at the code and feeling embarrassed. The embarrassment is normal and is not evidence the project is poorly done. Player experience does not depend on code aesthetic, and the embarrassment fades as the game gets feedback and use.


It also implies preparing for the next-project temptation. Developers who finish with ugly code often vow the next will be clean from the start. The vow is reliably broken: shipping pressure and learning always produce ugliness. It is the same fantasy fuel that produced the rebuild urge here.


Many experienced indies treat each project as a discrete unit and do not build on prior code, because the prior project's ugliness becomes the next one's friction. Indie development is about shipping. Beautiful code that does not contribute to the game in players' hands is one of the most seductive forms of not-contributing, because it feels productive.


**Q3.** Consider a related case: a developer is at month 10 and is considering switching engines (Unity to Godot, or similar). The reasons given are mostly aesthetic (the developer dislikes their current engine's patterns) and partly practical (some specific feature is awkward in the current engine). Apply the same analysis: how should they evaluate this?


**Discussion:** Engine switches mid-project are structurally similar to rebuilds; the same analysis applies, with engine-specific costs that exceed a normal rebuild: asset re-import (art, audio, animation, physics), scripting-language change (all gameplay code rewritten, not re-architected), tooling change (old muscle memory becomes drag for weeks), and knowledge loss (10 months of accumulated quirks gone). Honest cost: typically 3-6 months of effective time, with high probability of abandonment due to motivation collapse during the switch.


Evaluation: aesthetic dislike and the awkward feature are real, but the procrastination component is almost certainly present — the switch is a way to feel productive without forward progress. Ship in the current engine; engine choice is invisible at the player level. If the awkward feature is actually blocking, attempt the narrow fix in the current engine — it almost always works, awkwardly. Genuinely impossible is rare.


Recommended decision: do not switch mid-project. Finish, ship, and evaluate engines fresh for the next project using Chapter 1's filter-and-scope analysis, not the stance "anything but Unity." The current frustrations are a function of this project, not just the engine, and are a poor basis for the next project's choice.


## Chapter Summary


The rebuild temptation has three components: real technical debt, visible-from-now better architecture, and procrastination wrapped in engineering responsibility. Components 1 and 2 are honest and visible; component 3 hides inside them, letting the urge pass the developer's own quality check while being substantially avoidance.


The ship-the-ugly-version-first rule: when faced with a choice between refactoring and adding features, choose features until the project is shipped. Exceptions are narrow — the code is functionally broken; later features genuinely cannot be added without rebuild (demonstrated, not assumed); the rebuild's cost is honestly small and savings are honestly large. Rebuilds have hidden costs (regression introduction, test rewrites, lost context, opportunity cost, demoralization); honest estimates of "three-week rebuilds" are typically 8-14 weeks, with material project-abandonment risk.


"Pay down technical debt" reasoning applies to multi-year production systems where debt compounds. Indie projects are finite; applying production-engineering principles is a category error. Alex declined to rebuild the rule-transformation system, accepted 30-90 minutes per week of friction, and shipped with ugly seams players will not see.

© Socratopia — socratopia.app← PreviousFeature Creep That Looks Like Progress: The Failure Mode That Feels Like VelocityNext →The Friends-and-Family Playtest Blindspot: Why Your Friends Don't Help You Find Bugs•*Alex accepted 30-90 minutes per week of friction with the ugly code and shipped with seams players will never see. Next time the rebuild urge hits you, want to unpack the three components together and see how much of it is actually procrastination in disguise?

Download FreeSocratopia · No reading required · No language barrier