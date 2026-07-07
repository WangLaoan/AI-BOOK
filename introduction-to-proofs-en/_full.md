# Chapter 1: What Does It Mean to *Prove* Something?


Here is a question you have lived with your whole life, even if no one has ever asked you directly: *how do you know?*


You know that $2 + 2 = 4$
This chapter is about that list. It is about what it takes for a statement to earn the label *proved* — and about why that label is harder to earn than you might think.


## 1.1 Three Ways of Being Convinced


Suppose someone tells you the following claim:


> Every odd number that is greater than 1 is the sum of a prime and twice a square.


Is that true? Let's check some cases.


$3 = 3 + 2 \cdot 0^2, \quad 5 = 3 + 2 \cdot 1^2, \quad 7 = 5 + 2 \cdot 1^2, \quad 9 = 7 + 2 \cdot 1^2.$
"There are infinitely many prime numbers."
"For all real numbers $x$

---

# Chapter 2: Propositional Logic — The Grammar of Argument


In Chapter 1 we said that a proof is a chain of steps with no gaps. But what counts as a step? Before we can answer that, we need a precise language for the *things* that get connected step to step — mathematical statements themselves.


This chapter builds that language. It is called *propositional logic*, and it is the grammar of mathematical argument. By the end of this chapter you will be able to write, read, combine, and transform statements with the same care that a writer uses for sentences. The payoff is large: the techniques in Part 2 (direct proof, contrapositive, contradiction) are each a way of *exploiting the logical shape* of a statement, and you cannot exploit a shape you cannot see.


## 2.1 Propositions


Consider the following sentences.


- "Seven is prime."
- "Every integer greater than 2 is the sum of two primes."
- "$\pi > 3$
"Please close the door."
- "Is it raining?"


The first three are in the category we care about: each is a declarative statement that is either *true* or *false*. The fourth is a request, not a statement. The fifth is a question. The sixth is trickier — whether "$x &#x3C; 5$
### Definition: Proposition


A **proposition** is a declarative statement that is either true or false, but not both.


In plain language, a proposition is a sentence that stakes out a definite claim — one we could in principle investigate and determine the truth of. Propositions are the atoms of logical argument: the things we combine and reason about.


### Why We Insist on "True or False"


Mathematical argument proceeds by combining known truths to deduce new ones. This only works if every ingredient is unambiguously true or false. A sentence that is neither — or both — would poison the chain. (Philosophers have rich discussions about sentences like "this sentence is false"; we will not touch them here. Standard mathematics confines itself to propositions in the sense above, and all is well.)


