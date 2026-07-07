# Chapter 3: Mathematical Foundations II — Probability and Statistics Essentials


You've collected a dataset of 1,000 house sales. You train a model, and it predicts that a particular house will sell for 420,000 USD. How confident should you be? The model might be wrong — maybe it's missing information, maybe the market is unpredictable, maybe you simply didn't have enough data. The question of *how to reason about uncertainty* is the domain of probability and statistics.


Probability is not just a formality in machine learning. It is the foundation of why many algorithms work. Logistic regression is a probabilistic model. Neural networks produce probability distributions over outputs. The most principled way to design a loss function comes from *maximum likelihood estimation*. When we say a model "generalizes," we're making a probabilistic claim about unseen data. This chapter gives you the tools to think probabilistically.


## 3.1 Probability: Quantifying Uncertainty


### Definition: Probability Space


A **probability space** consists of:


For any events $A$


In plain language, probability is a number between 0 and 1 that measures how likely an event is. $P(A) = 1$
**Conditional probability** is the probability of event $A$
$P(A | B) = \frac{P(A \cap B)}{P(B)}$, which has the same units as $X$