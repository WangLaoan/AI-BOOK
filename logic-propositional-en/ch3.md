# Chapter 3: Truth-Functionality — When the Whole Is Fixed by the Parts


Here is a question that sounds too simple to be interesting, and turns out to be the hinge of the entire subject. Suppose I tell you that the statement "it is raining" is true and the statement "it is cold" is false. Can you now tell me, with certainty, whether "it is raining *and* it is cold" is true?


Yes, instantly. It is false, because for an "and" to hold, both halves must hold, and one of them ("it is cold") does not. You did not need to know *anything* about rain or temperature or the city we are standing in. You needed only the two truth values, true and false, and the meaning of "and." The truth value of the whole was completely fixed by the truth values of the parts.


Now try a different connective. Suppose "the Moon is made of cheese" is false and "two plus two is four" is true. Is "if the Moon is made of cheese, then two plus two is four" true? Here your confidence wobbles. You feel that the antecedent is irrelevant to the consequent, that there is no real connection, and you are tempted to say the whole thing is somehow neither true nor false, or true-but-only-trivially, or simply *weird*. Hold onto that wobble. It is the honest discomfort that Chapter 5 is built around. But notice what produced it: not a doubt about the *facts* (we stipulated the two truth values), but a doubt about whether the connective's output is really fixed by its inputs.


This chapter is about the bargain logic strikes to make itself mechanical. The bargain is called **truth-functionality**, and "and" honors it comfortably while "if" honors it only by swallowing hard. Understanding both the power of the bargain and its discomfort is the work ahead.


## 3.1 Truth values and assignments


We begin by nailing down the raw material that everything computes with.


### Definition: Truth value


A **truth value** is one of exactly two verdicts a statement can carry: **true** (written T) or **false** (written F). In propositional logic, every statement has exactly one truth value: there is no third option, no "half-true," no "unknown."


This is a deliberate idealization, sometimes called *bivalence* (two-valued-ness). Real speech is full of vagueness ("the soup is warm") and statements whose truth we do not know ("it will rain next Tuesday"), but propositional logic sets all of that aside and assumes each atom is, in fact, T or F, even if *we* cannot tell which. We are studying the *structure* of reasoning, not our epistemic limits, so we grant ourselves perfect two-valued atoms and ask what follows.


Now, an atom's truth value is not fixed by logic; "it is raining" is true on some days and false on others. So to evaluate a compound we must first *suppose* a truth value for each atom in it. Such a supposition is called an assignment.


### Definition: Truth-value assignment


A **truth-value assignment** (also called a *valuation* or an *interpretation*) is a choice of truth value, T or F, for each of the atomic statements under discussion. A compound's truth value is then computed *relative to* an assignment.


Think of an assignment as one *possible situation*, described purely in terms of which atoms hold. If we have two atoms $P$
### Definition: The number of assignments


For a compound containing $n$
The reasoning is the multiplication you would expect: each atom independently can be T or F, two choices, and the choices are made for all $n$
## 3.2 The bargain: truth-functional connectives


We can now state the idea precisely.


### Definition: Truth-functional connective


A connective is **truth-functional** if the truth value of any compound it forms is completely determined by the truth values of its parts, and by nothing else. Equivalently: the connective is a *function* that takes the truth value(s) of the part(s) as input and returns a single truth value as output, the same output for the same input every time.


In plain language: a truth-functional connective is a little machine. Feed it the truth values of its inputs and it returns a truth value, mechanically, with no regard for *what the statements are about*, only *whether they are true or false*. "And" is such a machine: input (T, F), output F, regardless of whether we are talking about rain, primes, or the price of tea. The radical wager of propositional logic is this:


> We will treat all five of our connectives ¬ ∧ ∨ → ↔ as truth-functional machines. The meaning of a compound is given entirely by *how it computes its truth value from its parts'*.


