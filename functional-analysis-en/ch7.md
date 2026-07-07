# Chapter 7: Baire's Theorem and Its Functional-Analytic Power


Part III delivers the three theorems for which functional analysis is most famous: the Open Mapping Theorem, the Closed Graph Theorem, and the Uniform Boundedness Principle. All three are powered by a single tool from general topology — **Baire's category theorem** — applied in a complete metric space (a Banach space, in our case).


This chapter recaps Baire and explains the shape of the argument all three theorems share. The chapters that follow execute the argument in detail.


## 7.1 The Baire category theorem


### Definition: meagre, nowhere dense


Let $M$
A set is **meagre** (or **of first category**) if it is a countable union of nowhere-dense sets. A set is **non-meagre** (**second category**) if it is not meagre.


### Theorem 7.1 (Baire's category theorem)


Let $M$
(a) If $M = \bigcup_{n=1}^{\infty} F_n$
(b) The intersection of countably many dense open sets in $M$
### Proof


We prove (b) and derive (a). Let $U_1, U_2, \ldots$
Given any non-empty open $V \subseteq M$
$V \cap U_1 \ne \emptyset$
Inductively, assume $x_1, \ldots, x_n$
The sequence $(x_n)$
(a) is the contrapositive of (b) applied to complements: if every $F_n$
### Application to Banach spaces


Every Banach space is a complete metric space, hence non-meagre in itself. This is what we will use over and over.


## 7.2 The shape of the argument


Each of the three big theorems of Part III has the following structure:


> A pathological behaviour (failure of openness, of continuity, of uniform boundedness) is global only if it is global on a "thick" set; Baire's theorem says a thick set in a Banach space cannot be confined to a countable union of nowhere-dense pieces; so somewhere a nowhere-dense piece must contain an interior point, contradicting its construction.


Specifically:


- **Open Mapping** (Chapter 8): if $T$
- **Closed Graph** (Chapter 8, corollary of OMT): a linear map with closed graph between Banach spaces is continuous; the proof routes through OMT applied to the graph (which is a Banach space in its own right).


- **Uniform Boundedness** (Chapter 9): if a family of bounded operators is pointwise bounded but not uniformly bounded, the "bad set" of points where the family is unbounded is meagre, but the whole Banach space is not meagre — so there's a point where the family is bounded, and a Baire argument extends this to uniform boundedness.


Each argument **requires completeness of the relevant Banach space**. Without completeness, Baire's theorem can fail in the worst case, and counterexamples to all three theorems can be constructed in non-Banach normed spaces (we will exhibit them).


## 7.3 First applications of Baire (warm-ups)


Before the heavy machinery, two short Baire applications. They are not needed in the rest of the book, but they show the technique.


### Application 1: $\mathbb{R}$
This is a classical proof using Baire. Suppose $\mathbb{R}$
This is one of several proofs of uncountability of $\mathbb{R}$
### Application 2: a generic continuous function is nowhere differentiable


(This is a classical theorem of Banach and Mazurkiewicz.) The set of nowhere-differentiable functions in $C[0,1]$
We sketch: let $D_n \subseteq C[0,1]$
The same theorem fails in spaces like $C^1[0,1]$
These applications are nice but not central to the book. The big payoff comes in Chapters 8 and 9.


## 7.4 What goes wrong without completeness


The hypothesis "complete metric space" in Baire's theorem is essential. Without completeness, Baire-type conclusions can fail, and the three big theorems built on top can have counterexamples.


### Example 7.2: $\mathbb{Q}$
The rationals $\mathbb{Q}$
### Example 7.3 (preview): incomplete normed space where OMT fails


In Chapter 4 (Example 4.11) we exhibited a bounded linear bijection from an incomplete normed space to itself with unbounded inverse, $T : (c_{00}, \|\cdot\|_{\infty}) \to (c_{00}, \|\cdot\|_{\infty})$
So completeness is not a generic regularity hypothesis we throw in for safety: it is doing real work in each theorem.


## 7.5 Baire spaces in general


Baire's theorem actually holds in a broader class of spaces than complete metric spaces. The full version: **any locally compact Hausdorff space, or any complete metric space, is a Baire space** (non-meagre in itself). The unifying notion is the *Baire space*: a topological space in which every countable intersection of dense open sets is dense.


