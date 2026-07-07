# Chapter 2: The Six Moves


In 2007, a small team at a contract manufacturer in Shenzhen had three weeks to design a polycarbonate case for a smartphone that did not exist yet. The phone existed only as a CAD file and a non-disclosure agreement. The team had no idea who the manufacturer was, what the screen size would be, what the antenna locations were, or what the launch volume would be. They had drop-test specifications. They had a target factory cost. They had a courier picking up the prototype tooling drawings on a specific Friday.


The team shipped the case. They shipped the next case after it, and the next, and over the following decade their employer grew into a major accessory supplier. The senior engineer who led that first project, when asked years later what the secret was, gave a slightly disappointing answer: "We just walked through the moves."


What the senior engineer meant by "the moves" is what this chapter is about. There are six of them. Chapter 1 named them. This chapter walks through all six on a single concrete decision, designing a phone case, so you can see how they fit together before each one is dissected in its own chapter.


The decision is intentionally small. Not a bridge, not a chip, not a medical device. A piece of injection-molded plastic. The point is that the moves work at every scale. The senior engineer applies them to the phone case in twenty minutes and to the medical device over six months. The disciplines are the same.


## 2.1 Why Six


You could argue for five moves, or seven, or four, and there are sensible alternative groupings in the literature. The case for these six is empirical, not theoretical: when senior engineers from different disciplines are asked to walk through their decision-making on a non-trivial design problem, these six categories are what their thought process tends to break into. Mechanical engineers, software engineers, civil engineers, biomedical engineers all use similar patterns when you slow them down and ask them to narrate their reasoning.


The six are:


1. **Identify the binding constraint**
2. **Map the trade-offs**
3. **Imagine failure**
4. **Choose the level of abstraction**
5. **Calibrate good-enough**
6. **Communicate the decision**


The order in this list is the order of a first pass on a new problem. In real practice the moves are iterative and overlapping. You start to map trade-offs and discover a constraint you had missed; you imagine a failure and realize a different abstraction would prevent it; you draft a communication and discover you cannot defend the trade-off you chose. The moves loop back on each other. The senior engineer's habit is to keep all six in mind at once, even while attending to only one at a time.


> **Wow fact #1**: When researchers in cognitive engineering have observed senior engineers solving novel design problems, the most consistent difference between novices and seniors was not knowledge of any specific technical content. It was the breadth of the failure-imagination move. Senior engineers spent meaningfully longer than novices on "what could go wrong" thinking, and the failure modes they imagined were broader: they considered operator failure, time-related failure, and adversarial failure that novices skipped entirely.


## 2.2 Move 1: Identify the Binding Constraint


A phone case has many constraints. Some that the team knew at the start of the project:


- The case must protect the phone from a 1.2-meter drop onto concrete.
- The case must add no more than 1.5 millimeters of thickness on each side.
- The case must add no more than 25 grams to the phone's weight.
- The case must be manufacturable by injection molding at high volume.
- The factory cost target was 1.40 USD per unit.
- The retail launch was 24 weeks away.
- The phone's antenna locations were not yet finalized.
- Some buttons were on the side; the case must allow them to be pressed without removing the case.


These constraints are not all of equal weight. The senior engineer's first move is to ask: which one actually limits the design?


