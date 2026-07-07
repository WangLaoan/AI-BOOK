# Chapter 3: Quantifiers — "For All" and "There Exists"


Near the end of Chapter 2 we introduced, tentatively, the claim that there are infinitely many primes. And we noticed a problem: the word "infinitely" did not yet live in our vocabulary. We had propositional logic — the grammar of whole statements — but nothing that could talk about variable ranging over a whole world of objects.


This chapter supplies that missing piece. We introduce the two **quantifiers** — the universal quantifier $\forall$
## 3.1 Open Sentences and Bound Variables


Recall from Chapter 2: an **open sentence** is a sentence that contains a free variable and therefore has no definite truth value. For example, "$x &#x3C; 5$
Open sentences become propositions in two ways:


Option 2 is what this chapter is about.


### Definition: Predicate


A **predicate** is an open sentence with one or more free variables. We typically write it as $P(x)$
In plain language, a predicate is a property of objects — something that can be true of some objects and false of others. "$x$
## 3.2 The Universal Quantifier $\forall$
### Definition: Universal Quantifier


The **universal quantifier** $\forall$
Examples.


### Proving Universal Statements


A universal claim is proved by an argument that applies to an *arbitrary* element. Specifically, to prove $\forall x \in S : P(x)$


The key move is step 1: we pick an arbitrary, unnamed element, and then we reason *as if* we knew nothing about it except that it is in $S$
**Before reading on:** Why does step 1 — "let $x$
The reason it works: the proof we give never uses any *specific* feature of $x$
### Disproving Universal Statements: Counterexamples


As we saw in Chapter 1 and formalized in Chapter 2: to disprove $\forall x \in S : P(x)$
Example. The claim "for every positive integer $n$
## 3.3 The Existential Quantifier $\exists$
### Definition: Existential Quantifier


The **existential quantifier** $\exists$
Examples.


### Proving Existential Statements


To prove $\exists x \in S : P(x)$
Note the sharp contrast with universal proofs: for a universal claim, we must argue for *arbitrary* $x$
Example. Prove that there exists an integer $n$
*Proof.* Take $n = 3$
That's it — a single concrete witness, verified.


### Disproving Existential Statements


To disprove $\exists x \in S : P(x)$
This is the asymmetry we met in Chapter 1, now stated in quantifier form: existence is proved by one example; non-existence is proved by a general argument.


## 3.4 The Asymmetry in One Table


Here is a table that every student of proof should internalize.


| Claim | To prove | To disprove |
|---|---|---|
| $\forall x : P(x)$
General argument for arbitrary $x$
Exhibit one counterexample |
| $\exists x : P(x)$
Exhibit one witness |


The table is the quantifier asymmetry in one line. It flips as you flip the quantifier. Universal claims are hard to prove (need general argument) and easy to disprove (one counterexample); existential claims are easy to prove (one witness) and hard to disprove (general argument).


## 3.5 Nested Quantifiers: The Order Matters


Now we come to the subtlety that catches almost every beginner. When you have multiple quantifiers, the *order* in which they appear changes the meaning of the statement.


Consider two sentences.


