# Chapter 1: Why Calculus Needed Rebuilding, A Tour of What Goes Wrong


Most of mathematics is built twice. The first time, you build it for use: you compute, you apply, you trust the rules. The second time, if you go on, you build it for understanding: you ask why the rules work, where they break, and what stays standing when the obvious arguments fall apart.


Calculus is the first half of this story. You can integrate, differentiate, compute Taylor series, work through optimization problems. You can do real engineering with what you already know. None of what follows in this book is going to take that away from you.


But sometime in the nineteenth century, a small generation of mathematicians, Bolzano, Cauchy, Weierstrass, Riemann, Dedekind, started noticing that calculus, as Leibniz and Newton had left it, could not actually answer some natural questions about its own objects. The questions were not exotic. *Does this series add up to a number?* *Does this function have a derivative everywhere?* *What is the area under a wild graph?* Computations gave answers. The trouble was that for some functions, the computations gave **different** answers depending on which technique you used. And for some functions, no computation gave an answer at all.


You can ignore this kind of trouble for a while. Engineers and physicists do, and for the functions they meet most days, they are right to. But mathematics, once it has noticed that the floor is creaking, cannot keep pretending. The job of real analysis is to go down to the cellar and rebuild the floor.


This chapter is a tour of three places where the old floor creaks audibly. We will not seal the cracks here. We are going to look at them honestly, in plain words, and let the question hang in the air: **what would calculus look like if it were built to handle these objects?** The next nineteen chapters are the answer.


## 1.1 Crisis One: A Function That Is Continuous Everywhere, Differentiable Nowhere


In a first course in calculus, every function whose graph you actually drew was differentiable except at a few obvious places, corners, jumps, vertical tangents. You probably came to believe, without anyone saying it out loud, that a continuous function is "mostly" differentiable. Maybe it fails to be differentiable at a few isolated points, but everywhere else, the tangent line is right there waiting.


This belief is wrong, and not by a little. In 1872, Karl Weierstrass published an example of a function that is continuous at every real number and differentiable at none of them. Pick any point on the graph; zoom in as far as you like; the function never settles into a line. It is jagged at every scale, like a coastline.


Weierstrass built his function as an infinite sum of cosines, each one a finer version of the previous:


$W(x) = \sum_{n=0}^{\infty} a^n \cos(b^n \pi x),$Next →The Real Numbers: Completeness as the Crucial Property•*Three cracks, three deep currents: completeness, compactness, and the failure of intuition at the boundary. Chapter 2 starts the actual rebuild from the rationals. Want to head down to the cellar with me?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: The Real Numbers: Completeness as the Crucial Property


We begin where every rigorous analysis book begins: with the real number system itself.


This chapter does not assume you have ever wondered what $\mathbb{R}$
The short answer is: $\mathbb{R}$
## 2.1 What $\mathbb{Q}$
Before we add any structure, let us see what is missing.


