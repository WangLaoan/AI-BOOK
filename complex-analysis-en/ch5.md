# Chapter 5: Cauchy's Theorem — The First Versions


*Difficulty note.* This chapter is technically demanding. Goursat's theorem (§5.2) requires a careful estimate over a sequence of nested triangles, with every constant tracked explicitly; the homotopy form of Cauchy's theorem (§5.4) requires a clean subdivision argument over the homotopy square. Both proofs reward slow reading. The reward is large: Cauchy's theorem is the structural fact from which the rest of complex analysis flows.


The pattern that emerged in Chapter 4 was: holomorphic + good domain = path-independent integral = primitive exists = closed curves give zero. We now make the "good domain" hypothesis precise. The cleanest version is on a *star-shaped* open set (§5.3); the form actually used in applications is on a *simply connected* open set, accessed via *homotopy* (§5.4).


To get there, we first need a base case: the integral of a holomorphic function around the boundary of a *closed triangle* is zero. This is **Goursat's theorem** (§5.2), and it is the only place in the chapter where we do real ε-δ work. Everything else descends from it.


## 5.1 Setting the Stage


Recall the question that ended Chapter 4. We saw that holomorphic functions on $\mathbb{C}$
A natural conjecture: *on a domain with no holes (a simply connected open set), every holomorphic function has a primitive*. If true, the path-independence of the integral and the vanishing on closed curves both follow. This is Cauchy's theorem.


We will prove it in three layers:


- §5.2: Goursat's theorem — closed triangle, integrand holomorphic on an open set containing the triangle.
- §5.3: Cauchy on star-shaped domains — constructing a primitive directly from the star center.
- §5.4: Cauchy in homotopy form — extending to general simply connected domains via homotopy.


After this chapter, the rest of the book proceeds at a different pace. Chapter 6 deduces Cauchy's integral formula and an avalanche of consequences in one go. Chapter 7 closes the gap between *holomorphic* and *analytic*. Chapter 8 onwards uses analyticity.


## 5.2 Goursat's Theorem


### Theorem 5.1 (Goursat)


Let $\Omega \subseteq \mathbb{C}$
$\oint_{\partial \Delta} f(z)\,dz = 0.$). So $1/(z^2 + 4)$