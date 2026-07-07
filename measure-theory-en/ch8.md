# Chapter 8: The Lebesgue Integral — From Nonnegative to General


The Lebesgue integral is constructed in three stages: first for simple nonnegative functions (where the integral is a finite sum), then for nonnegative measurable functions (where the integral is a supremum), and finally for general measurable functions via the decomposition $f = f^+ - f^-$
This chapter does the construction. The convergence theorems that make the new integral so powerful (Monotone Convergence, Fatou, Dominated Convergence) are in Chapter 9. Here we get the integral on its feet.


A theme of the chapter: the construction is designed to interface cleanly with the simple-function approximation of Chapter 2 §2.6. Every nonnegative measurable function is the pointwise increasing limit of simple measurable functions; the integral is exactly the supremum of integrals of approximating simples. This integration-as-supremum structure is what makes the integral commute with monotone limits (MCT in Chapter 9) — by construction.


We work throughout on a fixed measure space $(X, \mathcal{M}, \mu)$
## 8.1 The Integral of a Nonnegative Simple Function


Recall (Chapter 2 §2.6): a measurable simple function is a finite linear combination of indicator functions of measurable sets,


$\varphi(x) = \sum_{i=1}^n a_i \mathbf{1}_{E_i}(x), \quad a_i \in \mathbb{R}, \, E_i \in \mathcal{M}.$. The integral is