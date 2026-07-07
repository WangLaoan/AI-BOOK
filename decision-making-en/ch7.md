# Chapter 7: Bayes' Theorem — The Most Important Idea You've Never Heard Of


A test for a rare disease is 99% accurate. You take the test. The result is positive. What is the probability that you actually have the disease?


If you are like most people — including most doctors — your answer is approximately 99%. After all, the test is 99% accurate, and the test says you're positive.


The actual answer, depending on the prevalence of the disease, might be closer to 9%. Or 50%. Or 1%. In some cases, even a positive result on a highly accurate test is more likely to be a false alarm than a genuine detection.


This is not a paradox or a trick. It is one of the most important — and most consistently misunderstood — facts in probability. Understanding it requires Bayes' theorem: the rule for correctly updating probabilities when new evidence arrives.


## 7.1 The Mechanics of Bayesian Thinking


Before the formula, the intuition.


Bayes' theorem says: **the probability you should assign to a hypothesis, given some evidence, depends on two things — how probable the hypothesis was before the evidence (the prior), and how strongly the evidence supports the hypothesis (the likelihood).**


This seems obvious. What's not obvious is how much the prior — the probability before the evidence — dominates your posterior belief, especially when the evidence is ambiguous.


Let us build the intuition from a concrete example.


Imagine a medical condition that affects 1 in 1,000 people. You have a test that correctly identifies people with the condition 99% of the time (sensitivity = 99%) and correctly identifies people without the condition 99% of the time (specificity = 99%).


A random person from the population takes the test and gets a positive result. What is the probability they have the condition?


Let's think through 10,000 people:


**Setting up the population:**


- 10,000 people take the test
- 10 of them actually have the condition (1 in 1,000)
- 9,990 of them do not have the condition


**What the test does:**


- Of the 10 who have the condition: the test correctly identifies 99% = 9.9 ≈ 10. (Let's say 10, acknowledging the rounding is small.)
- Of the 9,990 who do NOT have the condition: the test incorrectly says "positive" for 1% of them = 99.9 ≈ 100.


**Results:**


- True positives: ~10 (people with the condition who test positive)
- False positives: ~100 (people without the condition who test positive)
- Total positive tests: ~110


**The key question:** Of the ~110 positive tests, how many represent people who actually have the condition?


Answer: 10 out of 110, which is approximately 9%.


A 99% accurate test, when the condition is rare (1 in 1,000), produces roughly 10 times as many false positives as true positives. The test is not wrong — it is doing exactly what it was designed to do. But interpreting the result requires knowing the base rate — the prior probability — of the condition.


### Definition: Bayes' Theorem


Bayes' theorem states that the posterior probability of a hypothesis H given evidence E is:


$P(H|E) = \frac{P(E|H) \cdot P(H)}{P(E)}$← PreviousWhat Probability Actually MeansNext →Expected Value — How to Think About Uncertain Payoffs•*Next time you hear 'the test is 99% accurate,' reach for base rate first. Without it, accuracy means nothing.

Download FreeSocratopia · No reading required · No language barrier