**Before reading on:** Which of the following are propositions?
(a) "Goldbach's conjecture is true." (b) "The number $n^2 + n + 41$
(Discussion: (a) is a proposition — either Goldbach's conjecture is true or it is not, even though we don't yet know which. (b) is an open sentence, not a proposition, because it has a free variable $n$
## 2.2 Connectives: Building Compound Propositions


From simple propositions we build compound ones using **logical connectives**. There are five we care about.


### Definition: Connectives


Let $p$


Four of these are intuitive. Implication is the one that trips up almost every beginner, and we will spend several paragraphs on it.


### The Inclusive "Or"


When we say "it's raining or it's snowing" in ordinary English, we often mean one or the other but not both — the *exclusive* or. Mathematical "or" is the *inclusive* or: $p \lor q$
## 2.3 Truth Tables


The definitions above can be compactly summarized in tables.


**Negation:**


||
|---|
| T | F |
| F | T |


**Conjunction, Disjunction:**


||
|---|
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |


**Implication and Biconditional:**


||
|---|
| T | T | T | T |
| T | F | F | F |
| F | T | T | F |
| F | F | T | T |


Study the implication column carefully. The only row where $p \to q$
**Before reading on:** Look at the third row: $p$
### Why Implication Works This Way


Students often protest: "If $p$
Here is the standard answer. The implication $p \to q$
Concrete example: "If it rains tomorrow, then I'll bring an umbrella." If it rains and I bring an umbrella, I kept my promise (row 1: T → T = T). If it rains and I don't bring one, I broke my promise (row 2: T → F = F). If it doesn't rain, then — whatever I do with my umbrella — I haven't broken the promise (rows 3 and 4: F → ? = T). This isn't a mathematician's trick; it is the only consistent way to assign a truth value to the conditional so that mathematical reasoning works.


### Definition: Vacuous Truth


An implication $p \to q$
In plain language, a vacuously true statement is one whose "if" part never kicks in. For example, "every unicorn on Earth has three horns" is vacuously true — there are no unicorns on Earth, so the claim about their horns is never tested, so it is not false. Mathematicians make such statements all the time. "Every positive integer less than 1 is prime" is vacuously true. It sounds strange, but the logic demands it.


### Common Misconception: "If the hypothesis is false, the implication is meaningless."


This is exactly wrong, and it matters. The implication $p \to q$
## 2.4 Logical Equivalence


Two propositions are **logically equivalent** if they have the same truth value in every row of their truth table — that is, if they are *the same proposition, wearing different clothes*.


### Definition: Logical Equivalence


Two propositions $P$
Why does this matter? Because if $P \equiv Q$
### Worked Example: The Contrapositive


Claim: $p \to q$
To prove this, we build a truth table covering all four possible combinations of truth values for $p$
||
|---|
| T | T | F | F | T | T |
| T | F | F | T | F | F |
| F | T | T | F | T | T |
| F | F | T | T | T | T |


The fifth and sixth columns agree in every row. Therefore $p \to q \equiv \neg q \to \neg p$
This equivalence is the foundation of **proof by contrapositive**, which we will formalize in Chapter 7. The intuition: instead of proving "if $p$
### Common Misconception: Converse and Inverse


There are three statements related to $p \to q$


Only the contrapositive is logically equivalent to the original. The converse and inverse are *not* generally equivalent to $p \to q$
Concrete illustration. Let $p$
The confusion between these four statements is one of the most persistent errors in beginner proof writing. We will return to it in Chapters 5 and 7.


### Worked Example: De Morgan's Laws


De Morgan's Laws tell us how negation distributes across `and` and `or`.


$\neg(p \land q) \equiv \neg p \lor \neg q$ being irrational (which we will see in Chapter 8) be affected?

---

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

---

# Chapter 4: Negation and Disproof


In Chapter 3 we saw that universal claims are hard to prove (you need a general argument) and easy to disprove (one counterexample does it). We also saw — preview style, in Concept Check Q6 — that the negation of a universal claim is an existence claim, and vice versa. This chapter makes those rules precise, and then uses them to tackle the whole question of *disproof*: when the right move is not to prove a claim but to show that it fails.


Disproof is an underrated skill. Many of mathematics' great turning points came when someone showed that a long-believed claim was actually false. Disproof clears the ground; it distinguishes conjecture from theorem; it sets the stage for the refined, correct version of a claim. And — not least — it is what will enable Thread B. We've been circling the question "is $\sqrt 2$ rational?" since Chapter 1. In this chapter we begin disproving that it is.

---

# Chapter 5: Mathematical Writing — Clarity, Precision, and Style


For the last four chapters we have built the logical machinery of proof: statements, connectives, quantifiers, and the asymmetry between proof and disproof. Now we pause for a chapter that is mostly about style.


This is not a detour. A proof that cannot be read is not a proof. Mathematicians care about style because a chain of correct reasoning is useless if the next person cannot follow it. Just as a program must be correct *and* readable, a proof must be logically valid *and* communicable. In this chapter we lay out the principles of mathematical writing that will carry us through the rest of the book.


Treat this chapter as a reference. You will return to it again and again as you write.


## 5.1 The Stranger Test


The golden principle of mathematical writing is the **stranger test**:


> *Would a careful stranger — someone intelligent but unfamiliar with this problem, this proof, and you — be able to read your proof and verify each step independently?*


The stranger is not a skeptic, a grader, or an enemy. They are a patient, thoughtful reader who is willing to think but not willing to *guess*. They will follow your argument if you give them every link; they will stop if any link is missing.


Almost every rule below is a consequence of the stranger test.


## 5.2 Define All Variables Before Using Them


Every variable in a proof must be introduced — given a name, a type, and a scope — before it appears in the argument. This is not a formality; it is the reader's only way to know what you mean.


### Good and Bad Examples


**Bad.**


> Proof. We have $a = 2k$


The stranger reads this and immediately stops. Where did $a$
**Good.**


> Proof. Suppose $a$


Now the stranger knows: $a$
### Rules of Variable Introduction


1. **Universal variables** are introduced with phrases like "let $n$
**Existential variables** are introduced with phrases like "there exists an integer $k$
**Free variables** — variables whose meaning is determined by context — should be rare in a proof. If you find yourself writing a variable whose role you cannot explain in a single sentence, rewrite.


## 5.3 Use Definitions Verbatim


When a proof uses a term like "even" or "prime," it must use the *exact* definition of that term, not a rough paraphrase.


### Bad


> We want to show $n^2$


This is hand-wavy. What does "because" mean? The reader has no way to check the reasoning except to accept the claim on faith.


### Good


> We want to show $n^2$


Every step is traceable to a definition or a previous result. A stranger can check each line.


### Definitions Are the Ground Floor


You cannot prove that an integer is even without appealing to the definition of even. The definition is the ground floor of the argument — the place where the proof touches the actual mathematics. When in doubt, unpack. A proof that unpacks too much is slightly tedious to read; a proof that unpacks too little is unreadable.


## 5.4 Structure Your Proof


A proof should have a visible structure — a beginning, a middle, and an end.


### Opening: State What You're Proving


Begin with the claim, in precise form.


> **Claim.** If $n$


### Middle: The Argument


Conduct the argument with clear transitions. Use phrases like:


### End: Signal Completion


End with some marker that the proof is done. The traditional markers are **$\blacksquare$ (a solid square), **$\square$ (an open square), or **QED** (from the Latin *quod erat demonstrandum*, "which was to be shown").


In this book we use $\blacksquare$
## 5.5 Four Common Beginner Errors


Let us enumerate the four errors that most often appear in beginner proofs, with examples of each.


### Error 1: Undefined Variables


**Bad.** "Let $n = 2k$
What are $n$
**Good.** "Since $n$
Now we know where $n$
### Error 2: Missing Quantifiers


**Bad.** "$x^2 \geq 0$
For what $x$
**Good.** "For every real number $x$
### Error 3: Skipping Steps


**Bad.** "Since $a^2 = 2b^2$
This skips a crucial step: $a^2 = 2b^2$
**Good.** "Since $a^2 = 2b^2$
(Of course, until Chapter 7, we cannot actually use that lemma — which is *why* the proof of $\sqrt 2$'s irrationality is deferred. The habit of naming every step, including missing ones, is what allows you to notice when a step is missing.)

---

# Chapter 6: Direct Proof


Part 1 is complete. We have the grammar of mathematical statements (propositional logic), the language of quantifiers, the rules of negation and disproof, and the style of clean mathematical writing. Now we begin Part 2, where the real work starts. We will learn — one by one — the core techniques for *proving* universal claims. Direct proof is the first, the simplest, and the one that underlies all the others.


A direct proof establishes "if $P$
Yet "just a march" is harder than it sounds. The craft of direct proof — knowing what to unpack, when to substitute, how to manipulate, and when to recognize that you've reached the goal — takes practice. This chapter gives that practice, and, along the way, advances Thread C and foreshadows Thread B's Chapter 8 climax.


## 6.1 The Structure of a Direct Proof


Here is the template.


> **To prove "if $P$


> 1. Assume $P$
> Through a sequence of valid logical steps (each justified by a definition, a previously proved result, a hypothesis, or a logical rule), deduce $Q$
> Conclude.


This template is the *skeleton* of every direct proof. The flesh is in steps 1 and 2 — how precisely you assume $P$
### The Unpack → Compute → Repack Pattern


Most direct proofs have a three-beat internal rhythm:


1. **Unpack** the hypothesis. Translate $P$
2. **Compute** or manipulate. Use the unpacked content to derive something algebraically. This is where the "work" of the proof happens: equations, substitutions, factorizations.


3. **Repack** into the conclusion. Show that what you've computed matches the definition of the thing you want to prove. For example, if you've derived "$n^2 = 2(2k^2)$


Every proof we've written so far in this book follows this pattern, and most direct proofs you'll ever write will. The pattern becomes so automatic that experienced mathematicians barely notice it. But until it *is* automatic, name it explicitly as you go.


## 6.2 The First Worked Example


**Claim.** For every integer $n$
### Scratch Work


What's the hypothesis? $n$
What's the goal? $n^3$
Compute: $n^3 = (2k)^3 = 8k^3 = 2(4k^3)$
Is $4k^3$
### Formal Proof


Let $n$
$n^3 = (2k)^3 = 8k^3 = 2(4k^3).$, which takes us out of the integers in general.) Direct proof is an awkward fit.

---

# Chapter 7: Proof by Contrapositive


Direct proof, in Chapter 6, was a forward march: assume the hypothesis, unpack it, compute, and repack into the conclusion. The march works when the hypothesis has structural content that can be manipulated. But — as we saw in Section 6.5 — sometimes the hypothesis doesn't unpack well. The classical example is "if $a^2$
This chapter introduces a technique that handles exactly such cases: **proof by contrapositive**. Instead of proving "if $P$
By the end of this chapter, we'll have Thread B's long-missing lemma — "if $a^2$ itself.

---

# Chapter 8: Proof by Contradiction


This is a big chapter. After seven chapters of building machinery, we are finally ready to prove two of the most famous results in all of mathematics: that there are infinitely many prime numbers (Thread A's first full proof, due to Euclid around 300 BCE), and that $\sqrt 2$ is irrational (Thread B's long-awaited climax). Both proofs use the technique this chapter introduces: **proof by contradiction**.

---

# Chapter 9: Proof by Cases and Constructive vs. Existence Proofs


In the last three chapters you learned three techniques: direct proof, contrapositive, and contradiction. Each one works by transforming the *shape* of a statement — direct proof tackles $p \to q$
But some statements resist all three. Consider:


> For every integer $n$


You can try direct proof. Let $n$
That's the argument. It worked. But notice what you did: you *split the problem into cases* and handled each one separately. This is not a trick — it's a new technique, and it's everywhere in mathematics.


This chapter covers two related ideas. The first is **proof by cases**: when a single argument doesn't cover all possibilities, split the universe into non-overlapping cases that together cover everything, and prove the claim in each case. The second is the distinction between **constructive** and **non-constructive** existence proofs — a philosophically charged split that goes back to the beginnings of modern logic.


By the end, you'll have all five classical proof techniques in your toolkit. Part 2 closes here. In Part 3, induction will open a new territory.


---


## 9.1 When One Argument Isn't Enough


Not every proof flows in a single stream. Sometimes the landscape has a divide, and you must climb both sides.


### The Parity Claim as a Case Study


Let's walk through the full argument for $n^2 + n$
**Scratch Work.** I want to show $n^2 + n$
How to prove it in general? Factor: $n^2 + n = n(n+1)$
But "one of them must be even" is the claim I need to justify. Why is it true? Because for any integer $n$
**Formal Proof.**


> **Claim.** For every integer $n$
> *Proof.* Let $n$
> *Case 1: $n$ By definition, there exists an integer $k$
> $n(n+1) = 2k(n+1) = 2\bigl(k(n+1)\bigr),$
> **Reflection.** Two features of this proof are characteristic of case arguments:


> - **Exhaustiveness.** The cases must cover every possibility. Here, every integer is even or odd — no integer escapes. If you split into cases but forget a case, the proof has a hole even if each case you handled is correct.


> This two-part structure — exhaust the possibilities; reach the same conclusion in each — is the heart of proof by cases.


> Before reading on, try this: prove that for every integer $n$
>
---


> ## 9.2 The Structure of a Case Argument
>
>
> Let's formalize what we just did.


> ### Definition: Proof by Cases
>
>
> A **proof by cases** of a claim $C$
>


> If both properties hold, we conclude that $C$
> A common but not universal extra property is **mutual exclusivity**: at most one of the $H_i$
> The logical skeleton is this: if you know $H_1 \vee H_2 \vee \cdots \vee H_k$
> ### Common Misconception
>
>
> **Misconception:** "I only need to prove the claim in the cases I can think of."


> **Where it breaks:** The whole argument rests on exhaustiveness. If you miss a case, the proof establishes only a partial result, not the full claim.


> **An example of this flaw.** Suppose someone argues:


> **
> *Claim.* For every real number $x$
> *Flawed "proof".* Consider two cases. Case 1: $x \geq 0$


The flaw is obvious once you look for it: what about $-1 &#x3C; x &#x3C; 0$
The moral: after writing out your cases, pause and ask yourself: "Is there a value of the variable that fits none of my cases?" If the answer is yes — even once — your argument has a gap.


### When Cases Are Natural


Certain structural features of a claim practically announce "use cases":


- **Parity.** Every integer is even or odd.
- **Sign.** Every real number is positive, negative, or zero.


Before reading on, match each of the following claims to the most natural case split — don't prove them yet, just identify the cases:


For (a): sign of $x$

---


## 9.3 A Second Worked Example: Modular Cases


Cases split by modular residues are among the most powerful tools in number theory. Here is a small demonstration.


> **Claim.** For every integer $n$


**Scratch Work.** We want to show $n^2 \bmod 4 \in \{0, 1\}$
**Formal Proof.**


> *Proof.* Let $n$
> *Case 1: $n$ Write $n = 2k$
> *Case 2: $n$ Write $n = 2k+1$
> $n^2 = (2k+1)^2 = 4k^2 + 4k + 1 = 4(k^2 + k) + 1,$
> **Reflection.** A small result, but a far-reaching one. It says the squares of integers avoid the residues 2 and 3 modulo 4. This has beautiful consequences: for example, no integer of the form $4k+3$
>
---


> ## 9.4 Constructive vs. Non-Constructive Existence Proofs
>
>
> The second half of the chapter pivots to a completely different topic. Case analysis is about handling universal claims. Now we turn to **existential** claims: statements of the form "there exists an $x$
> ### Two Styles of Existence Proof
>
>
> There are two fundamentally different ways to prove $\exists x\, P(x)$
>


> Both are valid. Both count as proofs. But they differ in what they *deliver*: the constructive proof gives you a witness; the non-constructive proof gives you only assurance.


> ### A Constructive Example
>
>
> **
> **Claim.** There exist integers $a, b$
> *Proof (constructive).* Take $a = 6, b = 5$


Nothing to argue, really. We produced the witness, and that ends it. This is the cleanest kind of existence proof — the reader can check it directly.


### A Non-Constructive Example (Classic)


The most famous non-constructive argument in elementary mathematics is this one.


> **Claim.** There exist irrational numbers $a$


**Scratch Work.** We need to exhibit (or argue for) two irrationals whose "irrational raised to irrational" turns out rational. Natural candidate: $\sqrt{2}$ is irrational (Chapter 8). What about $\sqrt{2}^{\sqrt{2}}$

---

# Chapter 10: Weak Induction — The Domino Principle


Every technique you've learned so far has been, in essence, a way to prove a *single* statement. Even a universal claim like "for every integer $n$
But some claims seem to demand a *family* of proofs, one for each natural number. Consider:


> For every positive integer $n$
> $1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}.$
> There is no obvious direct proof. The sum on the left depends on $n$
> Mathematical induction is the tool built for exactly this kind of claim. It is a method for proving statements about every natural number — infinitely many of them — with finitely much labor.


