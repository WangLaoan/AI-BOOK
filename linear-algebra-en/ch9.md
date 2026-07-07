# Chapter 9: Linear Independence, Basis, and Dimension


In Chapter 8, we built the four fundamental subspaces and described them geometrically as flat sets through the origin. But we have been vague about one crucial question: **how large is a subspace?** A line is "smaller" than a plane, which is "smaller" than all of $\mathbb{R}^3$
The answer requires two ideas: **linear independence** (the absence of redundancy in a set of vectors) and **dimension** (the minimal number of vectors needed to span a space). Together, they give us the right vocabulary to describe the geometry of subspaces quantitatively.


This chapter also answers a question from Chapter 1: why do the standard basis vectors $\mathbf{e}_1, \ldots, \mathbf{e}_n$
## 9.1 Linear Dependence and Independence


Recall from Chapter 1: the span of two parallel vectors is only a line, not a plane. The second vector "wastes" its effort by pointing in the same direction as the first. We said the two vectors are "redundant" — one can be expressed as a scalar multiple of the other.


The concept of linear independence captures exactly this: a set of vectors is linearly independent when no vector in the set is "redundant" (expressible as a linear combination of the others).


### Definition: Linear Independence


A set of vectors $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}$
$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k = \mathbf{0}$