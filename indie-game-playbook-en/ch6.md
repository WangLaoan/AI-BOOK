# Chapter 6: Feature Creep That Looks Like Progress: The Failure Mode That Feels Like Velocity


Alex is at month 5. The crisis has lifted. Energy is back. On a Tuesday evening, Alex sits down to build puzzle 12, looks at the cut-list document from Chapter 2, and notices a new idea that just struck them on the walk home: what if there was a *meta-puzzle layer* in which solving normal puzzles in a specific order unlocked a hidden meta-puzzle? It would be elegant. It would add depth without adding much puzzle-design work, since the meta-puzzles would be combinations of existing rules. It would give the game a satisfying late-game payoff.


Alex spends the evening prototyping the meta-puzzle layer. They make real progress. The prototype works. The new idea feels fresh and alive. Alex closes the editor feeling great about the project for the first time in weeks.


This is feature creep, and the trap of it is in the last sentence. The first time after a crisis that the project feels alive again, the energy is so welcome that it overrides the discipline that should be filtering it. The new feature feels like recovery. It is in fact a different mechanism: the introduction of newness back into a project that had run out of it. The newness, not the merit of the feature, is what feels good. Alex did not add a feature because it was the right feature; Alex added a feature because Alex had crashed and needed the new-thing reward to feel motivated again.


My subject here is the failure mode of feature creep specifically as it operates in the indie middle-of-project: the period after the month-4 crisis lifts but before the polish phase begins, roughly months 5 through 12 for a typical 18-month project. Most scope-discipline literature treats feature creep as a problem of insufficient planning. I'm arguing something different: in the indie context, feature creep is most often the symptom of a motivation system that has discovered an exploit, and the exploit is "introduce newness to get the newness reward back."


## 6.1 Why Feature Creep Feels Like Progress


Feature creep, as a phenomenon, is well known: developers add features beyond the planned scope, the project grows, the shipping date slides. What is less well documented is *why it feels good while it is happening*.


Feature creep feels like progress because it produces real artifacts. The meta-puzzle prototype Alex built on Tuesday night is real code, real puzzles, real working software. Alex made a thing that did not exist before. By any local measure (lines of code, design problems solved, prototypes built), Alex was productive. The local measure is what the developer perceives in the moment, and the local measure says "good evening of work."


What the local measure does not capture is the *direction* of the work. The meta-puzzle layer is not on the cut list. The hours spent on it are hours not spent on the cut-list work that does remain. The remaining cut-list work has not been reduced; the available hours have. The relationship between scope and time has gotten worse, even though the local measure said it got better.


This is the structure of all motivated cognition: the local feedback is good (it felt productive, it felt right), and the global feedback is bad (the project is now further from shippable than it was this morning). The discrepancy between local and global feedback is the engine of feature creep. The developer sees the local signal clearly and the global signal not at all, and acts on what they see.


### Common Misconception


The misconception is that feature creep can be prevented by being "disciplined" — having strong willpower about not adding features. Willpower-based discipline does not scale across an 18-month project (willpower runs out, per Chapter 5). The cure is structural, not motivational: the written cut list, periodic re-examination against the three-month forced-ship test, and explicit treatment of any scope addition as a negotiation against the cut list rather than a free addition. A feature added without the negotiation is not undisciplined willpower failure; it is the absence of a structural check.


## 6.2 The Three-Month Forced-Ship Test


The most reliable structural test for feature creep is the three-month forced-ship test. It is a thought experiment with a simple form:


If you had to ship the game in three months from today, what would you cut?


Write down the list. The list is what would have to come out for the game to ship at the three-month horizon. Compare the list to your current cut list. The features on the three-month list that are not already on the cut list are features that have crept in since the cut list was written. Either they belong on the cut list now (most likely) or they should be promoted to core with a corresponding cut elsewhere (rarely, and only with explicit reasoning).


