# Chapter 7: Continuous Functions — ε-δ Becomes Second Nature


You have used the word "continuous" in calculus, probably with a working definition like "the graph can be drawn without lifting the pen." That picture is useful, and for graphs you can actually draw, it is mostly right. But to do analysis, we need a precise definition that works for *all* functions, including the ones whose graphs you cannot draw (the Dirichlet function, Thomae's function, the Weierstrass function from Chapter 1).


The precise definition is the ε-δ definition, an analogue of the ε-N definition of sequence convergence in Chapter 3. After this chapter, the ε-δ language will be the daily working vocabulary of the book.


## 7.1 Two Definitions of Continuity


### Definition: Continuity at a point (ε-δ form)


Let $f : D \to \mathbb{R}$
$\text{for every } \varepsilon > 0, \text{ there exists } \delta > 0 \text{ such that } |x - c| &#x3C; \delta \text{ and } x \in D \text{ imply } |f(x) - f(c)| &#x3C; \varepsilon.$