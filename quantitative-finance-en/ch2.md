# Chapter 2: Stochastic Processes


The first time a quant intern at Westbridge Securities runs a Brownian-motion simulation, the dominant impression is usually one of disappointment. The simulated path looks like noise. It does not look like a stock chart. It does not look like a yield curve. It does not look like anything an intern would have expected to see in their first week on a rates desk. The senior quant who handed the intern the assignment then asks two questions. "Does the path you simulated look continuous? Does it have any region of finite length where the path is smooth enough that you could draw a tangent line?" The first answer is yes. The second answer is no. Brownian motion is continuous and nowhere differentiable. That combination is what makes it useful as a model for financial price movement, and what makes the calculus of Chapter 3 different from the calculus of an undergraduate course.


This chapter is the bridge from the static probability theory of Chapter 1 to the dynamic stochastic calculus of Chapter 3. We will construct Brownian motion at the Joshi level (stated with intuition, with the key construction sketched but not fully derived from the Kolmogorov extension theorem). We will introduce the Markov property and explain why it is the technical assumption that makes tractable models possible. We will define martingales rigorously and meet the optional-stopping theorem in the form that the intensity-credit chapter (Chapter 18) and the American-exercise chapter (Chapter 21) will draw on. We will define filtrations explicitly as continuous-time information structures, generalizing the discrete filtration sketch of Chapter 1. By the end of this chapter, the reader will be ready to integrate against Brownian motion in Chapter 3 and to change measure on a Brownian filtration in Chapter 4.


## 2.1 What Is a Stochastic Process?


A stochastic process is a random variable that depends on time. More precisely:


### Definition: Stochastic Process


A **stochastic process** on a probability space $(\Omega, \mathcal{F}, \mathbb{P})$
In plain language, this means: for each fixed time $t$
When $T$
The most important continuous-time process for finance is **Brownian motion**.


## 2.2 Brownian Motion: Construction and Properties


Brownian motion is the continuous-time analog of a random walk. Imagine a particle that, at each tiny time step $\Delta t$ with equal probability. As $\Delta t \to 0$