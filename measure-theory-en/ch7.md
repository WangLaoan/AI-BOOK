# Chapter 7: Measurable Functions in Depth


Chapter 2 introduced measurable functions: maps between measurable spaces for which preimages of measurable sets are measurable. We proved that the class of measurable functions is closed under all the operations analysis requires (sums, products, suprema, infima, pointwise limits). With Chapters 3-6 having developed the measure-theoretic substrate (measures, Carathéodory extension, Lebesgue measure on $\mathbb{R}^n$
This chapter adds two essential structural theorems to the catalog of Chapter 2. **Egorov's theorem** (Theorem 7.3.1) states that almost-everywhere convergence on a finite-measure set is "almost uniform": for every $\varepsilon > 0$
These results bridge the gap between the abstract notion of measurability and the more concrete notions of uniform convergence and continuity. They are the technical justification for the working pattern "measurable = pointwise + small bad set," and they are used pervasively in the rest of the book.


We also clarify two subtleties about composition: when is the composition of measurable functions measurable? The answer is more subtle than one might expect, and the standard counterexample (where measurable-of-measurable fails) is informative.


## 7.1 Real and Complex Measurable Functions


We have, until now, mostly considered real-valued measurable functions $f : X \to \mathbb{R}$
### Extended-Real-Valued Functions


A function $f : X \to [-\infty, +\infty]$
Arithmetic involving $\pm \infty$


With these conventions, the operations $f + g, fg, \max(f, g), \min(f, g)$
### Complex-Valued Functions


A function $f : X \to \mathbb{C}$
### Proposition 7.1.1


$f : X \to \mathbb{C}$
**Proof.** **$\Rightarrow$: The maps $\text{Re}, \text{Im} : \mathbb{C} \to \mathbb{R}$
**$\Leftarrow$: If $u = \text{Re}\, f$
The arithmetic operations on complex measurable functions (addition, multiplication, modulus $|f| = \sqrt{u^2 + v^2}$, conjugate $\bar{f}$