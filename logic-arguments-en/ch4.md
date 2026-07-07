# Chapter 4: Validity vs. Truth


This is the most important chapter in the book. If you take only one idea from these pages, take this one, because almost every reasoning error you will ever catch, in others or in yourself, is a version of the confusion we are about to clear up.


Here is the confusion, in the form of a question that sounds simple and isn't. Consider this argument:


> **P1.** All whales are fish.
> **P2.** All fish are warm-blooded.
> **C.** Therefore, all whales are warm-blooded.


Is this a **good** argument?


Your instinct is probably to scan the statements for errors, and you'll find two. Whales are not fish; they're mammals. And fish are not warm-blooded; they're cold-blooded. Two false premises. So you might say: terrible argument, it's built on falsehoods.


But notice something unsettling. The conclusion, "all whales are warm-blooded," is *true*. And look at *how* it was reached. *If* every whale really were a fish, and *if* every fish really were warm-blooded, then every whale would absolutely have to be warm-blooded. There is no way to make those two premises true and that conclusion false. The reasoning, the *step* from premises to conclusion, is flawless. The argument is built out of two falsehoods and a perfect inference, and it lands on a truth.


So is it good or bad? The honest answer is: *that's the wrong question, because it secretly contains two different questions that we've been jamming together our whole lives.* This chapter pulls them apart.


## 4.1 Two completely different questions


Every argument invites two separate evaluations, and the entire discipline of logic begins with refusing to confuse them.


**Question 1: Are the premises true?** This is a question about the *world*. Are whales actually fish? Did the rent actually triple? Is the bridge actually rated for ten tons? Answering it has nothing to do with logic; it requires biology, or a lease, or an engineering report. Logic does not check premises. The world does.


**Question 2: Does the conclusion follow from the premises?** This is a question about the argument's *shape*. *If* we granted the premises, would the conclusion be forced? This has nothing to do with whether the premises are actually true. It's a question about the connection between them and the conclusion, the inference, the joint.


These two questions are independent. You can have any combination of answers. The whale argument answers "no" to Question 1 (the premises are false) and "yes" to Question 2 (the conclusion does follow). Those two answers don't fight each other, because they're about different things, the world on one side, the shape on the other.


Logic owns Question 2. We give its "yes" a name.


### Definition: Validity


An argument is **valid** when it is *impossible* for all its premises to be true while its conclusion is false. Equivalently: in a valid argument, *if* the premises were all true, the conclusion would *have* to be true.


In plain language: a valid argument is one whose shape transmits truth without leaking. Grant the premises, and you're trapped into the conclusion; there's no escape hatch where the premises hold but the conclusion fails. Validity is *not* about whether the premises are actually true. It's about the *guarantee*: the promise that *if* they're true, the conclusion can't be false.


The whale argument is **valid**. It's impossible for "all whales are fish" and "all fish are warm-blooded" to both be true while "all whales are warm-blooded" is false. (Trace it: if those two were true, the whales would be swept up into the fish, the fish into the warm-blooded things, and the whales would land among the warm-blooded by force.) That the premises are *in fact* false is simply a different matter, Question 1, and validity doesn't care about it.


## 4.2 The four shocks


Once you separate "valid" (the shape guarantees) from "true" (the world cooperates), strange-looking combinations become possible, and these combinations are the most important examples in the book. We'll call them the four shocks, because each one jolts the intuition that good reasoning and true statements must travel together. Study them until they stop being shocking.


**Shock 1: A valid argument can have false premises and a false conclusion.**


> **P1.** All cats are birds. *(false)*
> **P2.** All birds are reptiles. *(false)*
> **C.** Therefore, all cats are reptiles. *(false)*


Valid: *if* cats were birds and birds were reptiles, cats would have to be reptiles. The shape is flawless. Everything in it is false. Validity says nothing about truth.


**Shock 2: A valid argument can have false premises and a *true* conclusion.**


This is the whale argument. Both premises false, conclusion true, shape valid. A perfectly valid argument delivered us a *truth* out of two *falsehoods*. So you cannot read backwards from "the conclusion is true" to "the premises must be true," not even when the argument is valid.


**Shock 3: An invalid argument can have all true premises and a true conclusion.**


This is the one people find hardest, so go slowly.


> **P1.** All dogs are mammals. *(true)*
> **P2.** Some mammals are pets. *(true)*
> **C.** Therefore, some dogs are pets. *(true)*