This is a genuine simplification of how the connectives behave in English, and it is worth being honest that it is a *choice*, not a discovered fact. We are deciding to care only about truth values and to discard everything else, the causal links, the relevance, the emphasis, the tense. In exchange we get something priceless: a connective whose behavior can be written down in a tiny finite table and computed without judgment. That table is the connective's complete definition. Five connectives, five tables, and the whole logic of compounds is fixed.


The first reward of the bargain is *compositionality*: because each connective computes its output from its inputs, the truth value of any compound, however deeply nested, can be computed by working from the atoms outward, one connective at a time, climbing the well-formed-formula ladder of Chapter 2. There is never any mystery about a compound's value once the atoms are assigned; it is a finite calculation, every time. This is exactly why the truth table will be a *complete decision procedure* in Chapter 8: a method that cannot fail to terminate with a verdict.


## 3.3 The two easy machines: negation and conjunction


Let us actually build two of the five tables, the two whose behavior matches English most snugly, so that the format becomes familiar before Chapter 4 builds all five.


**Negation, $\lnot P$ Negation has one input, so it has $2^1 = 2$
||
|---|
| T | F |
| F | T |


Read each row as a supposition and its result: *suppose $P$ *Suppose $P$ Negation honors the bargain perfectly: its output depends on nothing but its single input. Notice too that negating twice returns you to the start, if $P$
**Conjunction, $P \land Q$ Two inputs, so $2^2 = 4$
||
|---|
| T | T | T |
| T | F | F |
| F | T | F |
| F | F | F |


Let us verify each row against the rule "T only when both T," because this row-by-row checking is the discipline of the whole book and we begin practicing it now:


This matches "she studied hard *and* she passed": the joint claim is true only if she did both, and any failure on either count makes the conjunction false. Conjunction, like negation, honors the bargain without strain.


The remaining three machines, disjunction, the conditional, and the biconditional, are the business of Chapter 4. Two of them (disjunction and the biconditional) will behave about as comfortably as these two. The third, the conditional, is where the bargain bites, and we turn to *why* right now, because feeling the discomfort before Chapter 5 resolves it is part of the design.


## 3.4 Where the bargain bites: the imperfection of "if"


Truth-functionality is a fabulous deal for "and." But consider what it *forces* on "if."


If $\to$
This is precisely the source of the wobble you felt at the start of the chapter. Ordinary "if" usually signals a *connection*, causal, logical, or evidential, between antecedent and consequent ("if you drop it, it breaks"). Truth-functional $\to$
For now, register the shape of the situation, because it carries a lesson larger than logic:


> Truth-functionality is what makes propositional logic mechanical, complete, and computable. It is *also* what makes the conditional an imperfect mirror of "if." The same bargain that buys the power exacts the price.


You will meet this pattern again and again, in this book and outside it: a formalization that gains rigor and reach precisely by flattening some of the texture of the thing it formalizes. Recognizing the bargain, naming what is gained and what is lost, is itself a mark of mature reasoning. We will keep this honesty in view as a running theme (it is **Thread C**, the puzzle of "if"), and it will be one of the grown-up rewards of finishing the book.


### Common Misconception


*"If the truth table is the connective's whole meaning, then logic is claiming that 'and' means nothing more than this table of T's and F's. Surely 'and' means more than that."*


In ordinary life, yes; in propositional logic, no, and the gap is intentional. English "and" carries shadings the table ignores: "she married him and got pregnant" suggests an order of events that "she got pregnant and married him" reverses, yet truth-functionally $P \land Q$
## 3.5 The road to the full tables


You now hold the central idea of Part 1, and the format you will use for the rest of the book. A compound's truth value is a *function* of its atoms' truth values; there are $2^n$
Chapter 4 builds the other three, the inclusive-or machine $\lor$
## 3.6 Exercises


### Concept Check


**Q1.** How many distinct truth-value assignments are there for a compound built from (a) two atoms, (b) three atoms, (c) five atoms? State the rule you are using.


Hint
Each atom independently takes one of two values.


**Answer:** The rule is $2^n$
**Q2.** Suppose $P$
**Answer:** (a) $\lnot P = \text{F}$
**Q3.** Explain, in your own words, what it means for a connective to be *truth-functional*, and give one reason this property is valuable.


