# Chapter 8: The Complete Test — Validity by Truth Table


We have been patient. Since Chapter 1 we have judged arguments by ear, nodding at modus ponens and frowning at its impostors, while promising that a *test* was coming, a procedure that would settle validity with no appeal to how anything sounds. This chapter delivers it. It is called the truth table test, and it is one of the genuine triumphs of the subject: a complete, mechanical method that takes any argument built from our connectives and returns, after a finite computation, the verdict *valid* or *invalid*, with a concrete piece of evidence either way.


What makes this moment worth the wait is not just that we get answers, but that we finally get them the *right* way. The truth table does not have intuitions to be fooled, no ear for a confident voice, no susceptibility to an argument that merely *feels* compelling. It checks every possible situation and reports what it finds. By the end of this chapter the four forms we have been circling, modus ponens, modus tollens, affirming the consequent, denying the antecedent, will be settled not by taste but by exhaustive computation, paying off a debt this series has carried since Volume I.


## 8.1 What validity meant, made mechanical


Recall the spine from Volume I. An argument is **valid** when its conclusion *must* be true if its premises are, when there is no way for the premises to hold and the conclusion to fail. Volume I tested this with the *counterexample method*: try to describe a situation where the premises are true and the conclusion false; if you can, the argument is invalid, and if no such situation is possible, it is valid. The trouble was that "try to describe a situation" relied on imagination, and a failure of imagination could pass off an invalid argument as valid.


Propositional logic removes the imagination. A "situation," for truth-functional purposes, is nothing more than a truth-value assignment, a row of a truth table (Chapter 3). And there are only finitely many rows, exactly $2^n$
### Definition: Validity by truth table


An argument is **valid** if and only if there is *no* truth-value assignment (no row of the joint truth table) on which all the premises are true and the conclusion is false. Such a row, if it exists, is called a **counterexample row** (or **countermodel**), and its existence makes the argument **invalid**.


We write $\Gamma \models C$
Three features of this definition deserve emphasis, because they are what make the test so powerful:


- **It is complete (a decision procedure).** Because the table lists *every* assignment, the test never fails to reach a verdict. Build the table, scan the rows; you will always find either a counterexample row (invalid) or none (valid). No argument over our connectives can stump it. This is what it means to call propositional logic *decidable*, a property we will name precisely in Chapter 15.
- **It is indifferent to the truth of the premises.** Validity asks only about the *pattern* of T's and F's across rows, never whether the premises are *actually* true. A valid argument can have wildly false premises; an invalid one can have all-true premises. The test tracks form, exactly as Volume I insisted.
- **It produces evidence.** When an argument is invalid, the test does not merely say so; it hands you the *specific row*, the countermodel, on which the premises hold and the conclusion fails. That row is a complete refutation you can show anyone. Validity, by contrast, is certified by the *absence* of such a row across the whole table.


## 8.2 The method, step by step


To test an argument:


1. **List the distinct atoms** and build a table with $2^n$
**Compute a column for each premise** and **a column for the conclusion**, using the column-by-column method (Chapter 4, §4.5).
2. **Find the "critical rows"**: the rows where *every premise* is true. (Rows where some premise is false are irrelevant, validity only constrains what happens when the premises *do* hold.)
3. **Check the conclusion on each critical row.** If the conclusion is true on *all* of them, the argument is **valid**. If the conclusion is false on *even one* of them, that row is a counterexample and the argument is **invalid**.


Let us watch the method settle a real argument before turning to the famous four. Consider the hypothetical syllogism we met in Chapter 4:


> If the server is down, the site is unreachable. If the site is unreachable, we lose sales. Therefore, if the server is down, we lose sales.


Legend: $P$
| $P$
$Q$
$R$
$P \to Q$
$Q \to R$
$P \to R$
critical? |
|---|
| T | T | T | T | T | T | ✓ both premises T |
| T | T | F | T | F | F | premise 2 false |
| T | F | T | F | T | T | premise 1 false |
| T | F | F | F | T | F | premise 1 false |
| F | T | T | T | T | T | ✓ both premises T |
| F | T | F | T | F | T | premise 2 false |
| F | F | T | T | T | T | ✓ both premises T |
| F | F | F | T | T | T | ✓ both premises T |


The critical rows (both premises true) are 1, 5, 7, 8. In every one, the conclusion $P \to R$
## 8.3 Paying off Volume I: the four famous forms


Now the main event. We settle, by table, the two valid forms and their two fallacious look-alikes that we have judged only by ear since Chapter 1. All four involve a conditional $P \to Q$
### Modus ponens (valid)


