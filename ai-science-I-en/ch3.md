# Chapter 3: Gradient Descent from First Principles


> **Recommended Resources**


> - 3Blue1Brown, *Neural Networks* series, Episode 2 — "Gradient descent, how neural networks learn" (geometric intuition for optimization)
- Andrej Karpathy, *"micrograd"* walkthrough — building a scalar autograd engine from scratch
- Sebastian Ruder, *"An overview of gradient descent optimization algorithms"* — comprehensive survey with visual comparisons


---


> **Chapter Learning Objectives**


> By the end of this chapter you should be able to:


> 1. Explain why closed-form solutions fail for deep networks and why iterative optimization is necessary
2. Derive and compare batch gradient descent, stochastic gradient descent, and mini-batch SGD — including the unbiasedness proof for SGD
3. Describe learning rate schedules (step decay, cosine annealing, warmup) and explain the purpose of each
4. Derive the Momentum update rule as an exponentially weighted moving average and show analytically why it suppresses oscillations while accelerating consistent directions
5. Derive the Adam optimizer from first principles, including the bias-correction argument, and explain what each component contributes


---


## 3.1 Why Iterative Optimization Is Necessary


Some learning problems admit closed-form solutions. For a linear model $f(\mathbf{x}) = \mathbf{w}^\top \mathbf{x} + b$
$\hat{\mathbf{w}} = (\mathbf{X}^\top \mathbf{X})^{-1} \mathbf{X}^\top \mathbf{y}$
**Numerical methods for differential equations** (Runge-Kutta, Adams-Bashforth) face exactly the same stability-accuracy tradeoff as gradient descent: large step sizes are fast but unstable; small step sizes are accurate but slow. The condition $\eta \leq 2/L$