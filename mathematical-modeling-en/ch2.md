# Chapter 2: The Modeling Cycle


Somewhere in the folklore of mathematics education, there's a comforting lie: solving a problem means starting from given information, following a logical sequence of steps, and arriving at a clean answer. This lie is perfectly suited to homework problems, because homework problems are designed to have those properties. Real-world modeling problems are different in almost every way.


In real problems, the "given information" is incomplete, ambiguous, or wrong. The "logical sequence of steps" involves dead ends, backtracking, and revision. The "clean answer" is usually a range with uncertainty bounds, or a recommendation conditional on assumptions that the client might not like. And — most importantly — you never really finish. You just get to a point where the model is good enough for the decision at hand.


This chapter describes the process of mathematical modeling as it actually happens. The modeling cycle is a framework, not a recipe. Its value isn't that it guarantees success — it's that it helps you identify *where you are* in the process and *what you should do next*.


## 2.1 A First Look at the Cycle


Here is the modeling cycle in its simplest form, as a sequence of six stages:


```
Problem → Assumptions → Model → Solution → Validation → Refinement → (back to Assumptions)
```


Each arrow represents a transition that requires judgment. Let's work through a concrete example before defining the stages formally.


**Running example: How long will the parking lot take to fill up?**


A shopping mall opens a new parking lot with 500 spaces. The mall manager wants to know: on a typical Saturday, when will the lot be full? If it fills up too early, customers will be turned away. She asks you to build a model.


**Stage 1 — Problem:** The problem seems clear: predict when the lot fills up. But immediately you notice that "fills up" is ambiguous. Does it mean all 500 spaces are occupied simultaneously? Or that the *queue* for parking becomes prohibitively long? And "typical Saturday" — do you mean average, worst case, peak season?


Good modeling starts with good problem formulation. You clarify with the manager: she cares about the worst-case Saturday (holiday weekend), and she defines "full" as 95% occupancy (475 cars), since the last few spaces are usually hard to find and people leave when the lot looks full.


**Stage 2 — Assumptions:** To build a model, you need to make simplifying assumptions. You decide:


