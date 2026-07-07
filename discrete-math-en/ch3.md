# Chapter 3: Predicate Logic — Quantifying the World


Propositional logic, we saw in Chapter 2, handles statements with a definite truth value. But many of the most important claims in mathematics and computer science are not statements about particular things — they're statements about *all* things of a certain kind, or about *some* thing we don't name.


"Every prime greater than 2 is odd."


"There exists a positive integer larger than any other positive integer." (A false claim worth knowing how to state.)


"For every user u and every friend f of u, the friend count for u is at least 1."


These sentences talk about *all* or *some* of an infinite collection of objects. Propositional logic alone cannot express them — there's no proposition `P` that means "every prime greater than 2 is odd" while letting you reason about the individual primes inside. We need richer machinery. That machinery is **predicate logic**, built on top of propositional logic by adding *predicates* (propositions that depend on a variable) and *quantifiers* (the symbols ∀ and ∃).


## 3.1 Predicates


### Definition: Predicate


A **predicate** is a statement containing one or more free variables, which becomes a proposition once each variable is assigned a value from a specified **domain**.


In plain language: a predicate is a template for a proposition. "x > 5" isn't a proposition — it could be true or false depending on x. But once we pick x, like x = 7, it becomes the proposition "7 > 5" with truth value True.


We write predicates using function-like notation. If `P(x)` denotes the predicate "x > 5," then:


- `P(7)` is the proposition "7 > 5" — true.
- `P(3)` is the proposition "3 > 5" — false.
- `P(x)` alone (with x unspecified) is a predicate, not a proposition.


Predicates can have more than one variable. Let `F(x, y)` denote "x and y are friends" on FriendsConnect. Then `F(alice, bob)` is a proposition (true or false in the social graph), but `F(x, y)` with neither specified is a two-variable predicate.


### The domain of discourse


When we say `P(x)` is "x > 5," we need to specify *what x ranges over*. If x is a natural number, the domain is ℕ = {0, 1, 2, 3, …}. If x is an integer, the domain is ℤ. If x is a user of FriendsConnect, the domain is the set of current users.


The domain matters. The predicate "x > 5" behaves differently over ℕ (only finitely many counterexamples: 0, 1, 2, 3, 4, 5) than over ℝ (infinitely many counterexamples, densely packed). Always state the domain when using predicates.


**Programmer's analogue:** a predicate is like a function that returns a boolean. `is_adult(user)` is a predicate. `is_friend(user_a, user_b)` is a two-variable predicate. Every SQL `WHERE` clause is a predicate. Every type check (`isinstance(x, int)`) is a predicate.


## 3.2 Quantifiers


### The programmer's intuition first


Before the formal definitions, here is the one-sentence bridge to code you already write. Predicate logic's two quantifiers correspond almost exactly to two built-in list operations in every mainstream language:


| Logic | Python | JavaScript | SQL | Plain English |
|---|---|---|---|---|
| `∀x ∈ D, P(x)` | `all(P(x) for x in D)` | `D.every(x => P(x))` | `NOT EXISTS (... WHERE NOT P)` | "every x in D satisfies P" |
| `∃x ∈ D, P(x)` | `any(P(x) for x in D)` | `D.some(x => P(x))` | `EXISTS (... WHERE P)` | "at least one x in D satisfies P" |


If you've ever written `all(x > 0 for x in prices)` to check that a cart has no free items, you've written `∀x ∈ prices, x > 0`. If you've ever written `any(u.is_admin for u in users)` to check whether any user is an admin, you've written `∃u ∈ users, \text{isAdmin}(u)`. The mathematical symbols are just a compact, language-independent way to state the same idea.


One subtlety worth naming now: in both code and logic, `∀` over the **empty** collection is vacuously true (`all([])` returns `True` in Python), and `∃` over the empty collection is vacuously false (`any([])` returns `False`). If this feels backwards, the short explanation is: "for every x in the empty set, anything" — there are no x's to violate anything — versus "there exists an x in the empty set such that..." — there's nothing there to witness the claim. We'll see why this convention keeps the algebra of quantifiers clean.


