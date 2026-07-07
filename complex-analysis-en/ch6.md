# Chapter 6: Cauchy's Integral Formula and Its Immediate Consequences


In Chapter 5 we proved Cauchy's theorem: the integral of a holomorphic function around a closed curve in a simply connected domain is zero. That single fact is the technical foundation. Chapter 6 reaps the harvest. Five theorems will follow in cascade:


1. **Cauchy's integral formula.** The value of a holomorphic function at any interior point is determined by its values on a surrounding circle.
2. **Cauchy's formula for derivatives.** All derivatives of a holomorphic function are also given by circle integrals — in particular, *holomorphic functions are infinitely differentiable*.
3. **Cauchy's estimates.** $|f^{(n)}(z_0)|$
**Liouville's theorem.** Every bounded entire function is constant.
4. **The Fundamental Theorem of Algebra.** Every nonconstant complex polynomial has a complex root.


And as a bonus, **Morera's theorem**, the partial converse to Goursat, provides a slick characterization of holomorphic functions in terms of triangle integrals.


These five facts together change the subject. Holomorphic functions are *very* rigid: their values on a circle determine their values inside; their growth is controlled by their boundary values; bounded ones are trivial; nonconstant ones detect topology. Real-variable calculus has no analogue of any of this.


## 6.1 Cauchy's Integral Formula


### Theorem 6.1 (Cauchy's integral formula)


Let $\Omega \subseteq \mathbb{C}$
$f(z) = \frac{1}{2\pi i}\oint_{|w - z_0| = r}\frac{f(w)}{w - z}\,dw,$, $z = e^{-2\pi i/3} = -1/2 - i\sqrt 3/2$