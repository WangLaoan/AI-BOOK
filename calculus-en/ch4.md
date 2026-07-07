# Chapter 4: Continuity, Limits at Infinity, and Asymptotes


In Chapter 3, we established that limits are the language of "approaching." But most of the time, when you plug $x = a$
There's a name for the property that makes direct substitution valid: **continuity**. Informally, a function is continuous if you can draw its graph without lifting your pencil. Precisely, it means the limit equals the function value.


This chapter does two things. First, it gives continuity its formal definition and examines where and why it fails. Second, it looks outward — to the ends of the number line, where $x \to \pm\infty$
## 4.1 Continuity


### The Three-Part Definition


In Chapter 3, we saw that a limit and a function value can be independent: a limit can exist at $x = a$
### Definition: Continuity at a Point


A function $f$


In plain language: the function exists at $a$
A function is **continuous on an interval** if it is continuous at every point in that interval.


### Types of Discontinuity


When continuity fails, it fails in one of three ways:


**Removable discontinuity.** The limit exists, but either $f(a)$
*Example:* $f(x) = \dfrac{x^2-1}{x-1}$
**Jump discontinuity.** The one-sided limits both exist but differ: $\lim_{x\to a^-}f(x) \neq \lim_{x\to a^+}f(x)$
*Example:* The floor function $\lfloor x \rfloor$
**Infinite discontinuity (essential discontinuity).** At least one one-sided limit is $\pm\infty$
*Example:* $f(x) = 1/x$
### Which Functions Are Continuous?


The following classes of functions are continuous on their natural domains:


- Polynomials: continuous everywhere.
- Rational functions: continuous except where the denominator is $0$
Root functions $\sqrt[n]{x}$: continuous on their domain.