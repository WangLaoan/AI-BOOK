# Chapter 5: The Strange Honesty of "If" — The Material Conditional


We owe the reader an explanation. In Chapter 4 we wrote down the truth table for the conditional and the column read T, F, T, T, which means that whenever the antecedent is *false*, the whole "if … then" comes out *true*, no matter what the consequent says. So our logic is committed to declaring this sentence true:


> If the Moon is made of cheese, then $2+2=4$


And this one:


> If the Moon is made of cheese, then $2+2=5$


Both true. The first has a true consequent, the second a false one, and our table does not care: the antecedent is false, so both conditionals are true. To a newcomer this looks less like logic than like a bug. There is no connection between lunar geology and arithmetic; how can a sentence asserting such a connection be *true*, let alone true in both directions?


This chapter is the honest accounting. We will not wave the strangeness away, because the strangeness is real and feeling it is part of understanding. Instead we will do three things. First, see *why* a truth-functional conditional is forced into exactly this table, that there is no other consistent choice. Second, look squarely at the "paradoxes" the table generates and show that they are surprising but not contradictory. Third, draw the honest boundary: $\to$
## 5.1 Why the false-antecedent rows must be true


Let us reconstruct the conditional table not by decree but by argument, asking what value each row is *forced* to take once we accept two things we already accept: that $\to$
Take a concrete promise a parent might make: "If you finish your homework, then you may watch a film." Call the antecedent $P$
- **$P$ (Row 1): homework finished, film granted. The promise was kept. The conditional is **true**. Everyone agrees.
- **$P$ (Row 2): homework finished, film *refused*. The promise was *broken*. The conditional is **false**. Everyone agrees.
- **$P$ (Row 3): homework *not* finished, but the film was granted anyway (a lenient evening). Did the parent break the promise? No. The promise only said what would happen *if* the homework got done; it said nothing about the case where it did not. Granting the film anyway is not a violation of "if you finish, you may watch." So the conditional is **not false**, hence **true**.
- **$P$ (Row 4): homework not finished, film refused. Did the parent break the promise? Again no. The promise was never triggered; its condition never came due. You cannot convict the parent of breaking a promise whose "if" never happened. So the conditional is **not false**, hence **true**.


Here is the crux. We have only two truth values. A conditional that has not been *broken* is, by the only standard available, *true*. There is no third truth value, no "undefined" or "doesn't apply," to retreat to; bivalence (Chapter 3) forbids it. So in every row where the promise is not broken, Rows 1, 3, and 4, the conditional must be true, and it is false in the one row where the promise is broken, Row 2. That is the table T, F, T, T, and we did not choose it; *the truth-functional bargain plus bivalence chose it for us.* Once you decide that "if" shall be a two-valued function of its parts, and that it is false exactly when the antecedent holds and the consequent fails, the false-antecedent rows have nowhere to go but true.


### Definition: The material conditional


The **material conditional** $P \to Q$
That "equivalently" is worth pausing on, because it is the cleanest way to understand what $\to$
## 5.2 The "paradoxes of material implication"


The false-antecedent rows generate two famous-sounding results, traditionally called the **paradoxes of material implication**. They are not contradictions, mind, only affronts to intuition, and naming them honestly is better than hoping the reader does not notice.


**First paradox: a false antecedent implies anything.** Since $P \to Q$
**Second paradox: a true consequent is implied by anything.** Since $P \to Q$
Both results are immediate from the table, and both feel wrong because everyday "if" promises *relevance*, the antecedent is supposed to bear on the consequent. Material "if" promises no such thing. It only forbids the one bad combination. So the "paradoxes" are really just the relevance-free nature of $\to$
### Common Misconception


*"Fine, but surely from a false premise a good logic should let you conclude nothing, not everything. Doesn't 'the false implies anything' mean logic endorses garbage reasoning?"*


This conflates two different things, and pulling them apart is important. The material conditional "if $P$
## 5.3 An idea two thousand years old


It is tempting to think the material conditional is a modern contrivance, a convenience invented when logic was mathematized in the nineteenth century. It is far older. In the Hellenistic world, logicians of the Megarian and Stoic schools argued fiercely about the truth conditions of "if," and one of them landed on exactly our table.