- Cars arrive at a constant rate throughout the morning (later you'll question this)
- Once a car parks, it stays for an average of 2 hours (with some variation)
- The mall opens at 10 AM and the lot starts empty


**Stage 3 — Model:** With these assumptions, you build a simple accumulation model. If cars arrive at rate $\lambda$
**Stage 4 — Solution:** You solve the model analytically. Plugging in numbers: $475/ 150 \approx 3.2$
**Stage 5 — Validation:** You check your prediction against last year's data. Problem: the lot actually filled up at 11:30 AM last Thanksgiving, not 1:12 PM. Nearly 1.5 hours off. Something is wrong.


**Stage 6 — Refinement:** You go back and examine your assumptions. The "constant arrival rate" assumption is clearly wrong — people rush to the mall right at opening because of holiday sales, and arrivals spike in the first hour. You revise the model with a time-varying arrival rate. The new model predicts 11:45 AM. Much better. You also add a "parking search time" component since when the lot is near full, cars circle for longer before finding a space — which itself creates a positive feedback loop...


And the cycle continues.


## 2.2 The Six Stages in Depth


### Stage 1: Problem Formulation


The first and often most overlooked stage is deciding what you're actually trying to model. This involves three distinct questions:


**What is the question?** This sounds trivial, but real questions are often poorly defined. "Is this drug safe?" means very different things depending on whether we're comparing it to placebo, to existing treatments, or to no treatment. "Will this bridge hold?" depends on what load, for how long, with what safety factor. Good modelers spend time clarifying the question before touching mathematics.


**What is the output?** What does the model need to produce? A single number? A probability distribution? A yes/no recommendation? A time series? The required output shapes the entire modeling approach.


**What is the scope?** Which aspects of the real system are you trying to capture? The parking lot model above doesn't need to include the exact dimensions of each parking space, the behavior of individual drivers, or the price of gas. The scope is "aggregate flow of cars in and out of the lot."


### Stage 2: Assumptions


Every model rests on a set of assumptions — statements about reality that we accept as true (at least approximately, at least for now) in order to make the problem tractable. We will devote all of Chapter 3 to the art of choosing assumptions. For now, note three types:


**Idealizing assumptions** replace messy reality with clean mathematical objects. "Assume cars arrive according to a Poisson process" replaces the complex behavioral reality of individual drivers with a mathematically tractable random process.


**Domain-restricting assumptions** limit the scope of the model. "Assume the lot starts empty at opening time" restricts the model to Saturday mornings (not Friday nights when some cars might already be there).


**Empirical assumptions** assert specific numerical values. "Assume cars stay for an average of 2 hours" is an empirical assumption that must be estimated from data.


### Stage 3: Building the Model


Once the assumptions are in place, you translate the problem into mathematical form. This usually means writing down equations — differential equations, algebraic equations, probabilistic statements, optimization problems, or a combination. The translation step is itself a skill: taking a verbal description and writing the mathematical statement that captures it.


We'll develop many model-building techniques in Chapters 5–12.


### Stage 4: Solving the Model


Given the mathematical model, extract useful answers from it. "Solving" might mean:


- Solving a system of equations algebraically
- Running a numerical simulation on a computer
- Computing a probability
- Optimizing an objective function
- Just computing a single number


One subtlety: this stage solves the *model*, not the original problem. The solution is valid within the world of the model's assumptions — whether it corresponds to reality is the question of Stage 5.


### Stage 5: Validation


This is where you compare the model's predictions to reality. Validation is the most important and most often skipped stage. A model that has never been tested against data is not trustworthy, no matter how elegant the mathematics.


Validation comes in several forms:


- **Direct comparison:** Does the model's prediction match observed data?
- **Sensitivity analysis:** If you change an assumption slightly, does the answer change drastically? (If so, that assumption needs more scrutiny.)
- **Limiting cases:** Does the model give the right answer in cases where you know the answer? (If a model predicts negative populations or backwards-flowing rivers, something is wrong.)
- **Expert review:** Do subject-matter experts find the model's behavior believable?


We will treat validation in depth in Chapter 13.


### Stage 6: Refinement


If validation reveals that the model is wrong in important ways, you need to change it. Refinement means going back — usually to Stage 2 (Assumptions) — and relaxing or replacing the assumption that caused the failure. This is *not* a failure of the modeling process; it *is* the modeling process.


The cycle is iterative. In practice, you might go around the cycle three, five, or ten times before the model is good enough. Each iteration teaches you something: which assumptions matter, which details can safely be ignored, and where the real complexity lives.


## 2.3 Where Most Modeling Projects Go Wrong


Experience with real modeling projects reveals that failures cluster in predictable stages.


**Failure at Stage 1 (Problem formulation):** The most common failure mode. A brilliant model is built, but it answers the wrong question. The parking lot model that predicts when the lot reaches 100% occupancy is useless if the manager cares about when the *queue* becomes unacceptable. Invest time in problem formulation — the rest of the work depends on it.


**Failure at Stage 2 (Assumptions):** Assumptions that are convenient but wrong. A model of patient wait times in an emergency room that assumes arrivals are uniformly distributed across the day will be wildly off — ER arrivals have strong diurnal patterns (surges in the evening), weekly patterns (more on weekends), and seasonal patterns. If you don't check your assumptions against reality, you build an elegant model of a fictional world.


**Failure at Stage 5 (Skipping validation):** Perhaps the most common failure in practice. A model is built, looks reasonable, produces plausible numbers, and is deployed — without ever being seriously tested against data. This is how financial models that "worked" in training data failed catastrophically in the 2008 financial crisis (Chapter 21), and why climate models run under many scenarios rather than claiming a single prediction.


**Failure at Stage 6 (Refusing to refine):** A model's predictions are clearly wrong, but the modeler refuses to revise. Sometimes this is ego ("I spent months on this model"). Sometimes it's institutional pressure ("the model says what the client wants to hear"). Sometimes it's deadline pressure ("we don't have time to rebuild"). The consequence is a model that's confidently wrong.


### Common Misconception


**The misconception:** "The modeling cycle is a linear process. You go through it once, get an answer, and you're done."


**Why this is wrong:** The cycle is *explicitly* iterative. In fact, the greatest value of the cycle isn't the stages themselves — it's the *feedback loops*. When your model fails validation, you go back to assumptions. When your solution reveals that the model is harder to solve than expected, you might simplify your assumptions. When a client asks a follow-up question, you might need to revise your problem formulation. The arrows in the cycle go backward as well as forward.


## 2.4 The Model vs. the Problem


One of the most important conceptual distinctions in modeling is the difference between the model world and the real world.


When you solve a model, you get an answer in the model world. That answer is mathematically valid — given the assumptions, the conclusion follows necessarily. But whether the answer corresponds to reality depends on whether the assumptions hold.


Think of it this way: the parking lot model, with its assumptions in place, gives a definite answer: the lot fills at 1:12 PM. This answer is *correct* — as a mathematical fact about the model. But when we compare it to reality (lot filled at 11:30 AM), we find the model world and the real world diverge. The model was mathematically correct but empirically wrong. The error wasn't in the math; it was in the assumptions.


This distinction — **mathematical correctness** (does the answer follow from the assumptions?) vs. **empirical validity** (do the assumptions hold in reality?) — is fundamental. Good modelers hold both standards simultaneously. They won't accept a logically incorrect derivation, but they also won't accept a model whose assumptions have never been tested.


## 2.5 A Case Study in Iteration: The Kepler-Newton Story


One of history's great examples of the modeling cycle is the story of how we came to understand planetary motion.


**First model (Ptolemy, ~150 CE):** Planets move in circles around Earth. But observations showed planets sometimes moved *backward* (retrograde motion). **Refinement:** add epicycles — small circles centered on the main circles. This worked, sort of, but required increasingly many epicycles to match observations.


**Second model (Copernicus, 1543):** Planets move in circles around the Sun. This was simpler and explained retrograde motion elegantly. But the predictions were still imprecise.


**Third model (Kepler, 1609–1619):** Planets move in *ellipses* with the Sun at one focus. Three laws, no epicycles, dramatically better predictions. But Kepler described the pattern without explaining the mechanism — he didn't know *why* planets move in ellipses.


**Fourth model (Newton, 1687):** Gravity is a force proportional to mass and inversely proportional to distance squared. From this single assumption, Kepler's three laws follow as mathematical consequences. The mechanism was finally found.


**Fifth model (Einstein, 1915):** Newton's gravity is an approximation. General relativity gives even more accurate predictions, explaining anomalies in Mercury's orbit that Newton couldn't. But for almost all purposes, Newton is accurate enough.


Each model was built from the failures of the previous one. The cycle ran over centuries, each iteration both solving the previous problem and revealing new questions. This is how knowledge accumulates.


## 2.6 Exercises


### Concept Check


**Q1.** Map each step of the parking lot example from Section 2.1 to its stage in the modeling cycle (Problem, Assumptions, Model, Solution, Validation, Refinement). Are any stages represented more than once?


**Answer:**


- "Clarifying with the manager about worst-case Saturday and 95% occupancy" → **Problem formulation**
- "Constant arrival rate, 2-hour average stay, lot starts empty" → **Assumptions**
- "Building the queuing model with rate $\lambda$
"Computing analytically that the lot fills at 1:12 PM" → **Solution**
- "Checking against last year's data (actual fill time: 11:30 AM)" → **Validation** (model failed)
- "Going back and replacing constant arrival rate with time-varying arrival rate" → **Refinement** (back to Assumptions)
- "New model predicts 11:45 AM" → **Solution** again (second iteration)


Yes, the Solution stage appears twice — once for each iteration of the cycle.


**Q2.** Explain the difference between "solving the model" (Stage 4) and "solving the original problem." Give an example where a model is solved correctly but the original problem is not answered.


**Answer:** "Solving the model" means deriving mathematical consequences of the model's assumptions. "Solving the original problem" means giving a correct answer to the real-world question. A model can be solved correctly while failing to answer the original problem if its assumptions don't hold.


Example: Suppose you model a disease spreading through a population using the SIR model (which we'll see in Chapter 6). You solve the model correctly and predict that the epidemic will peak at 10,000 cases. But the model assumes a perfectly mixed population (everyone has equal probability of contacting everyone else). In reality, the disease is spreading through a clustered social network, and isolated communities see almost no cases while dense urban areas see many more. The model was solved correctly, but the real peak was 40,000 cases in cities and near-zero in rural areas. The mathematical solution was right; the answer to the original problem was wrong.


**Q3.** A model predicts that a company's profits will increase by 15% next year. Six months later, profits have only increased by 3%. At which stage of the modeling cycle is this information most useful?


**Answer:** This information is most useful at **Stage 5 (Validation)** and then immediately at **Stage 6 (Refinement)**. The discrepancy between 15% and 3% tells you the model's assumptions were wrong in some important way. The next step is to go back to Stage 2 (Assumptions) and identify which assumption failed: Did the market grow slower than expected? Did a competitor enter the market? Did costs rise unexpectedly? Each of these would point to a specific model revision.


### Application Problems


**Q1.** You're modeling how quickly gossip spreads through a high school of 1,000 students. One student knows a rumor at 8 AM on Monday. You want to predict how many students know the rumor by end of day.


(a) Formulate the problem precisely (Stage 1): What is the specific output you want? What counts as "knowing" the rumor?
(b) List at least four assumptions you would need to make to build a simple model (Stage 2).
(c) One of your key assumptions is likely "students have an equal probability of interacting with any other student." Give a specific scenario in which this assumption would cause your model to dramatically overestimate or underestimate the spread.


Hint
Consider the structure of a real high school: students spend most of their time in classes with specific other students, have lunch with friends, etc. This structure is very far from "random mixing."


**Answer:**


(a) **Problem formulation:** The output is the expected number (or probability distribution) of students who have heard the rumor by 3 PM. "Knowing" the rumor means having heard the specific piece of information, regardless of whether they believe it or plan to spread it further. We exclude students who were already absent that day.


(b) **Four key assumptions:**


1. *Homogeneous mixing:* Any student is equally likely to interact with any other student during the school day (a convenient but false assumption — see part c).
2. *One-time sharing:* Once a student hears the rumor, they share it with exactly one random person per class period.
3. *No forgetting or distortion:* The rumor passes unchanged from student to student.
4. *Fixed class schedule:* There are 6 periods, and each period a "infected" student meets approximately 25 other students, with one conversation happening per period.


(c) **Scenario causing overestimation:** In reality, students cluster in friend groups and spend most of their time with the same small set of people. Suppose the student who first knows the rumor is a social isolate with very few friends — the rumor will spread much more slowly than a homogeneous-mixing model predicts, because the student has few connections to spread it through.


**Scenario causing underestimation:** Suppose the student who knows the rumor is in the school's most popular social clique. The rumor might spread through the entire clique (20+ students) by lunch, then each of those students spreads it to their own friend groups in the afternoon. A cascade effect could spread it to nearly everyone by 3 PM — much faster than the model predicts, because the model doesn't capture the hierarchical social network structure.


**Q2.** The Kepler-Newton story in Section 2.5 involved five models, each superseding the previous. For each transition, identify:


- What failure of the earlier model motivated the new one
- What assumption was changed or relaxed


The transitions to address: (a) Ptolemy → Copernicus, (b) Copernicus → Kepler, (c) Kepler → Newton.


**Answer:**


**(a) Ptolemy → Copernicus:**


- *Failure motivating the change:* The Ptolemaic model required increasingly many epicycles to match observations, and even then its predictions were imprecise. The model became unwieldy.
- *Assumption changed:* Ptolemy assumed Earth is the center of the solar system. Copernicus relaxed this assumption, placing the Sun at the center. This eliminated the need for most epicycles (retrograde motion arises naturally when Earth and a slower outer planet are both orbiting the Sun).


**(b) Copernicus → Kepler:**


- *Failure motivating the change:* Even with the heliocentric model, Copernicus's circular orbits didn't match precise observations (especially from Tycho Brahe's meticulous naked-eye measurements). Copernicus still needed some epicycles.
- *Assumption changed:* Copernicus assumed orbits are perfect circles. Kepler replaced this with ellipses (with the Sun at one focus). This small change eliminated the remaining discrepancies without any epicycles.


**(c) Kepler → Newton:**


- *Failure motivating the change:* Kepler's laws described *what* planets do (they move in ellipses, sweep equal areas in equal times, etc.) but not *why*. The model was descriptive, not mechanistic. Also, each planetary orbit needed separate treatment.


**Q3.** (Connects to Chapter 3 preview) You're building a model to predict how long it takes for a prescription drug to be metabolized and cleared from the body. Consider the following two modeling assumptions:


- **Assumption A:** The drug is cleared at a rate proportional to its current concentration in the blood.
- **Assumption B:** The drug distributes uniformly throughout the body (the "one-compartment" assumption).


For each assumption: (a) What does it simplify? (b) Under what conditions might it fail? (c) If it fails, would you expect the model to overestimate or underestimate the clearance time?


**Answer:**


**Assumption A (rate proportional to concentration):**


- *Simplification:* This gives the clean exponential decay model. It captures the fact that more drug means more metabolic activity, but treats the body as a simple reactor with constant efficiency.
- *When it might fail:* When the drug concentration is very high and saturates the metabolic enzymes (Michaelis-Menten kinetics). At saturation, the rate can't increase proportionally with concentration — the enzymes are working at maximum capacity.
- *Effect of failure:* The model would *overestimate* clearance speed at high concentrations (predicting faster clearance than actually occurs). Drug stays in the body longer than predicted — potentially causing overdose or toxicity in clinical settings.


**Assumption B (one-compartment model):**


- *Simplification:* This treats the body as a single well-mixed vat. In reality, different tissues (fat, brain, liver, muscle) absorb and release drugs at different rates.
- *When it might fail:* For drugs that strongly prefer certain tissues (lipophilic drugs that accumulate in fatty tissue, for example). The drug may appear to clear from blood quickly (because it moved into fat) but then slowly re-release from fat into blood later.
- *Effect of failure:* The model would predict a simple exponential decrease in blood concentration. Reality shows a bi-exponential pattern — fast initial decrease (drug distributes into tissue) followed by a slower terminal phase (drug releases back from tissue). The model would *underestimate* the duration of drug presence in the body.


### Think Deeper


**Q1.** The astronomer Ptolemy's geocentric model with epicycles was mathematically sophisticated and made reasonably accurate predictions for its time. Some philosophers of science have argued that Ptolemy's model was "as good as" Copernicus's model because both fit the existing data. Do you agree? What criteria beyond data-fitting should we use to evaluate mathematical models?


**Discussion:** This question touches on a deep issue in the philosophy of science: when two models fit the same data equally well, how do we choose between them?


The Ptolemaic and Copernican models, taken purely as predictive tools for the data available in the 16th century, were roughly comparable in accuracy. If data-fitting is the *only* criterion, there's an argument for saying they were equally good. But there are compelling reasons to prefer models on other criteria:


*Simplicity (Occam's Razor):* The Copernican model explains the same data with far fewer adjustable parameters. Every epicycle added to the Ptolemaic model was a free parameter — adjusting the radius and speed of the circle to fit observations. In modern terms, the Ptolemaic model was severely overfitted. Copernicus's model used one mechanism (heliocentric orbits) to explain all planetary motion simultaneously.


*Generativity:* Kepler was able to refine and improve Copernicus's model into his laws. Newton was able to derive Kepler's laws from first principles. The Copernican framework was *generative* — it led to deeper models. The Ptolemaic model was a dead end. A good model not only explains current data but opens doors to future understanding.


*Mechanistic interpretability:* Newton's model of gravity explains *why* planets move as they do. The Ptolemaic epicycles offer no such explanation — they're curve-fitting, not mechanism. Even if they predicted the same data, the heliocentric model is superior because it reveals something true about reality.


These criteria — simplicity, generativity, and mechanistic interpretability — are developed formally in Chapter 14 (model selection). The key takeaway for now: data-fitting is a necessary condition for a good model but not sufficient.


**Q2.** Some modelers argue that the most valuable outcome of building a model is not the final answer, but the *process* of building it — that is, the clarifications and insights generated along the way. Do you think this is true? Can you think of a scenario where the process of modeling would be valuable even if the final model is never used?


**Discussion:** There is substantial truth to this view. The modeling process forces a kind of disciplined thinking that is valuable in its own right.


Consider a hospital that asks a team of modelers to predict patient wait times in the emergency department. During problem formulation (Stage 1), the modeling team discovers that different departments are using "wait time" to mean different things — some measure from arrival to triage, others from triage to physician contact, others from arrival to discharge. This confusion has been causing miscommunication for years. Clarifying the problem statement alone is valuable, regardless of what the model ultimately shows.


During the assumptions stage (Stage 2), the team finds that ER administrators have wildly different beliefs about the average length of a patient visit — estimates range from 2 hours to 5 hours. Gathering data to nail down this number produces an empirical finding that changes how the department is managed, independent of any model.


This phenomenon — that the discipline of thinking quantitatively about a problem reveals valuable insights before the model is even built — is one of the strongest arguments for bringing mathematical modeling into any complex decision-making context. The model is often not the product; the *thinking process* is.


## Chapter Summary


The modeling cycle — Problem → Assumptions → Model → Solution → Validation → Refinement — is the organizing framework for the entire book. Its most important property is that it is iterative: you go around the cycle multiple times, learning from each iteration.


**Key concepts:**


- Problem formulation (what are we actually asking?) is the most important and most often neglected stage.
- Every model rests on assumptions — statements about reality accepted as approximately true to make the problem tractable.
- "Solving the model" and "solving the original problem" are different things; the gap between them is what validation measures.
- Most modeling failures happen at Stage 1 (wrong question), Stage 2 (wrong assumptions), or Stage 5 (skipping validation).
- Iteration is not failure — it is the mechanism by which models improve.


**Looking ahead:** Chapter 3 goes deep into Stage 2: the art of choosing assumptions. The question of what to simplify and what to keep is where most of the real skill in modeling lives. We'll also introduce the **Assumption Journal** — a habit that the best modelers practice systematically, and that will accompany every model we build for the rest of the book.

© Socratopia — socratopia.app← PreviousWhat Is a Mathematical Model?Next →The Art of Assumptions•*Modeling is iterative: stage six often sends you back to stage two. Next chapter opens up stage two itself — the art of choosing which assumptions to make when no algorithm can tell you.

Download FreeSocratopia · No reading required · No language barrier