> If $P$


| $P$
$Q$
$P \to Q$
$P$
$Q$
critical? |
|---|
| T | T | T | T | T | ✓ |
| T | F | F | T | F | premise 1 false |
| F | T | T | F | T | premise 2 false |
| F | F | T | F | F | premise 2 false |


The premises are $P \to Q$
### Modus tollens (valid)


> If $P$


| $P$
$Q$
$P \to Q$
$\lnot Q$
$\lnot P$
critical? |
|---|
| T | T | T | F | F | premise 2 false |
| T | F | F | T | F | premise 1 false |
| F | T | T | F | T | premise 2 false |
| F | F | T | T | T | ✓ |


The premises are $P \to Q$
### Affirming the consequent (invalid)


> If $P$


| $P$
$Q$
$P \to Q$
$Q$
$P$
critical? |
|---|
| T | T | T | T | T | ✓ |
| T | F | F | F | T | premise 1 false |
| F | T | T | T | F | ✓ ← counterexample |
| F | F | T | F | F | premise 2 false |


The premises are $P \to Q$
### Denying the antecedent (invalid)


> If $P$


| $P$
$Q$
$P \to Q$
$\lnot P$
$\lnot Q$
critical? |
|---|
| T | T | T | F | F | premise 2 false |
| T | F | F | F | T | premise 1 false |
| F | T | T | T | F | ✓ ← counterexample |
| F | F | T | T | T | ✓ |


