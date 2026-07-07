# Chapter 9: Laurent Series and the Classification of Singularities


*Difficulty note.* This chapter is on the heavier side. Laurent series (§9.1) generalize Taylor series to bilateral expansions on annuli; the classification of isolated singularities (§9.2) into three types — removable, pole of order $m$
Chapter 7 said: every holomorphic function on an open set is locally a power series. But what about a function that is holomorphic on a *punctured* disk $D(z_0, R)\setminus\{z_0\}$
By the end of the chapter you can:


- Compute the Laurent expansion of a function around an isolated singularity.
- Identify the principal part (the negative-power terms) and use its structure to classify the singularity.
- Recognize removable singularities (principal part zero), poles of order $m$
Apply Casorati–Weierstrass: near an essential singularity, the function takes values densely close to every complex number.


The chapter ends by defining *meromorphic* functions, which Chapter 10 will use throughout in the residue theorem.


## 9.1 Laurent Series


### Definition: Laurent series


A *Laurent series* centered at $z_0$
$\sum_{n = -\infty}^\infty a_n (z - z_0)^n = \cdots + \frac{a_{-2}}{(z - z_0)^2} + \frac{a_{-1}}{z - z_0} + a_0 + a_1(z - z_0) + a_2(z - z_0)^2 + \cdots,$