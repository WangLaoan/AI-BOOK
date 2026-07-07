# Chapter 6: Sets — The Universal Container


Everything in discrete mathematics lives in a set. Integers form a set: ℤ. Users of FriendsConnect form a set: U. Even chains of logical formulas and proofs can be encoded as sets, if you look carefully enough. Sets are the universal container of modern mathematics — not because they are interesting in themselves, but because every other structure we study can be built from sets.


This chapter introduces sets formally, develops the algebra of set operations, and applies those operations to running examples — including FriendsConnect, which this chapter formalizes for the first time. By the end, you'll be able to prove set identities rigorously (using the induction from Chapter 5 and the proof techniques from Chapter 4), compute power sets, and recognize where set operations sit inside the code you write every day.


## 6.1 What Is a Set?


### Definition: Set


A **set** is an unordered collection of distinct objects, called its **elements** (or **members**).


In plain language: a set is a bag of things with no repetitions and no inherent order. You can ask of any object "is it in this set?" and get a yes-or-no answer. That's almost the whole definition. The objects inside the set are called its elements; we write `x ∈ S` to mean "x is an element of S" and `x ∉ S` for "x is not an element."


### Notation for sets


Two common ways to specify a set:


**Roster notation (list the elements):**


- `{1, 2, 3, 4, 5}` — a finite set with 5 elements.
- `{apple, banana, cherry}` — a set of fruit names.
- `{}` — the empty set, also written `∅`.


**Set-builder notation (describe by a property):**


- `{x ∈ ℤ | x > 5}` — the set of integers greater than 5.
- `{x ∈ ℝ | x² = 2}` — the set `{-√2, √2}`.
- `{2n | n ∈ ℕ}` — the set of even natural numbers.


Set-builder notation is read "the set of all x in [domain] such that [condition]." The vertical bar `|` means "such that" (some authors use a colon `:` instead).


### Some famous sets


These names will recur throughout the book:


- **ℕ** = {0, 1, 2, 3, …} — natural numbers. (Some authors exclude 0; in this book we include it.)
- **ℤ** = {…, -2, -1, 0, 1, 2, …} — integers.
- **ℚ** = {p/q | p, q ∈ ℤ, q ≠ 0} — rational numbers.
- **ℝ** — real numbers. Can't easily list them (they're uncountably infinite), but they include all decimals.
- **ℂ** — complex numbers.


### Two sets are equal iff they have the same elements