**Answer:** A connective is truth-functional when the truth value of the compound it forms is completely determined by the truth values of its parts, with nothing else (such as subject matter or causal connection) mattering. It is valuable because it makes the connective *computable*: its entire behavior fits in a small finite table, and the truth value of any compound can be calculated mechanically from its atoms, with no judgment calls. This computability is what will let us build a test for validity (Chapter 8) that always terminates with a definite verdict.


### Application Problems


**Q1.** Build the complete truth table for $\lnot P \land \lnot Q$

Hint
Use the standard row order ($P$

**Answer:**


||
|---|
| T | T | F | F | F |
| T | F | F | T | F |
| F | T | T | F | F |
| F | F | T | T | T |


Row checks: Row 1, $\lnot P = \text{F}$
**Q2.** The text claimed $P \land Q$
**Answer:**


||
|---|
| T | T | T | T |
| T | F | F | F |
| F | T | F | F |
| F | F | F | F |


The two output columns are identical row for row, so $P \land Q$
**Q3.** Without yet knowing the official table for $\to$
**Answer:** Truth-functionality requires that $\to$
### Think Deeper


**Q1.** Bivalence, the assumption that every statement is exactly T or F, is an idealization. Name a kind of statement for which bivalence seems strained, and consider: does propositional logic's *usefulness* depend on bivalence being *literally true* of all statements, or only on our being able to *treat* the statements in a given argument as two-valued? What does your answer suggest about the relationship between a formal logic and the messy world it models?


**Discussion:** Several kinds of statement strain bivalence: vague ones ("the room is warm," where there is no sharp T/F boundary), future contingents ("there will be a sea-battle tomorrow," whose truth value seems not yet settled), and self-referential or paradoxical ones ("this sentence is false," which resists either value). Yet propositional logic's usefulness does *not* require bivalence to be literally true of every sentence. It requires only that, *for the argument at hand*, we can reasonably treat each atom as having a definite truth value, which is fine for "it rained," "the fuse blew," "the contract is signed," the workhorses of practical reasoning. The formal logic is a *model*, and like every model it applies where its idealizations are close enough and breaks where they are not. (There are richer logics, three-valued, fuzzy, intuitionistic, built precisely to relax bivalence; this book studies the classical two-valued core, and Chapter 14 will show that even *which* logic we get depends on subtle choices.) The mature lesson, again Thread C, is that a formalism is a deliberately simplified picture: powerful exactly because it is simpler than reality, trustworthy only where the simplification holds. Knowing the boundary of your tool is part of wielding it well, and propositional logic, in Chapter 15, will turn out to have a boundary of a second, deeper kind.


## Chapter Summary


This chapter introduced the single idea that makes propositional logic *mechanical*: **truth-functionality**. We fixed the raw material, two **truth values** T and F (the idealization of *bivalence*), and saw that a compound is evaluated relative to a **truth-value assignment**, a choice of T or F for each atom, of which there are exactly $2^n$
We built and verified, row by row, the two easiest tables: **negation** (flip the value) and **conjunction** (T only when both parts are T), each honoring the bargain comfortably. Then we faced the bargain's price (**Thread C**): forcing the conditional $\to$
With negation and conjunction in hand and the bargain understood, Chapter 4 completes the toolkit: it builds the tables for **disjunction, the conditional, and the biconditional**, fixes our row-ordering convention, distinguishes inclusive from exclusive "or" without inventing a new symbol, and teaches the column-by-column construction of the truth table for *any* compound. After that, the test for validity (Chapter 8) is only a step away.

© Socratopia — socratopia.app← PreviousAtoms and Molecules — Statements That CombineNext →The Five Tables — Building the Connectives Row by Row•*Truth-functionality is a fabulous deal for and but if honors it only by swallowing hard, forced to return a value even when antecedent and consequent are unrelated. That very wobble waits for Chapter 5 to resolve. Want to trace where it comes from together first?

Download FreeSocratopia · No reading required · No language barrier