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