The test does two things. First, it makes the scope situation legible: you cannot run the test without confronting the gap between your current scope and your shippable scope. Second, it surfaces the creeping features specifically: any feature that is on the "would have to cut" list is a feature that should not have been added without negotiation.


For Alex at month 5, the three-month forced-ship test reveals the meta-puzzle layer as the feature that would be cut first if shipping were forced. The meta-puzzle layer is not yet so embedded in the project that it would block shipping (a few hours of work could remove it cleanly). The test names it as creep. Alex's response options are: (a) cut the meta-puzzle layer back out of the project, returning to the cut list; (b) promote the meta-puzzle layer to core, with explicit corresponding cuts of equivalent hours from existing core features; (c) move the meta-puzzle layer to wishlist, where it will be implemented only if core ships early.


Option (a) is the default. The feature was not negotiated; the negotiation now would have to overcome the prior that the original cut list was correct. Option (b) is rare and demands a strong case (why is this newly necessary?). Option (c) is the moderate middle, but is itself dangerous: a wishlist item that was added under post-crisis motivation often becomes a "soft core" that the developer protects from cuts later. The honest default is (a), and Alex should commit to it unless the case for (b) is concrete.


The test should be run roughly monthly during the middle-of-project phase, and quarterly during slower-changing phases. It does not require any tooling; it requires honesty and the willingness to remove work you have already done. The removal is psychologically the hardest part, and most developers refuse it. Most developers also ship late or never.


## 6.3 The Cut List Is a Living Document


The cut list from Chapter 2 is not a one-time exercise. It is a living document that needs maintenance. Each time you discover a new feature opportunity, the discovery enters the cut list as a candidate, not as a default addition. Each time you complete a core feature, the cut list updates to reflect the new state.


What the cut list does *not* do: it does not protect itself. The developer protects it, by treating any scope change as a documented decision against the cut list. A feature added without a cut-list update is undocumented scope, and undocumented scope is invisible — which means it cannot be reasoned about, defended, or honestly evaluated. Invisible scope is the canonical state of creeping projects.


A practical structural recommendation: keep the cut list in a file in the project repository, alongside the code. Every time you add a feature, edit the cut list. Every time you have an idea, write it in a clearly marked "ideas" section of the cut list with a date, and decide each one against the cut list within a few days. Ideas that are not promoted to core or wishlist within a week become cut by default. The default-cut-after-a-week is a key structural property: it converts unilateral scope addition into explicit promotion, and most ideas do not survive promotion when they have to compete against existing core.


## 6.4 The Scope-Discovery Pattern


There is a related but distinct phenomenon worth naming: *scope discovery*. Sometimes, in the course of implementing a planned feature, you discover that the feature is actually two features, or that it depends on infrastructure work you had not budgeted, or that it cannot be made fun without an adjacent feature you did not plan. The discovered work is not feature creep in the willpower-failure sense; it is real new information about what the cut-list features require.


The honest response to scope discovery is to update the cut list with the new information: either add the discovered work (with corresponding cuts elsewhere to maintain hour budget), or downgrade the original feature (the version of the feature that survives is now smaller, and the dropped sub-feature joins the cut list).


The honest response is *not* to absorb the scope discovery silently into the project's hour overrun. Silent absorption is how the 18-month project becomes the 24-month project: scope discovery accumulates across features, each absorption seems small, the total becomes invisible until it is large.


Distinguishing creep from discovery is part of the cut-list discipline. Creep is "I had a new idea while making coffee." Discovery is "I tried to implement X and X requires Y, which I did not budget." The two have different remedies. Creep gets cut. Discovery gets renegotiated. Both go through the cut list document.


One pattern worth flagging: when you read about a successful indie's shipped game, try to estimate what was *not* in it. Most of what was not in the game was features the developer wanted, considered, prototyped, and removed before shipping. The visible game is the surviving subset; the daily scope hygiene that produced it is invisible from outside. New indies looking at famous shipped games and saying "I should be able to do that" are missing the cut-list discipline that made the famous game achievable in the first place.