**Philo of Megara** (a Megarian logician active around 300 BCE) held that a conditional is true unless it has a true antecedent and a false consequent, and false only in that one case. That is, word for word, the material conditional, and Philo appears to have been the first thinker on record to give a purely truth-functional definition of "if." His teacher **Diodorus Cronus** disagreed, holding that "if $P$
Two things are worth taking from this history. First, the material conditional is not an arbitrary modern hack but a natural and ancient answer to "when is 'if' true?", the answer you are *forced* toward the moment you insist the conditional be a function of truth values alone (§5.1). Second, the alternatives, Diodorus's modal "if," and the modern "relevance" logics that demand a real connection, are *also* serious, studied logics. Choosing the material conditional is a choice, with known costs and a known competitor list. We choose it for a specific reason, which the next section names.


## 5.4 The honest boundary: what $\to$
Let us state the limitation as plainly as possible, with no softening.


> The material conditional $\to$


Three honest admissions follow. The material conditional gets the *connection* cases wrong by ignoring connection (hence the paradoxes). It cannot distinguish a lucky true conditional ("if it rains, $2+2=4$
So why on earth keep it? Because of what it buys, and the price is exactly worth the purchase for *our* project:


- **It is truth-functional**, so it can sit in a truth table and be computed mechanically (Chapter 3). Connection-sensitive "if" cannot; relevance is not a function of truth values.
- **It validates the inferences we actually need.** Modus ponens, modus tollens, hypothetical syllogism, contraposition, the backbone of conditional reasoning, all come out valid under the material reading (Chapters 8 and 10), and the material conditional is the *weakest* connective that validates them. It does the logical work.


This is the grown-up lesson at the center of Thread C, and it generalizes far beyond the conditional: **a good formalization is a deliberate approximation, and its honesty lies in marking what it approximates away.** Truth-functional logic does not capture all of reasoning; it captures the part that depends only on truth values, captures it *completely and mechanically*, and tells you frankly where that part ends. When, in Chapter 15, we find a second and deeper limit (this logic's blindness to the *insides* of statements), it will be the same lesson again, on a larger scale. Learning to *see the edge of your tool* is not a concession; it is the difference between using a tool and being used by it.


### Common Misconception


*"If material 'if' is such a poor match for real 'if,' why not use a better conditional that respects connection? Isn't the material conditional just the wrong tool?"*


It would be the wrong tool if our goal were to model the full meaning of English "if," and for that goal it *is* wrong, which is why relevance logics and counterfactual logics exist. But our goal is narrower and well-defined: to build a *complete, mechanical test for truth-functional validity*. For that goal the material conditional is not a compromise; it is exactly right, because validity-by-truth-table (Chapter 8) is *defined* in terms of truth values, and only a truth-functional conditional can play in that game. The "better" connection-respecting conditionals buy fidelity to ordinary "if" at the cost of mechanical decidability, you can no longer settle every conditional by a finite table. So the material conditional is the *correct* tool for *this* job, and an *incorrect* tool for the *different* job of modeling natural-language "if" in full. Recognizing that "the right tool" is always relative to a stated goal, rather than absolute, is itself a piece of logical maturity. We picked our goal in Chapter 1; the material conditional serves it.


## 5.5 Living with the conditional


You now have everything you need to use $\to$
- A conditional with a **false antecedent** is automatically **true** (the forbidden combination cannot arise). Do not look for a "connection"; there need not be one.
- A conditional with a **true consequent** is automatically **true** (the forbidden combination cannot arise either).


These will carry you through translation (Chapters 6 and 7), where the strangeness of $\to$
## 5.6 Exercises


### Concept Check


**Q1.** For each conditional, decide whether it is true or false, and name which row of the conditional table you used. (a) "If $2+2=5$

Hint
The conditional is false *only* when the antecedent is true and the consequent false. Evaluate the antecedent and consequent of each, then look up the row.


**Answer:** (a) Antecedent false, so **true** (false-antecedent row, Row 3 or 4; here consequent true, Row 3). (b) Antecedent false, so **true** (Row 4: false antecedent, false consequent, still true). (c) Antecedent true ($2+2=4$
**Q2.** State the single combination of antecedent and consequent truth values that makes $P \to Q$
**Answer:** $P \to Q$
**Q3.** Why is "if the Moon is made of cheese, then $2+2=5$
**Answer:** It is true because its antecedent ("the Moon is made of cheese") is false, and a false antecedent makes the whole material conditional true regardless of the consequent (Row 4). It does not let us conclude $2+2=5$
### Application Problems


**Q1.** A teacher promises: "If you submit the essay by Friday, you will get feedback by Monday." Four students report what happened. For each, say whether the teacher's promise was *kept* (conditional true) or *broken* (conditional false). (a) Submitted Friday, got feedback Monday. (b) Submitted Friday, no feedback by Monday. (c) Submitted Saturday, got feedback Monday. (d) Submitted Saturday, no feedback by Monday.


Hint
The promise is only triggered by an on-time submission. A late submission cannot break this particular promise, whatever the feedback.


**Answer:** Let $P$
**Q2.** Show, by building both truth tables and comparing the final columns, that $P \to Q$
**Answer:**


||
|---|
| T | T | T | F | F | T |
| T | F | F | T | T | F |
| F | T | T | F | F | T |
| F | F | T | T | F | T |


The columns $P \to Q$
**Q3.** The "I'm the Queen of England" retort works by exploiting the material conditional. Explain the logic of "If *that's* true, then I'm the Queen of England" as a way of calling a claim false. What would the retort's *truth* tell a careful listener about the speaker's view of the antecedent?


**Answer:** The speaker offers a conditional whose consequent ("I'm the Queen of England") is obviously false. A material conditional with a false consequent can only be true if its antecedent is *also* false (that is the contrapositive intuition: the lone false-making row needs a *true* antecedent and false consequent, so with the consequent false, truth of the whole forces the antecedent false). By confidently asserting the whole conditional as true, the speaker is implicitly insisting that the antecedent ("that") must be false, since that is the *only* way a conditional with so absurd a consequent could be true. A careful listener decodes the rhetorical move precisely: "I am so sure your claim is false that I will stake it against my being royalty." The retort is a vivid, everyday use of the material conditional's structure, and decoding it is exactly the §5.2 reasoning run in reverse.


### Think Deeper


**Q1.** Diodorus Cronus rejected Philo's truth-functional "if" in favor of a *modal* account: "if $P$
**Discussion:** On **Philo's material account**, with the coin never flipped, the antecedent "this coin is flipped" is false, so the conditional is automatically *true* (false-antecedent row). On **Diodorus's modal account**, the conditional is true only if it is *never possible* for the coin to be flipped and land tails; but a fair coin obviously *could* be flipped and land tails, that possibility exists whether or not it is ever realized, so Diodorus calls the conditional *false* (or at least not true). The contrast is illuminating. Philo's "if" tracks only what *actually* happens to the truth values: since the flip never occurs, there is no actual counterexample, so the conditional stands. Diodorus's "if" tracks what is *possible*: a single possible counterexample (a flip landing tails) suffices to falsify it, even if that possibility is never actualized. The material conditional is thus "extensional" (it looks only at actual truth values), while the modal conditional is "intensional" (it looks at possibilities). Each is internally coherent and each models a real strand of how we use "if": the material strand when we reason about what is actually the case, the modal strand when we reason about what *could* happen or *would* have happened (counterfactuals). Propositional logic studies the material, truth-functional strand because that is the strand a finite truth table can decide; the modal strand requires *modal logic*, with its own apparatus of possible worlds, which lies beyond this trilogy. The deep takeaway, once more Thread C: "if" is not one notion but a family, and a formalism must *choose* which member to model and own the choice. We chose Philo's, with eyes open.


## Chapter Summary


This chapter paid the debt left by Chapter 4: it explained, honestly and without hand-waving, why the **material conditional** $P \to Q$
We faced the **paradoxes of material implication** (a false statement implies anything; a true statement is implied by anything) and showed they are surprising but consistent, mere loud restatements of the connective's relevance-blindness, and we guarded carefully against the error of thinking they make bad *arguments* valid (they make certain *conditionals* true, which is different: detaching a consequent still needs modus ponens). We traced the idea to **Philo of Megara** (the first truth-functional "if," around 300 BCE), set against Diodorus Cronus's rival modal account, a debate still alive today. And we drew the **honest boundary** (the core of **Thread C**): $\to$
With the conditional understood rather than merely tabulated, we are ready for the slippery practical art that the material conditional makes treacherous: turning real English sentences into exact symbols. Chapter 6 begins with the connectives of *and, or,* and *not*, and the traps ("not both" versus "both not," inclusive versus exclusive "or") that snare careful and careless translators alike.

© Socratopia — socratopia.app← PreviousThe Five Tables — Building the Connectives Row by RowNext →Saying It in Symbols I — And, Or, Not, and the Traps•*T, F, T, T isn't chosen but forced: once if must be truth-functional and we have only two values, it's the only consistent option. Drawing this honest boundary is one of the most grown-up lessons logic teaches. Next chapter takes it into the treacherous art of translating real English. Together?

Download FreeSocratopia · No reading required · No language barrier