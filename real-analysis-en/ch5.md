# Chapter 5: Infinite Series — The Logic of Convergence Tests


An infinite series is what you get when you try to add infinitely many real numbers together. We write it $\sum_{n=1}^\infty a_n$
In calculus you computed sums of geometric series, and you learned a small bestiary of tests (comparison, ratio, root, integral, alternating). This chapter rebuilds those tests on the foundation of Chapters 3 and 4. Every test now comes with a proof, and the proofs reveal what each test is really doing: pushing the Cauchy criterion through a particular comparison.


The chapter culminates in Riemann's rearrangement theorem, the rigorous payoff of the teaser from Chapter 1: the sum of a conditionally convergent series depends on the order of summation. There is no "infinite addition is associative and commutative" once we leave absolute convergence.


## 5.1 Series as Sequences of Partial Sums


### Definition: Series and convergence


Given a sequence $(a_n)_{n \ge 1}$
So studying series is studying a specific kind of sequence (sequences of partial sums). Every result about sequences in Chapters 3 and 4 carries over, in particular the algebraic limit laws and the Cauchy criterion.


### Theorem 5.1 (Cauchy criterion for series)


The series $\sum a_n$
$\left|\sum_{k=n+1}^m a_k\right| &#x3C; \varepsilon.$ε.