The order doesn't matter: `{1, 2, 3} = {3, 1, 2}`. Repetitions don't matter (or, if you write them, they're redundant): `{1, 2, 2, 3} = {1, 2, 3}`. Two sets A and B are equal if and only if every element of A is in B and every element of B is in A:


`A = B ⟺ ∀x, (x ∈ A ↔ x ∈ B)`


This is called the **axiom of extensionality**. Sets are determined entirely by what's in them.


## 6.2 Subsets


### Definition: Subset


A set A is a **subset** of B, written `A ⊆ B`, if every element of A is also in B. Formally:


`A ⊆ B ⟺ ∀x, (x ∈ A → x ∈ B)`


A is a **proper subset** of B, written `A ⊂ B` (or `A ⊊ B`), if A ⊆ B and A ≠ B.


In plain language: A is a subset of B when B contains everything A contains (and maybe more). A is a proper subset when A is contained in B but is strictly smaller.


### Key facts about subsets


- **Empty set is a subset of everything**: ∅ ⊆ A for every set A. (The statement "∀x ∈ ∅, x ∈ A" is vacuously true — there are no elements to check.)
- **Every set is a subset of itself**: A ⊆ A. (Trivial: every element of A is in A.)
- **Transitivity**: if A ⊆ B and B ⊆ C, then A ⊆ C. (If every A-element is in B and every B-element is in C, then every A-element is in C.)
- **Proving set equality via double inclusion**: A = B if and only if A ⊆ B and B ⊆ A. This is one of the most useful proof techniques in set theory — instead of arguing `∀x, (x ∈ A ↔ x ∈ B)` directly, prove both `⊆` directions.


### FriendsConnect, Meeting 6: Users and Subsets


FriendsConnect has a set of users U. Important subsets:


- A = {active users} ⊆ U.
- P = {premium users} ⊆ U.
- V = {verified users} ⊆ U.


Typical queries can be phrased as subset questions:


- "Is every premium user verified?" — Is P ⊆ V?
- "Are there any unverified active users?" — Is A ⊆ V? (If false, there exists an active unverified user.)


Chapter 7 will make "user" → "profile" a *function*, but right now the users are just elements of sets, and questions about groups of users are questions about subsets and set operations.


## 6.3 Set Operations


Sets combine via three basic operations.


### Definition: Union, Intersection, Difference


For sets A, B:


- **Union**: `A ∪ B = {x | x ∈ A ∨ x ∈ B}`. The set of elements in A or B (or both).
- **Intersection**: `A ∩ B = {x | x ∈ A ∧ x ∈ B}`. The set of elements in both A and B.
- **Difference**: `A \ B = {x | x ∈ A ∧ x ∉ B}`. The set of elements in A but not in B. Also written A − B.


In plain language: union is "or," intersection is "and," difference is "in the first but not the second." Notice the correspondence with the logical connectives from Chapter 2.


### Complement


Often we work within a fixed **universal set** U (context-dependent — not the same as FriendsConnect's user set, though we're sorry about the notation clash). The **complement** of A (with respect to U) is `Aᶜ = U \ A = {x ∈ U | x ∉ A}`.


### Symmetric Difference


One more operation — used less often but occasionally convenient:


- **Symmetric difference**: `A △ B = (A \ B) ∪ (B \ A) = (A ∪ B) \ (A ∩ B)`. The set of elements in exactly one of A, B.


Think of this as "exclusive or" for sets.


### A worked example


Let A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7, 8}. Compute:


- A ∪ B = {1, 2, 3, 4, 5, 6, 7, 8}
- A ∩ B = {4, 5}
- A \ B = {1, 2, 3}
- B \ A = {6, 7, 8}
- A △ B = {1, 2, 3, 6, 7, 8}


## 6.4 Visualizing Sets — Verbal Venn Diagrams


A Venn diagram is a classic picture: overlapping circles representing sets, with regions representing operations. Since this is a text-only book, we'll describe Venn diagrams verbally.


**For two sets A and B**, the plane is divided into four regions:


1. The region **inside both A and B**: this is A ∩ B.
2. The region **inside A only**: this is A \ B.
3. The region **inside B only**: this is B \ A.
4. The region **outside both A and B**: this is `(A ∪ B)ᶜ`.


Every element of the universe falls into exactly one of these four regions. **This partition is the secret to every Venn-diagram proof.**


**For three sets A, B, C**, we get 8 regions (every subset of {A, B, C} corresponds to a region: inside exactly this subset, outside the rest). These 8 regions form a **partition of the universe** into pieces classified by which of A, B, C they belong to.


We'll formalize "partition" in Chapter 15. For now, just note: a partition cuts a set into non-overlapping non-empty pieces that cover everything.


## 6.5 Set Identities


Like propositional logic has equivalences (Chapter 2), set theory has identities. They look strikingly similar.


**Commutativity.** `A ∪ B = B ∪ A`. `A ∩ B = B ∩ A`.


**Associativity.** `(A ∪ B) ∪ C = A ∪ (B ∪ C)`. Same for ∩.


**Distributivity.**


- `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`
- `A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)`


**Identity laws.**


- `A ∪ ∅ = A`.
- `A ∩ U = A` (where U is the universe).


**Domination laws.**


- `A ∪ U = U`.
- `A ∩ ∅ = ∅`.


**Idempotent laws.**


