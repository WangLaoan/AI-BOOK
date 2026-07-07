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