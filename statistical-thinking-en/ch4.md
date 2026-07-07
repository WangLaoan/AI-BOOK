# Chapter 4: Distributions as Stories


So far, we have been computing probabilities of specific events: the probability of a positive test, the probability of rain, the probability that a defendant is guilty given DNA evidence. But the world rarely hands us such cleanly defined events. More often, we observe a number — a measurement, a count, a duration — and we want to understand the full range of possible values that number could take and how likely each is.


This is the domain of **probability distributions**, and learning to read them is one of the most valuable skills in statistical thinking.


Here is the key insight of this chapter: every distribution tells a story. When you see data that follows a Normal distribution, that is not just a mathematical coincidence — it is a signal that the data is the sum of many small, independent influences. When you see a Poisson distribution, you are looking at counts of rare events in large windows. When you see a Power Law, you are seeing the signature of "the rich get richer." The shape of the distribution encodes the story of how the data was generated.


If you can learn to "hear" the story behind a distribution, you will understand why certain mathematical results hold, when they break down, and what your data is actually telling you about the process that created it.


## 4.1 From Events to Distributions


Start with a concrete scenario. You are studying the heights of adult men in a country. You measure 10,000 men and record each height. What do you have?


You have 10,000 numbers. You could list them all, but that is not useful. More useful: ask how many men have heights in each range. How many are between 5'5" and 5'6"? Between 5'6" and 5'7"? And so on.


If you make a bar chart of these counts (normalized so the total area equals 1), you get a **histogram**. As you collect more data and use narrower bars, the histogram approaches a smooth curve — the **probability density function** (PDF) of the distribution.


The PDF tells you: for any height $x$
For discrete variables (counts, categories), we use a **probability mass function** (PMF) instead: the probability of each specific value.


### Definition: Probability Distribution


A **probability distribution** is a mathematical function that describes the probability of each possible outcome of a random variable. For discrete variables, it is a PMF: $P(X = x)$
In plain language, a distribution is a complete description of all possible values and their probabilities.


Two key summary statistics of a distribution:


**Expectation (mean)**: The average value, weighting each outcome by its probability.


$E[X] = \sum_x x \cdot P(X = x) \quad \text{(discrete)}$