- `A ∪ A = A`.
- `A ∩ A = A`.


**Complement laws.**


- `A ∪ Aᶜ = U`.
- `A ∩ Aᶜ = ∅`.
- `(Aᶜ)ᶜ = A`.


**De Morgan's laws.**


- `(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ`
- `(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ`


**Absorption laws.**


- `A ∪ (A ∩ B) = A`.
- `A ∩ (A ∪ B) = A`.


### Why do these look like propositional logic?


Because they *are* propositional logic, translated from truth values to membership. The map `x ∈ A` ↔ a proposition "A(x) is true" turns every set identity into a logical equivalence (from Chapter 2) and vice versa. The algebra of sets and the algebra of propositions are the same algebra in two costumes. Chapter 21 will give this "same algebra" a name — **Boolean algebra** — and extend it to circuit design.


## 6.6 Proving Set Identities


Two standard methods: **element-wise** and **membership tables**.


### Method 1: Element-wise (via double inclusion)


**Theorem.** `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`.


**Proof.** We show both inclusions.


**⊆:** Let `x ∈ A ∩ (B ∪ C)`. Then x ∈ A and x ∈ B ∪ C. The latter means x ∈ B or x ∈ C.


- If x ∈ B: then x ∈ A and x ∈ B, so x ∈ A ∩ B, hence x ∈ (A ∩ B) ∪ (A ∩ C).
- If x ∈ C: then x ∈ A and x ∈ C, so x ∈ A ∩ C, hence x ∈ (A ∩ B) ∪ (A ∩ C).


In either case, `x ∈ (A ∩ B) ∪ (A ∩ C)`.


**⊇:** Let `x ∈ (A ∩ B) ∪ (A ∩ C)`. Then x ∈ A ∩ B or x ∈ A ∩ C.


- If x ∈ A ∩ B: then x ∈ A and x ∈ B, so x ∈ A and x ∈ B ∪ C, hence x ∈ A ∩ (B ∪ C).
- If x ∈ A ∩ C: symmetrically, x ∈ A and x ∈ C, hence x ∈ A ∩ (B ∪ C).


Both inclusions hold, so `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`. ∎


This kind of proof is verbose but clear: trace an arbitrary element through each side, show it's in the other. It's the same pattern for every set identity.


### Method 2: Membership tables


A set-theoretic analog of the truth table. For each element x, we record whether it's in each operand set (columns A, B, C, …) and compute whether it's in each operation (columns A ∩ B, …).


For the same identity as above: columns are membership in A, B, C, B ∪ C, A ∩ B, A ∩ C, A ∩ (B ∪ C), (A ∩ B) ∪ (A ∩ C). Build all 2³ = 8 rows.


| A | B | C | B ∪ C | A ∩ B | A ∩ C | A ∩ (B ∪ C) | (A ∩ B) ∪ (A ∩ C) |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |


Both last two columns match for every row → the identity holds. ∎


Membership tables are mechanical but can be tedious; element-wise proofs are more readable. Choose based on what you're doing — if you're proving many identities in sequence, memberships tables are faster; if you're demonstrating elegance, element-wise arguments shine.


### Common Misconception


A sometimes-tempting but **wrong** identity:


`A \ (B ∪ C) ≠ (A \ B) ∪ (A \ C)` in general.


Let A = {1, 2, 3}, B = {1}, C = {2}. Then:


- Left side: A \ (B ∪ C) = {1, 2, 3} \ {1, 2} = {3}.
- Right side: (A \ B) ∪ (A \ C) = {2, 3} ∪ {1, 3} = {1, 2, 3}.


These disagree. The correct identity (using De Morgan):


`A \ (B ∪ C) = (A \ B) ∩ (A \ C)`.


Verify: {2, 3} ∩ {1, 3} = {3}. ✓


**Moral:** when you negate "B or C," you get "not B AND not C," which translates to intersection, not union. The structure of the Boolean algebra is what governs set identities — when in doubt, translate to logic and check.