Sentence A says: given any real number, you can find a bigger one. (True — take $y = x + 1$
Sentence B says: there is a single real number that is bigger than every real number. (False — no such "largest real" exists.)


The two sentences differ only in the order of their quantifiers. Their meanings are as different as "every person has a mother" (Sentence A, true) and "there is one person who is everyone's mother" (Sentence B, wildly false).


### The Dependence Rule


Here is the intuition that makes sense of quantifier order.


**In $\forall x : \exists y : P(x, y)$ the $y$
**In $\exists y : \forall x : P(x, y)$ the $y$
The first is weaker (easier to satisfy); the second is stronger. If you have "a single $y$
**Before reading on:** Consider the claim "for every positive integer $n$
(The first is true: given any $n$
### Thread A: Restated with Quantifiers


We can now restate the claim from Chapter 2 precisely.


> **Claim (Thread A, second appearance).** $\forall n \in \mathbb{N} : \exists p \in \mathbb{N} : (p \text{ is prime} \land p > n)$
> "For every natural number $n$


This is a $\forall \exists$
This is the form we will prove in Chapter 8.


## 3.6 The Naive Attempt: Proof by Example, Made Rigorous


Before we close the chapter, let's return to a question raised in Chapter 1 and make it precise.


Consider the attempted "proof" of Thread A:


> "There are lots of primes — here, look: $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, \ldots$


Why is this not a proof?


In quantifier form, the claim we want to prove is $\forall n : \exists p : (p \text{ prime} \land p > n)$
This is the error of **proof by example** for a universal claim. It was already flagged in Chapter 1 informally; now we can see exactly why it fails in the grammar of quantifiers.


### Common Misconception: "If I show infinitely many examples, that's enough."


This misconception is subtle, because "infinitely many examples" sounds like it should cover a universal claim. But it doesn't — at least not in general.


Here's the issue. Suppose someone lists 100 examples: primes $2, 3, \ldots, 541$
You might object: "But what if they list primes $p_1, p_2, \ldots$
The real proof (Chapter 8) works differently: it takes any finite list of primes and constructs a new prime outside the list. That's a *constructive argument* that applies to an arbitrary $n$
## 3.7 Translation Between English and Quantifier Notation


A working mathematician constantly translates between English and the symbolic language of quantifiers. Here are examples.


### From English to Symbols


- "Every even integer is the sum of two primes" (Goldbach's Conjecture, essentially):
$\forall n \in \mathbb{Z} : (n \text{ even} \land n > 2) \to \exists p, q \in \mathbb{N} : (p \text{ prime} \land q \text{ prime} \land n = p + q)$
- "Every positive integer has a unique prime factorization":
$\forall n \in \mathbb{N} : (n > 1 \to \exists! \, \text{prime factorization of } n)$
- "Between any two distinct rationals there is another rational":
$\forall a, b \in \mathbb{Q} : (a &#x3C; b) \to \exists c \in \mathbb{Q} : a &#x3C; c &#x3C; b$


### From Symbols to English


- $\forall \epsilon > 0 : \exists N \in \mathbb{N} : \forall n \geq N : |a_n - L| &#x3C; \epsilon$
- $\exists x \in \mathbb{R} : \forall y \in \mathbb{R} : x \leq y$


### Style Advice


When writing mathematics, be explicit about quantifiers. In everyday writing we often drop them, relying on context — but in a proof, quantifier slippage is the source of most subtle errors. Always ask yourself: which variables are bound, and by which quantifier, and in what order?


## 3.8 Uniqueness: A Specialized Quantifier


One more piece of notation. We occasionally want to say "there is *exactly one* $x$
### Definition: Unique Existence


$\exists! x : P(x)$
In quantifier form: $\exists x : (P(x) \land \forall y : (P(y) \to y = x))$
In plain language: at least one $x$
We will meet uniqueness-claim proofs in force in Chapter 14 when we prove the Fundamental Theorem of Arithmetic: every integer greater than 1 has a *unique* prime factorization.


## 3.9 Exercises


### Concept Check


**Q1.** Identify the free variable(s) in each expression. Which are open sentences and which are propositions?


(a) $x^2 > 0$
> *Hint: Look for variables not bound by any quantifier.*


**Answer:**
(a) Free variable: $x$
**Q2.** Translate each English statement into quantifier notation, specifying the universe of quantification.


(a) Every prime greater than 2 is odd.
(b) There exists a positive integer that is both even and prime.
(c) For every real number, its square is non-negative.
(d) Some students in this class like mathematics.


> *Hint: Write the statement as a conditional: "For every $x$


**Answer:**
(a) $\forall p \in \mathbb{N} : ((p \text{ is prime} \land p > 2) \to p \text{ is odd})$
**Q3.** Translate each quantified statement into English.


(a) $\forall n \in \mathbb{N} : \exists m \in \mathbb{N} : m > n$
**Answer:**
(a) "For every natural number, there is a larger natural number." (True.)
(b) "There is a natural number that is greater than or equal to every natural number." (False — no largest natural number.)
(c) "For every real number $x$
Notice (c) and (d) differ only in the order of quantifiers, and this difference flips the truth value from true to false.


**Q4.** True or false: "Every integer has an additive inverse in the integers." Restate the claim in quantifier notation and justify your answer.


**Answer:** True. Claim: $\forall n \in \mathbb{Z} : \exists m \in \mathbb{Z} : n + m = 0$
**Q5.** Write out the statement of the claim "there are infinitely many primes" using only $\forall$
**Answer:** $\forall n \in \mathbb{N} : \exists p \in \mathbb{N} : (p > n \land p \text{ is prime})$
**Q6.** The negation of a quantified statement can be computed mechanically. Guess the negation of $\forall x : P(x)$
**Answer:** The negation of $\forall x : P(x)$
In symbolic form: $\neg \forall x : P(x) \equiv \exists x : \neg P(x)$
### Application Problems


**Q1.** Prove: For every positive integer $n$
> *Hint: This is a $\forall \exists$


**Answer:**


*Claim.* $\forall n \in \mathbb{Z}^+ : \exists m \in \mathbb{Z}^+ : m > n^2$
*Proof.* Let $n$
*Reflection.* The witness $m$
**Q2.** Disprove: $\exists y \in \mathbb{R} : \forall x \in \mathbb{R} : y \leq x$
> *Hint: This is an existence claim. To disprove it, show that for every candidate $y$


**Answer:**


*Claim (to disprove).* There is a real number $y$
*Proof of the negation.* Suppose, for the sake of argument, that some real number $y$
In symbols, we have just proved $\neg(\exists y \forall x : y \leq x)$
*Reflection.* We disproved an existence claim by taking an arbitrary candidate $y$
**Q3.** Thread B connection. The statement "there exist integers $a, b$" can be rephrased (by squaring) as "there exist positive integers $a, b$