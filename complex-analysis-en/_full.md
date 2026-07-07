# Chapter 1: The Complex Plane — Algebra, Geometry, Topology


Suppose someone hands you a pair of real numbers $(a, b)$
$(a, b) \cdot (c, d) = (ac - bd,\; ad + bc)$

---

# Chapter 2: Complex Functions — Continuity and the Cauchy–Riemann Equations


A function from $\mathbb{C}$
Complex analysis, however, asks for a stricter form of differentiability: that the function look, near each point, *like multiplication by a single complex number*. Recall from Chapter 1 that multiplication by a complex number is scaling + rotation. The complex-differentiable functions are the ones whose best linear approximation at each point is a scaling + rotation. That is a much smaller class than the real-differentiable functions, whose best linear approximations are arbitrary linear maps of $\mathbb{R}^2$
The smallness of this class is the secret. The function $f(z) = \bar z$
This chapter develops complex differentiability, derives the Cauchy–Riemann equations from it, and walks through a few diagnostic examples that train your intuition for what holomorphicity means and what it does not mean.


## 2.1 Functions $\mathbb{C} \to \mathbb{C}$
Throughout this chapter, $\Omega \subseteq \mathbb{C}$
$f(z) = u(x, y) + i v(x, y),$ as $(s, t) \to 0$

---

# Chapter 3: Power Series in $\mathbb{C}$
In real analysis you met power series as a tool: Taylor expansions of $e^x$
That last sentence is the key to this chapter. In real calculus, $\sin x$
This chapter does three things:


1. Sets up convergence of power series in $\mathbb{C}$
Defines $\exp, \cos, \sin$
Introduces the complex logarithm (the first multi-valued function we have to handle carefully) and the principal branch.


This is also where *branch discipline* begins. Every multi-valued function from this chapter onward appears with its branch named and its branch cut declared.


## 3.1 Power Series and Radius of Convergence


A *power series* centered at $z_0 \in \mathbb{C}$
$\sum_{n = 0}^\infty a_n (z - z_0)^n,$k=2∑n(kn)rn−k∣h∣k−1=∣h∣k=2∑n(kn)rn−k∣h∣k−2≤∣h∣⋅(2!)⋅11k=0∑n−2(k+2n)rn−k−2∣h∣k.

---

# Chapter 4: Line Integrals in $\mathbb{C}$
We have an algebraic theory of complex derivatives (Chapter 2) and an algebraic theory of complex power series (Chapter 3). What complex analysis adds, and what makes it explosively more powerful than real calculus, is *integration along curves*. The line integral


$\int_\gamma f(z)\,dz$M⋅L(γ).

---

# Chapter 5: Cauchy's Theorem — The First Versions


*Difficulty note.* This chapter is technically demanding. Goursat's theorem (§5.2) requires a careful estimate over a sequence of nested triangles, with every constant tracked explicitly; the homotopy form of Cauchy's theorem (§5.4) requires a clean subdivision argument over the homotopy square. Both proofs reward slow reading. The reward is large: Cauchy's theorem is the structural fact from which the rest of complex analysis flows.


The pattern that emerged in Chapter 4 was: holomorphic + good domain = path-independent integral = primitive exists = closed curves give zero. We now make the "good domain" hypothesis precise. The cleanest version is on a *star-shaped* open set (§5.3); the form actually used in applications is on a *simply connected* open set, accessed via *homotopy* (§5.4).


To get there, we first need a base case: the integral of a holomorphic function around the boundary of a *closed triangle* is zero. This is **Goursat's theorem** (§5.2), and it is the only place in the chapter where we do real ε-δ work. Everything else descends from it.


## 5.1 Setting the Stage


Recall the question that ended Chapter 4. We saw that holomorphic functions on $\mathbb{C}$
A natural conjecture: *on a domain with no holes (a simply connected open set), every holomorphic function has a primitive*. If true, the path-independence of the integral and the vanishing on closed curves both follow. This is Cauchy's theorem.


We will prove it in three layers:


- §5.2: Goursat's theorem — closed triangle, integrand holomorphic on an open set containing the triangle.
- §5.3: Cauchy on star-shaped domains — constructing a primitive directly from the star center.
- §5.4: Cauchy in homotopy form — extending to general simply connected domains via homotopy.