### Definition: Universal Quantifier


The statement `∀x ∈ D, P(x)` — read "for all x in D, P(x)" — is true if P(x) is true for every x in the domain D. Otherwise it is false.


### Definition: Existential Quantifier


The statement `∃x ∈ D, P(x)` — read "there exists x in D such that P(x)" — is true if P(x) is true for at least one x in the domain D. Otherwise it is false.


In plain language:


- `∀` means "for every," "for all," "always."
- `∃` means "for some," "there exists at least one," "there is."


We often drop the `∈ D` when the domain is clear from context.


### Basic examples


Let the domain be integers ℤ.


- `∀x (x² ≥ 0)`: True. Every integer squared is non-negative.
- `∃x (x &#x3C; 0)`: True. For instance, x = -1 satisfies x &#x3C; 0.
- `∀x (x > 0)`: False. The integer x = -1 is a counterexample.
- `∃x (x² = 2)`: False in ℤ (no integer squares to 2). True in ℝ (take x = √2).


The last example shows why the domain matters.


### FriendsConnect, Meeting 3: Database Queries Are Quantified Statements


FriendsConnect lets you search for people. One search the app supports: "find users who have at least one friend who lives in France." Let:


- U = the set of users
- F(x, y) = "x and y are friends"
- L(x, c) = "x lives in city/country c"


Then the query "which user `u` has at least one friend living in France?" is answered by finding all u such that:


`∃y ∈ U, (F(u, y) ∧ L(y, "France"))`


A database engine would translate this into a SQL query like:


```
SELECT u.name FROM users u
WHERE EXISTS (
  SELECT 1 FROM users y, friendships f
  WHERE f.user_a = u.id AND f.user_b = y.id
    AND y.country = 'France'
);
```


