# Chapter 3: Sequences and Limits — The ε-δ (well, ε-N) of It All


A sequence of real numbers is a function from $\mathbb{N}$
You have computed with sequences in calculus. You computed limits at infinity. You said things like "the sequence $1/n$
The answer is one of the most important pieces of vocabulary in mathematics, and you will use it in some form in every chapter of this book. It is called the ε-N (or ε-δ, depending on context) definition of a limit, and it was invented in the 1820s and refined over the following decades because the imprecise version had started to cause real trouble.


This chapter introduces the definition, builds intuition through worked examples, proves the algebraic laws of limits, and develops three tools we will use repeatedly: the monotone convergence theorem, the Bolzano-Weierstrass theorem, and the lim sup / lim inf machinery for sequences that fail to converge.


## 3.1 The ε-N Definition of Convergence


Suppose someone says "the sequence $a_n$
The naive answer is: the values $a_n$
Here is the right one.


### Definition: Convergence of a sequence


Let $(a_n)$
$\text{for every } \varepsilon > 0, \text{ there exists } N \in \mathbb{N} \text{ such that } |a_n - L| &#x3C; \varepsilon \text{ for all } n \ge N.$n+1n−(n+1)