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