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