The `EXISTS` keyword in SQL corresponds exactly to `∃`. The implicit `WHERE` condition matching a row in `users` corresponds to `∀` over users (we're finding all u for which the existential is true). **Every SQL query is a formula in predicate logic.** This isn't a metaphor — it's literally the formal foundation of how relational databases were designed in the 1970s.


Think about what that means. The person who designed the SQL you use today was applying the predicate logic you're reading about now.


## 3.3 Nested Quantifiers


Many important statements combine multiple quantifiers.


- "For every user, there exists a unique friend list": `∀u ∃L, (L is u's friend list)` — combines ∀ and ∃.
- "There exists an integer greater than every other integer" — `∃x ∀y (x ≥ y)` — a false claim.
- "For every integer, there exists a larger integer" — `∀x ∃y (y > x)` — a true claim, saying ℤ has no maximum.


**Order matters.** Look carefully at the two statements above:


- `∃x ∀y (x ≥ y)`: "There's one x that is ≥ every y." (False: no integer dominates all others.)
- `∀y ∃x (x ≥ y)`: "For every y, there's some x that is ≥ it." (True: given any y, take x = y.)


These are different statements with different truth values, just by swapping the order of quantifiers. This is one of the most common errors in both mathematics and specification writing.


### A programmer's analogue of nested quantifiers


In a doubly-nested loop:


```
for i in range(n):
    for j in range(n):
        check(i, j)
```


If the inner check depends on both `i` and `j`, the iteration is checking `∀i ∀j P(i, j)`. But now consider:


```
for i in range(n):
    x = None
    for j in range(n):
        if condition(i, j):
            x = j
            break
    if x is None:
        return "FAIL"
return "OK"
```


This is checking `∀i ∃j, condition(i, j)` — for every i, there exists a j satisfying condition. The outer `for` handles the ∀, the inner loop + break handles the ∃. Understanding which is which prevents a whole class of subtle bugs.


### Common Misconception


Students often assume that `∀x ∃y P(x, y)` and `∃y ∀x P(x, y)` are equivalent. **They are not.**


Compare:


- `∀x ∈ Humans, ∃y ∈ Humans, (y is x's mother)`: "Every human has a mother." **True.**
- `∃y ∈ Humans, ∀x ∈ Humans, (y is x's mother)`: "There is one woman who is the mother of every human." **False.**


The first says each x can have its *own* y; the second says there's a single y that works for all x. Never swap quantifier order without carefully checking — in general, ∀∃ and ∃∀ express different ideas.


An equivalence that *does* hold: consecutive same-type quantifiers can be swapped. `∀x ∀y P(x, y) ≡ ∀y ∀x P(x, y)` and `∃x ∃y P(x, y) ≡ ∃y ∃x P(x, y)`. The subtlety only arises with mixed quantifiers.


## 3.4 Negating Quantified Statements


One of the most useful skills in predicate logic — and in writing correct software specifications — is negating a quantified statement.


### The negation rules


- `¬(∀x P(x)) ≡ ∃x ¬P(x)`
- `¬(∃x P(x)) ≡ ∀x ¬P(x)`


In plain language:


- The negation of "every x satisfies P" is "there exists an x that does *not* satisfy P" (i.e., a counterexample).
- The negation of "some x satisfies P" is "every x *fails* to satisfy P."


These are the quantifier-world generalizations of De Morgan's laws from Chapter 2. If the domain is finite, say {a, b, c}, then `∀x P(x)` is just `P(a) ∧ P(b) ∧ P(c)`, and De Morgan's gives:


`¬(P(a) ∧ P(b) ∧ P(c)) ≡ ¬P(a) ∨ ¬P(b) ∨ ¬P(c)`


which is exactly `∃x ¬P(x)`. The quantifier rules extend this to infinite domains.


### Negating nested statements


The rules apply one quantifier at a time, turning ∀ into ∃ and ∃ into ∀ as the negation "moves inward." Consider:


`¬(∀x ∃y P(x, y))`
`≡ ∃x ¬(∃y P(x, y))` (negate the outermost quantifier)
`≡ ∃x ∀y ¬P(x, y)` (negate the next quantifier)


**The negation of "for every x there exists a y" is "there exists an x for which no y works."** This is an extremely common pattern in mathematical reasoning and debugging.


### Example: Negating a specification


Suppose a software specification says: "For every user u logged in at least 5 days in the past month, there exists at least one recommendation in their feed."


Formally: `∀u ∈ U, (LoggedIn5Days(u) → ∃r, Recommended(u, r))`.


What does it mean for this spec to be *broken*? Negate:


- `¬(∀u, (LoggedIn5Days(u) → ∃r, Recommended(u, r)))`
- `≡ ∃u, ¬(LoggedIn5Days(u) → ∃r, Recommended(u, r))`
- `≡ ∃u, (LoggedIn5Days(u) ∧ ¬∃r, Recommended(u, r))` (using `¬(P → Q) ≡ P ∧ ¬Q`)
- `≡ ∃u, (LoggedIn5Days(u) ∧ ∀r, ¬Recommended(u, r))`


In words: "There exists a user who logged in at least 5 days but has no recommendations at all." This is a concrete, testable bug description. Your QA team can search for such a user and, if they find one, report the failing spec.


Converting positive specs into negations is how you design useful test cases. The negation tells you *what broken looks like*.


## 3.5 Free and Bound Variables


### Definition: Bound and Free Variables


In a quantified expression, a variable is **bound** if it is covered by (in the scope of) a quantifier. A variable is **free** if it is not bound by any quantifier.


In plain language: a bound variable is "owned" by a quantifier; changing its name doesn't change the meaning. A free variable is "open" — it looks to the outside context to be assigned.


- In `∀x P(x)`, x is bound.
- In `P(x) ∧ ∃y Q(x, y)`, y is bound (by ∃), and x is free — its value must come from context.


### The scope of a quantifier


The **scope** of a quantifier is the sub-expression it governs. Usually, this is marked by parentheses or the natural grammatical extent.


- `∀x (P(x) ∧ Q(x))`: x is bound throughout the parenthesized expression.
- `∀x P(x) ∧ Q(x)`: x is bound only in P(x); in Q(x) it is free. (Most mathematicians avoid writing this — it's ambiguous — but formally, this is the rule.)


When in doubt, add parentheses. Clarity in specifications is worth the extra characters.


### Bound variables can be renamed


Because a bound variable is "owned" by its quantifier, you can rename it to any fresh name without changing meaning. `∀x (x² ≥ 0)` means exactly the same as `∀n (n² ≥ 0)` or `∀z (z² ≥ 0)`. This is called **alpha-renaming**, a concept that will reappear in logic, in database query optimization, and (most vividly) in programming-language theory.


Practical consequence: when you debug a specification, renaming a confusing variable is always safe. If someone wrote `∀x ∃x (P(x, x))` (which is technically ambiguous because of shadowing), you can rename inner x to a fresh letter: `∀x ∃y (P(x, y))`. The expression is now unambiguous.


## 3.6 Translating English to Predicate Logic


Translation is where predicate logic becomes a practical skill. Let's work through typical examples.


**Domain**: all students at a university. Predicates: `CS(x)` = "x is a computer-science student," `G(x)` = "x has graduated."


- "All CS students have graduated." → `∀x (CS(x) → G(x))`
- "Some CS student has graduated." → `∃x (CS(x) ∧ G(x))`
- "No CS student has graduated." → `∀x (CS(x) → ¬G(x))` or equivalently `¬∃x (CS(x) ∧ G(x))`
- "Only CS students have graduated." → `∀x (G(x) → CS(x))`. Equivalent to "if x has graduated, x is a CS student."


Notice the subtle pattern: **"all P are Q"** translates with `→` and `∀`; **"some P are Q"** translates with `∧` and `∃`. Why the difference?


If you wrote "all CS students have graduated" as `∀x (CS(x) ∧ G(x))`, that would say *everyone* in the domain is a CS student who has graduated — way too strong. With `→`, we say: *for every x, if x is CS, then x has graduated.* Non-CS students are irrelevant (they make the implication vacuously true).


For "some CS student has graduated," if you wrote `∃x (CS(x) → G(x))`, that's weaker than intended — it's true the moment *any* non-CS student exists, because the implication is vacuously true for them. With `∧`, we require a specific x that is *both* a CS student *and* has graduated.


This pattern — `∀ + →` for "all," `∃ + ∧` for "some" — is a reliable translation template. Memorize it.


## 3.7 A Worked Example: Stating an Algorithm's Correctness


Here's a predicate-logic specification of what it means for a sorting algorithm to be correct. Let `A` be an input array of length n, and `B` the output array. The sort is correct if:


1. **B is in non-decreasing order**: `∀i, j (0 ≤ i &#x3C; j &#x3C; n → B[i] ≤ B[j])`
2. **B is a permutation of A**: there is a bijection σ from {0, …, n-1} to itself such that `∀i, B[i] = A[σ(i)]`. (Chapter 7 will formalize "bijection.")


The correctness spec has *both* parts — a sort that just returns [0, 1, 2, …, n-1] would satisfy part 1 but not part 2. A correctness proof for your sorting algorithm must establish both. Writing specifications in predicate logic forces you to state these nuances precisely.


## 3.8 Exercises


### Concept Check


**Q1.** Translate each English sentence into predicate logic. Use the specified predicates. State the domain clearly.


(a) "Every integer has an additive inverse." Domain: ℤ. Predicate: `Inverse(x, y)` = "x + y = 0."


(b) "Some integer has no multiplicative inverse in ℤ." Domain: ℤ. Predicate: `MultInv(x, y)` = "x · y = 1."


(c) "Between any two distinct rationals, there is another rational." Domain: ℚ (rational numbers). Predicate: `Between(x, y, z)` = "x &#x3C; z &#x3C; y."


Hint
For (a) and (b), identify whether the outer quantifier is "every" (∀) or "some" (∃). For (c), note that the outer quantifiers bind two variables, and the "between" claim is existential.


**Answer:**


(a) `∀x ∃y, Inverse(x, y)` — "for every integer x, there exists some y such that x + y = 0." (True: take y = -x.)


(b) `∃x ∀y, ¬MultInv(x, y)` — "there exists an integer x such that for all y, xy ≠ 1." (True: take x = 0. Then 0y = 0 ≠ 1 for all y.)


(c) `∀x ∀y (x &#x3C; y → ∃z, (x &#x3C; z ∧ z &#x3C; y))` — "for any two rationals with x &#x3C; y, there's a rational z strictly between them." (True in ℚ. Take z = (x+y)/2.)


**Q2.** Negate each statement. Push the negation all the way to the atomic level (so no `¬` appears except on atomic predicates).


(a) `∀x ∃y P(x, y)`


(b) `∀ε > 0, ∃δ > 0, ∀x (|x - a| &#x3C; δ → |f(x) - L| &#x3C; ε)` (the formal definition of a limit in calculus)


(c) `∃x ∀y (P(x) ∧ Q(x, y))`


Hint
Apply the quantifier negation rules one level at a time. For (b), remember that the negation of an implication is `P ∧ ¬Q`.


**Answer:**


(a) `¬(∀x ∃y P(x, y)) ≡ ∃x ∀y ¬P(x, y)`.


(b) Negating the limit definition:


- `¬(∀ε ∃δ ∀x (|x-a|&#x3C;δ → |f(x)-L|&#x3C;ε))`
- `≡ ∃ε ¬(∃δ ∀x (|x-a|&#x3C;δ → |f(x)-L|&#x3C;ε))`
- `≡ ∃ε ∀δ ¬(∀x (|x-a|&#x3C;δ → |f(x)-L|&#x3C;ε))`
- `≡ ∃ε ∀δ ∃x ¬(|x-a|&#x3C;δ → |f(x)-L|&#x3C;ε)`
- `≡ ∃ε > 0, ∀δ > 0, ∃x (|x-a|&#x3C;δ ∧ |f(x)-L|≥ε)`


In words: "There is some ε > 0 such that for every δ > 0, there is some x within δ of a where f(x) differs from L by at least ε." This is precisely what it means to say **the limit does not exist** (or is not L). Calculus students who have never seen this negation often struggle with discontinuity proofs — now you have a mechanical way to generate the condition to check.


(c) `¬(∃x ∀y (P(x) ∧ Q(x, y))) ≡ ∀x ∃y ¬(P(x) ∧ Q(x, y)) ≡ ∀x ∃y (¬P(x) ∨ ¬Q(x, y))`.


**Q3.** Determine whether each of the following statements is true or false. The domain is the integers ℤ.


(a) `∀x ∃y (y = x + 1)`
(b) `∃y ∀x (y = x + 1)`
(c) `∀x ∀y (x + y = y + x)`
(d) `∃x ∀y (x · y = y)`


Hint
For the ones with ∃ followed by ∀, ask whether there's a *single* choice of the first variable that works for all values of the second.


**Answer:**


(a) **True.** For every x, take y = x + 1.


(b) **False.** Would require a single y that equals x + 1 for every x simultaneously. Impossible — as x varies, x + 1 varies too.


(c) **True.** Integer addition is commutative.


(d) **True.** Take x = 1. Then 1 · y = y for every y. (This says 1 is a multiplicative identity — a fact about ℤ we'll revisit in Chapter 6.)


**Q4.** Give a predicate-logic statement that says "there exists exactly one x such that P(x)." (This quantifier is sometimes written `∃!`.)


Hint
"Exactly one" is two claims: existence, and uniqueness. Uniqueness can be phrased as "if two things both satisfy P, they're equal."


**Answer:**


`∃x (P(x) ∧ ∀y (P(y) → y = x))`


In words: "There exists some x such that P(x) is true, *and* for every y satisfying P, y must equal x."


The first conjunct is existence; the second is uniqueness. This matters in CS because many specifications require uniqueness — "there is exactly one user with this email address," "there is a unique shortest path."


### Application Problems


**Q5.** (Building on FriendsConnect from Section 3.2.) Let U be the set of FriendsConnect users, `F(x, y)` = "x and y are friends" (assume F is symmetric: `F(x, y) ↔ F(y, x)`), `L(x, c)` = "x lives in country c," and `A(x)` = "x is an adult." Translate these into predicate logic:


(a) "Every user has at least two friends."
(b) "Some French user has no friends who live in Germany."
(c) "There is a user who is friends with every adult."
(d) Negate (c).


Hint
For (a), "at least two friends" means there exist two *distinct* ys, both friends with the user. For (d), walk the negation through the quantifiers.


**Answer:**


(a) `∀u ∈ U, ∃y, ∃z (F(u, y) ∧ F(u, z) ∧ y ≠ z)`.


Note the `y ≠ z` is essential — without it, `∃y ∃z, F(u, y) ∧ F(u, z)` could be satisfied by y = z, not giving two distinct friends.


(b) `∃u ∈ U, (L(u, "France") ∧ ∀y (F(u, y) → ¬L(y, "Germany")))`.


In words: there's a French user all of whose friends live outside Germany.


(c) `∃u ∈ U, ∀x (A(x) → F(u, x))`.


In words: some user is friends with every adult.


(d) Negation of (c): `∀u ∈ U, ∃x (A(x) ∧ ¬F(u, x))`.


In words: every user has at least one adult who is not their friend. Or equivalently: no user is friends with *all* adults.


**Q6.** Consider an algorithm that's supposed to compute the maximum element in an array. Write a predicate-logic specification of what it means for the algorithm to be correct. Assume the input is an array A of length n ≥ 1, and the output is a single integer m. Your spec should capture two properties: (1) m is one of the elements of A, (2) m is at least as large as every element of A.


Hint
Property 1 is "there exists an index i such that A[i] = m." Property 2 is "for all indices j, A[j] ≤ m."


**Answer:**


`(∃i, (0 ≤ i &#x3C; n ∧ A[i] = m)) ∧ (∀j, (0 ≤ j &#x3C; n → A[j] ≤ m))`


Splitting into parts:


- **Membership:** `∃i (0 ≤ i &#x3C; n ∧ A[i] = m)` — m is one of the elements of A.
- **Upper bound:** `∀j (0 ≤ j &#x3C; n → A[j] ≤ m)` — every element is ≤ m.


Both properties are required. If we had only the membership claim, m could be any element, not necessarily the max. If we had only the upper bound, m could be some huge number like 10¹⁰⁰ that isn't in A at all.


This kind of two-part spec — membership plus an optimality property — will become the standard way to specify "argmax" operations, MST problems (Chapter 20), shortest paths (Chapter 18), and more.


**Q7.** Translate the following common programming contract into predicate logic: "For a priority queue, the top element is always the element with the smallest key among all elements in the queue."


Hint
Let Q be the multiset of elements, Key(e) be the key of element e, Top(q) be the element returned by `top()`. Your spec says: for every non-empty q, Top(q) ∈ q and Key(Top(q)) ≤ Key(e) for every e ∈ q.


**Answer:**


Let Q denote the queue (a multiset of elements), and Key(e) the key of e. Then:


`∀q (q ≠ ∅ → (Top(q) ∈ q ∧ ∀e ∈ q, Key(Top(q)) ≤ Key(e)))`


In words: "For every non-empty queue q, Top(q) is an element of q, and its key is the minimum among all elements of q."


This kind of specification is what's called a *class invariant* in software engineering. Formal verification tools translate such specs into runtime assertions or into proof obligations for a theorem prover.


**Q8.** A **prime number** is an integer p > 1 whose only positive divisors are 1 and p. Express "p is prime" as a predicate-logic statement. Then express "there are infinitely many primes" as a predicate-logic statement (hint: "infinitely many" is an existential-style claim — for every bound N, there's a prime larger than N).


Hint
"d divides p" can be expressed as `∃k, p = d · k` with k a positive integer. "Only 1 and p divide p" means: for all d dividing p, d = 1 or d = p.


**Answer:**


**"p is prime" formally:**


`Prime(p) ≡ (p > 1) ∧ (∀d ∈ ℤ⁺, ((∃k ∈ ℤ⁺, p = d · k) → (d = 1 ∨ d = p)))`


In words: p is greater than 1, and for every positive divisor d of p, d must be 1 or p.


**"There are infinitely many primes":**


`∀N ∈ ℕ, ∃p ∈ ℕ, (p > N ∧ Prime(p))`


In words: "For every natural number N, there exists a prime greater than N." This is the correct way to say "infinitely many": not that we have ∞ as a number, but that no finite bound contains them all. We'll prove this statement — one of Euclid's most elegant theorems — in Chapter 4.


### Think Deeper


**Q9.** Compare and contrast `∀x (P(x) → Q(x))` and `∀x P(x) → ∀x Q(x)`. Are they equivalent? If so, prove it; if not, give an example where they differ.


Hint
Consider a domain where P holds for some but not all elements.


**Discussion:**


They are **not equivalent**.


- `∀x (P(x) → Q(x))`: For every x, if P(x) holds, then Q(x) holds. This allows some x to have P false (the implication is vacuously true for them) and still be true overall.


- `∀x P(x) → ∀x Q(x)`: If every x satisfies P, then every x satisfies Q. This is a claim about whole predicates.


**Counterexample:** Domain = {1, 2}, P(1) = T, P(2) = F, Q(1) = T, Q(2) = F.


- `∀x (P(x) → Q(x))`: Check x=1: T → T = T. Check x=2: F → F = T. Conjunction: **True.**
- `∀x P(x) → ∀x Q(x)`: `∀x P(x)` is (T ∧ F) = F, so the whole implication is vacuously **True.**


Here both are true, so they don't disagree. Let me find a better counterexample.


Domain = {1, 2}, P(1) = T, P(2) = T, Q(1) = T, Q(2) = F.


- `∀x (P(x) → Q(x))`: x=1: T → T = T. x=2: T → F = F. Conjunction: **False.**
- `∀x P(x) → ∀x Q(x)`: `∀x P(x)` = T, `∀x Q(x)` = F. So T → F = **False.**


Both false here — still no disagreement. Let me try another setup.


Domain = {1, 2}, P(1) = T, P(2) = F, Q(1) = F, Q(2) = F.


- `∀x (P(x) → Q(x))`: x=1: T → F = F. x=2: F → F = T. Conjunction: **False.**
- `∀x P(x) → ∀x Q(x)`: `∀x P(x)` = F, `∀x Q(x)` = F. F → F = **True.**


**Here they disagree.** So the two formulas are not equivalent. In general, `∀x (P(x) → Q(x))` is stronger: it says "P implies Q element by element," whereas `∀x P(x) → ∀x Q(x)` says only "if all P, then all Q."


A common student error is to treat these as interchangeable. They are not.


**Q10.** In many programming languages, `for` loops iterate over a collection and a `while` loop tests a condition. Thinking of `for` as a universal quantifier over the collection and `while` as something like an existential reach, describe:


(a) What a `for` loop that returns False if any element fails a check is computing, in predicate-logic terms.
(b) What a `while` loop that searches for an element satisfying a condition is computing, in predicate-logic terms.


**Discussion:**


(a) A `for` loop like this:


```
for x in collection:
    if not P(x):
        return False
return True
```


is computing the boolean value of `∀x ∈ collection, P(x)` — a universal quantifier over a finite domain. If the domain is infinite, we can't evaluate this in finite time, which is why quantifiers over infinite domains are not directly computable in general.


(b) A `while` loop like this:


```
i = 0
while i &#x3C; n and not P(collection[i]):
    i += 1
return i &#x3C; n
```


is computing `∃x ∈ collection, P(x)`. The loop terminates either when an x is found (returning True) or when the whole collection is exhausted (returning False).


Programmers do this every day without thinking of it as quantifier evaluation. But seeing it this way unifies `all(...)`, `any(...)`, `filter(...)`, and `find(...)` in Python as computing quantified formulas over finite domains.


**A broader point:** **Finite-domain predicate logic is computable.** Infinite-domain predicate logic is only *partially* computable (and in general, undecidable). We'll glimpse this limitation in Chapter 23. For now, think of `for`/`while` as your programming vocabulary for finite-domain quantifiers.


**Q11.** SQL's `WHERE` clause applies a predicate to every row and keeps those satisfying it. What about SQL's `GROUP BY` and `HAVING`? Describe these at the level of predicate logic — what are they quantifying over, and with which quantifiers?


**Discussion:**


`GROUP BY` partitions rows into groups by the value of some key. `HAVING` then applies a predicate to each group. Together, they compute:


"For each group g (formed by GROUP BY), keep g if HAVING(g) is true."


The predicate in a HAVING clause often involves aggregates like COUNT, SUM, AVG. For instance, `HAVING COUNT(*) > 5` means: "the size of the group is greater than 5."


In predicate logic, this is: for each group g, the predicate is `|g| > 5`. So `GROUP BY` is effectively a grouping operation (not a quantifier per se), and `HAVING` is a filter — like an applied predicate on groups. The aggregate functions (COUNT, SUM) are higher-order operations that take a group and return a number — these go beyond first-order predicate logic into richer logics.


This is why SQL is often taught as "predicate logic for databases": the core is first-order predicate logic, and the extensions (aggregates, window functions) reach into richer logics.


This connection — between logic and databases — was made rigorous by Edgar F. Codd, who won a Turing Award for it in 1981. His insight: if you base the query language on predicate logic, you get a language that is expressive, composable, and theoretically clean. Every database engine in use today (PostgreSQL, MySQL, SQL Server, Oracle) traces its conceptual ancestry to predicate logic.


## Chapter Summary


Predicate logic extends propositional logic with:


- **Predicates**: parameterized propositions like `P(x)`, one of the central vocabulary items of mathematics and CS.
- **Universal quantifier** `∀`: "for every x."
- **Existential quantifier** `∃`: "there exists some x."
- **Nested quantifiers** and the importance of their order.
- **Quantifier negation rules**: ¬∀ becomes ∃¬ and ¬∃ becomes ∀¬.
- **Free vs. bound variables** — structural bookkeeping that matters more as formulas grow.


We used predicate logic to express the specifications of sorting algorithms, priority queues, and database queries, and we saw how SQL is essentially predicate logic for data. The FriendsConnect thread reappeared: predicate logic is how we phrase queries over a social graph (Chapter 2's propositional filter + this chapter's quantifiers together form the basis of any search feature).


Looking ahead: Chapter 4 puts predicate logic to work by writing actual mathematical proofs — direct proofs, proofs by contrapositive, and proofs by contradiction. Induction, the most important proof technique for computer science, gets its own dedicated chapter (Chapter 5). The vocabulary of quantifiers that you learned here will be our primary tool: you can't state or prove "for every n, P(n)" without ∀. Onwards to the craft of proof.


---

© Socratopia — socratopia.app← PreviousPropositional Logic — The Grammar of If-StatementsNext →Proof Techniques — How to Convince Another Mathematician (or Yourself)•*Codd won a Turing Award for turning predicate logic into SQL — so every query you've ever run traces its ancestry to this chapter. Next stop: Chapter 4, where we finally start writing actual proofs.

Download FreeSocratopia · No reading required · No language barrier