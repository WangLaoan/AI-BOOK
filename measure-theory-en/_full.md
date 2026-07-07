# Chapter 1: The Limitations of Riemann Integration


A student finishing a first rigorous course in real analysis has just learned the Riemann integral and has every reason to be satisfied with it. Continuous functions on closed intervals are Riemann integrable. The fundamental theorem of calculus holds. The integral is linear, monotone, and additive across intervals. With a little extra work the class of integrable functions widens to include any bounded function with only countably many discontinuities. What more could one want?


The answer is: convergence. Once analysis starts asking the natural questions about sequences of functions; when does $\int \lim f_n = \lim \int f_n$
This chapter exhibits three concrete failures. They are not pathologies invented to embarrass Riemann; they are precisely the situations that twentieth-century analysis (functional analysis, probability theory, partial differential equations, harmonic analysis) needs to handle routinely. By the end of the chapter the reader should feel the same way Lebesgue did in 1902: the Riemann integral is a working tool with a glass ceiling, and one needs a new construction to break through.


The rest of the book builds that construction. The three failures laid out here are the punch list. Chapters 7 through 9 deliver the answers.


## 1.1 The Riemann Integral and Its Class of Integrable Functions


Before we can sharpen what Riemann does wrong, let us recall what Riemann does right. Fix a closed bounded interval $[a, b]$
$m_i(f) = \inf_{x \in [x_{i-1}, x_i]} f(x), \qquad M_i(f) = \sup_{x \in [x_{i-1}, x_i]} f(x).$

---

# Chapter 2: $\sigma$
Chapter 1 ended with a punch list. We need an integral that is closed under pointwise limits, commutes with limits under clean hypotheses, and produces complete function spaces. To build it we first need a vocabulary: a notion of "set we are allowed to measure" general enough to support the operations of analysis, and a notion of "function we are allowed to integrate" defined relative to that set system. This chapter introduces both.


The story is simpler than the technicalities suggest. We start from a very modest demand: we want a collection of subsets of our space that is closed under the operations needed to phrase "the set where a function exceeds some threshold," "the set where a sequence converges," "the union of infinitely many measurable sets," and so on. The standard collection (closed under complements, countable unions, and countable intersections) is the **$\sigma$. Once $\sigma$
The chapter culminates in a result that will recur in almost every proof later in the book: every nonnegative measurable function is the pointwise increasing limit of simple measurable functions. This is the engine that drives Chapter 8's construction of the integral.


## 2.1 Algebras and $\sigma$
Fix a set $X$
Two closure conditions are obvious candidates for "well-behaved" collections of subsets:


(Together with $\emptyset \in \mathcal{A}$
For the analysis we want to do — pointwise limits of functions, countable suprema, etc. — finite unions are not enough. The right strengthening is to closure under *countable* unions. This is the definition of a $\sigma$
### Definition: $\sigma$
A **$\sigma$ on $X$


The pair $(X, \mathcal{M})$
In plain language, a $\sigma$
A few immediate consequences. From $X \in \mathcal{M}$
The converse fails: there are algebras that are not $\sigma$
The distinction "algebra vs $\sigma$
### Examples of $\sigma$
**Example 2.1.1 (The trivial $\sigma$ $\mathcal{M} = \{\emptyset, X\}$
**Example 2.1.2 (The discrete $\sigma$ $\mathcal{M} = \mathcal{P}(X)$
**Example 2.1.3 (The countable-or-co-countable $\sigma$ On any set $X$
**Example 2.1.4 (The Borel $\sigma$ On $\mathbb{R}$
The point of the four examples is to calibrate the reader's intuition. The trivial and discrete $\sigma$
### Common Misconception


A frequent first reaction is to confuse the $\sigma$
## 2.2 Generated $\sigma$
In practice we rarely write down a $\sigma$
### Lemma 2.2.1 (Intersection of $\sigma$
Let $\{\mathcal{M}_\alpha\}_{\alpha \in I}$
**Proof.** Write $\mathcal{M} = \bigcap_\alpha \mathcal{M}_\alpha$
(1) Each $\mathcal{M}_\alpha$
(2) If $A \in \mathcal{M}$
(3) If $A_1, A_2, \dots \in \mathcal{M}$
The lemma legitimizes the following construction. Given any collection $\mathcal{E} \subseteq \mathcal{P}(X)$
### Definition: $\sigma$
Let $\mathcal{E} \subseteq \mathcal{P}(X)$
$\sigma(\mathcal{E}) = \bigcap \{\mathcal{M} : \mathcal{M} \text{ is a } \sigma\text{-algebra on } X, \mathcal{E} \subseteq \mathcal{M}\}.$← PreviousThe Limitations of Riemann IntegrationNext →Measures: Definition and First Examples•*Hold onto that chop-the-range simple-function approximation—once Chapter 3 attaches a size to each measurable set, it becomes the literal blueprint we will use to define the Lebesgue integral, so ready to keep going together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 3: Measures: Definition and First Examples


Chapter 2 built the substrate: $\sigma$
The chapter has a modest aim. We isolate the right axioms (nonnegativity, $\sigma$
The cumulative effect of Chapters 2-3 is to set up the formal apparatus. Chapters 4 and 5 then construct the measure that matters most: Lebesgue measure on $\mathbb{R}^n$
## 3.1 Measures


Throughout this section $(X, \mathcal{M})$
### Definition: Measure


A **measure** on $(X, \mathcal{M})$
1. **$\mu(\emptyset) = 0$.


$\mu\left(\bigcup_{n=1}^\infty A_n\right) = \sum_{n=1}^\infty \mu(A_n).$← Previous$\sigma$-Algebras and Measurable SpacesNext →Outer Measure and Carathéodory Extension•*Null sets and completion are the narrow gap between Borel and Lebesgue, and Chapter 4's Carathéodory construction will quietly weld that gap shut for free along the way, so want to see exactly how it happens together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 4: Outer Measure and Carathéodory Extension


This chapter is the technical center of gravity of Part II, the abstract construction that promotes a primitive notion of "size" into a bona fide measure on a $\sigma$
**Warning** (a difficulty flag the chapter earns honestly). The Carathéodory measurability criterion is genuinely subtle. It looks like a technical condition cobbled together for the proof, and on first read it can feel arbitrary — "why this strange test-set condition?" The chapter walks through the reason. The payoff is large: one abstract theorem (Theorem 4.4.1) does the work of every individual measure construction in the rest of the book.


Take this chapter slowly. Re-read §4.3 if it does not click immediately. The investment pays back for every measure-theoretic construction you ever do.


## 4.1 Why an Extension Theorem Is Needed


A natural way to define a measure on $\mathbb{R}$
> For an open set $U \subseteq \mathbb{R}$


This construction *does* succeed up to a point: it defines length on open and closed subsets of $\mathbb{R}$
The Carathéodory approach inverts the strategy. Instead of building the measure up to larger and larger families, we **overshoot**: we define a function (the outer measure $\mu^*$
This is the analytic strategy at its purest: rather than build up, build down: define something too large, identify the maximal nice substructure, restrict to it. The Carathéodory theorem will be the prototype for several similar constructions later in the book.


## 4.2 Outer Measures


We start with the looser of the two notions.


### Definition: Outer Measure


An **outer measure** on a set $X$


$\mu^*\left(\bigcup_n A_n\right) \leq \sum_n \mu^*(A_n).$← PreviousMeasures: Definition and First ExamplesNext →Constructing Lebesgue Measure•*The abstract machinery is finally built, and Chapter 5 will point it at its most important target by actually constructing Lebesgue measure on the real line out of length—want to fire the whole thing up together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 5: Constructing Lebesgue Measure


Chapter 4 built the abstract machinery: every premeasure on an algebra extends, via the Carathéodory construction, to a complete measure on a generated $\sigma$
The construction itself is mechanical given Chapter 4's tools. The real content of this chapter is the *verification* that the elementary length / area / volume function is a premeasure (Theorem 5.2.1), and the analysis of the resulting measure's key properties, most importantly, **outer and inner regularity** (Theorem 5.4.1), which let us approximate measurable sets from above by opens and from below by compacts. These regularity properties are the workhorse facts of analysis on $\mathbb{R}^n$
We work primarily in $\mathbb{R}$
## 5.1 Lebesgue Outer Measure on $\mathbb{R}$
We start with the elementary length function on intervals and build the outer measure via the recipe of Chapter 4 §4.6.


### Definition: Length of an Interval


For an interval $I \subseteq \mathbb{R}$
$\ell(I) = b - a \quad \text{if } I \text{ has endpoints } a \leq b \text{ (finite)},$← PreviousOuter Measure and Carathéodory ExtensionNext →Non-Measurable Sets and the Limits of Measurability•*The Cantor set caps the chapter by showing uncountable and positive measure are independent properties—Chapter 6 pushes further into Vitali sets and Banach-Tarski; want to see how strange measurability can really get?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 6: Non-Measurable Sets and the Limits of Measurability


Chapter 5 constructed Lebesgue measure on $\mathbb{R}^n$
The answer is no, and the answer carries a peculiar quality: the obstruction is not technical, not analytical, but **foundational**. The Vitali construction in §6.1 produces a subset of $[0, 1]$
This chapter is a one-chapter detour into a foundational question. It is flagged as hard not because the proofs are technically deep, but because the conceptual content is unusual for an analysis chapter: we are asking what *kinds* of sets exist and what assumptions about set theory underlie the existence of "pathological" sets. The honest answer is: non-measurable sets exist precisely because we assume the axiom of choice; in alternative foundational frameworks, they vanish.


We close the chapter by returning to the working analyst's perspective. Non-measurable sets are a feature of foundations, not a working obstacle. The Lebesgue $\sigma$
## 6.1 The Vitali Construction


We construct a subset $V \subseteq [0, 1]$
### The Equivalence Relation


Define an equivalence relation $\sim$
$x \sim y \iff x - y \in \mathbb{Q}.$q∑m(V+q)=q∑0=0.

---

# Chapter 7: Measurable Functions in Depth


Chapter 2 introduced measurable functions: maps between measurable spaces for which preimages of measurable sets are measurable. We proved that the class of measurable functions is closed under all the operations analysis requires (sums, products, suprema, infima, pointwise limits). With Chapters 3-6 having developed the measure-theoretic substrate (measures, Carathéodory extension, Lebesgue measure on $\mathbb{R}^n$
This chapter adds two essential structural theorems to the catalog of Chapter 2. **Egorov's theorem** (Theorem 7.3.1) states that almost-everywhere convergence on a finite-measure set is "almost uniform": for every $\varepsilon > 0$
These results bridge the gap between the abstract notion of measurability and the more concrete notions of uniform convergence and continuity. They are the technical justification for the working pattern "measurable = pointwise + small bad set," and they are used pervasively in the rest of the book.


We also clarify two subtleties about composition: when is the composition of measurable functions measurable? The answer is more subtle than one might expect, and the standard counterexample (where measurable-of-measurable fails) is informative.


## 7.1 Real and Complex Measurable Functions


We have, until now, mostly considered real-valued measurable functions $f : X \to \mathbb{R}$
### Extended-Real-Valued Functions


A function $f : X \to [-\infty, +\infty]$
Arithmetic involving $\pm \infty$


With these conventions, the operations $f + g, fg, \max(f, g), \min(f, g)$
### Complex-Valued Functions


A function $f : X \to \mathbb{C}$
### Proposition 7.1.1


$f : X \to \mathbb{C}$
**Proof.** **$\Rightarrow$: The maps $\text{Re}, \text{Im} : \mathbb{C} \to \mathbb{R}$
**$\Leftarrow$: If $u = \text{Re}\, f$
The arithmetic operations on complex measurable functions (addition, multiplication, modulus $|f| = \sqrt{u^2 + v^2}$, conjugate $\bar{f}$

---

# Chapter 8: The Lebesgue Integral — From Nonnegative to General


The Lebesgue integral is constructed in three stages: first for simple nonnegative functions (where the integral is a finite sum), then for nonnegative measurable functions (where the integral is a supremum), and finally for general measurable functions via the decomposition $f = f^+ - f^-$
This chapter does the construction. The convergence theorems that make the new integral so powerful (Monotone Convergence, Fatou, Dominated Convergence) are in Chapter 9. Here we get the integral on its feet.


A theme of the chapter: the construction is designed to interface cleanly with the simple-function approximation of Chapter 2 §2.6. Every nonnegative measurable function is the pointwise increasing limit of simple measurable functions; the integral is exactly the supremum of integrals of approximating simples. This integration-as-supremum structure is what makes the integral commute with monotone limits (MCT in Chapter 9) — by construction.


We work throughout on a fixed measure space $(X, \mathcal{M}, \mu)$
## 8.1 The Integral of a Nonnegative Simple Function


Recall (Chapter 2 §2.6): a measurable simple function is a finite linear combination of indicator functions of measurable sets,


$\varphi(x) = \sum_{i=1}^n a_i \mathbf{1}_{E_i}(x), \quad a_i \in \mathbb{R}, \, E_i \in \mathcal{M}.$. The integral is

---

# Chapter 9: Convergence Theorems — MCT, Fatou, DCT


This is the payoff chapter. Chapter 1 ended with a complaint: the Riemann integral does not commute with limits in any reasonable generality. The three failures of §§1.2-1.4 — pointwise limits leaving the integrable class, integrals not converging to the integral of the limit, function spaces not being complete, all point to the same underlying defect, and the Lebesgue construction of Chapter 8 was undertaken precisely to resolve them.


This chapter delivers the resolution. The **Monotone Convergence Theorem** (MCT) says: the integral commutes with monotone limits of nonnegative functions, with no integrability hypothesis. **Fatou's lemma** says: the integral of a liminf is bounded by the liminf of the integrals, again with no integrability hypothesis. The **Dominated Convergence Theorem** (DCT) says: when the sequence is bounded by a fixed integrable function, the integral commutes with the pointwise limit.


Each theorem has a precise hypothesis, and each hypothesis is essential — dropping it produces an explicit counterexample. The three theorems sort the convergence pathologies of Chapter 1 into a small number of clean failure modes: the shrinking-spike sequence fails DCT because it lacks a dominating function; sequences supported on increasingly large sets fail because finite-measure anchoring is missing; and so on. **The Lebesgue framework does not eliminate convergence pathologies; it sorts them by which hypothesis they violate.** This is the methodological gain.


We work throughout on a fixed measure space $(X, \mathcal{M}, \mu)$
## 9.1 The Monotone Convergence Theorem


### Theorem 9.1.1 (Monotone Convergence Theorem, Beppo Levi)


Let $\{f_n\}_{n \geq 1}$
$\int_X f \, d\mu = \lim_{n \to \infty} \int_X f_n \, d\mu.$. As $n \to \infty$

---

# Chapter 10: Modes of Convergence


The convergence theorems of Chapter 9 (MCT, Fatou, DCT) all begin with the hypothesis "$f_n \to f$
The main results are:


- A.e. convergence on a finite-measure set implies convergence in measure (Egorov, Chapter 7).
- Convergence in measure implies existence of an a.e.-convergent subsequence (Riesz subsequence theorem, §10.2).
- $L^p$
Several pairs of modes are not directly comparable; we exhibit counterexamples in both directions.


The chapter concludes with the implication diagram (§10.4) that summarizes the relationships. This diagram is one of the most-consulted reference pictures in measure theory.


## 10.1 Pointwise and Almost-Everywhere Convergence


The two finest modes, already in use:


### Definition: Pointwise and A.E. Convergence


Let $\{f_n\}$


Pointwise convergence trivially implies a.e. convergence (take $N = \emptyset$
For the rest of the chapter we work with a.e. convergence as the basic finer notion.


## 10.2 Convergence in Measure


Convergence in measure was introduced in Chapter 7 §7.5; we restate the definition here for self-containment.


### Definition: Convergence in Measure


$f_n \to f$
$\mu(\{x : |f_n(x) - f(x)| \geq \varepsilon\}) \to 0 \quad \text{as } n \to \infty.$, $x > 1/n^2$

---

# Chapter 11: $L^p$
The $L^p$
This chapter develops the basic structural theorems: **Hölder's inequality** (the integral version of the Cauchy-Schwarz inequality, with conjugate exponents), **Minkowski's inequality** (the triangle inequality for $\|\cdot\|_p$
This chapter relies on the convergence theorems of Chapter 9 throughout. The proofs of Hölder and Minkowski use clever inequalities (Young's inequality); the proof of Riesz-Fischer uses the Riesz subsequence theorem (Chapter 10) plus MCT.


We work with a fixed measure space $(X, \mathcal{M}, \mu)$
## 11.1 The Spaces $L^p$
### Definition: $L^p$
For $1 \leq p &#x3C; \infty$
$\mathcal{L}^p(X, \mu) = \left\{f : X \to \mathbb{C} \text{ measurable} : \int_X |f|^p \, d\mu &#x3C; \infty\right\}.$← PreviousModes of ConvergenceNext →Product Measures and Fubini-Tonelli•*So Lp completeness is really the resolution promised back in Chapter 1's failure scene. Want to keep going into product measures and Fubini-Tonelli next, where integration meets two variables at once?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: Product Measures and Fubini-Tonelli


When we integrate a function of two variables, the natural question is whether the order of integration matters. Calculus tells us $\int_0^1 \int_0^1 f(x, y) \, dx \, dy = \int_0^1 \int_0^1 f(x, y) \, dy \, dx$
This chapter develops the product measure construction (§12.1), states and proves Tonelli's theorem (§12.2) and Fubini's theorem (§12.3), and exhibits the canonical counterexample showing $\sigma$
The chapter pairs naturally with Chapter 4: we are reusing the Carathéodory extension machinery (Theorem 4.6.2) to build product measures from product premeasures. The new content is the **identification of the product measure** as the unique $\sigma$
## 12.1 Product Measures


Throughout this chapter, fix measure spaces $(X, \mathcal{M}, \mu)$
### The Product $\sigma$
### Definition: Measurable Rectangle and Product $\sigma$
A **measurable rectangle** in $X \times Y$
In plain language, $\mathcal{M} \otimes \mathcal{N}$
For example, when $X = Y = \mathbb{R}$
### Construction of the Product Measure


We use the Carathéodory machinery (Chapter 4 §4.6). Let $\mathcal{E}$
$\mu_0(A \times B) = \mu(A) \cdot \nu(B)$2∫0n/(n+1)(nxn−1−(n+1)xn)dx=2⋅(n+1)nnn⋅n+11.

---

# Chapter 13: The Lebesgue Differentiation Theorem


The fundamental theorem of calculus has two halves. The "easy" half says: if $F(x) = \int_a^x f(t) \, dt$
The answer is the **Lebesgue Differentiation Theorem**: for any $f \in L^1_{loc}(\mathbb{R}^n)$
$\lim_{r \to 0} \frac{1}{m(B(x, r))} \int_{B(x, r)} f \, dm = f(x)$; the volumes differ by a constant factor depending only on $n$

---

# Chapter 14: Absolutely Continuous Functions and Functions of Bounded Variation


The Lebesgue differentiation theorem (Chapter 13) gave us "differentiate the integral = integrand a.e." This chapter answers the reverse question: which functions $F$
The answer is the class of **absolutely continuous (AC) functions**. The chapter develops:


- **Functions of bounded variation (BV)** on $[a, b]$
**Absolutely continuous (AC) functions** on $[a, b]$
The **FTC for AC functions** (Theorem 14.4.1): $F$
The **Cantor-Lebesgue staircase function** (§14.5) as the canonical example of a continuous, monotone function that is NOT AC, the canonical singular function.


The chapter is flagged as hard because of the AC ⇔ FTC equivalence: each direction is its own theorem, and the (⟹) direction uses the deep "AC maps null sets to null sets" lemma. The chapter relies heavily on Chapter 13's machinery (Lebesgue differentiation, Vitali covering).


We work on a fixed closed bounded interval $[a, b]$
## 14.1 Functions of Bounded Variation


### Definition: Total Variation and BV


Let $f : [a, b] \to \mathbb{R}$
$V(f, P) = \sum_{i=1}^n |f(x_i) - f(x_{i-1})|.$← PreviousThe Lebesgue Differentiation TheoremNext →Signed Measures, Radon-Nikodym, Lebesgue Decomposition•*The Cantor staircase parks all its mass on a measure-zero set, which is exactly why FTC breaks down here. Next chapter we abstract this AC-versus-singular split to general measures via Radon-Nikodym — care to follow that arc together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: Signed Measures, Radon-Nikodym, Lebesgue Decomposition


Chapter 14 explored when a function $F : [a, b] \to \mathbb{R}$
The chapter develops:


- **Signed measures** (§15.1): set functions $\nu : \mathcal{M} \to [-\infty, +\infty]$
**Hahn-Jordan decomposition** (§15.2): every signed measure splits canonically into a difference of two mutually singular nonneg measures.


This is a **flagged hard chapter** because the abstract machinery is dense and the proofs require sustained attention to hypotheses (particularly $\sigma$
We work on a measurable space $(X, \mathcal{M})$
## 15.1 Signed Measures


### Definition: Signed Measure


A **signed measure** on $(X, \mathcal{M})$


A signed measure is **finite** if $\nu(E) \in \mathbb{R}$
In plain language, a signed measure is "like a measure but allows negative values," with the restriction that it cannot be both arbitrarily positive and arbitrarily negative (condition 2).


The standard examples:


- **The difference $\mu - \mu'$ of two (positive) measures, when at least one is finite. This is a signed measure satisfying condition 2 (the finite one bounds the negativity or positivity).


- **The indefinite integral** $\nu(E) = \int_E f \, d\mu$


The Radon-Nikodym theorem will essentially identify all "nice" ($\sigma$
### Properties of Signed Measures


Signed measures behave like measures except for the absence of nonnegativity. Many standard properties (continuity from below/above) extend with care.


### Proposition 15.1.1


(a) **Continuity from below**: $\nu(\bigcup_n A_n) = \lim_n \nu(A_n)$
(b) **Continuity from above** (with finiteness): $\nu(\bigcap_n B_n) = \lim_n \nu(B_n)$
Proofs: same disjointification arguments as Chapter 3, with absolute values for cleaning up sign issues.


## 15.2 The Hahn-Jordan Decomposition


The structural theorem for signed measures: every signed measure is essentially the difference of two ordinary measures.


### Definition: Positive, Negative, Null Sets (for a Signed Measure)


For a signed measure $\nu$


Note: $\nu(P) \geq 0$
### Theorem 15.2.1 (Hahn Decomposition)


For every signed measure $\nu$
**Proof.** WLOG $\nu$
*Step 1: Existence of a maximal positive set.*


Let $L = \sup\{\nu(P) : P \in \mathcal{M},\ P \text{ positive for } \nu\}$
Pick a sequence of positive sets $P_n$
*$P$ For any measurable $E \subseteq P$
*$\nu(P) = L$ For each $n$
*Step 2: The complement $N = X \setminus P$


This is the Hahn "selection" step. We show: every measurable $E \subseteq N$
**Sub-claim.** If $E \subseteq N$
Assuming the sub-claim, we derive a contradiction. Suppose for contradiction $\nu(E) > 0$
$\nu(P \sqcup E^+) = \nu(P) + \nu(E^+) = L + \nu(E^+) > L,$∑∫aibi∣f∣=∫E∣f∣&#x3C;ε.

---

# Chapter 16: The Riesz Representation Theorem


We have built measures (Chapters 3-6), the Lebesgue integral (Chapter 8), and the structural theorems of integration (Chapters 9, 12, 15). Each measure produces, by integration, a **linear functional** on the space of functions: $\Lambda(f) = \int f \, d\mu$
The theorem identifies a class of measures with a class of functionals, a duality between *spatial* objects (measures) and *operational* objects (linear functionals on $C_c$
The theorem is stated in its general form for **locally compact Hausdorff spaces**, where the technical conditions for "Radon measure" become important. We **prove it for compact metric spaces** (where everything simplifies), and **state the general version** (Folland Ch 7, Rudin Ch 2) without proof.


The chapter is flagged as hard because of the technical layering: positive linear functionals, the construction of the measure from the functional (via inner regularity from $C_c$
## 16.1 Positive Linear Functionals on $C_c(X)$
Throughout this chapter, $X$
### Definition: Positive Linear Functional


A **positive linear functional** on $C_c(X)$
1. **Linearity**: $\Lambda(\alpha f + \beta g) = \alpha \Lambda(f) + \beta \Lambda(g)$
2. **Positivity**: $\Lambda(f) \geq 0$


The integral against a measure is the prototype: $\Lambda(f) = \int f \, d\mu$
The Riesz representation theorem says this is the *only* way to produce a positive linear functional on $C_c(X)$
### Examples


- **Dirac evaluation**: $\Lambda_{x_0}(f) = f(x_0)$
- **Weighted sum**: $\Lambda(f) = \sum_n c_n f(x_n)$
- **Continuous integration**: $\Lambda(f) = \int_X f \rho \, dm$


The Riesz theorem will show: every positive linear functional comes from a Radon measure (a special class of measures on the topological space, defined below).


## 16.2 Statement and Compact Metric Case


### Definition: Radon Measure (on a Locally Compact Hausdorff Space)


A measure $\mu$
1. $\mu(K) &#x3C; \infty$
2. **Outer regularity** for every Borel set: $\mu(E) = \inf\{\mu(U) : E \subseteq U, U \text{ open}\}$
3. **Inner regularity** on open sets: $\mu(U) = \sup\{\mu(K) : K \subseteq U, K \text{ compact}\}$


Examples: Lebesgue measure on $\mathbb{R}^n$
### Theorem 16.2.1 (Riesz Representation, General Form)


Let $X$
$\Lambda(f) = \int_X f \, d\mu \quad \text{for every } f \in C_c(X).$Nμ(X)→0.(∗)

---

# Chapter 17: $L^p$
The Riesz representation theorem (Chapter 16) identified positive linear functionals on $C_c(X)$
The result is **$(L^p)^* = L^q$ for $1 \leq p &#x3C; \infty$
The chapter is the **functional-analytic capstone** of the book. It pulls together Radon-Nikodym (Chapter 15), Hölder (Chapter 11), and the Banach space structure of $L^p$
## 17.1 The Hölder Pairing


Recall (Chapter 11 Theorem 11.2.1): for Hölder conjugates $p, q \in [1, \infty]$
$\int |fg| \, d\mu \leq \|f\|_p \|g\|_q.$

---

# Chapter 18: Reading the Subject Further


This is the coda. The seventeen preceding chapters have built measure theory from the ground up — from the failures of the Riemann integral through the Lebesgue construction to the Banach-space duality of $L^p$
This chapter offers orientation for what comes next. It is not technical: there are no proofs, no exercises, no theorems. Instead, it sketches the major directions a measure theorist's path could take, with pointers to the standard graduate texts and one paragraph of context for each.


The structure: first, a list of subjects we deliberately did not cover, with brief orientation about each (§18.1). Then, a list of recommended graduate texts with one-sentence characterizations (§18.2). Finally, a discussion of what the reader can now do — what graduate-level subjects the foundation supports (§18.3).


## 18.1 What We Did Not Cover


The book restricted itself to the **standard graduate-prelim curriculum**: $\sigma$
### Hausdorff Measures and Geometric Measure Theory


**What it is**: a generalization of Lebesgue measure to lower-dimensional subsets of $\mathbb{R}^n$
**Why we skipped it**: Hausdorff measures are central to geometric measure theory, the study of rectifiable sets, currents, sets of finite perimeter, and minimal surfaces; but lie outside the standard graduate prelim. The subject has its own technical machinery (covering theorems beyond Vitali, the area formula, etc.) deserving a dedicated book.


**Standard reference**: Mattila's *Geometry of Sets and Measures in Euclidean Spaces* (Cambridge); Federer's *Geometric Measure Theory* (the encyclopedia).


### Measure-Theoretic Probability


**What it is**: the application of measure theory to probability. A **probability space** $(\Omega, \mathcal{F}, P)$
**Why we skipped it**: probability theory is its own subject with its own canon. The measure-theoretic foundation overlaps significantly with what we developed (especially Radon-Nikodym, Chapter 15, which gives conditional expectation), but the probabilistic vocabulary and intuitions are distinct.


**Standard references**: Durrett's *Probability: Theory and Examples* (the standard graduate text); Billingsley's *Probability and Measure*; Kallenberg's *Foundations of Modern Probability* (encyclopedia); Williams's *Probability with Martingales* (a beautiful introduction to martingales).


### Fourier Analysis on $\mathbb{R}^n$
**What it is**: the study of the **Fourier transform** $\hat{f}(\xi) = \int_{\mathbb{R}^n} f(x) e^{-2\pi i x \cdot \xi} \, dx$
**Why we skipped it**: Fourier analysis is a vast subject with its own developments. The measure-theoretic foundation we built (especially $L^p$
**Standard references**: Stein-Shakarchi's *Fourier Analysis* (Vol I); Folland's *A Course in Abstract Harmonic Analysis* (for the group-theoretic perspective); Grafakos's *Classical Fourier Analysis* (graduate-level treatment of singular integrals, Calderón-Zygmund).


### Stochastic Integration and Itô Calculus


**What it is**: the extension of the Lebesgue integral to integration against **Brownian motion** and other stochastic processes. The integral $\int_0^t H_s \, dB_s$
**Why we skipped it**: stochastic integration is the foundation of stochastic calculus and stochastic PDE. It requires probability theory as a prerequisite and is its own subject.


**Standard references**: Karatzas and Shreve's *Brownian Motion and Stochastic Calculus*; Revuz and Yor's *Continuous Martingales and Brownian Motion*; Le Gall's *Brownian Motion, Martingales, and Stochastic Calculus*.


### Convex Analysis


**What it is**: the study of convex functions and convex sets, with applications to optimization (linear programming, convex programming), duality (Legendre-Fenchel transform), and the geometry of normed spaces. Many results have measure-theoretic counterparts (e.g., Jensen's inequality for integrals, convex functions of random variables).


**Why we skipped it**: convex analysis is its own subject, bridging analysis and optimization. The connection to measure theory is through specific results (Jensen, Hardy-Littlewood-Pólya inequality) rather than a unified framework.


**Standard references**: Rockafellar's *Convex Analysis* (the classic); Borwein and Lewis's *Convex Analysis and Nonlinear Optimization*.


### Operator-Theoretic Perspectives (Functional Analysis)


**What it is**: the study of bounded linear operators on Banach and Hilbert spaces — including spectral theory, compact operators, Fredholm theory, and unbounded self-adjoint operators (quantum mechanics). The $L^2$
**Why we skipped it**: functional analysis is the natural next subject. This book provides the foundation (Banach spaces $L^p$
**Standard references**: Lax's *Functional Analysis*; Brezis's *Functional Analysis, Sobolev Spaces and Partial Differential Equations*; Conway's *A Course in Functional Analysis*; Rudin's *Functional Analysis* (more abstract, topological vector space focus).


## 18.2 Recommended Reading


A curated list of graduate-level texts in measure theory and its applications, with one-sentence characterizations.


### Folland, *Real Analysis: Modern Techniques and Their Applications*


The standard graduate text in measure theory, with clean modern exposition and a focus on the abstract setting. Folland covers everything in this book plus more (Hausdorff measures, harmonic analysis preliminaries, Radon measures on locally compact groups). The voice is concise; the exercises are challenging. Use as the main reference if you want a single book covering most of graduate measure theory.


### Stein and Shakarchi, *Real Analysis: Measure Theory, Integration, and Hilbert Spaces* (Vol III of the Princeton Lectures)


A more pedagogical alternative to Folland, with extensive motivation and worked examples. The Princeton Lectures (Vols I-IV: Fourier Analysis, Complex Analysis, Real Analysis, Functional Analysis) form a unified curriculum; Vol III is the measure-theoretic core. The exercises are well-chosen.


### Royden and Fitzpatrick, *Real Analysis*


The classic American measure theory textbook, historically influential and still useful as a secondary reference. Royden's exposition is less modern than Folland's but covers the same ground with more historical context.


### Tao, *An Introduction to Measure Theory*


A pedagogical introduction with extensive motivation and a careful build-up. Tao writes for self-study, with frequent "let me explain why this matters" interludes. The book is shorter than Folland; use it as a first introduction or to revisit fundamentals.


### Bogachev, *Measure Theory* (Vols I and II)


The encyclopedia of measure theory. Bogachev's two-volume work covers everything imaginable: Hausdorff measures, transformations, conditional expectations, infinite-dimensional measure theory, lifting theory, etc. Use as a reference for "is this true in general?" type questions.


### Bass, *Real Analysis for Graduate Students*


A modern alternative organized around probability-flavored applications. Bass develops measure theory with an eye toward stochastic processes; the exposition is concrete and the exercises are well-paced for self-study.


### Cohn, *Measure Theory* (Second Edition)


A clean, modern text with emphasis on locally compact spaces and Radon measures. Cohn's treatment of the Riesz representation theorem in full generality is particularly clear.


### Dudley, *Real Analysis and Probability*


A measure-theoretic text with probability-theoretic emphasis. Dudley covers convergence of measures (weak convergence, Prokhorov's theorem), well-suited for readers headed toward probability or statistics.


### Bartle, *The Elements of Integration and Lebesgue Measure*


A short, accessible introduction. Bartle covers less than the books above but does so with great clarity; useful as a first read or a refresher.


## 18.3 What You Can Now Do


The measure-theoretic foundation built in this book equips the reader for several major directions in graduate-level analysis. Each direction is itself the subject of one or more books; the foundation lets you start them productively.


### Graduate Functional Analysis


You can read Lax, Brezis, Conway, or Rudin's *Functional Analysis*. The $L^p$
- **Bounded linear operators**: spectrum, compact operators, Fredholm alternative.
- **Hilbert space theory**: orthogonal decompositions, spectral theorem for self-adjoint compact operators.
- **Unbounded self-adjoint operators**: the spectral theorem in full generality (used in quantum mechanics).
- **Banach algebras and $C^*$: abstract operator algebras.


### Probability Theory at the Graduate Level


You can read Durrett, Billingsley, Williams (martingales), or Kallenberg. The measure-theoretic vocabulary (random variable = measurable function, expectation = integral, conditional expectation = Radon-Nikodym derivative) is in hand. Topics include:


- **Convergence theorems**: strong law of large numbers (Borel-Cantelli, Etemadi), central limit theorem (characteristic functions, Lévy's continuity).
- **Martingales**: the martingale convergence theorem, optional stopping, applications to gambling and finance.
- **Brownian motion**: construction, properties, and the entry to stochastic calculus.
- **Markov chains**: discrete-time stochastic processes, ergodic theorems.
- **Conditional expectations and conditional distributions**: foundational to Bayesian inference.


### Modern PDE


You can read Brezis's *Functional Analysis, Sobolev Spaces and Partial Differential Equations*; Evans's *Partial Differential Equations*; or Taylor's *Partial Differential Equations* (multi-volume). The Lebesgue theory underlies the modern variational and weak-solution framework. Topics include:


- **Sobolev spaces** $W^{k, p}$
**Weak solutions to elliptic PDEs**: Laplace's equation, Poisson's equation, harmonic functions.
- **Calculus of variations**: minimization of functionals, the direct method.
- **Parabolic and hyperbolic equations**: heat equation, wave equation.


### Harmonic Analysis


You can read Stein-Shakarchi's *Fourier Analysis* (Vol I), Grafakos's *Classical Fourier Analysis*, or Stein's *Singular Integrals*. The $L^p$
- **Fourier transform on $\mathbb{R}^n$: Plancherel, Fourier inversion, Hausdorff-Young.
- **Singular integral operators**: Calderón-Zygmund theory, applications to PDE.


### Ergodic Theory and Dynamical Systems


You can read Walters's *An Introduction to Ergodic Theory* or Petersen's *Ergodic Theory*. The measure-theoretic framework supports the study of measure-preserving transformations. Topics include:


- **Birkhoff's ergodic theorem**: time averages = space averages for ergodic transformations.
- **Entropy and ergodicity**: structural classification of measure-preserving systems.
- **Spectral theory of measure-preserving operators**: connections to Fourier analysis.


### Statistics and Information Theory


You can read modern statistical inference and information-theoretic texts (Tsybakov's *Introduction to Nonparametric Estimation*, Polyanskiy-Wu's *Information Theory: From Coding to Learning*). The measure-theoretic framework supports rigorous probability and the analysis of estimators. Topics include:


- **Nonparametric estimation**: estimating functions, not parameters.
- **Concentration of measure**: probabilistic inequalities for high-dimensional statistics.
- **Information theory**: entropy, mutual information, source and channel coding theorems.


## 18.4 Closing


The measure-theoretic foundation is **modular**. Each subject above takes the foundation and builds in its own direction. Reading any of them, you will encounter passages assuming "by Hölder," "by dominated convergence," "by Radon-Nikodym"; and you will recognize each as a tool you have in hand.


The book began with a punch list: three failures of the Riemann integral (Chapter 1 §§1.2-1.4). Each failure was resolved:


- **Pointwise limits leave the integrable class**: resolved by the closure of measurable functions under pointwise limits (Chapter 2) and the Lebesgue integrability of the Dirichlet function (Chapter 8 §8.6).


- **Integral and limit do not commute**: resolved by the convergence theorems MCT, Fatou, DCT (Chapter 9), which give precise hypotheses for when interchange is valid.


- **Function spaces are not complete**: resolved by Riesz-Fischer completeness of $L^p$


Beyond resolving these failures, the Lebesgue framework opened up:


- **A unified abstraction**: the abstract measure-space framework ($(X, \mathcal{M}, \mu)$
- **Differentiation theory** (Chapters 13-15): Lebesgue differentiation, AC functions, Radon-Nikodym.


- **Functional-analytic duality** (Chapters 16-17): Riesz representation, $L^p$


These are the pillars of modern analysis. The reader who has worked through the book is, in a precise sense, **fluent** in the abstract language of measure theory and the operational practice of Lebesgue integration. The convergence theorems are not tools but inevitable consequences of how the integral is structured; the $\sigma$
That fluency is the goal of the book; and the substrate for everything that follows in graduate analysis. Take the foundation, find a direction, and begin.


---


*The next stage of your mathematical journey starts now. Choose any of the books above; the foundation will support you.*


## Chapter Summary


The chapter is a coda — orienting the reader to the broader landscape of analysis and pointing toward graduate texts for further study.


**§18.1: What we did not cover**. Hausdorff measures (geometric measure theory), measure-theoretic probability (Durrett, Billingsley, Kallenberg), Fourier analysis (Stein-Shakarchi), stochastic integration (Karatzas-Shreve), convex analysis (Rockafellar), operator-theoretic functional analysis (Lax, Brezis, Conway). Each is its own subject with its own canonical texts.


**§18.2: Recommended graduate texts**. Folland (the standard), Stein-Shakarchi III (pedagogical), Royden (classic American), Tao (introduction), Bogachev (encyclopedia), Bass (probability-flavored), Cohn (Riesz-focused), Dudley (probability-flavored), Bartle (short and accessible). Each gives a brief characterization.


**§18.3: What the reader can now do**. The measure-theoretic foundation supports six major directions in graduate analysis: functional analysis (Lax, Brezis, Conway, Rudin), probability theory (Durrett, Billingsley, Williams), PDE (Brezis, Evans, Taylor), harmonic analysis (Stein-Shakarchi, Grafakos), ergodic theory (Walters, Petersen), and statistics / information theory (Tsybakov, Polyanskiy-Wu).


**§18.4: Closing reflection**. The book began with the three failures of the Riemann integral; each has been resolved by the Lebesgue framework. The reader leaves with the structural understanding that the convergence theorems are not tools but inevitable consequences of the integral's construction; that $\sigma$
The book ends here. The next stage of the reader's mathematical journey begins with the choice of a direction and a text from the list above. The measure-theoretic foundation built across the seventeen preceding chapters is the substrate; the work to come builds on it.


---


*© SocraLab. This book is published exclusively on [Socratopia](https://socratopia.app) and is intended for personal learning use only. Reproduction, redistribution, or commercial use of this content — in whole or in part — is prohibited without written permission from SocraLab LLC.*

© Socratopia — socratopia.app← Previous$L^p$ Duality•*Each of the three Riemann failures we listed back in Chapter 1 has now been answered by the Lebesgue framework — want to pick a Folland or a Brezis together and keep this journey going from here?

Download FreeSocratopia · No reading required · No language barrier

---