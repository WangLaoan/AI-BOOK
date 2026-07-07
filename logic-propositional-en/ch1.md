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