The rationals $\mathbb{Q}$
But here is a place where $\mathbb{Q}$
$A = \{q \in \mathbb{Q} : q > 0 \text{ and } q^2 &#x3C; 2\}.$ is not in $\mathbb{Q}$

---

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

---

# Chapter 4: Cauchy Sequences and Why Completeness Matters


> *This is one of the harder chapters in the book. It is the chapter where completeness reveals its power, and it is where most readers first feel that they are doing analysis rather than refined calculus. Take it slowly. If the proof of Theorem 4.3 does not land the first time, read it again.*


In Chapter 3 we defined what it means for a sequence to converge to a limit $L$
This is the question Augustin-Louis Cauchy took up in the 1820s. His answer, the Cauchy criterion, is the workhorse of analysis: a sequence in $\mathbb{R}$
The depth in this chapter is in proving that the criterion suffices. The direction "convergent implies Cauchy" is easy and works in any ordered field. The reverse direction, "Cauchy implies convergent," is the deep one: it is essentially equivalent to the completeness of $\mathbb{R}$
## 4.1 The Cauchy Criterion


### Definition: Cauchy sequence


A sequence $(a_n)$
$\text{for every } \varepsilon > 0, \text{ there exists } N \in \mathbb{N} \text{ such that } |a_m - a_n| &#x3C; \varepsilon \text{ for all } m, n \ge N.$ to $n$

---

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

---

# Chapter 6: Power Series and the Radius of Convergence


A **power series** centered at $c \in \mathbb{R}$
$\sum_{n=0}^\infty a_n (x - c)^n,$ε.

---

# Chapter 7: Continuous Functions — ε-δ Becomes Second Nature


You have used the word "continuous" in calculus, probably with a working definition like "the graph can be drawn without lifting the pen." That picture is useful, and for graphs you can actually draw, it is mostly right. But to do analysis, we need a precise definition that works for *all* functions, including the ones whose graphs you cannot draw (the Dirichlet function, Thomae's function, the Weierstrass function from Chapter 1).


The precise definition is the ε-δ definition, an analogue of the ε-N definition of sequence convergence in Chapter 3. After this chapter, the ε-δ language will be the daily working vocabulary of the book.


## 7.1 Two Definitions of Continuity


### Definition: Continuity at a point (ε-δ form)


Let $f : D \to \mathbb{R}$
$\text{for every } \varepsilon > 0, \text{ there exists } \delta > 0 \text{ such that } |x - c| &#x3C; \delta \text{ and } x \in D \text{ imply } |f(x) - f(c)| &#x3C; \varepsilon.$

---

# Chapter 8: Consequences of Continuity on an Interval


Continuity at a single point, the topic of Chapter 7, is a local property. Closed bounded intervals, the topic of this chapter, are a global setting where continuity has a series of remarkable consequences: continuous functions attain their max and min (the **Extreme Value Theorem**), continuous functions take every intermediate value (the **Intermediate Value Theorem**), and continuous functions are *uniformly* continuous (every $\delta$
The proofs all share a common backbone: an unnamed property of $[a, b]$
## 8.1 The Extreme Value Theorem


### Theorem 8.1 (Extreme Value Theorem, EVT)


If $f : [a, b] \to \mathbb{R}$
$f(p) \le f(x) \le f(q) \quad \text{for all } x \in [a, b].$ $f(x) = x^2 - 2$

---

# Chapter 9: The Derivative and the Mean Value Theorem


In calculus the derivative was a recipe for computing tangent slopes and a tool for applications. In analysis the derivative is a *limit*, and the precise definition lets us prove the rules of calculation, identify when they fail, and extract some of analysis's most useful theorems: Rolle, the Mean Value Theorem, and L'Hôpital's rule.


This chapter rebuilds the calculus of differentiation on the foundation of Chapters 7 and 8. Every algebraic rule comes with a proof. We meet the Mean Value Theorem in three forms (Rolle, MVT, Cauchy's MVT) and use it as the principal tool for converting *local* derivative information into *global* statements about $f$
## 9.1 The Derivative


### Definition: Derivative


Let $f : (a, b) \to \mathbb{R}$
$f'(c) = \lim_{h \to 0} \frac{f(c + h) - f(c)}{h},$

---

# Chapter 10: Taylor's Theorem and Higher-Order Behavior


The Mean Value Theorem promotes one derivative's worth of information into a global linear estimate. Taylor's theorem does the same thing with higher derivatives: $n$
The chapter ends with one of the most enlightening pathologies in analysis: $f(x) = e^{-1/x^2}$
## 10.1 Taylor Polynomials


### Definition: Taylor polynomial


Let $f$
$P_n(x) = \sum_{k=0}^n \frac{f^{(k)}(c)}{k!} (x - c)^k = f(c) + f'(c)(x - c) + \frac{f''(c)}{2}(x - c)^2 + \cdots + \frac{f^{(n)}(c)}{n!}(x - c)^n.$← PreviousThe Derivative and the Mean Value TheoremNext →The Riemann Integral — Construction and Properties•*Borel's theorem says any coefficient sequence whatsoever is the Taylor series of some smooth function — the smooth-vs-analytic gap is huge. Want to sit with that a bit longer, or move into Chapter 11 where Riemann integrability gets its Lebesgue characterization?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: The Riemann Integral — Construction and Properties


> *This chapter is denser than the chapters around it. The Riemann integral is built from scratch, and Lebesgue's criterion is stated and used (though not proved). Take it slowly.*


The integral of calculus had a meaning, intuitively the area under a graph, but the meaning was tied to specific computational tricks (finding antiderivatives, substitution, integration by parts). To do analysis, we need a definition that works for functions we cannot compute in closed form. We need a definition that tells us *which* functions can be integrated, and *what* the integral is when it exists.


The Riemann integral, refined by Darboux into a clean form, accomplishes this. It defines the integral via approximating sums (rectangles), and a function is integrable when the upper and lower approximating sums converge to the same limit. The characterization of integrability is Lebesgue's criterion: $f$
This chapter introduces the elementary notion of "set of measure zero" without invoking full Lebesgue theory, and uses it to state Lebesgue's criterion. The full proof of the criterion belongs to graduate measure theory. Here we focus on what we can do with the statement.


## 11.1 Partitions, Darboux Sums, and Riemann Sums


### Definition: Partition


A **partition** $P$
A **refinement** of $P$
### Definition: Upper and lower Darboux sums


Let $f : [a, b] \to \mathbb{R}$
$M_i = \sup_{x \in [x_{i-1}, x_i]} f(x), \quad m_i = \inf_{x \in [x_{i-1}, x_i]} f(x).$h1∫cc+h(f(x)−f(c))dx

---

# Chapter 12: The Fundamental Theorem of Calculus — Three Versions


The Fundamental Theorem of Calculus (FTC) is the statement that differentiation and integration are inverse operations, in a specific and limited sense. There are two natural inverse statements ("differentiate the integral" and "integrate the derivative"), each with its own hypotheses. We treat them as Theorem 12.1 (FTC Part 1) and Theorem 12.2 (FTC Part 2). Substitution and integration by parts follow as consequences.


The chapter closes with a warning. There exist functions $f$
## 12.1 FTC Part 1: The Derivative of the Integral


### Theorem 12.1 (FTC Part 1)


Let $f : [a, b] \to \mathbb{R}$
$F(x) = \int_a^x f(t) \, dt \quad \text{for } x \in [a, b].$.

---

# Chapter 13: Pointwise vs Uniform Convergence — A Tale of Two Limits


A sequence of *numbers* converges to a limit if its terms eventually stay close to the limit. A sequence of *functions* has at least two natural notions of convergence, and they behave very differently.


The first, pointwise convergence, says $f_n(x) \to f(x)$
The second, uniform convergence, requires the same rate of convergence at every point. Uniform limits behave well: the limit of continuous functions is continuous, limits commute with integrals, and term-by-term differentiation works (under one mild extra condition). Most of the rigorous content of calculus rests on uniform convergence somewhere.


This chapter defines both notions, exhibits the standard pathologies of pointwise convergence, and prepares the ground for Chapter 14, where the consequences of uniform convergence are proved.


## 13.1 Pointwise Convergence


### Definition: Pointwise convergence


Let $f_n, f : E \to \mathbb{R}$
Unpacking: for each $x \in E$
The dependence of $N$
### Example 13.1.1: Pointwise limit can fail to be continuous


Let $f_n(x) = x^n$
$f(x) = \begin{cases} 0 &#x26; 0 \le x &#x3C; 1, \\ 1 &#x26; x = 1. \end{cases}$ (constant), $f_n g_n = n$

---

# Chapter 14: The Power of Uniform Convergence — Interchanging Limits


> *This is one of the harder chapters in the book. We construct the Weierstrass nowhere-differentiable function in §14.4. Take it slowly; the construction is delicate but the payoff is great.*


Chapter 13 introduced uniform convergence and showed that pointwise convergence behaves badly. This chapter delivers the positive results: uniform convergence preserves continuity, allows us to swap limits and integrals, and (with one extra hypothesis) allows term-by-term differentiation. With these tools, all the unfinished business of Chapter 6 (term-by-term derivatives of power series, the exponential addition formula, derivative of sine, etc.) becomes routine.


The chapter ends with the construction of the Weierstrass nowhere-differentiable function, paying off the teaser from Chapter 1.


## 14.1 Uniform Limit of Continuous is Continuous


### Theorem 14.1 (Uniform limit of continuous is continuous)


If $f_n \to f$
*Proof.* Given $\varepsilon > 0$
$|f(x) - f(c)| \le |f(x) - f_N(x)| + |f_N(x) - f_N(c)| + |f_N(c) - f(c)| &#x3C; \varepsilon/3 + \varepsilon/3 + \varepsilon/3 = \varepsilon.$

---

# Chapter 15: Approximation — Weierstrass and Stone-Weierstrass


> *This chapter is one of the harder chapters in the book. We prove two theorems with elegant proofs: Weierstrass approximation via Bernstein polynomials, and Stone-Weierstrass in full generality. The Bernstein proof has a probabilistic flavor that may feel unusual at first; the Stone-Weierstrass proof uses the polynomial-approximation lemma plus a lattice argument.*


The question this chapter answers: how well can polynomials approximate continuous functions? Weierstrass's 1885 theorem says: uniformly to any tolerance, on any closed bounded interval. The Stone-Weierstrass theorem of 1937 generalizes this to subalgebras of $C(X)$
We give complete proofs of both. The chapter is longer than typical because the proofs deserve full treatment.


## 15.1 The Weierstrass Approximation Theorem


### Theorem 15.1 (Weierstrass approximation theorem)


For every continuous function $f : [a, b] \to \mathbb{R}$
Equivalently: the polynomials are dense in $C[a, b]$
We will prove this on $[0, 1]$
### Definition: Bernstein polynomials


For $f : [0, 1] \to \mathbb{R}$
$B_n(f; x) = \sum_{k=0}^n f(k/n) \binom{n}{k} x^k (1 - x)^{n-k}.$ for general $f$

---

# Chapter 16: Metric Spaces — ℝ Was Just the Beginning


Up to this chapter, "distance" has meant $|x - y|$
This chapter introduces metric spaces, redoes convergence and Cauchy sequences in this generality, and previews the topological notions (open and closed sets, continuity, compactness) that Chapters 17 and 18 will develop in full.


## 16.1 The Metric Space Axioms


### Definition: Metric


A **metric space** is a set $X$
(M1) $d(x, y) \ge 0$
### Examples


(i) **$\mathbb{R}$: the metric we know.


(ii) **$\mathbb{R}^n$: $d(\mathbf x, \mathbf y) = \sqrt{\sum_{k=1}^n (x_k - y_k)^2}$. Triangle inequality is the Minkowski inequality.

---

# Chapter 17: Open and Closed Sets, Compactness, Heine-Borel


> *This is one of the harder chapters. We develop three definitions of compactness, prove their equivalence in metric spaces, and prove the Heine-Borel theorem. Take it slowly.*


This chapter names what has been doing the work in the background since Chapter 8: **compactness**. We develop three definitions, prove their equivalence in metric spaces, and prove the Heine-Borel theorem: in $\mathbb{R}^n$
Once compactness is in hand, many theorems we proved on closed bounded intervals generalize cleanly to compact metric spaces. The Extreme Value Theorem, uniform continuity, and the Bolzano-Weierstrass theorem all become statements about compactness.


## 17.1 Open and Closed Sets


### Definition: Open set, closed set


In a metric space $(X, d)$
The empty set and $X$
### Theorem 17.1 (Operations on open sets)


(a) Arbitrary union of open sets is open.
(b) Finite intersection of open sets is open.


*Proof.* (a) If $\bigcup_\alpha U_\alpha$
### Theorem 17.2 (Operations on closed sets)


(a) Arbitrary intersection of closed sets is closed.
(b) Finite union of closed sets is closed.


(De Morgan duals of Theorem 17.1.)


### Interior, closure, boundary


For $A \subseteq X$


### Theorem 17.3 (Sequential characterization of closure)


$\bar A = \{x \in X : \exists (x_n) \subseteq A, x_n \to x\}$
*Proof.* ($\subseteq$
Consequence: a set is closed iff it contains all its limit points (limits of convergent sequences from within).


## 17.2 Continuity via Open Sets


### Theorem 17.4 (Topological characterization of continuity)


A function $f : (X, d_X) \to (Y, d_Y)$
*Proof.* ($\Rightarrow$
($\Leftarrow$
This is the topological definition of continuity. It is often considered the "right" definition because it doesn't reference distances at all: a function is continuous iff preimages of opens are open.


By De Morgan, continuity is also equivalent to "preimages of closed sets are closed."


## 17.3 Three Definitions of Compactness


### Definition: Compactness — three forms


A subset $K \subseteq X$
(a) **Sequentially compact** if every sequence in $K$
(b) **Open-cover compact** if every open cover of $K$
(c) **Closed and bounded** (in $\mathbb{R}^n$
### Theorem 17.5 (Equivalence in metric spaces)


In any metric space, (a) sequential compactness is equivalent to (b) open-cover compactness.


In $\mathbb{R}^n$
### Proof: (b) implies (a)


Let $K$
**Claim**: For each $x \in K$
*Proof of claim*: Suppose otherwise — there exists $x \in K$
The collection $\{B(x, r_x) : x \in K\}$
### Proof: (a) implies (b)


Let $K$
**Step 1: $K$ This means: for any $\delta > 0$
**Step 2: Lebesgue number lemma.** Given an open cover $\{U_\alpha\}$
**Step 3: Combine.** By total boundedness (Step 1), $K$
So in any metric space, sequential and open-cover compactness coincide. We just call this "compact" without ambiguity.


## 17.4 The Heine-Borel Theorem


### Theorem 17.6 (Heine-Borel for closed bounded intervals)


$[a, b]$
*Proof.* By Theorem 17.5, it suffices to show $[a, b]$
### Theorem 17.7 (Heine-Borel for $\mathbb{R}^n$
A subset $K \subseteq \mathbb{R}^n$
*Proof.* ($\Rightarrow$
($\Leftarrow$
In $\mathbb{R}^n$
## 17.5 Compact + Continuous: The Generalizations


The work compactness was doing in Chapter 8 becomes visible here.


### Theorem 17.8 (Continuous on compact is bounded and attains extrema)


Let $K$
*Proof.* $f(K)$
This generalizes EVT (Theorem 8.1) to any compact metric space.


### Theorem 17.9 (Continuous on compact is uniformly continuous)


Let $K$
*Proof.* Same as Theorem 8.3, with Bolzano-Weierstrass replaced by sequential compactness. $\blacksquare$
This generalizes the "continuity on closed bounded interval implies uniform continuity" of Chapter 8.


### Theorem 17.10 (Continuous image of compact is compact)


If $f : K \to Y$
*Proof.* Let $\{V_\alpha\}$
## 17.6 Exercises


### Warm-Up


**W17.1.** Decide open/closed for: (a) $(0, 1)$
**W17.2.** Is $[0, 1] \cup [2, 3]$
**W17.3.** Show $\mathbb{R}$
**W17.4.** Find an open cover of $(0, 1)$
### Standard


**S17.1.** A closed subset of a compact metric space is compact. Prove it.


**S17.2.** Continuous image of a compact set is compact. Prove it.


**S17.3.** Show that the union of two compact sets is compact. What about countable union?


**S17.4.** Prove: in a metric space, a sequence converges to $x$
**S17.5.** A subset of a compact metric space is dense iff its closure is the whole space. (Define and verify.)


**S17.6.** Prove the Arzelà-Ascoli theorem (statement): a family $\mathcal{F} \subseteq C(K)$
**S17.7.** Show: $C[0, 1]$
**S17.8.** A function $f : X \to Y$
**S17.9.** Show the Cantor set is compact.


**S17.10.** Prove that the intersection of a nested sequence of nonempty compact sets is nonempty. (Cantor intersection theorem.)


### Challenge


**C17.1.** ⋆ A subset of $\mathbb{R}^n$
**C17.2.** ⋆ Show: a metric space is compact iff it is sequentially compact iff it is complete and totally bounded.


**C17.3.** ⋆ (Tychonoff theorem, special case) Show: the product of countably many compact metric spaces (with the product metric $\sum 2^{-n} d_n(\mathbf x_n, \mathbf y_n)$
### Exploration


**E17.1.** Compactness is "the next best thing to finiteness." List three theorems where this slogan is borne out.


**E17.2.** In topology (without a metric), compactness is defined by open-cover. Sequential compactness is a different (weaker, in general) notion. They coincide in metric spaces. Investigate non-metric examples where they differ.


**E17.3.** The Heine-Borel theorem fails in infinite-dimensional spaces. Closed and bounded does not imply compact in $\ell^2$
## 17.7 Solutions


**W17.1.** (a) Open. (b) Closed. (c) Neither. (d) Neither (not closed: $0$
**W17.2.** Compact (closed, bounded). Yes to all.


**W17.3.** Not bounded, so by Heine-Borel not compact.


**W17.4.** Take $\mathcal{U} = \{(1/n, 1) : n \ge 2\}$
**S17.1.** Sequential proof: a sequence in the closed subset $F$
**S17.2.** Theorem 17.10. $\blacksquare$
**S17.3.** Finite union: yes. Open cover of $A \cup B$
**S17.4.** Sequential argument (S3.12). $\blacksquare$
**S17.5.** Density: every nonempty open set intersects the subset. Closure = whole space. Equivalent. $\blacksquare$
**S17.6.** *Sketch.* Equicontinuity gives uniform behavior across all functions in family; boundedness gives boundedness; both together let Bolzano-Weierstrass extract a uniformly convergent subsequence (diagonalization). $\blacksquare$
**S17.7.** $C[0, 1]$
**S17.8.** Show $f^{-1}$
**S17.9.** Cantor set is closed (intersection of closed sets) and bounded (in $[0, 1]$
**S17.10.** Let $K_1 \supseteq K_2 \supseteq \cdots$
**C17.1.** **Every open set is a countable union of open balls.** Let $U \subseteq \mathbb{R}^n$
For any $x \in U$
**C17.2. (Metric compactness = sequential compactness = complete + totally bounded.)** We have already proved (Theorem 17.5) that compact iff sequentially compact in any metric space. Now show **sequentially compact iff complete + totally bounded**.


**(⇒) Sequentially compact ⇒ complete + totally bounded.** Total boundedness is Step 1 of the (a)⇒(b) proof in §17.5. Completeness: any Cauchy sequence has, by sequential compactness, a convergent subsequence; a Cauchy sequence with a convergent subsequence converges to the same limit (S4.1 generalized to metric spaces).


**(⇐) Complete + totally bounded ⇒ sequentially compact.** Given $(x_n) \subseteq K$
**C17.3. (Tychonoff for countably many compact metric spaces.)** Let $X_n$
Given a sequence $\mathbf x^{(k)} \in X$
Hence $X$
**E17.1. (Sample answer — compactness as "next best to finiteness.")** Three theorems where this slogan plays out:


1. **EVT (Theorem 17.8).** On a compact metric space, a continuous real function attains its max and min. On a *finite* set this is trivial; compactness is the topological generalization.


The slogan captures: many proofs that work trivially on a finite set extend to compact sets via finite-subcover or convergent-subsequence arguments. Compactness is the analytical surrogate for finiteness.


**E17.2, E17.3.** Open-ended.


## Chapter Summary


Open and closed sets, defined via balls and complements. Continuity is equivalent to "preimages of opens are open" (Theorem 17.4). Compactness has three equivalent definitions in metric spaces (Theorem 17.5), and in $\mathbb{R}^n$
The "compactness" that was secretly doing the work in Chapter 8 is now named and used. Chapter 18 develops connectedness, completeness in metric spaces, the Baire category theorem, and the Banach contraction mapping theorem. It is the heaviest chapter in the book.

© Socratopia — socratopia.app← PreviousMetric Spaces — ℝ Was Just the BeginningNext →Connectedness, Completeness, Baire, Contraction Mapping•*Compactness is the analyst's next-best-thing to finiteness — EVT, uniform continuity, and continuous images all follow that slogan. Ready to brace for Chapter 18, the heaviest one in the book?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: Connectedness, Completeness, Baire, Contraction Mapping


> *This is the heaviest chapter in the book. Take it slowly. The Baire category theorem alone deserves multiple readings. The contraction mapping theorem at the end is the gentle payoff: a clean, useful fixed point theorem with a wide range of applications.*


This chapter takes up four major notions in metric-space analysis:


1. **Connectedness**: generalizes "interval" and gives a topological version of IVT.
2. **Completeness in metric spaces**: the Cauchy criterion extends, and the right examples become standard tools.
3. **Baire's category theorem**: a complete metric space is "large" in a sense made precise.
4. **The Banach contraction mapping theorem**: every contraction on a complete metric space has a unique fixed point.


The four are intertwined: Baire and the contraction theorem both require completeness, and the contraction theorem's proof uses Cauchy completeness directly.


## 18.1 Connectedness


### Definition: Connected set


A subset $C$
Equivalently, $C$
### Theorem 18.1 (Connected subsets of $\mathbb{R}$
A nonempty subset $C \subseteq \mathbb{R}$
*Proof.* ($\Leftarrow$
($\Rightarrow$
### Theorem 18.2 (Continuous image of connected is connected)


If $f : X \to Y$
*Proof.* If $f(C) = A \cup B$
Combining: a continuous function maps intervals to intervals. This is a topological generalization of IVT.


## 18.2 Completeness in Metric Spaces


Definition repeated from Ch 16: a metric space is **complete** if every Cauchy sequence converges in the space.


### Useful examples (from Ch 16, restated)


### Theorem 18.3 (Cantor intersection theorem)


In a complete metric space, a nested sequence of nonempty closed sets $F_1 \supseteq F_2 \supseteq \cdots$
*Proof.* For each $n$
This theorem fails if any hypothesis is dropped (Exercise S18.3). The hypothesis "diameter goes to zero" is essential; without it, the intersection may be empty.


## 18.3 The Baire Category Theorem


The Baire theorem is one of the deepest results in metric-space analysis. It says, informally: a complete metric space cannot be the union of countably many "small" sets, where "small" means closed with empty interior.


### Definition: Nowhere dense; meager


A subset $A \subseteq X$
A subset is **meager** (or **first category**) if it is a countable union of nowhere dense sets. A subset is **non-meager** (or **second category**) otherwise.


### Theorem 18.4 (Baire category theorem)


A complete metric space $X$
Equivalently: a countable union of nowhere dense subsets of a complete metric space has empty interior. (So $X$
Equivalent (closed-set version): in a complete metric space, the countable union of closed sets with empty interior has empty interior.


Equivalent (open-set version): in a complete metric space, the countable intersection of dense open sets is dense.


*Proof (open-set version).* Let $U_n$
We construct a nested sequence of closed balls. By density of $U_1$
The sequence $(x_n)$
**Specific guidance on this proof**:


- We chose the open-set version of Baire to prove. The closed-set version follows by taking complements (a closed set with empty interior is one whose complement is a dense open set).


### Application: $\mathbb{R}$
$\mathbb{R}$
### Application: a Banach space identity


Suppose $\mathbb{R} = \bigcup_n F_n$
### Why completeness is essential


The theorem fails without completeness. In $\mathbb{Q}$
## 18.4 The Banach Contraction Mapping Theorem


### Definition: Contraction


Let $(X, d)$
$d(T(x), T(y)) \le q \cdot d(x, y).$ via the iteration $x_{n+1} = (x_n + 2/x_n)/2$

---

# Chapter 19: Differentiation in ℝⁿ — Partials, the Differential, the Chain Rule


The one-variable derivative is a number that linearizes a function at a point. The multivariable derivative is a *linear map*, the unique linear map that best approximates the function near a point.


This chapter introduces partial derivatives, the total differential (Fréchet derivative), and the chain rule in matrix form. We state but do not prove three foundational theorems: the equality of mixed partials, the Inverse Function Theorem, and the Implicit Function Theorem. The chapter ends with a Hypothesis Verification subsection that checks each statement against the standard textbook formulations.


## 19.1 Partial Derivatives


### Definition: Partial derivative


Let $f : U \to \mathbb{R}$
$\frac{\partial f}{\partial x_i}(\mathbf c) = \lim_{h \to 0} \frac{f(c_1, \ldots, c_{i-1}, c_i + h, c_{i+1}, \ldots, c_n) - f(\mathbf c)}{h},$. Compute $\nabla f$

---

# Chapter 20: Multiple Riemann Integrals and Where Riemann Fails (Bridge to Measure Theory)


This final chapter does two things: it builds the Riemann integral in $\mathbb{R}^n$
## 20.1 The Riemann Integral in $\mathbb{R}^n$
We extend Chapter 11's construction. We integrate over **rectangles** $R = [a_1, b_1] \times \cdots \times [a_n, b_n]$
### Definition: Partition of a rectangle


A **partition** of $R = [a_1, b_1] \times \cdots \times [a_n, b_n]$
The **norm** of $P$
### Definition: Darboux sums and integrability


For bounded $f : R \to \mathbb{R}$
$U(f, P) = \sum_{\text{sub-rect } S} (\sup_S f) \cdot \text{vol}(S), \quad L(f, P) = \sum_S (\inf_S f) \cdot \text{vol}(S),$

---