## 6.5 What Alex Actually Did with the Meta-Puzzle Layer


The §6.1 narrative ends with Alex applying the cut list cleanly: the meta-puzzle layer is creep; it goes on the cut list as cut; the project continues. That is what Alex *should* have done. What Alex actually did, the first time, was different, and is worth naming because it is the recognizable failure mode that the clean version glosses over.


Saturday morning analysis went well. Alex identified the meta-puzzle layer as a candidate; ran the three-month forced-ship test; decided the layer should be cut. So far so good. But on Sunday afternoon, Alex sat down to formally update the cut list, and the cut entry felt unduly harsh. The idea was *good*. The prototype already worked. Cutting felt like throwing away a real piece of design work for the sake of bureaucratic tidiness. Alex compromised: instead of moving the meta-puzzle layer to cut, Alex moved it to wishlist, with a private "if puzzles 1-30 finish ahead of schedule, I'll revisit this" note.


By month 7, the wishlist designation had quietly degraded. Alex had been thinking about the meta-puzzle layer for three months. Notes accumulated in a side document. Two evenings here, a Saturday morning there, were spent prototyping a refinement to the layer that was "purely exploratory" — not committed work, just sketching. A music track candidate that suited the meta-layer was bookmarked. The work was diffuse and untracked.


At month 8, Alex ran the three-month forced-ship test again and found that the meta-puzzle layer was now sitting on roughly 80 hours of partially-integrated work (prototype, design notes, integration scaffolding, a half-built UI element to display meta-puzzle state). The 80 hours had not appeared as a budget line item; they had been distributed across many small sessions that each felt like "exploratory" rather than committed work. Alex's actual cut-list scope had grown by 80 hours without going through the cut-list negotiation.


What went wrong: the wishlist designation was used dishonestly. A genuine wishlist item is "I will add this if a core item finishes early." Alex's actual relationship to the meta-puzzle layer was "I am attached to this and want to keep working on it"; the wishlist label was a way of preserving that attachment without committing to it explicitly. The honest move at the original Sunday decision would have been to cut the meta-puzzle layer cleanly. The compromise was the failure mode.


Recovery at month 8: Alex declares the meta-puzzle layer fully cut, archives the 80 hours of work into the "future projects" file, and accepts that the work is sunk. Alex also revises the cut-list discipline: any item that sits on the wishlist for more than 4 weeks without a specific qualifying event (a core item shipped early) is automatically demoted to cut. Wishlist is a holding pattern, not a soft-core staging area.


The cut list works only if the cut/wishlist/core distinction is enforced honestly. A wishlist item used as soft-core is creep wearing a wishlist label. The cut list does not protect itself; the developer's honesty about which category each item is in is what protects it. When in doubt, cut.


## 6.6 What the Postcard View Doesn't Show


Famous shipped indie games look complete in retrospect. The as-shipped feature list is the design — players experience it, retrospective coverage describes it, the developer's later interviews discuss it as if it were the planned scope from day one. What is structurally invisible is the cut list that produced the shipped feature list: the dozen features per surviving feature that were considered, prototyped, and removed; the half-built systems that never made it into the visible build; the entire mechanics that were the original game before it became the shipped game.


The famous developer's casual retelling — "we focused on the core loop and trimmed everything else" — describes the outcome but not the discipline. The "everything else" was specific features the developer had emotional investment in. Trimming them required the cut-list discipline applied repeatedly across months. The retelling makes the trimming sound like one-time clarity; the actual process was dozens of small painful decisions, each one resisting the local pull to keep the feature and add to scope.


A new indie playing the shipped game and saying "I want to make something like this" is modeling on the visible artifact and not the invisible discipline. The artifact looks small and focused; the discipline that produced the smallness is invisible. The new indie's first feature list is therefore systematically larger than the as-shipped scope of the inspiration game, because the new indie has not yet done the cutting. The shipped scope is the *output* of cutting; new lists are *input* — pre-cut.


