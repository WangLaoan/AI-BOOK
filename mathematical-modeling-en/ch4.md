# Chapter 4: Dimensional Analysis and Scaling


Before the engineers at NASA built the Mars Climate Orbiter — a spacecraft that cost 327 USD million — they ran detailed simulations. The simulations predicted a successful orbit insertion. On September 23, 1999, the orbiter fired its engines to slow down and enter Mars orbit.


It burned up in the Martian atmosphere instead.


The cause: one engineering team provided thrust data in pound-force seconds. Another team's software expected the data in newton-seconds (the metric unit). The conversion factor is about 4.45 — a factor-of-four error in thruster force that sent the spacecraft on the wrong trajectory.


This disaster could have been prevented by checking units. Not by checking the physics, not by running simulations, but by the elementary act of verifying that every quantity in every equation has the right physical dimensions.


Dimensional analysis is the practice of using the language of physical dimensions — length, time, mass, temperature — to check, constrain, and sometimes completely solve mathematical models. It's the first sanity check every modeler should perform, and it costs almost nothing.


## 4.1 Physical Dimensions and Units


Every physical quantity has both a *numerical value* and a *unit*. The speed of light is not "300,000,000" — it's "300,000,000 meters per second." The unit is inseparable from the number.


### Definition: Physical Dimension


A **physical dimension** is a fundamental type of physical quantity. The standard set in most scientific contexts consists of:


(Some systems include a few more, but these five cover the vast majority of physics, biology, engineering, and economics.)


Units are specific scales for measuring dimensions. Meters, feet, and light-years are all units of length $\mathbf{L}$
We write the dimension of a quantity $x$


In plain language: a physical dimension describes *what kind of thing* a quantity is, while a unit describes *how we measure* it.


## 4.2 The Principle of Dimensional Homogeneity


Here is the foundational rule of dimensional analysis:


### Definition: Dimensional Homogeneity


In any valid physical equation, every term must have the same physical dimensions.


In plain language: you can only add, subtract, or equate quantities of the same type. You can add meters to meters but not meters to kilograms.


This rule is more powerful than it looks. It means that any equation in which you're adding quantities with different dimensions is *automatically wrong*, without any further checking.


**Example:** Suppose someone gives you the equation for the kinetic energy of a moving object: $KE = \frac{1}{2}mv^3$
Check: $[KE] = \mathbf{M}\mathbf{L}^2\mathbf{T}^{-2}$
These don't match. $\mathbf{M}\mathbf{L}^2\mathbf{T}^{-2} \neq \mathbf{M}\mathbf{L}^3\mathbf{T}^{-3}$
This gives us a rapid error-detection tool: before you trust any formula, check that the dimensions balance. If they don't, you have a typo or a conceptual error. This check would have caught the Mars Climate Orbiter error immediately — pound-force seconds is $\mathbf{M}\mathbf{L}\mathbf{T}^{-1}$
### Common Misconception


**The misconception:** "If the dimensions match, the equation is correct."


**Why this is wrong:** Dimensional homogeneity is a *necessary* but not *sufficient* condition for a correct equation. Consider $KE = 2mv^2$
## 4.3 Dimensional Analysis as a Problem-Solving Tool


Dimensional analysis is not just a checking tool — it can be used to *derive* results without knowing any physics. The key insight is: if a physical quantity depends only on certain other quantities, dimensional analysis can often determine the exact form of the relationship.


**Example: The period of a pendulum.**


A simple pendulum consists of a mass $m$
We want to find the form of $T = f(m, L, g)$
Write: $T = C \cdot m^a \cdot L^b \cdot g^c$
Dimensions:


So: $\mathbf{T}^1 = \mathbf{M}^a \cdot \mathbf{L}^b \cdot (\mathbf{L}\mathbf{T}^{-2})^c = \mathbf{M}^a \cdot \mathbf{L}^{b+c} \cdot \mathbf{T}^{-2c}$
Matching exponents:


Therefore: $T = C \cdot L^{1/2} \cdot g^{-1/2} = C\sqrt{\frac{L}{g}}$