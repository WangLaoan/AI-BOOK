# Chapter 7: Strategy 3 — Optimization


Consider the fence problem. You have 100 meters of fencing and want to enclose a rectangular garden. How should you choose the dimensions to maximize the area?


This is an optimization problem. You have a **decision variable** (the dimensions), an **objective** (maximize area), and a **constraint** (100 meters of fencing). The mathematics of optimization is a language for asking: "Among all feasible choices, which one is the best?"


Optimization is everywhere. An airline wants to minimize fuel costs subject to safety and scheduling constraints. A hospital wants to allocate nurses to minimize wait times. A machine learning algorithm wants to minimize prediction error. A drug company wants to maximize efficacy subject to toxicity limits. The scenarios differ wildly, but the mathematical structure is the same.


## 7.1 Unconstrained Optimization


Let's start with the fence problem and solve it carefully.


**Setup:** Let the garden have width $x$
We want to maximize $A(x) = 50x - x^2$
**Method:** Find where $\frac{dA}{dx} = 0$
$\frac{dA}{dx} = 50 - 2x = 0 \implies x = 25$.