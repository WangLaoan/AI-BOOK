# Chapter 1: The Mathematics of Surprise


Imagine a doctor tells you: "This test is 99% accurate. Your result is positive." What's the probability you actually have the disease?


Most people answer confidently: "99%." Or maybe "very high." In a moment, you'll learn why the real answer might be 2%. Or 10%. Or 50% — depending on a single number the doctor never mentioned.


That's what this book is about. Probability is the study of uncertainty, and it turns out that human intuition about uncertainty is *systematically, spectacularly wrong* in ways that matter enormously. Wrong in ways that send innocent people to prison (the prosecutor's fallacy). Wrong in ways that make people gamble away their savings (the gambler's fallacy). Wrong in ways that lead medical professionals to misread test results (the base rate fallacy).


But here's the gift: because intuition fails in *predictable* ways, mathematics can save us. The framework we develop in this chapter — simple enough to fit in a single page — will let you reason correctly about uncertainty in a world that desperately needs clear thinking.


Let's start with a coin.


## 1.1 What Is Probability?


Flip a fair coin. What's the probability it lands heads?


You said "1/2" without thinking. But what does that *mean*? There are two competing interpretations, and the tension between them runs through the entire history of statistics.


**The frequency interpretation:** If you flip a coin many, many times, roughly half will land heads. The probability 1/2 is a statement about long-run frequencies. This is reassuring and concrete — you can, in principle, verify it by experiment.


**The degree-of-belief interpretation:** Probability measures how confident you are in an outcome. If you flip a coin and cover it without looking, it's already heads or tails — there's no randomness anymore in the physical world. Yet it still makes sense to say "I'm 50% confident it's heads." This interpretation is more flexible: it lets you assign probabilities to unique events that will never be repeated, like "What's the probability it rains tomorrow?" or "What's the probability a particular patient has cancer?"


For most of this book, the distinction won't matter. Both interpretations obey the same mathematical rules. But in Chapter 20, when we study Bayesian statistics, the choice will matter deeply.


For now: probability is a number between 0 and 1 that measures how likely something is. 0 means impossible. 1 means certain. 0.5 means "equally likely to happen or not."


### Definition: Sample Space


The **sample space** $\Omega$
In plain language: before the experiment runs, list every possible thing that could happen. That list is your sample space.


**Examples:**


The last example is Thread C's first appearance. Keep roulette in mind — it's a beautifully designed machine for making probability concrete.


### Definition: Event


An **event** $A$
In plain language: an event is any collection of outcomes you're interested in.


**Examples:**


- "The die lands even" = $\{2, 4, 6\}$
"The card is a heart" = all 13 hearts


Events can be combined:


## 1.2 The Three Axioms — The Foundation of Everything


Here is a remarkable fact: all of probability theory — every theorem in this book, every statistical test you'll ever use — follows from three simple rules. These rules were formalized by the Russian mathematician Andrey Kolmogorov in 1933.


### Definition: Probability (Kolmogorov Axioms)


A **probability function** $P$
**Axiom 1 (Non-negativity):** For every event $A$
**Axiom 2 (Normalization):** $P(\Omega) = 1$
**Axiom 3 (Countable Additivity):** If $A_1, A_2, A_3, \ldots$
$P(A_1 \cup A_2 \cup A_3 \cup \cdots) = P(A_1) + P(A_2) + P(A_3) + \cdots$Next →The Art of Counting•*Keep the axioms close — every chapter from here builds on these three lines. Next we'll see that many probability problems are really disguised counting problems, and counting done right is a superpower.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: The Art of Counting


How many possible 5-card poker hands are there? How many ways can 8 runners finish a 100-meter race? And here's the one that will astonish you: in a room of just 23 people, the probability that two of them share a birthday is greater than 50%.


Chapter 1 told us that probability is counting: $P(A) = |A|/|\Omega|$
The good news: a few elegant principles handle almost everything.


## 2.1 The Multiplication Principle


A diner offers 3 soups, 5 entrees, and 4 desserts. How many different complete meals are possible?


You could list them all: soup 1 with entree 1 with dessert 1, soup 1 with entree 1 with dessert 2, ... But there's a better way.


Whatever soup you choose (3 options), each pairs with any of 5 entrees. That gives $3 \times 5 = 15$
### Definition: Multiplication Principle


If a procedure consists of $k$
$n_1 \times n_2 \times \cdots \times n_k$← PreviousThe Mathematics of SurpriseNext →Conditional Probability — Updating Beliefs•*These counting tools will quietly power the next ten chapters — binomials, Poisson, even the bootstrap all trace back here. Next up: conditional probability, where new information reshapes everything we thought we knew.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 3: Conditional Probability — Updating Beliefs


You're holding a fair die. Before rolling it, you ask: "What's the probability of rolling a 6?" Easy: 1/6.


Now I tell you: "I peeked, and the result is even." Same die, same roll — but now what's the probability it's a 6?


It's no longer 1/6. We've gained information. The even numbers on a die are $\{2, 4, 6\}$
This is **conditional probability** — the probability of an event given that we know some other event has occurred. It's the central tool for all of inference, all of Bayesian reasoning, and the resolution of the medical test puzzle we've been carrying since Chapter 1.


## 3.1 The Definition of Conditional Probability


Here's the intuition behind the die example. We started with sample space $\Omega = \{1, 2, 3, 4, 5, 6\}$
This "shrink and renormalize" operation is exactly what the definition captures.


### Definition: Conditional Probability


For events $A$
$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$← PreviousThe Art of CountingNext →Bayes' Theorem — The Engine of Rational Belief•*Conditional probability isn't just a formula — it's the habit of asking 'given what I now know, how should I think?' The next chapter pulls it all together into Bayes' theorem, the single most important equation in modern reasoning.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 4: Bayes' Theorem — The Engine of Rational Belief


Chapter 3 ended with a puzzle: if a test with 99% sensitivity and 5% false positive rate gives a positive result, the probability of actually having the disease is only about 2% — given a disease prevalence of 0.1%. We computed this using a frequency table.


But there's a formula that does this calculation for any prior belief, any sensitivity, any false positive rate. That formula is Bayes' theorem, and it is arguably the most important formula in all of reasoning under uncertainty.


Understanding it deeply changes how you think about evidence, argument, and belief.


## 4.1 Bayes' Theorem


Let's derive it. We want $P(D \mid \text{Positive})$
$P(D \mid \text{Positive}) = \frac{P(D \cap \text{Positive})}{P(\text{Positive})}$← PreviousConditional Probability — Updating BeliefsNext →Random Variables — Giving Numbers to Chance•*Bayes is the engine — random variables are the fuel. The next chapter starts turning events into numbers, so we can compute averages, spreads, and the shapes of chance itself.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 5: Random Variables — Giving Numbers to Chance


A coin flip is an event: heads or tails. But in many real problems, we don't just care about which outcome occurred — we care about its *numerical value*. How many heads in 10 flips? How long until the first success? How much profit does the casino make per day?


To answer these questions, we need to attach numbers to outcomes. This is what a **random variable** does.


Random variables are the bridge between the abstract probability spaces of Chapters 1–4 and the practical world of data, statistics, and machine learning.


## 5.1 What Is a Random Variable?


Flip a coin twice. The sample space is $\Omega = \{HH, HT, TH, TT\}$
Define $X$


$X$
### Definition: Random Variable


A **random variable** $X$
In plain language: a random variable translates "what happened" (the outcome) into a number. Different outcomes may get the same number (HT and TH both give $X = 1$
**The key notational convention:** We write $P(X = k)$
Random variables come in two types:


- **Discrete:** can only take a countable set of values (integers, fractions, or any finite/countably infinite list)
- **Continuous:** can take any value in an interval of real numbers


This chapter focuses on discrete random variables. Chapter 7 will treat continuous ones.


## 5.2 Probability Mass Functions


Since a discrete random variable $X$
### Definition: Probability Mass Function


For a discrete random variable $X$
The PMF must satisfy:


**Example — Coin flip ($X$


||
|---|
| 0 |
| 1 |
| 2 |


Check: $1/4 + 1/2 + 1/4 = 1$
**Thread B — The A/B Test:** A user visits a website with a new button design. They either click (success) or don't (failure). Define $X$
$P(X = 1) = p, \quad P(X = 0) = 1-p$.

---

# Chapter 6: The Great Discrete Distributions


A Bernoulli random variable ($X = 1$
Each of these questions has a natural probability distribution — a named family of distributions that arises so often it's been studied exhaustively. This chapter introduces the four great discrete distributions, each tied to a story about random processes.


## 6.1 The Bernoulli Distribution


A single "success or failure" trial.


### Definition: Bernoulli Distribution


A random variable $X$
$P(X = 1) = p, \quad P(X = 0) = 1 - p$

---

# Chapter 7: Continuous Random Variables and Their Densities


All the random variables we've met so far have been discrete: they take isolated, countable values. But what about a randomly chosen point on a line segment? The amount of rainfall tomorrow? The waiting time until a customer arrives? A person's height?


These are **continuous** random variables — they can take any value in a range, with no gaps. And they require a fundamentally new idea: instead of assigning probability to individual points, we assign probability to *intervals*.


## 7.1 Why Continuous Distributions Are Different


Consider picking a random real number uniformly from $[0, 1]$
If we divide $[0,1]$
Yet we clearly *can* pick a number from $[0,1]$
$P(a \leq X \leq b) = \text{(the probability of falling in } [a,b]\text{)}$

---

# Chapter 8: The Normal Distribution and the Bell Curve


A survey of 10,000 adult Americans measures height, SAT scores, blood pressure, stock returns, and measurement errors in laboratory experiments. In virtually every case, the histogram of the data forms a familiar shape: tall in the middle, tapering symmetrically on both sides. The bell curve.


Why does this shape appear everywhere? We'll understand the deep reason in Chapter 11. For now, let's learn the mathematical structure of this crucial distribution — the tools that will power confidence intervals, t-tests, and regression in the chapters ahead.


## 8.1 The Normal Distribution


### Definition: Normal Distribution


A random variable $X$
$f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right), \quad x \in \mathbb{R}$

---

# Chapter 9: Joint Distributions — Many Variables at Once


Every chapter until now studied one random variable at a time. But real phenomena involve multiple variables that move together: height and weight, temperature and ice cream sales, advertising spend and revenue. Sometimes they're related (correlated); sometimes they're not (independent).


To reason about these relationships, we need **joint distributions** — distributions that describe how two (or more) random variables behave *together*.


This chapter builds the machinery of joint distributions, introduces the famous covariance and correlation, and — crucially — introduces the most common error in popular statistical reasoning: confusing correlation with causation.


## 9.1 Joint Distributions for Discrete Variables


Consider two random variables $X$
**Example:** Roll two dice. Let $X$
### Definition: Joint PMF


For discrete $X$
$p(x, y) = P(X = x, Y = y)$

---

# Chapter 10: The Law of Large Numbers — Why the Long Run Works


In Chapter 3, we proved the gambler's fallacy wrong on a single-spin basis: the probability of red on the next spin is always 18/38, regardless of history. But here's a question that sounds similar yet is completely different: in the long run, does the fraction of red spins approach 18/38?


Yes — and this is the **Law of Large Numbers** (LLN). It's one of the most profound results in mathematics, because it bridges the abstract definition of probability (from Chapter 1) with the concrete, empirical world of data.


## 10.1 Sample Means and the Law of Large Numbers


Let $X_1, X_2, X_3, \ldots$
**The sample mean** after $n$
$\bar{X}_n = \frac{X_1 + X_2 + \cdots + X_n}{n}$ shrink like $1/\sqrt{n}$

---

# Chapter 11: The Central Limit Theorem — Why Bell Curves Are Everywhere


The Law of Large Numbers told us *where* the sample mean goes: to $\mu$
The Central Limit Theorem delivers one of the most astonishing facts in mathematics:


> **No matter what distribution the individual observations come from, the sum (or average) of a large number of them is approximately normally distributed.**


The bell curve doesn't just appear in textbooks. It's the mathematical consequence of adding things up.


## 11.1 The Central Limit Theorem


### Definition: Central Limit Theorem (CLT)


Let $X_1, X_2, \ldots, X_n$
$Z_n = \frac{\bar{X}_n - \mu}{\sigma/\sqrt{n}} = \frac{\sum_{i=1}^n X_i - n\mu}{\sigma\sqrt{n}}$

---

# Chapter 12: Descriptive Statistics — Seeing the Data


We've been doing probability: reasoning from a known model to predict outcomes. Now we reverse direction: we have data, and we want to understand what it tells us about the underlying reality.


This transition — from probability to statistics — is one of the deepest conceptual shifts in quantitative reasoning. In probability, the distribution is known; in statistics, it's unknown, and data is our evidence.


Before jumping to inference, we need to describe data. What is the center? How spread out is it? What shape does it take?


## 12.1 Measures of Center


Three ways to find the "center" of a dataset.


**Dataset:** Salaries (in thousands) at a small company: 42, 45, 47, 50, 52, 55, 58, 65, 82, 180.


### The Mean


$\bar{x} = \frac{1}{n}\sum_{i=1}^n x_i$.

---

# Chapter 13: Point Estimation — From Data to Parameters


Here is the fundamental challenge of statistics: the world is generated by some true probability distribution with unknown parameters. We observe a sample of data, and we want to use that sample to *estimate* those parameters.


The population has a true mean $\mu$
**Point estimation** is the art of using data to produce a single best guess at an unknown parameter.


## 13.1 Parameters, Estimators, and Estimates


**Definitions:** A **parameter** $\theta$
The key conceptual distinction:


- **Estimator** = the recipe/formula: "use the sample mean $\bar{X}$
**Estimate** = the result from a specific dataset: "the sample mean is 47.3"


Before we observe data, the estimator $\hat{\theta}$
## 13.2 Properties of Estimators


### Definition: Unbiasedness


An estimator $\hat{\theta}$
In plain language: on average, the estimator hits the target. It doesn't systematically over- or under-estimate.


**Examples:**


### Definition: Consistency


An estimator $\hat{\theta}_n$
The sample mean $\bar{X}_n$
### Definition: Efficiency


Among all unbiased estimators, the one with the smallest variance is called **efficient**. The **Cramér-Rao lower bound** gives the minimum variance achievable by any unbiased estimator.


**Why efficiency matters:** In the A/B test (Thread B), we want the most precise estimate of the click rate $p$
### The Bias-Variance Trade-Off


Unbiasedness isn't the only goal. An estimator can be:


- **Unbiased but high-variance:** correct on average but wildly variable (unreliable)
- **Biased but low-variance:** consistently off in one direction but close to the target


**Mean Squared Error (MSE)** captures both:


$\text{MSE}(\hat{\theta}) = E[(\hat{\theta} - \theta)^2] = \text{Var}(\hat{\theta}) + [\text{Bias}(\hat{\theta})]^2$
**Asymptotic efficiency:** The MLE achieves the Cramér-Rao lower bound — it's the most efficient consistent estimator

---

# Chapter 14: Confidence Intervals — Quantifying Uncertainty


The MLE gives us a single best guess: the click rate is 0.242. But how precise is this guess? If we ran the same A/B test again with different users, we'd get a slightly different estimate. How different could it be?


A **confidence interval** is a range of plausible values for the parameter, constructed so that it captures the true parameter with a specified probability.


## 14.1 The Concept of a Confidence Interval


Here is the right way to think about a confidence interval.


The true parameter $\theta$
A **95% confidence interval** is an interval $[L, U]$
$P(L \leq \theta \leq U) = 0.95$.

---

# Chapter 15: Hypothesis Testing — Making Decisions Under Uncertainty


The A/B test showed a click rate of 24.2% for the new button vs. the baseline of 18%. Is this a real improvement, or could it be random chance? The confidence interval from Chapter 14 suggested a real improvement — but now we want a formal decision procedure.


This is **hypothesis testing**: a framework for deciding, based on data, whether a specific hypothesis about the world should be rejected.


It's also one of the most widely misunderstood methods in science — and misuse of p-values has contributed to a crisis of irreproducibility in research.


## 15.1 The Framework: Null and Alternative Hypotheses


Every hypothesis test starts with two competing explanations:


**Null hypothesis** $H_0$
**Alternative hypothesis** $H_1$
**Decision rule:** We compute a test statistic from the data and compare it to a threshold. If the data is "too unlikely" under $H_0$
**Analogy to legal reasoning:** The null hypothesis is "innocent until proven guilty." We don't conclude guilt unless the evidence is overwhelming. The threshold for rejection is our "standard of proof."


### Thread A: Hypothesis Testing Framing


The medical test scenario from Thread A can be reframed as a hypothesis test:


The test result (positive or negative) is the "evidence." Rejecting $H_0$
The "specificity" of 95% ($P(\text{negative} \mid H_0)$
## 15.2 The p-Value


The **p-value** is the probability of observing a test statistic as extreme as (or more extreme than) the observed value, *assuming $H_0$.


$p\text{-value} = P(\text{test statistic} \geq \text{observed value} \mid H_0)$0.017180.062≈3.61

---

# Chapter 16: T-Tests, Z-Tests, and Comparing Groups


The previous chapter established the framework of hypothesis testing: null hypotheses, p-values, Type I and Type II errors. Now we turn to the workhorses of applied statistics — the specific tests you actually use when comparing means, proportions, and groups.


This chapter also delivers a long-awaited moment. In Chapter 5, we met Thread B's A/B test. In Chapter 13, we estimated the click-through rate using MLE. In Chapter 14, we built a confidence interval. In Chapter 15, we introduced the general hypothesis testing framework. Now we apply it fully — the formal two-sample analysis that answers whether the new button really works.


---


## 16.1 One-Sample Tests for the Mean


### The Setup


Suppose we have a sample of $n$
$H_0: \mu = \mu_0 \quad \text{vs.} \quad H_1: \mu \neq \mu_0$

---

# Chapter 17: Chi-Squared Tests and Categorical Data


So far, our tests have focused on means and proportions — quantitative outcomes. But much of the world is categorical: a patient is cured or not, a voter prefers candidate A, B, or C, a product falls into a quality tier. How do we test hypotheses about categorical data?


The chi-squared family of tests answers this question. They're among the most widely used statistical tests in social science, medicine, and biology — and they're built on an elegant idea: measure the gap between what we observe and what we'd expect if $H_0$

---


## 17.1 The Chi-Squared Distribution


### Definition: Chi-Squared Distribution


If $Z_1, Z_2, \ldots, Z_k$
$\chi^2 = Z_1^2 + Z_2^2 + \cdots + Z_k^2$ — consistent with a two-sample z-test.)

---

# Chapter 18: Simple Linear Regression


We've spent the last six chapters asking: is there a difference? Is this mean higher than that? Is this proportion greater than zero? Now we shift to a richer question: **given one variable, can we predict another?**


Linear regression is the workhorse of prediction in statistics and the conceptual foundation for machine learning. Before there were neural networks, there was regression — and even neural networks can be understood as many stacked regressions. More importantly, regression reveals one of statistics' deepest counterintuitive phenomena: regression to the mean.


---


## 18.1 The Regression Setup


### Motivating Example


The city's public health department has data on 50 neighborhoods: average income (in 1,000s USD) and average life expectancy (in years). They want to predict life expectancy from income.


A scatter plot (which we'll describe textually) shows that as income increases, life expectancy tends to increase, but with substantial scatter. The relationship looks roughly linear.


**Goal:** Find the "best" straight line through the data, then use it to predict life expectancy for a new neighborhood.


### The Model


### Definition: Simple Linear Regression Model


$Y_i = \beta_0 + \beta_1 X_i + \varepsilon_i, \quad i = 1, 2, \ldots, n$

---

# Chapter 19: Multiple Regression and Logistic Regression


Simple linear regression lets us predict a continuous outcome from one variable. But real prediction problems involve many variables simultaneously — a house's price depends on square footage, location, age, and number of bedrooms, not just one feature. And sometimes the outcome isn't continuous but binary: will this loan default? Is this email spam?


This chapter develops the two most important extensions of regression: **multiple regression** (many predictors, continuous outcome) and **logistic regression** (many predictors, binary outcome). Along the way, we discover that these classical statistical models are the direct ancestors of modern machine learning.


---


## 19.1 Multiple Linear Regression


### The Model


### Definition: Multiple Linear Regression


$Y_i = \beta_0 + \beta_1 X_{i1} + \beta_2 X_{i2} + \cdots + \beta_p X_{ip} + \varepsilon_i$← PreviousSimple Linear RegressionNext →Introduction to Bayesian Statistics•*We've been frequentists for 18 chapters, but a whole other tradition has been waiting patiently in the wings. The next chapter hands the microphone to Bayesian statistics, which reframes everything around priors, posteriors, and the steady updating of belief as evidence arrives.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 20: Introduction to Bayesian Statistics


In Chapters 3 and 4, we introduced Bayes' theorem as a tool for updating beliefs. Dr. Martinez tested patients for a rare disease, updating her probability from 1% (prior) to 2% (after one positive test) to 88% (after three positive tests). That was Bayesian thinking in action.


Now we step back and ask a deeper question: what if we applied this logic not just to individual parameters, but to all of statistical inference? What if, instead of asking "is the null hypothesis true?", we asked "what is our *distribution* over all possible parameter values, given the data?"


This is the Bayesian approach to statistics — a fundamentally different philosophy, and an increasingly powerful practical toolkit.


---


## 20.1 Two Philosophies of Probability


We've been doing **frequentist statistics** for the last ten chapters, though we never called it that. The key frequentist assumption is that probability means *long-run frequency*:


- A 95% confidence interval doesn't mean "95% probability that $\mu$
A p-value of 0.03 doesn't mean "3% probability the null is true." It means "if the null were true, there's a 3% chance of seeing data this extreme."


These are subtle, often counterintuitive definitions. The frequentist approach works well for designed experiments with clear repetitions, but feels awkward for one-off questions: "What is the probability it will rain tomorrow?" (Tomorrow happens once.) "What is the probability that string theory is correct?" (There's no experiment to repeat.)


**The Bayesian approach** treats probability as *degree of belief*:


### Definition: Bayes' Theorem for Parameters


$p(\theta \mid D) = \frac{p(D \mid \theta) \cdot p(\theta)}{p(D)} = \frac{\text{likelihood} \times \text{prior}}{\text{marginal likelihood}}$
Appropriate when you want results to be "objective"

---

# Chapter 21: Bootstrap and Monte Carlo Methods


Statistics courses traditionally focus on exact distributions: if your data is normal, the t-statistic is exactly $t_{n-1}$
The answer is computational statistics — using the computer to simulate the distribution of statistics rather than deriving it analytically.


This chapter covers two foundational computational techniques: the **bootstrap** (simulating sampling variability from the data itself) and **Monte Carlo methods** (using randomness to compute difficult quantities). Together, they form the backbone of modern statistical computing.


---


## 21.1 The Bootstrap: Simulating Your Own Sampling Distribution


### The Core Problem


To compute a confidence interval for the mean, we used $\bar{X} \pm t \cdot SE$
The sampling distributions of these statistics are complicated or unknown. Enter the bootstrap.


### The Bootstrap Principle


### Definition: Bootstrap


The **bootstrap** approximates the sampling distribution of a statistic by **resampling with replacement from the observed data**.


**Key insight:** The observed data is our best estimate of the population. Sampling from the data mimics sampling from the population. The variation we see across bootstrap samples approximates the variation we'd see across repeated real samples.


**Algorithm:**


### Bootstrap Confidence Intervals


**Method 1: Bootstrap percentile interval**


Sort the $B$
$\left[\hat{\theta}^{(0.025 \cdot B)}, \hat{\theta}^{(0.975 \cdot B)}\right]$. Then use $\hat{\theta} \pm 1.96 \cdot \widehat{SE}_{\text{boot}}$

---

# Chapter 22: Causal Inference


We've spent 21 chapters learning to measure, estimate, test, and predict. But there's one question we've repeatedly deferred: **why?**


Statistical association tells you that ice cream sales and drowning rates move together. Statistical tests tell you this correlation is significant. Regression confirms the association holds after controlling for several covariates. But does eating ice cream cause drowning? Obviously not — hot weather drives both.


Causal inference is the formal machinery for moving from association to causation. It's not just a philosophical nicety. Every important question in medicine, economics, and policy is causal: Does this drug cure the disease? Does college education increase earnings? Does the minimum wage reduce employment? These cannot be answered by correlation or regression alone.


---


## 22.1 The Fundamental Problem of Causal Inference


### The Potential Outcomes Framework


The modern approach to causation, developed by Donald Rubin, uses **potential outcomes** (also called counterfactuals).


### Definition: Potential Outcomes


For each unit $i$


The **individual treatment effect** for unit $i$
$\tau_i = Y_i(1) - Y_i(0)$← PreviousBootstrap and Monte Carlo Methods•*You've reached the end of the map — but probability and statistics never really end. Every dataset you meet from here on is an invitation to think carefully, reason under uncertainty, and resist the easy answer.

Download FreeSocratopia · No reading required · No language barrier

---