Every statement here is true. And yet the argument is **invalid**: the premises do not *force* the conclusion. How can true-true-true be invalid? Because validity is about the *guarantee*, not the actual truth values, and the guarantee fails here. To see it fail, keep the exact same *shape* and pour in new content:


> **P1.** All cats are mammals. *(true)*
> **P2.** Some mammals are dogs. *(true)*
> **C.** Therefore, some cats are dogs. *(false)*


Same shape (all D are M; some M are P; so some D are P), but now the premises are true and the conclusion is *false*. That proves the shape does not guarantee anything: a shape that *can* carry true premises to a false conclusion is leaky, full stop, even on the occasions when it happens to land on a truth. The dog-pet argument got a true conclusion by luck, not by logic. Its premises are true, its conclusion is true, and it is still bad reasoning. (We'll make this counterexample move a precise tool in Chapter 5; for now, just feel that the same shape betrayed us the moment we changed the content.)


**Shock 4 (the one that can't happen): A valid argument can NEVER have all true premises and a false conclusion.**


This isn't a shock so much as the keystone holding up the other three. *This is the one combination validity rules out.* By the very definition of validity, it's impossible for a valid argument to have all true premises and a false conclusion, because validity *means* that exact impossibility. This forbidden cell is what "valid" is *for*.


And it has a powerful, immediately useful consequence:


> **If a valid argument has a false conclusion, then at least one of its premises must be false.**


Read that twice; it's a tool you'll use constantly. If someone gives you a *valid* argument and you're sure the conclusion is false, you don't have to wonder whether the reasoning slipped. The reasoning didn't slip (it's valid). So the falsehood must be hiding in the premises, and your job is to go find which premise is the rotten one. Validity turns "this conclusion is wrong" into "one of these premises is wrong," which is often exactly the progress you need.


## 4.3 The whole picture in one table


Let's lay out every combination at once. Each row is a *possibility* question: can a VALID argument look like this? Can an INVALID one?


| Premises | Conclusion | Possible for a VALID argument? | Possible for an INVALID argument? |
|---|---|---|---|
| All true | True | Yes (this is the goal: see soundness, Ch 5) | Yes (Shock 3, true by luck) |
| All true | False | **NO** (Shock 4: the forbidden cell) | Yes (the ordinary way invalid arguments fail) |
| Some false | True | Yes (Shock 2, the whale) | Yes |
| Some false | False | Yes (Shock 1) | Yes |


The single most important entry in this entire book is the bold **NO**. There is exactly one combination that validity forbids: all-true premises with a false conclusion. Every other combination is possible for a valid argument, which is precisely why you can *never* judge validity by looking at whether the premises or conclusion happen to be true. The only way to test validity is to test the *shape*, the guarantee, and that's what the rest of the book teaches you to do.


### Common Misconception


**"If the premises and conclusion are all true, the argument must be valid."** The dog-pet argument (Shock 3) kills this. All three statements true, argument invalid. People cling to this error because in a valid argument true premises *do* force a true conclusion, so they run the implication backwards: "true all around, therefore must be valid." But that's reading the table's first row from right to left, and the right column shows invalid arguments live there too. True premises plus a true conclusion is *consistent* with validity, but it does not *establish* validity, because an invalid argument can stumble into the same lucky pattern. To know an argument is valid you must check the shape, not the truth values. (Symmetrically: false premises don't make an argument invalid, as the whale shows. Truth values, top or bottom, simply aren't evidence of validity.)


## 4.4 Why this is the spine


Everything ahead leans on this chapter. The categorical logic of Part 4, the syllogism and its diagrams in Part 5, the formal fallacies of Part 6, all of it is machinery for answering Question 2, the validity question, *cleanly and provably*, so you never again have to settle it with a vague feeling. And the honest scope we'll keep returning to, Thread C, is just the flip side of the same coin: logic answers Question 2 brilliantly and answers Question 1 *not at all*. A valid argument with a false premise is worthless as a guide to truth, however beautiful its shape. So validity is necessary for good reasoning, but never sufficient, a theme we'll sharpen in the next chapter and never let go of.


Hold the spine in one sentence: **valid is about the shape's guarantee; true is about the world; they are different axes, and the only combination a valid argument forbids is all-true premises with a false conclusion.** Say it until it's reflex. The next chapter gives you the second half of the toolkit: the name for an argument that is valid *and* has true premises (soundness), and the method for *proving* an argument invalid when it is (the counterexample).


## 4.5 Exercises


### Concept Check


**Q1.** State the definition of validity in your own words, without using the word "valid," and explain why an argument's premises being false doesn't make it invalid.


Hint
Validity is about a guarantee, a relationship between premises and conclusion, not about the actual truth of either.


**Answer:** An argument has the property in question when there's no possible way for all its premises to be true and its conclusion false at the same time; that is, granting the premises would force the conclusion. This is about the *connection* between premises and conclusion, not about whether the premises happen to be true. False premises don't break it because the property is a conditional promise ("*if* the premises were true, the conclusion would have to be"), and a conditional promise can hold even when its condition isn't met. The whale argument has false premises but still keeps the promise: were the premises true, the conclusion couldn't fail. So falsity of premises is simply a different question (the world question) from whether the shape delivers the guarantee.


**Q2.** For each, say whether it's possible, and if possible give a quick example: (a) a valid argument with a true conclusion and a false premise; (b) a valid argument with true premises and a false conclusion.


Hint
One of these is a "shock"; the other is the single forbidden cell.


**Answer:**
(a) **Possible** (Shock 2). Example: "All whales are fish; all fish are animals; so all whales are animals." Valid shape; "all whales are fish" is false; the conclusion "all whales are animals" is true.
(b) **Impossible** (Shock 4, the forbidden cell). This is the one combination validity rules out, by definition: if an argument is valid, true premises *cannot* sit above a false conclusion. If you ever think you've found one, either the argument isn't actually valid or a premise you thought was true isn't.


### Application Problems


**Q1.** Consider: "All planets orbit the sun. The moon is a planet. So the moon orbits the sun." Answer three separate questions: (i) Is it valid? (ii) Are the premises true? (iii) Is the conclusion true? Then say what this combination illustrates.


Hint
Check the shape first (would true premises force the conclusion?), then check each statement against the world separately.


**Answer:**
(i) **Valid.** The shape is "all P orbit S; the moon is a P; so the moon orbits S," which guarantees the conclusion if the premises hold.
(ii) **Premises: not all true.** "All planets orbit the sun" is true; "the moon is a planet" is false (the moon is a satellite).
(iii) **Conclusion: true.** The moon does, in fact, orbit the sun (along with the Earth).
This is **Shock 2**: a valid argument with a false premise and a true conclusion. It's a clean reminder that a true conclusion tells you nothing about whether the premises were true, and a false premise tells you nothing about whether the argument is valid. Three independent verdicts, and you must reach each one separately.


**Q2.** Your friend says: "Here's a valid argument, and I can prove its conclusion is false. Therefore the argument can't really be valid after all." Where is your friend's mistake, and what should they conclude instead?


Hint
Recall the powerful consequence of Shock 4. A valid argument with a false conclusion isn't a contradiction; it tells you something specific.


**Answer:** The friend is treating "valid argument + false conclusion" as impossible, but it's perfectly possible (that's Shocks 1 and 2: validity coexists with a false conclusion whenever a premise is false). What's *impossible* is "valid argument + all true premises + false conclusion" (Shock 4). So a false conclusion does not impugn the validity. Instead, it tells the friend something useful: since the argument is valid and the conclusion is false, **at least one premise must be false.** The right conclusion is not "the argument isn't valid" but "one of these premises is false; let me find which one." This is the single most practical payoff of the chapter: in a valid argument, a false conclusion is a pointer to a false premise, not a defect in the reasoning.