> Induction feels, at first, like it couldn't possibly be legal. "You're using the thing you're trying to prove!" is a common complaint, and it's worth taking seriously. Most of this chapter is about understanding *why* induction works, not just how to apply it.


> By the end, you'll have a new kind of argument in your toolkit — one that opens the door to number theory, combinatorics, algorithm analysis, and much of modern mathematics.


>
---


> ## 10.1 An Infinity of Claims at Once
>
>
> Suppose someone asks you to prove:


> **
> $1 + 2 + 3 = \frac{3 \cdot 4}{2} = 6$
> $1 + 2 + 3 + 4 = \frac{4 \cdot 5}{2} = 10$
> $1 + 2 + 3 + 4 + 5 = \frac{5 \cdot 6}{2} = 15$


Each of these is easy — just arithmetic. You could verify the claim for every $n$
So you face a quandary: how do you prove an infinite number of statements with a finite argument?


### The Domino Metaphor


Imagine an infinite line of dominoes, one for each positive integer. Suppose:


1. The first domino is knocked over.
2. Each domino is close enough to the next that if it falls, it knocks the next one over.


Then *every domino falls*, even though you only knocked over the first one by hand. The physics does the rest.


This is the idea behind induction. To prove a statement $P(n)$


From (1) and (2), it follows that $P(n)$
**Before reading on,** try to see why this is *not* circular reasoning. The inductive step doesn't assume $P(n)$
### The Principle Stated Cleanly