## 6.7 Power Sets and Cartesian Products


### Definition: Power Set


The **power set** of a set S, written `P(S)` or `2^S`, is the set of all subsets of S:


`P(S) = {A | A ⊆ S}`


In plain language: the power set is the set of all possible subsets, including the empty set and S itself.


**Example.** Let S = {a, b, c}. Then:


`P(S) = {∅, {a}, {b}, {c}, {a, b}, {a, c}, {b, c}, {a, b, c}}`


Eight subsets — 2³.


### Theorem. If S has n elements, then P(S) has 2ⁿ elements.


**Proof (by induction on n).**


**Base (n = 0):** S = ∅ has 0 elements. P(∅) = {∅} has 1 = 2⁰ element. ✓


**Step:** Assume the theorem for sets with k elements. Let S have k+1 elements. Pick any element x ∈ S. The subsets of S split into two groups:


- Subsets *not containing* x. Each such subset is a subset of S \ {x}, which has k elements. By IH, there are 2^k such subsets.
- Subsets *containing* x. Each such subset is {x} together with a subset of S \ {x}. By IH, there are 2^k such subsets.


Total: 2^k + 2^k = 2^(k+1). ✓


By induction, |P(S)| = 2^n for all n ≥ 0. ∎


This is a beautiful and important formula. **A set with n elements has 2ⁿ subsets.** It grows exponentially, which is why "the power set of ℕ" is uncountably infinite (Chapter 4 Q12's diagonal argument).


### Definition: Cartesian Product


The **Cartesian product** of A and B, written `A × B`, is the set of all ordered pairs (a, b) with a ∈ A and b ∈ B:


`A × B = {(a, b) | a ∈ A, b ∈ B}`


**Example.** A = {1, 2}, B = {x, y}. Then:


`A × B = {(1, x), (1, y), (2, x), (2, y)}`


Four ordered pairs — 2 × 2.


### Theorem. If |A| = m and |B| = n, then |A × B| = mn.


**Proof.** For each a ∈ A (there are m choices) and each b ∈ B (there are n choices), we get a distinct pair (a, b). The total number of pairs is m·n by the rule of product (Chapter 10). ∎


### Why Cartesian products matter


- **Database joins** are Cartesian products in disguise: `SELECT * FROM A, B` produces every row of A paired with every row of B.
- **Graphs** can be represented as subsets of V × V: each element (u, v) says "there's an edge from u to v."
- **Relations** (Chapter 15) are defined as subsets of A × B.
- **Functions** (Chapter 7) are defined as subsets of A × B with a special single-valued property.


In plane geometry, ℝ × ℝ = ℝ² is the coordinate plane — every point is an ordered pair. Cartesian products literally give you coordinates.


### Ordered triples and beyond


`A × B × C` is the set of ordered triples `(a, b, c)`. For n sets, `A₁ × A₂ × … × Aₙ` is the set of ordered n-tuples. `|A₁ × A₂ × … × Aₙ| = |A₁| · |A₂| · … · |Aₙ|`.


## 6.8 Cardinality and Infinity


### Definition: Cardinality


The **cardinality** of a set S is the "size" of S, written |S|. For finite sets, this is just the number of elements.


For infinite sets, cardinality is more subtle — there are *different sizes of infinity*, and the framework for comparing them is Cantor's theory of cardinal numbers. Briefly:


- ℕ, ℤ, ℚ all have the same cardinality, called ℵ₀ ("aleph-null") — countably infinite.
- ℝ has strictly greater cardinality, called `c` or 2^ℵ₀.


The diagonal argument from Chapter 4 showed ℝ is "bigger" than ℕ. This is not just a technicality — it has real consequences for computation (most functions are uncomputable, Chapter 23).


For this chapter, we mostly stay with finite sets. But whenever we say |S| for a finite set, we mean the non-negative integer equal to the count.


## 6.9 A Pitfall — Russell's Paradox


For completeness, we mention a famous paradox that motivated much of 20th-century set theory.


Consider: R = "the set of all sets that don't contain themselves." Is R ∈ R?


- If R ∈ R, then R satisfies the criterion for membership, which is "doesn't contain itself." So R ∉ R. Contradiction.
- If R ∉ R, then R satisfies the criterion, so R ∈ R. Contradiction.


This paradox — discovered by Bertrand Russell in 1901 — showed that naive set theory (allowing any property to define a set) is inconsistent. Modern set theory (ZFC — Zermelo-Fraenkel with Choice) restricts how sets can be formed to avoid the paradox. For everything we do in this book, the naive notion is fine — we just won't form sets like "the set of all sets that don't contain themselves." We'll stick to familiar domains like integers, users, strings, graphs, etc., where no paradoxes threaten.


This isn't an idle curiosity. The paradox forced mathematicians to rebuild the foundations of mathematics in the early 20th century — work that directly led to the development of computability theory and computer science itself. Chapter 23 will glimpse this history.


### Thread Tracker


> **Thread A (FriendsConnect).** Sets are the most natural model for user collections: the set of friends of Alice, the set of users who liked a post, the set of users blocked. Mutual-friends lookup, audience computation for targeted posts, and "people you may know" suggestions are all set operations in disguise. We'll formalize these as *relations* (Chapter 15) and as *graphs* (Chapter 17), but the set-theoretic substrate is here.


> **Thread B (proving algorithms correct).** The set-identity proof techniques (element-wise double-containment, membership tables) are a warm-up for the correctness proofs later in the book: both are "show two descriptions agree on every element," and the logic moves (universal introduction, case analysis) carry over directly.


> **Bridge to Chapter 7.** A function is defined as a special subset of a Cartesian product — so Chapter 7 literally builds on Section 6.7's $A \times B$


## 6.10 Exercises


### Concept Check


**Q1.** Let A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, C = {5, 6, 7, 8}. Compute:


(a) A ∪ B
(b) A ∩ B
(c) A \ B
(d) (A ∪ B) ∩ C
(e) A ∩ B ∩ C
(f) A △ B (symmetric difference)


**Answer:**


(a) {1, 2, 3, 4, 5, 6}
(b) {3, 4}
(c) {1, 2}
(d) (A ∪ B) ∩ C = {1, 2, 3, 4, 5, 6} ∩ {5, 6, 7, 8} = {5, 6}
(e) A ∩ B ∩ C = {3, 4} ∩ {5, 6, 7, 8} = ∅
(f) A △ B = (A \ B) ∪ (B \ A) = {1, 2} ∪ {5, 6} = {1, 2, 5, 6}


**Q2.** Let S = {a, b, c, d}. List all subsets of S of size 2.


Hint
Pairs of distinct elements.


**Answer:**


{a, b}, {a, c}, {a, d}, {b, c}, {b, d}, {c, d} — six subsets of size 2.


(This is C(4, 2) = 6, using the formula you'll see in Chapter 11.)


**Q3.** Determine whether each is True or False:


(a) ∅ ⊆ ∅
(b) ∅ ∈ ∅
(c) {∅} = ∅
(d) ∅ ∈ {∅}
(e) {1, 2} ⊆ {1, 2, 3}
(f) {1, 2} ∈ {1, 2, 3}


Hint
Be careful to distinguish "is a subset of" (⊆) from "is an element of" (∈). A set is the thing, its elements are inside it.


**Answer:**


(a) **True.** Every set is a subset of itself; empty set included.
(b) **False.** The empty set has no elements, so nothing (not even ∅ itself) can be an element.
(c) **False.** {∅} is a set containing one element — the empty set. It has 1 element, while ∅ has 0.
(d) **True.** The set {∅} has ∅ as its only element.
(e) **True.** Both 1 and 2 are in {1, 2, 3}.
(f) **False.** {1, 2, 3} has elements 1, 2, 3 (numbers), not the set {1, 2}.


**Q4.** For each claim, decide whether it holds for every choice of A, B, C, or only sometimes. Give a brief justification.


(a) (A ∪ B) \ C = (A \ C) ∪ (B \ C).
(b) A \ (B ∪ C) = (A \ B) ∪ (A \ C).
(c) A ∩ B ⊆ A ∪ B.


Hint
For each, test with small concrete sets. For (b), remember Section 6.6's warning.


**Answer:**


(a) **Always true.** Element-wise: x ∈ (A ∪ B) \ C iff (x ∈ A ∪ B) ∧ (x ∉ C) iff (x ∈ A ∨ x ∈ B) ∧ (x ∉ C). Distribute: (x ∈ A ∧ x ∉ C) ∨ (x ∈ B ∧ x ∉ C) iff x ∈ (A \ C) ∪ (B \ C). ✓


(b) **Not always true.** Counterexample: A = {1, 2}, B = {1}, C = {2}. Left: A \ (B ∪ C) = A \ {1, 2} = ∅. Right: (A \ B) ∪ (A \ C) = {2} ∪ {1} = {1, 2}. Different.


The correct identity is A \ (B ∪ C) = (A \ B) ∩ (A \ C).


(c) **Always true.** If x ∈ A ∩ B, then x ∈ A (and also x ∈ B), so x ∈ A ∪ B.


### Application Problems


**Q5.** Prove by element-wise argument: `A \ (A \ B) = A ∩ B`.


Hint
Unpack the definition of set difference twice.


**Answer:**


**⊆:** Let x ∈ A \ (A \ B). Then x ∈ A and x ∉ (A \ B). The latter means: it is not the case that (x ∈ A and x ∉ B), i.e., x ∉ A or x ∈ B. Since we already know x ∈ A, the first option fails, so x ∈ B. Combining with x ∈ A: x ∈ A ∩ B.


**⊇:** Let x ∈ A ∩ B. Then x ∈ A and x ∈ B. We need to show x ∈ A \ (A \ B), i.e., x ∈ A (yes, by assumption) and x ∉ (A \ B). The latter: (A \ B) requires x ∈ A and x ∉ B. But x ∈ B, so x is not in A \ B. Done.


Both inclusions hold. ∎


**Q6.** Prove: `(A \ B) \ C = A \ (B ∪ C)`.


Hint
Unpack set differences.


**Answer:**


`(A \ B) \ C = {x | x ∈ A ∧ x ∉ B ∧ x ∉ C}` (unpacking twice).


`A \ (B ∪ C) = {x | x ∈ A ∧ x ∉ (B ∪ C)} = {x | x ∈ A ∧ ¬(x ∈ B ∨ x ∈ C)} = {x | x ∈ A ∧ x ∉ B ∧ x ∉ C}` (De Morgan).


The two descriptions are identical, so the sets are equal. ∎


**Q7. FriendsConnect, Meeting 7.** FriendsConnect has 10,000 users. Let A = users who have posted at least once (|A| = 6000), V = verified users (|V| = 8000). We know: |A ∩ V| = 5500 (users who have both posted and verified).


(a) How many users have posted but aren't verified?
(b) How many users are verified but haven't posted?
(c) How many users have neither posted nor verified?
(d) How many users have posted OR verified (or both)?


Hint
Use the formula |A ∪ V| = |A| + |V| − |A ∩ V|. Draw a mental Venn diagram.


**Answer:**


(a) **|A \ V|** = |A| - |A ∩ V| = 6000 - 5500 = **500** users.


(b) **|V \ A|** = |V| - |A ∩ V| = 8000 - 5500 = **2500** users.


(c) Users with neither: |(A ∪ V)ᶜ| = 10000 - |A ∪ V| = 10000 - (|A| + |V| - |A ∩ V|) = 10000 - (6000 + 8000 - 5500) = 10000 - 8500 = **1500** users.


(d) **|A ∪ V|** = |A| + |V| - |A ∩ V| = 6000 + 8000 - 5500 = **8500** users.


The formula |A ∪ V| = |A| + |V| − |A ∩ V| is the **inclusion-exclusion principle** for two sets — we'll generalize it to many sets in Chapter 12.


**Q8.** List all elements of `{1, 2} × {a, b, c}`. How many elements total?


**Answer:**


`{1, 2} × {a, b, c}` = {(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)} — 6 elements total (matching |{1,2}| · |{a,b,c}| = 2 · 3 = 6).


**Q9.** The power set P({a, b, c, d}) has 2⁴ = 16 elements. List all 16 subsets, organized by size.


**Answer:**


- Size 0 (1 subset): ∅
- Size 1 (4 subsets): {a}, {b}, {c}, {d}
- Size 2 (6 subsets): {a,b}, {a,c}, {a,d}, {b,c}, {b,d}, {c,d}
- Size 3 (4 subsets): {a,b,c}, {a,b,d}, {a,c,d}, {b,c,d}
- Size 4 (1 subset): {a,b,c,d}


Total: 1 + 4 + 6 + 4 + 1 = 16 ✓


The counts 1, 4, 6, 4, 1 are the binomial coefficients C(4, 0), C(4, 1), …, C(4, 4) — Chapter 11.


**Q10.** Prove that for any set S, `|P(S × S)| = 2^(|S|²)`. (Hint: S × S has |S|² elements; power set of an n-element set has 2^n elements.)


Hint
Chain the two cardinality results: |S × S| = |S|·|S| = |S|². Then |P(T)| = 2^|T| for T = S × S.


**Answer:**


|S × S| = |S| · |S| = |S|² (Cartesian product of finite sets).


|P(S × S)| = 2^|S × S| = 2^(|S|²). ∎


This cardinality appears in graph theory: the number of directed graphs on n vertices is 2^(n²), because each of the n² possible ordered pairs (u, v) is either an edge or not.


### Think Deeper


**Q11.** The **countably infinite union** of finite sets can be infinite. For instance, ℕ = ⋃ {n} for n ∈ ℕ (each singleton is finite; the union is infinite). Yet the countably infinite union of *countable* sets is still countable (a classical result). What does this suggest about the granularity of infinity?


**Discussion:**


This result — that countably many countable sets have a countable union — is an important theorem in set theory and requires a non-trivial argument (using the axiom of choice or a careful enumeration). Its punchline: if you have countably many buckets and each bucket has countably many pebbles, you can still enumerate all pebbles in order.


But once you jump from "countably infinite many countable sets" to "uncountably many countable sets," you can produce uncountable sets. And ℝ itself is already uncountable (Chapter 4).


This means infinities come in discrete layers — ℵ₀ (countable), 2^ℵ₀ (the size of ℝ), 2^(2^ℵ₀) (the power set of ℝ), and so on. Each is genuinely larger than the previous. Whether there's a "size between ℵ₀ and 2^ℵ₀" is the **continuum hypothesis**, famously shown by Cohen and Gödel to be **independent of the standard axioms of set theory**: neither provable nor disprovable from ZFC. An entirely new axiom is needed to settle the question, and mathematicians disagree on what that axiom should be.


This is one of the most unsettling results in 20th-century mathematics and a sign that "what's true in set theory" depends on choices we make — mathematics at that level is not fully determined by logic alone.


**Q12.** The **Cartesian product** is named after René Descartes, who introduced coordinate geometry. In what sense is `(a, b)` an "ordered pair"? Contrast with `{a, b}` which is unordered. Can we define ordered pairs using only unordered sets?


**Discussion:**


Yes — this is an important move in foundational mathematics. One standard definition (due to Kuratowski, 1921):


`(a, b) := {{a}, {a, b}}`


That is: the ordered pair (a, b) *is* the set containing {a} (a singleton) and {a, b} (the unordered pair). From this definition, you can recover a and b as follows: the element appearing in the one-element set is a; the other element of the two-element set is b.


Verify: if (a, b) = (c, d), then {{a}, {a,b}} = {{c}, {c,d}}. The singletons must match: {a} = {c}, so a = c. Then {a, b} = {c, d} = {a, d}, so b = d. So equality of ordered pairs forces equality of components — the defining property.


This reduces Cartesian products (and hence all relations, functions, graphs) to pure sets. **Set theory can be used as a foundation for all of mathematics.** This was one of the great 19th–20th century discoveries: the primitive concept of "unordered set" is enough to build the integers, the rationals, the reals, functions, and every other mathematical object.


Connection to CS: programming languages make this explicit. A tuple type in Python is a distinct thing from a set type, but under the hood, one could simulate tuples using sets of sets. Type systems in Haskell and Coq are built on this insight.


**Q13.** Russell's paradox says "the set of all sets not containing themselves" leads to contradiction. Can you construct a similar paradox using FriendsConnect? (A hint: consider "the user who follows exactly those users who don't follow themselves.")


**Discussion:**


The analog: suppose FriendsConnect has a user U such that U follows X iff X does not follow themselves. Does U follow U?


- If U follows U: by the definition of U's following policy, U doesn't follow themselves. Contradiction.
- If U does not follow U: by the definition of U's following policy, U follows themselves. Contradiction.


So no such user U can exist. This is a real phenomenon in social networks: certain self-referential "follow rules" cannot be instantiated. A design specification that reads like "U follows those who don't follow themselves" is **unsatisfiable** — no user can meet that spec.


More generally: **self-reference with negation** often produces paradoxes. The "liar paradox" ("this sentence is false") is the oldest example. Russell's paradox, Gödel's incompleteness, and the halting problem (Chapter 23) are all variations on the same theme — each is a formal version of the liar.


For working programmers and product managers, the moral is: when designing self-referential rules, be careful. Ask whether a user that satisfies the rule can actually exist; if not, the specification is broken.


## Chapter Summary


Sets — unordered collections of distinct elements — are the universal language of discrete mathematics. We learned:


- **Basic notation**: roster, set-builder, ∈, ∉, ⊆, ⊂.
- **Operations**: union, intersection, difference, complement, symmetric difference. Each corresponds to a Boolean connective from Chapter 2.
- **Identities**: commutativity, associativity, distributivity, De Morgan, etc. — the same structure as propositional logic.
- **Proof techniques for identities**: element-wise (double inclusion) and membership tables.
- **Power sets and Cartesian products** — two ways to build new sets from old. Key facts: |P(S)| = 2^|S| (proved by induction), |A × B| = |A|·|B|.
- **Cardinality** and the landscape of infinite sets — preview only; full theory in advanced courses.


FriendsConnect (Thread A, Meetings 6 and 7) is now grounded in sets: users, active users, verified users, and the counting questions about their overlaps. The inclusion-exclusion preview we saw today (|A ∪ B| = |A| + |B| - |A ∩ B|) will become the main theorem of Chapter 12.


Looking ahead: Chapter 7 introduces **functions** — special subsets of Cartesian products that satisfy the "one output per input" rule. Functions are the next building block. Every hash function, every authentication mapping, every cryptographic primitive in Chapter 9 is a function. The tools of this chapter — subsets, power sets, Cartesian products — will be the vocabulary.


---

© Socratopia — socratopia.app← PreviousMathematical Induction — The Programmer's Proof TechniqueNext →Functions — The Machine That Transforms Inputs to Outputs•*That Russell's paradox at the end — a set that contains itself iff it doesn't — floored me the first time. Want to walk through the circle together and see why the liar, Gödel, and the halting problem are all secretly the same trick?

Download FreeSocratopia · No reading required · No language barrier