# Chapter 8: Vector Spaces and Subspaces


We have been computing with vectors in $\mathbb{R}^n$
This suggests a powerful abstraction: **define a vector space** as any collection of objects where addition and scalar multiplication are defined and obey the eight axioms we already know. Then everything we prove about abstract vector spaces will automatically apply to all these diverse examples at once.


But the practical heart of this chapter is more concrete: understanding the **subspaces** that live inside $\mathbb{R}^n$
## 8.1 Abstract Vector Spaces


Consider three very different objects:


In each case, the rules of addition and scalar multiplication are exactly the same as in $\mathbb{R}^n$
The concept of a **vector space** captures precisely this shared structure. Once you verify those laws for any collection of objects, *everything* we prove about vector spaces in the abstract immediately applies — the rank-nullity theorem, bases, dimension, projections, eigenvalues. The abstraction is not for its own sake; it is a force multiplier.


### Definition: Vector Space


A **vector space** over $\mathbb{R}$


satisfying eight axioms for all $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$
| # | Axiom | Name |
|---|---|---|
| 1 | $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$
Commutativity of addition |
| 2 | $(\mathbf{u}+\mathbf{v})+\mathbf{w} = \mathbf{u}+(\mathbf{v}+\mathbf{w})$
Associativity of addition |
| 3 | There exists $\mathbf{0}$
Zero vector (additive identity) |
| 4 | For each $\mathbf{v}$
Additive inverses |
| 5 | $c(\mathbf{u}+\mathbf{v}) = c\mathbf{u} + c\mathbf{v}$
Distributivity over vector sum |
| 6 | $(c+d)\mathbf{v} = c\mathbf{v} + d\mathbf{v}$
Distributivity over scalar sum |
| 7 | $(cd)\mathbf{v} = c(d\mathbf{v})$
Associativity of scaling |
| 8 | $1\cdot\mathbf{v} = \mathbf{v}$
Identity for scaling |


The "vectors" do not have to be arrows. They just have to be objects that can be added and scaled in a way that satisfies these axioms.


### Important Examples


**1. $\mathbb{R}^n$ Addition and scaling are component-wise. This is our primary workspace.


**2. The space of polynomials of degree $\leq n$ Elements are expressions like $p(t) = a_0 + a_1t + a_2t^2 + \cdots + a_nt^n$
**Example.** In $\mathcal{P}_2$
This is a vector space! And it has exactly three "basis polynomials": $1, t, t^2$
**3. The space of $m \times n$ Addition is matrix addition; scaling is scalar multiplication. The zero vector is the zero matrix. This space has dimension $mn$
**4. The space of continuous functions on $[0,1]$ Elements are continuous functions $f: [0,1] \to \mathbb{R}$
This is an **infinite-dimensional** vector space — no finite list of functions spans it. But it is genuinely a vector space. In Chapter 16, we will define the inner product $\langle f, g\rangle = \int_0^1 f(t)g(t)\,dt$
### What Is NOT a Vector Space


The set $\{x \in \mathbb{R} : x \geq 0\}$
The set of solutions to $A\mathbf{x} = \mathbf{b}$
### Common Misconception


Students sometimes think that "abstract" vector spaces (functions, polynomials) are harder than $\mathbb{R}^n$
## 8.2 Subspaces


Working inside a vector space $V$
### Definition: Subspace


A subset $H$


These three conditions ensure that all the vector space axioms are inherited from $V$
**The shortcut check:** Conditions 2 and 3 can be combined: $H$
Why must we check the zero vector separately? Because condition 2 alone doesn't guarantee it: the set $\{(x, y) : x + y = 1\}$
> **Geometric Key:** A subspace is a flat, linear subset of space that passes through the origin. In $\mathbb{R}^3$


### Subspace Tests in Practice


To verify something is a subspace, we check three things. To show it is NOT a subspace, we just find ONE counterexample to any condition.


**Example (is a subspace).** $H = \left\{\begin{pmatrix} a \\ b \\ 0 \end{pmatrix} : a, b \in \mathbb{R}\right\}$ab0