# Chapter 9: Convergence Theorems — MCT, Fatou, DCT


This is the payoff chapter. Chapter 1 ended with a complaint: the Riemann integral does not commute with limits in any reasonable generality. The three failures of §§1.2-1.4 — pointwise limits leaving the integrable class, integrals not converging to the integral of the limit, function spaces not being complete, all point to the same underlying defect, and the Lebesgue construction of Chapter 8 was undertaken precisely to resolve them.


This chapter delivers the resolution. The **Monotone Convergence Theorem** (MCT) says: the integral commutes with monotone limits of nonnegative functions, with no integrability hypothesis. **Fatou's lemma** says: the integral of a liminf is bounded by the liminf of the integrals, again with no integrability hypothesis. The **Dominated Convergence Theorem** (DCT) says: when the sequence is bounded by a fixed integrable function, the integral commutes with the pointwise limit.


Each theorem has a precise hypothesis, and each hypothesis is essential — dropping it produces an explicit counterexample. The three theorems sort the convergence pathologies of Chapter 1 into a small number of clean failure modes: the shrinking-spike sequence fails DCT because it lacks a dominating function; sequences supported on increasingly large sets fail because finite-measure anchoring is missing; and so on. **The Lebesgue framework does not eliminate convergence pathologies; it sorts them by which hypothesis they violate.** This is the methodological gain.


We work throughout on a fixed measure space $(X, \mathcal{M}, \mu)$
## 9.1 The Monotone Convergence Theorem


### Theorem 9.1.1 (Monotone Convergence Theorem, Beppo Levi)


Let $\{f_n\}_{n \geq 1}$
$\int_X f \, d\mu = \lim_{n \to \infty} \int_X f_n \, d\mu.$. As $n \to \infty$