After this chapter, the rest of the book proceeds at a different pace. Chapter 6 deduces Cauchy's integral formula and an avalanche of consequences in one go. Chapter 7 closes the gap between *holomorphic* and *analytic*. Chapter 8 onwards uses analyticity.


## 5.2 Goursat's Theorem


### Theorem 5.1 (Goursat)


Let $\Omega \subseteq \mathbb{C}$
$\oint_{\partial \Delta} f(z)\,dz = 0.$). So $1/(z^2 + 4)$

---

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

---

# Chapter 7: Power Series Representation — Holomorphic = Analytic


Chapter 2 introduced *holomorphic* (complex differentiable on an open set). Chapter 3 introduced *power series* (and showed they define holomorphic functions on the disk of convergence). Chapter 6 proved that *holomorphic functions are infinitely differentiable*. We can now close the loop: every holomorphic function is *locally* a power series, with radius of convergence equal to the distance to the nearest singularity. Hence in $\mathbb{C}$
This is one of the chief structural facts of complex analysis. In real analysis the distinction matters: there are smooth ($C^\infty$
## 7.1 The Geometric Series Trick


The technical heart of this chapter is a single algebraic identity. For $|t| &#x3C; 1$
$\frac{1}{1 - t} = \sum_{n = 0}^\infty t^n,$, expand:

---

# Chapter 8: Zeros, the Identity Theorem, and Analytic Continuation Introduced


In Chapter 7 we established that holomorphic functions are locally power series. This chapter exploits the local power-series structure to derive two of the most powerful rigidity statements in mathematics.


The identity theorem says, in operational terms: *to specify a holomorphic function on a connected domain, you only need to specify its values on a set with an accumulation point.* For instance, the value on a small arc, a small disk, an interval of the real axis, or a discrete sequence converging to an interior point — any such data uniquely determines a holomorphic function on the whole connected domain.


This rigidity is the source of *analytic continuation* (§8.3 in preview, with the full theory in Chapter 18): given a holomorphic function on a small domain, there is essentially at most one way to extend it to a larger domain while preserving holomorphy.


## 8.1 Isolated Zeros and the Order of a Zero


### Definition: Zero of a holomorphic function


Let $f : \Omega \to \mathbb{C}$
### Theorem 8.1 (Isolated zeros)


Let $f : \Omega \to \mathbb{C}$
*Proof.* Let $z_0 \in \Omega$
$f(z) = \sum_{n = 0}^\infty a_n(z - z_0)^n,\qquad a_n = \frac{f^{(n)}(z_0)}{n!}.$← PreviousPower Series Representation — Holomorphic = AnalyticNext →Laurent Series and the Classification of Singularities•*Analytic continuation makes its entrance here as a quiet uniqueness statement, and by Chapter 18 it will have grown into a whole geometric theory. Want to think together about why the connectedness hypothesis really cannot be dropped from any of these statements?

Download FreeSocratopia · No reading required · No language barrier

---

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

---

# Chapter 10: Residues and the Residue Theorem


The diagnostic from Chapter 4, $\oint_{|z|=1}z^n\,dz = 2\pi i\delta_{n, -1}$
This chapter develops the residue theorem in three steps:


1. Define the *residue* $\operatorname{Res}(f, z_0)$
Develop computational formulas for residues at poles (the residue is rarely computed from the full Laurent expansion; usually a shortcut works).
2. State and prove the residue theorem.


The chapter is the structural prerequisite for Chapters 11 (real integrals via residues) and 12 (sums of series via residues), where the residue theorem becomes a computational engine.


## 10.1 The Residue at an Isolated Singularity


### Definition: Residue


Let $f$
$f(z) = \sum_{n = -\infty}^\infty a_n(z - z_0)^n.$. Residue $= \pi\cos(\pi n)/((-1)^n\pi) = (-1)^n/(-1)^n = 1$

---

# Chapter 11: Real Integrals via Residues


*Difficulty note.* This is the book's heaviest computational chapter. Six contour templates; four worked in full with every parametrization and ML estimate explicit, two sketched with pointers to the standard references. The chapter is delicate not because the ideas are subtle but because the bookkeeping is exacting: every contour described in explicit parametrization, every arc estimate proven with named constants, every branch of every multi-valued function declared.


This is where the residue theorem earns its reputation as a computational tool. Real integrals that resist real-variable methods, like $\int_{-\infty}^\infty dx/(1 + x^2)^n$
The four worked templates are:


The two sketched templates are:


Each fully worked template includes: contour, parametrization, list of poles, ML estimate for the contour arcs that need to vanish in a limit, and the residue calculation.


## 11.1 Template 1: $\int_{-\infty}^\infty R(x)\,dx$
**Setup.** Let $R(x) = P(x)/Q(x)$
**Contour.** $\Gamma_R$
(a) The segment from $-R$
The contour $\Gamma_R$
**Residue theorem.**


$\oint_{\Gamma_R} R(z)\,dz = 2\pi i\sum_{\substack{\text{poles}\\\text{Im}>0}}\operatorname{Res}(R, z_0),$πR⋅RdegQ−degPC=RdegQ−degP−1πC.

---

# Chapter 12: Sums of Series and More Applications


The residue theorem evaluates closed-curve integrals. Some of those integrals, with a clever choice of integrand, *equal* infinite sums. The mechanism: integrate a function with simple poles at every integer (so its residues encode the terms of the sum), bound the integral over a large contour, and extract the sum as the negative of the residues at any *other* poles of the integrand.


The chapter's anchor is one of the most famous results in mathematics: $\sum_{n=1}^\infty 1/n^2 = \pi^2/6$
## 12.1 The Summation Kernel $\pi\cot(\pi z)$
### The structure of $\pi\cot(\pi z)$
The function $\pi\cot(\pi z) = \pi\cos(\pi z)/\sin(\pi z)$
1. **Poles at every integer.** $\sin(\pi z) = 0$
2. **Residue at $z = n$ Computed in Ch 10 Example 10.5: $\operatorname{Res}(\pi\cot(\pi z), n) = \pi\cos(\pi n)/(\pi\cos(\pi n)) = 1$
3. **Bounded on large squares.** As $|z| \to \infty$


The combination of (2) and (3) is what makes $\pi\cot(\pi z)$
### Lemma 12.1 (Boundedness of $\cot(\pi z)$
For each positive integer $N$
$|\cot(\pi z)| \leq M\quad\text{for all }z \in \Gamma_N.$

---

# Chapter 13: The Argument Principle, Rouché, Open Mapping, Maximum Modulus


*Difficulty note.* This is a dense chapter. Four major results, each with full statement, proof, and applications:


1. **The argument principle.** $(1/2\pi i)\oint_\gamma f'/f\,dz = N - P$
**Rouché's theorem.** If $|f - g| &#x3C; |f| + |g|$
**Open mapping theorem.** A nonconstant holomorphic function maps open sets to open sets.


All four are connected: the argument principle reads zero counts, Rouché compares zero counts of two functions, open mapping gives the geometric content of "locally invertible," maximum modulus gives global growth control. Together they describe the *geometric* face of holomorphicity (Thread C from the syllabus).


## 13.1 The Argument Principle


### Theorem 13.1 (Argument principle)


Let $\Omega \subseteq \mathbb{C}$
$\frac{1}{2\pi i}\oint_\gamma\frac{f'(z)}{f(z)}\,dz = N - P.$← PreviousSums of Series and More ApplicationsNext →Conformal Mappings — Möbius Transformations•*The anchor is Rouché applied to perturbations of z to the n: in a large enough disk, z to the n plus lower-order junk has exactly n zeros — the geometric heart of the Fundamental Theorem of Algebra. Want to estimate the critical radius together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Conformal Mappings — Möbius Transformations


The CR equations (Chapter 2) said that holomorphic functions, at points where the derivative is nonzero, have Jacobians that are *rotations + scalings*. Such linear maps preserve angles. So holomorphic functions, locally and away from critical points, *preserve angles*. They are *conformal*.


Conformality is the geometric face of holomorphy. The fact that "complex multiplication is rotation + scaling" generalizes from the linear case (Chapter 1) to the nonlinear case (locally, Chapter 2 via CR) to the global case (in this chapter and the next, via Möbius transformations and the Riemann mapping theorem).


This chapter develops the family of *Möbius transformations* — the simplest, cleanest conformal maps. Möbius transformations are the conformal automorphisms of the Riemann sphere $\widehat{\mathbb{C}}$; they form a group; they are uniquely determined by their action on three points; and they constitute the basic building blocks for constructing conformal maps between standard domains.

---

# Chapter 15: The Schwarz Lemma and the Geometry of Holomorphic Self-Maps


Chapter 14 introduced Möbius transformations as the simplest conformal maps. This chapter specializes to *self-maps of the disk*: holomorphic functions $f : \mathbb{D} \to \mathbb{D}$
From the Schwarz lemma flows:


- The classification of conformal automorphisms of the disk as a specific family of Möbius transformations.
- The Schwarz–Pick lemma, which extends Schwarz to arbitrary base points and reveals the *hyperbolic metric* on the disk.


## 15.1 The Schwarz Lemma


### Theorem 15.1 (Schwarz Lemma)


Let $f : \mathbb{D} \to \mathbb{D}$


*Proof.* Define $g(z) = f(z)/z$
For $|z| = r &#x3C; 1$
$|g(z)| \leq \max_{|w| = r}|g(w)| &#x3C; 1/r\quad\text{for}\quad z \in \overline D(0, r).$; then $a = \sqrt 2$

---

# Chapter 16: Harmonic Functions and the Mean Value Property


We have spent fifteen chapters on holomorphic functions. Now we look at their *real and imaginary parts* — which are harmonic functions on the underlying domain. The relationship is fundamental:


This chapter develops:


- The mean value property for harmonic functions, descending from Cauchy's integral formula.
- The maximum principle for harmonic functions.
- The Poisson formula, which expresses the value of a harmonic function on a disk in terms of its boundary values.
- The Dirichlet problem on the disk: given boundary values, find the unique harmonic function in the interior with those boundary values.


Harmonic functions are the real-variable face of complex analysis: they bridge complex analysis with PDE theory, potential theory, and probability (Brownian motion).


## 16.1 Harmonic Functions


### Definition: Harmonic function


A function $u : \Omega \to \mathbb{R}$
$\Delta u := u_{xx} + u_{yy} = 0\quad\text{on }\Omega.$← PreviousThe Schwarz Lemma and the Geometry of Holomorphic Self-MapsNext →The Riemann Mapping Theorem•*Next chapter is the book's geometric climax — the Riemann mapping theorem — and its proof leans on the harmonic-conjugate construction we just built. Want to walk into it together with these tools fresh in hand?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 17: The Riemann Mapping Theorem


*Difficulty note.* This is the second-heaviest chapter of the book (after Ch 11). The Riemann mapping theorem is one of the most surprising results in mathematics, and its proof requires significant machinery. We take *Arzelà–Ascoli* as a stated standard input (referenced to Conway *Functions of One Complex Variable I*, Ch VII §1.23, or Folland *Real Analysis* Ch 4), and prove *Montel's theorem* from it. The proof strategy itself — *maximizing $|f'(z_0)|$ — is one of the most elegant in analysis.


## The Theorem


### Theorem 17.1 (Riemann Mapping Theorem)


Let $\Omega \subsetneq \mathbb{C}$
Furthermore, after fixing a base point $z_0 \in \Omega$
### Why it is shocking


The Riemann mapping theorem says: *any* simply connected proper open subset of $\mathbb{C}$
This is utterly different from real-variable conformal geometry, where the shape of a domain matters enormously. In complex analysis, the rigidity-of-holomorphic-maps + topological-conformal-equivalence machinery collapses an entire universe of shapes to one.


### The excluded cases


The theorem requires $\Omega \neq \mathbb{C}$
Simply connected proper open subsets of $\mathbb{C}$
## 17.2 Preliminaries: Normal Families and Montel's Theorem


Before the main proof, we develop two pieces of standard machinery.


### Definition: Normal family


A family $\mathcal{F}$
This is *sequential compactness* in the topology of uniform convergence on compacts.


### Lemma 17.2 (Cauchy estimates give equicontinuity)


A family $\mathcal{F}$
*Proof.* Let $K \subseteq \Omega$
$|f'(z)| \leq M/r_j\quad\text{for }z \in D(z_j, r_j).$, a branch of the square root on $\Omega$

---

# Chapter 18: Analytic Continuation and Monodromy


The logarithm $\log z$
This chapter formalizes the situation. *Analytic continuation along a path* generalizes "extend a holomorphic function from a small domain to a larger one." *Monodromy* describes how the continuation depends on the homotopy class of the path. *Riemann surfaces* are the natural multi-valued home for these continued functions — making them single-valued at the cost of expanding the domain.


We develop:


- Analytic continuation along a curve (§18.1).
- The *monodromy theorem*: continuations along homotopic paths agree on simply connected domains (§18.2).
- *Sheaves of germs* (mentioned, not developed) and the modern framework (§18.3).
- *Riemann surfaces* (introduced informally, depth out of scope; §18.4).


The chapter is the gateway to a vast subject: the global theory of multi-valued holomorphic functions, with applications to algebraic geometry, number theory, and mathematical physics.


## 18.1 Analytic Continuation Along a Curve


### Definition: Function element


A *function element* is a pair $(f, U)$
Two function elements $(f, U)$
### Definition: Continuation along a curve


Let $\gamma : [0, 1] \to \mathbb{C}$


In words: starting from the initial function element $(f_0, U_0)$
### Existence


Analytic continuation along a given curve may or may not exist. *Sufficient condition*: if there is a neighborhood $N$
### Example: continuation of $\sqrt z$

---

# Chapter 19: A Glimpse Beyond


This chapter is a "coda" — pointers to subjects beyond the scope of this book. Each section briefly states a theorem or describes a subject, with intuition and an indication of where to read more. No proofs; honest about what's beyond reach.


The point is to map the territory the reader has *not* covered, so they can decide where to read next. Complex analysis is the entry point to a vast network of advanced subjects; this chapter points to six of them.


## 19.1 Picard's Theorems


We met Casorati–Weierstrass in Chapter 9: near an essential singularity, the image of every punctured neighborhood is dense in $\mathbb{C}$
### Theorem 19.1 (Picard's Great Theorem — stated only)


Let $f$
The exception is exemplified by $e^{1/z}$
### Picard's Little Theorem


A direct consequence:


### Theorem 19.2 (Picard's Little Theorem)


Every nonconstant entire function takes every value with at most one exception.


The exception: $e^z$
These theorems are remarkable: a single condition (entirety or essential singularity) forces the function to be *almost surjective*. The proof requires *Schottky's theorem*, *Bloch's theorem*, and the *normal family* machinery from Chapter 17, generalized to families of functions avoiding multiple values. The chain of theorems builds up over a few hundred pages of *Stein–Shakarchi Vol II*; we do not pursue this.


## 19.2 The Gamma Function


### Definition (Euler integral)


For $\operatorname{Re} s > 0$
$\Gamma(s) := \int_0^\infty t^{s - 1}e^{-t}\,dt.$

---

# Chapter 20: Reading the Subject Further


This is the book's closing chapter. We list the classical texts in complex analysis, with one-paragraph characterizations, and reflect on what the reader has gained.


## 20.1 Recommended Reading


The list is organized by character: textbooks (for systematic re-study), reference works (for looking up specific topics), and pointers to adjacent subjects.


### Lars V. Ahlfors, *Complex Analysis* (3rd ed., 1979)


The canonical graduate text in complex analysis for decades. Beautifully written, elegant, and famously *terse*. Ahlfors's exposition rewards careful reading: each sentence is dense with meaning, and proofs are written at a level of compression that demands the reader fill in steps. The first half (Chapters 1–4) covers what this book covers, plus the homological form of Cauchy's theorem; the second half (Chapters 5–8) treats Riemann surfaces, normal families, and conformal mapping in greater depth than we have done. If you want to see what *elegance* looks like in mathematical prose, read Ahlfors.


### John B. Conway, *Functions of One Complex Variable I* (2nd ed., 1978) and *II* (1995)


The standard graduate text in many programs. Conway is more *expository* than Ahlfors — he explains, he motivates, he gives complete proofs with no skipped steps. Volume I covers the material of this book and more, including a careful treatment of normal families (Ch VII) and the Riemann mapping theorem (Ch VII–VIII). Volume II extends to topics like infinite products, Mittag–Leffler theorem, the Gamma function, Picard's theorem, and Hardy spaces. If you want a thorough, careful, well-explained treatment, read Conway.


### Elias Stein and Rami Shakarchi, *Complex Analysis* (2003)


The second volume of the Princeton Lectures in Analysis series, this is a modern (early 21st century) introduction to complex analysis at the upper-undergraduate / first-year-graduate level. Beautiful pedagogically: each chapter culminates in striking results, and the proofs are clean and reader-friendly. Includes treatments of: the residue theorem with many applications (Ch 3); the Riemann mapping theorem (Ch 8); analytic continuation (Ch 9); and the Gamma and zeta functions in some detail. Excellent companion or alternative to Ahlfors and Conway. Volume II of the same series (Princeton Lectures IV, *Selected Topics in Complex Analysis*) covers more advanced subjects.


### Serge Lang, *Complex Analysis* (4th ed., 1999)


Another classic. Lang's prose is direct, concise, and rigorous. Includes a careful treatment of Cauchy's theorem and analytic continuation; the residue theorem with many real-integral applications; the Riemann mapping theorem; and elliptic functions in detail. Lang's coverage of elliptic functions is particularly strong — he develops the Weierstrass $\wp$
### Tristan Needham, *Visual Complex Analysis* (1997)


A *visual* approach: every concept illustrated with a picture, every theorem motivated geometrically. Needham's book is a wonderful complement to a more traditional treatment like this one or Ahlfors. The pictures convey insights that words struggle to express — the conformal mapping of various domains, the geometry of holomorphic functions, the Riemann surface of $\log$
### Reinhold Remmert, *Theory of Complex Functions* (1991) and *Classical Topics in Complex Function Theory* (1998)


Two volumes by a leading expositor of 20th-century complex analysis. Remmert combines historical perspective with modern rigor; he gives the *story* of how each theorem was discovered, who proved what when, and what the original motivations were. *Theory of Complex Functions* is at the upper-undergraduate level; *Classical Topics* extends to advanced material like infinite products, the Mittag–Leffler theorem, and elliptic functions. Excellent if you want historical context.


### Walter Rudin, *Real and Complex Analysis* (3rd ed., 1987)


Rudin's "big book" combines real and complex analysis in a single graduate-level treatise. The complex analysis half (Chapters 10–19) is at a high level: Rudin develops the subject in a measure-theoretic context, with applications to Banach spaces, Hilbert spaces, and other functional-analytic settings. Not a first introduction — start with one of the books above. After this book, Rudin is a useful reference for the connections between complex analysis and functional analysis.


### Henri Cartan, *Elementary Theory of Analytic Functions of One or Several Complex Variables* (1963)


A short, elegant introduction by a master of the French analytic-functions school. Cartan develops the theory cleanly, with an early introduction to *several* complex variables in the final chapters. For a glimpse of what several complex variables looks like at the introductory level, read Cartan's last chapters.


## 20.2 Pointers to Adjacent Subjects


The reader who finishes this book is well-positioned to read in any of these directions.


### Functional Analysis


The connections between complex analysis and functional analysis are deep. *Banach spaces, Hilbert spaces, operator theory, and spectral theory* all draw on complex-analytic methods (resolvents are meromorphic functions; spectra are essential for Hilbert-space theory). Standard references: Rudin *Functional Analysis*, Conway *A Course in Functional Analysis*, Reed–Simon *Methods of Modern Mathematical Physics* Vols I–IV.


### Algebraic Topology


The fundamental group $\pi_1$
### Analytic Number Theory


The Riemann zeta function and its functional equation (Chapter 19) are the entry point into analytic number theory. Standard texts: Apostol *Introduction to Analytic Number Theory*, Davenport *Multiplicative Number Theory*, Iwaniec–Kowalski *Analytic Number Theory*. Connection to this book: the same complex-analytic techniques (residues, contour integration, analytic continuation) extend with new content.


### Riemann Surfaces


Chapter 18's informal introduction to Riemann surfaces is the entry point. Deep treatments: Forster *Lectures on Riemann Surfaces*, Donaldson *Riemann Surfaces*, Miranda *Algebraic Curves and Riemann Surfaces*, Farkas–Kra *Riemann Surfaces*. These take Chapter 18's monodromy as the starting point and build the theory of compact Riemann surfaces, their associated algebraic curves, and the uniformization theorem.


### Several Complex Variables and Complex Geometry


A different subject, despite the name. Standard texts: Krantz *Function Theory of Several Complex Variables*, Hörmander *An Introduction to Complex Analysis in Several Variables*, Griffiths–Harris *Principles of Algebraic Geometry* (the latter for the algebraic-geometric flavor).


### Mathematical Physics


Complex analysis underlies vast swaths of mathematical physics: contour integration in scattering theory, residue methods in quantum field theory, Riemann surface theory in string theory, conformal field theory in 2D statistical mechanics. Pointers: Polchinski *String Theory* (uses Riemann surface theory heavily); Reed–Simon (mentioned above); Di Francesco–Mathieu–Sénéchal *Conformal Field Theory*.


## 20.3 Closing Reflection


The reader who arrives at this page has worked through twenty chapters of careful mathematical prose. Let us pause and inventory.


**What the reader can do.**


- *Compute residues* at simple poles, poles of arbitrary order, and isolated essential singularities (Chapter 10), and use the *residue theorem* to evaluate real integrals via standard contour templates (Chapter 11) and sums of series via summation kernels (Chapter 12).
- *Manipulate holomorphic functions* freely: form Taylor and Laurent series, classify singularities, deduce zeros and poles from local expansions, apply the identity theorem and analytic continuation (Chapters 7, 8, 9, 18).
- *Construct conformal maps* between standard domains using Möbius transformations and elementary functions; apply the Schwarz lemma to bound derivatives; recognize the Riemann mapping theorem as the structural fact behind all simply connected domains (Chapters 14, 15, 17).
- *Prove* the central theorems with their proper hypotheses: Cauchy's theorem (Chapter 5), Cauchy's integral formula (Chapter 6), the residue theorem (Chapter 10), the argument principle and Rouché's theorem (Chapter 13), the Riemann mapping theorem (Chapter 17).
- *Recognize* harmonic functions as the real parts of holomorphic functions on simply connected domains, and use the mean value property and maximum principle for both (Chapter 16).
- *Argue topologically*: simple connectedness, monodromy, winding numbers — and use these to reason about which holomorphic phenomena are global versus local (Chapters 5, 17, 18).


**What the reader has experienced.**


- The *cascading rigidity* of holomorphic functions: complex differentiable once implies infinitely differentiable, implies analytic, implies bounded entire is constant, implies the Fundamental Theorem of Algebra. The chain of consequences from a single local condition is one of mathematics's most beautiful rigid structures.
- The *unity of complex analysis*: integration is topological; geometry of holomorphic functions is conformal; the disk is hyperbolic; the Riemann mapping theorem identifies all simply connected proper subdomains. The subject is *one piece* despite its many ingredients.


**What the reader can do next.**


A first-year graduate course in *functional analysis*: the spectral theory of bounded and unbounded operators, with the resolvent set and spectrum sitting in $\mathbb{C}$
A first-year graduate course in *algebraic topology*: the fundamental group, covering spaces, and homology theory generalize the simple-connectedness and monodromy ideas of Chapters 5 and 18. Read Hatcher.


A serious reading of Stein–Shakarchi's *Complex Analysis* (Vol II of the Princeton Lectures): builds on this book with topics like Mittag–Leffler, the Gamma function, and analytic number theory.


Or Ahlfors's *Complex Analysis*: a re-treatment of the same material with the elegance and concision of one of the masters.


Whatever direction the reader chooses, the foundations of this book — complex differentiability, Cauchy's theorem, holomorphic = analytic, the residue theorem, the Riemann mapping theorem — are the floor on which the rest of complex analysis stands.


**A final word.**


Complex analysis is widely called the most beautiful subject in mathematics. We hope the reader who has worked through this book understands *why*: not from vague enthusiasm but from the economy of its arguments. *Three lines from Liouville to the Fundamental Theorem of Algebra.* *One residue captures the closed-curve integral around a singularity.* *One condition (complex differentiability) cascades to a whole subject.*


The reader now has the tools to admire — and to extend, and to apply — this beauty.


Welcome to the rest of complex analysis.


## Exercises


This closing chapter has no formal exercises. The reader is invited to:


- Skim a chapter of Ahlfors and notice how concise the prose is compared to this book.
- Read Needham's first chapter and notice how visual it is.
- Read Stein–Shakarchi's Chapter 8 (Riemann mapping theorem) and compare to our Chapter 17.
- Pick one of the adjacent subjects (functional analysis, analytic number theory, Riemann surfaces, etc.) and skim a chapter of a standard text.
- Ask yourself: which result in this book did you find most beautiful, and why?


---


*© SocraLab. This book is published exclusively on [Socratopia](https://socratopia.app) and is intended for personal learning use only. Reproduction, redistribution, or commercial use of this content — in whole or in part — is prohibited without written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousA Glimpse Beyond•*There's no final exam — just an invitation: pick one book from the list and notice how it treats something we already covered. Which one do you most want to open first?

Download FreeSocratopia · No reading required · No language barrier

---