### Definition: The Principle of Mathematical Induction (Weak Form)


Let $P(n)$


Then $P(n)$
The hypothesis "if $P(n)$

---


## 10.2 A First Full Proof by Induction


Let's prove the motivating claim.


**
**Theorem (Gauss Sum).** For every positive integer $n$
$1 + 2 + 3 + \cdots + n = \frac{n(n+1)}{2}.$
### Scratch Work


Before setting up the induction, let us think about why the formula $n(n+1)/2$
*Route 1 — Gauss's schoolboy trick.* Pair the first and last terms: $1 + n$
Route 1 *proves* the formula — it is a legitimate, non-inductive derivation. But it splits into cases (odd vs. even) and so is a bit awkward. Induction, by contrast, gives a single unified argument.


*Route 2 — compute small cases to check.* $n=1$
Good. Now set up the induction.


Let $P(n)$
*Base case.* $P(1)$
*Inductive step.* Assume $P(n)$
Now comes the key move: where do I *use* the inductive hypothesis? I have two expressions to match. The left side of $P(n+1)$
$1 + 2 + \cdots + n + (n+1) = \underbrace{[1 + 2 + \cdots + n]}_{\text{apply IH}} + (n+1) = \frac{n(n+1)}{2} + (n+1).$

---

# Chapter 11: Strong Induction and the Well-Ordering Principle


Weak induction has a built-in limitation. In the inductive step, the hypothesis gives you $P(n)$
For many claims that's enough. The Gauss sum, the sum of odd squares, the inequality $2^n > n$
But some claims refuse to fit. Here is a classical example:


> Every integer greater than 1 has at least one prime factor.


Let's try to prove this by weak induction. Base case $n = 2$
Inductive step: assume every integer in $\{2, 3, \ldots, n\}$
What we really want is: "in the inductive step, let me assume $P(k)$
This chapter develops strong induction, shows why it's logically equivalent to weak induction (so we don't gain "more proving power"), and introduces its twin sibling, the **Well-Ordering Principle**. Finally, we use strong induction to prove the first genuine number-theoretic theorem of the book — every integer greater than 1 has a prime factor — setting up Chapter 14's Fundamental Theorem of Arithmetic.


---


## 11.1 When Weak Induction Falls Short


The example above is not contrived. A surprising number of claims require the inductive step to draw on multiple smaller cases.


Consider another: the Fibonacci numbers, defined by $F_1 = 1$
Or consider stamp postage: "every integer amount of postage at least 12 cents can be made with only 4-cent and 5-cent stamps." Proving $P(n+1)$
The pattern: when the inductive step's reasoning requires the truth of $P$
### The Fix


The natural move: when assuming the hypothesis, grant yourself *everything* below the current case.


### Definition: The Principle of Strong Induction


Let $P(n)$


Then $P(n)$
The difference from weak induction is a single word: the inductive hypothesis is now "$P(k)$
Some books state strong induction with multiple base cases (often 2 or 3), and the reason is purely practical: for certain claims, a single base case is insufficient to start the inductive step. We'll see one such example in Section 11.6. In essence, *the base cases must cover every case needed by the inductive step*.