The premises are $P \to Q$
Step back and savor what just happened. Four arguments we could previously only *feel* our way through are now settled by columns of T's and F's. The two valid forms have *no* counterexample row; the two fallacies each have *exactly one*, and remarkably it is the *same* row ($P$
### Common Misconception


*"Affirming the consequent has true premises and a conclusion that's often true in real life, so calling it 'invalid' seems too harsh, sometimes the conclusion really does follow."*


This confuses *validity* with *being sometimes right*, and the distinction is the entire point of having a logic. An argument form is valid only if the conclusion follows in *every* case where the premises hold, no exceptions. Affirming the consequent fails this: Row 3 is a single situation where the premises are true and the conclusion false, and *one* such row is enough to condemn the form, no matter how often, in other situations, the conclusion happens to come out true. The fact that "the ground is wet, so it rained" is *frequently* correct (rain is a common cause of wet ground) is a fact about the *world's frequencies*, not about *logical guarantee*. A valid form offers a guarantee; affirming the consequent offers only a decent bet, and a logic that could not tell a guarantee from a bet would be worthless precisely when it matters, when the unusual case (the burst pipe, the rare disease, the planted evidence) is the one in front of you. The truth table is harsh on purpose: it certifies only iron-clad inference and flags everything else, so that you know exactly when you are reasoning and when you are merely guessing well.


## 8.4 Arguments with more premises, and a note on size


The method scales without change. An argument with three premises and three atoms still has eight rows; you compute a column for each of the three premises and the conclusion, find the rows where all three premises are true, and check the conclusion there. More premises simply means more columns to satisfy simultaneously, which tends to *shrink* the set of critical rows (it is harder for many premises to be true at once), but the procedure is identical: *no critical row with a false conclusion* means valid.


There is, however, an honest cost worth naming, because it foreshadows why we will eventually want a second method. The number of rows is $2^n$
## 8.5 Exercises


### Concept Check


**Q1.** State the truth-table definition of validity in your own words, and explain what a "counterexample row" is and what its presence or absence tells you.


**Answer:** An argument is valid exactly when there is no row of the joint truth table on which all the premises are true while the conclusion is false. A counterexample row (countermodel) is precisely such a row, all premises true, conclusion false. If even one counterexample row exists, the argument is invalid, and that row is concrete evidence of the failure (a situation where you would accept the premises but must reject the conclusion). If no counterexample row exists anywhere in the table, the argument is valid. Validity is the *absence* of a counterexample across all $2^n$
**Q2.** In testing an argument, why do we only need to inspect the rows where *all* premises are true ("critical rows"), and ignore rows where some premise is false?


**Answer:** Validity is a claim about what happens *when the premises hold*: it says the conclusion cannot be false while the premises are all true. A row where some premise is false is irrelevant to that claim, the argument makes no promise about such situations, so the conclusion's value there cannot create a counterexample (a counterexample requires *all* premises true). Therefore only the critical rows can possibly refute validity, and checking the conclusion on those rows alone suffices.


**Q3.** Modus ponens and affirming the consequent both have a conditional $P \to Q$
**Answer:** Modus ponens affirms the *antecedent* ($P$
### Application Problems


**Q1.** Test the following argument for validity by truth table, marking the critical rows: "If the meeting is today, the room is booked. The room is booked. Therefore, the meeting is today." Name the form and give the countermodel if it is invalid.


Hint
Two atoms. This is one of the four famous forms, look at which part of the conditional the second premise affirms.


**Answer:** Legend $M$
| $M$
$B$
$M \to B$
$B$
$M$
critical? |
|---|
| T | T | T | T | T | ✓ |
| T | F | F | F | T | premise 1 false |
| F | T | T | T | F | ✓ ← counterexample |
| F | F | T | F | F | premise 2 false |


Critical rows (both premises true): Rows 1 and 3. In Row 3 the conclusion $M$
**Q2.** Test for validity: "If the alarm is armed, the door is locked. If the door is locked, the windows are shut. The windows are not shut. Therefore, the alarm is not armed." (Three atoms; this combines a chain with modus tollens.)


Hint
Atoms $A$

**Answer:**


| $A$
$L$
$W$
$A \to L$
$L \to W$
$\lnot W$
$\lnot A$
critical? |
|---|
| T | T | T | T | T | F | F |
| T | T | F | T | F | T | F | premise 2 false |
| T | F | T | F | T | F | F | premises 1,3 false |
| T | F | F | F | T | T | F | premise 1 false |
| F | T | T | T | T | F | T |
| F | T | F | T | F | T | T | premise 2 false |
| F | F | T | T | T | F | T |
| F | F | F | T | T | T | T | ✓ |


The only row where all three premises ($A \to L$
**Q3.** Determine by truth table whether this argument is valid, and if not, give the countermodel: "Either the budget passes or the project is cancelled. The budget does not pass. Therefore the project is cancelled."


**Answer:** Legend $B$
| $B$
$C$
$B \lor C$
$\lnot B$
$C$
critical? |
|---|
| T | T | T | F | T |
| T | F | T | F | F |
| F | T | T | T | T | ✓ |
| F | F | F | T | F | premise 1 false |


The only critical row (both premises true) is Row 3, where the conclusion $C$
### Think Deeper


**Q1.** The truth table test is *complete*: it always terminates with a correct verdict for any argument over our connectives. This is a remarkable property, most interesting questions in mathematics have no such universal decision procedure. Yet the test is often *impractical* (the $2^n$
**Discussion:** The tension between "guaranteed to work" and "feasible to run" is one of the deepest themes in logic and computer science, and the truth table is its first clean instance. A logician treasures the truth table's *completeness in principle* for several reasons even when it is impractical. First, it *defines* the target: validity *means* "no counterexample row," and the table is the direct embodiment of that meaning, so it is the standard against which every faster method must be judged correct. A clever proof technique is only trustworthy if it agrees with the table (that agreement is soundness and completeness, Thread B); without the table as ground truth, we could not certify the shortcuts. Second, a guaranteed-terminating procedure is a profound thing to *have*, even if slow: it means the question "is this argument valid?" is *decidable*, never genuinely open, a status many questions lack (Vol III will meet questions with *no* decision procedure at all, the shadow of Gödel and Turing). The practical impracticality then *motivates* the entire project of Part 6: we invent **proof** precisely to establish validity *without* paying the $2^n$
## Chapter Summary


This chapter delivered the prize promised since Chapter 1: a **complete, mechanical test for validity**. An argument is **valid if and only if no row of the joint truth table makes all premises true and the conclusion false**; a row that does is a **counterexample (countermodel)**, and its presence makes the argument invalid. We wrote this as $\Gamma \models C$
We then **paid off Volume I**, settling the four famous forms by table rather than by ear: **modus ponens** ($\{P\to Q, P\} \models Q$
The truth table can do more than test whole arguments; it can also classify *single* statements. Chapter 9 turns the same machinery on individual formulas, sorting them into **tautologies** (true in every row), **contradictions** (false in every row), and **contingencies**, and uses these to expose two genuinely surprising "degeneracy" cases of validity, an argument with a tautology for a conclusion, and an argument with contradictory premises, that follow honestly from this chapter's definition and astonish every learner.

© Socratopia — socratopia.app← PreviousSaying It in Symbols II — Only If, Unless, Necessary and SufficientNext →Tautology, Contradiction, and the Two Surprises•*Affirming the consequent and denying the antecedent turn out to be broken by the very same countermodel, and we can stare at that row together. The next chapter aims the same machine at single statements and surfaces two degeneracy surprises that astonish everyone.

Download FreeSocratopia · No reading required · No language barrier