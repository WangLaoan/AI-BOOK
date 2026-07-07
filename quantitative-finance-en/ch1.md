# Chapter 1: Probability Theory in Finance Language


On the morning of 2020-03-16, a senior researcher at the Helios Capital stat-arb pod walked into a daily P&#x26;L review with a single sheet of paper. On it were three numbers: the strategy's average daily P&#x26;L over the trailing twelve months, its sample standard deviation, and the previous day's P&#x26;L. The trailing average was about 180,000 USD. The standard deviation was about 1.1 million USD. The previous day's P&#x26;L was negative 11.8 million USD. That is a move of more than ten standard deviations below the mean.


A trader at the meeting raised an objection that has been heard, almost word for word, in every quant shop on every drawdown since at least 1987. "If we were Gaussian, this shouldn't have happened. It should not happen even once in the lifetime of the universe. So either we are not Gaussian, or our risk model is wrong, or both." The researcher's reply was the kind of remark that distinguishes a working quant from someone who has only read about quants. "We were never Gaussian. We were a fat-tailed distribution that, on most days, looked Gaussian. The risk model showed you what you wanted to see. The day showed you what was actually there."


That short exchange contains everything this chapter is about. Probability theory in finance is not a recitation of definitions. It is the language we use to describe what we do not know, what we partially know, and how those two registers shift across time. The probabilist's distinction between an outcome space, a σ-algebra of events, and a probability measure is not a piece of abstract bookkeeping. It is the difference between knowing that an event is possible, having a tool that lets you describe how possible, and having the discipline to remember which events your model can see at all. Tail risk is not a synonym for a large number. It is the technical observation that a model whose probability assignments are zero outside a chosen support cannot describe events that lie outside that support, no matter how loud the consequences.


This chapter establishes the probability-theoretic vocabulary that the rest of this book uses without further translation. We will talk about probability spaces, random variables as measurable functions, expectation in both its elementary and conditional forms, σ-algebras as information, filtrations as the flow of information through time, and the central role of tail behavior in any honest financial-risk discussion. None of this is mathematics for its own sake. Each of the constructions in this chapter will be in active use by Chapter 3 (Itô calculus), Chapter 4 (change of measure), Chapter 5 (Black-Scholes), Chapter 18 (intensity credit models), Chapter 25 (coherent risk measures), and Chapter 26 (statistical discipline for machine learning). When a working quant draws on Doob's optional-stopping theorem in Chapter 18 to derive a survival curve, what is actually being drawn on is the measure-theoretic foundation we are about to lay.


## 1.1 The Probability Triple as a Description of Uncertainty


Open any introductory derivatives textbook to the page where the Black-Scholes formula first appears and you will likely find the underlying stock price written as a number, or as a stochastic process, but rarely as a function. That last phrasing is the most precise, and the most useful for our purposes. To say "the stock price on day 30 is uncertain" is shorthand for the statement "there is a set of possible futures, each of which assigns the stock price on day 30 a value, and there is a probability measure on this set of futures that says how likely each value is." The probability triple makes this shorthand explicit.


The triple has three parts. The first is the sample space, written $\Omega$
The second part is the σ-algebra, written $\mathcal{F}$
The third part is the probability measure, written $\mathbb{P}$
$\mathbb{P}\!\left(\bigcup_{i=1}^\infty A_i\right) = \sum_{i=1}^\infty \mathbb{P}(A_i).$. The **$n$ is $\mu_n = \mathbb{E}[(X - \mathbb{E}[X])^n]$