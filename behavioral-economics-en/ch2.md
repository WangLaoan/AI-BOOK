# Chapter 2: Expected Utility Theory — The Benchmark


In Chapter 1, we met the rational agent — a decision-maker with consistent preferences who always maximizes utility and updates beliefs correctly. That description is abstract. This chapter makes it concrete.


What does it actually mean to maximize utility when outcomes are uncertain? When you choose between a sure thing and a gamble, what formula governs a rational agent's choice? The answer, developed by John von Neumann and Oskar Morgenstern in the 1940s, is *expected utility theory* — the cornerstone of economic decision theory under uncertainty and the benchmark that behavioral economics has spent decades interrogating.


We build the framework here carefully, because you cannot appreciate where behavioral economics departs from rationality if you do not first understand what rational choice looks like in a precise setting.


## 2.1 From Expected Value to Expected Utility


The most natural theory of choice under uncertainty is to maximize expected value: choose the option with the highest probability-weighted average monetary payoff. If a gamble pays 100 USD with probability 0.5 and 0 USD with probability 0.5, its expected value is $0.5 \times 100 + 0.5 \times 0 = 50$
Expected value theory has an obvious prediction: a person should always prefer a gamble with a higher expected value to one with a lower expected value, regardless of risk. A rational expected-value maximizer would prefer any gamble with expected value 51 USD to a certain 50 USD.


This prediction is badly wrong. Most people, faced with a choice between 50 USD certain and a 50/50 gamble for 0 USD or 100 USD, prefer the certain 50 USD. They exhibit *risk aversion*: a preference for certainty over a gamble with the same expected value. This preference cannot be explained by expected value maximization.


The resolution, proposed by Daniel Bernoulli as far back as 1738, is to maximize expected *utility* rather than expected *value*. The key insight: the utility of money is not the same as the amount of money. An additional dollar matters more to a poor person than to a rich person. Utility is a function of wealth, and that function may be concave — each additional dollar adds less utility than the previous dollar.


### Definition: Expected Utility


Let a lottery be a probability distribution over outcomes. If the outcomes are $x_1, x_2, \ldots, x_n$
$EU = \sum_{i=1}^{n} p_i \cdot u(x_i)$ (the square root function, which is concave). The agent faces a gamble: 100 USD with probability 0.5 and 0 USD with probability 0.5.