### Think Deeper


**Q1.** We've insisted that logic answers the validity question (Question 2) and says nothing about whether premises are true (Question 1). If logic can't tell us whether any premise is true, and real arguments succeed or fail largely on whether their premises are true, then what is validity actually *good for*? Is a tool that only checks shape and never checks truth worth having?


Hint
Think about what you gain by being able to relocate exactly where a disagreement lives. Also think about what validity lets you do with premises you're *not* yet sure about.


**Discussion:** Validity is enormously useful precisely *because* it isolates one question and answers it completely, leaving the other clearly marked. Three payoffs are worth seeing. First, **it relocates disagreement.** If an argument is valid and you reject its conclusion, the dispute *must* be about a premise, and now you know exactly where to aim. Endless arguments stay muddled because people fight about the conclusion when the real disagreement is a buried premise; validity drags the fight to the right spot. Second, **it lets you reason under uncertainty.** You often want to explore the consequences of a premise you're *not* sure of ("suppose interest rates rise, then..."). Validity guarantees that whatever truth your premises have gets faithfully transmitted to the conclusion, so a valid argument is a reliable pipe: put truth in, get truth out; you only have to verify the inputs. Third, **it's the only part that can be made fully rigorous.** Question 1 needs the whole world, messy, contested, never finished. Question 2 can be settled with certainty by examining the shape, which is why logic can be a real science of reasoning at all. So validity is not the whole of good reasoning, it's necessary, not sufficient, but it's the half we can perfect, and perfecting it lets us deploy our limited truth-checking energy exactly where it's needed. A tool that cleanly separates "is the shape sound?" from "are the inputs true?" is worth a great deal, as long as you never mistake the first for the second, which is the error this entire chapter exists to prevent.


