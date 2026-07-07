# Chapter 9: Optimization — Finding the Best


Nature optimizes. Light travels the path that minimizes time. Soap bubbles form the shape that minimizes surface area for a given volume. Evolution drives organisms toward efficiency. And in human affairs, we optimize constantly: engineers maximize structural strength, doctors minimize side effects, machine learning algorithms minimize prediction error.


In each case, the mathematical question is the same: among all possible values of a quantity, which one is largest or smallest? This is optimization, and the derivative is the key.


The reason is simple. At a maximum or minimum of a smooth function, the tangent line is horizontal — the function has momentarily stopped changing. In mathematical terms: the derivative is zero. Optimization reduces to finding where $f' = 0$
But there are subtleties. Not every point where $f' = 0$
## 9.1 Absolute and Local Extrema


### Definitions


A function $f$
A function $f$
**Analogy:** on a mountain range, the absolute maximum is the highest peak. A local maximum is any peak that is higher than its immediate surroundings — but might be shorter than another peak elsewhere.


### The Extreme Value Theorem (EVT)


We stated this in Chapter 4, now we use it:


**EVT:** If $f$
The hypotheses matter: if the interval is open (e.g., $(0,1)$
**Example.** $f(x) = x$
## 9.2 Critical Points and Fermat's Theorem


### Fermat's Theorem


**Theorem.** If $f$
**Proof.** Suppose $f$
$f(c+h) \leq f(c) \implies f(c+h) - f(c) \leq 0$