# Chapter 9: Estimation and Uncertainty


In 1979, Douglas Hofstadter was finishing the manuscript of his book *Gödel, Escher, Bach*. He had been working on it for years. He was running late, and his publisher was asking when he would deliver. Hofstadter wrote, in the book's introduction, what would later be known as Hofstadter's law:


> It always takes longer than you expect, even when you take into account Hofstadter's law.


The law is a joke. It is also empirically true. Studies of engineering project timelines, across software, construction, and aerospace, show that engineers underestimate by approximately 50% on average. The pattern is so robust that it has been studied as a cognitive phenomenon: the planning fallacy. Daniel Kahneman, who shared the 2002 Nobel Prize in Economics for work on cognitive biases, devoted a section of his book *Thinking, Fast and Slow* to the planning fallacy and its causes.


The fallacy persists even when engineers have been trained to compensate for it. Even when engineers track their estimates against actual outcomes and see the systematic underestimate. Even when the exact same engineers are asked to estimate similar projects again. The fallacy is not a function of inexperience or carelessness; it is a function of how the human cognitive system constructs estimates from a base of optimistic assumptions and incomplete imagination.


This chapter is about estimation as an engineering discipline. The discipline does not promise to make you a perfect estimator. It does promise to make you a calibrated one: an engineer whose 80% confidence interval actually contains the outcome 80% of the time. Calibrated estimation is a senior skill. It takes years to develop and requires deliberate practice. But it is one of the most leveraged skills an engineer can develop, because almost every engineering decision involves an estimate.


## 9.1 Why Estimation Matters


Engineering is decision-making under uncertainty. Every choice the engineer makes involves estimating something:


- How long will this take to build?
- How much will it cost?
- How many users will this support before we need to scale?
- How long until this material fails under cyclic load?
- How likely is this failure mode to manifest in production?


Engineers who cannot estimate well make decisions on bad data. They commit to schedules they cannot meet. They size systems for loads they will exceed. They invest in robustness for failures that will not happen and skip robustness for failures that will. The cost of bad estimation compounds across an engineering career.


A specific example from Pri's work: a project to build a new feature that the team estimated would take 6 weeks took 14 weeks. The schedule slip caused downstream effects: dependent teams were delayed; the launch missed its marketing window; customer commitments had to be renegotiated. The 8-week underestimate, by itself, was not catastrophic. The downstream effects were. A team that estimates 14 weeks and ships in 14 weeks has a different relationship with its dependents than a team that estimates 6 weeks and ships in 14 weeks. The actual delivery is the same; the trust profile is very different.


The discipline is not to eliminate uncertainty (you cannot). The discipline is to communicate uncertainty honestly, so that downstream decisions are made on accurate expectations rather than optimistic ones.


## 9.2 The Planning Fallacy


The planning fallacy, as Kahneman and Tversky named it, is the tendency to estimate the time, cost, or risk of a future task as if everything will go to plan, even when one knows from experience that things rarely go to plan.


The fallacy persists for cognitive reasons. When you imagine completing a task, your imagination produces a vivid picture of doing the work and finishing. The picture is composed of the steps you can name. The picture does not include:


