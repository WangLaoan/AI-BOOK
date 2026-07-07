# Chapter 8: Strategy 4 — Probability and Randomness


Here's a puzzle. The basic SIR model from Chapter 6 has $R_0 = 1.5$
If you simulate the SIR model deterministically, the epidemic grows — after all, $R_0 = 1.5 > 1$
How can a single $R_0$
This is why we need probabilistic models.


## 8.1 Deterministic vs. Stochastic Models


### Definition: Stochastic Model


A **stochastic model** incorporates randomness explicitly, using probability distributions to describe uncertain quantities. The model's output is not a single trajectory but a distribution of possible outcomes.


In plain language: a stochastic model says "here are all the ways things might unfold, and here's the probability of each."


**Contrast with deterministic models:** A deterministic model (like the SIR system of ODEs) says: given initial conditions, the future is uniquely determined. A stochastic model says: given initial conditions, many futures are possible, each with a probability.


**When to use stochastic models:**


1. When small numbers matter — randomness is significant when there are few events (few cases, few molecules, few traders). With large numbers, the law of large numbers makes deterministic approximations excellent.
2. When you care about the distribution of outcomes, not just the average — "Will this epidemic take off?" is a question about probability, not just expected value.
3. When rare events matter — a 1-in-100-year flood is a rare event; its probability matters even if it never occurs in your observed history.


## 8.2 Aleatory vs. Epistemic Uncertainty


### Definition: Two Types of Uncertainty


**Aleatory uncertainty** is irreducible randomness — it exists in the world regardless of how much you know. Rolling a fair die is aleatory: even perfect knowledge of all physical laws can't predict the outcome (because it depends on chaotic initial conditions of the throw).


**Epistemic uncertainty** is uncertainty due to incomplete knowledge. If you don't know whether a coin is fair, your uncertainty about the next flip is partly epistemic — you could reduce it by flipping the coin many times.


In plain language: aleatory uncertainty is "the world is inherently random"; epistemic uncertainty is "we just don't know enough yet."


**Why this matters for modeling:** Epistemic uncertainty can be reduced with more data or better models. Aleatory uncertainty cannot — it's irreducible. Confusing the two leads to overconfidence in models: a model built on incomplete data might appear to make precise predictions, but the uncertainty in the underlying parameters (epistemic) means the true uncertainty in predictions is much larger.


## 8.3 Monte Carlo Simulation: When in Doubt, Simulate a Million Times


Sometimes a probability problem is too complex to solve analytically. The Monte Carlo method offers a universal approach: simulate the random process many times and look at the distribution of outcomes.


### Definition: Monte Carlo Simulation


**Monte Carlo simulation** estimates properties of a probability distribution by generating many random samples from that distribution and computing statistics from the samples.


**Example: Estimating $\pi$


Inscribe a circle of radius 1 in a square of side 2. A random point in the square falls inside the circle with probability $\pi/4$
Algorithm: Generate $N$
With $N = 100$
The error decreases as $1/\sqrt{N}$ — Monte Carlo convergence is slow but eventually reliable.