The drop-test specification is non-negotiable: a phone case that does not protect the phone is not a phone case. The thickness constraint is a styling decision but is enforced at retail (a case much thicker than 1.5 mm will be rejected by the customer's pocket). The weight is similar. The factory cost is enforced by the supply chain; if the case costs 2 USD to make, the unit economics fail.


But the binding constraint, in the strict sense, is the one that actually limits the design space. Think of it this way. Imagine you relaxed each constraint by 10%. Which one, if relaxed, would let you build a meaningfully different and better case? In this project, the answer was the antenna locations.


The phone case team did not yet know where the phone's antennas were. If the antennas were behind metal-thickness regions of the case, signal performance would degrade. If the case used carbon fiber for stiffness, the antennas would be blocked. The team had to design the case knowing that the antenna design would be finalized in three weeks, and the case design had to accommodate any reasonable antenna placement.


Antennas were the binding constraint, not because they were the most important consideration in absolute terms, but because they were the constraint that locked out the most design choices. Drop protection, weight, thickness: these constrained the shape, but many shapes satisfied them. Antenna compatibility constrained the materials, and the material choices that satisfied the antenna constraint were a small subset of the material choices that satisfied the others.


The team's first move was to identify this and act on it: choose a polycarbonate-blend material that was electromagnetically transparent and would work with any reasonable antenna placement, then design the geometry within the constraints that material allowed. If they had instead optimized for drop protection first (perhaps a hard outer shell with a metal bezel), they would have had to redo the entire design when the antenna locations came in.


This is the discipline. The binding constraint is not always the most important constraint. It is the one that locks out the most options. Identify it first.


### The Discipline in One Sentence


The binding constraint is the constraint whose violation would force you to redo the most work.


Pri, in their first six months at NorthStar, did not have this habit. They had been trained, in school, to read a problem statement and start solving. The notion that you should pause first to ask "which constraint, if it changed, would force me to redo my work?" had not been taught explicitly in any of their courses. It had been implicit in good professors' feedback ("you spent two weeks on this and now we're changing the spec") but never named. Pri's first project at NorthStar had a binding constraint Pri did not identify: the upstream message rate was projected to grow tenfold over the next year, and the architecture Pri chose was tuned for the current rate. When the rate grew, Pri had to redo the work.


Chapter 3 will spend a chapter on constraint thinking. For now, the move is: ask, before you build, which constraint locks out the most options, and address it first.


## 2.3 Move 2: Map the Trade-offs


Once the binding constraint is named, the next move is to lay out the trade-offs.


Engineering choices are almost never free. The phone case team faced trade-offs at every level. A hard polycarbonate outer shell is stiffer but cracks on impact. A softer thermoplastic elastomer is more impact-resistant but allows more deflection (the phone can flex and crack the screen). A composite design (hard inner, soft outer) gets some of both but is more expensive to mold (two-shot injection or assembly). A unibody design is cheaper but locks out customization.


The team's job was to lay these out and choose, with explicit acknowledgment of what they were giving up.


Here is what the trade-off table for material choice looked like, simplified:


| Option | Drop protection | Weight | Cost | Manufacturability | Antenna |
|---|---|---|---|---|---|
| Hard polycarbonate | Medium | Light | Low | Easy | Compatible |
| TPE soft shell | High | Medium | Medium | Medium | Compatible |
| Two-shot composite | High | Medium | High | Hard | Compatible |
| Carbon fiber | High | Light | High | Hard | Blocked |
| Aluminum frame + plastic back | High | Heavy | Medium | Medium | Mostly blocked |


Carbon fiber was the highest-performing option on multiple dimensions. It was ruled out by the binding constraint (antenna). Aluminum was ruled out for the same reason. Two-shot composite was the highest performer among the remaining options, but the cost target made it marginal: at 1.40 USD per unit, two-shot tooling and labor would consume the margin.


The team chose TPE soft shell. They knew what they were giving up: less stiffness than a hard shell (a hard shell feels more "premium" in the customer's hand), and slightly higher cost than a single-shot polycarbonate (about 0.20 USD higher per unit). They decided that the drop-protection gain was worth the trade.


The discipline here is not which option to pick. The discipline is to lay the options out explicitly, with the costs and benefits named, before picking. An engineer who picks without doing this has not made a trade-off; they have made a guess that happens to involve a trade-off.


### Common Misconception


A widespread misconception, especially among junior engineers, is that the goal is to find the option that is "best" on all dimensions. Almost no real engineering problem has such an option. If it did, there would be no decision to make. The presence of a real engineering decision means that the best option on dimension A is worse than another option on dimension B. The discipline is to choose with awareness, not to keep searching for an option that will not exist.


This misconception is reinforced by school problems, which often have a single right answer, and by sales-pitch documents, which often present a chosen option as if it were uniformly superior. Real engineering documents (post-mortems, design reviews, specification trade-off analyses) read very differently. They name what was given up.


> **Wow fact #2**: The CAP theorem in distributed systems, formulated by Eric Brewer in 2000, states that a distributed system cannot simultaneously guarantee consistency, availability, and partition tolerance. It was an academic result that turned out to be a daily working tool for engineers. The theorem's enduring value is not the proof; it is the discipline it imposes: you must choose two of the three, and the choice has consequences. Engineers who try to pretend they have all three end up with systems that fail in subtle ways.


Chapter 4 will treat trade-off mapping in depth, including how to lay out a Pareto frontier and how to communicate trade-offs to non-engineers.


## 2.4 Move 3: Imagine Failure


The phone case team had passed drop tests in the lab. The case did its job. They were close to releasing tooling drawings to the factory.


A senior engineer on the team asked: "What happens when a kid drops the phone, the case absorbs the impact, then the kid drops it again two minutes later?"


The team had tested for one drop. They had not tested for repeated drops. The TPE material absorbs impact by deforming. After deformation, it returns to shape, but not instantly: there is a recovery time of ten to thirty seconds during which the material is locally weaker. A second impact in the same place during that window would not be absorbed as well.


The team ran a test. The first drop was fine. The second drop, two minutes later in the same place, was within spec but degraded. The fifth drop in the same place, over a fifteen-minute span, broke the screen.


Was this realistic? Did real users drop their phones five times in fifteen minutes? In some cases, yes: a user setting up the phone, fumbling, dropping it on hardwood, picking it up, setting it down on a table, fumbling again. The team imagined the failure mode (repeated impact in the recovery window), and instead of dismissing it, they investigated it. They redesigned the impact-absorbing geometry to recover faster.


This is the third move. Imagine failure. Specifically, imagine failure beyond the spec. The spec says one drop. Imagine many drops. The spec says a healthy adult user. Imagine an elderly user with reduced grip. The spec says a clean environment. Imagine sand, water, sweat, gravel. Imagine a child using it. Imagine an adversarial user. Imagine the case getting wet, frozen, hot, old.


The senior engineer's discipline is to walk through the standard categories of failure modes and ask, for each, "is this case susceptible?"


A first-pass list of failure-mode categories worth running through, for any non-trivial design:


1. **Hardware failure**: power loss, mechanical break, material fatigue, thermal cycling
2. **Software failure**: race condition, memory leak, infinite loop, cascading failure
3. **Operator failure**: typo, misconfiguration, deletion of the wrong thing
4. **Adversarial failure**: attacker, malicious user, automated abuse
5. **Edge cases**: empty input, malformed input, very large input
6. **Time-related**: midnight, year boundary, daylight saving, leap year, time zone
7. **Concurrency**: simultaneous operations, retries, ordering
8. **Capacity**: 10x load, 1% performance under load, slow leak


Not all categories apply to all problems (a phone case has no concurrency issues), but the senior engineer's instinct is to run through the list and confirm. Skipping the list is what produces the disasters Chapter 5 will catalog. The Knight Capital trading firm lost 440 million USD in 45 minutes in August 2012 because a deployment left one of eight servers running old code. The engineers who deployed had not run through the failure-mode list and asked, "what if this deployment is partial?" The category was operator-failure-during-deployment, and the failure mode was deployment partial-completion. Once you know to ask, the question is not hard. The discipline is to ask.


Chapter 5 will treat failure-mode imagination as a chapter-length topic, including FMEA (Failure Modes and Effects Analysis) and the patterns from major engineering disasters.


## 2.5 Move 4: Choose the Level of Abstraction


The phone case team made many small decisions. Where to break the case into separate moldings (or use a unibody)? Where to put the seams? How to design the button cutouts (separate buttons, integrated flexure, no buttons)? How to handle the camera bezel (raised, flush, separate ring)?


These are abstraction decisions. Each one defines a boundary between two parts of the design that can vary independently if the boundary is well-chosen, or that propagate change to each other if the boundary is wrong.


Take button design as an example. The phone has volume up, volume down, power, and a side switch. The case must allow all of these to be pressed. There are at least four design options:


1. **Cutouts**: simply leave holes in the case where the buttons are. The buttons are exposed.
2. **Integrated flexures**: mold the case material thinner over the buttons so the user presses through the case. The case is sealed, but the flexure must be tuned for tactile feel.
3. **Separate button parts**: mold separate small button pieces that snap into the case. The case is sealed, the tactile feel is controlled, but the assembly cost is higher and the parts must be color-matched.
4. **No coverage**: the case extends only to the buttons, leaving them exposed.


Option 1 is the simplest abstraction: the case knows nothing about the buttons. It is not robust to small shifts in button position; if the phone's next revision moves a button by a millimeter, the case must change.


Option 2 is more abstracted: the case "knows" where the buttons are, but the relationship is geometric. A small shift in button position can be absorbed by widening the flexure region.


Option 3 is the most abstracted: the case has a defined "button slot" with a documented position and tolerance, and any button matching that slot will work. This is the highest-cost abstraction but also the most reusable.


Option 4 is no abstraction at all; the case avoids the issue.


The team chose Option 2. The reasoning was that the next phone revision was expected within nine months, button positions would likely shift slightly (they always did), and Option 2 absorbed that shift better than Option 1 without the cost of Option 3. The team knew the trade-off they were making: they were buying flexibility to handle future revisions at the cost of a slightly more expensive tooling step today.


The general discipline is this: every engineering artifact is a stack of abstractions. Choosing where to draw the boundaries determines what changes are easy and what changes are hard. The senior engineer chooses boundaries with the future in mind, not just the present problem.


### When to Abstract


There is a common counterfactual mistake: over-abstraction. A junior engineer who has just learned about modularity will sometimes abstract everything, creating layers that no one needs. The cost of an unnecessary abstraction is real: it adds complexity, it adds cost, and it adds places where the abstraction can leak (more on leaky abstractions in Chapter 6).


A useful rule of thumb (the "three-uses rule"): do not abstract until you have at least three use cases that share the abstraction. The first use case is the one in front of you. The second use case might be hypothetical. The third forces the question of whether the abstraction is real or imagined. Abstracting too early can be worse than not abstracting at all, because you bake assumptions into a layer that has not yet been validated by use.


The team's button decision passed this test: they had at least three use cases (volume up, volume down, power), and they expected to reuse the design for the next phone revision (a fourth use case). The abstraction was real, and Option 2 was a legitimate choice.


> **Wow fact #3**: The Internet protocol stack, with its layered abstraction (physical, link, network, transport, application), was once considered controversial. In the 1970s, telecom engineers argued that layered abstraction was inefficient: each layer added overhead, and the ARPANET's chosen design (which became TCP/IP) was inferior to the more tightly integrated alternatives in vogue. The layered design won not because it was more efficient but because it was more changeable: each layer could evolve independently. By 2026, the entire Internet runs on layered abstractions that the 1970s engineers had to argue for, against the conventional wisdom of their day.


Chapter 6 will treat abstraction in depth, including Parnas's information-hiding principle, the cost of premature abstraction, and the design of stable interfaces.


## 2.6 Move 5: Calibrate Good-Enough


After all the constraint analysis, trade-off mapping, failure imagination, and abstraction choice, the team had a design. They had a CAD file, a tooling plan, and a manufacturing path. They could ship.


Or could they? The senior engineer's question at this stage is always: "is this good enough to ship, or should we keep polishing?"


In the phone case project, the question came up around the camera bezel. The bezel design met all specifications. It was 0.3 millimeters proud of the camera lens (protecting the lens from scratching when laid face-down on a table). The mold was ready. But the senior engineer noticed that, from certain angles, the bezel created a visual seam between the case and the camera that some customers might find ugly.


Was it ugly enough to delay the launch? The team had options:


- Ship as-is. The seam was within the tolerance the team had defined. Customers would either notice it and not care, or not notice it.
- Spend two weeks redesigning the bezel to hide the seam. This would push the launch by two weeks, which would push the retail debut into the post-holiday window, costing roughly 30% of first-quarter revenue.
- Polish the existing tooling to reduce the seam visibility, accepting a 10% slip in launch and a small extra cost.


The team chose the third option. They calibrated good-enough. They decided that the seam was a real issue, the cost of fixing it perfectly was too high, and the cost of doing nothing was too high, and a partial fix was the right answer.


The discipline here, like the others, is the discipline of explicit choice. A team that ships without asking "is this good enough?" will sometimes ship something embarrassing. A team that polishes endlessly will never ship. The senior engineer asks the question, weighs the costs, and decides. Junior engineers tend to err in one direction or the other (perfectionism in academic engineers fresh from school; ship-it-anyway in entrepreneurial engineers fresh from a fast-moving startup). The senior calibrates by context.


### The Calibration Heuristic


A useful first-pass calibration heuristic: estimate the cost of polishing further versus the cost of shipping with the current quality.


- If polishing is cheap (a few hours) and the current quality is noticeably below the team's standard: polish.
- If polishing is expensive (weeks or months) and the current quality is acceptable: ship.
- If polishing is moderate and the current quality is borderline: get a second opinion, ideally from someone outside the team who will use the product.


The hardest version of this question is when the cost of being wrong is large. A medical device that ships with marginal quality can kill people. A spacecraft that launches with a known bug costs hundreds of millions when it fails. In these cases, "good enough" is a different concept entirely; we will return to it in Chapters 7 and 12. For most engineering problems, however, the calibration is simpler: ship when the marginal value of polishing falls below the marginal value of shipping, and have the discipline to notice when that crossing happens.


Chapter 8 will spend a full chapter on scope discipline, which is closely related to calibration. The scope question is "what should we build?" The calibration question is "is what we have built ready to ship?" They are different questions, but they share the underlying skill of saying "no, we do not need more."


## 2.7 Move 6: Communicate the Decision


The phone case team's final move was to communicate. The CAD files went to the factory; the specifications went to QA; the case went to the marketing team for product photography. Each of these recipients needed a different version of the same decision.


The factory needed dimensions, tolerances, material grade, and process notes. The factory engineers were peers; the technical content was direct.


The QA team needed test specifications: drop tests, repeated-drop tests, thermal cycling, button-press cycle counts. The QA engineers were technical but not specialists in injection molding; the trade-offs needed brief explanation but not full justification.


The marketing team needed to know what the case looked like, what colors it came in, what the headline performance numbers were, and what the differentiators were. Marketing was non-technical; the technical content had to be translated.


The senior engineer drafted a one-page brief for marketing that read, roughly: "TPE soft shell, drop-tested to 1.5 meters (1.2 spec), available in five colors, 22-gram added weight, fits with screen protector, shipping in week 18." The factory drawings, by contrast, ran to forty pages with hundreds of dimensions.


The same decision. Three audiences. Three communications.


The discipline of Move 6 is to recognize that engineering work is also social work. A correct design that no one understands is, in practice, a wrong design, because no one will respect its constraints. A design that can be explained at three levels (engineer-to-engineer, engineer-to-non-specialist, engineer-to-customer) is a design that survives contact with the rest of the organization.


This is the move that junior engineers most often underweight. They imagine that their job is to produce the design and that communication is someone else's job. In a small team this is sometimes true. In a larger team, an organization, a regulated industry, communication is the engineer's job, and the design that cannot be communicated is the design that gets misimplemented downstream.


Chapter 13 will treat communication in depth, including Edward Tufte's principles, the buried-warning pattern that contributed to the Columbia space shuttle disaster, and the discipline of explaining engineering decisions to non-engineers.


## 2.8 Pri's Phone Case Moment


Pri did not work on a phone case. Pri worked on a real-time alerting feature at NorthStar. But about eighteen months into their job, Pri was given a small project that was, structurally, a phone case: a feature that had to fit a defined slot, satisfy explicit constraints, ship by a date, and integrate with several other teams.


The feature was a dashboard widget. NorthStar's customers had asked for a single-screen view of their fleet's most-recent alerts. The widget had to fit a 1280x720 pixel area, refresh every 30 seconds, and not exceed a defined CPU budget on the customer's hosting infrastructure. Pri had three weeks.


This time, Pri ran the moves. They had been mentored, in the eighteen months since their first project, by the senior engineer who had run the post-mortem. The mentoring had taken the form of weekly one-on-ones in which the senior engineer asked the same six categories of questions until Pri started asking the questions themselves.


The binding constraint, Pri identified, was the CPU budget. The widget had to render fast on customer hardware Pri did not control, with browser environments Pri could only sample. The CPU budget locked out several visualization libraries that were otherwise the obvious choices.


The trade-offs Pri mapped: rich visualization (high CPU, beautiful), simple visualization (low CPU, less informative), client-side rendering (fast on good clients, slow on bad), server-side rendering (uniform but more network traffic). Pri sketched out a Pareto frontier and showed it to the senior engineer, who responded with one question: "what about customers behind a corporate firewall that does aggressive proxy caching?" Pri added that to the trade-off table; it pushed them toward client-side rendering with a small server-side fallback.


The failure modes Pri imagined: a customer with a thousand alerts (rare, but possible), a customer with zero alerts (common, surprisingly easy to render badly), a customer whose timestamps were in the wrong format due to a buggy upstream service. Pri added handling for each.


The level of abstraction: Pri considered making the widget a generic "alert visualizer" that other teams could reuse, but the senior engineer asked "are there at least three concrete use cases?" and there were not. Pri abstracted the widget for a single use case, knowing that the abstraction could be lifted later if a second use case emerged.


The calibration: when the widget was 90% done, Pri considered adding animations. The senior engineer asked "what is the cost-benefit?" Pri concluded that the animations would push the launch by a week, the user research did not show animation being important, and the CPU budget was already tight. Pri shipped without animations.


The communication: Pri wrote three documents. A technical README for the engineering team. A one-page summary for the product manager. A short release-notes blurb for customers. The senior engineer reviewed all three and pointed out that the customer blurb assumed too much technical context. Pri rewrote it.


The widget shipped on time. It did its job. There was no post-mortem to attend on a Saturday morning.


Pri's eighteen-month transition was not from "didn't know the moves" to "knew the moves." It was from "didn't know there were moves" to "asks the move-question habitually." That transition is the slow accretion of senior engineering judgment, and it is what this book is designed to accelerate.


## 2.9 The Moves Are Not Always Visible


A note about how the moves appear in real practice. They are not labeled. A senior engineer running a design meeting will not say "okay, now we are doing Move 4." They will simply ask, at the right moments, the right kind of question. The moves are visible to a colleague who knows what to look for, but invisible to a colleague who does not.


This is one of the reasons engineering thinking is hard to learn from observation alone. You can sit in design reviews for years and not consciously notice the patterns. The disciplines are buried in the questions: "what happens if X breaks?" "what are we giving up to get Y?" "should this be its own component, or part of the existing one?"


Naming the moves, as this book does, is partly about making the buried structure visible. Once you can name the moves, you can practice them deliberately. You can also notice, in a meeting, which moves are being skipped, and ask the missing question yourself. Many otherwise-good design reviews fail because Move 3 (imagine failure) is skipped entirely, or because Move 6 (communicate) is treated as someone else's job.


A junior engineer who can recognize "we skipped Move 3" and ask the missing question is doing senior-engineering work without the title.


## 2.10 Common Pitfalls


A few patterns to watch for in your own practice, all of which the rest of the book will revisit:


- **Skipping a move because it feels obvious.** "We all know what the constraint is." Often you do not. The discipline of stating it aloud is what catches the missing constraint.
- **Treating the moves as a checklist.** They are not steps to be ticked. They are habits of mind. Running through them mechanically without engaging with them produces no insight.
- **Doing the moves alone.** Many of the moves benefit from a second perspective. The failure-imagination move especially: your blind spots are hard to see by yourself.
- **Doing the moves too late.** The phone case team did the moves before tooling. A team that does them after tooling is locked in.
- **Doing only one or two moves.** A common pattern in junior engineers is to do Move 2 (trade-offs) extensively while skipping Moves 1, 3, 5, and 6. The result is a thoroughly analyzed solution to a misidentified problem.


## 2.X Exercises


### Concept Check


**Q1.** Name the six moves of engineering thinking and give a one-line description of each. (You did this in Chapter 1; redo it now without looking back.)


Hint
Try writing them down before checking section 2.1. Practice retrieval, not recognition.


**Answer:**


1. Identify the binding constraint: which constraint locks out the most options?
2. Map the trade-offs: what are you giving up?
3. Imagine failure: what could go wrong, in which categories?
4. Choose the level of abstraction: where to draw the boundary?
5. Calibrate good-enough: when to ship and when to keep polishing?
6. Communicate the decision: how to explain to each audience?


**Q2.** Why is the binding constraint not always the most "important" constraint?


Hint
The phone case example gave drop protection as important and antenna compatibility as binding. What was the difference?


**Answer:** The binding constraint is the one whose violation forces the most rework. A constraint can be very important (drop protection) but allow many design options that satisfy it. A different constraint (antenna compatibility) might be less important in absolute terms but allow only a small set of design options. The binding constraint is the option-narrowing one, and identifying it first prevents the team from optimizing for an important-but-non-binding dimension and then redoing the work when the actual binding constraint kicks in.


**Q3.** Pri's senior engineer pointed out a failure mode (corporate firewall caching) that Pri had missed. Where in the six moves does that question belong, and why is it easy to miss?


Hint
The question is about something going wrong. The failure mode is environmental: it lives in the customer's infrastructure.


**Answer:** It belongs in Move 3 (imagine failure), specifically the failure-mode category that involves environments the engineering team does not directly experience. Pri imagined the failure modes of the widget itself (zero alerts, thousand alerts, malformed timestamps) but did not imagine the failure modes of the environment the widget would run in. The senior engineer's question prompted the missing category. This is a common pattern: failure imagination is bounded by the engineer's own experience, and the most often-missed failure modes are the ones outside that experience.


**Q4.** What is the "three-uses rule" in abstraction, and what failure mode does it prevent?


Hint
Section 2.5 names the rule. The failure mode it prevents is over-abstraction, also called premature abstraction.


**Answer:** The three-uses rule says: do not abstract until you have at least three use cases that would share the abstraction. The first use case is the immediate problem. The second is often hypothetical. The third forces the question of whether the abstraction is real. The rule prevents premature abstraction, which is when an engineer creates a layer that is supposed to handle future use cases but in fact bakes assumptions into the layer that turn out to be wrong when the future use cases arrive. Premature abstraction is more expensive than no abstraction, because the cost of removing a wrong abstraction (refactoring across all callers) is greater than the cost of adding an abstraction later when it is actually needed.


### Application Problems


**Q1.** A small team is designing a new login flow for a banking app. They have to decide between password-only, password-plus-SMS-code, password-plus-authenticator-app, and password-plus-biometrics. Walk through the six moves on this decision.


Hint
Apply each move in turn. Notice that the moves overlap and inform each other; do not be too rigid about doing them in order.


**Answer:**


*Move 1 (binding constraint):* Probably regulatory compliance. Banking apps are subject to financial-services regulation that mandates multi-factor authentication for many transactions. Password-only is ruled out by regulation in most jurisdictions. The binding constraint is "satisfies the regulation that applies to our customers' jurisdictions."


*Move 2 (trade-offs):* SMS is universally available but vulnerable to SIM swap attacks. Authenticator apps are more secure but require setup and a smartphone with the app. Biometrics are convenient but raise privacy concerns and depend on device hardware. A trade-off table: convenience vs. security vs. accessibility vs. privacy.


*Move 3 (imagine failure):* SMS fails when the carrier fails or when an attacker SIM-swaps. Authenticator apps fail when the user replaces their phone and forgets to migrate the app. Biometrics fail when the user's finger is wet, when the lighting is bad, or when the user has injured the biometric source. Each option has failure modes the team must plan for.


*Move 4 (abstraction):* The team should design the authentication layer so that the second factor is pluggable. Today's choice (say, SMS with a fallback to authenticator app) might change tomorrow as new factors emerge (passkeys, hardware keys). The abstraction is the "second-factor interface."


*Move 5 (calibrate good-enough):* Is the chosen design ready to ship? "Good enough" in a banking app is higher than in most apps; the cost of being wrong (account takeover) is large. A team that ships an MVP authentication design and iterates is taking on more risk than a team that ships a robust design from the start.


*Move 6 (communicate):* The team must communicate to customers (clear instructions for setup, recovery, lost-phone scenarios), to regulators (compliance documentation), and to the customer-support team (how to handle customers who are locked out).


The exercise demonstrates that the moves apply at different scales and overlap; "regulatory compliance" appears in Move 1 (constraint), Move 5 (good-enough is regulator-defined), and Move 6 (communicate to regulator).


**Q2.** A friend is planning a kitchen renovation. They have a budget, a schedule (they want it done before a planned dinner party), a fixed footprint (they cannot move walls), and a specific aesthetic in mind. Help them identify the binding constraint and at least one trade-off.


Hint
Apply the engineering moves to a non-engineering problem. The point is that the moves transfer.


**Answer:**


The binding constraint is most likely the schedule, if the dinner party date is non-negotiable. Budget can usually be expanded slightly with reluctance; aesthetic can usually be compromised slightly with reluctance; the dinner party date cannot. A schedule-binding renovation will choose finishes that are in stock (not custom), appliances that are available now (not 12-week-lead-time), and fixtures that local installers can install on short notice.


A trade-off the friend will face: custom cabinetry is more aesthetically aligned with their vision but has a 6-10 week lead time; stock cabinetry from a major retailer is less aesthetically aligned but installable in days. If the schedule is binding, they will choose stock; if the schedule is loose, they may choose custom. The discipline is to be explicit about the trade-off rather than half-committing to a custom design that will not arrive in time.


This exercise generalizes the engineering moves to non-engineering problems, which Chapter 17 will treat at length. The moves transfer well to many decision domains, with one important caveat: the failure-imagination move applied to people's lives can become invasive if not handled with humility.


**Q3.** Look at your chosen project from Chapter 1's portfolio prompt. For that project, which of the six moves did you do explicitly, and which did you skip? Be honest.


Hint
Most engineers, looking back, find that they did Moves 2 and 4 explicitly and skipped Moves 1, 3, 5, and 6. If you skipped some, you are typical.


**Answer:** This is a self-reflection prompt; the answer will vary. A representative honest answer might read:


"On my project, I think we did Move 4 (abstraction) explicitly: we had design discussions about where to draw module boundaries. We did Move 2 (trade-offs) explicitly: we had a couple of debates about feature priorities. We did Move 6 (communicate) about half well: we had good engineering documentation but no good non-engineer-facing summary, and the product manager kept asking us to explain things. We did not do Move 1 (binding constraint) explicitly: we never sat down and asked which constraint would, if changed, force us to redo the most work. In retrospect, the constraint that would have qualified was the customer's authentication system, which we had to integrate with at the end and which forced us to redo two weeks of work. We did not do Move 3 (imagine failure) at all. We did not do Move 5 (calibrate good-enough); we shipped on the date the project manager set, with whatever was done."


This kind of honest accounting is the foundation of the project-portfolio thread. By Chapter 18, you will have a clear picture of which disciplines you tend to skip in your own work, and that picture will be more useful than any general advice in the book.


### Think Deeper


**Q1.** The book argues that the six moves are organizing the underlying disciplines, and that the disciplines and moves do not map one-to-one. Why might that be a feature rather than a flaw of the framework?


**Discussion:** A clean one-to-one mapping would suggest the disciplines are distinct skills, each named by a single move, and the moves are simply the menu. The reality is messier. Failure imagination (Move 3) draws on at least three disciplines: failure-mode analysis (Chapter 5), robustness thinking (Chapter 7), and ethics (Chapter 12). Communication (Move 6) draws on multiple disciplines too: trade-off articulation (Chapter 4), abstraction (Chapter 6), audience-adjusted explanation (Chapter 13).


The lack of one-to-one mapping is a feature because it reflects how engineering thinking actually works. The disciplines are general; the moves are situated. A given engineering decision may engage multiple disciplines through a single move. A junior engineer learning the framework benefits from this: they can practice Move 3 today, and over the next several chapters they will see Move 3 deepen as they learn the disciplines that feed it. A clean one-to-one framework would prevent this layered learning.


A more philosophical point: real cognitive skills are rarely single-purpose. The engineer's failure-imagination move is the same cognitive skill the doctor uses when reviewing a differential diagnosis, the same skill the chess player uses when considering an opponent's threat. Naming it as one of six engineering moves and as the basis of multiple engineering disciplines acknowledges this generality.


**Q2.** Move 5 (calibrate good-enough) is sometimes the hardest move to teach, because the answer depends on context that varies between projects. Why does this make it especially important to practice deliberately, rather than to learn from rules?


**Discussion:** Most of the moves can be made more concrete with rules. Move 1 has a clean question ("which constraint, if relaxed, would force the most rework?"). Move 4 has the three-uses rule. Move 3 has the failure-mode category list. Move 5 has nothing equivalent.


The reason is that "good enough" is a calibration against the consequence of failure, the cost of polishing, and the cost of waiting, all of which vary. A medical device's "good enough" is different from a marketing landing page's "good enough" by orders of magnitude. No rule can specify the right answer.


This makes Move 5 dangerous for engineers who learn primarily through rules. They may transfer a rule from one context to another (the "ship fast and iterate" rule from consumer software to medical devices, for instance) with disastrous consequences. The discipline of calibration must be learned through practice, ideally with mentoring, because the transferable skill is not a rule but a sense.


A practical way to develop the sense is to keep a journal of "good enough" decisions you have made, with the cost-of-polishing estimate, the cost-of-waiting estimate, and what actually happened. After a year, you will have data on your own calibration. Engineers who do this find that they were systematically over-polishing on some types of project and under-polishing on others. The journaling exposes the pattern and lets you correct it.


**Q3.** The chapter argued that AI lowers the cost of execution and raises the bar for judgment. How might this affect the relative value of each of the six moves?


**Discussion:** AI tools today are good at execution and limited at judgment. This pushes the value differential toward the moves that are about judgment.


- *Move 1 (binding constraint):* Heavily judgment-driven. AI cannot tell you which constraint will, if changed, force the most rework, because the answer depends on knowledge of your specific context, your team's specific bandwidth, and likely future scenarios. Senior judgment dominates. Value goes up.


- *Move 2 (map trade-offs):* Mixed. AI can produce trade-off tables once the dimensions are named, but naming the right dimensions is judgment. AI can amplify a senior engineer who knows the dimensions; it cannot substitute for the senior who knows them.


- *Move 3 (imagine failure):* Heavily judgment-driven. AI can list the standard failure-mode categories. AI cannot reliably catch the failure mode you missed because of your specific blind spot. Value goes up.


- *Move 4 (level of abstraction):* Mixed. AI can suggest abstractions that match common patterns. AI is poor at recognizing when a non-pattern abstraction is the right one. The senior engineer's judgment about premature abstraction or over-engineering is hard for AI to replicate.


- *Move 5 (calibrate good-enough):* Heavily judgment-driven. AI cannot tell you when to ship versus polish, because the answer depends on context AI does not have. Value goes up.


- *Move 6 (communicate):* Partially shifted. AI can generate competent first-draft communication for many audiences, faster than humans. The senior engineer's role shifts from drafting to editing and from explaining the decision to deciding what to explain. Value of the underlying judgment goes up; value of the drafting skill goes down.


The pattern: moves that are about judgment increase in value. Moves that are about drafting or analysis decrease in marginal value (the AI can amplify human work, so the human bottleneck shifts to the judgment side). The book's twelve disciplines are mostly judgment-side. This is part of why their value is going up.


## Chapter Summary


This chapter walked through all six moves of engineering thinking on a single concrete decision: designing a phone case in three weeks. Move 1 identified the antenna constraint as binding. Move 2 mapped material trade-offs and chose TPE soft shell. Move 3 caught a repeated-impact failure mode that was within spec but unrealistic. Move 4 chose integrated flexures for buttons (medium-abstraction option). Move 5 polished the camera bezel rather than redesigning. Move 6 produced three communications for three audiences.


Pri's eighteen-month progression at NorthStar showed the same six moves applied to a smaller problem (a dashboard widget), with mentoring that gradually transferred the moves from "questions the senior asks" to "questions Pri asks themselves."


The chapter also previewed the structure of the rest of the book. Each of Chapters 3-14 takes one of twelve underlying disciplines (constraint, trade-off, failure modes, abstraction, robustness, scope, estimation, debugging, standards, ethics, communication, AI). The disciplines are not a one-to-one map of the moves; they are deeper habits that the moves draw on. Chapters 15-17 synthesize patterns across the disciplines, study engineering disasters, and apply engineering thinking outside engineering. Chapter 18 closes Pri's arc and yours.


The next chapter, Chapter 3, takes constraint thinking as its first deep dive: how to read a problem statement, how to identify what binds, and how to recognize the missing constraint that will surprise you later.


> **Reader's project portfolio prompt for Chapter 2**: Take the project description you wrote at the end of Chapter 1. Write a paragraph for each of the six moves: which moves did you (or your team) do explicitly, which did you skip, and what happened as a result? An honest accounting (skipping the moves you actually skipped) is more valuable than a flattering one.


> **Closing line**: There is a kind of pause that happens in design meetings, just before someone speaks, when a senior engineer is choosing which question to ask. That pause is the engineering. The rest is execution.


© Socratopia — socratopia.app← PreviousEngineering Thinking, DefinedNext →Constraint Thinking•*Go back to the project you wrote up last chapter and give each of the six moves an honest paragraph—admitting which ones you skipped beats a flattering account every time.

Download FreeSocratopia · No reading required · No language barrier