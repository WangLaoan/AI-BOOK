# Chapter 7: Saying It in Symbols II — Only If, Unless, Necessary and Sufficient


In Chapter 6 the connectives mostly behaved: "but" was a quiet "and," "neither" unfolded by De Morgan, and the only real danger was the scope of a "not." This chapter is different. Here we translate the conditional cases, and English conspires against us. The phrase "only if" looks like a mere emphatic "if" and means the *reverse*. The word "unless" looks like it should hide a "not" and actually hides an "or." The paired words "necessary" and "sufficient" trade sides of the arrow depending on which they describe. A single reversed arrow here does not merely blur a claim; it inverts it, turning a true premise into a false one and a valid argument into a fallacy.


So we slow down. Each construction gets the same treatment: a sentence that makes the right answer *felt*, the translation rule stated exactly, a truth-table verification that the rule is right, and the specific trap that snares people, named so you can watch for it. The material conditional of Chapter 5 is the engine running underneath all of it; if its direction (false only when antecedent-true, consequent-false) is not solid, review §5.1 before continuing, because everything here turns on which statement is the antecedent and which the consequent.


## 7.1 "If" versus "only if"


Start with the pair that causes the most reversals. Compare:


- "He passes **if** he studies."
- "He passes **only if** he studies."


They are *not* the same claim, and the difference is the whole lesson. Let $P$
**"He passes if he studies."** Studying is offered as *enough* to pass: study, and passing follows. So studying guarantees passing: $S \to P$
**"He passes only if he studies."** Now read it carefully. It does *not* promise that studying brings passing; a diligent student might still fail the exam. It says something else: passing *cannot happen without* studying, studying is a *requirement* for passing. So *if he passed, he must have studied*: $P \to S$
There it is: "if" and "only if" put the same clause on *opposite* sides of the arrow.


### Definition: "if" and "only if"


For statements $A$


The cleanest way to feel why "$A$
||
|---|
| T | T | T | T |
| T | F | T | F |
| F | T | F | T |
| F | F | T | T |


The two columns differ in Rows 2 and 3, so the claims are genuinely different. Read Row 2 ($P$
### Common Misconception


*"'Only if' is just a stronger or more emphatic 'if,' so 'A only if B' should still be $B \to A$


This is the single most common translation error in the whole subject, and the table above refutes it: "$A$
## 7.2 Necessary and sufficient conditions


The "if / only if" pair is really the same distinction logicians draw with the words **necessary** and **sufficient**, and learning to move fluently among the three vocabularies, "if/only if," "necessary/sufficient," and the arrow, is most of the battle.


### Definition: Necessary and sufficient conditions


For statements $A$


The arrow always points *from the sufficient condition to the necessary one*: in $X \to Y$
A frequent real-world phrasing is "$B$
## 7.3 "If and only if": both directions at once


When a condition is *both* necessary and sufficient, the two conditionals collapse into a biconditional. "$A$
### Definition: "if and only if"


"**$A$" (also "$A$
Definitions in mathematics are nearly always biconditionals: "a number is *even* if and only if it is divisible by two" makes evenness and divisibility-by-two stand or fall together. Everyday speech often *says* "if" while *meaning* "if and only if", "I'll help you if you ask" frequently carries the unspoken "and only if you ask." Translation must decide whether the extra direction is genuinely intended. When a speaker plainly means the condition both ways (a definition, a rule, a deal: "you get the bonus if and only if you hit the target"), use $\leftrightarrow$
## 7.4 "Unless": the word that hides an "or"


Now the trickiest word in the language of logic. "Unless" *feels* negative, as if it should introduce a "not." It does not. The reliable rule is short and surprising:


### Definition: "unless"


"**$A$" translates as $A \lor B$
The intuition: "unless" means "if not." "I will go to the park unless it rains" means "if it does *not* rain, I will go to the park": $\lnot R \to G$
||
|---|
| T | T | T | F | T |
| T | F | T | T | T |
| F | T | T | F | T |
| F | F | F | T | F |


The columns $G \lor R$
### Two traps "unless" sets


The word is subtle enough to mislead even after the rule is known, in two specific ways worth singling out.


**Trap 1: "unless" is not "if and only if not."** It is tempting to read "$A$
||
|---|
| T | T | F | F |
| T | F | T | T |
| F | T | F | T |
| F | F | T | F |


giving column F, T, T, F, which differs from $A \lor B$
**Trap 2: "unless" does not license "if $B$ Closely related: from "$A$
These two traps are the same mistake in two costumes: both *over-translate* "unless," reading into it a commitment about the $B$
## 7.5 A combined worked translation


Let us translate a sentence that braids several of these constructions, with full reasoning.


> "You will be admitted only if you have a reservation, and you will be seated unless the kitchen is closed; moreover, a reservation is necessary but not sufficient for a table."


**Step 1, legend.** $A$
**Step 2, split into the three conjoined claims** ("$X$
**Step 3, claim $X$ "Only if" puts the reservation as the *consequent*: $A \to R$
**Step 4, claim $Y$ "Unless" is "or": $S \lor K$
**Step 5, claim $Z$ Two sub-claims joined by "but" (= $\land$
**Step 6, assemble.**


$\big(A \to R\big) \;\land\; \big(S \lor K\big) \;\land\; \big((T \to R) \land \lnot(R \to T)\big).$← PreviousSaying It in Symbols I — And, Or, Not, and the TrapsNext →The Complete Test — Validity by Truth Table•*That closing translation braids only if, unless, and necessary-but-not-sufficient into one sentence, and we can untangle it together. The next chapter finally delivers the prize promised since Chapter 1: a complete mechanical test for validity.

Download FreeSocratopia · No reading required · No language barrier