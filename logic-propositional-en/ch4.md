# Chapter 4: The Five Tables — Building the Connectives Row by Row


In Chapter 3 we built two of the five machines, negation and conjunction, and verified each output against its rule. This chapter finishes the toolkit. We build the remaining three tables, disjunction, the conditional, and the biconditional, settle the old ambiguity of "or" without inventing a new symbol, and then learn the one technique that the rest of the book leans on constantly: how to compute the truth table of *any* compound, however nested, by working outward from the atoms.


A word about the spirit of this chapter, because it is the spirit of the whole volume. These five tables are the bedrock. Every validity verdict in Part 4, every equivalence in Part 5, and every proof rule in Parts 6 and 7 ultimately answers to them. A single wrong row anywhere downstream can usually be traced to a connective table misremembered here. So we will not *memorize* these tables; we will *build* them, each from a sentence whose meaning forces the values, and we will keep the habit of checking every row against its rule. Build and verify, never recall, is the discipline that keeps a mechanical subject honest.


## 4.1 The standard row order


Before building anything, we fix a convention so that every table in this book looks the same and no row is ever missed. With $n$
For two atoms $P, Q$
||
|---|
| T | T |
| T | F |
| F | T |
| F | F |


So the $P$
## 4.2 Disjunction: the inclusive-or machine


From "we take the train" ($P$
||
|---|
| T | T | T |
| T | F | T |
| F | T | T |
| F | F | F |


Verifying each row against "false only when both false":


The single F sits in the both-false row, the mirror image of conjunction's single T in the both-true row. That symmetry is not a coincidence; it is the seed of De Morgan's laws (Chapter 10). Match the table against the scholarship example from Chapter 1: "a recommendation from a teacher or an employer" is satisfied by a candidate with one letter, and is *not* spoiled by a candidate with both, exactly Row 1 coming out true. Inclusive or admits the both-case.


### The exclusive sense, built not bolted on


Sometimes English "or" means *exactly one*: "soup or salad (with the meal)," "the switch is up or down." This is **exclusive or**, true when the disjuncts *differ* in truth value and false when they agree. Our series adds no new symbol for it (Chapter 2's discipline). Instead we *express* it with the five connectives we have. The most direct rendering follows the English gloss "at least one, but not both":


$(P \lor Q) \land \lnot(P \land Q)$← PreviousTruth-Functionality — When the Whole Is Fixed by the PartsNext →The Strange Honesty of "If" — The Material Conditional•*You can now compute any compound in every assignment, exactly the power Chapter 8 needs to test arguments. But the conditional's strange true-when-the-antecedent-is-false behavior is still owed an honest accounting. Chapter 5 stops to face the material conditional head-on. Want to go together?

Download FreeSocratopia · No reading required · No language barrier