Volume I of *The Shape of Reason* gave you an X-ray for arguments. You learned to look past what an argument *says* and see the *shape* beneath it, the form that decides whether a conclusion truly follows, and you learned the spine that runs through all of logic: validity is about form, not about whether the premises happen to be true. But Volume I ended on an honest confession. Its logic of *categories*, the logic of "all," "some," and "no," could certify "All humans are mortal; Socrates is human; so Socrates is mortal," yet stood mute before a humbler argument: "If it rained, the ground is wet; the ground is not wet; so it did not rain." That argument is airtight, and you feel it. But its force lives not in any category; it lives in a small, ferocious word, *if*.


This book builds the logic that can finally explain that word, and three others. It is the logic of how whole statements combine with **and, or, not, if**, the truth-functional core of formal reasoning, and it is where logic first becomes *mechanical*. Here you will meet the **truth table**, a complete, never-failing test for validity that needs no intuition and cannot be charmed by a confident voice. You will learn to **translate** the slippery "only if," "unless," and "neither … nor" of real speech into exact symbols, a skill at once humble and treacherous. You will confront a genuine intellectual scandal, the **material conditional**, which forces our logic to call "if the Moon is made of cheese, then two plus two is four" *true*, and you will come to understand *why* that is the honest price of a mechanical logic rather than an embarrassment to hide. And then, the climax, you will learn to **prove**: to take premises and *derive* a conclusion line by careful line, each step licensed by a named rule, the first real taste of mathematical proof.


Two ideas thread the whole book. The first is that validity can be established **two completely different ways**, by computing truth tables (asking what statements *mean*) and by constructing proofs (deriving conclusions by rules), and that these two routes, built on entirely different foundations, *always agree*. That agreement is one of the quiet marvels of the subject, and you will watch it happen, proof after proof, until its precise name (soundness and completeness) is earned. The second is a grown-up lesson about formalization itself: a logic gains its power by deliberately *simplifying*, and its honesty lies in marking exactly what it sets aside. The material conditional sets aside relevance; the truth table sets aside efficiency; and, in the end, this whole logic sets aside the *insides* of statements, which is why it must hand "All men are mortal; Socrates is a man; so Socrates is mortal" to Volume III. A tool's greatest limit is the shadow of its greatest strength, and knowing the edge of your tool is the deepest skill this book teaches.


**Who this book is for.** It is written for educated general readers and motivated high-schoolers and up, anyone comfortable with the idea that validity is about form. No mathematics beyond arithmetic is needed, and no prior logic is required; the book is self-contained, though it builds naturally on Volume I. It inherits Volume I's notation (the connectives ¬ ∧ ∨ → ↔) and extends it.


**How to get the most from it.** This is a *doing* book. Logic is the most practiceable subject in the trilogy, and the exercises, build a truth table, translate a sentence, find the bad row, prove this, are where the learning actually happens. Every exercise has a complete worked solution, interleaved with the problem, because this book is read aloud and taught by the Socratopia AI companion, which can check your truth tables, your translations, and your proofs in real time, find the exact wrong row or misapplied rule, and coach your next step. Work the problems before reading the solutions; build every table row by row; write every proof with its justifications. The first time a truth table *settles* an argument no amount of arguing could, and the first time a proof clicks shut on its final line, you will feel why this subject has fascinated careful minds for two thousand years.


A note on craft and care. Propositional logic is *purely mechanical*, which means an error is both inexcusable and instantly visible to anyone who checks. Every truth table in this book is correct in every row, every equivalence is genuinely an equivalence, and every proof step cites the exact rule that licenses it, all verified by computing, never by recall. We ask the same of you. The discipline of checking, row by row and line by line, is not drudgery; it is the thing that makes a mechanical subject honest, and it is a habit that will outlast any particular theorem.


Turn the page, and meet the argument the syllogism couldn't touch.

© Socratopia — socratopia.appNext →The Argument the Syllogism Couldn't Touch•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 1: The Argument the Syllogism Couldn't Touch


Volume I of this series handed you an X-ray. You learned to look past *what* an argument says and see the *shape* underneath, the skeleton that decides whether the conclusion really follows. You learned the spine that runs through all of logic: **validity is about form**. A valid argument can have false premises. A true conclusion can sit on top of a terrible argument. What makes an argument good is not that its parts are true but that its shape *guarantees* the conclusion whenever the premises hold.


And then Volume I ended on an honest confession. The tool it gave you, the logic of *categories*, the logic of "all," "some," and "no," could test a huge family of arguments, but not all of them. It could certify this:


> All humans are mortal. Socrates is human. So Socrates is mortal.


But it stood mute in front of this:


> If it rained last night, the ground is wet this morning. The ground is not wet this morning. So it did not rain last night.


Read that second argument again. It is airtight. If you accept both premises, you simply cannot escape the conclusion. Any honest thinker feels the click. And yet the machinery of categories cannot explain *why* it is airtight, because there are no categories in it. There is no "all ravens" or "some metals." There are two whole statements, "it rained last night" and "the ground is wet," lashed together by a small, ferocious word: **if**.


That word is where this book begins.


## 1.1 Two arguments, one missing tool


Let us hold the two arguments side by side and ask what is different about them.


The Socrates argument is about *terms inside* a statement. "All humans are mortal" reaches into the statement and talks about a relationship between two categories, humans and mortal things. Volume I taught you to analyze exactly this: the internal traffic of *all*, *some*, and *no* among categories. Draw the circles, check whether one must sit inside another, and you have your verdict.


The rain argument is different in kind. Look at its first premise: "If it rained last night, the ground is wet this morning." The logical work is not happening *inside* "it rained last night." That clause is treated as a single lump, true or false, we do not care about its internal grammar. The work is happening *between* two such lumps, in the joint marked by "if … then." The argument reasons about how two whole statements hang together.


Here is the move that defines this entire volume, stated as plainly as a hinge:


> Stop analyzing the *terms inside* a statement. Start analyzing how *whole statements combine*.


In Volume I, the atoms of analysis were terms: "human," "mortal," "raven." Here, the atoms are whole statements: "it rained," "the ground is wet," "the meeting is cancelled." We will treat each such statement as a single unit, a black box that is simply true or false, and we will study the joints that connect them. There are only a few joints, and they are the four small words of this book's title.


### Definition: Propositional logic


**Propositional logic** is the logic of how whole statements combine into larger statements, using a small fixed set of connecting words, and of which such combinations are valid.


In plain language, this means: we take statements as our smallest pieces (never looking inside them), we join them with a handful of connectives, and we ask which arrangements of joined statements force which conclusions. It is also called *sentential logic* (the logic of sentences) or *truth-functional logic*, a name whose reason will become clear in Chapter 3.


The word *proposition* here just means a statement that is definitely true or definitely false. "It rained last night" is a proposition. "Shut the door" is not (a command is neither true nor false). "Is it raining?" is not (a question has no truth value). "This sentence is exciting" is too vague to pin down. We will work only with statements that genuinely take a side: true or false, one or the other.


## 1.2 The four words that do the work


Almost everything in this volume is built from four ideas you already use a hundred times a day. You negate ("it is *not* raining"). You conjoin ("it is cold *and* windy"). You offer alternatives ("we take the train *or* we drive"). You make conditionals ("*if* you heat water to 100 degrees Celsius at sea level, *then* it boils"). Not, and, or, if.


These are the **connectives**: words that take statements and build bigger statements out of them. Give "not" a single statement and it hands you back its denial. Give "and" two statements and it hands you back their joint claim. The genius of the next few chapters is that this short list is *enough*, enough to capture an astonishing range of reasoning, and enough to build the first complete, mechanical test for validity that logic ever produced.


We will, soon, give each connective a precise symbol and a precise meaning. But notice already how slippery these words are in ordinary speech. Consider "or." If a menu says "soup or salad," you may pick one, not both, that is the *exclusive* sense. If a scholarship requires "a recommendation from a teacher or an employer," a candidate with both letters is hardly disqualified, that is the *inclusive* sense. Same word, two meanings. A logic that wants to be exact cannot tolerate that ambiguity; it must *choose*, and we will watch it choose. The slipperiness of ordinary "if" will turn out to be even deeper, and it will occupy us for much of the book.


### Common Misconception


A natural worry at this point: *"If we throw away the insides of statements, aren't we throwing away most of the meaning? How can ignoring what 'it rained' means tell us anything?"*


It is a fair worry, and the honest answer is that we are deliberately trading some sensitivity for enormous power. By treating "it rained" as an unanalyzed lump, we lose the ability to reason about rain, clouds, and weather. But we gain something precise in return: a complete, mechanical grip on every argument whose force depends only on *not, and, or, if*. The rain argument's validity has nothing to do with meteorology. Replace "it rained" with "the alarm was set" and "the ground is wet" with "we woke on time," and the argument is *exactly* as valid. Its strength lives entirely in the shape, in the "if … then," the "not," and the way they interlock. Propositional logic studies precisely that shape and nothing else. The cost of this trade, and the day it comes due, is the subject of our final chapter.


## 1.3 A first taste of the verdict to come


We are not yet equipped to *prove* anything, but let us trust our ears for one more moment, because the rain argument is famous and we will meet it again and again.


Its shape is this. Take two statements; call the first $P$


This pattern has a name that has survived two thousand years: **modus tollens**, "the way that denies." It says: a conditional plus the *denial of its consequent* yields the *denial of its antecedent*. If the conditional promises that $P$
Compare a sly impostor:


This one *looks* similar and *feels* almost as convincing, but it is broken. "If it rained, the ground is wet. It did not rain. So the ground is not wet." Surely you object: the ground could be wet for some *other* reason, a burst pipe, a passing street-cleaner, morning dew. The conditional only told us what rain *would* bring; it said nothing about what happens *without* rain. This broken pattern has its own old name, **denying the antecedent**, and it is a fallacy.


Here is the uncomfortable fact that should motivate everything ahead: modus tollens is valid and denying the antecedent is a fallacy, but right now we are settling the matter by *feel*. We listened, we nodded at one and frowned at the other. That is exactly the situation Volume I worked to escape, the situation where strong intuition and a confident voice can pass off a bad argument as a good one. We want a *test*. A procedure that takes any argument built from these connectives and returns a verdict, *valid* or *invalid*, with no appeal to taste, no room for a smooth talker to slip a fallacy past us.


That test exists. It is called the **truth table**, and building it correctly, row by row, is the project of Part 2. By Chapter 8 you will not *feel* that modus tollens is valid; you will *prove* it, exhaustively, and prove that denying the antecedent is not. And then something even better happens. In Part 6 you will learn a *second*, completely different way to reach the same verdicts, by *deriving* conclusions step by step, the way a mathematician proves a theorem. Two roads, built on entirely different ideas, always arriving at the same answer. That they always agree is one of the quiet marvels of the subject, and we will come to feel it as one.


### Common Misconception


*"Modus tollens and denying the antecedent both have an 'if,' a 'not,' and a 'therefore.' Isn't calling one valid and the other a fallacy just a matter of which sounds better?"*


No, and this is the whole point of having a logic at all. The two are *not* the same shape, even though they share vocabulary. Modus tollens denies the *consequent* (the "then" part) and concludes by denying the *antecedent* (the "if" part). Denying the antecedent denies the *antecedent* and concludes by denying the *consequent*. They run in opposite directions through the conditional, and that difference is not cosmetic; it is the difference between a guarantee and a guess. "Sounds better" is precisely the unreliable judge we are firing. By Chapter 8 the truth table will adjudicate this with zero appeal to how anything sounds.


## 1.4 What you are about to be able to do


Three powers wait at the end of this book, and it is worth naming them now so you know what you are climbing toward.


First, you will be able to **translate** the tangled "if," "only if," "unless," and "neither … nor" of real speech into exact symbols, a skill at once humble and treacherous (Part 3). Second, you will be able to **test** any truth-functional argument for validity with a procedure that cannot fail to give an answer (Part 4). Third, and most thrilling, you will be able to **prove**, to take premises and *derive* a conclusion line by careful line, each step licensed by a named rule, the first real taste of mathematical proof (Parts 6 and 7).


And you will meet, along the way, a genuine intellectual scandal: the logic of "if" that we are forced to adopt will declare the sentence "if the Moon is made of cheese, then $2+2=4$
Let us begin where all of it begins: with statements, and the joints that bind them.


## 1.5 Exercises


These first exercises ask only for careful listening, not yet for any machinery. The point is to train the ear that the rest of the book will replace with a procedure.


### Concept Check


**Q1.** Which of the following are *propositions* (statements with a definite truth value), and which are not? (a) "The Pacific is the largest ocean." (b) "Please close the window." (c) "Is logic hard?" (d) "Seven is less than three." (e) "Welcome aboard!"


Hint
A proposition must be the kind of thing that is either true or false. Commands, questions, and greetings are not.