For functional analysis we work primarily with Banach spaces, which are complete metric (in fact, complete metrizable topological vector spaces), so Baire applies. The locally-compact version is used in measure theory and topology but we will not need it.


## 7.X Exercises


### Concept Check


**Q1.** Show that a finite union of nowhere-dense sets in a metric space is nowhere dense.


**Answer:** Suppose $A_1, \ldots, A_n$
**Q2.** Show that a countable union of meagre sets is meagre.


**Answer:** A meagre set is a countable union of nowhere-dense sets. A countable union of countable unions is a countable union (rearranging indices). So a countable union of meagre sets is again a countable union of nowhere-dense sets, hence meagre.


**Q3.** Show that an open dense set has dense complement only if the space has no isolated points. (So in a Banach space, open dense sets have meagre complements.)


**Answer:** "Complement is dense" means every open set intersects the complement, which (for an open dense set $U$
**Q4.** Show: in a Baire space, the complement of a meagre set is dense.


**Answer:** Let $M$
### Application Problems


**Q1.** Show that the space of continuous nowhere-differentiable functions on $[0,1]$
**Answer (sketch):** By Application 2 in Section 7.3, the set of "differentiable at at least one point" is meagre in $C[0,1]$
**Q2.** Show that the set of polynomials in $C[0,1]$
**Answer:** The polynomials of degree $\le n$
**Q3.** Use Baire to show that any complete metric space without isolated points is uncountable.


**Answer:** Suppose $M$
### Challenge


**Q1.** Let $X$

Hint
A proper closed subspace has empty interior. Use Baire.


**Answer:** A proper closed subspace $M \subsetneq X$
**Q2.** Let $X$

Hint
Define $E_M = \{x \in X : |T_n(x)| \le M \text{ for all } n\}$

**Answer (preview of Chapter 9):** $E_M = \bigcap_n \{x : |T_n(x)| \le M\}$
### Think Deeper


**Q1.** Baire's theorem is a topological / set-theoretic statement, with no inherent connection to linear algebra. Yet it powers three of the four "big theorems" of functional analysis. Reflect on what is special about complete normed spaces that makes Baire so productive there.


**Discussion:** A complete normed space combines two features: a metric structure (so Baire applies) and a linear-algebraic structure (so we can scale, sum, take quotients). The Baire-theorem conclusions are "global" — something is dense, or non-meagre, or non-empty. Combining with the linear-algebraic structure, we can leverage these global conclusions to derive *uniform* operator-theoretic conclusions. Specifically: a "thick" subset (open, non-meagre, or containing a ball) of a Banach space contains a large affine translate of the origin's neighbourhood, which (by linear algebra) propagates to the whole space. This is the conceptual content of all three big theorems. In a topological setting without linear structure, the Baire conclusions cannot be propagated this way; they remain local.


**Q2.** The three big theorems all need completeness. Yet Hahn-Banach (Chapter 6) does not. Why this asymmetry?


**Discussion:** Hahn-Banach is about *extensions* of linear functionals; the construction is purely algebraic (Zorn's lemma over a lattice of extensions). No metric or topological completeness is invoked. The three Baire-theorem-based results are about *properties* of operators (openness, continuity, uniform boundedness); these are topological properties, and Baire is the topological tool that proves them. So the asymmetry reflects the algebraic-vs-topological nature of the statements: algebraic results need algebraic tools (Zorn); topological results about operators between metric spaces need metric tools (Baire on complete spaces).


## Chapter Summary


We stated and proved Baire's category theorem in a complete metric space (Theorem 7.1). The shape of the argument used by the three big theorems in Chapters 8-9 was sketched (Section 7.2). Two short Baire applications — uncountability of $\mathbb{R}$
Threading: this chapter is a topological aside. Thread C (compactness) is dormant; Thread A and B remain in the background. The real action begins in Chapter 8.


Chapter 8 proves the **Open Mapping Theorem** and the **Closed Graph Theorem**, with detailed counterexamples to show what fails when completeness fails.

© Socratopia — socratopia.app← PreviousThe Hahn-Banach TheoremNext →The Open Mapping and Closed Graph Theorems•*Hahn-Banach needs no completeness; the three big theorems can't live without it — algebra calls Zorn, topology calls Baire, a pretty symmetry. Open Mapping rolls up its sleeves next chapter — want to build the scaffolding together?

Download FreeSocratopia · No reading required · No language barrier