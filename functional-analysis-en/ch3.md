# Chapter 3: Banach Spaces — Completeness and Its Consequences


Chapter 2 gave us normed spaces and their topology. The Riesz lemma showed that closed bounded sets fail to be compact in infinite dimensions, and we saw two non-equivalent norms on $C[0,1]$
Completeness is the second pillar of the subject. A normed space whose underlying metric is complete is called a **Banach space**. From Chapter 3 onward, Banach is the default working object. The reason is practical: nearly every theorem in the subject (the three big theorems of Part III, the Hahn-Banach corollaries, the spectral theory of Part VI) uses completeness in an essential way.


## 3.1 Completeness, defined and recapped


### Definition: Cauchy sequence


A sequence $(x_n)$
In plain language, the tails of a Cauchy sequence are arbitrarily small in diameter.


### Definition: Banach space


A normed space $(X, \|\cdot\|)$
A standard fact: every convergent sequence is Cauchy (triangle inequality). The opposite — that every Cauchy sequence converges — is what completeness adds.


A Banach space is the right setting for analysis on a normed space because limits can be invoked freely. In a non-Banach normed space, we may have a Cauchy sequence whose "limit" lives outside the space; we then either accept that we cannot find a limit in our setting, or we **complete** the space (Theorem 3.5 below).


## 3.2 Examples and non-examples


The verifications below are mostly recaps from prerequisites. We state each result and give either the full proof (when it is short) or the standard route.


### Theorem 3.1 ($L^{p}$
Let $1 \le p \le \infty$
### Proof sketch


The proof for $L^{p}$
For $\ell^{p}$
### Theorem 3.2 ($C[0,1]$
$C[0,1]$
### Proof


Let $(f_n)$
We show $f_n \to f$
It remains to show $f \in C[0,1]$
### Non-example: $C[0,1]$
We exhibit a Cauchy sequence in $(C[0,1], \|\cdot\|_{2})$
Let


$f_n(t) = \begin{cases} 0 &#x26; 0 \le t \le 1/2 - 1/n, \\ n(t - 1/2 + 1/n)/2 &#x26; 1/2 - 1/n &#x3C; t &#x3C; 1/2 + 1/n, \\ 1 &#x26; 1/2 + 1/n \le t \le 1. \end{cases}$