---


## 11.2 Strong Induction Is No More Powerful Than Weak Induction


This will sound surprising. We just argued that weak induction can't handle the prime factor claim. So how can strong induction be "no more powerful"?


The answer: *any proof by strong induction can be rewritten as a proof by weak induction* — by restating the target statement. The power of strong induction comes from convenience, not from some logical superiority.


### The Trick


Suppose you want to prove $P(n)$
$Q(n) := \text{"}P(k) \text{ holds for every integer } k \text{ with } 1 \leq k \leq n.\text{"}$← PreviousWeak Induction — The Domino PrincipleNext →Structural Induction•*Strong induction, weak induction, and well-ordering all turn out to be the same coin seen from three sides. That broken every-power-of-2-equals-1 proof hides a subtle trap — want to hunt down exactly where it breaks together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: Structural Induction


So far, induction has meant induction on integers. Every proof has had the same rhythm: base case at some starting integer; inductive step moving from $n$
But consider this claim:


> For every binary tree $T$


There is no natural "integer $n$
It turns out there's a more natural move: induct on the *structure* of the tree itself. A binary tree is either a leaf (a base case) or a root with two smaller subtrees (a constructor case). Any inductive proof can mirror this structure: handle leaves in the base case; handle composite trees in the inductive step, assuming the claim for the two subtrees.


This is **structural induction**. It generalizes the induction of Chapter 10–11 from the natural numbers to any class of objects defined **recursively** — that is, built up from base pieces using constructors. Strings, trees, logical formulas, finite sets, arithmetic expressions — all of these admit structural induction.


Structural induction is the natural tool of theoretical computer science. If you go on to study programming languages, formal verification, type theory, or algorithms, you will use it constantly. This chapter builds the technique from the ground up.


By the end of Part 3, you will have induction in all three of its classical forms: weak, strong, and structural. Part 4 pivots to the *objects* of mathematics — sets and functions.


---


## 12.1 Recursive Definitions


Before we can induct on a structure, we have to define the structure recursively.


### Strings as a Warm-Up


Consider the set of all finite strings over the alphabet $\{a, b\}$
### Definition: Strings over $\{a, b\}$
The set $\Sigma^*$


No other strings belong to $\Sigma^*$
The "no other strings" clause is crucial. It says: $\Sigma^*$
From this definition, we can define operations recursively. For instance, the length of a string:


That's a complete definition of length, because every string is either $\varepsilon$
### Binary Trees


Now the main example of this chapter.


### Definition: Binary Tree


A **binary tree** (in the rooted sense) is defined recursively:


1. (Base) A single node, called a **leaf**, is a binary tree.


No other structures are binary trees.


This definition produces trees that are either a single leaf or have an internal root with exactly two children, each of which is itself a tree.


A *leaf* is a node with no children; an *internal node* is a node with two children.


Let's count some small cases:


- A single leaf: 1 leaf, 0 internal nodes.
- An internal node with two leaf children: 2 leaves, 1 internal node.
- An internal node whose left child is a leaf, right child is an internal node with two leaves: 3 leaves, 2 internal nodes.


The pattern emerges: leaves $=$
### Arithmetic Expressions


One more example to show the breadth of the technique.


### Definition: Arithmetic Expression


An **arithmetic expression** over the non-negative integers is defined by:


1. (Base) Every non-negative integer is an arithmetic expression.


No other objects are arithmetic expressions.


So $5$
### Common Misconception


**Misconception:** "A recursive definition is circular, because it uses the concept it's trying to define inside the definition itself."


**Where it breaks:** A recursive definition is not circular when the recursive calls refer to *strictly smaller* instances. In the string definition, $s \cdot a$
Contrast this with an illegal circular definition like "a thruxtor is anything that is a thruxtor." That's truly circular — it doesn't ground out. But "a thruxtor is either a single dot, or two thruxtors joined" does ground out: every thruxtor is built by a finite sequence of joins starting from dots.


---


## 12.2 The Principle of Structural Induction


Having defined a structure recursively, we can induct on it.


### Definition: Principle of Structural Induction (for $\Sigma^*$
Let $P(s)$


Then $P(s)$
And the analogous principle for binary trees:


### Definition: Principle of Structural Induction (for Binary Trees)


Let $P(T)$


Then $P(T)$
The pattern is general: for any recursively defined class, structural induction has one base case per base rule and one inductive step per constructor. The inductive hypothesis gives you the claim for the substructures plugged into the constructor.


### Why It Works


Structural induction on, say, binary trees is secretly induction on integers — specifically, on the *number of constructor applications* used to build the tree. Every tree is built from leaves using a finite number of applications of the "two subtrees with a root" constructor. The base case covers zero applications (a single leaf). The inductive step covers the case where the tree is built from two smaller subtrees, each requiring fewer applications. By (weak or strong) induction on the number of applications, every tree is covered.


So structural induction is not a new logical principle; it is a convenient reformulation of standard induction, aligned to the structure of the object rather than to an integer count.


---


## 12.3 Binary Trees: Leaves vs. Internal Nodes


Now the main theorem.


> **Theorem.** For every binary tree $T$


### Scratch Work


Let's define $L$


Claim: $L(T) - I(T) = 1$
Base: single leaf has $L = 1, I = 0$
Inductive step: assume $L(T_L) - I(T_L) = 1$
$L(T) - I(T) = [L(T_L) + L(T_R)] - [I(T_L) + I(T_R) + 1] = [L(T_L) - I(T_L)] + [L(T_R) - I(T_R)] - 1 = 1 + 1 - 1 = 1.$← PreviousStrong Induction and the Well-Ordering PrincipleNext →Sets — Notation, Operations, and Identities•*Every binary tree has exactly one more leaf than internal node — a small theorem, but it showcases structural induction at its cleanest. Next up: we close Part 3 and step through the doorway into set theory.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: Sets — Notation, Operations, and Identities


