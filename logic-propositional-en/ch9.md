# Chapter 9: Tautology, Contradiction, and the Two Surprises


The truth table of Chapter 8 tested whole *arguments*. But the same machinery, pointed at a *single* statement, reveals something about the statement's own character: whether it is true no matter what, false no matter what, or true in some situations and false in others. These three categories, **tautology**, **contradiction**, and **contingency**, are among the most useful classifications in logic, and they connect directly to the idea of *logical truth*, a statement that holds purely by its form.


They also let us confront two results that startle every learner, results that follow honestly and inevitably from Chapter 8's definition of validity, yet feel like the logic is cheating. An argument whose *conclusion* is a tautology is valid no matter what its premises are. An argument whose *premises* are contradictory is valid no matter what its conclusion is. Both sound like loopholes. Both are real, correct, and instructive. Rather than let you stumble on them later (in a proof, or in Volume III), we surface them here as honest puzzles and show exactly why they must be true, the last and strangest gifts of the false-antecedent reasoning that has shadowed us since Chapter 5. This is **Thread C** at its sharpest.


## 9.1 Three kinds of statement


Take any single formula and build its truth table. The main-connective column tells you which of three kinds it is.


### Definition: Tautology, contradiction, contingency


For a formula $\varphi$


A tautology is true purely by virtue of its logical form; the world's facts cannot touch it. A contradiction is false purely by form; no facts can rescue it. A contingency's truth depends on how things actually are, on which row of the table the world happens to occupy. Let us see one of each.


**A tautology: $P \lor \lnot P$ (the "law of excluded middle," which we met in Chapter 2).


||
|---|
| T | F | T |
| F | T | T |


Both rows true, so $P \lor \lnot P$
**A contradiction: $P \land \lnot P$


||
|---|
| T | F | F |
| F | T | F |


Both rows false, so $P \land \lnot P$
**A contingency: $P \to Q$


||
|---|
| T | T | T |
| T | F | F |
| F | T | T |
| F | F | T |