**Answer:** Propositions: (a) true, (d) false. Not propositions: (b) is a request, (c) is a question, (e) is a greeting. Note that (d) is still a *proposition* even though it is false; being a statement does not require being a *true* statement. This distinction, that a statement's *being* a proposition is separate from its *being true*, is the seed of the validity-versus-truth theme from Volume I, and we will lean on it constantly.


**Q2.** In the argument "If the bridge is open, we can cross; the bridge is open; so we can cross," identify the two whole statements being combined, and the connecting word doing the logical work.


**Answer:** The two whole statements are "the bridge is open" and "we can cross." The connecting word is "if … then," forming the conditional in the first premise. The second premise simply asserts one of those whole statements ("the bridge is open"). Notice we never analyzed *inside* "the bridge is open"; we treated it as one unit. That is the propositional point of view. (This valid pattern, asserting the antecedent to get the consequent, is the partner of modus tollens; it is called *modus ponens*, and we will prove it valid in Chapter 8.)


**Q3.** Volume I's spine was "validity is about form." Restate, in your own words, why "All cats are mammals; Felix is a cat; so Felix is a mammal" and "All sharks are fish; Bruce is a shark; so Bruce is a fish" are *the same argument* from logic's point of view.


**Answer:** They share a form: "All A are B; this thing is an A; so this thing is a B." Logic certifies the *form*, so any argument of this shape is valid no matter what A and B stand for, cats or sharks, mammals or fish. The truth of the premises is a separate matter from the validity of the inference. Propositional logic will do the same thing one level up, certifying *forms built from connectives* rather than forms built from categories.


### Application Problems


**Q1.** Sort these three arguments into "feels valid" and "feels fishy," and in one sentence say what the fishy one's escape route is. (a) "If the fuse blew, the lights are off; the fuse blew; so the lights are off." (b) "If the fuse blew, the lights are off; the lights are off; so the fuse blew." (c) "If the fuse blew, the lights are off; the lights are on; so the fuse did not blow."


Hint
For (b), ask: could the lights be off for a reason other than a blown fuse?


**Answer:** Valid-feeling: (a) and (c). Fishy: (b). The escape route for (b): the lights could be off for some *other* reason (someone flipped the switch, a power cut), so "lights off" does not force "fuse blew." Pattern (a) is modus ponens (assert the antecedent, get the consequent); pattern (c) is modus tollens (deny the consequent, get the denial of the antecedent); pattern (b) is the fallacy of *affirming the consequent*, the mirror-image sibling of denying the antecedent. We are still judging by feel, but in Chapter 8 the truth table will confirm every one of these verdicts mechanically.


**Q2.** The word "or" was shown to have two senses. For each sentence, decide whether the intended "or" allows *both* options to hold at once (inclusive) or rules that out (exclusive): (a) "To enter the contest you must be a student or under 18." (b) "The restaurant gives you fries or a salad with the burger." (c) "He was born in 1990 or 1991."


**Answer:** (a) Inclusive: a 16-year-old student qualifies under both clauses and is certainly still eligible. (b) Exclusive (in normal restaurant practice): you pick one side, not both, though notice this is a fact about restaurants, not about the word "or" itself. (c) Exclusive *by the facts of the world*: a person cannot be born in two different years, so both cannot hold, even though the word "or" here is not doing the excluding. This last case is a useful warning: sometimes "both" is ruled out by reality rather than by the logic of "or," and a careful translator must notice the difference. We will face this choice head-on in Chapters 4 and 6.


### Think Deeper


**Q1.** Propositional logic gains its power by refusing to look inside statements. The Socrates argument ("All humans are mortal; Socrates is human; so Socrates is mortal") is valid, yet if we treat each line as an unanalyzed lump, $P$
**Discussion:** This is the central tension of the whole volume, and it is good to feel it now even though we cannot resolve it until Chapter 15. By treating statements as unanalyzable atoms, propositional logic becomes *blind* to any validity that depends on the internal structure of a statement. The Socrates argument is valid precisely *because* of what is inside, the recurrence of "human" and the all-relationship among categories, exactly the structure Volume I could see and this logic, on purpose, cannot. So propositional logic is not a replacement for categorical logic; it is a different lens, powerful for whole-statement combination and useless for term-internal reasoning. The missing power, the ability to look inside the atom and see "all," "some," and relations like "is taller than," is what *predicate logic* supplies, and it is the subject of Volume III. Hold this thought: the very move that gives us a complete mechanical test (Chapters 8 and 9) is the move that creates this blind spot. Power and limit are the same decision seen from two sides.


## Chapter Summary


This chapter set the stage by reopening Volume I's honest failure: the logic of categories certified the Socrates argument but could not touch the rain argument, "If it rained, the ground is wet; the ground is not wet; so it did not rain." The reason is that the rain argument's force lives not *inside* its statements but in the *connectives* joining whole statements, the small words *not, and, or, if*. So this volume makes a defining move (**Thread A**): stop analyzing terms inside statements, start analyzing how whole statements combine. We named the resulting subject **propositional logic**, fixed its raw material as whole statements that are simply true or false, and previewed its three great powers: translation, a complete test for validity, and proof.


We met our first valid form, **modus tollens**, and its fallacious look-alikes, *denying the antecedent* and *affirming the consequent*, but settled them only by ear, which is exactly the unreliable judge a logic exists to replace. The promised **truth table** (Part 2, applied in Chapter 8) will make those verdicts mechanical, and a second route, **proof** (Parts 6 and 7), will reach the same answers by a wholly different road, the agreement of the two being a marvel we flagged for later (**Thread B**). We also caught a first whiff of trouble: ordinary "or" is ambiguous, and ordinary "if" hides a scandal we will confront in Chapter 5 (**Thread C**). Finally, we noticed the price of our new power, a built-in blindness to what is inside a statement, which sets up the bridge to Volume III in our closing Chapter 15.


Next, in Chapter 2, we stop treating statements as a single undifferentiated blur and learn to see their architecture: which statements are *atomic* and which are *compound*, and how the five connectives assemble the second kind out of the first.

© Socratopia — socratopia.app← PreviousPrefaceNext →Atoms and Molecules — Statements That Combine•*For now we've only judged modus tollens and its two impostors by ear, the very unreliable judge a logic exists to replace. The truth table and proof will make these verdicts mechanical later. Next chapter we start dissecting the architecture of statements. Want to crack open the atoms and molecules together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: Atoms and Molecules — Statements That Combine


A chemist looking at a glass of water does not see an undifferentiated wetness. She sees structure: molecules of $\text{H}_2\text{O}$
Statements have the same two-level architecture, and learning to see it is the first real skill of this volume. Some statements are *atomic*: they make a single claim and have no logical parts. "It is raining" is atomic. Others are *compound*: they are built by bolting atomic statements together with connectives, and their behavior is governed entirely by how the parts are joined. "It is raining and the wind is rising" is compound, a molecule made of two atoms welded at the joint marked "and."


In Chapter 1 we resolved to study the joints rather than the atoms. To do that with any precision, we first need to see the joints clearly, name them, give each a symbol, and learn the one piece of grammar that keeps compound statements from collapsing into ambiguity: scope. That is this chapter.


## 2.1 Atomic and compound statements


Start with the distinction itself.


### Definition: Atomic and compound statements


An **atomic statement** is a statement that contains no other statement as a part and uses no logical connective; it makes one indivisible claim.


A **compound statement** is a statement built from one or more shorter statements using one or more connectives.


In plain language: an atom is a claim you cannot break into smaller claims without destroying it; a compound is a claim assembled from smaller claims by *not, and, or, if,* or *if and only if*.


Some examples, sorted:


- "The train is late." — atomic. One claim, no connective.
- "Mercury is a planet." — atomic.
- "The train is late and the platform is crowded." — compound (two atoms, joined by "and").
- "It is not raining." — compound. This one surprises people: "not" is a connective, so "it is not raining" is the negation of the atom "it is raining," hence a compound built from a single atom.
- "If the train is late, the platform is crowded." — compound (two atoms, joined by "if … then").


Notice that "compound" does not mean "long" and "atomic" does not mean "short." "The leftmost passenger in the third carriage of the 8:15 express from Leeds was asleep" is a long sentence but logically atomic: it makes one claim, with no logical connective inside it. Meanwhile "rain or shine" packs a compound into three words. Length is grammar; what we care about is *logical* structure, the presence or absence of connectives.


### Common Misconception


*"Surely 'and' inside a list, like 'Anna, Ben, and Carla came,' makes that sentence compound."*


Be careful: the "and" that matters to us is the one joining *whole statements*, not the one joining nouns. "Anna, Ben, and Carla came" can be *read* as a compound, "Anna came and Ben came and Carla came," and for logical purposes we will usually unpack it that way. But "Anna and Ben are a couple" cannot be so unpacked: "Anna is a couple and Ben is a couple" is nonsense. Here "and" joins two people into a single relationship, not two statements into a compound. The test is always: can I rewrite this as *statement-connective-statement* without distorting the meaning? If yes, it is compound; if the "and" (or "or") binds *things* rather than *claims*, it is not a logical connective at all. We translate the meaning, not the surface word.


## 2.2 Letters for atoms


Since we refuse to look inside atomic statements, we may as well replace each one with a single capital letter, a name that stands for the whole lump. This is exactly what Volume I did for terms; we now do it for whole statements.


We will use capital letters $P, Q, R, S, \dots$


A key sign of trustworthy logical work is a **legend** (also called a *translation key* or *dictionary*) that states exactly which atom each letter stands for. Sloppy work skips the legend and then quietly lets $P$
One subtlety worth flagging now: a statement letter stands for an *atom*. If a clause is itself compound, give its *parts* letters, not the whole clause one letter. "It is raining and cold" should become two atoms $P$
## 2.3 The five connectives, each from a real claim


Here are the five connectives of propositional logic. Following Volume I's notation exactly, and adding no sixth symbol ever, they are written **¬ ∧ ∨ → ↔**. We meet each from a sentence first, then name the symbol. Their precise truth tables wait for Chapter 4; here we want only the idea each one captures and the symbol it wears.


**Negation: ¬ ("not").** From the claim "the bridge is open" we build its denial, "the bridge is *not* open." Negation takes one statement and flips it to the opposite claim. We write $\lnot P$
**Conjunction: ∧ ("and").** From "the bridge is open" and "the river is calm" we build the joint claim "the bridge is open *and* the river is calm." Conjunction asserts *both* parts at once. We write $P \land Q$
**Disjunction: ∨ ("or").** From "we take the train" and "we drive" we build "we take the train *or* we drive." Disjunction offers alternatives. We write $P \lor Q$
**The conditional: → ("if … then").** From "it rained" and "the ground is wet" we build "*if* it rained, *then* the ground is wet." The conditional makes one claim *conditional* on another. We write $P \to Q$
**The biconditional: ↔ ("if and only if").** From "the light is on" and "the switch is up" we build "the light is on *if and only if* the switch is up," the claim that the two stand or fall *together*. We write $P \leftrightarrow Q$
### Definition: The five connectives


| Symbol | Name | English | Arity | Reads as |
|---|---|---|---|---|
| ¬ | negation | not | one statement |
| ∧ | conjunction | and (also but, yet, although) | two statements |
| ∨ | disjunction | or (inclusive) | two statements |
| → | conditional | if … then | two statements |
| ↔ | biconditional | if and only if | two statements |


These five are the entire toolkit. Remarkably, nothing else is needed: every truth-functional connection English can express turns out to be expressible with just these (and in fact with even fewer, a curiosity we touch in Chapter 10). For now, treat the table above as the alphabet of the rest of the book.


## 2.4 Building compounds, and the main connective


Once we can negate and join, we can build compounds of compounds, and statements grow like sentences nesting inside sentences. From the atoms $P$
$(P \to Q) \land (Q \to R)$← PreviousThe Argument the Syllogism Couldn't TouchNext →Truth-Functionality — When the Whole Is Fixed by the Parts•*We've named all five connectives but pinned down none of their exact meanings, and we've vowed never to add a sixth symbol. Next chapter brings the single idea that makes this logic mechanical: truth-functionality, where a whole's value is fixed by its parts. Want to go meet it together?

Download FreeSocratopia · No reading required · No language barrier

---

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

---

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

---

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

---

# Chapter 6: Saying It in Symbols I — And, Or, Not, and the Traps


Up to now we have handed you the symbols already half-translated. "If it rained then the ground is wet" arrived neatly as $P \to Q$
Translation is humble work and treacherous work at the same time. Humble, because the connectives are few and the moves are mechanical once you see them. Treacherous, because English is a slippery instrument: the same word can wear two logical hats ("or"), different words can wear the same hat ("but," "yet," and "although" are all $\land$
The governing principle throughout is simple to state and demanding to honor:


> Translate the **claim**, not the **words**. Ask what truth conditions the sentence actually has, then find the symbols with those truth conditions. The surface vocabulary is a clue, not a command.


## 6.1 A working vocabulary


Here is a first dictionary from English signals to connectives. It is a starting point, not a lookup table to apply blindly; §6.2 onward shows where each entry needs judgment.


| English signals | Connective | Note |
|---|---|---|
| not, it is not the case that, fails to, is not | $\lnot$
watch scope: what exactly is negated? |
| and, but, yet, although, while, moreover, still, however | $\land$
all assert *both* halves; the differences are tone |
| or, either … or, unless (Ch 7) | $\lor$
inclusive by default; decide if "both" is excluded |
| if … then, provided that, given that, in case | $\to$
antecedent first, even when English puts it second |
| only if (Ch 7) | $\to$
reverses direction, a notorious trap |
| if and only if, iff, exactly when, just in case | $\leftrightarrow$
both directions at once |
| neither … nor | $\lnot(\cdot \lor \cdot)$
"not either," handled below |


Two rows (the conditional cases "only if" and "unless") are deferred to Chapter 7 because they are subtle enough to deserve their own treatment. This chapter earns the other rows.


## 6.2 Conjunction wears many words


The easy half first. Any word that asserts *both* of two statements is a conjunction, whatever its emotional coloring. "It is cold **and** windy," "it is cold **but** sunny," "it is cold, **yet** she went out," "**although** it is cold, the market is open", every one of these claims *both* halves, and every one translates with $\land$
This is the Chapter 3 bargain again, applied to translation: we deliberately lose the contrastive shading because validity does not depend on it. A reader who feels that "but" means *more* than "and" is right about English and right to set that surplus aside here.


One caution, carried over from Chapter 2: make sure the "and" joins *statements*, not *things*. "Salt and pepper are on the table" is best read as the conjunction "salt is on the table and pepper is on the table," fine. But "lines $L$
## 6.3 Negation and the discipline of scope


Negation looks like the simplest connective, just "not", and it causes more translation errors than any other, all of them errors of *scope*: getting right *what* the "not" governs.


Consider "The package did not arrive on time." With $A$
$\lnot(D \land O),$← PreviousThe Strange Honesty of "If" — The Material ConditionalNext →Saying It in Symbols II — Only If, Unless, Necessary and Sufficient•*That six-step worked translation braids several traps into one sentence, and we could walk it together to feel each move. The hardest reversals, only if and unless, are waiting in the next chapter, so this is good warmup.

Download FreeSocratopia · No reading required · No language barrier

---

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

---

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

---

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

---

# Chapter 10: Same Table, Different Face — Logical Equivalence


Two statements can look entirely different and yet make exactly the same claim. "It is not the case that the train is both late and crowded" and "the train is not late, or it is not crowded" share not a single connective in the same place, yet they are true in precisely the same situations, you verified as much, in passing, in Chapter 6. When two formulas agree row for row across the whole truth table, logic regards them as *equivalent*: interchangeable, two faces of one underlying claim.


This chapter studies equivalence systematically, because it is the engine of *restructuring*. Once you know that $P \to Q$
This is the last of the semantic chapters. After it, Part 6 turns to an entirely different way of establishing logical facts, *proof*, and equivalence will be one of the first things we prove there by the new method (Thread B).


## 10.1 What equivalence is


### Definition: Logical equivalence


Two formulas $\varphi$
Equivalently (and this is the link forged in Chapter 9): $\varphi \equiv \psi$
A word on the symbols, because they are easy to blur. The biconditional $\leftrightarrow$
The payoff of equivalence is **substitution**: if $\varphi \equiv \psi$
## 10.2 The named equivalences, each verified


Here are the workhorse equivalences. We prove each by table (or cite the table already built), because a "verified, not recalled" discipline is the soul of this subject and an asserted equivalence is worth nothing.


**Double negation: $\lnot\lnot P \equiv P$


||
|---|
| T | F | T |
| F | T | F |


The $\lnot\lnot P$
**De Morgan's laws: $\lnot(P \land Q) \equiv \lnot P \lor \lnot Q$ We built both tables in Chapter 6. In brief, $\lnot(P \land Q)$
**Conditional as disjunction: $P \to Q \equiv \lnot P \lor Q$ Verified in Chapter 4 (§4.5): both have the column T, F, T, T. This is the bridge between the conditional and the other connectives, and it makes vivid *why* the false-antecedent rows are true (when $P$
> **The negation of "if $P$


To deny a conditional is to assert its antecedent and deny its consequent, exactly the one situation that breaks it (Chapter 5). "It is *false* that if you pay, you get the goods" means "you paid *and* did not get the goods." This is a frequent stumbling point, and now you can derive it rather than memorize it.


**Distribution: $P \land (Q \lor R) \equiv (P \land Q) \lor (P \land R)$ (and the dual $P \lor (Q \land R) \equiv (P \lor Q) \land (P \lor R)$
||
|---|
| T | T | T | T | T | T | T | T |
| T | T | F | T | T | T | F | T |
| T | F | T | T | T | F | T | T |
| T | F | F | F | F | F | F | F |
| F | T | T | T | F | F | F | F |
| F | T | F | T | F | F | F | F |
| F | F | T | T | F | F | F | F |
| F | F | F | F | F | F | F | F |


The two columns of interest, $P \land (Q \lor R)$
**Commutativity and associativity** round out the toolkit, and are immediate from the tables: $P \land Q \equiv Q \land P$
## 10.3 The dangerous trio: original, converse, inverse, contrapositive


Now the most important warning in the chapter, the one that prevents more fallacies than any other single fact. Given a conditional $P \to Q$
### Definition: Converse, inverse, contrapositive


For a conditional $P \to Q$


The single fact you must hold onto: **a conditional is equivalent to its contrapositive, and to nothing else among the three.** $P \to Q \equiv \lnot Q \to \lnot P$
||
|---|
| T | T | T | T | T | T |
| T | F | F | T | T | F |
| F | T | T | F | F | T |
| F | F | T | T | T | T |


Read the four columns. The **original** $P \to Q$
The contrapositive equivalence is enormously useful: to prove "if $P$
### Common Misconception


*"If 'if $P$


The converse $Q \to P$
## 10.4 Using equivalences to restructure


Equivalences are not museum pieces; they let you *transform* a statement into a more convenient but logically identical form. Watch a tangled formula simplify by a chain of equivalence-substitutions, each step licensed by a named law. Simplify the negation of a conditional inside a larger claim:


$\lnot(P \to Q) \lor R.$← PreviousTautology, Contradiction, and the Two SurprisesNext →Deriving, Not Checking — Natural Deduction Begins•*A conditional is equivalent to its contrapositive but to neither its converse nor its inverse, and a single four-column table settles it; we can verify it together. This is the last semantic chapter before Part 6 turns to the wholly different world of proof.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: Deriving, Not Checking — Natural Deduction Begins


Everything so far has tested validity by *looking*: build the truth table, scan for a counterexample row, report the verdict. The method is complete and authoritative (Chapter 8), and it will forever remain our definition of what validity *means*. But it has the flaw we flagged at the end of Chapter 8: it does not scale. An argument with ten distinct atoms needs 1024 rows; one with twenty needs over a million. Worse, the truth table tells you *that* an argument is valid without showing you *why*, without tracing the thread of reasoning that carries you from premises to conclusion. It checks; it does not explain.


This chapter opens a second, completely different route to validity: **proof**. Instead of enumerating every situation, we will *derive* the conclusion from the premises by a chain of small, individually obvious steps, each licensed by a named **rule of inference**, the way a mathematician proves a theorem. A good proof of a twenty-atom argument might run six lines, never building a single row. And proofs do what tables cannot: they exhibit the *reasoning*, the actual path from "if $P$
We are now firmly in the world of **syntax**, of symbol-manipulation according to rules, as opposed to the **semantics** of truth values we have lived in until now. The great promise (Thread B) is that these two worlds agree: every argument provable by the rules is valid by the tables, and every argument valid by the tables is provable by the rules. This chapter starts building the rules; Chapters 12 through 14 finish them; and along the way you will watch proof after proof reproduce verdicts the table already gave, the agreement made visible.


## 11.1 Two routes, and a little history


The idea of reducing reasoning to mechanical rules is old in ambition and young in execution. **George Boole**, in *An Investigation of the Laws of Thought* (1854), showed that logical reasoning could be cast as a kind of *algebra*, the connectives behaving like operations with laws (distribution, De Morgan) much like arithmetic, which is exactly the algebraic flavor we met in Chapter 10. Boole is rightly called a founder of symbolic logic. But Boole's system was an algebra of *classes and truth values*, closer to our semantic side. The decisive step toward *proof* as we will practice it came with **Gottlob Frege**, whose *Begriffsschrift* ("concept-script," 1879) built the first thoroughgoing formal system in which conclusions are *derived* from axioms by explicit rules, the ancestor of every proof system since.


The particular style we will use, **natural deduction**, was designed later still, in the 1930s, with a specific goal: to make the formal rules *mirror the moves of ordinary reasoning* as closely as possible, so that proof feels less like algebra and more like careful thinking written down. That is why we choose it. Each rule will correspond to something you already do when you reason, and the rule "→-elimination" will turn out to be nothing but modus ponens, the very first inference we trusted back in Chapter 1. (We choose natural deduction also for a forward-looking reason: Volume III extends *these same rules* to handle "all" and "some," so the system you learn here is the foundation of the predicate logic to come.)


### Definition: The syntactic turnstile


We write $\Gamma \vdash C$
Keep the two turnstiles distinct in your mind. $\Gamma \models C$
## 11.2 The shape of a proof


A natural-deduction proof is a numbered list of formulas. Each line holds one formula and a **justification** saying how that formula got there, either "it is a premise" or "it follows from earlier lines by such-and-such rule." A proof is correct when *every* line is properly justified and the last line is the desired conclusion.


Here is the format, shown on the simplest possible derivation, from the premise $P \land Q$

```
1. P ∧ Q     Premise
2. Q         ∧-Elim, 1
```


Line 1 is a premise (justified "Premise"). Line 2 is $Q$
Three conventions govern every proof in this book:


- **Cite by line number.** Every rule application names the exact earlier line(s) it uses ("∧-Elim, 1" means "apply ∧-Elimination to line 1"). This makes proofs checkable: anyone (including the Socratopia companion) can verify each line against the cited ones and the stated rule.
- **Use only what is available.** A line may cite only earlier lines that are *in force* at that point. For the flat proofs of this chapter every earlier line is available; once we introduce *assumptions and subproofs* (Chapter 12 onward), availability becomes the central discipline, and a vertical **scope bar** will mark which lines are in force where. We flag it now so the idea is not a surprise.


## 11.3 The first rules: conjunction, the conditional, disjunction-introduction


Natural-deduction rules come in pairs: an **introduction** rule that *builds* a connective (puts it into a formula) and an **elimination** rule that *uses* a connective (takes it apart). We meet four rules now, enough to do real work, and the rest follow in Chapters 12 through 14.


### Definition: Conjunction rules


**∧-Introduction (∧-Intro):** from $\varphi$
**∧-Elimination (∧-Elim):** from $\varphi \land \psi$
These say exactly what conjunction *means*, mirrored as moves. To *establish* "both," establish each and put them together (∧-Intro). To *use* "both," help yourself to either part (∧-Elim). Each matches a truth-table fact you verified: ∧-Intro is sound because $\varphi \land \psi$
### Definition: Conditional elimination (modus ponens)


**→-Elimination (→-Elim), a.k.a. modus ponens:** from $\varphi \to \psi$
This *is* modus ponens, now a formal rule. It "eliminates" the arrow: given the conditional and its antecedent, you detach the consequent. Its soundness is precisely the validity of modus ponens, certified by table in Chapter 8. (The *introduction* rule for $\to$
### Definition: Disjunction introduction


**∨-Introduction (∨-Intro):** from $\varphi$
This one surprises people: from $P$
## 11.4 Worked proofs


Let us put the rules to work. The skill of *constructing* a proof, deciding which rule to apply when, is learned by doing, so we walk several examples with the reasoning shown.


**Example 1: $\{P \land Q\} \vdash Q \land P$ (conjunction commutes, by derivation rather than table).


```
1. P ∧ Q     Premise
2. P         ∧-Elim, 1
3. Q         ∧-Elim, 1
4. Q ∧ P     ∧-Intro, 3, 2
```


Reasoning: the premise gives both $P$
**Example 2: $\{P \to Q,\ Q \to R,\ P\} \vdash R$ (a chain, by two modus ponens steps).


```
1. P → Q     Premise
2. Q → R     Premise
3. P         Premise
4. Q         →-Elim, 1, 3
5. R         →-Elim, 2, 4
```


Reasoning: from the conditional $P \to Q$
**Example 3: $\{P \to Q,\ P \to R,\ P\} \vdash Q \land R$ (combine two conditionals and conjoin).


```
1. P → Q     Premise
2. P → R     Premise
3. P         Premise
4. Q         →-Elim, 1, 3
5. R         →-Elim, 2, 4
6. Q ∧ R     ∧-Intro, 4, 5
```


Reasoning: $P$
**Example 4: $\{P\} \vdash P \lor Q$ (the humble ∨-Intro).


```
1. P         Premise
2. P ∨ Q     ∨-Intro, 1
```


Reasoning: having $P$
**Example 5: $\{P \land Q,\ P \to R\} \vdash R \lor S$ (a small synthesis).


```
1. P ∧ Q     Premise
2. P → R     Premise
3. P         ∧-Elim, 1
4. R         →-Elim, 2, 3
5. R ∨ S     ∨-Intro, 4
```


Reasoning: dig $P$
### Common Misconception


*"∨-Introduction lets me infer $P \lor Q$


∨-Introduction is sound and adds no falsehood, because it only ever *weakens* a claim you already have. If $P$
## 11.5 What we can and cannot yet prove


With four rules (plus reiteration) we can already derive a good range of conclusions, anything reachable by extracting conjuncts, firing modus ponens along chains, building conjunctions, and weakening to disjunctions. But notice what is conspicuously missing. We cannot yet *build* a conditional: there is no way, with these rules, to prove a goal of the form $\varphi \to \psi$
These gaps are not oversights; they are the agenda. The missing rules all involve **assumptions**, temporarily supposing something, reasoning under the supposition, and then *discharging* it, and assumptions are powerful enough, and subtle enough about scope, to deserve careful treatment. Chapter 12 introduces the disjunction-elimination and negation rules (which use assumptions in a contained way), and Chapters 13 and 14 build the full machinery of conditional proof and reductio. By Chapter 14 you will be able to prove *every* valid argument over our connectives, the completeness half of Thread B, including tautologies like $P \lor \lnot P$
For now, consolidate the four rules and the proof format. The habit to build is mechanical care: cite every line, apply each rule exactly as stated, never use a formula you have not derived. Proof is a discipline before it is an art, and the discipline, like the row-by-row checking of truth tables, is what keeps it honest.


## 11.6 Exercises


In these exercises, write each proof as a numbered list with full justifications (rule name and cited line numbers), exactly as in the worked examples. Use only the rules introduced so far: Premise, Reiteration, ∧-Intro, ∧-Elim, →-Elim (modus ponens), ∨-Intro.


### Concept Check


**Q1.** Name the rule that justifies each step. From premises $A \land B$
**Answer:** Line 3 ($A$
**Q2.** Explain why $\{P \land Q\} \vdash P$
**Answer:** $\{P \land Q\} \vdash P$
**Q3.** Write a two-line proof of $\{P\} \vdash Q \lor P$
**Answer:**


```
1. P         Premise
2. Q ∨ P     ∨-Intro, 1
```


∨-Intro permits adding the new disjunct on *either* side: from $\varphi$
### Application Problems


**Q1.** Prove $\{P \to Q,\ Q \to R,\ R \to S,\ P\} \vdash S$

Hint
Fire modus ponens repeatedly: $P$

**Answer:**


```
1. P → Q     Premise
2. Q → R     Premise
3. R → S     Premise
4. P         Premise
5. Q         →-Elim, 1, 4
6. R         →-Elim, 2, 5
7. S         →-Elim, 3, 6
```


Each new line detaches the next consequent by modus ponens, marching $P \rightsquigarrow Q \rightsquigarrow R \rightsquigarrow S$
**Q2.** Prove $\{A \to B,\ A \to C,\ A \land D\} \vdash B \land C$

Hint
First extract $A$

**Answer:**


```
1. A → B     Premise
2. A → C     Premise
3. A ∧ D     Premise
4. A         ∧-Elim, 3
5. B         →-Elim, 1, 4
6. C         →-Elim, 2, 4
7. B ∧ C     ∧-Intro, 5, 6
```


We dig $A$
**Q3.** Prove $\{(P \land Q) \to R,\ P,\ Q\} \vdash R \lor S$

Hint
You have $P$

**Answer:**


```
1. (P ∧ Q) → R     Premise
2. P               Premise
3. Q               Premise
4. P ∧ Q           ∧-Intro, 2, 3
5. R               →-Elim, 1, 4
6. R ∨ S           ∨-Intro, 5
```


The key move is line 4: the conditional's antecedent is the compound $P \land Q$
### Think Deeper


**Q1.** Compare proof and truth table as methods for establishing validity. For the chain $\{P \to Q,\ Q \to R,\ R \to S,\ P\} \vdash S$
**Discussion:** This is the practical heart of Thread B, and the honest answer is that the two methods have *complementary virtues*, which is exactly why a mature logic keeps both. The **truth table** offers *guaranteed termination and a verdict either way*: it is a *decision procedure* (Chapter 8), so for any argument over our connectives you can, in principle, crank the handle and get "valid" or "invalid" with no cleverness required, and when the answer is "invalid" it hands you the explicit countermodel. Its costs are the $2^n$
## Chapter Summary


This chapter opened the second great route to validity: **natural-deduction proof**, deriving a conclusion from premises by a chain of named **rules of inference**, in contrast to the truth table's exhaustive *checking*. Proof is *syntactic* (symbol-manipulation by rules) where the table is *semantic* (truth values), and we introduced the **syntactic turnstile** $\Gamma \vdash C$
We fixed the **proof format** (numbered lines, each justified by rule and cited line numbers; conclusion last; use only available lines, with the *scope* discipline flagged for Chapter 12) and introduced four working rules, each an introduction/elimination pair or half of one: **∧-Intro** and **∧-Elim** (build and use "both"), **→-Elim / modus ponens** (detach a consequent, the rule we trusted since Chapter 1), and **∨-Intro** (weaken to a disjunction, sound because it only gives information away). Five worked proofs drilled the rhythm, *eliminate to expose the pieces, introduce to build the goal*, and reproduced by *rules* facts (like commutativity) earlier proven by *table*. We carefully marked the **gaps**: with these rules we can build conditionals and disjunctions but not yet *prove* a conditional goal, *use* a disjunction, or handle *negation*, all of which require **assumptions**, the agenda of the next three chapters.


Chapter 12 takes the first step into assumptions with the two most demanding rules of the basic toolkit: **∨-elimination** (reasoning by cases, the most-botched rule in logic) and **¬-introduction** with **explosion** (proving negations and wielding contradiction), and it derives the workhorse rules **modus tollens** and **disjunctive syllogism** from them, shown once, as *derived* rules rather than new primitives.

© Socratopia — socratopia.app← PreviousSame Table, Different Face — Logical EquivalenceNext →The Tricky Rules — Disjunction, Negation, and Explosion•*We now hold four rules, enough to pull conjunctions apart, detach a consequent, and weaken to a disjunction. But three big powers are still missing, all needing assumptions: building a conditional, using a disjunction, handling negation. Chapter 12 steps through that door. Want to walk into it together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: The Tricky Rules — Disjunction, Negation, and Explosion


Chapter 11 gave us rules that never required us to *suppose* anything; every line was either a premise or an immediate consequence of earlier lines. This chapter crosses a threshold. To *use* a disjunction and to *prove* a negation, we must learn to reason **under an assumption**: temporarily grant ourselves a formula we have not proved, see what follows, and then *discharge* the assumption, closing it off so that what we conclude no longer depends on it.


Assumptions are the most powerful idea in proof and the most error-prone, and the errors are almost always errors of **scope**: losing track of which lines are still "live" and which belong to an assumption that has been closed. So this chapter introduces, alongside the new rules, a *visible* discipline for scope, a vertical bar that marks exactly where an assumption opens and where it closes, so that the single deadliest mistake in natural deduction, reaching into a closed subproof, becomes something you can *see* and avoid.


Three new rules arrive: **∨-elimination** (reasoning by cases, the most-botched rule in all of logic), **¬-introduction** (proving a negation by deriving a contradiction from its opposite), and the contradiction machinery **⊥-introduction** and **explosion**. With them we will *derive*, once and for all, two workhorse rules you already know semantically, **modus tollens** and **disjunctive syllogism**, as *derived* rules rather than new primitives. One rule we deliberately do *not* get yet, double-negation *elimination*, and saying precisely why it must wait for Chapter 14 is itself one of the chapter's lessons.


## 12.1 Subproofs and the visible scope bar


An **assumption** is a formula we write down not because we have proved it but because we want to explore *what would follow if it were true*. The lines reasoned out under an assumption form a **subproof**, and everything in a subproof is *provisional*: it holds only *given* the assumption. When we are done exploring, we **discharge** the assumption, drawing a conclusion that no longer depends on it, and the subproof *closes*.


We mark a subproof with a vertical **scope bar** `│` running down its left side and an indentation, and we label the first line "Assumption." Here is the shape, schematically:


```
1.   φ              Premise
2. │ ψ              Assumption
3. │ ...            (lines derived using ψ and anything above)
4. │ χ              (the last line under the assumption)
5.   ...            (a conclusion that DISCHARGES ψ, citing lines 2–4)
```


Two rules of *availability* govern subproofs, and they are the entire discipline:


- **Inside a subproof, you may cite any earlier available line, including lines outside (above) the subproof.** Premises and previously derived outer lines remain usable inside; the assumption merely *adds* a provisional formula.
- **Once a subproof is closed (discharged), its internal lines are SEALED.** No later line, outside the subproof, may ever cite a line that lived inside it. The only thing that "escapes" a subproof is the single conclusion drawn by the discharging rule.


That second rule is the cardinal law, and the scope bar exists to enforce it visually: a line outside the bar may *never* cite a line inside a *closed* bar. Reaching across a closed bar is **the single most common natural-deduction error**, and it is fatal because it would let a conclusion secretly depend on an assumption that was supposed to be discharged. With the bar drawn, the error is obvious, the cited line sits inside a bar that has already ended, so we can catch it by inspection. Every proof in this book that uses assumptions draws the bar and annotates the discharge with the subproof's line range.


## 12.2 Disjunction elimination: reasoning by cases


We can build disjunctions (∨-Intro, Chapter 11) but cannot yet *use* one. How do you reason from "$\varphi$
### Definition: Disjunction elimination (∨-Elim, proof by cases)


From a disjunction $\varphi \lor \psi$
This is structurally a *double* assumption-and-discharge: two subproofs, each opened by one disjunct and each required to reach the *same* conclusion $\chi$
**Worked example: $\{P \lor Q,\ P \to R,\ Q \to R\} \vdash R$ (the conclusion follows in either case).


```
1.   P ∨ Q     Premise
2.   P → R     Premise
3.   Q → R     Premise
4. │ P         Assumption (case 1)
5. │ R         →-Elim, 2, 4
6. │ Q         Assumption (case 2)
7. │ R         →-Elim, 3, 6
8.   R         ∨-Elim, 1, 4–5, 6–7
```


Read it carefully. Lines 4–5 are the first case: *assume* $P$
## 12.3 Negation and contradiction


To handle negation in proofs we need a way to *build* a `⊥` (a contradiction, "absurdity") and a way to turn a derived contradiction into a negation.


### Definition: Contradiction rules


**⊥-Introduction (⊥-Intro):** from $\varphi$
**⊥-Elimination (⊥-Elim), a.k.a. explosion / ex falso:** from $\bot$
The symbol `⊥` stands for a canonical contradiction, a formula that is false in every row. ⊥-Intro says: if you have managed to derive both $\varphi$
### Definition: Negation introduction (¬-Intro)


From a subproof that **assumes $\varphi$, infer $\lnot\varphi$
This captures exactly how we *prove a negation* in ordinary reasoning: to show "not $\varphi$
**Worked example: $\{P \to Q,\ P \to \lnot Q\} \vdash \lnot P$ (if $P$

```
1.   P → Q       Premise
2.   P → ¬Q      Premise
3. │ P           Assumption (for ¬-Intro)
4. │ Q           →-Elim, 1, 3
5. │ ¬Q          →-Elim, 2, 3
6. │ ⊥           ⊥-Intro, 4, 5
7.   ¬P          ¬-Intro, 3–6
```


We *assume* $P$
## 12.4 Two derived rules, earned once


Many real proofs lean on **modus tollens** and **disjunctive syllogism**. We met both semantically (Chapters 8 and 9) and could *add* them as primitive rules, but that would be cheating: a lean rule set is more trustworthy (the same restraint that held us to five connectives and no sixth in Chapter 2), and a rule we can *derive* should be derived, shown valid once from the primitives, and thereafter used as a labor-saving shorthand. So we earn them.


### Modus tollens as a derived rule


**Modus tollens (MT):** from $\varphi \to \psi$

```
1.   φ → ψ       Premise
2.   ¬ψ          Premise
3. │ φ           Assumption (for ¬-Intro)
4. │ ψ           →-Elim, 1, 3
5. │ ⊥           ⊥-Intro, 4, 2
6.   ¬φ          ¬-Intro, 3–5
```


Assume $\varphi$
### Disjunctive syllogism as a derived rule


**Disjunctive syllogism (DS):** from $\varphi \lor \psi$

```
1.   φ ∨ ψ       Premise
2.   ¬φ          Premise
3. │ φ           Assumption (case 1)
4. │ ⊥           ⊥-Intro, 3, 2
5. │ ψ           ⊥-Elim, 4
6. │ ψ           Assumption (case 2)
7. │ ψ           Reit, 6
8.   ψ           ∨-Elim, 1, 3–5, 6–7
```


Reason by cases on the disjunction. *Case 1*: assume $\varphi$
### Double negation: introduction yes, elimination not yet


One more derived result, and a crucial *non*-result. We *can* derive double-negation **introduction**:


**$\{φ\} \vdash \lnot\lnot φ$ (from $\varphi$

```
1.   φ           Premise
2. │ ¬φ          Assumption (for ¬-Intro)
3. │ ⊥           ⊥-Intro, 1, 2
4.   ¬¬φ         ¬-Intro, 2–3
```


Assume $\lnot\varphi$
But double-negation **elimination**, from $\lnot\lnot\varphi$
### Common Misconception


*"¬-Introduction is 'proof by contradiction,' and proof by contradiction can prove anything you want, so I can assume the opposite of any goal, find a contradiction, and conclude the goal."*


This conflates two different rules and over-claims for both, exactly the confusion Chapter 14 exists to prevent. The rule we have, **¬-Intro**, only concludes a *negation*: you assume $\varphi$
## 12.5 Where we stand


We can now build and *use* conjunctions, disjunctions, and (via modus ponens) conditionals, prove negations, and wield contradiction and explosion. Our rule set has grown to: Premise, Reiteration, ∧-Intro/Elim, →-Elim, ∨-Intro/Elim, ¬-Intro, ⊥-Intro, ⊥-Elim, plus the derived MT, DS, and double-negation introduction. The scope bar keeps assumptions honest.


Two large powers remain. We still cannot *prove a conditional goal* $\varphi \to \psi$
## 12.6 Exercises


Write each proof with full justifications, drawing the scope bar `│` and labeling assumptions. Available rules: all of Chapter 11, plus ∨-Elim, ¬-Intro, ⊥-Intro, ⊥-Elim, and the derived MT and DS.


### Concept Check


**Q1.** In the ∨-Elim proof of §12.2, why must *both* case-subproofs reach the *same* conclusion $R$
**Answer:** ∨-Elim concludes $\chi$
**Q2.** State the difference between ¬-Introduction and "classical reductio" (previewed for Chapter 14), and explain why ¬-Intro alone cannot prove $\{\lnot\lnot P\} \vdash P$
**Answer:** **¬-Intro** concludes a *negation*: assume $\varphi$
**Q3.** Identify the scope error: a proof assumes $P$
**Answer:** Line 8 cites line 5, but line 5 lives *inside* a subproof that was *closed* at line 6. The **availability / scope law** is violated: once a subproof is discharged, its internal lines are sealed and may not be cited from outside. The only thing that escaped the subproof is the formula produced by the discharging rule on line 6, not the internal line 5. Reaching across a closed scope bar like this is the cardinal natural-deduction error, and the visible bar makes it catchable: line 5 sits inside a bar that ended at line 6, so a line-8 citation of it is illegal on sight.


### Application Problems


**Q1.** Prove $\{P \lor Q,\ \lnot P\} \vdash Q$

Hint
Two cases. In the $P$

**Answer:**


```
1.   P ∨ Q     Premise
2.   ¬P        Premise
3. │ P         Assumption (case 1)
4. │ ⊥         ⊥-Intro, 3, 2
5. │ Q         ⊥-Elim, 4
6. │ Q         Assumption (case 2)
7. │ Q         Reit, 6
8.   Q         ∨-Elim, 1, 3–5, 6–7
```


Case 1: the assumption $P$
**Q2.** Prove $\{P \to Q,\ \lnot Q\} \vdash \lnot P$

Hint
Assume $P$

**Answer:**


```
1.   P → Q     Premise
2.   ¬Q        Premise
3. │ P         Assumption (for ¬-Intro)
4. │ Q         →-Elim, 1, 3
5. │ ⊥         ⊥-Intro, 4, 2
6.   ¬P        ¬-Intro, 3–5
```


Assume $P$
**Q3.** Prove $\{P \lor Q,\ P \to R,\ Q \to S\} \vdash R \lor S$

Hint
In the $P$

**Answer:**


```
1.   P ∨ Q     Premise
2.   P → R     Premise
3.   Q → S     Premise
4. │ P         Assumption (case 1)
5. │ R         →-Elim, 2, 4
6. │ R ∨ S     ∨-Intro, 5
7. │ Q         Assumption (case 2)
8. │ S         →-Elim, 3, 7
9. │ R ∨ S     ∨-Intro, 8
10.  R ∨ S     ∨-Elim, 1, 4–6, 7–9
```


The crucial discipline is making *both* branches terminate on the identical formula $R \lor S$
**Q4.** Prove $\{A \to L,\ L \to W,\ \lnot W\} \vdash \lnot A$

Hint
Work backward along the chain with modus tollens. From $L \to W$

**Answer:**


```
1. A → L     Premise
2. L → W     Premise
3. ¬W        Premise
4. ¬L        MT, 2, 3
5. ¬A        MT, 1, 4
```


The proof is exactly "chaining the conditionals and applying modus tollens," as Chapter 8 promised. From $L \to W$
### Think Deeper


**Q1.** We *derived* modus tollens and disjunctive syllogism rather than adding them as primitive rules, even though both are valid and frequently used. What is the value of keeping the primitive rule set small and deriving the convenient rules from it? Consider both what is gained for *trust* in the system and what is gained for *understanding* the rules themselves. Then reflect on the opposite cost: why do we nonetheless *use* the derived rules as shorthands rather than re-deriving them every time?


**Discussion:** Keeping the primitive set small serves both trust and understanding, and the tension with convenience is resolved by the very idea of a "derived rule." For **trust**: every primitive rule is something we must *justify from outside* (ultimately by soundness against the truth tables), and every primitive is a potential point of failure, a rule stated slightly wrong, or applied in a case it does not cover, corrupts every proof using it. A *lean* set of primitives means fewer such points of failure and a smaller, more scrutinizable foundation; when Volume III proves the system *sound* (every provable argument is valid) and *complete* (every valid argument is provable), it must check each primitive rule, and the fewer there are, the more tractable and reliable that metatheory is. A bloated set with modus tollens, disjunctive syllogism, double-negation, contraposition, and a dozen others all as primitives would be harder to verify and would obscure which rules are truly *fundamental*. For **understanding**: deriving modus tollens *shows you what it really is*, "assume the antecedent, reach a contradiction with the denied consequent, discharge", revealing that MT is contraposition-by-contradiction, built from negation-introduction and modus ponens. Deriving disjunctive syllogism *exposes its hidden dependence on explosion*, the surprising fact that "rule out one disjunct, affirm the other" secretly relies on *ex falso*. These insights are invisible if MT and DS are just opaque primitives; derivation makes the *architecture* of the rules visible, showing how the convenient rules are assembled from the fundamental ones. But, and here is the resolution of the tension, once a rule is *derived*, we have a *theorem* that it always works, so we may safely use it as a **shorthand** without re-deriving it each time, exactly as a mathematician proves a lemma once and then cites it freely. The derived rule is not a *new* assumption about the world; it is a *certified abbreviation* for a fixed pattern of primitive steps, guaranteed by the one-time derivation to be safe. So we get both virtues: the foundation stays small and trustworthy (only the primitives are assumed), while practice stays efficient (derived rules abbreviate common patterns). This is the same economy that runs through all of mathematics, a minimal axiomatic base plus a growing library of proved lemmas, and natural deduction embodies it: prove it once from the primitives, then use it forever as a labor-saving step whose safety you have already established.


## Chapter Summary


This chapter crossed into reasoning **under assumptions**, introducing the **subproof** with its visible **scope bar** `│` and the cardinal **availability law**: inside a subproof you may cite outer lines, but once a subproof is *discharged*, its internal lines are *sealed* and may never be cited from outside, reaching across a closed bar is the deadliest and most common error, now catchable on sight. We added three primitive rules. **∨-Elimination** (proof by cases) discharges two subproofs, one per disjunct, *both* reaching the *same* conclusion. **¬-Introduction** proves a negation $\lnot\varphi$
With these we **earned two derived rules**, deriving each once from the primitives rather than assuming it: **modus tollens** ($\{φ \to ψ, \lnot ψ\} \vdash \lnot φ$
Two powers remain to complete the system: *proving a conditional goal* (conditional proof, the missing →-introduction) and *proving a positive goal by contradiction* (classical reductio, yielding double-negation elimination and $P \lor \lnot P$© Socratopia — socratopia.app← PreviousDeriving, Not Checking — Natural Deduction BeginsNext →Reasoning Under Assumption — Conditional Proof•*We earned two derived rules for free, modus tollens and disjunctive syllogism, each derived once and used as shorthand thereafter. But double-negation elimination won't come out, because negation-intro yields only negations, never a bare positive, so it must wait for Chapter 14's classical reductio. That non-result is itself a lesson. Curious why?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: Reasoning Under Assumption — Conditional Proof


We have been able to *use* a conditional since Chapter 11 (modus ponens detaches its consequent) but never to *build* one. Ask our current system to prove a goal of the form $\varphi \to \psi$
It is also where the scope discipline of Chapter 12 earns its keep, because real proofs nest assumptions inside assumptions, a conditional whose consequent is itself a conditional needs an assumption opened *while another is still open*, and keeping the bars straight is what prevents the cardinal error of citing a line from a subproof that has already closed. By the end of the chapter you will prove conditionals, nested conditionals, biconditionals, and, satisfyingly, re-prove by *derivation* an equivalence (contraposition) that Chapter 10 established only by *table*, with the fuller harvest, De Morgan and conditional-as-disjunction, arriving once classical reductio is in hand (Chapter 14), Thread B made tangible.


## 13.1 The conditional proof rule


### Definition: Conditional proof (→-Introduction)


From a subproof that **assumes $\varphi$, infer $\varphi \to \psi$
This is the missing introduction rule for the arrow, and it mirrors exactly the everyday "suppose … then … so if … then …" move. To prove "if $\varphi$
Its soundness traces straight to the material conditional of Chapter 5. Recall $\varphi \to \psi$
**The simplest conditional proof: $\vdash P \to P$ (a theorem with *no* premises, true by pure logic).


```
1. │ P         Assumption (for →-Intro)
2. │ P         Reit, 1
3.   P → P     →-Intro, 1–2
```


Assume $P$
**A working conditional proof: $\{P \to Q,\ Q \to R\} \vdash P \to R$ (hypothetical syllogism, now *building* the conditional rather than verifying it by table as in Chapter 8).


```
1.   P → Q     Premise
2.   Q → R     Premise
3. │ P         Assumption (for →-Intro)
4. │ Q         →-Elim, 1, 3
5. │ R         →-Elim, 2, 4
6.   P → R     →-Intro, 3–5
```


To prove the conditional goal $P \to R$
## 13.2 The strategy conditional proof unlocks


Conditional proof changes how you *approach* a proof, because it lets you work *backward from the goal*. When the goal is a conditional $\varphi \to \psi$
The general heuristic, which Chapter 14 will formalize, is already visible:


> **To prove a conditional goal, assume its antecedent and aim for its consequent.** The antecedent becomes a free premise inside the subproof; the new, smaller goal is the consequent.


This is so reliable that for conditional goals it is almost always the *first* move. Faced with $\{A \to (B \to C)\} \vdash (A \land B) \to C$

```
1.   A → (B → C)   Premise
2. │ A ∧ B         Assumption (for →-Intro)
3. │ A             ∧-Elim, 2
4. │ B             ∧-Elim, 2
5. │ B → C         →-Elim, 1, 3
6. │ C             →-Elim, 5, 4
7.   (A ∧ B) → C   →-Intro, 2–6
```


Assuming the antecedent $A \land B$
## 13.3 Nested assumptions


A conditional whose consequent is *itself* a conditional needs a subproof opened *inside* another subproof. This is where the scope bar becomes indispensable, and where the cardinal error lurks.


**Nested conditional proof: $\vdash P \to (Q \to P)$ (a theorem, the tautology you tabulated in Chapter 4).


```
1. │ P               Assumption (outer, for →-Intro)
2. │ │ Q             Assumption (inner, for →-Intro)
3. │ │ P             Reit, 1
4. │ Q → P           →-Intro, 2–3
5.   P → (Q → P)     →-Intro, 1–4
```


Read the nesting carefully. The goal is $P \to (Q \to P)$
The legality of line 3 is worth dwelling on, because it is exactly the scope law (Chapter 12) at work. Line 3 (inside the inner bar) cites line 1 (in the outer bar). This is *legal* because line 1's subproof is *still open*, line 1 is an enclosing assumption that remains in force throughout the inner subproof. The illegal direction is the reverse: after line 4 discharges the inner subproof, no later line may cite lines 2 or 3 (they are sealed). The rule of thumb: **you may always reach *outward* to an enclosing, still-open scope; you may never reach *into* a scope that has closed.** Nested proofs are just this rule applied at several depths, and the indented bars let you see, for any line, exactly which assumptions are in force (every bar to its left) and which have closed (every bar that ended above it).


### Common Misconception


*"Once I've assumed something in a subproof, I can use anything I derived there for the rest of the proof, that's the point of deriving it."*


This is the closed-subproof error, and it is the most dangerous habit in natural deduction. A formula derived *inside* a subproof is available only *within* that subproof (and any subproofs nested deeper inside it). The moment the subproof is *discharged*, everything inside it is sealed; only the *single* formula produced by the discharging rule (the conditional, or the negation) survives, and it survives at the *enclosing* level. The reason is not bureaucratic but logical: lines inside a subproof depend on the *assumption* that opened it, and once you discharge that assumption, you are no longer entitled to anything that rested on it. To use line 3 of the §13.3 proof (the reiterated $P$
## 13.4 Biconditionals: two arrows make a double arrow


A biconditional is two conditionals at once (Chapter 4), so its rules pair naturally with conditional proof.


### Definition: Biconditional rules


**↔-Introduction (↔-Intro):** from $\varphi \to \psi$
**↔-Elimination (↔-Elim):** from $\varphi \leftrightarrow \psi$
↔-Intro builds the double arrow from the two single arrows (which you typically establish by two conditional proofs); ↔-Elim uses a biconditional like a conditional that runs *either* way. To prove a biconditional goal $\varphi \leftrightarrow \psi$
**Worked example: $\vdash (P \land Q) \leftrightarrow (Q \land P)$ (commutativity of conjunction, as a biconditional theorem).


```
1. │ P ∧ Q           Assumption (for →-Intro, forward)
2. │ P               ∧-Elim, 1
3. │ Q               ∧-Elim, 1
4. │ Q ∧ P           ∧-Intro, 3, 2
5.   (P ∧ Q) → (Q ∧ P)   →-Intro, 1–4
6. │ Q ∧ P           Assumption (for →-Intro, backward)
7. │ Q               ∧-Elim, 6
8. │ P               ∧-Elim, 6
9. │ P ∧ Q           ∧-Intro, 8, 7
10.  (Q ∧ P) → (P ∧ Q)   →-Intro, 6–9
11.  (P ∧ Q) ↔ (Q ∧ P)   ↔-Intro, 5, 10
```


The proof has three movements. Lines 1–5 are the forward conditional proof: assume $P \land Q$
## 13.5 Re-proving equivalences by derivation


Conditional proof lets us reach, syntactically, equivalences we previously only tabulated. Here is **contraposition**, $P \to Q$
**$\{P \to Q\} \vdash \lnot Q \to \lnot P$ (contraposition):


```
1.   P → Q       Premise
2. │ ¬Q          Assumption (for →-Intro)
3. │ │ P         Assumption (for ¬-Intro)
4. │ │ Q         →-Elim, 1, 3
5. │ │ ⊥         ⊥-Intro, 4, 2
6. │ ¬P          ¬-Intro, 3–5
7.   ¬Q → ¬P     →-Intro, 2–6
```


The goal $\lnot Q \to \lnot P$
## 13.6 Exercises


Write each proof with full justifications and visible scope bars. Available: all rules through Chapter 12, plus →-Intro (conditional proof), ↔-Intro, ↔-Elim. Remember the strategy: *for a conditional goal, assume the antecedent and aim for the consequent.*


### Concept Check


**Q1.** Prove the theorem $\vdash (P \land Q) \to P$
**Answer:**


```
1. │ P ∧ Q     Assumption (for →-Intro)
2. │ P         ∧-Elim, 1
3.   (P ∧ Q) → P   →-Intro, 1–2
```


The assumption $P \land Q$
**Q2.** In the nested proof of $P \to (Q \to P)$
**Answer:** Line 3 sits inside the *inner* subproof; line 1 opened the *outer* subproof, which is *still open* at line 3 (the inner subproof is nested *inside* the still-running outer one). The scope law permits citing an *enclosing, open* assumption, so line 3 may reach outward to line 1. After line 4 discharges the inner subproof, lines 2 and 3 are *sealed*; any later line lies *outside* the now-closed inner scope, and reaching *into* a closed scope is forbidden. So line 3 is citable from within its own (then-open) scope but not from outside it once that scope has closed.


**Q3.** Outline (in words, no full proof) the three-part plan for proving a biconditional goal $\varphi \leftrightarrow \psi$
**Answer:** (1) Prove the forward conditional $\varphi \to \psi$
### Application Problems


**Q1.** Prove $\{P \to Q\} \vdash (P \land R) \to (Q \land R)$

Hint
Conditional goal: assume $P \land R$

**Answer:**


```
1.   P → Q         Premise
2. │ P ∧ R         Assumption (for →-Intro)
3. │ P             ∧-Elim, 2
4. │ R             ∧-Elim, 2
5. │ Q             →-Elim, 1, 3
6. │ Q ∧ R         ∧-Intro, 5, 4
7.   (P ∧ R) → (Q ∧ R)   →-Intro, 2–6
```


Assuming the antecedent $P \land R$
**Q2.** Prove the theorem $\vdash (P \to Q) \to ((Q \to R) \to (P \to R))$

Hint
Three nested conditional proofs. Assume $P \to Q$

**Answer:**


```
1. │ P → Q                       Assumption (for →-Intro, level 1)
2. │ │ Q → R                     Assumption (for →-Intro, level 2)
3. │ │ │ P                       Assumption (for →-Intro, level 3)
4. │ │ │ Q                       →-Elim, 1, 3
5. │ │ │ R                       →-Elim, 2, 4
6. │ │ P → R                     →-Intro, 3–5
7. │ (Q → R) → (P → R)           →-Intro, 2–6
8.   (P → Q) → ((Q → R) → (P → R))   →-Intro, 1–7
```


Three assumptions opened in order ($P \to Q$
**Q3.** Prove $\{P \leftrightarrow Q\} \vdash (P \land R) \leftrightarrow (Q \land R)$

Hint
Forward: assume $P \land R$

**Answer:**


```
1.   P ↔ Q             Premise
2. │ P ∧ R             Assumption (forward, for →-Intro)
3. │ P                 ∧-Elim, 2
4. │ R                 ∧-Elim, 2
5. │ Q                 ↔-Elim, 1, 3
6. │ Q ∧ R             ∧-Intro, 5, 4
7.   (P ∧ R) → (Q ∧ R)     →-Intro, 2–6
8. │ Q ∧ R             Assumption (backward, for →-Intro)
9. │ Q                 ∧-Elim, 8
10.│ R                 ∧-Elim, 8
11.│ P                 ↔-Elim, 1, 9
12.│ P ∧ R             ∧-Intro, 11, 10
13.  (Q ∧ R) → (P ∧ R)     →-Intro, 8–12
14.  (P ∧ R) ↔ (Q ∧ R)     ↔-Intro, 7, 13
```


The forward subproof (lines 2–7) assumes $P \land R$
### Think Deeper


**Q1.** Conditional proof embodies a striking idea: to establish an *unconditional* fact (the conditional $\varphi \to \psi$
**Discussion:** This question touches the conceptual core of conditional proof, and seeing it clearly dissolves a puzzle that troubles many learners. The resolution lies in distinguishing *what is asserted* from *what the proof supposes*. When we discharge an assumption to conclude $\varphi \to \psi$
## Chapter Summary


This chapter supplied the missing **→-introduction** rule, **conditional proof**: to prove a conditional goal $\varphi \to \psi$
We then handled **nested assumptions**, where a conditional's consequent is itself a conditional, drawing the scope bars at increasing depth and discharging in reverse order (innermost first), and we re-grounded the **scope law**: you may always cite an *enclosing, still-open* assumption (reaching outward), but never a line inside a *closed* subproof (reaching inward), with the closed-subproof error named as the most dangerous habit and the bars as its visible guard. We added the **biconditional rules** (**↔-Intro** from two conditionals; **↔-Elim** using a biconditional either direction) and proved biconditional theorems, including commutativity of conjunction and, by weaving conditional proof around negation-introduction, **contraposition**, re-proving by *derivation* equivalences that Chapter 10 had reached only by *table* (Thread B made tangible).


One power remains to complete the system. We still cannot prove a *positive* goal by assuming its *negation* and deriving a contradiction, the move that yields double-negation elimination and the elusive $P \lor \lnot P$© Socratopia — socratopia.app← PreviousThe Tricky Rules — Disjunction, Negation, and ExplosionNext →The Power of Contradiction — Reductio, DNE, and Strategy•*By derivation we re-proved contraposition, which Chapter 10 reached only by table, the two routes meeting face to face. One power remains: assume the negation of a positive goal, derive a contradiction, and conclude the goal itself, that's classical reductio. Chapter 14 adds it and completes the whole system. Want to see it close?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: The Power of Contradiction — Reductio, DNE, and Strategy


One rule still eludes us, and its absence has been conspicuous. We can prove a *negation* by deriving a contradiction from its opposite (¬-Introduction, Chapter 12). But we cannot prove a *positive* statement the same way, and some positive statements seem to *demand* it. Take the law of excluded middle, $P \lor \lnot P$
The missing rule is **classical reductio** (also called *indirect proof* or *reductio ad absurdum*): assume the *negation* of your goal, derive a contradiction, and conclude the goal itself. It sounds almost identical to ¬-Introduction, and the resemblance is a trap we have been guarding against for two chapters. They are *different rules*, and the difference is the difference between two whole logics. With ¬-Introduction alone, the system is *intuitionistic*, and $P \lor \lnot P$
## 14.1 Classical reductio: assume the negation of the goal


### Definition: Classical reductio (indirect proof, IP)


From a subproof that **assumes $\lnot\varphi$, infer $\varphi$
Compare it, side by side, with the rule it resembles:


The two are mirror images, and the mirror is exactly where they differ. ¬-Introduction concludes the *negation* of what it assumed; classical reductio concludes the *un-negated* form of what it assumed (it assumes $\lnot\varphi$
Why was this not derivable from what we had? Because no combination of our previous rules concludes a bare positive from an absurdity, ¬-Intro yields only negations, and ⊥-Elim (explosion) yields a positive only *after* you already have $\bot$
## 14.2 Double-negation elimination, at last


The first dividend of classical reductio is the rule we were forced to defer in Chapter 12: **double-negation elimination**, from $\lnot\lnot\varphi$
**$\{\lnot\lnot P\} \vdash P$ (double-negation elimination, DNE):


```
1.   ¬¬P         Premise
2. │ ¬P          Assumption (for classical reductio)
3. │ ⊥           ⊥-Intro, 1, 2
4.   P           Classical Reductio, 2–3
```


To reach the positive goal $P$
## 14.3 Proving the law of excluded middle


Now the showpiece: a proof of $\vdash P \lor \lnot P$

```
1. │ ¬(P ∨ ¬P)        Assumption (for classical reductio)
2. │ │ P              Assumption (for ¬-Intro)
3. │ │ P ∨ ¬P         ∨-Intro, 2
4. │ │ ⊥              ⊥-Intro, 3, 1
5. │ ¬P               ¬-Intro, 2–4
6. │ P ∨ ¬P           ∨-Intro, 5
7. │ ⊥                ⊥-Intro, 6, 1
8.   P ∨ ¬P           Classical Reductio, 1–7
```


Follow the strategy, since the proof is a small masterpiece of the rules cooperating. The goal $P \lor \lnot P$
The structure deserves a second look. We contradicted the assumption $\lnot(P \lor \lnot P)$
### A light word on the choice (Thread C, not a lecture)


There is something genuinely interesting hiding here, and it is worth one honest paragraph, no more. A reader might ask: "Why was $P \lor \lnot P$
## 14.4 Proof strategy: a goal-directed method


With the rule set complete, proof stops being a grab-bag of tricks and becomes a *method*. The single most powerful idea, glimpsed since Chapter 13, is to let **the main connective of your current goal dictate your next move**, while working *forward* from the premises to expose usable pieces. Here is the strategy as a table you can consult for any goal.


| Goal's form | First move (work backward) |
|---|---|
||
||
||
||
||
||


Alongside this backward, goal-driven search runs the forward one: **eliminate the connectives in your premises and derived lines** to expose usable atoms, using ∧-Elim (split conjunctions), →-Elim / modus ponens and the derived MT (fire conditionals), DS (collapse a disjunction against a negation), and ∨-Elim (reason by cases when a premise is a disjunction). The proof is found when the forward search (what the premises give) meets the backward search (what the goal needs).


The indirect move, classical reductio, deserves a special note in the strategy: it is the **universal fallback**. *Any* valid argument can, in principle, be proved by assuming the negation of its conclusion, adding it to the premises, and deriving a contradiction, because if the argument is valid, the premises together with the conclusion's negation are jointly unsatisfiable (Chapter 9's explosion logic), so a contradiction *must* be derivable. So when goal-directed rules stall, reductio is the move that, given a valid argument, is guaranteed to work. It is the proof-theoretic shadow of the truth-table fact that a valid argument has no counterexample row: assuming the conclusion false (its negation) while the premises hold leads, inevitably, to absurdity.


### Worked strategy example: $\{P \to R,\ Q \to R\} \vdash (P \lor Q) \to R$
The goal is a conditional, so (table, row 2) *assume the antecedent* $P \lor Q$

```
1.   P → R           Premise
2.   Q → R           Premise
3. │ P ∨ Q           Assumption (for →-Intro)
4. │ │ P             Assumption (case 1)
5. │ │ R             →-Elim, 1, 4
6. │ │ Q             Assumption (case 2)
7. │ │ R             →-Elim, 2, 6
8. │ R               ∨-Elim, 3, 4–5, 6–7
9.   (P ∨ Q) → R     →-Intro, 3–8
```


The goal's conditional shape chose line 3 (assume $P \lor Q$
## 14.5 The two routes agree: soundness and completeness, stated precisely


We have now built the entire proof system: Premise, Reiteration, the intro/elim pairs for ∧, ∨, →, ↔, the negation and contradiction rules (¬-Intro, ⊥-Intro, ⊥-Elim), and classical reductio, plus the derived MT, DS, and DNE. It is time to state, exactly, the relationship between this *syntactic* machinery and the *semantic* truth tables of Part 4, the marvel of **Thread B** that we have watched, proof by proof, but never named with full precision.


Two properties connect $\vdash$
### Definition: Soundness and completeness


Together they say $\Gamma \vdash C$
What each half secures is worth restating, because it is the justification for the entire enterprise of proof:


- **Soundness** is what makes proofs *trustworthy*. Without it, a derivation could "prove" an invalid argument, and proof would be worthless. Soundness is established by checking that *each rule* preserves truth (every line is true whenever the lines it cites and the assumptions in force are true), a rule-by-rule verification we have informally done all along ("∧-Intro is sound because…," "→-Elim is sound because…"). It is the easier half.
- **Completeness** is what makes proof a *full substitute* for the table. Without it, some valid arguments would be unreachable by proof, and proof would be a strictly weaker tool, you could never trust a failed proof-search to mean "invalid." Completeness guarantees that if an argument is genuinely valid, a proof *exists* to be found (the universal-fallback reductio of §14.4 is a glimpse of *why*). It is the deeper, harder half.


And there is a third property, already ours from Part 4: **decidability**. Because the truth table is a finite, always-terminating decision procedure (Chapter 8), the question "is $\Gamma \models C$
We will not *prove* soundness and completeness here. Their careful proofs require machinery (induction on the structure of proofs and a method for building a countermodel from a failed proof-search) that belongs to *metalogic*, and they are the centerpiece of **Volume III**, which proves them in full for both this propositional system and its quantified extension. State them precisely, as above, and never in pop-paraphrase: not "logic always works" or "anything true can be proven" (which overreach, completeness is specific to *truth-functional validity* and *this* system), but the exact biconditional $\Gamma \vdash C \iff \Gamma \models C$
## 14.6 Exercises


Write proofs with full justifications and scope bars. The complete rule set is now available, including classical reductio, DNE, MT, DS.


### Concept Check


**Q1.** State the difference between ¬-Introduction and classical reductio in terms of what each assumes and what each concludes. Why can only classical reductio prove a goal like the atom $P$
**Answer:** **¬-Introduction** assumes $\varphi$
**Q2.** Prove $\{\lnot\lnot P\} \vdash P$
**Answer:**


```
1.   ¬¬P         Premise
2. │ ¬P          Assumption (for classical reductio)
3. │ ⊥           ⊥-Intro, 1, 2
4.   P           Classical Reductio, 2–3
```


Classical reductio is used at **line 4**: having assumed the negation $\lnot P$
**Q3.** Why is $P \lor \lnot P$
**Answer:** Proving $P \lor \lnot P$
### Application Problems


**Q1.** Prove $\{P \to Q\} \vdash \lnot P \lor Q$

Hint
One clean route: prove $P \lor \lnot P$

**Answer:**


```
1.   P → Q                   Premise
2. │ ¬(¬P ∨ Q)               Assumption (for classical reductio)
3. │ │ ¬P                    Assumption (for ¬-Intro)
4. │ │ ¬P ∨ Q                ∨-Intro, 3
5. │ │ ⊥                     ⊥-Intro, 4, 2
6. │ ¬¬P                     ¬-Intro, 3–5
7. │ P                       DNE, 6
8. │ Q                       →-Elim, 1, 7
9. │ ¬P ∨ Q                  ∨-Intro, 8
10.│ ⊥                       ⊥-Intro, 9, 2
11.  ¬P ∨ Q                  Classical Reductio, 2–10
```


The goal $\lnot P \lor Q$
**Q2.** Prove $\{\lnot(P \land Q)\} \vdash \lnot P \lor \lnot Q$

Hint
Assume $\lnot(\lnot P \lor \lnot Q)$

**Answer:**


```
1.   ¬(P ∧ Q)                Premise
2. │ ¬(¬P ∨ ¬Q)              Assumption (for classical reductio)
3. │ │ ¬P                    Assumption (for ¬-Intro)
4. │ │ ¬P ∨ ¬Q               ∨-Intro, 3
5. │ │ ⊥                     ⊥-Intro, 4, 2
6. │ ¬¬P                     ¬-Intro, 3–5
7. │ P                       DNE, 6
8. │ │ ¬Q                    Assumption (for ¬-Intro)
9. │ │ ¬P ∨ ¬Q               ∨-Intro, 8
10.│ │ ⊥                     ⊥-Intro, 9, 2
11.│ ¬¬Q                     ¬-Intro, 8–10
12.│ Q                       DNE, 11
13.│ P ∧ Q                   ∧-Intro, 7, 12
14.│ ⊥                       ⊥-Intro, 13, 1
15.  ¬P ∨ ¬Q                 Classical Reductio, 2–14
```


Indirect again: assume $\lnot(\lnot P \lor \lnot Q)$
**Q3.** Prove $\{(P \lor Q) \to R\} \vdash P \to R$

Hint
Conditional goal: assume $P$

**Answer:**


```
1.   (P ∨ Q) → R     Premise
2. │ P               Assumption (for →-Intro)
3. │ P ∨ Q           ∨-Intro, 2
4. │ R               →-Elim, 1, 3
5.   P → R           →-Intro, 2–4
```


Assume the antecedent $P$
### Think Deeper


**Q1.** Adding classical reductio was a *substantive commitment*: it gave us $P \lor \lnot P$
**Discussion:** The disagreement connects directly to the *bivalence* assumption we built into the semantics in Chapter 3, and seeing the connection explains why our book is classical "for free." Recall that we *defined* truth values as exactly two, T and F, and stipulated (bivalence) that every atom is *determinately* one or the other, whether or not anyone can tell which (Chapter 3, §3.1). Under that stipulation, $P \lor \lnot P$
## Chapter Summary


This chapter completed the proof system with its final and most powerful rule, **classical reductio** (indirect proof): *assume the negation $\lnot\varphi$. We held it rigorously distinct from **¬-Introduction** (assume $\varphi$
We then turned the complete rule set into a **goal-directed strategy**: let the *main connective of the current goal* dictate the backward move (∧-Intro for conjunctions, conditional proof for conditionals, ¬-Intro for negations, ∨-Intro or indirect proof for disjunctions, classical reductio as the **universal fallback** for any stubborn positive goal), while working *forward* to eliminate premise connectives (∧-Elim, modus ponens, MT, DS, ∨-Elim) until the two searches meet. A worked example showed the method choosing every move from the goal's form, no guessing.


Finally we stated, with full precision, **Thread B**'s marvel: **soundness** ($\Gamma \vdash C \Rightarrow \Gamma \models C$
The system is complete, the two routes have met, and there is only one thing left to confront honestly: what this powerful logic *cannot* do. Chapter 15, the bridge to Volume III, shows the wall, propositional logic treats each simple statement as an *unanalyzed atom*, so it is blind to the internal structure that makes "All men are mortal; Socrates is a man; so Socrates is mortal" valid, and to *it*, that argument is *invalid*. Feeling that failure, and seeing that the fix is to look *inside* the atom, is the final lesson and the doorway to the predicate logic of Volume III.

© Socratopia — socratopia.app← PreviousReasoning Under Assumption — Conditional ProofNext →The Atom It Cannot Open — and the Door to Volume III•*The system is finally complete, and proof stops being a grab-bag of tricks and becomes a method: let the goal's main connective dictate your next backward move. At last we state, precisely, the marvel that shadowed the book, soundness plus completeness, proof and truth picking out exactly the same arguments. The two routes really meet. Want to sit with that?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: The Atom It Cannot Open — and the Door to Volume III


We have built something genuinely powerful. Starting from four small words, *and, or, not, if*, we constructed a logic that can translate the slipperiest English into exact symbols (Part 3), test *any* truth-functional argument for validity by a procedure that cannot fail to answer (Part 4), restructure statements through proven equivalences (Part 5), and *derive* conclusions line by line through a complete system of proof that exactly matches the truth tables (Part 6). That last fact, that proof and truth coincide, is a quiet miracle, and the logic that achieves it is, in a precise sense we will state, *finished*: there is nothing more to add to make it do its job.


And yet this chapter is about a wall. The very same logic that handles the rain argument flawlessly stands utterly helpless before the *first* argument anyone learns, the argument that opened the entire Western tradition of logic:


> All men are mortal. Socrates is a man. Therefore, Socrates is mortal.


Watch what happens when we feed it to the machine we have built. The result is not a small inaccuracy. It is a flat declaration that this obviously valid argument is *invalid*. That declaration is correct, *for propositional logic*, and understanding *why* is the perfect ending to this volume and the exact doorway to the next. The wall is not a failure of our logic; it is the precise boundary of what "looking only at how whole statements combine" can see. Beyond it lies Volume III. This chapter walks us to the wall, makes us feel it, names it exactly, and points through the door. It closes all three threads.


## 15.1 The power, named precisely


Before the wall, let us state the achievement honestly, with no pop-paraphrase, because honesty about what a tool *can* do is the precondition for honesty about what it cannot.


Propositional logic is, in three exact senses, a *complete and final* logic of truth-functional reasoning:


- **It is sound and complete** (Chapter 14): an argument is provable in our natural-deduction system *if and only if* it is valid by truth table, $\Gamma \vdash C \iff \Gamma \models C$
**It is decidable** (Chapter 8): there is a mechanical procedure, the truth table, that determines in finite time, for *any* argument over our connectives, whether it is valid. No truth-functional argument can stump it; the question is never genuinely open.
- **It is expressively closed under truth-functions** (Chapter 4, Chapter 10): every connective definable by a truth table, every possible truth-functional combination of statements, is already expressible with our five connectives (indeed with fewer). There is no truth-functional idea we are missing the vocabulary for.


These are not small things. Decidability, in particular, is *rare*: most rich logical and mathematical systems have *no* such universal decision procedure, a fact whose deepest expression, the limits discovered by Gödel and Turing, is a careful subject of Volume III and not something to garble here. Propositional logic sits in the privileged, fully-tamed corner of logic where everything works: complete, decidable, expressively closed. Whatever its wall turns out to be, it is *not* a wall of incompleteness or undecidability *within its domain*. Within the domain of truth-functional reasoning, the logic is done.


The wall, then, must be about the *domain itself*, about what truth-functional reasoning can and cannot *reach*. And it can.


## 15.2 Feeding Socrates to the machine


Recall the founding move of this entire volume (Chapter 1, **Thread A**): we decided to stop analyzing the *terms inside* statements and to treat each simple statement as an *unanalyzed atom*, a single black box that is just true or false. That decision bought us everything in Parts 2 through 6. Now we pay for it.


To symbolize the Socrates argument in *our* logic, we must assign a statement letter to each *whole simple statement*, looking *inside* none of them:


The argument becomes:


> Premises: $P$


Three *unrelated* atoms. Now run the only test our logic has, the truth table.


| $P$
$Q$
$R$
$P$
$Q$
$R$
counterexample? |
|---|
| T | T | T | T | T | T | no |
| T | T | F | T | T | F | **YES** |
| T | F | T | T | F | T |
| T | F | F | T | F | F |
| F | T | T | F | T | T |
| F | T | F | F | T | F |
| F | F | T | F | F | T | no |
| F | F | F | F | F | F | no |


Look at **Row 2**: $P = \text{T}$
But of course there is *no such situation*. If all men are mortal and Socrates is a man, then Socrates is mortal, necessarily, with the same iron force as modus ponens. Row 2 describes an *impossible* combination, a world where the premises hold and the conclusion fails, and we *know* it is impossible. Yet our logic cannot see that it is impossible, because the impossibility lives *inside* the atoms, in the shared term "man" (appearing in both "all *men* are mortal" and "Socrates is a *man*"), in the shared term "mortal," and in the logical force of "*all*." Having thrown away the insides of the atoms, propositional logic sees only three disconnected letters $P$
### Definition: Atomic blindness


**Atomic blindness** is propositional logic's inability to see any logical structure *inside* a simple statement. Because each atom is an unanalyzed black box, the logic cannot detect validity that depends on a statement's internal parts, shared terms, quantifiers like "all" and "some," or relations between things. To propositional logic, "All men are mortal," "Socrates is a man," and "Socrates is mortal" are three logically *independent* atoms, with no more connection than "it is raining," "the stock rose," and "the cake burned."


This is the wall. It is not a bug to be patched within propositional logic; it is the *exact and inevitable price* of the founding decision to reason only about how *whole* statements combine. The power and the limit are, once more, the same choice seen from two sides (the lesson of Chapter 3, of Chapter 5, of every thread): the decision to ignore the insides of atoms is *precisely* what made the logic mechanical, complete, and decidable, *and* precisely what makes it blind to the Socrates argument. You cannot have the one without the other. A logic that could see inside atoms would gain the Socrates argument and lose, as Volume III will reveal, its decidability.


### Common Misconception


*"If propositional logic gets the Socrates argument wrong, then it is broken or wrong, and we should not have trusted it."*


Propositional logic does not get the Socrates argument *wrong*; it correctly reports that the argument is invalid *as a piece of purely truth-functional reasoning*, which it genuinely is. The validity of the Socrates argument does *not* rest on how its whole statements combine with *and, or, not, if*, there is no conditional, no disjunction, no truth-functional connective doing the work at all. Its validity rests entirely on the *internal* structure (the universal "all," the shared category "man," the predicate "mortal"), a kind of structure that propositional logic, by its founding design, does not analyze. So the right verdict is not "propositional logic is broken" but "the Socrates argument is valid for reasons *outside propositional logic's domain*." This is exactly like discovering that a thermometer cannot measure weight: the thermometer is not broken, it is measuring temperature correctly and is simply the wrong instrument for weight. Every formal tool has a *domain*, and a sign of understanding a tool is knowing the edge of its domain, not mistaking an out-of-domain question for a malfunction. Propositional logic is sound and complete *for truth-functional validity* (Chapter 14); the Socrates argument's validity is not truth-functional, so it falls outside what soundness and completeness promise. The honest conclusion is not distrust but *precision about scope*, the recurring mature lesson of this whole book: know what your tool sees, and know what it is blind to.


## 15.3 The fix: open the atom


If the trouble is that we threw away the insides of the atoms, the fix is to *look back inside them*, and to build a logic that can. This is exactly what Volume III does, and we can see its shape from here.


The internal structure that the Socrates argument needs has three ingredients, none of which propositional logic can represent:


- **Predicates** (properties of things): "is mortal," "is a man." Propositional logic has no way to say that "Socrates is a man" and "all *men* are mortal" share the predicate "man"; it sees two unrelated atoms $Q$
**Quantifiers** ("all," "some"): the word "all" in "all men are mortal" is doing enormous logical work, and propositional logic cannot represent it at all. A richer logic writes "all men are mortal" as something like "*for every* thing $x$
**Relations and names**: "Socrates" is a *name* for a particular thing, and "is taller than" is a *relation* between two things, neither expressible when statements are atoms.


With these, the Socrates argument's validity becomes *visible*. In the logic of Volume III it reads, roughly:


> Premise 1: $\forall x\,(\text{Man}(x) \to \text{Mortal}(x))$


Now the validity is *mechanical*: the universal premise applies "to every $x$
There is a price, and Volume III is honest about it (as this volume has tried to be about everything). Once you can quantify over "all things," the clean *decidability* of propositional logic is *lost*: there is no longer a finite truth table, no mechanical procedure guaranteed to settle every argument, and this is not a temporary gap but a proven limit, the deepest result in the subject, connected to the work of Gödel and Turing, which Volume III develops with the care it deserves and which would be irresponsible to compress into a slogan here. The trilogy's arc is thus a deepening lens that costs more at each turn: Volume I saw the *form* of arguments and the logic of *categories*; Volume II (this book) saw the truth-functional logic of *whole-statement combination*, complete and decidable; Volume III opens the *atom* to see *all*, *some*, and *relations*, gaining the Socrates argument and the whole expressive power of mathematics, at the cost of the tidy decidability we have enjoyed. Each volume sees more and pays more. That is the shape of reason.


## 15.4 The three threads, tied off


This volume was woven on three through-lines. Stand at the wall and look back along each.


**Thread A, from terms to statements, and back.** Volume I analyzed the *terms inside* statements; this volume *zoomed out* to treat whole statements as atoms and study their combination, the move that bought completeness and decidability. And now, at the wall, the thread *reverses*: the Socrates argument forces us to *zoom back in*, to reopen the atom we deliberately closed, which is exactly the work of Volume III. The lens has gone out (Vol I to Vol II) and must now go back in (Vol II to Vol III), each motion revealing what the other could not see. You can feel, in the Socrates argument's stubborn validity, the pull of the zoom that Volume III will perform.


**Thread B, two routes, one answer.** We built validity *twice*, semantically by truth table (Part 4) and syntactically by proof (Part 6), and watched, proof after proof, the two routes agree, modus ponens, contraposition, De Morgan, each reached down both roads to the same verdict, until Chapter 14 named the agreement precisely: soundness and completeness, $\vdash$
**Thread C, the puzzle of "if," and the honesty of formalization.** From the material conditional's strange true-when-the-antecedent-is-false (Chapter 5), through the over-translations "unless" tempts (Chapter 7), the degeneracy surprises of validity (Chapter 9), and the choice between classical and intuitionistic logic (Chapter 14), one lesson recurred: *a formalization is a deliberate approximation, powerful precisely because it simplifies, and honest precisely when it marks what it sets aside.* The material conditional set aside relevance; bivalence set aside vagueness; classical logic set aside constructive caution; and now, at the largest scale, propositional logic sets aside *the insides of atoms*. Every one of these is the *same act of honest formalization*, choosing what to model, owning what you drop. The wall of atomic blindness is Thread C's final and grandest instance: the logic's greatest limitation is the shadow of its greatest strength, and naming it plainly, rather than pretending the Socrates argument is somehow handled, is the last thing this volume does. To know the edge of your tool is to have mastered it.


## 15.5 Exercises


### Concept Check


**Q1.** Symbolize the argument "All planets orbit a star; Earth is a planet; therefore Earth orbits a star" using *propositional* logic (whole statements as atoms), and show by truth table that propositional logic rules it *invalid*. Identify the counterexample row.


Hint
Three atoms: $P$

**Answer:** With $P$
**Q2.** Explain, in your own words, what "atomic blindness" is, and why it is a consequence of the *founding decision* of propositional logic rather than a fixable defect.


**Answer:** Atomic blindness is propositional logic's inability to see any logical structure *inside* a simple statement: each atom is an unanalyzed true-or-false black box, so the logic cannot detect shared terms, quantifiers ("all," "some"), or relations, and thus cannot recognize validity that depends on them. It is a consequence of the founding decision (Chapter 1) to treat whole statements as atoms and study only how they *combine* with connectives. That decision is what gave the logic its mechanical completeness and decidability; the same decision necessarily discards the insides of atoms. So the blindness cannot be "fixed" within propositional logic without abandoning the very move that defines it, opening the atom means building a *different, larger* logic (predicate logic, Volume III), not patching this one.


**Q3.** Why does the chapter insist that propositional logic does *not* get the Socrates argument "wrong"? What is the precise, correct thing to say about that argument and this logic?


**Answer:** Because propositional logic correctly reports that the Socrates argument is invalid *as truth-functional reasoning*, which it genuinely is: its validity does not depend on any connective (*and, or, not, if*) combining whole statements, so within the domain propositional logic analyzes, there is no valid inference to find. The precise, correct statement is: the Socrates argument *is* valid, but its validity rests on *internal* structure (the quantifier "all," the shared predicate "man," the predicate "mortal") that lies *outside propositional logic's domain*; propositional logic is sound and complete for truth-functional validity, and the Socrates argument's validity is not truth-functional. So the verdict "invalid" is right *for this logic's question* and the argument's genuine validity is a matter for a *larger* logic, not evidence that this one malfunctioned.


### Application Problems


**Q1.** Show how the Socrates argument's validity becomes *visible* once we look inside the atoms. Write the premises and conclusion in the informal predicate-logic style of §15.3 (using "for every $x$
**Answer:** In predicate-logic style: Premise 1, $\forall x\,(\text{Man}(x) \to \text{Mortal}(x))$
**Q2.** The chapter claims the trilogy is a "deepening lens that costs more at each turn." For each of the three volumes, state in one sentence *what new structure it sees* and, where applicable, *what convenience it gives up*. Use this volume's results (completeness, decidability) to make the Volume II to Volume III trade concrete.


**Answer:** *Volume I* sees the **form** of arguments and the logic of **categories** (the internal traffic of "all," "some," "no" among terms), establishing that validity is about form. *Volume II* (this book) sees the truth-functional logic of **whole-statement combination** with *and, or, not, if*, and gains a system that is **complete** (proof matches truth, $\vdash \iff \models$
**Q3.** Pick any *valid* argument from earlier in this book that propositional logic *can* handle (for example, modus ponens, or the hypothetical syllogism of Chapter 8), and explain why *its* validity, unlike the Socrates argument's, is genuinely truth-functional, so that propositional logic is the *right* tool for it.


**Answer:** Take **modus ponens**: "If $P$
### Think Deeper


**Q1.** This volume's deepest recurring claim is that a logic's greatest *limitation* is the shadow of its greatest *strength*, the same design decision that grants the power exacts the price. Trace this single idea through at least three places in the book (for instance: truth-functionality and the material conditional; the truth table's completeness and its $2^n$
**Discussion:** The pattern is real, it runs through the whole book, and it points at something genuinely fundamental rather than a quirk of our particular logics. Trace it first through the cases. **Truth-functionality** (Chapter 3) is the decision to let a compound's truth value depend *only* on its parts' truth values; this is exactly what makes the connectives computable by finite tables (the strength), and it is exactly what forces the material conditional to ignore relevance and come out true whenever its antecedent is false (the price, Chapter 5). One decision, both faces. **The truth table's completeness** (Chapter 8) comes from listing *all* $2^n$
## Chapter Summary


This final chapter walked propositional logic to its wall and named it precisely. First it stated the volume's achievement with care: the logic is **sound and complete** ($\vdash \iff \models$
The **fix** is to *open the atom*: Volume III adds **predicates** ($\text{Man}(x)$
You began this volume able to feel that the rain argument was valid. You end it able to *prove* validity two independent ways, to translate the slipperiest "if" and "unless" into exact symbols, to compute the truth value of any compound, and, just as importantly, to say *precisely* what this powerful logic cannot do and why. That last skill, knowing the edge of your tool, is the one that matters most, and it is the one Volume III will exercise again, on a larger canvas, when the atom finally opens.


---


*The Shape of Reason continues in Volume III, **Quantifiers and the Limits of Logic**, which opens the atom to the logic of* all*,* some*, and relations, extends this volume's natural-deduction rules to the quantifiers, and then turns honestly to soundness, completeness, the paradoxes, and the great limits discovered by Gödel and Turing.*


---


*This book is AI-generated and published on [Socratopia](https://socratopia.app) for personal learning only. © SocraLab LLC in the selection, arrangement, and compilation. The content is provided "as is" without warranty of accuracy, completeness, or originality, and SocraLab LLC disclaims all liability for errors or third-party intellectual property claims. Redistribution or commercial use requires written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousThe Power of Contradiction — Reductio, DNE, and Strategy•*The atom can't open, because we chose to treat each simple statement as a black box, the move that bought completeness and decidability and also built this wall. All three threads tie off here, and the door leads to Volume III, where the atom opens to all, some, and relations. Want to look back over the whole road together?

Download FreeSocratopia · No reading required · No language barrier

---