The honest reference: when you encounter a shipped indie game whose scope you admire, assume the developer rejected three to ten features for every feature they kept. The cut list is invisible because cut features leave no shipped artifact; the visible game is the cut list's residue. Aspiring to the visible game without doing the cut work reproduces the bloated-first-feature-list pattern §6.1 names.


## 6.7 Decided vs Defaulted


The Defaulted path on feature additions during the slog is silent absorption. A new feature idea arrives; the developer prototypes it without writing it down; the prototype works and gets integrated; the cut list is never consulted; the hour budget is not updated; the feature is now part of the project's scope by inertia rather than by decision. Over six months, twenty features arrive this way; the cumulative effect is invisible because no single addition felt large; the project ends up 40% over scope without anyone having decided to make it so.


The Decided path is the cut-list document as the obligatory routing layer for every scope change. New ideas enter as candidates with dates; the three-month forced-ship test runs monthly during the slog; every promotion to core requires explicit displacement of an existing core item; wishlist items default to cut after 4 weeks of holding pattern. The cut list is the structural defense, and the discipline is the developer's commitment to route every change through it.


Defaulted feels like trusting the design instincts; Decided feels like bureaucratic overhead. The trust framing misreads the situation: design instincts during the slog are systematically biased toward adding (the local feedback is good, see §6.1), and trusting them is trusting a known biased process. The bureaucratic overhead framing misreads the cost: the cut-list update is a few minutes of writing per change, paid against months of work that the change would otherwise consume. The trade favors Decided by an order of magnitude.


## 6.X Exercises


### Concept Check


**Q1.** What is the structural reason feature creep feels productive in the moment?


Hint
Local versus global feedback.


**Answer:** Local feedback is good (real code written, real prototypes built, real design problems solved), and that's what the developer perceives directly. Global feedback (the project is further from shippable because hours went off the cut list) is invisible in the moment. The developer acts on what they see. Feature creep is therefore not a failure of will but a failure of feedback. The cut-list discipline and the three-month forced-ship test work because they make the global signal visible, putting it on the same epistemic footing as the local signal.


**Q2.** What is the three-month forced-ship test, and how does it surface feature creep?


Hint
A thought experiment with a list as output.


**Answer:** The test is the thought experiment: if you had to ship in three months from today, what would you cut? You write down the list, then compare it to your current cut list. Features on the forced-ship list that aren't on your written cut list have crept into scope without going through cut-list negotiation — they're surfaced as creep. The test needs no external tooling; it needs the willingness to confront the gap between your current state and your shippable state, and the honesty to recognize features that shouldn't be present.


**Q3.** Distinguish feature creep from scope discovery. Why do they call for different remedies?


Hint
The source of the new work differs.


**Answer:** Feature creep is a new feature added from a new idea or aesthetic enthusiasm — work not necessary for the existing cut-list scope. Scope discovery is new work required by existing cut-list features, surfaced during implementation: a planned feature depends on unbudgeted infrastructure, or splits into two. Creep should be cut: removing it doesn't break the project. Discovery should be renegotiated: the existing feature expands (with offsetting cuts) or is downgraded. Treating discovery as creep cuts necessary work; treating creep as discovery accepts unnecessary work. The discipline is in seeing which is which.


### Application Problems


**Q1. (Spine-project)** Alex's meta-puzzle layer from §6.1 has been on the cut list for two days as a candidate. Alex sits down with a quiet hour to decide its fate. Apply the cut-list analysis, the three-month forced-ship test, and the creep-vs-discovery distinction. Recommend a decision.


Hint
The candidate must compete against existing core.


**Answer:**


*Cut-list analysis*: The meta-puzzle layer is a candidate for promotion to core or wishlist; the default is cut. The case for promotion would need to demonstrate that the meta-puzzle layer is *more essential to the game's experience* than at least one existing core feature, or that it is achievable without displacing any existing core. The first case is unlikely (the existing core was built to be the minimum coherent product, so displacing any element compromises coherence). The second case requires showing that the meta-puzzle layer is implementable in hours Alex has not committed to anything else, which is rarely true in a calibrated-scope project.


