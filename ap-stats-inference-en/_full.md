# Chapter 1: Why Probability Is the Language of Statistics — From Variability to Inference


A doctor reads a small clinical trial: 47 patients on the new drug, 53 on the old one. The new drug's average outcome looks better by 8 points. She wants to recommend it. Should she?


A teacher gives a new lesson plan to one class and the standard one to another. The class with the new plan averages four points higher on the final exam. He wants to write a paper about it. Should he?


A factory manager pulls 100 widgets from today's production line and finds 3 defective. Yesterday she pulled 100 and found 5. She wants to credit a process improvement she made overnight. Should she?


The honest answer to all three is *I cannot tell you yet — and the reason I cannot tell you yet is that I do not know how much variability to expect when nothing has changed*. That is the central problem this book exists to address. Inferential statistics is the discipline of reasoning under variability, and the language it reasons in is probability.


This chapter explains why. By the end of it you should be able to say, in your own words, what the difference is between *describing* variability and *reasoning under* variability, and why every meaningful statistical conclusion is, at heart, a probability statement.


## 1.1 The Two Statisticses


Imagine a course called Statistics 101 that ran for one week. Day 1 was "the mean." Day 2 was "the median." Day 3 was "the standard deviation." Day 4 was "the histogram and the boxplot." Day 5 was the final exam.


The students who finished this one-week course would know how to *describe* a pile of data. They could tell you the average score on the exam, the spread, the shape of the distribution, the outliers.


What they could not do: take their pile of data and say anything about what would happen if you collected another pile of data tomorrow.


That gap — between describing the pile in front of you and reasoning about piles you have not yet collected — is the gap between **descriptive statistics** and **inferential statistics**. Both are statistics. Both are important. They are different subjects.


|  | Descriptive statistics | Inferential statistics |
|---|---|---|
| What is the dataset? | The dataset is the answer | The dataset is a sample from a larger population |
| What are the numbers for? | Summarizing what we have | Reasoning about what we do not have |
| What is the central object? | A statistic (sample mean, sample SD) | A parameter (population mean, population SD) we cannot directly see |
| What is the central tool? | Tables, summaries, plots | Probability |
| What is the central question? | What does the data look like? | What would we see if we did this again? |


Most of an AP Statistics Year 1 course is descriptive: how to compute means and standard deviations, how to read scatterplots, how to recognize skew. Inference comes in later, and it comes in as a different kind of thinking. The arithmetic is not the hard part. The hard part is that every claim has to acknowledge what *could* have happened by chance, and that acknowledgment is written in the language of probability.


This book is about that second statistics: inference. Every chapter is, in one way or another, an answer to the question *how confident can I be about this, and what exactly does "confident" mean?*


### Definition: Descriptive vs. Inferential Statistics


**Descriptive statistics** is the practice of summarizing the data you have (its center, spread, shape, and outliers) using numerical summaries and plots. The dataset *is* the universe of interest.


**Inferential statistics** is the practice of reasoning from a sample to a population, using probability to quantify how much the sample could differ from what the population would have shown if you could see it all. The dataset is a *window* into something larger and partly hidden.


In plain language: descriptive statistics tells you what you have; inferential statistics tells you what you can *defensibly say* about what you do not have, given what you have.


## 1.2 Variability Is the Problem That Makes Statistics Necessary


Suppose every patient who took a particular drug had exactly the same outcome: blood pressure dropped by exactly 10 points, no more, no less, forever. Suppose every classroom that ran the new lesson plan got exactly the same exam average: 84.0, no more, no less. Suppose every batch of 100 widgets had exactly the same defect count: 4, every time.


In that universe, statistics would not exist as a discipline. You would run a trial of one patient, observe the 10-point drop, and that would be the answer. You would teach the new plan to one class, observe the 84.0, and that would be the answer. You would inspect one batch, find 4 defects, and that would be the answer. There would be nothing to *infer*; the next observation would be identical to this one.


We do not live in that universe. Patients respond differently. Classes test differently. Batches vary. The variability is not noise that contaminates an otherwise-true signal; the variability *is the thing*. It is the irreducible feature of every empirical measurement.


So the question changes. It is no longer *what is the answer?* It is *given that the answer wobbles, how big a wobble would surprise me?* That is a probability question, and it is the question every inference procedure in this book asks in some form.


Take the doctor's clinical trial again. The new drug's average outcome was 8 points better than the old drug's. To know whether that is meaningful, she has to ask: *if the two drugs were actually identical in effectiveness, how often would two random groups of about 50 patients each produce a difference of 8 points or more, just from the random way patients happened to land in each group?*


If the answer is "rarely (maybe a 2% chance)," she has reason to think the drugs probably differ. If the answer is "often (maybe a 35% chance)," the 8-point difference is unremarkable and she cannot defensibly claim the new drug is better.


Notice what the doctor is doing. She is not computing the *probability that the new drug works*. She is computing the probability of *seeing what she saw, assuming the drugs are identical*. Those are different probabilities. Conflating them is the most common error in introductory statistics, and we will spend Chapter 13 on it. For now, just note that she had to enter probability-land to ask the question at all.


### Received vs. Meant


**Received**: Statistics is the discipline of reducing variability. A good statistician makes the noise go away and shows you the true signal underneath.


**Meant**: Statistics is the discipline of *reasoning under* variability. A good statistician quantifies how much variability would be expected by chance alone and uses that as a yardstick against the variability we observed. The variability is not removed; it is measured.


The Received view leads students to think a small sample of noisy data must be "cleaned up" to extract the truth. The Meant view, the correct one, leads them to say: *the data are noisy because the world is noisy. My job is to figure out whether the pattern I see is bigger than the noise.*


## 1.3 What "Probability" Means in This Book


There are two common ways to interpret probability statements, and the AP Statistics curriculum (and almost every introductory statistics course) sits firmly in the first one. It will help to name both and say why.


### The frequentist (long-run frequency) interpretation


A probability is the long-run frequency of an event when a repeatable random procedure is run many times.


"The probability of heads on this coin is 0.5" means: if we flipped this coin many, many times, the fraction of flips that came up heads would approach 0.5.


"The probability of a defective widget is 0.04" means: if we inspected many widgets from this production process, the fraction that were defective would approach 0.04.


This is the interpretation underlying every inference procedure in the AP curriculum and in this book. When you read "the p-value is 0.03" in Chapter 12, what is being said is: *if we repeated this experiment many times under the assumption that the null hypothesis is true, only about 3% of the repetitions would produce data as extreme as what we saw or more extreme.* The probability lives in the long run of imagined repetitions, not in this one experiment.


### The subjective (Bayesian) interpretation


A probability is a degree of belief, quantified on a 0-to-1 scale, that an event will occur or that a hypothesis is true.


"The probability the next jury verdict will be guilty is 0.7" means, in this interpretation: *I personally would bet at odds reflecting a 70-30 split that the verdict goes guilty.* The probability is about the speaker's state of knowledge, not about long-run frequencies; there will be only one verdict, and "the long run" is not what the speaker is talking about.


This is the **Bayesian** interpretation, and we will meet it in Chapter 24. It is a legitimate and increasingly common approach to statistical inference. It is not the AP framework. When a student says "there is a 95% probability the true mean is between 12.3 and 14.7" in interpreting a confidence interval, they are accidentally speaking Bayesian, losing the AP rubric point because the AP rubric is frequentist. We will return to this in Chapter 7.


### Why this distinction matters now


For the next 23 chapters we will speak frequentist. Probability statements will be about long-run frequencies in repeated random procedures, not about degrees of belief in particular outcomes. This is not because the Bayesian interpretation is wrong; it is because it is a different way of doing inference, and the procedures the AP exam tests (and that this book teaches) live inside the frequentist frame. Saying "95% confident" in the frequentist way is different from saying "95% probable" in the Bayesian way, and the difference is the entire reason for Chapter 7.


### Common Misconception


A frequent student response to "probability is the long-run frequency" goes like this:


> But I am only flipping the coin once. What does "the long run" have to do with my one flip?


This is a fair objection, and the answer is: in the frequentist frame, the *probability statement* is about the long run, even when the *flip* is unique. The probability 0.5 is a property of the procedure (this coin, flipped under usual conditions), and it tells you what would happen if you ran the procedure many times. Whether you actually run it once or a million times does not change the property. The 0.5 is a feature of the coin, not of any particular flip.


In an inference procedure (Chapters 7 onward) this matters: when we say "the procedure that produced this confidence interval captures the true parameter 95% of the time in the long run," we are describing the procedure, not the particular interval. The particular interval either does or does not contain the parameter, with no probability about it at all. The 95% lives in the imagined long run of repetitions of the procedure. This will be the single most important sentence in Chapter 7.


## 1.4 Where Probability Shows Up in AP Statistics


The AP Statistics Course and Exam Description spans nine units. Probability is the load-bearing concept in at least three of them, and is a quiet co-author of most of the rest:


**Unit 4 — Probability, Random Variables, and Probability Distributions.** The framework: events, independence, conditional probability, random variables, named distributions. This is where the language gets built up.


**Unit 5 — Sampling Distributions.** The bridge: how probability becomes statistics. The sampling distribution of a statistic (Chapter 5 of this book) is itself a probability distribution, and the Central Limit Theorem (Chapter 6) is the probability theorem that makes inference possible.


**Units 6 through 9 — Inference for Proportions, Inference for Means, Chi-Square, Regression.** Every confidence interval is built from a sampling distribution; every p-value is a probability computed under a null hypothesis; every condition check is about whether the underlying probability model applies.


So when you hear a student say "I am good at the calculation parts but bad at the conceptual parts," what they usually mean is *I can apply the formulas but I do not understand the probability story underneath them*. This book is structured to make the probability story unavoidable. We start with random variables in Chapter 2 not as an arbitrary curriculum sequence but because every later procedure is a statement about a random variable's distribution.


A practical preview: by Chapter 5 you will have seen that "sample mean" and "population mean" are different things, that the sample mean is itself a random variable with its own distribution, and that the standard deviation of that distribution shrinks like $1/\sqrt{n}$. By Chapter 12 the question "is this p-value small?" will translate, in your head, to "is the data we saw far out in the tail of the sampling distribution under the null hypothesis?" which is a perfectly intelligible probability question that one cannot ask without all the apparatus we are about to build.

---

# Chapter 2: Random Variables and Probability Distributions — What Each Distribution Models


In Chapter 1 we agreed that statistical inference is reasoning under variability, and that the language we reason in is probability. To make those reasonings precise we need a single object (one well-defined mathematical thing) that captures "a quantity whose value depends on a random outcome." That object is the random variable, and almost every formula in the rest of this book is, secretly, a statement about a random variable's distribution.


This chapter introduces random variables carefully, distinguishes the discrete from the continuous case, and gives you the conceptual vocabulary (PMF, PDF, CDF, expected value, variance) you will reuse for the rest of the book. We also catalog the named distributions you will meet in the AP curriculum, not as a memorization exercise but as a *what kind of process does this model?* exercise. The named distributions are templates: each one corresponds to a recognizable real-world setup, and one of the most useful skills in applied statistics is matching the setup to the template.


## 2.1 What a Random Variable Actually Is


Imagine rolling a single fair six-sided die. The outcome is one of six equally likely faces: 1, 2, 3, 4, 5, or 6. That is already a random experiment, but it is not yet a random variable. A random variable is what you get when you attach a *number* to each outcome.


In the die example, the obvious choice is the function that sends "face 1" to the number 1, "face 2" to the number 2, and so on. This is a random variable; call it $X$
This is worth pausing on. A random variable is not "a number that changes." It is a *function*, specifically a function from the set of possible outcomes of a random experiment to the real numbers. The randomness lives in the experiment; the variable is the rule you use to convert each outcome into a number.


### Definition: Random Variable