## Conversation Seeds


*Prompts and model moves for the companion. This is the spine chapter; the single goal is to install the valid/true distinction as a reflex. Drill the off-diagonal cases relentlessly. Diagnose every collapse of the two questions back into one.*


- **Always ask the two questions separately.** For *every* argument the learner evaluates, from here to the end of the book, force the split: "First: does the conclusion follow if we grant the premises? Second, and separately: are the premises actually true?" The instant a learner answers both with one judgment ("it's wrong because whales aren't fish"), gently pull them back: "That's the truth question. What about the shape question?"
- **Make them build the shocks.** The fastest route to reflex is having the learner *construct* each shock themselves: "Give me a valid argument with all false statements but a true conclusion." When they build a valid argument out of falsehoods with their own hands, the distinction stops being a rule and becomes something they can do.
- **Hammer Shock 3 with the same-shape move.** The true-true-true invalid argument is the hardest. When a learner insists it must be valid because everything's true, don't argue; hand them the dog/cat counterexample with the identical shape and a false conclusion, and let the same shape betraying them do the teaching. Then ask: "So did the conclusion follow, or did it just happen to be true?"
- **Use the false-conclusion-points-to-a-false-premise tool.** Give the learner a valid argument with an absurd conclusion and ask: "The reasoning is valid and the conclusion is clearly false, so what do you now know?" Coach them to "a premise must be false," then to hunt the specific one. This converts an abstract distinction into a concrete diagnostic move.
- **Watch for the backward read.** The most common error is "all the statements are true, so it's valid." Name it when it appears: that's reading validity off truth values, which the table forbids. Validity is read off the *shape*, never off the truth values, top or bottom.


## Chapter Summary


This is the spine of the book. Every argument invites two *independent* evaluations: **Question 1**, are the premises true (a question about the world, which logic does not touch), and **Question 2**, does the conclusion follow from them (a question about the shape, which logic owns completely). We named the "yes" to Question 2 **validity**: an argument is valid when it is *impossible* for all its premises to be true and its conclusion false, that is, when granting the premises would force the conclusion. Validity is about the *guarantee*, not about whether the premises are actually true.


Separating the two questions makes the **four shocks** possible: a valid argument can have false premises with a false conclusion (Shock 1) or false premises with a *true* conclusion (Shock 2, the whale); an *invalid* argument can have all true premises and a true conclusion (Shock 3, true by luck, exposed by keeping the shape and changing the content); and the one forbidden combination (Shock 4) is a *valid* argument with all true premises and a false conclusion, which is impossible by definition. From Shock 4 came a tool we'll use constantly: a valid argument with a false conclusion must have at least one false premise. The master table showed exactly one cell marked **NO**, which is why validity can never be read off the truth values and must always be tested on the shape.


Hold the spine as one sentence: *valid is about the shape's guarantee, true is about the world, they are different axes, and the only thing validity forbids is all-true premises with a false conclusion.* In Chapter 5 we complete the core toolkit: **soundness** (valid *plus* actually-true premises, what we ultimately want), and the **counterexample method**, the rigorous way to *prove* an argument invalid rather than merely feel that it is.


---

© Socratopia — socratopia.app← PreviousReconstruction and the Principle of CharityNext →Soundness and the Counterexample Method•*Hold the spine as one sentence: valid is about the shape's guarantee, true is about the world, different axes, and validity forbids only all-true premises with a false conclusion. Next we complete the core toolkit: soundness, and the counterexample method for rigorously proving an argument invalid. Want to drill it together?

Download FreeSocratopia · No reading required · No language barrier