*Three-month forced-ship test*: If Alex had to ship in three months, the meta-puzzle layer would be cut first (it is the newest, least-integrated feature, and removing it does not break the existing cut-list scope). The test result: the meta-puzzle layer is creep.


*Creep vs discovery*: The meta-puzzle layer arose from a walk-home idea, not from doing the implementation work on an existing feature. The source is creep (a new idea), not discovery (a real requirement of existing work). The rule points to cut.


*Decision*: Cut the meta-puzzle layer from the project. Move it to a clearly marked "post-launch / sequel ideas" file in the project repository, where it can be reconsidered for a future project. Implementing the meta-puzzle layer in the current project would expand the scope by hours Alex has not budgeted; the budget is tight (Chapter 2) and there is no spare to absorb the addition.


*Underlying note*: Alex's strong feeling that the meta-puzzle layer was a great idea is correct. The idea may genuinely be great. Great ideas do not belong in *this* project just because Alex thought of them while making this project. They belong in a project that was designed around them. Cutting the meta-puzzle layer is not rejecting Alex's creativity; it is sending the idea to the right destination (a future project, where it can be central rather than an addition).


**Q2.** A developer is mid-project and realizes their core combat system needs an animation system more sophisticated than they originally budgeted. The original cut list included basic animations only. They have two interpretations: (1) this is feature creep (they want fancier animations than necessary), (2) this is scope discovery (the combat does not work without better animations). How should they tell which interpretation is right?


Hint
The distinguisher is what the new work is necessary *for*.


**Answer:** The distinguisher is whether the combat system *functions adequately* with basic animations. The test:


If basic animations are good enough that the combat system meets its design goal (the player can read the action, the combat feels responsive, the feedback is clear), then the desired fancier animations are creep. The combat works; the developer wants better aesthetics; the want is real but not necessary, and adding the work expands scope.


If basic animations are *not* good enough — specifically, if the player cannot read what is happening, or the combat feels broken because of feedback inadequacy, or the combat fails playtest because of animation problems — then the better animations are scope discovery. The combat does not meet its design goal at the basic-animation level; making it meet the goal requires the additional work that was not budgeted.


How to tell which is the case: have someone playtest the combat with basic animations. If they say "this is hard to read" or "the combat felt broken because I couldn't tell what was hitting me," that is evidence the basic level is insufficient. If they say "this is fine but I bet it would feel better with more polish," that is evidence the basic level is fine and the desired upgrade is creep.


The honest interpretation often turns out to be a mix: the basic animations are mostly fine but have one or two specific gaps that are real problems. The remedy is to address the specific gaps (scope discovery, scoped tightly) and leave the rest of the system at basic level (rejecting the creep). This is the typical resolution: most "we need fancier" feelings are partly true (one specific thing is genuinely needed) and partly creep (the rest is wanting more).


The developer should run the playtest before deciding, and resist the urge to upgrade the entire system based on the feeling. Specific gaps get specific fixes. The system stays at the basic level otherwise.


**Q3.** Suppose a developer realizes, two months before launch, that their cut list has grown by 40% over the project due to absorbed creep and discovery. The project is now structurally late. What are their realistic options, and which is the recommended response?


Hint
The options trade off between time, scope, and quality. Pick what to sacrifice.


**Answer:** Three realistic options, each with costs.


*Option A — extend the launch date*: take an additional 2 to 4 months to ship the bloated cut list. Cost: the launch slides, the marketing planning (Chapter 14) has to redo its timeline, and the developer's runway (financial or psychological) absorbs the extension. Risk: the extension itself absorbs additional creep, and the project ends up extending again before the new launch date.