A **random variable** is a function from the sample space of a random experiment to the real numbers. We write $X$
In plain language: a random variable is the *number-valued summary* you decide to compute from a random outcome. The outcome is the raw thing (a die face, a patient's response, a sample of 30 students); the random variable is the number you read off (the face value, the blood pressure drop, the average exam score).


The reason this matters: every statistic you compute from a sample — the sample mean, the sample standard deviation, the sample proportion, the regression slope — is a random variable, because it is a function of a random sample. Chapter 5 will lean on this fact in a fundamental way. For now, when you hear "the sample mean $\bar{X}$
### Received vs. Meant


**Received**: A random variable is just a number that changes from observation to observation. Like $x$
**Meant**: A random variable is a *function* that converts random outcomes into numbers. The randomness sits in the outcome (which patient, which sample, which die roll); the variable is the deterministic rule you apply.


The Received view leads students to write things like "let X be the value of the next roll" without noticing that this is a function (rule: take the face that comes up; report its face value) and not a single mystery number. The Meant view makes sentences like "the sample mean $\bar{X}$
## 2.2 Discrete and Continuous Random Variables


Random variables come in two main flavors that behave differently and have different mathematical machinery. The AP curriculum spends roughly equal time on both.


A **discrete** random variable takes values from a finite or countably infinite set: the die value (1 through 6), the number of defective widgets in a batch of 100 (0 through 100), or the number of flips until the first head (1, 2, 3, ... in principle no upper bound).


A **continuous** random variable takes values from an interval of the real numbers: the exact time a customer waits in line (any nonnegative real number), the precise height of a randomly chosen adult (any real number in a plausible range), or the standardized z-score of a student's exam result (any real number).


The line between them is not always crisp in practice (heights are recorded to the nearest centimeter and so are technically discrete), but the *modeling* distinction is what matters. We model heights as continuous because the underlying quantity is continuous and the discreteness comes only from measurement rounding. We model die rolls as discrete because the underlying quantity really is one of six face values.


The reason the distinction matters is that the probability bookkeeping is different.


### Discrete: the probability mass function (PMF)


For a discrete random variable $X$


For the fair die: $p(1) = p(2) = \ldots = p(6) = 1/6$
### Continuous: the probability density function (PDF)


For a continuous random variable $X$
$P(a \leq X \leq b) = \int_a^b f(x) \, dx$

---

# Chapter 3: The Binomial Distribution — Counting Successes Under Independent Trials


A bakery's automatic icing machine sprays icing on cookies that pass under a nozzle on a conveyor belt. The factory's quality team estimates that, when the machine is calibrated correctly, about 4% of cookies come out under-iced (a defect customers complain about). They pull a sample of 25 cookies from one run of the machine. How many under-iced cookies would they expect to see? How surprising would it be to see 0? To see 4? To see 8?


That cluster of questions is what the binomial distribution exists to answer. The binomial is the single most-used discrete distribution in introductory statistics (it underlies every proportion inference procedure in Chapters 10 and 15) and it shows up because its generating process matches the structure of many real-world counting problems.


This chapter does three things. First, it states the four conditions that make a count binomial and shows how to recognize them in a real problem. Second, it builds the binomial PMF, mean, and variance from those conditions (we will sketch the derivation, not memorize it cold). Third, it shows where the binomial breaks: situations that look binomial-shaped but violate one of the conditions, so the binomial model would give wrong answers. The breaking cases matter as much as the matching ones, because the most common error with named distributions is applying them when the generating process does not actually fit.


## 3.1 The Four Conditions of the Binomial


A random variable $X$
That sentence packs in four conditions, and the binomial model fits only when all four hold:


| Condition | What it means | Common violation |
|---|---|---|
| Fixed $n$
The number of trials is fixed in advance, not data-dependent |
| Two outcomes per trial | Each trial is classifiable as success or failure (a Bernoulli trial) | A trial with three outcomes (heavily iced / well iced / under iced) collapsed to "defective?" only if the binarization makes sense |
| Constant $p$
The success probability is the same across all trials |
| Independent trials | Knowing the outcome of one trial gives no information about the others | Cookies pulled from the same row jam together (one jam causes neighbors to defect too) |


The four conditions are an integrated package. Each one is easy to state in isolation; recognizing all four in a real problem is the actual skill.


### Definition: Binomial Distribution


$X \sim \text{Binomial}(n, p)$
$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, 2, \ldots, n$

---

# Chapter 4: The Normal Distribution — The Bell Curve as Limiting Form


If you had to pick one curve to put on a poster representing all of statistics, it would be the bell-shaped curve of the normal distribution. It shows up everywhere: in the sampling distribution of nearly every statistic we will compute, in the approximate distribution of many natural quantities (heights, measurement errors, IQ scores), in z-tables and t-tables that every introductory student learns to read.


Chapter 4 builds the normal distribution carefully: what it is, why it appears so often, how to compute probabilities under it. The key conceptual point is that the normal distribution is a *model* that fits many real-world distributions approximately, not a law that nature is required to obey. Distinguishing "X is normal" (almost always wrong as a strict claim about real data) from "the sampling distribution of $\bar{X}$
## 4.1 The Shape and Its Two Parameters


The normal distribution with mean $\mu$
$f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\!\left(-\frac{(x-\mu)^2}{2\sigma^2}\right)$

---

# Chapter 5: Sampling Distributions — The Bridge From Data to Inference


We have reached the conceptual fulcrum of Layer I. Random variables (Chapter 2), the binomial (Chapter 3), and the normal (Chapter 4) are all building blocks. The sampling distribution is what we build with them. It is the single object that turns "I have some data" into "I can say something defensible about the population the data came from."


It is also, by a wide margin, the most-confused concept in introductory statistics. Students routinely mix up the population distribution, the sample distribution, and the sampling distribution: three distinct objects with similar names. This chapter takes those three apart explicitly, then builds the sampling distributions of $\bar{X}$
If you only read one Layer I chapter carefully, this is the one.


## 5.1 Three Distributions With Almost the Same Name


Picture a population of one million adults whose heights are approximately normal with mean 170 cm and standard deviation 8 cm. We are going to think about three different distributions that arise from this setup.


**The population distribution.** This is the distribution of heights across the one million adults. It is what you would see if you measured every adult and drew a histogram. In our example, it is approximately $N(170, 8^2)$
**The sample distribution.** Suppose we draw a random sample of $n = 25$
**The sampling distribution of $\bar{X}$ This is the distribution of the *sample mean* $\bar{X}$
Three different distributions. The names are confusingly similar; "population distribution," "sample distribution," and "sampling distribution" all sound like variations on a theme. Internalize the distinctions now and the rest of inference becomes easier.


| Distribution | Of what? | What is varying? |
|---|---|---|
| Population | Individual heights in the whole population | Nothing (fixed property of the population) |
| Sample | Individual heights in *this* sample | Nothing (fixed property of the sample we collected) |
||


The fundamental object for inference is the third one. Confidence intervals come from properties of the sampling distribution. p-values come from properties of the sampling distribution. The data sit beneath everything but the procedures speak in terms of statistics' distributions, not individuals' distributions.


A schematic to keep the three apart. Each row is a different histogram of a different thing:


```
height (cm) →
Population (1,000,000)       ___
                          _.-'   '-._         centered at μ=170,
                       _.'  approx     '._    SD = σ = 8
                     .'    normal         '.
                  __.'                      '.__
                ___________________________________

Sample distribution (one n=25)
                          *  *  ** *
                       *  ** ****** **  *      one sample's histogram,
                    *  * ********* ******  *   shape resembles population
                ___________________________________

Sampling distribution of X̄ (across all samples of n=25)
                              _._
                          _.'     '._         centered at μ=170,
                        .'   much    '.       SD = σ/√n = 8/5 = 1.6
                       '     narrower  '      (much narrower)
                 _____.'_______________.__
                ___________________________________
                       162   170   178
```


Three different objects, three different histograms. Population is what the world looks like; sample is what one collection of 25 looks like (and roughly resembles the population); sampling distribution of $\bar{X}$
### Definition: Sampling Distribution


The **sampling distribution** of a statistic is the distribution of the statistic's value across all possible random samples of size $n$
In plain language: pick a statistic (the sample mean, the sample proportion, the sample standard deviation). Now ask: *if I drew a random sample of size n, computed the statistic, then redid the whole thing many times, what distribution of statistic-values would I see?* That is the sampling distribution.


### Received vs. Meant


**Received**: The sampling distribution is the histogram of the sample I collected.


**Meant**: The sampling distribution is the distribution of the *statistic* (e.g., the sample mean) across all possible samples, specifically the distribution that *would result* from many repeated samplings, only one of which we actually performed.


The Received view leads students to treat their one sample's histogram as the sampling distribution and reach wrong conclusions about inference. The Meant view is mind-bending at first because the sampling distribution is "hypothetical": we never actually see it directly; we only see *one* sample. But the procedures of Layers II through IV rely on the *properties* of the sampling distribution, which we can deduce theoretically (mean = population mean, SD = $\sigma/\sqrt{n}$, shape approximately normal for large $n$

---

# Chapter 6: The Central Limit Theorem — Why Means Become Normal


We arrive at the result that more than any other holds the discipline of statistical inference together. The Central Limit Theorem is the reason we can do inference at all when our data come from messy, unknown, possibly very non-normal populations. It is also the most-misstated theorem in introductory statistics. Half the work of this chapter is stating it correctly; the other half is making sure you remember what it does *not* say.


By the end of this chapter you should be able to state the CLT cleanly in one sentence, identify the three rules of thumb ($n \geq 30$
## 6.1 What the Central Limit Theorem Says


The Central Limit Theorem (CLT) is a statement about the *sampling distribution of the sample mean* from any population with a finite mean and variance.


### The careful statement


Let $X_1, X_2, \ldots, X_n$
$Z_n = \frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}}$

---

# Chapter 7: The Frequentist Confidence-Interval Frame — What "95% Confidence" Actually Says


A pollster reports: "60% of voters approve of the governor, with a margin of error of plus or minus 3 percentage points at 95% confidence." A news outlet translates this for readers: "We are 95% confident the true approval rate is between 57% and 63%." Both the pollster and the outlet have done their jobs reasonably; the language is conventional.


But the conventional language hides a problem. What does "95% confident" actually mean? Almost every student arrives at Layer II with the same answer: *there is a 95% probability that the true approval rate is between 57% and 63%*. This answer is wrong in the frequentist framework that the AP exam uses and that this book teaches. It is a Bayesian answer dressed in frequentist clothing, and the AP rubric specifically deducts points for it.


This chapter explains what "95% confidence" actually means, why the standard intuitive interpretation is wrong, and how to talk about confidence intervals in a way that the rubric accepts. The conceptual move is subtle enough that we will spend one chapter on the framework (this one) and a second chapter (Chapter 8) just on cataloging the misinterpretations and providing rubric-safe alternatives.


If you remember one thing from this chapter, remember this: in the frequentist framework, **the 95% is a property of the procedure, not a property of any particular interval**. Once you have computed your specific interval (57%, 63%), the true parameter either is or is not inside it; there is no probability about it. The 95% lives in the imagined long run of repeating the procedure on different random samples.


## 7.1 The Basic Construction of a Confidence Interval


A confidence interval has three pieces:


$\text{point estimate} \pm (\text{critical value}) \times (\text{standard error})$

---

# Chapter 8: Common Misinterpretations of Confidence Intervals — Named and Corrected


Chapter 7 established what a 95% confidence interval means in the frequentist framework: an interval produced by a procedure whose long-run capture rate is 95%. This chapter takes the conceptual machinery and turns it into a practical reference for what students actually say, what is wrong with each thing they say, and what to say instead. The goal is rubric-safe language you can write on any AP free-response question that asks you to interpret a confidence interval.


We will name five common misinterpretations explicitly, explain why each fails by reference to the frequentist definition, and provide rubric-safe alternative phrasings. We will also identify one widely-used informal interpretation ("plausible values") that sits on the boundary between right and wrong, and discuss when it is and is not acceptable.


This chapter is short by design. The conceptual heavy lifting was Chapter 7; this chapter is the table of canonical errors and the table of canonical corrections.


## 8.1 The Five Misinterpretations


We will use a running example. A pollster surveys $n = 1000$.

---

# Chapter 9: One-Sample CI for a Mean — Construction, Interpretation, and the t-Distribution


Chapter 7 gave the conceptual frame; Chapter 8 gave the rubric-safe language. Chapter 9 builds the first specific confidence interval procedure we will use: the one-sample CI for a population mean $\mu$
The key new ingredient is the t-distribution. In Chapter 7's idealized version of the CI we wrote $\bar{x} \pm z^{*} \cdot \sigma/\sqrt{n}$, with $\sigma$

---

# Chapter 10: One-Sample CI for a Proportion — When np ≥ 10 Conditions Are Met


The one-sample mean CI of Chapter 9 has a sibling for proportions: when the population parameter of interest is a proportion $p$
The procedure is the "AP standard" form: $\hat{p} \pm z^{*} \cdot \sqrt{\hat{p}(1-\hat{p})/n}$. This is the Wald interval, the one taught on the AP exam. It is not the only proportion CI in modern statistics (the Wilson interval and Clopper-Pearson exact interval have better small-sample properties), but it is the AP curriculum standard, so it is the one we build.

---

# Chapter 11: Two-Sample CIs and the Difference of Parameters


Most applied statistics is comparative. A medical study compares a new treatment to a control; an education study compares two teaching methods; a business study compares two product variations. The parameter of interest is rarely "the mean of one group" by itself; it is the *difference between two groups' means*, or the *difference between two proportions*. Two-sample inference is the workhorse of comparative research.


This chapter develops two-sample CIs for differences of means and differences of proportions. The construction pattern is the same as before — point estimate $\pm$
We also introduce the **test-CI duality**: a 95% CI for the difference $\mu_1 - \mu_2$
## 11.1 Two-Sample CI for a Difference of Means


Suppose we have two independent random samples: sample 1 of size $n_1$
The point estimate of the difference is $\bar{x}_1 - \bar{x}_2$
$\text{Var}(\bar{X}_1 - \bar{X}_2) = \text{Var}(\bar{X}_1) + \text{Var}(\bar{X}_2) = \sigma_1^2/n_1 + \sigma_2^2/n_2$

---

# Chapter 12: Hypothesis Tests as Conditional Probability Statements — The Tail Clause


Welcome to Layer III. The hardest conceptual material in the AP Statistics curriculum lives in the next five chapters, and the single highest-leverage concept is the p-value. Most students arrive at Layer III thinking they understand p-values because they have computed many, but their understanding is built on a foundation that does not match what statisticians actually mean. Chapter 12 lays the correct foundation; Chapter 13 catalogs the misinterpretations explicitly.