Mixed (three T's and an F), so $P \to Q$
### Recognizing tautologies you have already met


You have built several tautologies without naming them. In Chapter 4 the formula $(P \to Q) \leftrightarrow (\lnot P \lor Q)$
## 9.2 The first surprise: a tautology as conclusion makes any argument valid


Now the puzzles. Recall Chapter 8's definition: an argument is valid iff *no row makes all premises true and the conclusion false*. Read that definition slowly with a tautology in the conclusion slot.


Suppose the conclusion $C$
### A worked instance


> The Moon is made of cheese. Therefore, either it is raining or it is not raining.


Legend $M$
| $M$
$R$
$M$
$R \lor \lnot R$
counterexample? |
|---|
| T | T | T | T | no (conclusion T) |
| T | F | T | T | no (conclusion T) |
| F | T | F | T | no |
| F | F | F | T | no |


The conclusion $R \lor \lnot R$
This is the exact mirror, at the level of arguments, of the material-conditional fact that "anything implies a truth" (Chapter 5's second paradox). It is the same honesty: a logic that defines validity by the impossibility of a counterexample must call these arguments valid, and pretending otherwise would require a *different*, non-truth-functional notion of validity (the relevance logics again). We keep our clean definition and accept its honest consequences.


## 9.3 The second surprise: contradictory premises make any argument valid


The companion puzzle is stranger still. Suppose the **premises are jointly contradictory**, meaning there is no row on which they are *all* true at once (their conjunction is a contradiction). Read the definition again: a counterexample row needs *all premises true* and the conclusion false. But if the premises can never all be true together, then there is no row with all premises true, hence certainly no row with all premises true *and* the conclusion false. No counterexample row can exist. By the definition, the argument is **valid**, no matter what the conclusion says.


### A worked instance


> It is raining. It is not raining. Therefore, the Moon is made of cheese.


Legend $R$
| $R$
$M$
$R$
$\lnot R$
$M$
both premises true? |
|---|
| T | T | T | F | T |
| T | F | T | F | F |
| F | T | F | T | T |
| F | F | F | T | F |


In *no* row are both premises ($R$
Why is this not a disaster? Two honest points. First, it is *valid*, not *sound*. Validity guarantees the conclusion only *if* the premises are true, and contradictory premises *cannot* be true (some premise is always false). So explosion never actually delivers a false conclusion from true premises; it delivers conclusions only under an impossible supposition that no real situation satisfies. The inference is logically watertight and practically harmless, because its trigger can never be pulled in reality. Second, explosion is telling us something profound about *consistency*: if you ever derive a contradiction from a set of beliefs, those beliefs entail *everything*, true and false alike, and so become useless for distinguishing truth from falsehood. That is precisely why contradiction is the great catastrophe of a belief system, and why the proof technique of *reductio* (Chapter 14) is so powerful: deriving a contradiction from an assumption shows the assumption cannot be true, since a true assumption could never license *everything*.


### Common Misconception


*"Explosion means logic endorses any conclusion you like as long as you can find a contradiction somewhere, so logic is broken, you can 'prove' anything."*


The misconception lurks in the word "prove." Explosion says contradictory premises *validly entail* any conclusion, but a valid argument only transmits truth *from true premises*. Since contradictory premises are *never all true*, explosion never lets you establish a conclusion you should actually believe; it gives you a valid argument whose premises you must reject precisely *because* they are contradictory. So you cannot "prove anything" in the sense of *rationally establishing* it, you can only observe that *if* you were to accept a contradiction, *then* (per impossibile) everything would follow, which is a reason to *never accept a contradiction*, not a license to conclude wildly. Far from being broken, the logic is flagging the unique danger of inconsistency: a single contradiction poisons the entire well, entailing every statement and thereby destroying the system's ability to discriminate. Healthy reasoning *avoids* contradictions for exactly this reason, and Chapter 14 will turn the same principle into a constructive tool, using the explosiveness of contradiction to *refute* assumptions. The honest reading of explosion is not "logic proves anything" but "inconsistency is fatal, treat it as such."


## 9.4 Why these surprises are the same surprise


The two degeneracies look different, one about the conclusion, one about the premises, but they are the same fact viewed from two ends, and both flow from the single definition of validity as *no counterexample row*. A counterexample row needs two things at once: **all premises true** and **conclusion false**. Anything that makes *either* requirement unsatisfiable guarantees no counterexample, hence validity:


- If the conclusion is a **tautology**, the "conclusion false" requirement can never be met (Surprise 1).
- If the premises are **contradictory**, the "all premises true" requirement can never be met (Surprise 2).


Either way, the counterexample row is *blocked from existing*, and validity follows for free, "vacuously," as logicians say, because the failure-condition is impossible to realize. This is the very same vacuous-truth reasoning that made the material conditional true whenever its antecedent is false (Chapter 5): there, the conditional's one failure-condition (antecedent true, consequent false) was blocked by a false antecedent; here, the argument's one failure-condition (premises true, conclusion false) is blocked by a tautological conclusion or contradictory premises. Vacuity, the impossibility of the bad case, is the engine behind every "surprising" truth in this book. Once you see it as a single mechanism, the surprises stop being loopholes and become *consequences*, as forced as the conditional table itself.


There is even a tidy bridge to the next chapters built into this. A conditional $\varphi \to \psi$
## 9.5 Exercises


### Concept Check


**Q1.** Classify each formula as a tautology, a contradiction, or a contingency, by building its truth table. (a) $P \to P$

Hint
For (c), it is not a contradiction, check the row where $P$

**Answer:** (a) $P \to P$
**Q2.** Explain, using the definition of validity, why an argument whose conclusion is a tautology cannot have a counterexample row.


**Answer:** A counterexample row requires the conclusion to be *false* on that row. A tautology is true in *every* row, so there is no row on which it is false. Hence no row can satisfy the counterexample condition (which needs a false conclusion), so no counterexample row exists, and the argument is valid by definition, regardless of its premises.


**Q3.** State the principle of explosion in your own words, and explain why it does not let you rationally establish false conclusions.


**Answer:** Explosion (ex contradictione quodlibet) says that an argument with contradictory premises is valid no matter what its conclusion is: from a contradiction, every statement follows. It does not let you rationally establish false conclusions because validity only guarantees the conclusion *if the premises are true*, and contradictory premises can never all be true (one is always false). So explosion produces valid arguments whose premises you must reject; it never transmits truth to a conclusion from premises you should accept. It is a warning about the toxicity of inconsistency, not a license to conclude anything.


### Application Problems


**Q1.** Show by truth table that the argument "If it is sunny, we picnic; therefore, if it is sunny and warm, we picnic" is valid. (This is a valid argument whose validity does not depend on either surprise, it is an honest entailment, included for contrast.)


Hint
Atoms $S$

**Answer:**


| $S$
$W$
$P$
$S \to P$
$S \land W$
$(S \land W) \to P$
critical? |
|---|
| T | T | T | T | T | T | ✓ |
| T | T | F | F | T | F | premise false |
| T | F | T | T | F | T | ✓ |
| T | F | F | F | F | T | premise false |
| F | T | T | T | F | T | ✓ |
| F | T | F | T | F | T | ✓ |
| F | F | T | T | F | T | ✓ |
| F | F | F | T | F | T | ✓ |


Critical rows (premise $S \to P$
**Q2.** Determine, by truth table, whether the following argument is valid, and explain which (if either) "surprise" is operating: "The switch is on. The switch is off. Therefore, the password is 12345."


**Answer:** The two premises, "the switch is on" and "the switch is off," directly contradict each other, so we symbolize them as $N$
| $N$
$P$
$N$
$\lnot N$
$P$
both premises true? |
|---|
| T | T | T | F | T | no |
| T | F | T | F | F | no |
| F | T | F | T | T | no |
| F | F | F | T | F | no |


The premises $N$
**Q3.** A student claims: "My argument must be good, because it's *valid*, see, there's no row where the premises are all true and the conclusion is false." On inspection, the premises turn out to be jointly contradictory. Explain to the student, precisely, what is and isn't true about their argument, using the soundness/validity distinction.


**Answer:** The student is correct that the argument is **valid**: with contradictory premises, no row makes all premises true, so a fortiori no row makes them all true with a false conclusion, and validity is exactly "no such row." But validity is not the same as being a *good* argument. A good (sound) argument must be valid *and* have *true premises*; the student's premises are contradictory, so they cannot all be true, and the argument is therefore **unsound**. Validity here is achieved "vacuously" (the counterexample row is blocked because the premises can never all hold), which is a sign of trouble, not strength: it means the premises are inconsistent and the argument establishes nothing, since you should reject at least one premise. The precise verdict: *valid, but unsound and worthless*, and the worthlessness traces entirely to the contradictory premises, not to the inference. The student has confused the weak guarantee "the conclusion can't be false while all premises are true" with the strong achievement "the conclusion is actually supported," and explosion is the dramatic reminder that the first does not give the second.


### Think Deeper


**Q1.** Both surprises arise because validity is defined *negatively*, as the *absence* of a counterexample, rather than positively, as the *presence* of some real connection between premises and conclusion. Relevance logicians find the surprises intolerable and build alternative logics in which premises must be genuinely *used*. What is gained and lost by each choice? In particular, is the truth-functional definition's willingness to call these degenerate arguments "valid" a flaw to be fixed, or a price worth paying, and for *what*?


**Discussion:** This question reaches the philosophical core of the whole volume. The truth-functional definition gains *completeness, mechanism, and a clean theory*: validity becomes a decidable property checkable by a finite table (Chapter 8), the logic has elegant metatheory (soundness and completeness, Thread B), and it validates exactly the inferences that preserve truth across all assignments, no more, no less. The price is the two surprises: it calls degenerate arguments valid (tautological conclusions follow from anything; contradictions entail everything) because those arguments *do* satisfy the negative definition, no counterexample exists, even though premises and conclusion may be utterly unrelated. **Relevance logics** refuse this. They redefine validity to require that the premises be genuinely *relevant to* and *used in* reaching the conclusion, which blocks explosion and the tautology-from-anything degeneracy, matching ordinary intuition more closely. What they *lose* is steep: relevance is much harder to make mechanical (you must track *which* premises are used, not just truth values), the resulting logics are more complex, often undecidable in richer settings, and they sacrifice some of the clean metatheory. So neither choice is simply "right"; each optimizes a different value. Classical truth-functional logic optimizes *mechanical completeness and theoretical cleanliness*, accepting counterintuitive edge cases as the honest cost. Relevance logic optimizes *fidelity to the everyday notion of "follows from,"* accepting greater complexity and weaker metatheory as its cost. The mature view, the recurring lesson of Threads C, is that the truth-functional definition's "flaws" are not bugs but *the visible edge of a deliberate idealization*: we chose to define validity by truth-preservation-across-all-cases because that choice buys the mechanical test that makes propositional logic so powerful, and the surprises are simply where that idealization diverges from intuition, exactly the places an honest logic should mark rather than hide. This book teaches the classical core because it is the foundation (Volume III's metatheory lives here, and even relevance logics are studied *against* it); but knowing that alternatives exist, and *why* one might want them, is itself a sign that you now understand what the classical definition is really claiming, and what it is quietly setting aside.


## Chapter Summary


This chapter classified single statements by their truth tables into **tautologies** (true in every row, logically true), **contradictions** (false in every row, logically false), and **contingencies** (mixed, truth depends on the facts), noting that tautologies and contradictions come in negation-pairs, and that several formulas built earlier ($(P \to Q) \leftrightarrow (\lnot P \lor Q)$
We then surfaced two **degeneracy surprises** honestly, both flowing from Chapter 8's definition of validity as *no counterexample row*. **Surprise 1**: an argument with a **tautological conclusion** is valid no matter the premises (the conclusion can never be false, so no counterexample can exist). **Surprise 2 / explosion**: an argument with **contradictory premises** is valid no matter the conclusion (the premises can never all be true, so no critical row exists), the principle *ex contradictione quodlibet*. We stressed that explosion is **valid but never sound** (contradictory premises cannot be true), so it warns of the toxicity of inconsistency rather than licensing wild conclusions, and we saw that both surprises are *one* phenomenon: **vacuity**, the same false-antecedent reasoning from Chapter 5, blocking the counterexample row from either end (**Thread C**). We also noted that these semantic surprises foreshadow *syntactic* tools, explosion becomes the proof rule ex falso in Chapter 12 (**Thread B** tightening).


We can now test arguments and classify statements. The next chapter exploits the tautology-equals-equivalent-biconditional link to study when two *different-looking* statements make the *same* claim. Chapter 10 verifies the great **logical equivalences**, De Morgan's laws, contraposition, double negation, distribution, and conditional-as-disjunction, by table, nails the contrapositive-not-converse trap, and shows how equivalences let us restructure statements, the last semantic chapter before we turn, in Part 6, to the wholly different world of *proof*.

© Socratopia — socratopia.app← PreviousThe Complete Test — Validity by Truth TableNext →Same Table, Different Face — Logical Equivalence•*The two surprises turn out to be one phenomenon seen from opposite ends, the counterexample row blocked either way. Explosion is valid yet never sound, a subtlety worth chewing on together, and it returns next chapter as a proof rule.

Download FreeSocratopia · No reading required · No language barrier