*Option B — cut back to the original cut list aggressively*: revert recent additions, ship on the original date with the original scope. Cost: features the developer has built and become attached to are removed; the work to remove them is itself nontrivial (some features have integrated into the project and cannot be cleanly extracted). Some genuine scope discovery (necessary work, not creep) would also be cut, which would compromise the game.


*Option C — cut to a defensible subset between the original and the bloated lists*: keep the genuine scope-discovery work, cut the creep work, push the launch by 1 month (compromise). The defensible-subset definition is: anything that is scope discovery (necessary for existing features to work) stays; anything that was creep (free additions) goes; the timeline absorbs the actual cost of the discovery without pretending the original timeline was sufficient.


Option C is usually the right answer, with the operative discipline being the honest creep-vs-discovery sorting. The sorting takes a deliberate day or two (sit down with the full feature list, classify each addition as creep or discovery, defend each classification). The output is a revised cut list that is honest about the work the project actually requires, with the creep work removed.


What option C is not: a soft "we cut a few things and pushed the date a bit." It is a serious recategorization, with documented reasoning, that produces a real revised plan. Many indies who attempt option C without the discipline end up with option A in disguise (everything stayed; the date slid).


The situation in this exercise was avoidable. Two months before launch is late to discover 40% creep. The three-month forced-ship test, run monthly, would have surfaced creeping additions at the time they were happening, when removing them was cheap. The current situation is expensive to repair because the repairs have to undo months of work. The cost of the missing scope hygiene was paid in this moment.


**Q4. (Self-diagnosis)** Look at your current project (or last project): how many features in it would you cut if you had to ship in three months from now? Of those, how many were on your written cut list as creep candidates at the time they were added? What does the answer suggest about your current scope hygiene?


Hint
The two numbers compared tell you whether your cut list is doing its job.


**Answer:** This is a self-diagnosis; the answer is specific to you. Patterns to look for.


If the two numbers are close (most features you would cut were also documented as creep candidates at the time): your cut-list discipline is working. You documented things, made decisions, perhaps occasionally made the wrong decision. The hygiene is functional.


If the two numbers diverge (you would cut many features that were never on the cut list at all, or never went through cut-list classification): your cut-list discipline is not functional. Features have been added silently, without negotiation. The list is not doing its job. The remedy is to reinstate the cut-list discipline now: write down the current scope, classify each feature as core or wishlist or creep, and apply the resulting decisions. Some already-built work will be removed; that is the cost of accumulated silence.


If you do not have a written cut list at all: this is the most common pattern in indie projects, and the most fixable. Start one today, even mid-project. Take the current project state, write down what is actually in the game, classify, and apply the three-month forced-ship test. The cut list does not require freshness to be useful; you can pick it up mid-project and apply it. The work to remove what is on the chopping block is real but bounded; the cost of continuing without the list is unbounded.


A pattern worth flagging: if you can list multiple features that "felt necessary when I added them" but would be cut now, ask what changed between "felt necessary" and "would be cut." The answer is often that the original case for the feature was motivation-based, not project-based: you added it because you needed the newness reward to keep going, not because the project required it. This is the §6.1 phenomenon. Recognizing it lets you anticipate the next time you feel the addition-impulse and run the three-month forced-ship test before adding.


### Think Deeper


**Q1.** I'm arguing that feature creep is most often the motivation system's "newness exploit": when newness has run out elsewhere, the developer manufactures it by adding features. If this account is right, what does it suggest about how to design the rest of the project to *avoid* needing the exploit?


**Discussion:** If the underlying need is newness reward, the honest response is to build legitimate variety into the project structure. Schedule the cycle deliberately: after a month of puzzle implementation, a week on music selection; after two months of UI, a fortnight on the Steam page. The variety supplies newness without scope expansion, and the transition between phases is itself a small motivation reset. Long stretches of pure implementation deplete the motivation system faster than alternating with adjacent work; the cut list can be respected without willpower if the schedule already provides enough legitimate variety to keep the system fed.


