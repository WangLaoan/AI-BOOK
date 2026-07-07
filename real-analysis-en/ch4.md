# Chapter 4: Cauchy Sequences and Why Completeness Matters


> *This is one of the harder chapters in the book. It is the chapter where completeness reveals its power, and it is where most readers first feel that they are doing analysis rather than refined calculus. Take it slowly. If the proof of Theorem 4.3 does not land the first time, read it again.*


In Chapter 3 we defined what it means for a sequence to converge to a limit $L$
This is the question Augustin-Louis Cauchy took up in the 1820s. His answer, the Cauchy criterion, is the workhorse of analysis: a sequence in $\mathbb{R}$
The depth in this chapter is in proving that the criterion suffices. The direction "convergent implies Cauchy" is easy and works in any ordered field. The reverse direction, "Cauchy implies convergent," is the deep one: it is essentially equivalent to the completeness of $\mathbb{R}$
## 4.1 The Cauchy Criterion


### Definition: Cauchy sequence


A sequence $(a_n)$
$\text{for every } \varepsilon > 0, \text{ there exists } N \in \mathbb{N} \text{ such that } |a_m - a_n| &#x3C; \varepsilon \text{ for all } m, n \ge N.$ to $n$