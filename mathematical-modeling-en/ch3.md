# Chapter 3: The Art of Assumptions


In the previous chapter, we described the modeling cycle. But here's the uncomfortable truth: there is no algorithm for Stage 2. No checklist will tell you which assumptions to make. No formula will reveal the right level of simplification. The modeling cycle describes the process, but the heart of the process — choosing what to keep and what to throw away — is a skill that can only be developed through practice and reflection.


This chapter is about that skill.


We'll examine how assumptions work, how to evaluate them, and — most importantly — how to avoid the two failure modes that destroy models: assuming too much (model too simple to be useful) and assuming too little (model too complex to be solved). Between these two extremes lies the sweet spot where good models live.


## 3.1 What Is an Assumption?


Before we can make good assumptions, we need to understand what an assumption actually is.


An assumption is a statement about the real world that we accept as true — at least approximately, at least within the domain of our model — in order to make the problem tractable. Every assumption has three properties:


1. **It simplifies reality.** The assumption replaces something complex and messy with something clean and mathematical.
2. **It has a domain of validity.** The assumption is reasonable in some situations and unreasonable in others.
3. **It can be tested.** A good assumption is one whose validity can (in principle) be checked against data or physical reasoning.


Let's look at a specific assumption to see all three properties:


**Assumption:** "The force of air resistance on a falling ball is negligible."


- *It simplifies:* Without this assumption, we need to model fluid dynamics — a partial differential equation system. With it, we have simple projectile motion: $y = \frac{1}{2}gt^2$
*Domain of validity:* This assumption is excellent for a cannonball falling from a height of 10 meters. It's terrible for a feather falling from the same height.
- *It can be tested:* Drop the object and compare the actual fall time to the model's prediction. If they agree, the assumption held. (For a basketball, they match to within a few percent over short distances.)


## 3.2 The Two Failure Modes


A model can fail in two opposite directions:


**Too many assumptions → model is useless.** Suppose you're modeling traffic flow on a highway. You assume: no trucks (only passenger cars), no on-ramps or off-ramps, no weather effects, uniform speed, and perfectly cooperative drivers who never tailgate, merge aggressively, or slow down to look at accidents. The resulting model might be elegant, but it no longer describes any real highway. You've simplified so aggressively that the model is disconnected from reality. It might give "correct" answers within its toy world, but those answers have nothing to do with the problem you care about.


**Too few assumptions → model is unsolvable.** Suppose instead you try to model traffic by tracking every driver individually, including their individual psychology, reaction times, familiarity with the road, current mood, fuel level, destination, and phone distraction level, combined with real-time weather data, the precise mechanical state of every vehicle, and the effects of every ramp and intersection. This model captures everything! But you can never solve it — it requires more data than exists and more computational power than is available. A model you can't solve is also useless.


The sweet spot lies between these extremes. The goal is a model that:


- Captures the features of reality that drive the behavior you care about
- Discards the features that don't affect the answer
- Can actually be analyzed or computed


Finding the sweet spot is what separates a good modeler from a merely technically skilled one.


### Common Misconception


**The misconception:** "The goal is to include as many details as possible, limited only by computational power."


**Why this is wrong:** More details mean more parameters to estimate, more ways for errors to compound, and less interpretability. The assumptions that are *left out* often reveal more insight than the details included. A simple model that captures the essential mechanism is usually more instructive than a complex model that simulates everything. In Chapter 14, we'll see this formalized as the bias-variance tradeoff: adding complexity to a model always reduces bias (the model can fit more patterns) but always increases variance (the model becomes more sensitive to noise in the data). The optimal complexity is not the maximum available.


## 3.3 Types of Assumptions


Not all assumptions are the same. Understanding the different roles assumptions play helps you make better choices.


**Idealizing assumptions** replace complicated real-world phenomena with mathematically convenient idealizations. Classical examples:


- Point mass (ignores the physical size of an object)
- Perfect gas (molecules have no volume, no interactions)
- Constant parameters (a "friction coefficient" that doesn't vary with speed or temperature)
- Well-mixed population (everyone interacts with everyone equally)


Idealizing assumptions are usually justified when the effect being ignored is small compared to the effect being modeled. A ball's actual radius is tiny compared to its trajectory over hundreds of meters — treating it as a point mass loses essentially nothing.


**Structural assumptions** define the mathematical form of the model. When you assume a linear relationship $y = mx + b$
**Empirical assumptions** specify numerical values for parameters. "The average car parks for 2 hours" is an empirical assumption. These can often be verified or estimated from data, but in practice they're frequently guessed or taken from literature about different contexts.


**Boundary and initial conditions** define the starting state and constraints. "The epidemic begins with a single infected person in a population of 10,000" is an initial condition — an assumption about where the system starts. These are often specified by the problem but are easy to get wrong if you inherit them from a different modeling context.


## 3.4 Evaluating an Assumption


How do you decide whether an assumption is good? Here are three diagnostic questions:


**Question 1: Is it testable?** A good assumption can, in principle, be checked against data or physical reasoning. "Cars arrive at a constant rate" is testable: collect arrival data and look for time-varying patterns. "Drivers behave rationally" is a structural assumption that's harder to test directly — but you can at least check whether its predictions match observed behavior. Assumptions that can't be tested at all should be treated with extreme caution.


**Question 2: How sensitive is the model to this assumption?** Change the assumption by a small amount — say, change "cars stay for 2 hours on average" to "cars stay for 2.5 hours on average." How much does the answer change? If the answer is highly sensitive to a small change in an assumption, that assumption needs close scrutiny: you need good data to pin it down, and you should report your answer as a range rather than a point estimate. If the model is insensitive to a particular assumption, you can be more relaxed about it.


**Question 3: Does the assumption fail in the regime you care about?** The "no air resistance" assumption is fine for a cannonball and terrible for a feather. Before adopting an assumption, think through whether the phenomenon you're simplifying away is actually negligible in your specific problem domain.


## 3.5 The Assumption Journal


We are now ready to introduce one of the most important habits in this book.


### Definition: Assumption Journal


An **Assumption Journal** for a model is a written record of every simplifying assumption the model makes. For each assumption, the journal records:


1. **The assumption, stated precisely:** Not "the population is large" but "we assume the population is large enough that we can treat it as continuous (i.e., $N > 1000$
**The justification:** Why is this assumption reasonable for this problem?
2. **The domain of validity:** Under what conditions might this assumption break down?
3. **The sensitivity:** If this assumption is wrong by 20%, how much does the answer change?


In plain language: the Assumption Journal is a running record of every "assume that..." decision made during modeling.


Why does this matter? Consider what happens when a model fails validation (as in our parking lot example from Chapter 2). Without an Assumption Journal, you have to reconstruct your assumptions from memory — a process that's both unreliable and incomplete. With an Assumption Journal, you have a systematic list of every assumption, and you can go through them one by one asking: "Which of these is most likely wrong?" This is how good modelers diagnose model failures.


The Assumption Journal is also a communication tool. When you present a model to someone who needs to use its output, the Assumption Journal tells them clearly: "Here is what the model assumes. You are responsible for checking whether these assumptions hold in your context." This is not a weakness — it's intellectual honesty.


**Your assignment for the rest of this book:** Every model we build in Chapters 5–22 will come with an Assumption Journal. When a model fails, we'll open the journal and diagnose systematically. The habit of documenting assumptions is what separates rigorous modeling from mathematical storytelling.


## 3.6 A Gallery of Assumptions and Their Consequences


The best way to develop intuition about assumptions is to see many specific examples of assumptions being made, tested, and found wanting. Here are four cases.


**Case 1: Ignoring small effects that turn out to matter.** In the 1970s, engineers designed spacecraft using Newton's gravity plus radiation pressure from the Sun. Both effects were modeled. But there was a third effect: the asymmetric radiation of heat from the spacecraft's own electronics. This effect is tiny — thousands of times smaller than the Sun's radiation pressure — and was assumed negligible. Over decades, however, the tiny force accumulated, and the Pioneer 10 and Pioneer 11 spacecraft were found to be several hundred thousand kilometers from their predicted positions. The "Pioneer anomaly" puzzled scientists for 30 years before the missing thermal radiation model was identified. Assumption: thermal radiation is negligible. Reality: it accumulates.


**Case 2: Assuming stationarity in a non-stationary world.** Financial risk models built in the early 2000s estimated the probability of a major market crash using historical data from 1990–2006 — a period of unusual stability in financial markets. The models concluded that a simultaneous crash across multiple asset classes was an essentially impossible "tail event." The assumption was stationarity: the future statistical behavior of markets would look like the recent past. When the 2008 financial crisis revealed that correlation between assets jumps dramatically during crises, the entire statistical framework failed. Assumption: statistical properties of markets are stationary. Reality: they are not, especially in crises. (We'll see this in depth in Chapter 21.)


**Case 3: Assuming homogeneity in a heterogeneous system.** Early epidemic models (including the basic SIR model) assumed homogeneous mixing: any individual has equal probability of contacting any other. In reality, social networks are highly clustered — people mostly interact with a small set of contacts. For diseases spread by casual contact (influenza, COVID-19), this assumption misses the key dynamics of super-spreader events, where a single highly connected individual infects dozens at a gathering. The homogeneous model predicts smooth epidemic curves; reality shows jagged outbreaks driven by network structure. Assumption: homogeneous mixing. Reality: clustered contact networks.


**Case 4: Assuming independence when correlations are present.** In nuclear engineering, reliability models often assumed that failures of redundant components were independent. If each of three backup systems has a 1% failure probability, the probability of all three failing simultaneously is $0.01^3 = 0.000001$
Each of these cases follows the same pattern: a reasonable-seeming assumption holds in the domain it was calibrated to, but fails catastrophically in a regime the modeler didn't anticipate. The Assumption Journal is your insurance against forgetting which assumptions your model depends on.


## 3.7 Exercises


### Concept Check


**Q1.** Label each of the following assumptions as idealizing, structural, or empirical:


(a) The relationship between drug dose and response is linear.
(b) A bacterium divides every 20 minutes under ideal conditions.
(c) A particle moves in a straight line in the absence of external forces.
(d) Revenue grows as a quadratic function of advertising spend.
(e) The population of a city is large enough to be treated as continuous.


**Answer:**
(a) **Structural** — this specifies the mathematical form (linear) of the dose-response relationship. Other forms (logarithmic, sigmoidal) are possible.
(b) **Empirical** — this is a specific numerical value (20 minutes) that must be measured for the particular bacterium under the particular conditions.
(c) **Idealizing** — this is Newton's first law, which holds exactly only in the absence of all forces. In practice, there are always small perturbations, friction, etc.
(d) **Structural** — this specifies the mathematical form (quadratic) of the revenue-advertising relationship.
(e) **Idealizing** — this replaces a discrete integer quantity with a continuous approximation, justified when the population is large relative to the changes being modeled.


**Q2.** Explain why the "no air resistance" assumption for projectile motion is both a good idealizing assumption (for some problems) and a terrible one (for others). What is the key quantity that determines whether it's appropriate?


**Answer:** The assumption that air resistance is negligible is appropriate when the drag force is small compared to the gravitational force. For a dense, compact object (a steel ball, a cannonball), the drag force is a small fraction of gravity over the relevant flight distance. For a light, large-surface-area object (a feather, a foam ball, a parachute), drag force is comparable to or larger than gravity — the assumption breaks down catastrophically.


The key quantity is the ratio $\frac{F_{\text{drag}}}{F_{\text{gravity}}} = \frac{\frac{1}{2}\rho_{\text{air}} v^2 C_D A}{mg}$
**Q3.** (Assumption Journal practice) For the parking lot model in Chapter 2, write three entries in an Assumption Journal: state the assumption precisely, give a justification, identify the domain of validity, and estimate the sensitivity.


**Answer:**


*Entry 1:*


- **Assumption:** Cars arrive at a constant average rate $\lambda$
**Justification:** A constant rate is the simplest model and may be approximately true during steady-state periods of the day.
- **Domain of validity:** This fails near mall opening time and during promotional events, when arrival rates surge. It also fails in the evening when arrivals decline.
- **Sensitivity:** High — as shown in the case study, this assumption caused a 2-hour prediction error in fill time. The model is very sensitive to arrival rate patterns.


*Entry 2:*


- **Assumption:** Cars stay for an average of 2 hours; stay duration is exponentially distributed.
- **Justification:** The 2-hour estimate comes from parking lot surveys at comparable malls. Exponential distribution is the simplest model for service times.
- **Domain of validity:** This fails during specific events (concerts, holidays) when patrons may stay much longer, and may underestimate stay times if there's a popular anchor store.


*Entry 3:*


- **Assumption:** The lot starts empty at opening time.
- **Justification:** For a new lot, this is exact. For an established lot, most spaces are vacated by closing time.
- **Domain of validity:** This fails if the lot stays open overnight and some cars are left from the previous day (e.g., during holiday weekends when people may park and take public transit).
- **Sensitivity:** Low for normal Saturdays (the lot genuinely starts empty), but high for specific scenarios (overnight parkers could reduce capacity by 5-10%).


### Application Problems


**Q1.** A biologist wants to model the population of fish in a lake. Consider the following three models of increasing complexity:


- **Model A:** $\frac{dN}{dt} = rN$
**Model B:** $\frac{dN}{dt} = rN\left(1 - \frac{N}{K}\right)$
**Model C:** A model that tracks the age distribution of fish, accounts for seasonal breeding cycles, models the food supply (algae and smaller fish) as a separate population, and includes fishing pressure


For each model, identify one situation where it would be the best choice among the three, and one situation where it would be inappropriate.


Hint
Think about the purpose of the model (insight vs. prediction vs. decision support), the time horizon (short-term vs. long-term), and the information available.


**Answer:**


**Model A (exponential):**


- *Best choice:* In the early stages of a newly introduced fish species (an invasive species just introduced to a lake), when resources are abundant and the population is far below carrying capacity. Over a few weeks, the growth is approximately exponential.
- *Inappropriate:* Over any extended period in a lake with limited food supply. The model predicts the population grows to infinity, which is physically impossible.


**Model B (logistic):**


- *Best choice:* For a single-species management question over a season or year. "What is the maximum sustainable harvest level?" can be answered with the logistic model (the answer is $rK/4$
*Inappropriate:* When the specific time dynamics matter in detail (logistic growth assumes a smooth approach to carrying capacity, but real fish populations often show oscillations or boom-bust cycles due to seasonal breeding). Also inappropriate when predator-prey dynamics are important — a sudden influx of predators isn't captured.


**Model C (age-structured with food web):**


- *Best choice:* For a fisheries management policy decision over decades. If you're setting bag limits that will affect the age structure of the population, you need to track age classes. If you're worried about ecosystem-level effects (overfishing the prey of the fish you're managing), you need the food web model.
- *Inappropriate:* When a quick estimate is needed, when data to calibrate the model doesn't exist, or when you just want to understand the basic growth mechanism. The complexity of Model C requires extensive data collection and computational resources — it's overkill for answering "approximately how many fish are in this lake?"


**Q2.** The three famous COVID-19 assumptions that caused models to fail in early 2020: (1) pre-symptomatic transmission was assumed negligible; (2) superspreader events were assumed impossible under homogeneous mixing; (3) it was assumed that individuals would not change their behavior in response to the epidemic. For each:


(a) Why was the assumption initially plausible?
(b) What empirical evidence revealed the assumption was wrong?
(c) How did correcting the assumption change model predictions?


**Answer:**


**(1) Pre-symptomatic transmission:**


- *Initially plausible:* For influenza (the closest analogy), most transmission occurs after symptom onset, when viral loads peak. Without data suggesting otherwise, it was reasonable to model COVID-19 similarly.
- *Empirical evidence:* Early contact tracing studies (February-March 2020) found many cases with no known exposure to a symptomatic individual. Viral load studies showed peak viral load occurs 1-2 days *before* symptom onset. The transmission on the Diamond Princess cruise ship included cases that could only be explained by pre-symptomatic spread.
- *Effect on predictions:* Models without pre-symptomatic transmission assumed that quarantining symptomatic individuals would control the epidemic. Adding pre-symptomatic transmission showed that isolation of symptomatic cases alone was insufficient — you also needed to quarantine contacts *before* they showed symptoms. This doubled the number of people needing quarantine and dramatically changed estimates of how controllable the epidemic was.


**(2) Superspreader events:**


- *Initially plausible:* Homogeneous mixing is the standard simplifying assumption. Without data on individual variation in transmission, assuming everyone transmits equally is the mathematically natural choice.
- *Empirical evidence:* The distribution of secondary cases per infected person was highly overdispersed — most infected individuals transmitted to 0-1 others, but a small fraction transmitted to 10-50+ others. (The k-parameter in the negative binomial distribution for COVID-19 was around 0.1, indicating extreme superspreading.)
- *Effect on predictions:* Homogeneous models predicted smooth, inevitable epidemic growth. Superspreader models showed the epidemic was much more stochastic — there was a realistic chance of an imported case leading to *no* epidemic (if the imported case was not a superspreader). This changed recommendations from "prevent all importation" to "prevent large gatherings where superspreaders can operate."


**(3) Behavioral response:**


- *Initially plausible:* Standard SIR models treat individuals as passive particles that mix and infect each other according to fixed rates. This is adequate for diseases where people don't change behavior.
- *Empirical evidence:* Mobility data (from smartphones, Google Mobility Reports) showed dramatic reductions in movement beginning in late February 2020, *before* government mandates in many locations. People changed behavior in response to perceived risk.
- *Effect on predictions:* Models without behavioral feedback predicted sustained exponential growth until herd immunity. Models with behavioral coupling showed that voluntary behavioral changes would reduce transmission significantly, slowing the epidemic — but also that if restrictions were relaxed too soon, the epidemic would rebound. This fundamentally changed policy recommendations.


**Q3.** (Thread 1 preview) The basic SIR epidemic model makes four core assumptions:


1. The population is **closed and fixed** (no births, non-epidemic deaths, or migration during the epidemic).
2. All individuals **mix homogeneously** (every pair of individuals has equal probability of contact).
3. The **transmission rate $\beta$ throughout the epidemic.
4. **Recovery provides permanent, complete immunity**.


(a) Classify each of the four assumptions as idealizing, structural, or empirical.


(b) For each assumption, describe a real epidemic scenario where it would break down significantly.


(c) You are modeling a seasonal influenza outbreak in a university dormitory of 500 students over 3 weeks. Rank the four assumptions from **least** to **most** problematic for this specific context. Justify your ranking.


(d) Identify a fifth assumption the SIR model makes implicitly but has not been stated above. Write a complete Assumption Journal entry for it: state it precisely, give a justification, describe its domain of validity, and assess its sensitivity.


**Answer:**


(a)


1. Closed population: **Idealizing** — replaces continuous demographic flows (births, deaths, migration) with a fixed count.
2. Homogeneous mixing: **Idealizing** — replaces a complex contact network with a uniform "average" contact rate.


(b)


1. *Closed population breaks down:* For a multi-year pandemic in a growing population, births continuously replenish the susceptible pool, making "closed population" increasingly wrong over time.
2. *Homogeneous mixing breaks down:* In a nursing home, residents interact mainly with neighbors and assigned staff, not the full population; in a school, students cluster by grade and classroom. Network structure creates transmission clusters the SIR model cannot capture.
3. *Constant $\beta$ For seasonal influenza, $\beta$
*Permanent immunity breaks down:* For influenza (immunity wanes over 1-2 seasons), for diseases with antigenic drift (new variants evade prior immunity), and for COVID-19 (Omicron largely evaded Delta-era immunity).


(c) For a 3-week dormitory outbreak, from least to most problematic:


**Least problematic — (1) Closed population.** Over 3 weeks, very few students will move in or out of a dormitory mid-term. This assumption is nearly exact.


**Second — (4) Permanent immunity.** The 3-week window is far too short for immunity waning, which occurs over months to years. This assumption holds well.


**Third — (3) Constant $\beta$ Students may wash hands more or avoid common areas as classmates fall sick. However, for short-duration outbreaks with mild illness, behavioral adaptation is modest. Concern is moderate.


**Most problematic — (2) Homogeneous mixing.** A dormitory has highly structured contact: roommates share a room, floormates share bathrooms, friend groups share meals. The SIR model would predict smooth spread through the entire population; reality would likely show floor-by-floor spread with local saturation clusters. This assumption is the biggest modeling risk in this context.


(d) **Fifth implicit assumption: All infectious individuals are equally infectious at all points during their infectious period.**


- **Stated precisely:** The model assumes every infectious individual transmits at the same constant rate $\beta$
**Justification:** Calibrating individual variation in infectiousness requires detailed contact-tracing data, which is rarely available. The constant-rate assumption is the simplest tractable form.
- **Domain of validity:** Reasonable when the infectious period is short and the variation in infectiousness across individuals is small relative to the average. Breaks down when: (1) infectiousness is concentrated at the start of illness (as in COVID-19, where peak viral load occurs around symptom onset), making early-stage quarantine far more effective than the SIR model implies; (2) a small fraction of individuals ("superspreaders") account for a disproportionate share of transmission — the classic 80/20 pattern (80% of transmission from 20% of infectives).
- **Sensitivity:** High. If infectiousness peaks in the first 2 days of illness (vs. uniform across 7 days), quarantining people at the first symptom is 3–4× more effective than the SIR model predicts. If superspreaders exist, the epidemic's stochastic dynamics (fade-out probability, cluster size distribution) are fundamentally different from the SIR prediction. Identifying which regime applies should be a priority before relying on this model.


### Think Deeper


**Q1.** The philosopher Nancy Cartwright argues that scientific models don't describe the world as it is, but rather the world as it would be if the model's idealizations were true. She calls this the difference between "the world of the theory" and the real world. Do you find this a reassuring or troubling view of mathematical models? What are the implications for how modelers should communicate their results?


**Discussion:** Cartwright's view is both reassuring and appropriate. It's reassuring because it removes the expectation that models must capture all of reality — an impossible standard. Every model operates in its own idealized world (frictionless surfaces, perfectly rational agents, homogeneous populations), and the model's predictions are valid in that world. Whether the real world approximates the model's world is an empirical question.


The troubling aspect is the gap between the "world of the theory" and reality. When this gap is ignored — when modelers or consumers of models act as if the model's world is the real world — disasters follow. The 2008 financial crisis (Chapter 21) is partly a story about this: financial models assumed a world with Gaussian (normally distributed) returns, and when the real world revealed its fat-tailed distribution, institutions that had trusted the model's predictions were ruined.


The implication for communication: modelers are obligated to make explicit which assumptions define the "world of the theory." The Assumption Journal is exactly this: a document that describes the world the model lives in, so that users of the model can judge whether their situation approximates that world. A result should never be presented as "the market has a 0.01% chance of crashing by more than X" but rather as "in a world where returns are normally distributed, the probability would be 0.01% — but real markets have fat tails, so the actual probability is likely higher."


**Q2.** Think about a model you use regularly in everyday life — perhaps a mental model of how long a commute takes, or a heuristic for estimating how much food to cook for guests, or a rule of thumb for a hobby. (*There is no single correct answer — the goal is to practice the Assumption Journal habit with any model you actually use.*) — perhaps a mental model of how long a commute takes, or a heuristic for estimating how much food to cook for guests, or a rule of thumb for a hobby. Write an Assumption Journal entry for this model. (Include: what the assumption is, when it holds, when it breaks down, and how sensitive your "prediction" is to violations of the assumption.)


**Discussion:** This exercise is deliberately personal — there's no single right answer. The goal is to develop the habit of applying explicit assumption analysis to informal models.


Example: A mental model for commuting time.


*Assumption:* The commute takes 30 minutes on a weekday morning.


*Justification:* Empirical experience over many commutes shows an average of 30 minutes.


*Domain of validity:* Monday through Friday, 7:30-9:00 AM, in normal weather conditions, absent special events. This assumption breaks down when: there's an accident on the main route (actual time: 50-70 minutes), it's a holiday (time: 15-20 minutes), there's a major event nearby (time: 45-90 minutes), there's heavy snow (time: unpredictable, 30-120 minutes).


*Sensitivity:* Moderately sensitive. A 20% increase in the base travel time (due to slightly different departure time) changes the estimate from 30 to 36 minutes — a manageable error. But tail events (accidents, weather) cause 2-3× the normal time. The distribution of commute times is far from symmetric.


The practical implication: I should not plan to "just make it" with a 5-minute buffer based on a 30-minute estimate. The variance in this model is high enough that I should plan a 10-15 minute buffer for anything important.


## Chapter Summary


The art of assumptions is the heart of mathematical modeling. Every model is defined by the simplifications it makes, and the skill of a modeler lies in choosing simplifications that are mathematically useful but empirically adequate.


**Key concepts:**


- An assumption is a statement accepted as approximately true to make the problem tractable. Good assumptions are testable, have a known domain of validity, and have bounded sensitivity.
- The two failure modes: too many assumptions (model useless) and too few assumptions (model unsolvable). Good models find the sweet spot.
- Types of assumptions: idealizing, structural, empirical, and boundary/initial conditions.
- The **Assumption Journal** — a systematic record of every assumption, its justification, its domain of validity, and its sensitivity — is the most important habit in this book. We will maintain one for every model from here forward.
- Historical disasters in modeling (Pioneer anomaly, 2008 financial crisis, Fukushima) trace back to assumptions that held in calibration contexts but failed in deployment.


**Looking ahead:** Chapter 4 introduces dimensional analysis — a powerful technique for checking whether a model is even self-consistent before you solve it. As a bonus, dimensional analysis sometimes *solves* problems with almost no mathematics. It also introduces scaling analysis, which answers questions like "why can ants carry 50× their body weight but elephants cannot?" — and gives us a powerful tool for understanding how model predictions change with scale.

© Socratopia — socratopia.app← PreviousThe Modeling CycleNext →Dimensional Analysis and Scaling•*Keep the assumption journal — it is the single most useful habit in this whole book. Next chapter shows a technique that often skips assumptions entirely: dimensional analysis finds the shape of an equation using nothing but the units.

Download FreeSocratopia · No reading required · No language barrier