This is part of why the trio configuration (Chapter 4) is the indie sweet spot. A trio has natural variety because each member works on different aspects at any given time, and conversations across roles supply variety that solo developers have to manufacture.


The synthesis: feature creep is a symptom; the underlying problem is motivation maintenance across a long project. Cut-list discipline treats the symptom and is valuable; addressing the underlying need is what makes the discipline sustainable.


**Q2.** Consider the meta-puzzle layer that Alex cut from the project. Is the cut a loss, a deferral, or neither?


**Discussion:** It depends on what counts as the loss.


*As a loss*: a real idea that would have made the game more interesting; players will not experience what could have existed. *As a deferral*: the idea sits in a "future projects" file, where it can become central to a project designed around it. *As right-sizing*: the meta-puzzle layer is the 5% that statistically pushes a project past its shipping budget into the half-finished pile; cutting it is what makes the 95% project exist.


All three are partly true, but right-sizing is the operationally honest reading and matches what shipped indies say: "I cut things I loved. The game that shipped was better than the game I had originally imagined, because the imagined game would not have shipped." Consistent with Chapter 2: the 9-item version is strictly better than the 47-item version, because the 47-item version's quality is zero.


The framing matters because feature creep is partly emotional. "I am cutting a great idea" makes the cut harder; "I am right-sizing to make the project shippable" makes it easier. Both true; the second is more useful in the moment.


**Q3.** Apply this analysis to your own project: what is the next feature you are considering adding? Run it through the three-month forced-ship test (would you cut it if shipping in three months?), the cut-list rule (is it more important than an existing core feature you would displace?), and the creep-vs-discovery test (is it required by existing features or is it a free addition?). What does the result say, and will you act on it?


**Discussion:** This is a self-diagnosis. The answer is yours.


Patterns to anticipate: most candidates fail the three-month forced-ship test, pass the cut-list rule as "less important than existing core," and are creep rather than discovery. Expected output: cut, file in "future projects," continue. A small fraction pass as genuine discovery and should be added with explicit offsetting cuts. A still-smaller fraction make a strong case for promotion to core, which requires defending the existing core feature they would displace.


The hard part is acting on the result. The output is often "cut"; the feeling is often "but I really want to add this." The rule's job is not to overcome the feeling but to make the situation legible. If you cannot act on the legible output reliably, find an accountability mechanism — a trusted other indie, a review cadence where you explain scope decisions aloud, some structure that converts "I should cut" into "I am cutting."


Most of the work in the slog is not the building of features. It is the not-building of features. The not-building is invisible from outside but is structurally what shipping looks like in the middle of an indie project.


## Chapter Summary


Feature creep feels productive because the local feedback is good (real artifacts built) while the global feedback (project further from shippable) is invisible. The structural response is the cut-list discipline: a living document of core, wishlist, and cut decisions, refreshed monthly against the three-month forced-ship test ("if I had to ship in three months, what would I cut?").


Creep and scope discovery have different remedies: creep is a free addition driven by motivation, cut by default; discovery is real work required by existing features, renegotiated through the cut list with offsetting cuts to maintain the hour budget. The motivation system often produces creep as a newness exploit; scheduling legitimate phase variety (implementation alternating with music, marketing, polish) addresses the underlying need without scope expansion.


Alex applied the cut list to the meta-puzzle layer that had crept in at month 5, cut it, filed it for a future project, and returned to the cut list.

© Socratopia — socratopia.app← PreviousThe Month-4 Crisis: When Motivation Dies and Most Projects Quietly Die With ItNext →The "We Should Rebuild It" Temptation: When Refactoring Is Procrastination•*Alex ended up filing the meta-puzzle layer to a future-projects folder and returning to the cut list. Want to try running the three-month forced-ship test on whatever shiny idea just struck you this week, and see whether it is genuine discovery or just creep wearing a clever disguise?

Download FreeSocratopia · No reading required · No language barrier