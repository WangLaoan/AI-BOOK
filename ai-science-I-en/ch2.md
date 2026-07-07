# Chapter 2: From Estimation to Learning


> **Recommended Resources**


> - 3Blue1Brown, *Neural Networks* series, Episode 1 — "But what is a neural network?" (visual intuition for hypothesis spaces and loss surfaces)
- Andrej Karpathy, *"The spelled-out intro to neural networks and backpropagation"* — builds the three-element framework by hand
- Stanford CS229, Lecture 1 — Andrew Ng's formalization of supervised learning (hypothesis, loss, optimizer triad)


---


> **Chapter Learning Objectives**


> By the end of this chapter you should be able to:


> 1. Articulate the three-element framework — hypothesis space, loss function, optimizer — and explain why each element is independently necessary
2. Derive the bias-variance decomposition from first principles and identify which model choices control each term
3. Prove the equivalence between minimizing mean squared error and maximizing a Gaussian likelihood
4. Explain regularization as a prior probability in a Bayesian framework
5. Distinguish *prediction* (minimizing expected loss) from *statistical inference* (recovering causal structure)


---


## 2.1 The Three-Element Framework


Every supervised learning problem, regardless of domain or architecture, is an instance of the same abstract structure. Before a single number is computed, you must specify three things:


1. **Hypothesis space** $\mathcal{H}$
2. **Loss function** $\mathcal{L}$
3. **Optimizer**: an algorithm that searches $\mathcal{H}$


The framework is deliberately minimal. It says nothing about what $\mathcal{H}$
### Why Each Element Is Necessary


Remove the hypothesis space and you have no notion of what "a model" is — the optimizer has no space to search.


Remove the loss function and you have no signal — the optimizer cannot tell whether one hypothesis is better than another.


Remove the optimizer and the hypothesis space and loss function together define the problem but provide no procedure for solving it.


This tripartite structure also tells you where to intervene when a model fails:


- **Underfitting** (the model cannot represent the true relationship) → expand the hypothesis space, or choose a richer function class
- **Overfitting** (the model fits training noise) → constrain the hypothesis space, add regularization, or collect more data
- **Optimization failure** (the model converges to a bad local minimum) → change the optimizer or its hyperparameters


The rest of this chapter makes the first two elements — hypothesis space and loss — mathematically precise. Optimization has its own chapter (Chapter 3).


---


## 2.2 What Are We Actually Minimizing?


In supervised learning the true signal comes from an unknown joint distribution $p(x, y)$
**Expected risk** (the quantity we actually care about):


$R(f) = \mathbb{E}_{(x,y) \sim p}[\mathcal{L}(f(x), y)]$