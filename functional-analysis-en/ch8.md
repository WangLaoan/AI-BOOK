# Chapter 8: The Open Mapping and Closed Graph Theorems


**Difficulty note**: this chapter is the technical centrepiece of Part III. The Open Mapping Theorem (OMT) requires careful book-keeping with sums of balls and applications of Baire. Read with paper and pencil; budget two sittings.


The three theorems delivered here — OMT, the Inverse Mapping Theorem (a corollary), and the Closed Graph Theorem — all require **both** spaces to be Banach. Counterexamples in the absence of completeness will pin down where each hypothesis bites.


## 8.1 The Open Mapping Theorem


### Definition: open map


A function $f : X \to Y$
For linear maps, openness is equivalent (by translation and scaling) to the following: $f(B_X(0, 1))$
### Theorem 8.1 (Open Mapping Theorem)


Let $X, Y$
### Proof


We show $T(B_X(0, 1))$
**Step 1: $\overline{T(B_X(0, 1))}$


$X = \bigcup_{n=1}^{\infty} n B_X(0, 1) = \bigcup_{n=1}^{\infty} B_X(0, n)$
$Y = T(X) = \bigcup_{n=1}^{\infty} T(B_X(0, n)) = \bigcup_{n=1}^{\infty} n T(B_X(0, 1)).$ of $T$