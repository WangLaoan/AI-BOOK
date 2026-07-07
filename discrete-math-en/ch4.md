# Chapter 4: Proof Techniques — How to Convince Another Mathematician (or Yourself)


In Chapter 3, we ended with "there are infinitely many primes" — Euclid's theorem from around 300 BCE. We wrote down the statement in predicate logic: `∀N ∈ ℕ, ∃p ∈ ℕ, (p > N ∧ Prime(p))`. But stating a theorem is not the same as proving it.


This chapter is about proof — the central activity of mathematics and a skill no computer scientist can do without. By the end, you'll understand three classical proof techniques (direct, contrapositive, contradiction), and you'll have proven Euclid's theorem and a handful of others.


A word of encouragement first. If you've never written a proof, you're in exactly the right place. Many students feel proofs are "hard" — but mostly that's because they haven't seen them broken down yet. A proof is just a chain of logical steps from premise to conclusion, where each step is justified by a rule you already know from Chapters 2 and 3. You'll write some that feel easy and some that feel impossible; this chapter focuses on building the pattern-matching skill that lets you see which proof technique fits which situation.


## 4.1 What Is a Proof, Really?


### Definition: Proof


A **proof** is a finite sequence of statements, each of which is either (a) a premise of the theorem or a previously established fact, or (b) a consequence of earlier statements by a valid rule of inference. The final statement is the theorem's conclusion.


In plain language: a proof is a chain of reasoning. Every statement in the chain is either "given" or "follows from earlier statements by a rule we're entitled to use." The chain ends with what you set out to prove.


Notice three features this definition highlights:


1. **Finite.** A proof must have a finite number of steps. You can't argue forever.
2. **Justified.** Every step must have a reason. "This is true because I say so" is not a reason; "by modus ponens applied to steps 3 and 7" is.
3. **Valid rules of inference.** The rules come from propositional and predicate logic — tautologies, equivalences, and specific inference patterns we'll introduce.


In practice, proofs written by humans are less formal than this strict definition. They use English prose, leave some obvious steps unspoken, and trust the reader to fill gaps. But the underlying logical structure must be there — if challenged, every step must have a rigorous justification.


### Informal vs. formal proofs


Most of this book uses **semi-formal** proofs: English prose with careful logical structure. At one extreme, you can write a proof as a completely formal sequence of logical steps that a computer can check (this is what "automated theorem proving" does). At the other, you can give an intuitive argument that's correct but elides details. The right level depends on your audience.


Throughout this book, our standard is: **precise enough that another mathematician can fill in any missing steps without difficulty**. Vague words like "clearly" or "obviously" are OK when they really are clear; they're dangerous when they hide a gap.


## 4.2 Direct Proofs


The simplest and most common proof strategy: assume the hypothesis and derive the conclusion step by step. This is how we prove statements of the form "if P, then Q."


### Template for a direct proof of `P → Q`


1. Assume P.
2. Derive a chain of consequences.
3. Conclude Q.


Let's do one.


### Theorem 1. The sum of two even integers is even.


**Proof.** Let m and n be even integers. By the definition of even, there exist integers a and b such that m = 2a and n = 2b. Then:


`m + n = 2a + 2b = 2(a + b)`


Since a + b is an integer, 2(a + b) is of the form 2k for some integer k. Therefore m + n is even. ∎


(The symbol ∎ — sometimes a hollow square □ or the letters "QED" — marks the end of a proof. "QED" is from the Latin *quod erat demonstrandum*, "which was to be demonstrated.")


What made that proof work?


- **We started with the hypothesis**: "Let m and n be even."
- **We unpacked the definition**: "there exist integers a and b such that m = 2a, n = 2b."
- **We performed algebra**: factored 2.
- **We recognized the result fit the definition of even**: "of the form 2k."
- **We stated the conclusion**: "Therefore m + n is even."


Every good direct proof has this rhythm: unpack the definitions in the hypothesis, manipulate, re-pack into the definitions required by the conclusion. Knowing definitions *exactly* is therefore essential — the whole proof lives in the gap between "what we're given" and "what we need to show," and the definitions bridge the two.


### Theorem 2. The product of two odd integers is odd.


**Proof.** Let m and n be odd. By definition, there exist integers a and b such that m = 2a + 1 and n = 2b + 1. Then:


`m · n = (2a + 1)(2b + 1) = 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1`


Since 2ab + a + b is an integer, m · n has the form 2k + 1 for integer k. Therefore m · n is odd. ∎


Notice the pattern is identical to Theorem 1: **unpack → compute → re-pack**.


### Theorem 3. If n² is even, then n is even. — or is it?


Try to prove this directly. You assume n² is even, so n² = 2k for some k. Now… what? You want to derive that n = 2 × something. But taking the square root of 2k doesn't give you anything of the form 2 × integer without more work.


This is a case where **direct proof doesn't easily work**. When that happens, it's time for a different technique. Enter: proof by contrapositive.


## 4.3 Proof by Contrapositive


Recall from Chapter 2 that `P → Q ≡ ¬Q → ¬P`. These two statements are logically equivalent. So proving `P → Q` is the same as proving `¬Q → ¬P`, and sometimes the contrapositive is much easier to prove directly.


### Template for a proof by contrapositive of `P → Q`


1. Assume ¬Q (the negation of the conclusion).
2. Derive a chain of consequences.
3. Conclude ¬P (the negation of the hypothesis).


Let's revisit Theorem 3.


### Theorem 3. If n² is even, then n is even.


**Proof (by contrapositive).** We prove the contrapositive: if n is odd, then n² is odd.


Assume n is odd. Then n = 2a + 1 for some integer a. So:


`n² = (2a + 1)² = 4a² + 4a + 1 = 2(2a² + 2a) + 1`


Since 2a² + 2a is an integer, n² is of the form 2k + 1 for integer k. Therefore n² is odd. ∎


Beautiful! We avoided taking a square root entirely. **When the conclusion is easier to negate than the hypothesis, try contrapositive.**


### When to reach for contrapositive


Patterns where contrapositive often works best:


- The hypothesis is an equation or "object exists," and the conclusion is a divisibility or parity statement that's hard to reach from the equation.
- The conclusion is a negation already: "if X, then not Y." The contrapositive starts with "if Y…" — no double negatives.
- The conclusion is about a property of a specific construction, and negating the property gives you structural information.


## 4.4 Proof by Contradiction


The third classical technique. To prove P, you assume `¬P` and derive a contradiction — that is, derive some statement of the form `Q ∧ ¬Q`, or equivalently, derive something you know to be false. The assumption `¬P` must therefore be wrong, so P must be true.


### Template for proof by contradiction


1. Assume ¬P (the negation of what you want to prove).
2. Derive a chain of consequences.
3. Arrive at a contradiction (a statement and its negation, or a false statement).
4. Conclude P.


### Contradiction vs. contrapositive — when to pick which


Beginners often feel that contradiction and contrapositive look the same; both involve "assuming the negation." The subtle but important difference:


|  | You assume... | You derive... | You conclude... |
|---|---|---|---|
||
||


Key differences: