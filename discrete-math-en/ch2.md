# Chapter 2: Propositional Logic — The Grammar of If-Statements


At the end of Chapter 1, we asked whether these two lines of code do the same thing:


```
if A and B and not C:
    show_dashboard()
```


```
if A and B or not C:
    show_dashboard()
```


We found — by trying the case A = B = C = False — that they don't. But that argument only showed the two formulas disagree on one specific input. Are they different on other inputs? On most inputs? What if the bug hides in some rare combination we didn't try? These are exactly the questions that **propositional logic** — the topic of this chapter — answers with mechanical certainty. By the end of Section 2.2, you'll have a tool (the truth table) that checks any two boolean expressions for equivalence on *all* inputs in one table, and by the end of Section 2.4, you'll have algebraic rules that let you simplify complex formulas without writing out any truth tables at all.


## 2.1 Propositions and Connectives


### Definition: Proposition


A **proposition** is a declarative statement that is either true or false, but not both.


In plain language: a proposition is any English sentence for which "is this true?" has a definite yes-or-no answer. We don't need to *know* the answer — the sentence "there is intelligent life elsewhere in the universe" is a proposition even though we don't know whether it's true. We just need the sentence to have a truth value in principle.


**Examples of propositions:**


- "Paris is the capital of France." (True)
- "7 is a prime number." (True)
- "9 is a prime number." (False)
- "Every even integer greater than 2 is the sum of two primes." (Truth value unknown — this is the Goldbach conjecture, unresolved for 280 years.)


**Examples of non-propositions:**


- "What time is it?" (A question — no truth value.)
- "Please close the door." (A command.)
- "This sentence is false." (A paradox — cannot consistently be assigned either truth value. We'll set such sentences aside; they require more sophisticated logic to handle.)
- "x + 3 = 7." (Depends on x — neither definitively true nor definitively false. We'll give this a name, *predicate*, in Chapter 3.)


In a computer program, a proposition corresponds to a boolean-valued expression: `user.is_logged_in`, `x > 5`, `A == B`. Each of these is either true or false given a fixed state of the program.


### Notation for propositions


We use capital letters (P, Q, R, A, B) as variables ranging over propositions. Writing "let P be the proposition that it is raining" means: P takes the value true if it is raining, false otherwise. You can read P as a shorthand for the English statement.


### The Connectives


We combine propositions using **logical connectives**. Programmers know most of these by name already — and, or, not — but mathematicians have standard notation that is worth learning because it is universal and unambiguous.


| Connective | Symbol | English | Programming keyword |
|---|---|---|---|
| Negation | ¬P | "not P" | `not P`, `!P` |
| Conjunction | P ∧ Q | "P and Q" | `P and Q`, `P &#x26;&#x26; Q` |
| Disjunction | P ∨ Q | "P or Q" | `P or Q`, `P ‖ Q` |
| Implication | P → Q | "if P, then Q" | (often absent; see below) |
| Biconditional | P ↔ Q | "P if and only if Q" | `P == Q` (when P, Q are booleans) |


The first three should feel natural. The last two — implication and biconditional — are worth pausing over.


### Implication


The implication `P → Q` reads "if P, then Q." It is false exactly when P is true and Q is false. In all three other cases (both true, both false, or P false and Q either), the implication is true.


This trips up beginners because the case "P is false, Q is anything" also makes the implication true — a "vacuous truth" that feels unnatural. Think of implication as a **promise**: "If you do the homework, you'll get a good grade." If you don't do the homework, the promise hasn't been broken, regardless of what grade you get. The promise is only broken when the hypothesis holds but the conclusion fails.


In programming, implications don't correspond to a single operator, but they appear in specifications all the time. "If the input is sorted, the output is sorted" is an implication. "If `x > 0`, then `sqrt(x)` is defined" is an implication.


### Biconditional


The biconditional `P ↔ Q` reads "P if and only if Q" and means: P and Q have the same truth value. So `P ↔ Q` is true when both are true or both are false; false when they differ. Programmers see this every day when writing `==` between two booleans — `isLoggedIn == isVerified` is exactly `isLoggedIn ↔ isVerified`.


### Common Misconception


Students often think the English "or" in ordinary speech matches mathematical `∨`. It usually does — but there's a subtle case. Consider "Would you like soup or salad?" at a restaurant. In English this is usually understood as **exclusive or**: one, not both. But mathematical `∨` (called *inclusive or*) is true when either one or both are true. So `P ∨ Q` is true if P, Q, or both are true.


Programming languages follow the mathematical convention: `P or Q` in Python is inclusive or. If you want exclusive or — true when exactly one is true — you use `!=` on booleans, or `^` (XOR) in bitwise context. In this book, "or" always means inclusive or unless explicitly stated.


## 2.2 Truth Tables


### Pause: guess before you read the table


Before we write down the official truth table, try it yourself. Grab a scrap of paper (or do it in your head) and answer four questions:


1. `¬P` is true when P is **___**, false when P is **___**.
2. `P ∧ Q`: for each of the four combinations of P, Q (TT, TF, FT, FF), is the conjunction true?
3. `P ∨ Q`: same four combinations, which are true?
4. `P → Q` — the tricky one. Read it as "if P, then Q." Under which of the four rows would you say the statement has been **broken**? Mark each row T or F.


Commit to an answer, then read on. If your guess for `P → Q` disagrees with the table below, that disagreement is valuable — it pinpoints exactly where your English intuition and the logician's definition diverge, and the table becomes an *explanation* rather than something to memorize.


Now we come to the central computational tool of propositional logic: the **truth table**. A truth table lists every possible combination of truth values for the input propositions and computes the resulting truth value of a compound formula.


### Truth tables for the basic connectives


| P | Q | ¬P | P ∧ Q | P ∨ Q | P → Q | P ↔ Q |
|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |


Read carefully: each row is one possible assignment of truth values to P and Q. With two variables, there are 2² = 4 rows. With three variables, 2³ = 8. With n variables, 2ⁿ. This growth — exponential in the number of variables — will come up repeatedly.


### Truth tables for compound formulas


To build a truth table for a complicated formula, introduce one column per sub-expression and build up from the smallest pieces.


**Example.** Build a truth table for `(P → Q) ∧ (Q → P)`. This is a conjunction of two implications. We'll see that it's logically equivalent to `P ↔ Q`.


| P | Q | P → Q | Q → P | (P → Q) ∧ (Q → P) |
|---|---|---|---|---|
| T | T | T | T | T |
| T | F | F | T | F |
| F | T | T | F | F |
| F | F | T | T | T |


The last column matches the biconditional column of the previous table exactly. This is one instance of a **logical equivalence**: `(P → Q) ∧ (Q → P) ≡ P ↔ Q`.


### Definition: Logical Equivalence


Two formulas φ and ψ are **logically equivalent**, written `φ ≡ ψ`, if they have the same truth value under every assignment to the variables.


In plain language: two formulas are equivalent when their truth tables match column for column. Any two equivalent formulas can be substituted for each other in any expression without changing the expression's truth value.


### FriendsConnect, Meeting 2: The Privacy Filter


Our running social network FriendsConnect needs to decide who sees each post. Rather than throw a five-variable Boolean formula at you all at once, we'll build it up the way a real product team would — one requirement at a time — and each time, write down both the English rule and its symbolic translation side by side.


**Iteration 1 — Basic access control.**


> *English:* "Show the post to user U if U is logged in AND U has verified their email AND U is not suspended."


Introduce three propositions: $L$
$\text{show}_1 = L \wedge V \wedge \neg S.$← PreviousWhy Discrete Math Runs Your ComputerNext →Predicate Logic — Quantifying the World•*DNF and CNF look like academic housekeeping but are actually the lingua franca of SAT solvers and circuit design. Next chapter we'll add quantifiers so this logic can speak about infinitely many things at once.

Download FreeSocratopia · No reading required · No language barrier