The p-value is a *conditional probability* with a specific structure that students miss in two related ways. First, they get the *direction* of the conditioning wrong (treating $P(\text{data} \mid \text{null})$
This chapter states the p-value correctly with the **tail clause** intact, distinguishes it from $P(H_0 \mid \text{data})$
## 12.1 What a Hypothesis Test Does


A hypothesis test is a procedure for using sample data to evaluate a claim about a population parameter. The structure:


1. **State two competing hypotheses**: the *null hypothesis* $H_0$
**Compute a test statistic** from the sample data, designed to be small when the null is true and large when the alternative is true.
2. **Compute the p-value**: the probability of obtaining a test statistic as extreme as we observed, OR MORE EXTREME, assuming the null hypothesis is true.
3. **Compare the p-value to a chosen threshold $\alpha$ (usually 0.05): reject $H_0$
**Interpret in context**: state the conclusion in terms of the original substantive question.


This structure is identical for every test in the AP curriculum and in this book: one-sample t-test for a mean, z-test for a proportion, two-sample tests, chi-square, regression slope. The procedural framework stays constant; only the choice of test statistic and its null-distribution change with the specific question.


### Hypotheses are about parameters, not data


A common error: writing $H_0: \bar{x} = 50$
The sample mean $\bar{x}$
## 12.2 The p-Value with the Tail Clause


### The careful definition


The **p-value** is the conditional probability that, if the null hypothesis is true, a random sample would produce a test statistic as extreme as the one we observed OR MORE EXTREME.


Formally, if our test statistic is $T$


The shape of the inequality (one-sided vs. two-sided) depends on the alternative hypothesis; the "or more extreme" is non-negotiable.


### Why "or more extreme"?


The "or more extreme" tail clause is the structural feature that makes the p-value a meaningful probability. Without it, the probability would always be zero for continuous distributions: $P(T = t_{\text{obs}}) = 0$
It also matches what we want to measure. The question the p-value answers is: *under the null hypothesis, how unusual would our observed result be?* The answer should account for results at least as extreme as ours, not just exactly equal. If we observed a sample mean of 12.5 and the null says $\mu = 10$
### Definition: p-Value


The **p-value** of a hypothesis test is the probability of obtaining data at least as extreme as observed (in the direction of the alternative hypothesis) given that the null hypothesis is true. Formally: $p = P(\text{test statistic at least as extreme as observed} \mid H_0)$
In plain language: *assuming the null is true, how often would we see results at least as extreme as ours by chance alone?* A small p-value means our result is unusual under the null; a large p-value means it is unsurprising.


### Received vs. Meant


**Received**: The p-value is the probability that the null hypothesis is true.


**Meant**: The p-value is the probability of obtaining data at least as extreme as observed, assuming the null hypothesis is true. The conditioning is $P(\text{data} \mid H_0)$
The Received view leads students to write "p = 0.03, so the probability the null is true is 0.03." This is wrong. The p-value does not tell you how likely the null is; it tells you how likely the data are *given* the null. The two conditional probabilities ($P(\text{data} \mid H_0)$
This is the single most common error in introductory statistics, and Chapter 13 spends an entire chapter on it.


## 12.3 The Standard Decision Rule


Once we have the p-value, we compare it to a pre-chosen threshold $\alpha$


Three points to internalize:


**Failing to reject is not the same as accepting.** "Failing to reject" means "the data are insufficient to rule out the null"; it does NOT mean "the null is true." This is the same point as the test-CI duality in Chapter 11: a CI containing 0 means "the data are consistent with no difference," not "no difference is proven." We will return to this in Chapter 17.


**$\alpha$ Choosing $\alpha = 0.05$
**The decision is a procedural call, not a truth claim.** "Reject $H_0$
## 12.4 A Worked Example: The Cookie Machine Revisited


Recall the cookie example from Chapter 3 §3.2. A bakery's icing machine has a calibrated defect rate of 4%. A sample of 25 cookies from one run contains 4 defective cookies. Is this evidence the machine has drifted?


**Step 1: Hypotheses.**


$H_0: p = 0.04$
$H_a: p > 0.04$
This is a one-sided test because the concern is that the rate has *increased*; a decreased rate would be welcome news, not evidence of trouble.


**Step 2: Test statistic.**


The observed number of defects: $X = 4$
(We could also work with $\hat{p} = 4/25 = 0.16$
**Step 3: p-value.**


$p = P(X \geq 4 \mid p = 0.04) = 1 - P(X \leq 3 \mid p = 0.04)$
From Chapter 3 §3.2 we computed $P(X \leq 3) \approx 0.9835$
**Step 4: Decision.**


Compared to $\alpha = 0.05$
**Step 5: Interpret.**


"Observing 4 defects in 25 cookies would happen only about 1.65% of the time if the machine were truly calibrated to a 4% defect rate. This is below our 5% threshold, so we reject the null hypothesis. The data provide statistically significant evidence that the defect rate has exceeded 4%, suggesting the machine may have drifted out of calibration."


The bakery's quality team has a real concern; they would investigate the icing nozzle.


### Worked example interpretation note


Notice the interpretation does *not* say:


- "There is a 1.65% probability the machine is calibrated correctly." (Wrong: confuses p with $P(H_0 \mid \text{data})$
"We have proven the defect rate is higher than 4%." (Wrong: rejecting $H_0$
"We are 98.35% confident the defect rate is above 4%." (Wrong: confuses p-value with confidence level.)


The correct interpretation focuses on the procedure: under the null, this result would be rare; therefore we reject the null. Chapter 13 catalogs all the ways students phrase this incorrectly.


## 12.5 The p-Value as the Strength of Evidence


A small p-value is *evidence against the null*: strong evidence if very small, weak evidence if only marginally small. A common scale:


| p-value range | Conventional language |
|---|---|
||
||
||
||


These labels are conventions, and Chapter 22 will argue (with the replication crisis as Exhibit A) that even these soft buckets are themselves a form of the binary thinking they appear to soften. A p-value of 0.049 and one of 0.051 are nearly identical informationally; calling the first "moderate" and the second "weak" reads more discriminating than the underlying evidence actually is. Treat the table as a quick orientation device and the continuous p-value as the real summary.


The "significant at 0.05" dichotomy is itself a convention, and overreliance on the 0.05 cutoff has produced years of literature that does not replicate.


The American Statistical Association's 2016 statement (Chapter 13 §13.5 and Chapter 22) explicitly recommends moving away from the 0.05 binary toward reporting effect sizes, confidence intervals, and full p-value distributions in published research. The 0.05 cutoff is still the rubric expectation on the AP exam, but in real-world science the trend is toward more nuanced reporting.


### Common Misconception


A student writes: "The p-value is the probability that the result happened by chance." This is wrong on two counts.


First, the p-value is conditional on $H_0$
Second, "happened by chance" is ambiguous. Did the result "happen by chance" because the null is true (in which case the p-value is roughly relevant), or because of some other random source? The p-value answers only the first version.


Rubric-safe phrasing: "The p-value is the probability of observing data at least as extreme as ours, assuming the null hypothesis is true." The conditioning ("assuming the null") and the tail clause ("at least as extreme") are both non-negotiable.


## 12.6 Reading a Real Study


A famous case of a p-value carrying a heavier interpretive load than it can bear: Daryl Bem's 2011 paper *Feeling the Future*, published in the *Journal of Personality and Social Psychology*. Bem reported a series of experiments testing whether participants could anticipate randomly-determined future events (a phenomenon he called "retroactive priming"). Most of the individual experiments produced p-values below 0.05 in support of the anomalous-effect alternative.


By the strict definition of §12.2, each individual p-value says: *if there were no real precognition effect, the probability of seeing data this extreme or more would be small*. Bem's procedural conclusion — reject the null in each experiment — was, given his analysis as reported, technically valid frequentist inference.


What it did NOT say is what most readers heard it say: *therefore precognition is real with high probability*. That reading is the Chapter 13 Misinterpretation 1 in concentrated form — treating $P(\text{data} \mid H_0)$
The episode is now widely cited as a turning point: it made many psychologists ask, in public, why a methodologically conventional paper using the field's standard procedures had produced strong evidence for something most scientists considered impossible. The answer was not that Bem had cheated; the answer was that the field's standard procedures, taken at face value, were not as informative as everyone had assumed. We return to this in Chapter 22.


## 12.7 The Meaning Card


**Meaning Card Entry #11 — p-Value (The Central Entry)**


|  |  |
|---|---|
| Concept | p-value |
| Meant |
| Received (wrong) |


This is the central entry of the entire book. Chapter 13 will refine it with the five most common misinterpretations explicitly named.


## 12.8 Exercises


### Concept Check


**Q1.** State, in your own words, what a p-value is. Be careful to put both the conditioning and the tail clause in your statement.


Hint
$P(\text{data this extreme OR more extreme} \mid H_0)$

**Answer:** The p-value is the probability of obtaining a test statistic at least as extreme as the one observed (in the direction supporting the alternative hypothesis), assuming the null hypothesis is true. The conditioning ("assuming the null is true") is the part students most often miss; the tail clause ("at least as extreme") is the part that makes the probability non-zero for continuous distributions.


Symbolically: $p = P(T \text{ at least as extreme as } t_{\text{obs}} \mid H_0)$
**Q2.** A test is conducted and returns p = 0.07. State the conclusion under $\alpha = 0.05$

Hint
Compare p to $\alpha$

**Answer:** At $\alpha = 0.05$
At $\alpha = 0.10$
The implication: the *same data* lead to different conclusions depending on the chosen $\alpha$
For most AP exam purposes, default to $\alpha = 0.05$
**Q3.** Why is the "or more extreme" tail clause non-negotiable in the definition of a p-value?


Hint
For continuous distributions, what is $P(T = t_{\text{obs}})$

**Answer:** For continuous distributions (like t, z, chi-square in continuous form), $P(T = t_{\text{obs}}) = 0$
The tail clause turns $P(T = t_{\text{obs}})$
For discrete distributions (like the binomial), the tail clause is still needed for the same reason: what matters is the probability of being in the *extreme region*, not the probability of being at the exact observed point. For discrete cases the strict "or more extreme" interpretation matters for accurate p-value computation (Chapter 15 worked examples).


### Application Problems


**Q1.** A pharmaceutical company claims its drug reduces blood pressure by an average of at least 10 mmHg. A skeptic tests $H_0: \mu = 10$

Hint
$t = (\bar{x} - \mu_0)/(s/\sqrt{n})$. df = 29. The alternative is one-sided ("less than"), so compute the left-tail probability.

---

# Chapter 13: Common Misinterpretations of P-Values — The Highest-Leverage Chapter


This chapter is the most important in the book.


That claim is not hyperbole. Of all the conceptual errors students make in inferential statistics, p-value misinterpretations are the most common, the most consequential, and the most stubbornly resistant to correction. They show up in graduate students' theses; they show up in published papers; they show up in Nobel laureates' public speeches. The AP exam rubric specifically tests for them. Office hours and textbook errata sections are full of them.


This chapter does what Chapter 8 did for CIs: it names the five most common misinterpretations explicitly, explains why each is wrong by reference to Chapter 12's careful p-value definition, and provides rubric-safe alternative phrasings. We also map each misinterpretation onto one of the six principles from the American Statistical Association's 2016 statement on p-values — a document that has become the standard reference for what p-values are and are not.


Read this chapter slowly. The conceptual errors it lists are the ones you will catch yourself making for years. The corrections are short enough to memorize.


## 13.1 The Five Misinterpretations


Throughout this chapter, hold the canonical p-value definition from Chapter 12 §12.2 in mind as the foil: $p = P(\text{data this extreme or more extreme} \mid H_0 \text{ true})$
We use a running example. A clinical trial tests a new drug against placebo. The trial's hypothesis test of $H_0: \mu_{\text{new}} - \mu_{\text{placebo}} = 0$
### Misinterpretation 1: "There is a 3% probability the null hypothesis is true"


**Why it is wrong**: This confuses $P(\text{data} \mid H_0)$
The two conditional probabilities are related by Bayes' theorem: $P(H_0 \mid \text{data}) = P(\text{data} \mid H_0) \cdot P(H_0) / P(\text{data})$
**Rubric-safe replacement**: "If the null hypothesis were true, we would observe data this extreme (or more extreme) only about 3% of the time by sampling chance. We reject the null at the 5% level."


### Misinterpretation 2: "1 − p is the probability the alternative hypothesis is true"


**Why it is wrong**: This is a corollary of Misinterpretation 1. Since the p-value is not $P(H_0 \mid \text{data})$
A common variant: "The probability that the drug works is 97%." This treats the p-value as a confidence measure about the alternative, which it is not.


**Rubric-safe replacement**: "The data are statistically significant at the 5% level, providing evidence against the null hypothesis. We do not have direct probability statements about the alternative without a prior."


### Misinterpretation 3: "p = 0.03 is the probability the result happened by chance"


**Why it is wrong**: This is ambiguous and usually wrong. "Happened by chance" is not a well-defined event in the frequentist framework. The p-value is the probability of the *data being this extreme or more extreme assuming the null is true*, a specific conditional probability. "By chance" implies the result was random, but in fact the data were generated by some real process (the actual treatment effect, plus measurement noise, etc.); calling them "chance" obscures what is being conditioned on.


More precisely: students using this phrasing often mean "the probability the result is due to random sampling rather than a real effect." But that probability cannot be computed without knowing the prior probability of a real effect, which the frequentist framework does not provide.


**Rubric-safe replacement**: "Under the null hypothesis, the probability of observing data this extreme (or more extreme) by sampling variability alone is 3%. Therefore the data are inconsistent with the null at the 5% level."


### Misinterpretation 4: "A small p-value means a large effect"


**Why it is wrong**: P-values and effect sizes measure different things. A small p-value can come from a small effect with a large sample, or from a large effect with a small sample. A small p-value tells you the data are unlikely under the null; it does not tell you the magnitude of the underlying effect.


Concrete example: a clinical trial with $n = 100{,}000$
This misinterpretation is the deepest reason the ASA 2016 statement (§13.5) recommends always reporting effect sizes alongside p-values. P-values alone do not convey the magnitude of the effect.


**Rubric-safe replacement**: "P-values measure how unusual the data are under the null; effect sizes measure how large the underlying difference is. A small p-value does not by itself imply a large effect. Report both."


### Misinterpretation 5: "p &#x3C; 0.05 means the result will replicate"


**Why it is wrong**: Replication is about whether *another study* will produce a similar significant result. The p-value does not predict replication. In fact, a study at $p = 0.05$
A more cynical version: a single $p &#x3C; 0.05$
**Rubric-safe replacement**: "A single $p &#x3C; 0.05$
## 13.2 Why These Errors Are So Common


Three structural reasons for the persistence of p-value misinterpretations:


**The p-value's correct definition is counterintuitive.** "The probability of the data given the null" is not the question most readers want answered. They want "the probability the null is true given the data" — which is what $P(H_0 \mid \text{data})$
**The standard $p &#x3C; 0.05$ Once you have a yes/no decision, it is easy to start treating the rejection as a definitive truth claim ("the drug works") rather than as a procedural decision with a 5% false-positive rate.


**Most introductory textbooks have used confusing language for decades.** Phrases like "the probability of the result by chance" are widespread; some textbooks still use language that implies $p = P(H_0 \mid \text{data})$
The ASA 2016 statement was published precisely because these errors are so common, even among professional statisticians and scientists. It is the standard reference for what p-values are and are not. Section 13.5 below summarizes its six principles.


## 13.3 A Rubric-Safe Template for p-Value Interpretation


For any AP free-response question asking you to interpret a p-value, the following five-element template earns full credit:


1. **State the p-value explicitly**: "Our p-value is 0.03."
2. **Conditional language**: "If the null hypothesis were true,..."
3. **Tail clause**: "...the probability of obtaining data at least as extreme as observed..."
4. **Sampling-chance language**: "...by sampling variability alone is 3%."
5. **Comparison to threshold + decision**: "Since p &#x3C; 0.05, we reject the null hypothesis at the 5% level."


Filled-in template for the drug example: "Our p-value is 0.03. If the null hypothesis (the drug has no effect) were true, the probability of obtaining data at least as extreme as we observed by sampling variability alone is 3%. Since p &#x3C; 0.05, we reject the null hypothesis at the 5% level. There is statistically significant evidence that the drug has an effect."


The five elements ensure both correct conditioning ($P(\text{data} \mid H_0)$
### Common Misconception


A student writes: "p = 0.03, so there is a 97% chance the drug works." Two errors in one sentence: (1) treating $1 - p$
Fix: "p = 0.03 &#x3C; 0.05, so we reject the null hypothesis at the 5% level. The data are statistically significant evidence against the null hypothesis that the drug has no effect. This is not the same as 'a 97% probability the drug works,' which would require Bayesian reasoning with a prior that the frequentist test does not use."


## 13.4 The Six Principles of the ASA 2016 Statement


In 2016 the American Statistical Association published a formal statement on p-values, the first of its kind from the organization. It listed six principles that the entire statistical community endorsed. They are worth knowing because they are the field's official position on what p-values mean and how to use them.


**Principle 1**: P-values indicate incompatibility of the data with a specified statistical model.


This is the formal statement of the correct interpretation. A small p-value means the data are incompatible with the null model — nothing more, nothing less.


**Principle 2**: P-values do not measure the probability that the studied hypothesis is true, or the probability the data were produced by random chance alone.


This is the formal repudiation of Misinterpretations 1 and 3. The ASA explicitly says the p-value is not $P(H_0 \mid \text{data})$
**Principle 3**: Scientific conclusions and business or policy decisions should not be based only on whether a p-value passes a specific threshold.


This pushes back against the dichotomous $p &#x3C; 0.05$
**Principle 4**: Proper inference requires full reporting and transparency.


P-hacking (multiple comparisons without correction, post-hoc hypothesis adjustment) and publication bias invalidate p-values. We will return to this in Chapter 22 as the systemic driver of the replication crisis.


**Principle 5**: A p-value, or statistical significance, does not measure the size of an effect or the importance of a result.


This is the formal statement of Misinterpretation 4. Always report effect size alongside p-value.


**Principle 6**: By itself, a p-value does not provide a good measure of evidence regarding a model or hypothesis.


This is the strongest statement: p-values alone are insufficient. Confidence intervals, effect sizes, model fit measures, replication evidence, and prior knowledge all matter for a complete picture.


The ASA statement is short (about 4 pages) and is the standard reference. Citing it in research and in classroom discussion has become common since 2016.


### Mapping the Five Misinterpretations to ASA Principles


| Misinterpretation | Maps to ASA Principle |
|---|---|
| 1. "Probability the null is true" | Principle 2 |
| 2. "1 − p is probability of the alternative" | Principle 2 |
| 3. "Probability of result by chance" | Principle 2 |
| 4. "Small p means large effect" | Principle 5 |
| 5. "p &#x3C; 0.05 means the result will replicate" | Principles 4 and 6 (replication + insufficient evidence) |


The ASA principles are the conceptual scaffolding behind each misinterpretation correction. Knowing them (and citing them when interpreting tests) is rubric-rewarded on the AP exam and increasingly expected in published research.


## 13.5 Reading a Real Study — Three Short Segments


Three patterns from real media coverage of real studies, each illustrating one of the named misinterpretations. (Examples are deliberately described in generic outline; the patterns appear in dozens of news headlines per year.)


**Segment A — Misinterpretation 1 in the press.** A 2020 newspaper headline summarized a public-health study as: *"There is only a 3% chance that the new public-health measure does not work."* The underlying study reported a hypothesis test with p ≈ 0.03 against a null of no effect. The reporter substituted $P(H_0 \mid \text{data}) = 0.03$
**Segment B — Misinterpretation 4 in pharmacovigilance.** A 2018 cardiovascular trial of an established drug enrolled tens of thousands of patients and detected a 0.4 percentage-point reduction in 5-year event rates, p &#x3C; 0.001. The press release headlined the "highly statistically significant" finding. Clinicians on social media pointed out that 0.4 percentage points, treated for five years, was probably below the threshold at which most patients would judge the side-effect profile worth it. Both readings were correct. The p-value confirmed the effect existed; the effect size confirmed the effect was small. The trial designers had not chosen between the two stories; they had simply reported the p-value and let readers reach the wrong conclusion.


**Segment C — Misinterpretation 5 across a research program.** A behavioral economics finding reported in 2009 with p ≈ 0.04 in a sample of about 100 participants entered the field's canon. Follow-up replications in the early 2010s, with samples in the several-hundreds, returned smaller (and often non-significant) effects; a 2016 multi-lab replication of about 3,000 participants found an effect about one-third the original size and statistically distinguishable from zero only at the 90% level. The original p ≈ 0.04 did not "guarantee" replication; under low power and publication bias (Chapter 22), even valid individual procedures can produce a published record that systematically overstates true effects.


## 13.6 The Meaning Card


We refine entry #11 from Chapter 12 with the structured five-misinterpretation table.


**Meaning Card Entry #11 (refined) — p-Value: Five Misinterpretations Named**


| Misinterpretation | Why wrong | Rubric-safe replacement |
|---|---|---|
| "Probability null is true" | Wrong conditioning; p = $P(\text{data} \mid H_0)$
"Under the null, data this extreme would happen X% of the time" |
| "1 − p is probability of alternative" | Corollary of misinterpretation 1 |
| "Probability result is due to chance" | Ambiguous; conditioning unclear | "Under the null, sampling variability alone would produce data this extreme X% of the time" |
| "Small p means large effect" | P-value depends on n and effect; large samples can give small p with tiny effect | "P-value measures incompatibility with null; effect size measures magnitude" |
| "p &#x3C; 0.05 means result will replicate" | Replication is a separate question; 50/50 even for true effects | "Statistically significant at the 5% level; replication requires more studies" |


## 13.7 Exercises


### Concept Check


**Q1.** A study reports p = 0.04. For each of the following interpretations, identify whether it is correct, mostly correct, or one of the named misinterpretations.


(a) "Under the null hypothesis, the probability of observing data this extreme or more extreme by sampling chance is 4%."


(b) "There is a 4% probability that the null hypothesis is true."


(c) "There is a 96% probability the alternative hypothesis is true."


(d) "We reject the null at the 5% level."


(e) "The effect detected is statistically significant; the probability of a Type I error (false positive) for this test is 4%."


Hint
(a) Correct. (b) Misinterpretation 1. (c) Misinterpretation 2. (d) Correct decision statement. (e) Half right, half wrong.


**Answer:**


(a) Correct. This is the textbook frequentist interpretation: conditioning on $H_0$
(b) Misinterpretation 1. Wrong conditioning. The p-value is not $P(H_0 \mid \text{data})$
(c) Misinterpretation 2. Corollary of (b). $1 - p$
(d) Correct decision statement. p = 0.04 &#x3C; 0.05, so we reject the null at the 5% level.


(e) Partial. The first half (statistically significant) is correct. The second half (Type I error is 4%) is wrong: $\alpha = 0.05$
**Q2.** Why does the statement "There is a 95% confidence that the drug works" (after p &#x3C; 0.05) commit two errors at once?


Hint
"Confidence" — what does it modify? "The drug works" — what kind of statement is this?


**Answer:** Two errors:


1. **The word "confidence" implies a procedure-based interpretation, which is correct for CIs but not for the p-value here.** Reading "95% confidence" after a p-value test is like reading the wrong kind of intervention into the test. The p-value gives a decision; it does not give a confidence level for the alternative.


2. **"The drug works" is a probabilistic claim about the alternative hypothesis.** Even setting aside the language, the substance of this claim is Misinterpretation 2 ("1 − p is the probability of the alternative"). The frequentist test does not let you say "the drug works with 95% probability"; that statement requires a prior and a Bayesian framework (Chapter 24).


Combined fix: "p &#x3C; 0.05, so we reject the null at the 5% level. The data provide statistically significant evidence that the drug has an effect. We are not making a probability statement about the alternative." If a "95% confidence" interpretation is desired, the rubric-safe approach is to also report the 95% CI for the effect size and interpret *that* using the procedure-based language of Chapter 7.


**Q3.** Map each of the five p-value misinterpretations to one of the six ASA 2016 principles, and briefly explain the link.


Hint
See the table in §13.4.


**Answer:**


- *Misinterpretation 1* ("probability the null is true") → **Principle 2**: "P-values do not measure the probability that the studied hypothesis is true." This is the direct statement that the p-value is not $P(H_0 \mid \text{data})$
- *Misinterpretation 2* ("1 − p is probability of alternative") → **Principle 2**: same root error; both treat the p-value as a posterior probability statement about hypotheses, which it is not.


- *Misinterpretation 3* ("probability of the result by chance") → **Principle 2**: "...or the probability the data were produced by random chance alone." The ASA explicitly calls out this phrasing.


- *Misinterpretation 4* ("small p means large effect") → **Principle 5**: "A p-value, or statistical significance, does not measure the size of an effect or the importance of a result." Effect size and p-value measure different things.


- *Misinterpretation 5* ("p &#x3C; 0.05 means the result will replicate") → **Principles 4 and 6**: Proper inference requires full reporting and replication (Principle 4); a single p-value is not enough evidence regarding a hypothesis (Principle 6).


### Application Problems


**Q1.** A research team publishes: "Our trial of 10000 patients found that the new treatment reduces hospitalization by 0.3% (p = 0.0001)." A reader argues that this is impressive evidence the treatment works. A second reader argues that a 0.3% reduction is clinically unimportant. (a) Are both readers right? (b) Use the ASA 2016 principles to discuss.


Hint
P-value measures statistical significance; effect size measures clinical importance. Both can be true simultaneously.


**Answer:**


(a) Both readers are right, and this is a case where the p-value misinterpretation table is in full force. The first reader correctly identifies that the test is statistically significant: a very small p-value means the data are extremely inconsistent with the null hypothesis of no effect. The second reader correctly identifies that the *magnitude* of the effect (0.3% reduction) is small, perhaps clinically inconsequential.


(b) The ASA 2016 principles directly address this:


- Principle 3: scientific decisions should not be based only on whether p crosses a threshold.
- Principle 5: a p-value does not measure the size of an effect; $p = 0.0001$
Principle 6: a p-value alone does not provide good evidence regarding a hypothesis; effect size and clinical importance matter separately.


The correct interpretation: the data provide strong statistical evidence that the treatment has *some* effect (because the null of zero effect is overwhelmingly rejected), but the *magnitude* of that effect (about 0.3% reduction in hospitalization) may or may not be clinically meaningful; that is a clinical question, not a statistical one. The data also tell us, with very high confidence, that the true effect is *not* much larger than 0.3% (because the sample is so large that the CI around 0.3% would be narrow).


This is the "statistically significant but clinically unimportant" pattern, common when sample sizes are very large. Most published research about behavioral interventions with very large samples (e.g., A/B testing at large tech companies) lives in this regime. The take-away: large samples can detect tiny effects with extreme statistical significance; whether to act on a detected effect depends on its size, not just its p-value.


**Q2.** A student claims: "Studies with p &#x3C; 0.05 are 95% likely to replicate in follow-up studies." Identify the error and explain why replication rates are far lower than this in practice (per Chapter 22's preview).


Hint
Misinterpretation 5. Replication rate depends on power, base rate of true effects, p-hacking, publication bias.


**Answer:** The error is Misinterpretation 5. The p-value of a single study does not predict the probability that a follow-up study will replicate.


Why replication rates are lower in practice (preview of Chapter 22):


1. **False positives are built in.** If the true null holds, 5% of tests reject it by sampling chance alone. So even with no real effects, 5% of all studies should report "significant" results. These false-positive results will not replicate when re-run.


2. **Publication bias inflates the rate.** Significant results are more likely to be published; non-significant results are filed in drawers (the "file-drawer problem"). The published literature is enriched for significant findings, including the false positives.


3. **P-hacking lowers true power.** Researchers who try multiple analyses and report only the significant ones inflate the apparent significance of their results. The Garden of Forking Paths (Chapter 22) is the systematic version of this issue.


4. **Low statistical power compounds the problem.** When studies are under-powered, the significant results they do produce tend to overestimate the true effect size (Winner's Curse). Follow-up studies, when properly powered, often find smaller (or null) effects.


The Reproducibility Project: Psychology 2015 estimated that only about 39% of psychology studies replicated when re-run with similar protocols. In some fields the rate is even lower. This is one of the major reasons the field of statistics is moving toward effect sizes, confidence intervals, pre-registration, and meta-analytic thinking (Chapter 22 and Chapter 23).


For AP exam interpretation: never claim that a single p-value predicts replication. The most a single test can claim is "statistically significant at the 5% level for this study."


### Think Deeper


**Q1.** Why does the ASA 2016 statement recommend against using $p &#x3C; 0.05$
**Discussion:** The ASA's recommendation reflects a maturing understanding of inference's limits. Modern statisticians (and many scientists) have observed that:


1. The $p &#x3C; 0.05$
Binary "significant / not significant" reporting hides the magnitude and clinical importance of effects.
2. The threshold encourages p-hacking (trying analyses until one crosses the line).
3. Replication failures (Chapter 22) suggest the threshold is too lax for the false-positive rate it implies in practice (given publication bias and selective reporting).


The recommendation: report effect sizes, confidence intervals, p-values themselves (not dichotomized), and prior evidence. Make decisions based on a holistic reading of these together.


So why do AP exams still use $p &#x3C; 0.05$
1. **Pedagogical**: students need a clean decision rule to start with. The mechanics of "reject if $p &#x3C; \alpha$
2. **Historical**: the AP curriculum was designed in an era when $p &#x3C; 0.05$


For your future scientific work: learn the AP mechanics, but recognize they are the floor of inferential thinking, not the ceiling. Always report effect sizes and CIs; always consider replication; always be skeptical of single $p &#x3C; 0.05$
**Q2.** A defender of frequentist inference responds to the "p-value misinterpretation crisis" by saying: "The procedure is correct; users just have to use it correctly. Education will fix this." A critic responds: "If users have to be told repeatedly not to misinterpret the procedure, the procedure has poor cognitive ergonomics; we need a better procedure." Which view do you find more persuasive?


**Discussion:** Both views have merit; reasonable statisticians disagree.


**In defense of the procedure**: Frequentist inference has clear long-run guarantees, is computationally simple, and has been the backbone of empirical science for nearly a century. Many of the systemic problems (replication crisis, publication bias) are about how the procedure is *used*, not about the procedure itself. The Bayesian alternative requires choosing priors, which introduces its own subjectivity and complexity.


**In defense of better procedures**: If decades of statistical education cannot fix the misinterpretation problem, perhaps the problem is the procedure, not the users. The Bayesian framework gives direct answers to the questions users actually ask (probability of effect, probability of hypothesis given data). Confidence intervals and effect sizes are more intuitive than p-values for most users. Modern statistics has tools (bootstrap, regularization, Bayesian inference, machine-learning approaches) that did not exist when the frequentist framework was designed.


**My (mostly neutral) view**: Both procedures are correct in their respective frameworks; choice between them depends on the question, the available prior information, and the audience. The misinterpretation crisis is partly procedural ergonomics, partly statistical education, and partly the lack of training in Bayesian thinking. The pragmatic path forward (which most statisticians endorse): teach both frameworks, report effect sizes and CIs alongside p-values, demand replication and pre-registration, and accept that inference is hard and no single procedure makes it easy.


This is the long-term direction the field is moving. The AP curriculum is several years behind the leading edge; that is normal for any educational curriculum.


## Chapter Summary


The five most common p-value misinterpretations: (1) "probability the null is true"; (2) "1 − p is the probability the alternative is true"; (3) "probability the result is due to chance"; (4) "small p means large effect"; (5) "p &#x3C; 0.05 means the result will replicate." Each is wrong; each has a rubric-safe alternative phrasing; each maps onto one of the six ASA 2016 principles.


The rubric-safe template for p-value interpretation has five elements: state the p-value, use conditional language ("if the null were true"), include the tail clause ("data this extreme or more extreme"), use sampling-chance language ("by sampling variability alone"), and state the decision ("reject the null at the 5% level"). Skip any element and the rubric may penalize.


The ASA 2016 statement is the standard reference for what p-values are and are not. Its six principles are: (1) p-values measure data-model incompatibility; (2) p-values are not the probability the hypothesis is true; (3) decisions should not depend only on a p-value threshold; (4) proper inference requires full reporting and transparency; (5) p-values do not measure effect size; (6) p-values alone are not sufficient evidence regarding a hypothesis.


The Meaning Card now has entry #11 in refined form: the central p-value definition plus the structured five-misinterpretation table. Chapter 14 takes up the Type I and Type II error trade-off, which informs the choice of $\alpha$
## Conversation Seeds


For the Socratopia companion. Each prompt names a likely misanswer so the companion can probe directly.


- **Elicit:** Give them five sentences, one for each of the named misinterpretations of "p = 0.04". Ask them to identify which is which and provide the rubric-safe rewrite for each. **Then:** "Which one is your personal default? Which one would you have written before this chapter?" The point: surface their typical error so future sessions can flag it preemptively.
- **Elicit:** "A study on n = 100,000 patients reports the drug reduces hospitalization by 0.3% with p &#x3C; 0.001. Is this strong evidence the drug works?" **Likely misanswer:** "yes, p &#x3C; 0.001 is overwhelming." **Probe:** "Statistically significant: yes, the test rejects H₀ definitively. But Misinterpretation 4: small p means large effect. Is 0.3% reduction clinically meaningful? Connect to ASA Principle 5: p-value does not measure effect size." Force the magnitude vs. significance distinction.
- **Extend:** Pull a real science headline from the news. "Critique it using the five-misinterpretation framework." Most science journalism violates at least one. The companion can save the most common pattern for that learner and remind them in future sessions.

© Socratopia — socratopia.app← PreviousHypothesis Tests as Conditional Probability Statements — The Tail ClauseNext →Type I and Type II Errors as a Tradeoff — Why $\alpha = 0.05$ Is a Choice, Not a Fact•*Pick one misreading as your personal default—I'll watch for it in future sessions. Next chapter we head into the Type I / Type II tug-of-war that drives why alpha is even 0.05.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Type I and Type II Errors as a Tradeoff — Why $\alpha = 0.05$
A hypothesis test can be wrong in two ways. It can reject a true null hypothesis (a false positive, Type I error) or it can fail to reject a false null hypothesis (a false negative, Type II error). The two errors are unavoidably linked: lowering one tends to raise the other, holding sample size fixed. Choosing $\alpha = 0.05$
This chapter makes that trade-off explicit. By the end of it you should be able to define Type I and Type II errors carefully, identify which is worse in a given context, and explain why the $\alpha = 0.05$
## 14.1 The Two Errors and Their Probabilities


In any hypothesis test the truth has two possible states: the null is true, or the null is false (the alternative is true). Our test reaches one of two decisions: reject the null, or fail to reject. Combining these gives a 2×2 outcome table:


|  |
|---|
| **Reject $H_0$ | Type I error | Correct decision |
| **Fail to reject $H_0$ | Correct decision | Type II error |


**Type I error**: rejecting a true null. The probability of this, when $H_0$
**Type II error**: failing to reject a false null. The probability of this, when $H_0$
**Power**: $1 - \beta$
The two errors are unavoidable in any inference framework that allows uncertainty. The only way to drive both to zero is to gather infinite data; in any finite study, you must accept some non-zero $\alpha$
### Definition: Type I and Type II Errors


A **Type I error** occurs when a hypothesis test rejects a true null hypothesis. Its probability under the null is $\alpha$
A **Type II error** occurs when a hypothesis test fails to reject a false null hypothesis. Its probability under a specific alternative value is $\beta$
In plain language: Type I = false positive (we say there is an effect when there is not); Type II = false negative (we miss a real effect when one exists). Power is the probability of catching a real effect.


## 14.2 The Trade-Off


Holding sample size fixed, the $\alpha$
The trade-off in numerical terms: in a typical two-sided test of $H_0: \mu = 0$
### Increasing sample size shifts both down


The way to escape the trade-off (somewhat) is to increase sample size. Larger $n$
### The triangle: $\alpha$
Roughly, the three quantities $\alpha$


Power calculations are the standard tool. Most clinical trials, pharmaceutical studies, and serious empirical research compute the sample size needed to achieve 80% or 90% power at $\alpha = 0.05$
## 14.3 The $\alpha = 0.05$
The convention of $\alpha = 0.05$
The convention stuck. Over the next 50 years it became enshrined in journal editorial policies, statistical software defaults, and undergraduate textbooks. By the 1980s "p &#x3C; 0.05" was the de facto criterion for publishable scientific findings in many fields.


The replication crisis (Chapter 22) has called the convention into question. A 5% Type I error rate, combined with publication bias (only significant results get published) and p-hacking (multiple comparisons without correction), produces a *false discovery rate* in the published literature that is much higher than 5%; in some fields, perhaps 40-60% of "significant" findings are false positives. The $\alpha = 0.05$
### Alternative thresholds in other fields


There is no universal "correct" $\alpha$
| Field | Conventional $\alpha$
Why |
|---|---|
| Particle physics | $\approx 3 \times 10^{-7}$
Vast number of tests run; strict standard to control false discovery (Higgs case study in §14.6) |
| Genomics (GWAS) | $\approx 5 \times 10^{-8}$
Millions of SNPs tested simultaneously; standard correction for genome-wide scale |
| Clinical trials | 0.05 for primary endpoint, 0.01 or 0.005 for secondary (after Bonferroni) | Regulatory standard; stricter for multiple endpoints |
| Exploratory psychology / social science | 0.05 historically; $\to$
Reform pressure from the replication crisis |
| Business analytics / education | 0.05 (formal), 0.10 (exploratory) | Less standardized; depends on cost of false claims |


Treating $\alpha = 0.05$
### Received vs. Meant


**Received**: $\alpha = 0.05$
**Meant**: $\alpha$
## 14.4 Which Error Is Worse?


In some contexts, Type I error (false positive) is worse:


In other contexts, Type II error (false negative) is worse:


The asymmetry depends on the *costs* of the two errors in the specific context. Statistical inference does not tell you what those costs are; you have to bring that judgment from outside the statistics.


### Common Misconception


A student says: "We always want $\alpha$
First, lowering $\alpha$
Second, "always" overlooks the trade-off entirely. The choice of $\alpha$
Correct framing: "The choice of $\alpha$
## 14.5 Power and Effect Size


Power depends on three factors:


1. **The chosen $\alpha$: lower $\alpha$
**The true effect size**: larger true effect → higher power (easier to detect).


A power calculation typically asks: "What sample size do I need to achieve 80% power at $\alpha = 0.05$
In Chapter 23 we will return to effect size as the complement to the p-value. The two concepts are closely linked: effect size measures the magnitude of the true difference; power measures the test's ability to detect that magnitude. Both are needed to design and interpret studies well.


## 14.6 Reading a Real Study — Two Discoveries, Two Thresholds


In July 2012 the ATLAS and CMS collaborations at CERN announced the discovery of the Higgs boson. The decision rule for "discovery" in particle physics is the **5-sigma criterion**: a test statistic at least 5 population standard deviations away from the null prediction, corresponding to $\alpha \approx 3 \times 10^{-7}$
In March 2014, the BICEP2 collaboration announced detection of primordial gravitational waves in the cosmic microwave background, reporting a highly statistically significant signal in their primary channel. The result implied a measurement of cosmic inflation parameters that would, if confirmed, have been Nobel-worthy. Within months, a joint reanalysis with the Planck satellite team showed that BICEP2's signal could be substantially or entirely accounted for by foreground dust in the Milky Way. The strong "detection" was real *in the data as analyzed*; the underlying inflationary signal was not established.


Two lessons, both about $\alpha$
1. **The 5-sigma standard is high precisely because the number of tests is enormous.** Particle physics experiments scan over millions of energy windows, channels, and parameter values; at $\alpha = 0.05$
2. **Even a "discovery-level" significance is no stronger than the model that defines what counts as "data extreme under the null."** BICEP2's threshold was crossed under their model of foregrounds; revising the foreground model collapsed the inference. $\alpha$


The general lesson for the AP exam and beyond: the chosen $\alpha$
## 14.7 The Meaning Card


**Meaning Card Entry #12 — Alpha as a Choice**


|  |  |
|---|---|
| Concept |
| Meant | A *chosen* Type I error rate (typically 0.05 by convention), reflecting a trade-off between false positives and false negatives for the given study context |
| Received (wrong) | A universal cutoff that distinguishes real effects from false ones |


The convention is useful; treating it as a discovered truth (rather than a design choice) is the road to the replication crisis (Chapter 22).


## 14.8 Exercises


### Concept Check


**Q1.** Define Type I error and Type II error in your own words. Identify what $\alpha$

Hint
See §14.1.


**Answer:**


Type I error: rejecting the null hypothesis when it is actually true. A "false positive." The probability of a Type I error, when the null is true, is denoted $\alpha$
Type II error: failing to reject the null hypothesis when it is actually false. A "false negative." The probability of a Type II error, when the null is false (and the true alternative is some specific value), is denoted $\beta$
Power: $1 - \beta$
In summary:


**Q2.** Explain the trade-off between $\alpha$

Hint
Lowering $\alpha$

**Answer:** Lowering $\alpha$
Specifically: the rejection region in the sampling distribution shrinks when $\alpha$
The escape from this trade-off is increasing sample size. Larger $n$
**Q3.** In which scenarios is Type I error worse than Type II error, and vice versa? Give one example of each.


Hint
Think about the cost of false positives vs. false negatives in real contexts.


**Answer:**


Type I error worse than Type II:


Type II error worse than Type I:


Each context's choice of $\alpha$
### Application Problems


**Q1.** A pharmaceutical company designs a clinical trial to test a new drug. They want $\alpha = 0.05$
(a) If they reduce $\alpha$
(b) If they want to keep $\alpha = 0.01$
(c) The company decides to keep $\alpha = 0.05$

Hint
(a) Lower $\alpha$

**Answer:**


(a) Power drops. Reducing $\alpha$
(b) $n$
(c) Required sample size increases substantially. The relationship is roughly $n \propto 1/(\text{effect size})^2$
Practical takeaway: smaller true effects are much harder to detect than larger ones. This is one reason power analyses are essential for designing studies — without them, researchers often run under-powered studies that miss real but modest effects (Chapter 22).


**Q2.** A medical screening test for a rare disease (prevalence 0.1% in the population) is designed with the following error rates:


- False positive rate (Type I): 5% (among healthy people, 5% test positive).
- False negative rate (Type II): 1% (among diseased people, 1% test negative).


(a) For 100,000 randomly selected people, how many true positives and false positives would the test produce?


(b) Among all positive test results, what fraction are true positives (the "positive predictive value")?


(c) What does this say about the limitations of binary "p &#x3C; 0.05" thinking?


Hint
(a) Calculate from the prevalence and the error rates. (b) True positives / (true + false positives). (c) The same fraction-of-results-that-are-false-positives problem afflicts published research.


**Answer:**


(a) Out of 100,000 people, 0.1% = 100 are diseased, 99,900 are healthy.


- True positives: 100 × (1 − 0.01) = 99
- False positives: 99,900 × 0.05 = 4,995
- True negatives: 99,900 × 0.95 = 94,905
- False negatives: 100 × 0.01 = 1


(b) Positive predictive value = true positives / (true + false positives) = 99 / (99 + 4,995) = 99 / 5,094 ≈ 0.0194, or about **1.9%**.


So even with a 99% sensitive and 95% specific test, when the disease is rare, **only about 1.9% of positive results actually have the disease.** This is the base-rate fallacy in action: extremely low prevalence dominates the outcome.


(c) This is exactly analogous to the published research problem: if only a small fraction of tested hypotheses are actually true (low "base rate" of true effects), then even at $\alpha = 0.05$
- True positives (rejecting a true alternative): 10% × power (~80%) = 8% of all tests
- False positives (rejecting a true null): 90% × $\alpha$
Fraction of "significant" results that are real: 8 / (8 + 4.5) ≈ 64%


So even under favorable assumptions, about 36% of $p &#x3C; 0.05$
The lesson: $p &#x3C; 0.05$
### Think Deeper


**Q1.** Why has the convention of $\alpha = 0.05$
**Discussion:** Several forces:


1. **Inertia in journal editorial policies and statistical software defaults.** Once a convention is established, the cost of coordinating change across thousands of journals and millions of users is enormous. Editorial standards, peer reviewer expectations, and software defaults all reinforce the convention.


2. **Pedagogical simplicity.** A single cutoff is easier to teach and learn than a nuanced "report p-values, effect sizes, and CIs and let readers judge." The $\alpha = 0.05$
3. **Career incentives.** Scientific careers are built on publications. Publications require "significant" findings (per editorial policies). Changing the convention threatens to delegitimize past work and complicate future publishing. There is institutional resistance to change.


4. **Fisher's authority.** Ronald Fisher was one of the founders of modern statistics; his suggestion of $p &#x3C; 0.05$
5. **It does work for routine use.** For straightforward studies with adequately powered designs and well-formulated hypotheses, $\alpha = 0.05$


Counter-forces are now active:


- Some journals (e.g., *Basic and Applied Social Psychology*) have abandoned p-values entirely.
- The ASA 2016 statement formally recommends moving away from the 0.05 binary.
- Pre-registration of hypotheses and analyses has become standard in many fields.
- Bayesian methods are slowly displacing frequentist methods in some applications.


The change is happening, but slowly, about a generation behind the leading edge of statistical thinking.


**Q2.** A medical research team is debating whether to set $\alpha = 0.05$
**Discussion:** Several factors should enter:


1. **Cost of Type I error**: A false positive here means approving a drug that does not work, exposing patients to side effects and cost without benefit. This cost is high in oncology because oncology drugs are expensive and often toxic.


2. **Cost of Type II error**: A false negative means missing a real benefit, depriving patients of a useful treatment. This cost is also high in oncology; cancer patients have few effective treatments, and a delayed approval costs lives.


3. **Multiple comparisons**: If the trial tests several endpoints, secondary endpoints, or subgroups, the family-wise error rate is much higher than the per-test $\alpha$
4. **Replication landscape**: Single-trial results are increasingly viewed skeptically. A drug with $p = 0.04$
5. **Regulatory standards**: The FDA typically requires $\alpha = 0.05$
6. **Sample size and feasibility**: Achieving 80% power at $\alpha = 0.005$
7. **Bayesian considerations**: A frequentist who pre-registers $\alpha = 0.005$


A balanced answer: there is no universally right choice. $\alpha = 0.05$
For the AP exam: default to $\alpha = 0.05$
## Chapter Summary


A hypothesis test can be wrong in two ways: rejecting a true null (Type I error, probability $\alpha$
The two error rates trade off: holding sample size fixed, lower $\alpha$
The $\alpha = 0.05$
Which error is worse depends on the context. Type I worse in: criminal trials, drug approval, expensive interventions. Type II worse in: cancer screening, defect detection, public health surveillance. The choice of $\alpha$
The Meaning Card now has entry #12: alpha as a choice, not a discovered truth. Chapters 15 and 16 build specific one-sample and two-sample tests using the framework of Chapter 12 (p-values), Chapter 13 (misinterpretations), and Chapter 14 (Type I and II errors).


## Conversation Seeds


For the Socratopia companion. Each prompt names a likely misanswer so the companion can probe directly.


- **Elicit:** "Should we always make $\alpha$
**Elicit:** "If $\alpha = 0.05$
**Extend:** A medical screening with 5% false-positive rate and 1% false-negative rate, applied to a disease with 0.1% prevalence. Walk through the §14.8 Q2 base-rate calculation. PPV ≈ 1.9%. **Then:** "What is the analogy to published research? Connect prevalence to the prior probability of true hypotheses; connect the screening test's error rates to the test's α and power."

© Socratopia — socratopia.app← PreviousCommon Misinterpretations of P-Values — The Highest-Leverage ChapterNext →One-Sample Hypothesis Tests for Means and Proportions•*Once you've worked through the cancer-screening base-rate calculation (PPV ≈ 1.9%), you'll see why the word "significant" gets abused so badly. Next chapter we ground all this in concrete one-sample tests.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: One-Sample Hypothesis Tests for Means and Proportions


Chapters 12 through 14 built the conceptual framework for hypothesis tests: the p-value, its common misinterpretations, the trade-off between Type I and Type II errors. Chapter 15 now applies that framework to the two most common one-sample tests in the AP curriculum: the one-sample z-test for a population proportion and the one-sample t-test for a population mean. These are the procedural counterparts of the CIs from Chapters 9 and 10.


The procedural structure is the same one we previewed in Chapter 12: state hypotheses, check conditions, compute the test statistic, compute the p-value, compare to $\alpha$
## 15.1 The One-Sample z-Test for a Proportion


The test setup mirrors the proportion CI from Chapter 10, with one important difference: in the test, we hypothesize a specific null value $p_0$
### Hypotheses


For a one-sample proportion test, the null is always of the form


$H_0: p = p_0$

---

# Chapter 16: Two-Sample Hypothesis Tests — When Means or Proportions Are Compared


Most real applied questions are comparative. Does the new drug work better than the standard? Does method A produce different conversions than method B? Did the policy change shift outcomes? Each is a two-sample question, and the procedure mirrors the two-sample CIs of Chapter 11, but recast as a hypothesis test.


This chapter develops the two most common two-sample tests in the AP curriculum: the two-sample z-test for the difference of proportions and the two-sample t-test for the difference of means. The procedural pattern is the universal one from Chapters 12 and 15; only the test statistic and the null distribution change.


The chapter closes by formalizing the test-CI duality for the two-sample case and showing how to read each procedure from the other.


## 16.1 The Two-Sample z-Test for a Difference of Proportions


### Setup


Two independent random samples: sample 1 of size $n_1$
### Hypotheses


$H_0: p_1 = p_2$
Alternatives:


### Test statistic — with the pooled estimate of $p$
Under $H_0: p_1 = p_2 = p$
$\text{SE} = \sqrt{p(1-p)\left(\frac{1}{n_1} + \frac{1}{n_2}\right)}$

---

# Chapter 17: The Decision Tree — Which Test for Which Question


You now have most of the tools of AP inferential statistics: CIs and tests for one and two samples, for means and proportions. Layer IV pivots from building tools to choosing among them. Given a research question, which procedure applies? Most students lose AP exam points not on computation but on tool selection: applying a two-sample t-test to paired data, applying a proportion test to a continuous outcome, applying a one-sample test to two-sample data.


This chapter lays out the decision tree the AP exam expects you to walk through. The tree has four branching questions, in this order: (1) What kind of data? (2) How many samples? (3) For two samples, are they paired or independent? (4) For comparisons, is it a difference of means, proportions, or something else (chi-square, regression)?


By the end of this chapter you should be able to read an AP-style problem statement and identify the right procedure without computing anything. The procedural fluency from Layers II and III then takes over.


## 17.1 The Four Branching Questions


### Question 1: What kind of data?


**Categorical (counts, percentages, yes/no, success/failure)**: proportion procedures or chi-square procedures.


**Quantitative (continuous numerical measurements: lengths, times, weights, scores)**: mean procedures (z, t).


Sometimes data look numerical but are actually categorical underneath: "number of correct answers out of 10" is technically a count (0-10) but is often analyzed as quantitative if the underlying distribution is approximately continuous. The AP exam usually makes the distinction clear; if in doubt, ask whether the data are values of a continuous quantity or counts of categories.


### Question 2: How many samples?


**One sample**: a single group is measured; compared to a hypothesized value.


**Two samples**: two groups are measured; compared to each other.


**More than two samples**: usually requires ANOVA (for means) or chi-square (for categorical), the multi-group analogs. AP curriculum touches chi-square at length (Chapter 19) but only briefly on ANOVA.


### Question 3: For two samples, paired or independent?


**Paired (matched pairs, dependent samples)**: each observation in one sample has a natural counterpart in the other (before/after on the same subject, left/right of the same person, two methods on the same item). Use the paired-t procedure (Chapter 18): compute differences within pairs, treat as one sample of differences.


**Independent samples**: the two groups are unrelated; no natural pairing. Use the two-sample t or z procedure.


The most common student error: applying the two-sample procedure to paired data. The paired procedure has more power (it removes between-subject variability) and is the correct analysis when the pairing exists. The two-sample procedure applied to paired data over-estimates variability and produces inflated p-values.


### Question 4: What kind of comparison?


**For categorical data**:


- One-sample: comparing one proportion to a hypothesized value → one-sample z-test for proportion (Chapter 15).
- Two-sample: comparing two proportions → two-sample z-test for proportions (Chapter 16).
- Chi-square goodness-of-fit: one categorical variable vs. a hypothesized distribution (Chapter 19).
- Chi-square independence: two categorical variables in one sample (Chapter 19).
- Chi-square homogeneity: one categorical variable across two or more populations (Chapter 19).


**For quantitative data**:


- One-sample: comparing one mean to a hypothesized value → one-sample t-test (Chapter 15).
- Two-sample (independent): comparing two means → two-sample t-test (Chapter 16).
- Two-sample (paired): comparing two means with paired data → paired-t test (Chapter 18).
- Regression: relationship between two quantitative variables → regression slope test (Chapter 20).


## 17.2 The Decision Tree in One Picture


A textual rendering of the decision tree (you cannot have a graphical figure here; this is a text-only book):


```
Question: What is the parameter of interest?
│
├── Categorical (proportion or distribution)
│   │
│   ├── One sample, one categorical variable:
│   │   ├── Compare to a hypothesized value
│   │   │   → One-sample z-test / CI for proportion (Ch 10, 15)
│   │   └── Compare to a hypothesized distribution
│   │       → Chi-square goodness-of-fit (Ch 19)
│   │
│   ├── Two samples, comparing proportions:
│   │   ├── Independent samples
│   │   │   → Two-sample z-test / CI for difference of proportions (Ch 11, 16)
│   │   └── Paired samples
│   │       → McNemar's test (beyond AP) or rephrase as one-sample test
│   │
│   ├── One sample, two categorical variables:
│   │   → Chi-square test of independence (Ch 19)
│   │
│   └── Two or more samples, one categorical variable:
│       → Chi-square test of homogeneity (Ch 19)
│
└── Quantitative (mean or relationship)
    │
    ├── One sample:
    │   → One-sample t-test / CI for mean (Ch 9, 15)
    │
    ├── Two samples:
    │   ├── Independent
    │   │   → Two-sample t-test / CI for difference of means (Ch 11, 16)
    │   └── Paired
    │       → Paired-t test / CI (Ch 18)
    │
    └── Two quantitative variables (relationship):
        → Regression slope test / CI (Ch 20)
```


This tree covers every AP inference procedure. The skill is reading a problem statement and identifying which branch applies.


### Definition: The Decision Tree


The **AP inference decision tree** is the systematic guide for matching a research question to the correct procedure. The branching questions are: data type (categorical vs. quantitative), number of samples (one, two, more), pairing (paired vs. independent for two samples), and comparison type (one mean / proportion, two means / proportions, distribution of one categorical, relationship between categoricals, relationship between quantitatives).


## 17.3 Worked Examples — Walking the Tree


Practice with five AP-style problems. For each, identify the procedure WITHOUT computing.


### Example 1


> A researcher wants to know whether the mean diameter of trees in a forest differs from the historical benchmark of 32 cm. She samples 50 trees and measures each.


Walk the tree:


- Data: quantitative (diameter in cm).
- Number of samples: one (just the 50 trees).
- Comparison: one mean against a hypothesized value.


**Procedure: one-sample t-test for the mean** (Chapter 15).


### Example 2


> A clinical trial randomly assigns 80 patients to a new drug and 80 to placebo. Each patient's blood pressure reduction (in mmHg) is recorded after 8 weeks.


Walk the tree:


- Data: quantitative (blood pressure reduction in mmHg).
- Number of samples: two (drug group, placebo group).
- Pairing: independent (different patients in each group, randomly assigned).
- Comparison: two means.


**Procedure: two-sample t-test for difference of means** (Chapter 16).


### Example 3


> The same 80 patients have their blood pressure measured before treatment and after 8 weeks of treatment. The researcher wants to know whether the treatment reduces blood pressure on average.


Walk the tree:


- Data: quantitative (blood pressure before, blood pressure after).
- Number of samples: two (technically) — but paired (each patient has a before and after measurement).
- Comparison: two means with paired data.


**Procedure: paired-t test on the differences** (Chapter 18).


NOT a two-sample t-test! The data are paired. Applying the two-sample procedure here would over-estimate variability and under-power the test.


### Example 4


> A university surveys 1500 randomly selected students about their primary mode of transportation: walking, biking, driving, public transit, or other. The administration wants to compare the observed distribution to a hypothesized distribution from a 2015 survey: 30% walking, 15% biking, 25% driving, 25% transit, 5% other.


Walk the tree:


- Data: categorical (mode of transportation, 5 categories).
- Number of samples: one (1500 students).
- Comparison: observed distribution against a hypothesized distribution.


**Procedure: chi-square goodness-of-fit test** (Chapter 19).


### Example 5


> A researcher samples 400 adults and records their education level (high school, bachelor's, graduate) and their political affiliation (Democrat, Republican, Independent). She wants to know whether education level and political affiliation are independent.


Walk the tree:


- Data: two categorical variables (education level, party affiliation).
- Number of samples: one (400 adults, classified by both variables).
- Comparison: independence of two categorical variables.


**Procedure: chi-square test of independence** (Chapter 19).


## 17.4 Common Mismatches to Watch For


### Mismatch 1: t-test on counts


A student sees "we counted the number of defective widgets in each of 20 boxes" and reaches for a t-test on the counts. This is sometimes acceptable (if the counts are large enough to be treated as quantitative), but for small counts the binomial structure matters and the t-test may give wrong answers.


A clearer setup would be: if the question is "is the overall defect rate above X%?", treat as a proportion (one-sample z-test). If the question is "are the boxes' defect rates equal?", treat as multi-group comparison (chi-square homogeneity).


### Mismatch 2: chi-square on quantitative data


A student sees "we measured height in cm for 200 people from three regions" and reaches for chi-square. This is wrong. Chi-square is for categorical data; for quantitative data with three or more groups, the appropriate procedure is ANOVA, which is beyond the AP curriculum.


A tempting workaround is "do three pairwise two-sample t-tests instead." Do not do this without a multiple-comparisons correction. Three pairwise tests at $\alpha = 0.05$
The fix: identify whether the variable is categorical (chi-square applies) or quantitative (ANOVA is the multi-group analog of the two-sample t-test).


### Mismatch 3: two-sample on paired data


The most common mismatch on the AP exam. Students see "before and after" data and apply a two-sample t-test, missing that the data are paired by individual. The fix: read the problem carefully for natural pairing (same subjects measured twice; matched twins; left/right of same object).


### Mismatch 4: ignoring the question's directionality


A student tests a hypothesis with a two-sided alternative when the research question is clearly directional ("has the rate *increased*?"). Or vice versa: a one-sided test when the question is non-directional ("has it *changed*?"). The fix: identify the direction of the alternative from the question's language, and stick with that direction (do not switch based on the data).


## 17.5 The "Failure to Reject" Reminder


A test that *fails to reject* does NOT prove the null is true. It establishes only that the data are insufficient to rule out the null. Specifically:


In every case, the correct interpretation is "the data are consistent with the null but do not prove it; the data are also consistent with non-null values inside the CI." The CI is the better summary because it shows the range of values not ruled out.


This is one of the deepest distinctions in inference and was previewed in Chapters 11 and 16. The Meaning Card formalized it as entry #10 (zero inside a CI). It is also entry #13 below, restated for tests.


### Received vs. Meant


**Received**: Failing to reject the null means the null is true.


**Meant**: Failing to reject the null means the data are insufficient to rule out the null. The null may be true or it may be false with a small effect that this study could not detect.


## 17.6 Reading a Real Study


The most common procedure-selection error in real applied work is treating naturally paired data as independent. A composite scenario drawn from common patterns in published research:


A clinical lab develops a new assay for blood glucose. To validate it against the reference assay, the lab runs both assays on the same blood sample for each of 60 patients (a paired-by-design measurement: each patient contributes one new-assay reading and one reference reading). The validation report computes the *mean* new-assay reading (96 mg/dL) and the *mean* reference reading (94 mg/dL), applies a two-sample t-test of $H_0: \mu_{\text{new}} = \mu_{\text{reference}}$
What went wrong: the data were *paired* (each patient gave both readings), but the analysis treated them as two independent samples of 60 patients each. The two-sample SE used was $\sqrt{s_{\text{new}}^2/60 + s_{\text{ref}}^2/60}$, which captures all the patient-to-patient blood-glucose variability (some patients are diabetic, some are not). That patient-to-patient variability is large; it swamps the much smaller assay-to-assay disagreement within each patient.

---

# Chapter 18: Paired vs. Independent Samples — When the Pairing Matters and Why


Chapter 17 placed "paired vs. independent" at the top of the two-sample decision tree because the wrong choice changes the procedure. This chapter develops the paired-t procedure in detail, explains *why* pairing reduces variability (often dramatically), and shows how to recognize paired-data designs in AP problems.


The paired-t test is one of the most powerful design tools in applied statistics. When the between-subject variation is large and the comparison of interest is small, pairing can mean the difference between a study that detects a real effect and a study that misses it. Recognizing paired designs and using the right procedure is a skill that pays off both on the AP exam and in real research.


## 18.1 What Makes a Design Paired


A study design is **paired** (or **matched-pairs**, or has **dependent samples**) when each observation in sample 1 has a natural counterpart in sample 2. The most common forms:


**Before-and-after on the same subject.** Each subject contributes two measurements: one before treatment, one after. The "pair" is the subject; the two measurements are the same subject under two conditions.


**Matched-pair experiment.** Subjects are matched in pairs (often by sex, age, baseline characteristics, or some other criterion), and within each pair one subject is randomly assigned to treatment A and the other to treatment B. The "pair" is the matched pair; the two observations are the matched pair members.


**Two measurements on the same item.** Each object contributes two measurements (e.g., left and right kidney function in the same patient; quality scores from two raters on the same essay; two diagnostic tests on the same blood sample). The "pair" is the object; the two measurements are the two methods applied to it.


**Twin studies.** Identical or fraternal twins serve as natural pairs; one twin gets treatment A, the other treatment B.


What unites these designs is *natural correspondence*: each observation in one "sample" has a specific counterpart in the other. Rearranging the order of observations within each sample would break the design.


### Why pairing helps: removing between-subject variability


Consider a weight-loss study. Two designs:


**Independent design.** Recruit 60 subjects. Randomly assign 30 to a new diet and 30 to a standard diet. Measure final weight in each group. Compute the difference of means.


**Paired design.** Recruit 30 subjects. Have each subject try the new diet for 6 weeks, then the standard diet for 6 weeks (or vice versa). For each subject, compute the difference in final weight between the two diets.


In the independent design, the variability is between subjects: some people are heavier than others regardless of diet, and the SD of the within-group weights is large. The two-sample SE is $\sqrt{s_1^2/30 + s_2^2/30}$, which captures all this between-subject variation.

---

# Chapter 19: Chi-Square Tests — For Categorical Data


So far in Layers II through IV we have done inference on a single proportion (Chapter 10, 15) or a comparison of two proportions (Chapter 11, 16). What if we have more than two categories or more than two groups?


The chi-square family of tests handles these cases. The AP curriculum covers three chi-square variants: **goodness-of-fit** (one categorical variable vs. a hypothesized distribution), **independence** (two categorical variables in one sample), and **homogeneity** (one categorical variable across two or more populations). All three use the same test statistic structure but answer different questions and have different degrees of freedom.


This chapter develops all three variants, identifies their conditions, and works through one example of each. The most-cited AP grader penalty for chi-square tests is failing the "expected count ≥ 5 in every cell" condition; we will emphasize it.


## 19.1 The Common Structure


Every chi-square test computes the same test statistic:


$\chi^2 = \sum_{\text{cells}} \frac{(O - E)^2}{E}$
**Phi coefficient**: for 2×2 tables, $\sqrt{\chi^2/n}$

---

# Chapter 20: Regression Inference — The Slope Test as Inference About a Relationship


So far we have done inference about parameters that summarize one or two groups: means, proportions, differences. Regression inference asks a different question: is there a linear relationship between two quantitative variables in the population, and if so, what is its slope?


The setup is familiar from descriptive statistics: scatterplot of $(x_i, y_i)$
This chapter develops the t-test for the slope, the corresponding CI, and the LINER conditions that must hold for the procedure to be valid. The slope test is the workhorse for relationships between quantitative variables in the AP curriculum.


## 20.1 The Population Model


Assume a true linear relationship in the population:


$Y = \beta_0 + \beta_1 X + \epsilon$

---

# Chapter 21: Assumption Checking — What Each Test Assumes and What Violations Look Like


Layer IV has built procedural fluency: walking the decision tree (Chapter 17), choosing between paired and independent (Chapter 18), applying chi-square (Chapter 19) and regression inference (Chapter 20). This chapter closes Layer IV with the meta-question that applies to every test: what does each procedure *assume*, and what goes wrong when the assumptions are violated?


The honest answer is that no real-world data perfectly satisfies any procedure's assumptions. The question is not "are the conditions perfectly met?" but "are they met well enough that the procedure gives approximately the right answer?" This chapter provides the comparative table of conditions across all the procedures in the book, the diagnostic checks for each condition, and the consequences when conditions fail.


The AP grading rubric explicitly rewards honest condition-checking. A student who computes the test correctly but ignores condition-checking loses points; a student who computes the test and acknowledges a condition violation honestly is rewarded even if the conclusion is the same.


## 21.1 The Comparative Conditions Table


| Procedure | Random sampling | Independence | Distributional condition | Other |
|---|---|---|---|---|
| One-sample z for proportion | Required | 10% condition | Success-failure: $np \geq 10$
— |
| One-sample t for mean | Required | 10% condition | Near-normal pop. OR large n (CLT) | — |
| Two-sample z for proportions | Required (both) | 10% condition (both) | Success-failure (use pooled $\hat{p}$
Samples independent |
| Two-sample t for means | Required (both) | 10% condition (both) | Near-normal pop. OR large n (each sample) | Samples independent |
| Paired-t | Random pairs | Pairs independent | Differences near-normal OR large n | Pairing in design |
| Chi-square (any variant) | Required | — | Expected counts $\geq 5$
— |
| Regression slope t | Required | Residuals independent (I in LINER) | Residuals near-normal (N) | Linearity (L), equal variance (E) |


This is the AP-curriculum master list. Knowing it cold makes condition-checking efficient on the exam.


## 21.2 How to Check Each Condition


### Random sampling


Stated in the problem (or assumed for AP exam problems). The phrase "random sample" or "randomly selected" is the trigger.


In real research: was the sampling actually random? Convenience samples, volunteer samples, non-response bias all violate random sampling and bias the inference. Inference about *what population* depends on the sampling design.


### Independence (10% condition)


For finite populations sampled without replacement: sample size $\leq$
For experiments: random assignment ensures independence between subjects.


### Success-failure conditions (proportion procedures)


Compute $np$


If both $\geq 10$
### Near-normal population (mean procedures, small n)


For $n \geq 30$
For $n &#x3C; 30$
- Histogram of the sample.
- Normal quantile plot (Q-Q plot): if approximately linear, the sample looks normal.
- Boxplot: should be roughly symmetric without extreme outliers.


For $n &#x3C; 15$
### Expected counts $\geq 5$
Compute the expected count for *every* cell in the table. If all are $\geq 5$
- Combine small categories into "other" so expected counts increase.
- Use Fisher's exact test (2×2 tables only) or other exact methods.
- Acknowledge the violation and proceed with caution.


### LINER conditions (regression)


- **Linearity (L)**: scatterplot looks approximately linear; residual plot shows no curved pattern.
- **Independence (I) of residuals**: random sample / random assignment; for time-series, no autocorrelation.
- **Normality (N) of residuals**: normal quantile plot is approximately linear.
- **Equal variance (E) of residuals**: residual plot shows constant spread (no fan).
- **Randomness (R) of sample**: stated.


The AP-exam regression problems usually give all three plots (scatterplot, residual plot, normal quantile plot) and expect verbal verification of each.


### Independence between samples (two-sample procedures)


The two samples should not be related. Random assignment to two groups (experiment) ensures this; two independent random samples from different populations ensures this.


The violation: paired data analyzed as independent. The fix: use the paired procedure.


## 21.3 What Happens When Conditions Are Violated


| Condition violated | Consequence |
|---|---|
| Non-random sampling | Inference is about *the wrong population*; selection bias |
| 10% condition violated (without replacement, large sampling fraction) | SE underestimated (binomial SE too small); CIs too narrow, tests have inflated Type I rate |
| Success-failure condition violated | Normal approximation poor; CIs may have endpoints outside [0,1]; p-values unreliable |
||
| Chi-square expected counts &#x3C; 5 | Chi-square approximation poor; p-values unreliable |
| Regression: linearity violated | Slope test answers wrong question (asks about the linear part of a non-linear relationship) |
| Regression: equal variance violated | SE formula wrong; CIs have wrong width in different X ranges |
| Regression: independence violated (e.g., time series) | SE formula wrong; CIs and tests unreliable |
| Two-sample procedure on paired data | Over-estimates variability; under-detects real effects |
| Paired procedure on independent data | Generally less informative; possible loss of df |


Note: violating a condition does not mean the procedure is "useless"; it means the procedure's stated guarantees (95% capture rate, 5% Type I rate) may not hold. The actual coverage / error rate could be different. For minor violations, the differences are often small; for major violations, they can be substantial.


### The "honest caveat" AP convention


The AP exam expects students to acknowledge condition violations explicitly. The convention:


1. State the condition that fails (or is borderline).
2. Note the likely consequence (e.g., "the t-procedure may have inflated Type I rate due to right skew with small n").
3. Proceed with the procedure as a best-available approach.
4. State the conclusion with the caveat.


Example of an honest-caveat answer: "The sample size of n=12 is small, and the data show modest right skew, so the t-procedure's nominal 95% CI may have slightly off coverage. Acknowledging this, we proceed: 95% CI is (12.4, 18.6). We are approximately 95% confident the true mean is in this interval. A larger sample would be needed for stronger inferential guarantees."


This kind of answer earns full credit on the AP rubric, even if the conclusion is "the conditions are not perfectly met but we proceed." Avoiding condition-checking is worse than checking and noting limitations.


## 21.4 What Real-World Practice Does When Conditions Fail


The AP curriculum sticks with standard procedures even when conditions fail; real-world practice has more tools:


**Bootstrap**: re-sample with replacement from the data to approximate the sampling distribution directly. Does not require normality, finite variance, or specific distributional assumptions. Computationally intensive but widely used.


**Robust SEs**: alternative SE formulas that are less sensitive to assumption violations (heteroscedasticity-consistent SEs, cluster-robust SEs). Used in econometrics and applied work.


**Non-parametric tests**: sign test, Wilcoxon signed-rank, Mann-Whitney U, Kruskal-Wallis. Distribution-free analogs of t-tests and ANOVA. Used when distributional assumptions are clearly violated.


**Transformations**: log, square-root, Box-Cox. Make non-normal data more normal-looking, making the standard t-procedure applicable on the transformed scale. Common in published research.


**Bayesian inference**: avoids many frequentist assumptions by using prior + likelihood + posterior. Computationally heavy but flexible.


These tools are beyond the AP curriculum but are routine in modern statistics. For the AP exam, the standard procedures are expected, with honest acknowledgment of any condition violations.


## 21.5 Reading a Real Study


A classroom-canonical case of a condition violation changing the conclusion: time-series regressions in economics where the independence-of-residuals condition fails because residuals are autocorrelated.


A representative example. A graduate student analyzes 40 years of quarterly U.S. GDP growth ($y$
A faculty reviewer asks for the residual plot. Plotting residuals against time (not against $x$
What the violation does to the inference:


- The slope point estimate $b_1$
The **standard error** of $b_1$
Consequently the **t-statistic is inflated** and the **p-value is systematically too small**. The reported "p &#x3C; 0.001" might correspond to a true p closer to 0.05 or even larger; the apparent strength of the conclusion is an artifact of the violated condition.


The fix in econometrics is Newey-West standard errors (or analogous heteroscedasticity-and-autocorrelation-consistent (HAC) SEs), which adjust the SE formula to account for the autocorrelation structure. With HAC SEs the slope estimate stays the same but the t-statistic typically falls substantially; sometimes the result that looked overwhelming becomes merely suggestive.


This is a real, common problem in macroeconomic regressions, and it generalizes: any time the data have a natural ordering (time series, spatial proximity, repeated measures within a hierarchy), the independence assumption is at risk, and the standard SE formula can be wildly wrong even when everything else looks fine. The lesson for the AP exam (check residual independence with the same rigor as you check normality and equal variance) is exactly the lesson real research has learned the hard way.


## 21.6 A Complete AP-FRQ Walk-Through


Layer IV is the right place to assemble the components (hypotheses, conditions, computation, interpretation) into a complete answer to a representative AP-style free-response question. Below is a walk-through of a two-sample mean problem with explicit rubric mapping.


### The prompt


> A school district is evaluating two reading-comprehension curricula. 80 fourth-graders were randomly assigned to the new curriculum (Treatment) and a separate group of 80 fourth-graders to the standard curriculum (Control). After one semester, a standardized reading-comprehension test was administered. Summary statistics:


>


> Is there statistically significant evidence at the $\alpha = 0.05$


### Step 1 — Identify the procedure and state hypotheses (Rubric point 1)


The data are quantitative (test scores), two samples (Treatment, Control), independent (different students, randomly assigned). Procedure: **two-sample t-test for difference of means**.


Let $\mu_1$
$H_0: \mu_1 - \mu_2 = 0 \qquad H_a: \mu_1 - \mu_2 > 0$1.596+1.830

---

# Chapter 22: The Replication Crisis as Inference Failure — How P-Hacking + Publication Bias + Low Power Compound


The frequentist machinery of Chapters 7 through 21 is mathematically sound. Confidence intervals capture parameters at the stated rate; hypothesis tests reject true nulls at the stated rate. Used correctly on a single study, the procedures are reliable.


But empirical science is not a single study. It is a system of thousands of studies, conducted by thousands of researchers, published in hundreds of journals, with strong incentives to find and report statistically significant results. When the procedure designed for individual studies meets the system that selects which studies get published, the result is something the procedure never promised: a *false discovery rate* in the published literature that is far higher than the per-study 5%.


This is the replication crisis. For decades, mainstream psychology, biomedical, and social-science research operated as if "p &#x3C; 0.05" was a near-guarantee of a real effect. Beginning in the 2010s, large-scale replication projects (the Reproducibility Project: Psychology in 2015; Many Labs; the Reproducibility Project: Cancer Biology in 2024) tried to re-run "significant" published findings and found that fewer than half replicated. Some fields had replication rates below 40%.


This chapter explains why. The three mechanisms (p-hacking, publication bias, and low statistical power) interact to make the published literature far less reliable than its individual p-values suggest. Understanding these mechanisms is essential for any modern reader of empirical research and is the conceptual bridge to Chapter 23 (effect size) and Chapter 24 (Bayesian alternatives).


## 22.1 What "Replication" Means


A study **replicates** if a follow-up study, conducted by different researchers using similar methods, produces a similar result. The standard definition: a follow-up study with at least the original's sample size yields a result with the same direction and statistically significant at $p &#x3C; 0.05$
This is a high bar but not an impossible one. If a published study found a real effect of meaningful magnitude, a well-powered follow-up should detect it. The replication crisis is the discovery that, across many fields, a substantial fraction of published findings do NOT replicate under these conditions.


The Reproducibility Project: Psychology (2015) attempted to replicate 100 published psychology studies; only about 39% replicated (with the same direction and statistical significance). The Reproducibility Project: Cancer Biology (2024) attempted to replicate selected cancer biology findings; the replication rate was similarly low. Many Labs (a series of large multi-site replications) confirmed that many "robust" psychology findings did not replicate.


These numbers are shocking. If the published literature were a random selection from all true effects, we would expect replication rates near 80-90% (the typical power target). Rates below 50% indicate that the published literature is enriched for false positives.


### Definition: Replication Crisis


The **replication crisis** refers to the empirical observation that, in many scientific fields, substantial fractions of published findings cannot be reproduced by independent researchers under similar conditions. The crisis stems not from any single error but from the systematic interaction of multiple statistical and publication practices.


## 22.2 Mechanism 1: P-Hacking


**P-hacking** (or "data dredging," "garden of forking paths") is the practice of trying multiple analyses until one of them produces $p &#x3C; 0.05$
Concrete forms p-hacking takes:


- **Multiple outcomes**: a study measures 20 outcomes; one happens to reach $p &#x3C; 0.05$
**Multiple subgroups**: a study finds no effect overall, but the effect is significant in women, or in older patients, or in patients with high baseline severity; the paper headlines the significant subgroup.
- **Flexible analysis**: a study tries multiple statistical methods (t-test, Mann-Whitney, robust SEs, log-transformed); whichever method gives $p &#x3C; 0.05$
**Data exclusions**: a study finds no effect with all the data; excluding "outliers" or "non-compliers" makes the effect significant; the paper uses the excluded version without discussing the original.


### Why p-hacking inflates false positives


Each independent test at $\alpha = 0.05$
This is the multiple-comparisons problem in a nutshell. The fix when *honestly* doing multiple tests: use Bonferroni correction (divide $\alpha$
#### Bonferroni in numbers


A worked example to make the magnitude vivid. A psychology lab tests 4 cognitive interventions on 4 different cognitive outcomes (e.g., working memory, attention, processing speed, executive function). That is $4 \times 4 = 16$
Suppose for argument that *all 16 nulls are true* (none of the interventions actually works on any outcome). Then:


So even with no real effects anywhere, *the lab will see at least one "significant" finding about 56% of the time*. If they then publish only the significant test, the published paper claims a 5% Type I rate while the real per-experiment false-positive risk is over 50%.


**The Bonferroni fix.** Divide the per-test $\alpha$
The cost: each individual test now needs $p &#x3C; 0.003$
**The less-conservative alternative**: the Benjamini-Hochberg procedure controls the *false discovery rate* (the expected proportion of false positives among the rejected nulls) instead of the family-wise error rate. It rejects more nulls than Bonferroni for the same nominal level, at the cost of allowing more individual false positives. Modern genomic studies (thousands or millions of simultaneous tests) almost always use Benjamini-Hochberg or related FDR methods; Bonferroni would be far too strict at that scale.


For AP exam contexts, the lesson is the qualitative one: testing many things at $\alpha = 0.05$
### The Garden of Forking Paths


A famous formulation (Gelman and Loken): even when researchers do not consciously p-hack, their analytical decisions can be data-dependent in ways that inflate Type I rate. "We chose to use the log-transformed outcome because the histogram looked skewed"; but if the data had not been skewed, they would have used the raw outcome; the choice depends on the data. This is the garden of forking paths: many possible analyses, the researcher walks one path, but the choice of path was data-driven.


Pre-registration of analysis plans (writing down the exact analysis before seeing the data) is the standard modern fix. It removes the forking paths by committing to one path in advance.


## 22.3 Mechanism 2: Publication Bias


**Publication bias** (the "file drawer problem") is the systematic over-publication of statistically significant results and under-publication of non-significant ones. Significant findings get published; non-significant findings get filed in the researcher's drawer.


Why it happens:


- **Journals prefer "exciting" findings**: significant results are more publishable than null results.
- **Researchers prefer to write up significant findings**: a paper with $p &#x3C; 0.05$
**Replications are hard to publish**: a study that confirms a previous finding is often seen as derivative, even though it is exactly what science needs.


### How publication bias inflates false discoveries


Suppose 1000 hypotheses are tested across many studies, of which 100 are actually true. Roughly:


- True hypotheses tested → about 80% detected (with typical power) → 80 published true positives.
- False (null) hypotheses tested → 5% falsely rejected → 45 false positives.


If publication bias filters in mostly the significant results:


- Published true positives: 80.
- Published false positives: 45.
- Total published "significant" findings: 125.
- Fraction that are real: 80/125 = 64%.


So even at 5% Type I rate and 80% power, with low base rate of true hypotheses, the published literature has a substantial false-discovery rate (~36% in this example). Combined with p-hacking (which can multiply false positives), the situation gets worse.


### The funnel plot diagnostic


Publication bias can sometimes be detected with a **funnel plot**: plot effect size against precision (or sample size). With no bias, the plot should be symmetric: small studies vary widely around the true effect, large studies cluster near it, giving a funnel shape. With publication bias, the side of the funnel where "non-significant" results would fall is empty (the studies were not published), giving an asymmetric funnel.


A schematic. Effect size on the horizontal axis (the true effect would be at $d = 0.3$

```
precision
   ↑                       :
high|                  .   .   .                  (large studies cluster
    |               .      :     .                 near the true effect)
    |            .         :        .
    |          .           :          .
    |        .             :           .
    |      .               :              .
    |    .                 :                .
    |  .                   :                  .       (small studies fan out)
low |.                     :                     .
    +-----------------------+-----------------------→ observed effect size
       -                  d=0.3                    +

Symmetric funnel = no publication bias.

   ↑                       :
high|                  .   .   .
    |               .      :     .
    |            .         :        .
    |          .           :          .
    |        .             :           .
    |                      :              .       (NO small studies on the
    |                      :                .      left — they were not
    |                      :                  .     published because they
low |                      :                     .  were non-significant)
    +-----------------------+-----------------------→
       -                  d=0.3                    +

Asymmetric funnel = publication-bias signature.
```


Many published meta-analyses now include funnel plots as a routine check. Asymmetric funnels are a red flag.


## 22.4 Mechanism 3: Low Statistical Power


**Power** is the probability of detecting a true effect (Chapter 14). When power is low (say, 30% instead of the recommended 80%), several bad things happen.


### Winner's curse: small effects look bigger


When power is low, the only effects detected are those that happened to be larger than usual in the sample (just enough to push past the significance threshold). Even when the true effect is real, the *observed* effect size in significant studies is systematically inflated.


A concrete example. Suppose the true standardized effect is $d = 0.3$≈0.258

---

# Chapter 23: Effect Size — The Complement to P-Value That Is Usually Missing


The p-value tells you whether the data are inconsistent with the null hypothesis. The effect size tells you how big the underlying effect actually is. Both are needed for a complete picture; either alone is misleading.


The replication crisis of Chapter 22 was driven in part by over-reliance on the p-value as a binary decision. Studies were judged "real" or "fake" based on whether $p &#x3C; 0.05$
This chapter develops effect size as the complement to the p-value. The AP curriculum specifies one effect size for regression contexts: $R^2$
## 23.1 Why Effect Size Matters


A concrete example. Two clinical trials test the same drug.


**Trial A**: $n = 50{,}000$
**Trial B**: $n = 30$
Trial A reports a tiny effect (0.3 percentage points) with overwhelming statistical significance, because the sample is huge. Trial B reports a large effect (15 percentage points) with marginal significance, because the sample is small.


Which is the more important finding? The effect-size answer is unambiguous: Trial B. A 15-point reduction is clinically transformative if real; a 0.3-point reduction is barely worth the cost. But the p-value answer would be Trial A, which is more "statistically significant."


This is the central confusion the effect-size discipline addresses. P-values measure "how unusual the data are under the null"; they conflate magnitude of effect with magnitude of sample. Effect size measures "how big the effect actually is," independent of sample size.


### Statistical significance vs. practical importance


The two concepts answer different questions:


| Concept | Measured by | Answer to |
|---|---|---|
| Statistical significance | p-value (with $\alpha$
Are the data inconsistent with the null? |
| Practical importance | Effect size | Is the magnitude of the effect meaningful? |


A finding can be:


- **Statistically significant AND practically important**: typically what good research aims for.
- **Statistically significant but not practically important**: common with very large samples; the effect is real but tiny.
- **Practically important but not statistically significant**: under-powered studies; the effect may be real but the data are insufficient to detect it reliably.
- **Neither**: weak evidence for a small effect; little to act on.


The AP curriculum and most introductory courses focus on the p-value. Modern best practice is to always report effect size alongside the p-value, so readers can judge both significance and importance.


### Definition: Effect Size


An **effect size** is a quantitative measure of the magnitude of a difference, relationship, or effect, scaled to be interpretable independently of sample size. Different statistical contexts have different standard effect sizes (Cohen's $d$
## 23.2 R² — The AP-Curriculum Effect Size for Regression


The AP Statistics CED specifies $R^2$
$R^2$
$R^2 = 1 - \frac{\text{SSE}}{\text{SST}}$

---

# Chapter 24: Bayesian Alternatives at a Conceptual Level — A Different Conditional Probability Question


We close the book by stepping outside the frequentist framework that has organized the previous 23 chapters. There is another framework, the Bayesian, that handles many of the same questions but treats them differently. Specifically: where the frequentist computes $P(\text{data} \mid H_0)$
The most striking thing about the Bayesian framework, for a student who has just finished Layers I-IV, is that the questions students *wrongly thought* CIs and p-values answered are exactly the questions Bayesian methods *do* answer. The Bayesian framework formalizes the natural interpretation; the frequentist framework refuses it.


This chapter introduces the Bayesian frame at a conceptual level, with no calculations and no formulas beyond the bare minimum. The AP exam does not test Bayesian inference; we cover it here because (a) it is increasingly common in modern statistics, (b) it makes the frequentist framework more comprehensible by contrast, and (c) the book's closing argument requires it: what students were "wrongly thinking" CIs and p-values meant is, in the Bayesian frame, exactly correct, just under a different framework.


## 24.1 The Two Conditional Probability Questions


In Chapter 12 we made a careful distinction:


- **Frequentist p-value**: $P(\text{data this extreme or more} \mid H_0 \text{ true})$
- **Bayesian posterior**: $P(H_0 \mid \text{data})$


These are different conditional probabilities. The frequentist computes the first; the Bayesian computes the second. They are connected by **Bayes' theorem**:


$P(H \mid \text{data}) = \frac{P(\text{data} \mid H) \cdot P(H)}{P(\text{data})}$
p-value (one-sided): $P(Z \geq 2.0) \approx 0.023$
Decision: reject $H_0$

---