- The steps you have not yet thought of (which are exactly the ones you would not name).
- The interruptions that will occur (meetings, requests, fires).
- The dependencies that will not be ready (other teams' work, third-party APIs, customer feedback).
- The bugs you will find that you did not anticipate.
- The personal time you will need (illness, vacation, family events).


Your imagination produces a "best case" plan and presents it to you as if it were a typical case. The estimate that comes out of this imagination is biased toward optimism.


The fallacy compounds with confidence. Engineers who have completed a similar project before are not immune; they often estimate based on their memory of the previous project, which itself is biased toward "the parts I remember" rather than "all the parts." The remembered project took 6 weeks; the actual project took 14 weeks; but the engineer remembers 6 weeks because that was the working assumption when they finished, and the additional 8 weeks blurred into "various delays."


The cure is not introspection. Introspection produces the same biased estimates. The cure is empirical: track your actual times against your estimates, and apply correction factors.


### Definition: Calibrated Estimate


A calibrated estimate is one where the confidence intervals are accurate. If you give an 80% confidence interval, the actual outcome falls in the interval 80% of the time, across many estimates.


In plain language, calibration means knowing how uncertain you are.


Calibration is testable. After you make an estimate, you can record the actual outcome and check whether it fell in your confidence interval. Over many estimates, the percentage of outcomes in the interval should match the confidence level. If you give 80% intervals and only 50% of actual outcomes fall in them, you are over-confident: your intervals are too narrow.


Most engineers, when first measured, are over-confident. Their 80% intervals are too narrow. Their 95% intervals are way too narrow. The senior engineer's discipline is to widen the intervals to match reality.


> **Wow fact #1**: Across multiple project-management studies in construction, software, defense, and infrastructure, the average project exceeds its initial cost estimate by roughly half and its schedule by something on the order of a third. The percentages are remarkably stable across industries and decades. Estimates produced by people without prior experience in that type of project tend to be especially low; estimates from experienced practitioners are better but still consistently below actual outcomes. Experience reduces the planning fallacy but does not eliminate it. The lesson is that the fallacy is structural, not a function of skill.


## 9.3 Reference-Class Forecasting


The most reliable correction for the planning fallacy is reference-class forecasting. Instead of estimating from your imagination of how the task will go, estimate from data on how similar tasks have actually gone.


The procedure:


1. Identify a reference class: a set of past projects similar to yours.
2. Look up the actual times (or costs, or whatever you are estimating) of projects in that class.
3. Apply that distribution to your estimate.


The reference class can be:


- Your own past projects of a similar type.
- Your team's past projects.
- Industry data on projects of that type.
- Published benchmarks.


A worked example. Pri's team is estimating a new feature. The feature is a "search and filter" UI for a list of items, with database integration. Pri's instinct is to say "two weeks." Reference-class forecasting:


- Pri's team has built three similar features in the past two years.
- The first took 3 weeks (vs. 2 weeks estimated).
- The second took 5 weeks (vs. 3 weeks estimated).
- The third took 4 weeks (vs. 2 weeks estimated).
- Average actual time: 4 weeks. Average ratio of actual to estimated: 1.7x.


Pri's revised estimate, based on reference data: 2 weeks (initial estimate) × 1.7 (average ratio) = 3.4 weeks. Or, more directly, "between 3 and 5 weeks based on similar features."


This estimate is more likely to be accurate than the original 2 weeks. The reference-class data captures patterns that Pri's imagination did not: dependencies that always emerge, edge cases that always appear, integration friction that always happens.


The technique is widely used in industries that have invested in estimation discipline. The aerospace industry uses parametric cost models built from data on past projects. The construction industry uses cost-per-square-foot estimates from regional data. The software industry has begun, slowly, to develop similar databases (function-point analysis, story-point velocity tracking).


The discipline requires data. A team that does not track its actual times cannot do reference-class forecasting. The first investment is to start tracking. The data accumulates over years. After a few years, the team has the reference base it needs.


## 9.4 Fermi Estimation


Some estimates cannot be calibrated against reference data because the question is too unusual. For these, Fermi estimation is the discipline.


Enrico Fermi, the physicist, was famous for his ability to produce order-of-magnitude estimates of unfamiliar quantities. The classic example: "How many piano tuners are there in Chicago?" Fermi could produce an estimate without looking anything up, by chaining together estimates of components: how many people in Chicago, how many own pianos, how often pianos need tuning, how many pianos can a tuner service per year. The chain produced an estimate within a factor of two or three of the actual number.


Fermi estimation has structure:


1. Decompose the unknown quantity into a product (or sum) of components.
2. Estimate each component, using whatever knowledge you have.
3. Combine the component estimates.


The technique works because:


- Errors in components partly cancel: some of your estimates are high, some are low; the product is closer to truth than any single estimate.
- Order-of-magnitude precision is often enough: knowing that the answer is "around 100" rather than "around 10" or "around 1000" is enough for many decisions.
- The decomposition surfaces the assumptions: each component is an explicit assumption that can be checked or refined.


A worked example for engineering. Pri is sizing the storage capacity needed for a new logging system. Question: how many gigabytes of logs will the system produce per day?


Decomposition:


- How many users? Approximately 10,000 active users.
- How many requests per user per day? Approximately 50.
- How many log lines per request? Approximately 5.
- How many bytes per log line? Approximately 200.


Product: 10,000 × 50 × 5 × 200 = 500,000,000 bytes per day = 500 MB per day = approximately 0.5 GB per day.


For context, this is about 180 GB per year. A typical cloud storage tier handles this comfortably. The estimate is rough (each component could be off by 2x), but the conclusion is robust: the storage needs are modest, and the team does not need to invest in large-scale storage infrastructure.


If the answer had come out at 50 GB per day (180 TB per year), the conclusion would have been different: serious investment in log storage would be needed. The Fermi estimate is good enough to tell you which side of the planning question you are on, without expensive measurement.


## 9.5 Safety Factors


Engineering disciplines vary in how they handle the planning fallacy and other forms of estimate uncertainty. Many disciplines have institutionalized "safety factors": multipliers applied to estimates to provide margin against the uncertainty.


Examples:


- **Structural engineering**: a beam designed to support a "design load" is typically capable of supporting 1.5-2.0x the design load before failure. The factor accounts for material variation, load variation, and design uncertainty.
- **Aerospace structural design**: the factor of safety is typically 1.5x for ultimate load (above which permanent deformation may occur) and lower for limit load (above which yielding may occur). The factor is encoded in regulations.
- **Software estimation**: there is no formal factor of safety, but informal practices include "double the estimate," "add 50%," or "add a buffer."
- **Project budgets**: many organizations require contingency reserves of 10-20% of the budget for unforeseen issues.


The discipline of safety factors is to apply them consistently and openly. A team that secretly doubles its estimates is not communicating uncertainty; it is communicating a particular estimate. A team that publicly says "our estimate is 6 weeks with a safety factor of 1.5x for estimation uncertainty, so we plan to deliver in 9 weeks" is communicating uncertainty.


The factor's size depends on the domain. Aerospace's 1.5x is justified by the data: load variation, material variation, and design simplifications produce uncertainty in the 30-50% range. Software's informal "double" reflects the planning fallacy data showing ~50% underestimation. Different domains have different uncertainties, and the factor should match.


A common mistake: applying the safety factor at the wrong level. If the team estimates each task at the median ("most likely case") and applies the safety factor to the sum, the safety factor is appropriate. If the team estimates each task at "best case" and the safety factor is intended to bring the total to the median, the factor is mis-applied. The safety factor should bring the estimate from "what we hope for" to "what we plan for"; the team must be clear about which it is starting from.


## 9.6 Confidence Intervals


A more sophisticated approach than safety factors is to provide confidence intervals: a range within which the true value will fall, with a stated probability.


A 50% confidence interval is the range that is equally likely to contain the truth as not. A 90% confidence interval is the range that contains the truth 90% of the time. A 99% confidence interval is wider and contains the truth 99% of the time.


For estimation, you might say: "I estimate the project will take between 4 weeks (10th percentile) and 12 weeks (90th percentile), with a most likely value of 7 weeks." This is more honest than a single number. It tells the listener that you are not sure, and roughly how unsure.


The discipline requires effort. You have to think about not just the most likely value but the range. You have to consider what could push the project to the low end (everything goes well, no surprises) and what could push it to the high end (specific risks materialize, key team member leaves, dependencies fail).


The discipline pays off when you communicate to people who make decisions with the estimate. A product manager who hears "7 weeks" plans differently than one who hears "between 4 and 12, most likely 7." The product manager who hears the range can plan contingencies. The product manager who hears the single number plans as if 7 weeks were certain, and is surprised when reality differs.


## 9.7 Calibration Training


Calibration is a learnable skill. Several techniques help.


### 9.7.1 Track Your Estimates


The simplest practice: write down your estimates and the actual outcomes. Over many estimates, you will see the systematic pattern (likely a 50% underestimate). Knowing the pattern lets you correct it.


The practice is more valuable than it sounds. Many engineers have a vague sense that they underestimate, but they have not measured how much. The measurement disciplines the correction.


### 9.7.2 Quantify Confidence


When you make an estimate, attach a confidence level. "I'm 80% confident this will take between 4 and 8 weeks." Track whether the actual outcome falls in your interval, across many estimates. If less than 80% of outcomes fall in your 80% intervals, your intervals are too narrow.


This is the formal calibration training used in some forecasting communities. People who have done it for years can produce well-calibrated intervals. People who have not done it usually produce intervals that are too narrow.


### 9.7.3 Decompose Before Estimating


Estimating a large project as a single task tends to underestimate. Decomposing the project into parts and estimating each part tends to over-estimate (because each part attracts its own uncertainty buffer). The truth is usually in between, but decomposition is more reliable than holistic estimation for large projects.


Decompose to a level where each part is small enough that you can imagine it concretely. If you cannot picture the work in detail, decompose further. The smallest level of decomposition is "I can see myself doing this for a day or two."


### 9.7.4 Imagine the End


A specific cognitive technique: imagine the project as it will look at the end, in detail. Imagine the deliverables. Imagine the bug list at launch. Imagine the conversations with stakeholders. Imagine the documentation.


This imagination, done specifically, surfaces work you had not yet thought of. Often you will find: "oh, I had not thought about migration of existing data" or "oh, I had not thought about onboarding documentation for the operations team." These additional pieces of work are the components your imagination missed in the original estimate.


### 9.7.5 Reverse the Question


Another specific technique: instead of asking "how long will this take?", ask "what is the latest this could finish?" The reverse question elicits more pessimistic thinking because it surfaces risks. The answer to the reverse question is closer to the high end of the range.


Combine with the first question: "how soon could it finish if everything goes well?" These two questions bracket the range. The answers are often more useful than the median estimate alone.


> **Wow fact #2**: Philip Tetlock, in his book *Superforecasting*, studied groups of forecasters who consistently produced more accurate predictions than experts. The "superforecasters" had several distinguishing habits: they decomposed problems into components, they were comfortable with probability and explicit uncertainty, they updated their estimates as evidence arrived, and they tracked their own calibration. Tetlock's research was on geopolitical forecasting, but the habits transfer to engineering estimation. The single most important habit was tracking calibration over time. Engineers who track their estimates against outcomes become better estimators; engineers who do not track stay at whatever calibration they started with.


## 9.8 Estimating Failure Probabilities


A specific class of estimation that engineers face is failure probability. How likely is this component to fail in a given time period? How likely is this failure mode to manifest in production?


Failure probabilities are particularly hard to estimate because:


- They are often very small (1 in 10,000, 1 in 1,000,000), and humans are bad at distinguishing very small probabilities.
- They depend on conditions that may not match historical data.
- They are often estimated under pressure to be either reassuring (don't worry about it) or alarming (this needs urgent attention).


The discipline:


- **Use base rates**. If similar components have failed at rate X in past systems, X is the starting point for the new system. Adjust only with evidence.
- **Multiply for compound events**. If two independent failures must both happen for a disaster, the disaster rate is the product of the two rates. This is the basis of redundancy: independent failures multiply, so two redundant components are much more reliable than one.
- **Beware correlated failures**. The multiplication-for-independence rule fails when failures are correlated. Two redundant power supplies on the same circuit fail together. Two redundant databases backed up to the same disk fail together. Senior engineers learn to look for correlation.
- **Communicate as a range, not a point**. Failure probabilities are uncertain. Saying "1 in 10,000" implies precision you do not have. Saying "between 1 in 1,000 and 1 in 100,000, most likely around 1 in 10,000" is more honest.


A specific example. Pri's medical-device team needed to estimate the probability of a software bug causing an incorrect insulin dose. The team's process:


1. Base rate from FDA Medical Device Reporting data: software-related insulin pump errors at approximately 1 in 100,000 device-years.
2. Adjustment for team's testing rigor: probably similar, possibly slightly better given the team's formal-verification investment. Estimate 1 in 200,000 device-years.
3. Adjustment for novel features: the new closed-loop algorithm was less tested than the established open-loop algorithm. Estimate 1 in 100,000 device-years for the closed-loop mode.
4. Confidence interval: between 1 in 30,000 and 1 in 300,000 device-years for closed-loop, given the limited testing data.


The estimate fed into the regulatory submission and the team's risk management. It was not a single number; it was a documented range with reasoning. The regulator could engage with the reasoning. The team could update as more data arrived from clinical trials and post-market surveillance.


This is the discipline: explicit ranges, documented reasoning, willingness to update. Engineers who present failure probabilities as single confident numbers are misleading their stakeholders, even when they are correct.


> **Wow fact #3**: Bent Flyvbjerg, a Danish researcher who studied hundreds of infrastructure megaprojects over three decades, found that cost overruns are not random and not improving over time. The average major infrastructure project exceeds its initial budget by approximately 28%, with transport projects averaging significantly higher. Flyvbjerg's explanation: project promoters systematically underestimate costs and overestimate benefits to win approval. The pattern is so consistent across countries and decades that he calls it "reference class forecasting the right way": estimate by looking at what similar projects actually cost, not by bottom-up analysis of the project in front of you. The bottom-up analysis almost always underestimates; the reference class almost always does better. The discipline is to use the reference class even when it produces a larger, less attractive number.


## 9.9 Cross-Disciplinary Examples


Estimation discipline applies across engineering. A few examples:


### 9.9.1 Civil Engineering: Project Schedules


Major infrastructure projects (highways, bridges, transit systems) have a famous track record of overruns. Bent Flyvbjerg, a Danish economist who has studied infrastructure megaprojects, found that the average project exceeds its budget by approximately 28% and its schedule by approximately 17%. Some classes of project (urban rail, dams) have even higher overruns.


The cause is largely the planning fallacy combined with strategic optimism: project sponsors deliberately underestimate to win approval. Reference-class forecasting, when applied to these projects, produces estimates closer to actual outcomes. But reference-class forecasting is not always politically welcome: it produces less attractive estimates, which makes projects harder to fund. The discipline of honest estimation is, in some contexts, in tension with the discipline of project advocacy.


### 9.9.2 Aerospace: Test Programs


Aerospace test programs estimate flight hours, environmental cycles, and structural fatigue cycles required to certify a new design. The estimates are calibrated against historical data on similar aircraft types. New aircraft typically require 1,000-3,000 flight test hours; engine certification requires extensive ground testing.


The estimates are usually accurate to within 10-20%. The accuracy is the result of decades of accumulated data, regulatory frameworks that incentivize honesty (overruns expose the certifier to liability), and a culture that values calibration. Aerospace is a model for what mature estimation discipline looks like.


### 9.9.3 Software Engineering: Story Points


Many agile software teams use story points to estimate work. A story point is a unit of effort, calibrated against the team's past work. The team estimates each story in story points, and the team's velocity (story points completed per sprint) is tracked. The combination produces predictions: a backlog of 100 story points, with a team velocity of 20 points per sprint, will take 5 sprints.


The discipline works when the team takes calibration seriously. The discipline fails when:


- Story points are inflated (under pressure to estimate more work).
- Velocity is inflated (under pressure to show productivity).
- Stories are sliced inconsistently (a "small" story by one engineer is "medium" by another).
- The reference base is not maintained (team membership changes; calibration drifts).


When the discipline works, it produces software estimates that are reasonably calibrated for projects within the team's experience. When the discipline does not work, it produces a comforting set of numbers that does not predict outcomes. The difference is in the team's commitment to honest measurement.


### 9.9.4 Chemical Engineering: Reaction Yields


Chemical engineers estimate yields (how much desired product comes out per unit of input) for new reactors. Estimates are based on bench-scale experiments, kinetic models, and historical data on similar reactions. Yields almost always come in lower in production than in the lab, due to scale-up effects, contamination, equipment limitations, and operating-condition variability.


The discipline of estimating production yields includes a "scale-up factor" that adjusts the bench yield to reflect production realities. The factor is calibrated against historical data: a factor of 0.8 might mean "production yields are typically 80% of bench yields for this type of reaction." The factor varies by reaction type and equipment.


The pattern: empirical adjustment factors based on historical data, applied openly, with willingness to revise as data accumulates. The same pattern transfers to other engineering domains.


## 9.10 The Communication of Uncertainty


Estimation produces a number with uncertainty. Communicating both is the discipline.


Patterns that work:


- **State a range, not a point**. "Between 4 and 12 weeks" is more honest than "8 weeks" if your real uncertainty is that wide.
- **State your confidence level**. "I am 80% confident the answer is in this range" is more useful than the range alone.
- **State your assumptions**. "This estimate assumes the third-party API is available on schedule. If it is not, the estimate is much wider."
- **Update as evidence arrives**. If new information narrows the uncertainty, update the estimate. If new information widens it, also update. Be explicit about updates.


Patterns that fail:


- **False precision**. "It will take 6.5 weeks" implies precision you do not have. "About 6 weeks" or "between 5 and 8" is more honest.
- **Hidden uncertainty**. Telling stakeholders a number you privately doubt is dishonest. The stakeholders will plan as if the number is reliable.
- **No-update estimates**. Estimates given at project start and never revisited become liabilities. The discipline includes ongoing recalibration.
- **Conflating goals with estimates**. "We need to ship in 6 weeks" is a goal. "We estimate it will take 9 weeks" is an estimate. Conflating them produces under-estimates wrapped in a schedule, which fail at both communication and prediction.


The discipline of separating goals from estimates is hard in many organizations because the conflation is rewarded. A team that "commits to" a 6-week schedule (when honest estimates say 9) appears more energetic than a team that pushes back. The conflation is rewarded in the short term and punished in the longer term, when the team misses the goal it never could have met.


The senior engineer's discipline is to maintain the separation: the goal is the goal; the estimate is the estimate; if they differ, the difference is the gap to be discussed honestly.


## 9.11 Pri's Estimation Education


Pri's first estimate (two weeks; actual six) was a wild miss based on imagining the work and picturing each step as manageable. The team had built three comparable features the prior year — actuals 4, 5, and 7 weeks — and Pri had simply not looked at the data. The senior's mentoring was procedural: track every estimate against its outcome, consult similar past projects before the next estimate, decompose to 1-2 week pieces and sum with an integration buffer. Over the next several years Pri's estimates moved from roughly 1.7× too low to within ~20%, then to calibrated confidence intervals on the medical-device team. The improvement was slow and unspectacular. Engineers who track get better; engineers who do not stay at whatever calibration they started with.


## 9.12 Common Pitfalls


A few patterns to watch for:


- **Confusing best case with most likely case.** Your imagination usually presents the best case. The most likely case is worse. Adjust.
- **Ignoring known unknowns.** A risk you know about but cannot quantify is still a risk. The estimate should include some allowance for it.
- **Failing to track outcomes.** Without measurement, calibration cannot improve. Track.
- **Updating estimates too rarely.** Estimates given at project start become stale. Re-estimate when significant new information arrives.
- **Conflating goals with estimates.** The schedule someone wants is not the same as the schedule the work will take. Be explicit about which you are giving.
- **False confidence.** A confident-sounding estimate is more persuasive than an honest one. The persuasive estimate is not the right one to give.


## 9.X Exercises


### Concept Check


**Q1.** State Hofstadter's law and explain why it is empirically true.


Hint
Section 9.2 develops the planning fallacy. Hofstadter's law is a self-referential joke that reflects empirical reality.


**Answer:** Hofstadter's law: "It always takes longer than you expect, even when you take into account Hofstadter's law." It is empirically true because of the planning fallacy: when humans estimate future tasks, they imagine the steps they can name and arrive at an estimate based on those steps. The estimate excludes the steps they have not yet thought of, the interruptions that will occur, the dependencies that will not be ready, the bugs they will not anticipate. The estimate is biased toward optimism. Studies of project timelines across software, construction, and aerospace show that engineers underestimate by approximately 50% on average. The fallacy persists even when engineers know about it; introspective awareness does not produce introspective correction. The cure is empirical (track estimates against outcomes) rather than introspective.


**Q2.** What is reference-class forecasting and why is it more reliable than estimating from imagination?


Hint
Section 9.3 develops it. The key difference is the data source.


**Answer:** Reference-class forecasting estimates a future task by looking at data on similar past tasks, rather than by imagining the future task. The procedure: identify a reference class (similar past projects), look up actual times of those projects, and apply the distribution to the new estimate. It is more reliable than estimating from imagination because:


- The reference data captures patterns the imagination misses (dependencies, integration friction, edge cases).
- The reference data is empirical, not subject to the planning fallacy.
- The reference data surfaces variability: the new project's time will be drawn from a similar distribution.


The technique requires data, which means teams must track their actual times to build a reference base. Industries that have invested in this discipline (aerospace, mature construction firms) produce well-calibrated estimates; industries that have not (some software teams, some research projects) produce poorly-calibrated estimates.


**Q3.** What is a Fermi estimate and when is it useful?


Hint
Section 9.4 describes Fermi's piano-tuner example.


**Answer:** A Fermi estimate is an order-of-magnitude estimate produced by decomposing an unknown quantity into components, estimating each component, and combining. Named after Enrico Fermi, who could produce reasonable estimates of unfamiliar quantities (like the number of piano tuners in Chicago) without looking anything up.


It is useful when:


- The quantity is unfamiliar (no reference data exists).
- Order-of-magnitude precision is sufficient (knowing "about 100" rather than "about 10" is enough for the decision).
- A quick sanity check is needed to avoid making decisions on wildly wrong assumptions.


It is not useful when high precision is required (the technique typically produces estimates accurate to a factor of 2-3) or when each component estimate is itself unreliable (the errors compound).


**Q4.** What is "calibration" in estimation, and how does an engineer become better calibrated?


Hint
Section 9.7 describes calibration training.


**Answer:** Calibration is the property that the engineer's confidence intervals are accurate: an 80% interval contains the true outcome 80% of the time, on average across many estimates. A well-calibrated engineer knows how uncertain they are. Most engineers, when first measured, are over-confident: their 80% intervals contain the truth less than 80% of the time, often much less.


To become better calibrated:


- Track estimates against outcomes (the data is the foundation).
- Quantify confidence (give intervals with stated confidence levels, not just point estimates).
- Decompose before estimating (component estimates are usually more reliable than holistic ones).
- Imagine the end (the imagination of completion surfaces work that the imagination of "doing the project" missed).
- Reverse the question ("what is the latest this could finish?" surfaces risks).


Calibration is testable and improvable. Engineers who do the work get better; engineers who do not stay at their original calibration.


### Application Problems


**Q1.** Estimate, using Fermi technique, the number of programmers in the United States. Show your decomposition and reasoning.


Hint
Decompose into population, employed population, and the fraction in software. Each component should be a defensible estimate.


**Answer:**


A representative decomposition:


- US population: approximately 340 million.
- Working-age population (15-65): approximately 65% of total = 220 million.
- Employed: approximately 60% of working-age = 130 million.
- In professional / technical occupations: approximately 30% of employed = 40 million.
- In computing / software occupations: approximately 5-10% of professional = 2-4 million.
- Of those, "programmers" (software engineers, developers, etc.): approximately 50-70% = 1-3 million.


Final estimate: between 1 and 3 million, most likely around 2 million.


Sanity check: the Bureau of Labor Statistics counts software developers at approximately 1.5 million, plus related occupations (database admins, web developers, etc.) bringing the total closer to 4 million depending on definition. The Fermi estimate of 1-3 million is in the right order of magnitude.


The exercise demonstrates that order-of-magnitude estimates are achievable with reasonable decomposition. The estimate is accurate enough to support most decisions that depend on this number ("is this market a few hundred thousand or a few million?") without expensive research.


**Q2.** You are estimating a project: redesign of your company's billing dashboard. Walk through the steps to produce a calibrated estimate.


Hint
Reference-class forecasting, decomposition, range estimation.


**Answer:**


A representative process:


1. *Reference class.* Has the team done similar dashboard redesigns before? If yes, look up actual times. If three past dashboard redesigns took 6, 9, and 11 weeks respectively, the average is about 9 weeks, with range 6-11.


2. *Decomposition.* What does this redesign include?


- *Reference-class forecasting*: looking at similar products' actual storage usage, which would have shown that beta data is unreliable.
- *Tail-aware analysis*: explicitly modeling the distribution of storage per user, not just the average.
- *Wider confidence interval*: the team should have stated 'between 1.5 and 5 TB' rather than '2 TB plus 50% buffer.'


The cost of the under-estimate: storage scaling rush in months 8-9, when production usage exceeded plan. The team had to hastily provision additional capacity, at higher cost than if planned in advance, and incurred customer-visible latency during the scaling period."


This kind of post-mortem on estimation is one of the most leveraged practices for improving future estimation.


### Think Deeper


**Q1.** The chapter argues that the planning fallacy is structural, not a function of skill. Why does experience reduce but not eliminate the fallacy?


**Discussion:** Experience helps because experienced engineers have:


- A larger reference base of similar projects. When an experienced engineer estimates a new project, they have more analogues to draw on.
- Better awareness of failure modes. The eight-category walk-through (Chapter 5) takes time to develop; experienced engineers have run it many times.
- Calibrated humility. Engineers who have been wrong before are less confident in their first guesses.


But experience does not eliminate the fallacy because:


- The cognitive process that produces estimates (imagining the work) is the same regardless of experience. Experienced engineers still imagine "best case" and present it as "typical case," because that is how the imagination works.
- Each new project has novelties. The reference base is not perfect; some aspects of the new project will not match the past projects.
- Experienced engineers may underweight the planning fallacy precisely because they think experience exempts them. The hubris of experience is its own bias.


The cure for both junior and senior engineers is the same: track outcomes, update beliefs, decompose, use reference data, communicate uncertainty. The cure is procedural, not skill-based, which is why it scales: a procedure can be learned and applied; a "good intuition" is harder to transfer.


**Q2.** Many software teams use story points for estimation, but the technique sometimes fails to predict outcomes. What conditions are needed for story points to work, and why do they often fail?


**Discussion:** Story points work when:


- The team estimates consistently (the same engineer estimates similar work at similar points; different engineers reach the same estimate for the same work).
- The team's velocity is measured honestly (story points completed per sprint, without inflation).
- The team's composition is stable (the velocity is predictive only if the team that produced it is the team doing the new work).
- The work is comparable to past work (story points are calibrated against the team's history).
- The team takes calibration seriously (estimates are revisited; outcomes are tracked; the system is maintained).


Story points fail when:


- *Estimates are inflated.* Under pressure to "show progress," teams add story points to make velocity appear larger.
- *Velocity is inflated.* Teams record "done" for work that is actually partial.
- *Composition changes silently.* New team members produce different velocity than the calibrated value.
- *Work types differ.* The team's past work was features; the new work is debt cleanup. The story-point calibration does not transfer.
- *The team gives up on calibration.* Story points become numbers without empirical meaning.


The fundamental issue: story points are a measurement system, and like any measurement system, they require ongoing calibration to be useful. A team that maintains the calibration produces useful estimates; a team that does not produces story points that are theater.


A common failure mode: management treats story points as a productivity metric and pressures the team to increase points-per-sprint. The pressure inflates the estimates without making the team faster, breaking the calibration. Story points work only when management understands them as calibrated estimates, not as productivity scores.


**Q3.** The chapter mentioned strategic optimism in infrastructure megaprojects: project sponsors deliberately underestimate to win approval. This is dishonest but persistent. What ethical considerations apply to engineers asked to participate?


**Discussion:** This is one of the harder ethical questions in engineering practice. The pressures are real:


- A project may genuinely benefit society. A new transit system that reduces emissions and improves access is valuable. If honest estimates would prevent the project from being approved, honest estimation has a cost.
- The estimator's career may depend on the project being approved. Engineers who consistently produce "non-fundable" estimates may not be hired for the next project.
- The estimator may not be the decision-maker about the budget. They may be a contractor producing estimates that someone else will use politically.


But strategic optimism has its own costs:


- Projects that are funded based on under-estimates run over budget. The over-runs come from somewhere: usually from public funds, from cancelled features, or from compromised quality.
- Public trust in engineering estimates erodes. Future projects face skepticism that may prevent worthy projects from being funded.
- The engineering profession's credibility takes a hit. Engineers who are known to participate in strategic optimism are not trusted for honest estimates when they matter.


The book's position: engineers should produce honest estimates. The political process of deciding which projects to fund is a separate process; engineers can advocate for their projects, but the advocacy should be on the merits, not through false estimates. Engineers who feel pressure to underestimate should push back, ideally with the support of their professional society.


In practice, this is hard. Engineers in junior or contractor positions may not feel they have the standing to push back. The system pressures continue. The reform of the system requires action from senior engineers, professional societies, and regulatory bodies, not just from individual engineers.


The engineer's individual ethic: refuse to participate in deliberate under-estimation. State your honest estimate. If pressured to revise it down, document the pressure. If the project is approved on the basis of a different estimate, do not own that estimate. The engineer's reputation, over a long career, depends on what they did not certify as much as what they did.


## Chapter Summary


This chapter developed estimation as an engineering discipline. The planning fallacy, well-documented across industries, produces estimates that are systematically about 50% too low. Hofstadter's law captures the recursion: it takes longer than you expect, even when you take into account that it takes longer than you expect.


Reference-class forecasting (estimate from data on similar past projects) is the most reliable correction. Fermi estimation (decompose into components, estimate each, combine) handles unfamiliar problems where reference data does not exist. Safety factors (multiply estimates by a domain-appropriate factor) institutionalize uncertainty. Confidence intervals (state ranges with stated probabilities) communicate uncertainty more honestly than point estimates.


Calibration (the property of having accurate confidence intervals) is testable and improvable. Engineers who track their estimates against outcomes get better. Cross-disciplinary examples (civil-engineering project schedules, aerospace test programs, software story points, chemical-engineering yields) showed that estimation discipline transfers across fields, with adjustments for domain.


Pri's slow improvement over years (from 1.7x underestimation in year one to 1.1x in year three to calibrated 10% intervals in year seven) showed that the discipline is learnable but takes time. The communication of uncertainty (ranges, confidence levels, assumptions, willingness to update) is part of the discipline; engineers who communicate single confident numbers are misleading their stakeholders, even when the numbers happen to be right.


Chapter 10 takes the next move: debugging. The senior engineer's discipline of finding the cause of unexpected behavior is one of the most time-consuming activities in engineering practice (senior engineers spend 60-80% of their time debugging in some studies), and it is its own discipline with its own habits.


> **Reader's project portfolio prompt for Chapter 9**: For one estimate from your project (schedule, budget, capacity, performance), compare the estimate to the actual outcome. What was the gap? What was the cause? What would have produced a better estimate? Write a paragraph on each question.


> **Closing line**: The engineer's job is not to predict the future. It is to know how uncertain the future is, and to communicate that uncertainty honestly to people who will make decisions based on it.


© Socratopia — socratopia.app← PreviousScope DisciplineNext →Debugging•*Pick one estimate from your project and compare it to the actual outcome. Where was the gap, what caused it, and what kind of estimate would have landed closer to the truth?

Download FreeSocratopia · No reading required · No language barrier