For twelve chapters you have argued. Now we turn the lens: *what* have you been arguing about?


Almost every mathematical claim you've met so far quietly assumed the language of sets. "For every integer $n$ is not rational" — this says $\sqrt{2}$

---

# Chapter 14: Number Theory — Divisibility and the Fundamental Theorem of Arithmetic


The integers are the oldest mathematical object. Before algebra, before analysis, before any modern abstraction, there were whole numbers and the things one could say about them. Pythagoras and his students were already asking, twenty-five hundred years ago: what does it mean for one integer to divide another? Which integers are "building blocks" — the primes — from which all others are made?


This chapter is the first deep dive into mathematical content, as opposed to mathematical technique. We will:


- Prove the **Division Algorithm**: every integer $a$
Introduce the **greatest common divisor** and the **Euclidean algorithm**, a method dating to Euclid that computes $\gcd(a, b)$
Prove **Euclid's lemma**: if a prime $p$
Prove the **Fundamental Theorem of Arithmetic**: every integer $\geq 2$
Use these tools to give a **second proof** of Thread A (the infinitude of primes) and a **deeper explanation** of Thread B (why the √2 irrationality proof actually works).


Number theory has a special place among mathematical subjects. It is elementary enough to admit concrete experimentation — you can compute with small integers, look for patterns, formulate conjectures. And yet its deepest theorems are among the most sophisticated in all of mathematics (Fermat's Last Theorem, the Riemann Hypothesis, the Langlands program). This chapter brings the techniques of Parts 2 and 3 to bear on elementary number theory; the results will feel both familiar and newly powerful.


---


## 14.1 Divisibility Revisited


Recall from Chapter 6:


### Definition: Divisibility


For integers $a, b$
A few consequences from the definition:


Verify the last one: if $b = a k_1$
This closure property — divisibility is preserved under addition and subtraction of multiples — is the workhorse of all arithmetic in $\mathbb{Z}$


This is **linearity of divisibility**, and it is the single most used fact in this chapter.


---


## 14.2 The Division Algorithm


One of the oldest theorems in mathematics. Informally: dividing an integer by a positive integer yields a quotient and a remainder, and the remainder is "small."


### Theorem: Division Algorithm


> **Theorem.** Let $a$
> $a = qb + r, \qquad 0 \leq r &#x3C; b.$
> The number $q$
> ### Scratch Work
>
>
> Let us think out loud. We want to produce $q$
> *First attempt — explicit formulas.* Can we write $q$
> *Second attempt — induction on $a$ For fixed $b$
> *Third attempt — Well-Ordering Principle.* The informal picture is: subtract $b$
> Define $S = \{a - kb \mid k \in \mathbb{Z}, a - kb \geq 0\}$
>


> For (1), non-emptiness: if $a \geq 0$
> For (2), the minimum $r = a - qb$
> Existence is done. Now uniqueness — a separate concern. Suppose $a = q_1 b + r_1 = q_2 b + r_2$
> **Reflection on the scratch work.** Three attempts, two dead ends, one success. The first attempt (floor formula) failed because it was circular. The second (induction on $a$
> ### Formal Proof
>
>
> **
> *Proof.* Let $a \in \mathbb{Z}$
> **Existence.** Let $S = \{a - kb : k \in \mathbb{Z}, a - kb \geq 0\}$
> *Case 1: $a \geq 0$ Take $k = 0$
> *Case 2: $a &#x3C; 0$ Take $k = a$
> In either case, $S$
> We show $r &#x3C; b$
> **Uniqueness.** Suppose $a = q_1 b + r_1 = q_2 b + r_2$
> Existence and uniqueness are both established. $\blacksquare$


### Reflection


The existence proof is a Well-Ordering / minimal-counterexample argument in disguise: we build a set whose minimum gives us the remainder. The uniqueness proof is pure divisibility reasoning: two remainders differing by less than $b$
This is our first genuinely "algorithmic" theorem. The proof doesn't just tell us $q$

---


## 14.3 The Greatest Common Divisor


### Definition: GCD


For integers $a, b$
Examples: $\gcd(12, 18) = 6$
Why is the gcd well-defined (i.e., does a largest common divisor always exist)? The set of positive integers dividing both $a$
### The Euclidean Algorithm


Computing $\gcd(a, b)$
**The idea.** $\gcd(a, b) = \gcd(b, a \bmod b)$
### Key Lemma


> **Lemma.** For integers $a, b$
> $\gcd(a, b) = \gcd(b, r).$
> ### Proof of the Lemma
>
>
> Show the two pairs have the same set of common divisors.


> Suppose $d \mid a$
> Conversely, suppose $d \mid b$
> The common divisors of $(a, b)$
> ### Example Walk-Through
>
>
> $\gcd(252, 198)$
>


> Therefore $\gcd(252, 198) = 18$
> ### Termination and Correctness
>
>
> **Termination.** At each step, the second component of the pair strictly decreases (since $r &#x3C; b$
> **Correctness.** When the process stops with pair $(d, 0)$
>
---


> ## 14.4 Bézout's Identity
>
>
> A striking consequence of the Euclidean algorithm.


> **
> **Theorem (Bézout's Identity).** For integers $a, b$
> $a x + b y = \gcd(a, b).$
> That is: the gcd of two integers can be written as an integer linear combination of those integers.


> ### Proof Sketch
>
>
> Run the Euclidean algorithm. At each step, express the remainder as a linear combination of $a$
>


> So $x = 4$
> ### Formal Proof by Strong Induction
>
>
> **
> *Proof.* By strong induction on $b$
> *Base case ($b = 0$ If $b = 0$
> *Inductive step.* Let $b > 0$
> By the Division Algorithm, write $a = qb + r$
> $b x' + r y' = \gcd(b, r) = \gcd(a, b).$
> ### Reflection
>
>
> Bézout's identity is the pivot of number theory. It tells us the gcd is not just a quantity; it is an *accessible quantity* — we can actually produce integers $x, y$
> One immediate consequence: **coprimality is linear.** If $\gcd(a, b) = 1$
>
---


> ## 14.5 Euclid's Lemma
>
>
> The key lemma needed for uniqueness of prime factorization.


> **
> **Theorem (Euclid's Lemma).** If $p$


### Proof


Suppose $p \mid ab$
Since $p$
By Bézout, there exist integers $x, y$
$p b x + a b y = b.$
Then $a^2 = 2 b^2$
So $2 \mid a^2$
By the Chapter 7 lemma, $2 \mid a$
Substitute: $4k^2 = 2b^2$
Both $a$

---

# Chapter 15: Functions — Domain, Codomain, and Range


You've known about functions since the first time someone wrote $f(x) = x^2$
But in a proof-based course, "rule" isn't good enough. What *is* a function? What information does one contain? How do we prove two functions are equal, or that a formula defines a function at all?


This chapter rebuilds functions from the ground up. We will define a function formally as a specific kind of subset of a Cartesian product, specifying not just "a rule" but three sets that together pin down its identity: **domain**, **codomain**, and a **single-output property** that ties them together. The range — where the function's outputs actually land — is a derived concept.


Surprisingly, this pedantry pays off: once functions are formally defined, properties like *equal* functions, *composed* functions, and eventually *invertible* functions (Chapter 16) become precise claims that we can prove or disprove. Chapter 16 then introduces injections, surjections, and bijections, which become the foundation of cardinality in Part 7.


For this chapter, a light Thread C appearance: we examine **parity-preserving functions** on $\mathbb{Z}$

---


## 15.1 Functions as Sets of Ordered Pairs


Here is the formal definition.


### Definition: Function


A **function** $f : A \to B$


We write $f(a)$
So a function is, stripped of all its notation, a *set of ordered pairs* — together with a specification of the two sets between which those pairs live.


This formal definition might feel alien, since in practice you describe functions by formulas. But the formula is a convenient way of specifying which pairs belong to $F$
$F = \{(n, n^2) \mid n \in \mathbb{Z}\}.$" without specifying the codomain. Is it $\mathbb{R}$

---

# Chapter 16: Injections, Surjections, Bijections, and Inverses


Not every function is created equal. Some collapse two inputs into the same output; some fail to reach certain codomain values; some do both. A function's quality — from the standpoint of structure and invertibility — is captured by three properties.


- **Injective** (one-to-one): distinct inputs go to distinct outputs.
- **Surjective** (onto): every codomain element is reached.
- **Bijective**: both injective and surjective.


These three properties are the hinge of the rest of the book. Bijections are the tool for comparing sizes — including the sizes of infinite sets (Chapter 20). Injections and surjections encode weaker comparisons. And invertibility — the existence of a function that "undoes" another — is exactly bijectivity.


This chapter defines each property, proves the key structural theorems, and develops the connection between bijections and inverses. A running example: $f(n) = n + 1$

---


## 16.1 Injectivity


### Definition: Injective


A function $f : A \to B$
$f(a_1) = f(a_2) \implies a_1 = a_2.$. Then $f(x) = (\sqrt[3]{y+1})^3 - 1 = (y + 1) - 1 = y$

---

# Chapter 17: Binary Relations and Equivalence Relations


A function is a very particular kind of structure: every input has *exactly one* output. This single-output constraint makes functions rigid and powerful. But many relationships between mathematical objects aren't single-valued. "$a$
The general concept that captures such relationships is the **binary relation** — any subset of $A \times B$
Some binary relations have enough structure to be useful as a notion of "sameness": **equivalence relations**. This chapter builds the theory of equivalence relations, proves the central theorem that equivalence relations correspond exactly to partitions of a set, and introduces the canonical example — congruence modulo $m$
**Thread C** reaches perhaps its most natural appearance here: the partition of $\mathbb{Z}$

---


## 17.1 Binary Relations


### Definition: Binary Relation


A **binary relation** from $A$
We typically write $a R b$
### Examples


Binary relations are very general. The interesting mathematical content is which *extra properties* a relation satisfies.


---


## 17.2 Three Key Properties


### Definition: Reflexive, Symmetric, Transitive


Let $R$


Let's examine how various relations fare on these three criteria.


### Examples


**Equality on any set.** Reflexive (every element equals itself), symmetric ($a = b \iff b = a$
**Less-than on $\mathbb{Z}$ Not reflexive ($a \not&#x3C; a$
**Divides on $\mathbb{Z}_{>0}$ Reflexive ($a \mid a$
**Parity match on $\mathbb{Z}$ Reflexive (same parity as itself), symmetric, transitive. All three hold.


### An Irregular Relation


$R = \{(1, 2), (2, 1), (1, 1)\}$


So relations can satisfy any combination of the three properties, or none, or some.


**Before reading on:** Construct a relation on $\{1, 2, 3\}$
(One example: $R = \{(1,1), (2,2), (3,3), (1,2), (2,3), (1,3)\}$
### Common Misconception


**Misconception:** "A relation is reflexive if some element relates to itself."


**Where it breaks:** Reflexivity requires *every* element to relate to itself, not just some. A relation where only $(1, 1)$

---


## 17.3 Equivalence Relations


### Definition: Equivalence Relation


A relation $R$
Equivalence relations formalize the idea of "same up to some criterion." The criterion varies, but the three properties of an equivalence relation are what make "$a$
### Examples


- **Equality on any set.** The prototypical equivalence relation.
- **Parity match on $\mathbb{Z}$ Shown above.
- **Same height** (as a relation on people). Reflexive, symmetric, transitive.


### Non-Examples


- **Less-than on $\mathbb{Z}$ not reflexive, not symmetric. Not an equivalence relation.
- **Divides on $\mathbb{Z}_{>0}$ not symmetric. Not an equivalence relation.
- **Friendship in a social network:** symmetric usually, but not necessarily transitive (your friend's friend isn't always your friend). Not an equivalence relation in general.


### Thread C: Parity Match


Before we move on, prove carefully that "parity match" is an equivalence relation. This is Thread C's appearance in this chapter.


> **Theorem.** The relation $R$


*Proof.* Check each property.


*Reflexive:* For any integer $a$
*Symmetric:* If $a R b$
*Transitive:* If $a R b$
All three hold, so $R$

---


## 17.4 Congruence Modulo $m$
The most important family of equivalence relations for our purposes.


### Definition: Congruent Modulo $m$
Let $m$
$a \equiv b \pmod m,$← PreviousInjections, Surjections, Bijections, and InversesNext →Orders — Partial and Total•*Every parity argument from earlier chapters has really been arithmetic inside a tiny world called Z mod 2. Want to follow that thread into Chapter 19, where Z mod m becomes a full arithmetic system?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: Orders — Partial and Total


Some relations sort things into a line: $1 &#x3C; 2 &#x3C; 3 &#x3C; 4 &#x3C; \dots$
In Chapter 17, equivalence relations taught us how to *lump together*: declare "these are the same for our purposes." Orders do the opposite. They teach us how to *stack* — to declare "this comes before that" — while allowing that some objects may be genuinely incomparable.


Before reading on, think of a collection of objects you know where *some* pairs are comparable and others are not. Files in a folder, by which contains which? Integers, by divisibility? Tasks, by which must be done before which? Each of these is a partial order waiting to be named.


## 18.1 From Equivalence to Order


Before defining anything, let us look at three concrete relations and notice what sets them apart from the equivalence relations of Chapter 17.


**Example 1.** $\leq$
**Example 2.** Divisibility "$a \mid b$
**Example 3.** Subset inclusion "$A \subseteq B$
All three share a pattern: the relation points one way, and the only case where it points *both* ways is the trivial $a = a$
### Definition: Antisymmetric


A relation $R$
$(a\,R\,b) \land (b\,R\,a) \implies a = b.$← PreviousBinary Relations and Equivalence RelationsNext →The Integers Modulo n•*Chapter 19 will promote Z mod m from an equivalence class into a full arithmetic — and parity, our recurring companion from page one, will finally be named as arithmetic mod 2. Want to watch Thread C reach its defining moment?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19: The Integers Modulo n


A clock has twelve hours, and when you add $5$
In Chapter 17 we met congruence modulo $m$
Before reading on, ask yourself: if you wanted to build an arithmetic where only the *remainder upon division by $5$ mattered, how would you add two remainders? What would you do if the sum exceeded $4$
## 19.1 Building $\mathbb{Z}/n\mathbb{Z}$
Fix a positive integer $n \geq 1$
$a \equiv b \pmod{n} \iff n \mid (a - b).$

---

# Chapter 20: Counting, Bijection, and Countable Infinity


Suppose someone handed you two sacks of marbles and asked whether they contained the same number. You could count each sack: one, two, three... But if the sacks were huge, you could take a shortcut — reach into both at once, pull out one marble from each, pair them up, and keep going. If you run out at the same time, the sacks had the same count. You never had to say a number at all; you paired the contents and trusted the pairing.


This is an extraordinary idea. *Bijections* — which we mastered in Chapter 16 — give us a way to compare sizes **without counting**. And that means we can compare the sizes of *infinite* sets by finding bijections between them. Welcome to Cantor's theory of the infinite.


Before reading on, consider: is the set of positive integers $\{1, 2, 3, \dots\}$
## 20.1 Cardinality


### Definition: Equinumerous


Sets $A$
For finite sets, this matches the intuitive notion: $\{a, b, c\}$
The relation $\sim$


The equivalence class of $A$
### Common Misconception


"Cardinality of an infinite set is $\infty$
## 20.2 Countable Sets


### Definition: Countable


A set $A$
(Conventions differ: some authors say "countable" to mean "at most countable." We use "countable" to mean exactly $A \sim \mathbb{N}$
To show $A$
## 20.3 Classic Countable Sets


### Example 1: The Positive Even Integers


Let $E = \{2, 4, 6, \dots\}$


So $f$
**Why this feels strange.** The evens are a *proper subset* of the naturals — "half of them," in some vague sense. Yet they are equinumerous. In fact, **a set is infinite if and only if it is in bijection with a proper subset of itself** (a theorem of Dedekind). Finite sets have strictly smaller proper subsets; infinite sets do not. This is the definitional hallmark of infinity.


### Example 2: The Integers


The set $\mathbb{Z}$
$0, 1, -1, 2, -2, 3, -3, 4, -4, \dots$ is algebraic (root of $x^2 - 2$

---

# Chapter 21: Cantor's Diagonal and Uncountable Sets


Cantor's diagonal argument is one of the great single-page miracles of mathematics. It proves, in a dozen lines, that the real numbers cannot be enumerated — that there are *more* reals than naturals, in the precise cardinality sense we built in Chapter 20. And it does so by a trick so simple and so explosive that it gave rise to modern set theory, reshaped logic, and indirectly sparked Gödel's incompleteness theorems half a century later.


In this chapter we prove the theorem, trace how its method (diagonalization) generalizes to Cantor's theorem $|A| &#x3C; |\mathcal{P}(A)|$
Before reading on, here is the setup. Suppose you claim to have a list of every real number between $0$
## 21.1 Preliminaries: Decimal Expansions


### Definition: Decimal Expansion


Every real number $r \in [0, 1]$
$r = 0.d_1 d_2 d_3 \dots$0

---

# Chapter 22: A Glimpse Beyond — The Continuum, the Three Threads, and Where Proof Goes Next


We have come a long way. Twenty-one chapters ago, we stood on the outside of mathematical proof, peering in. We have now stood inside long enough to build for ourselves: the rules of logic, case analysis, induction, sets, number theory, functions, relations, orders, modular arithmetic, bijections between infinite sets, and the diagonal argument that breaks those bijections.


This final chapter does three things. **First**, it closes our three running threads — Infinitude of Primes, Irrationality of $\sqrt{2}$, and Parity — giving each its resolution in light of all we have built. **Second**, it sketches what lies just beyond the horizon: the Continuum Hypothesis and its independence from the axioms of set theory, a result that forces us to confront the limits of formal mathematics. **Third**, it points toward the subjects you are now ready to read: real analysis, abstract algebra, topology, combinatorics, logic.

---