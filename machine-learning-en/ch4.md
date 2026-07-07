# Chapter 4: Mathematical Foundations III — Calculus and Optimization


We now know how to represent data (linear algebra) and how to model uncertainty (probability). But there's one question we haven't answered: once we've decided what we want to minimize (a loss function), how do we actually *find* the minimum?


The answer is calculus. Specifically, we need to compute *gradients* — the multi-dimensional generalization of the derivative — and then follow them downhill toward the minimum. This process, called gradient descent, is the beating heart of how nearly every modern ML model is trained.


This is also the chapter where a single idea from high school calculus — the chain rule — turns out to be the key that makes training neural networks (billions of parameters!) computationally feasible. That connection, which we'll make explicit in Chapter 15, is called backpropagation.


## 4.1 Derivatives: The Rate of Change


### Definition: Derivative


The **derivative** of a function $f: \mathbb{R} \to \mathbb{R}$
$f'(x) = \frac{df}{dx} = \lim_{h \to 0} \frac{f(x+h) - f(x)}{h}$