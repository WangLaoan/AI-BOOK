# Chapter 7: The Four Categorical Statements


A sign at the door of a members' club reads:


> **Only members may enter.**


A guest reads it and reasons: "It says only members may enter. I'm not a member, so I can't go in." Correct. But now a *member* reads it and reasons: "It says only members may enter. I'm a member, so I may enter." And *that* is a mistake, though almost everyone makes it. The sign does not promise that members may enter; a member could still be barred for wearing sandals, or for owing dues. "Only members may enter" tells you that being a member is *required* to enter, not that it's *enough*. It rules out non-members; it makes no promise about members.


Here's the unsettling part. Both readers used the same short, familiar sentence, and one of them silently flipped it into a different claim, the claim that "all members may enter," which the sign never made. The little words we generalize with, *all, some, only, no, none but*, are slippery, and in real reasoning the slip is invisible and expensive. To reason about categories rigorously, we need to pin these statements down so precisely that the flip becomes impossible. That is what categorical logic does, and it starts by noticing that an astonishing amount of everyday reasoning is built from just *four* basic kinds of statement.


## 7.1 Why four, and what they share


Every one of the four standard forms relates two **categories** (also called **terms**): a **subject** term and a **predicate** term. In "All dogs are mammals," the subject term is *dogs* and the predicate term is *mammals*. A categorical statement says something about how the subject category sits inside, outside, or overlapping the predicate category.


Statements vary along two axes, and crossing the two axes gives exactly four combinations, no more.


- **Quantity:** is the statement about *all* of the subject (**universal**) or only *some* of it (**particular**)?
- **Quality:** does it *affirm* a link to the predicate (**affirmative**) or *deny* one (**negative**)?


Two choices of quantity times two choices of quality equals four forms. They have been labeled, since the Middle Ages, with four letters: **A, E, I, O**. The labels aren't random. Medieval logicians, writing in Latin, took the two affirmative labels **A** and **I** from the vowels of *affirmo* ("I affirm") and the two negative labels **E** and **O** from *nego* ("I deny"). It's a thousand-year-old mnemonic, and it still works.


## 7.2 The four forms


Here are all four, with their standard skeletons. We'll use **S** for the subject term and **P** for the predicate term.


### Definition: The Four Categorical Statements


| Label | Quantity | Quality | Standard form | Example |
|---|---|---|---|---|
| **A** | universal | affirmative | **All S are P** | All dogs are mammals. |
| **E** | universal | negative | **No S are P** | No dogs are reptiles. |
| **I** | particular | affirmative | **Some S are P** | Some dogs are pets. |
| **O** | particular | negative | **Some S are not P** | Some dogs are not pets. |


Read each one carefully, because the precise meaning matters more than the familiar words suggest.


- **A, "All S are P":** every member of S is also in P. There is no S that fails to be P. (All dogs are mammals: pick any dog, it's a mammal; no dog is left outside the mammals.)
- **E, "No S are P":** S and P share *no* members at all; the two categories are completely separate. (No dogs are reptiles: not a single thing is both.) Note that E is genuinely *universal*, it's a sweeping claim about *every* S, namely that none of them made it into P.
- **I, "Some S are P":** *at least one* member of S is also in P. In logic, "some" means "at least one", *not* "some but not all," and not "a few." (Some dogs are pets: there exists at least one dog that is a pet. This stays true even if, in fact, *all* dogs were pets.)
- **O, "Some S are not P":** at least one member of S is *not* in P, at least one S falls outside P. (Some dogs are not pets: there exists at least one dog that isn't a pet.)


Two of these readings routinely trip people up, so we'll dwell on them.


**"Some" means "at least one," full stop.** In ordinary speech, "some students passed" often hints "but not all of them." Logic strips that hint away. The I statement "Some S are P" claims only that the overlap is *not empty*, at least one thing is in both. It carries *no* suggestion that the rest of S is outside P. So "Some dogs are mammals" is *true* (at least one dog is a mammal), even though, in reality, *all* dogs are mammals. This feels strange at first, but the strictness is exactly what makes the system reliable: I says "the overlap exists," and nothing more.


**A and E are about *every* member of S, but say nothing, yet, about whether any S exists.** "All unicorns are white" makes a sweeping claim, *no* unicorn is non-white, but does it promise that unicorns *exist*? Your intuition may already be flickering here, and you're right to notice it. We're going to leave that question deliberately open for now and hand it the full, dramatic treatment it deserves in Chapter 10, where it turns out to be the hinge on which the whole system swings. For this chapter, read A as "there is no S that fails to be P" and E as "there is no S that is also P," the safe readings, and hold your curiosity about empty categories; it will be richly rewarded.


## 7.3 Translation: getting real sentences into form


Real sentences almost never arrive in clean "All S are P" dress. The skill, and it is a skill, of categorical logic begins with **translation**: rewriting an everyday sentence into one of the four standard forms *without changing its meaning*. Most of the time this is easy. The traps are worth memorizing, because each one is a place where careful people regularly flip a statement into a different claim.


**Trap 1: "Only" and "none but" reverse subject and predicate.** This is the members'-club trap, and the reversal is the whole point: "Only S are P" means "All P are S," with the subject and predicate *swapped*. "Only members may enter" does *not* say all members may enter; it says everyone who may enter is a member.


- "Only members may enter" = "All who may enter are members" (**A**, with *enterers* as subject, *members* as predicate). It rules out non-member enterers; it does *not* say all members may enter.
- "None but the brave deserve the fair" = "All who deserve the fair are brave."


Whenever you see *only* or *none but*, translate to an A statement and *flip the order*. Reach for this consciously every time; the reversal is invisible if you don't.


**Trap 2: "All ... are not" is ambiguous, and usually means O or E, not A.** "All that glitters is not gold" does *not* mean "everything glittering is non-gold." It means "*Not all* that glitters is gold," that is, "Some glittering things are not gold" (**O**). English lets the "not" float to the wrong spot. Read for the intended meaning: usually "all S are not P" is really "not all S are P" (**O**), or sometimes a flat "No S are P" (**E**). Disambiguate before you formalize.


**Trap 3: Singular statements ("Socrates is a man") are treated as universal.** A statement about one named individual, "Socrates is mortal," "This dog is friendly", is handled by treating the individual as a one-member category: "All things-identical-to-Socrates are mortal" (**A**). It may look like a particular ("it's just one thing"), but logically it behaves as a universal A, because it's a claim about *all* (both) of that single-member category. (And its negation, "Socrates is not mortal," becomes the E form "No things-identical-to-Socrates are mortal.")


**Trap 4: Words other than "all/some/no" carry quantity.** English hides its quantifiers in many costumes. Translate by meaning:


- *Every, each, any, whoever, anything that, a (in the generic sense)* → universal A. ("Whoever hesitates is lost" = "All who hesitate are lost"; "A whale is a mammal" = "All whales are mammals.")
- *No one, nothing, never, nobody who* → universal negative E. ("Nothing cheap is good" = "No cheap things are good things.")
- *A few, there exist, at least one, many* → particular affirmative I; the same words with a negation (*some ... are not*, *a few ... aren't*) → particular negative O. Be careful with *most*: "most S are P" entails the I statement "some S are P" (and nothing about O), because categorical logic can't express "most", so we keep only what it does entail.
- *Temporal and spatial words* are quantifiers too: *always, whenever* → "all times/cases"; *sometimes* → "some times/cases"; *wherever* → "all places." ("She's always late" = "All occasions involving her are occasions when she's late.")


**A practical translation recipe:** for any sentence, ask three questions in order. (1) What are the two *categories* (subject and predicate)? (2) Is it *universal* or *particular* (does it cover all of the subject, or just some)? (3) Is it *affirmative* or *negative*? Those three answers pick out exactly one of A, E, I, O. Then check for the traps, especially *only/none but* (reverse) and *all...not* (probably O).


### Common Misconception


**"'Some S are P' implies 'some S are not P' (because if it were all of them, you'd have said 'all')."** This is the most natural error in the whole chapter, and it imports a conversational hint into a place that forbids it. In ordinary talk, saying "some of the guests have arrived" does suggest the rest haven't, otherwise, why not say "all"? But that's a fact about polite conversation, not about logic. The I statement "Some S are P" asserts *only* that the overlap is non-empty, at least one S is P, and is completely silent about the others. So "Some S are P" and "Some S are not P" (the I and the O) are *independent*: both can be true (some dogs are pets, some aren't), and "Some S are P" can be true while "Some S are not P" is false (some dogs are mammals, true; but "some dogs are not mammals" is false). Reading the O into the I is how solid-looking inferences quietly go wrong, and we'll see it cause real trouble when we reach the syllogism. Train yourself now: I means "at least one, and I'm saying nothing about the rest."


## 7.4 Why this scaffolding is about to pay off


Reducing the wild variety of statements to four rigid forms can feel like a loss, and a fair question is whether real reasoning fits into four little boxes. The honest answer (Thread C, as always) is: not *all* of it, categorical logic can't handle "if...then," or compound statements, or relations like "taller than," which is exactly the honest limit we'll feel in Chapter 17 and which Volume II will fix. But an astonishing amount of everyday reasoning about *categories*, about what falls under what, who counts as which, whether two groups overlap, *does* fit, and once it's in this clean form, something wonderful becomes possible: we can *draw* these statements as pictures, *compute* their relationships, and *test* arguments built from them with mechanical certainty. The rigidity is the price of the rigor, and the rigor is what lets us finally make the validity check (Question 2 from Chapter 4) into a precise, visual, provable procedure. The next chapter cashes in the first installment: we give each of A, E, I, O a picture, the two-circle Venn diagram, and the slippery little words become regions you can see.


## 7.5 Exercises


### Concept Check


**Q1.** Name the four categorical forms by letter, give the standard skeleton of each, and say what quantity and quality each one has. Where do the letters A, E, I, O come from?


Hint
Two axes: quantity (universal/particular) and quality (affirmative/negative). The letters come from two Latin words.


**Answer:**


- **A**, "All S are P", universal affirmative.
- **E**, "No S are P", universal negative.
- **I**, "Some S are P", particular affirmative.
- **O**, "Some S are not P", particular negative.


The letters come from two Latin words: **A** and **I** (the two affirmatives) from the vowels of *affirmo*, "I affirm"; **E** and **O** (the two negatives) from *nego*, "I deny." Quantity is whether the statement is about *all* of the subject (universal: A, E) or only *some* of it (particular: I, O); quality is whether it *affirms* a link to the predicate (affirmative: A, I) or *denies* one (negative: E, O).


**Q2.** Translate each into standard categorical form and give its letter: (a) "Every prime greater than 2 is odd." (b) "No reptiles are warm-blooded." (c) "Some politicians are lawyers." (d) "Some imported cars are not fuel-efficient."


Hint
Identify subject and predicate, then quantity and quality.


**Answer:**
(a) "All primes greater than 2 are odd numbers." Form **A** (universal affirmative). Subject: primes greater than 2; predicate: odd numbers.
(b) "No reptiles are warm-blooded things." Form **E** (universal negative).
(c) "Some politicians are lawyers." Form **I** (particular affirmative).
(d) "Some imported cars are not fuel-efficient things." Form **O** (particular negative).


### Application Problems


**Q1.** Translate each into a standard categorical form, watching for the traps: (a) "Only ticket-holders are admitted." (b) "All that glitters is not gold." (c) "Whoever finishes first wins a prize." (d) "Nothing worth having comes easy."


Hint
(a) is an "only" reversal; (b) is the "all...not" ambiguity; (c) and (d) hide their quantifiers in other words.


**Answer:**
(a) **Trap 1 (only reverses):** "Only ticket-holders are admitted" = "All who are admitted are ticket-holders." Form **A**, with *admitted persons* as subject and *ticket-holders* as predicate. (It does *not* say all ticket-holders are admitted.)
(b) **Trap 2 (all...not):** the intended meaning is "Not all that glitters is gold," i.e. "Some glittering things are not gold." Form **O**. (Reading it as "No glittering things are gold," E, would be false and isn't what the proverb means.)
(c) **Trap 4 (hidden quantifier):** "whoever" is universal: "All who finish first are prize-winners." Form **A**.
(d) **Trap 4 + negative:** "nothing" is a universal negative: "No things worth having are things that come easy." Form **E**.


**Q2.** Explain, using the precise logical meaning of "some," why "Some whole numbers are even" is true, and why someone who concludes from it that "Some whole numbers are not even" has made an error of reasoning, even though that second statement happens to be true.


Hint
What exactly does the I statement claim? What does it leave unsaid? Is the second statement's truth *established by* the first?


**Answer:** "Some whole numbers are even" is an **I** statement, claiming only that *at least one* whole number is even, which is plainly true (2 is even). That's all it claims; it says nothing about whether other whole numbers are or aren't even. Concluding "Some whole numbers are not even" (an **O** statement) *from* the I statement is an error because the I statement gives no information about the non-even ones, it asserts the overlap with "even" is non-empty and is silent about everything else. The O statement is indeed true (3 is not even), but its truth rests on a *separate* fact about the world (the existence of odd numbers), not on anything the I statement established. This is the Common Misconception in action: the inference "some are, therefore some aren't" smuggles in a conversational hint ("if it were all, you'd have said all") that logic explicitly refuses. Getting a true conclusion here is Shock 3 from Chapter 4, true by luck, not by valid inference. The I and O statements are logically independent, and treating one as evidence for the other is exactly the kind of leak the rest of this book trains you to catch.


### Think Deeper


**Q1.** Categorical logic forces every statement into one of four rigid forms, and can't express "most," "exactly three," "more than half," or "if...then." That's a lot to give up. Yet this system dominated logic for over two thousand years, from Aristotle to the nineteenth century. What does that long reign suggest about the trade-off between a system's *expressive power* (how much it can say) and its *rigor* (how precisely it can reason about what it does say)? And why might it be wise, even today, to learn this limited system first?


Hint
Think about what you gain by working in a small, fully-controlled system before tackling a bigger, messier one. Consider the relationship between "fits in four boxes" and "can be checked by a diagram."


**Discussion:** The long reign is genuinely informative. Categorical logic survived two millennia not because no one noticed its limits, Aristotle himself knew it couldn't handle every argument, but because within its domain it was *complete, rigorous, and teachable* in a way nothing else was until the modern era. That points to a deep trade-off: a system that tries to say *everything* is hard to reason about with certainty, while a system that says *less* can often reason about that less with total reliability. The four forms are restrictive precisely *because* they're so controlled, and the control is what lets us, as the next chapters show, settle any categorical argument's validity with a drawn diagram. Expressive power and mechanical rigor pull against each other, and categorical logic bought its astonishing rigor by paying in expressiveness.


Why learn it first today, when more powerful logics exist? Three reasons, each one a theme of this book. First, *pedagogically*, a small system you can fully master beats a large one you half-understand: every concept this volume teaches, validity, distribution, the diagram test, the empty-class subtlety, appears here in its simplest, most visible form, and carries over to the richer logics of Volumes II and III. Second, *honesty about limits is itself a skill* (Thread C): feeling exactly where categorical logic *fails*, on "if...then," on relations, is the best possible motivation for the tools that fix it, which is why we end the volume by feeling that failure rather than hiding it. Third, the discipline of *translation*, of pinning a slippery sentence to a precise form, is the single most transferable habit in all of logic, and the four-box system is where it's cleanest to practice. A system's worth isn't only its reach; it's also how completely you can trust it within its reach, and the wisdom of starting small is that mastery transfers upward, while confusion does not.


## Conversation Seeds


*Prompts and model moves for the companion. This chapter installs the four forms and the translation skill. The two highest-value coaching targets are the strict meaning of "some" (I does not imply O) and the translation traps (especially "only" reversal). Drill translation as a doing-skill.*


- **Start from the felt ambiguity.** Open with the members'-club sign or a fresh "only" sentence and ask the learner what it permits and forbids. The goal is for them to *feel* a familiar sentence flip into a different claim, which is the motivation for needing precise forms. Don't hand them the four forms cold.
- **Drill the strict "some."** Whenever a learner treats "Some S are P" as implying "Some S are not P," stop and probe: "Could 'some dogs are mammals' be true even if *all* dogs are mammals?" Lead them to "yes, I just means at least one." This single point prevents a whole class of later syllogism errors.
- **Make translation a hands-on loop.** Give the learner messy sentences ("Nobody who cheats prospers," "Only the paranoid survive," "Whales are mammals," "Not all heroes wear capes") and have them produce form + letter, then check the traps. Reward conscious use of the recipe (categories, then quantity, then quality, then trap-check).
- **Catch the 'only' reversal every time.** This is the most expensive translation error. When a learner translates an "only" sentence, ask them to state both what it *does* and *doesn't* claim, so the non-reversal of "all members may enter" stays vivid.
- **Defer the empty-class question, but honor it.** If a sharp learner asks "but does 'All unicorns are white' assume unicorns exist?", praise the question and tell them it's the hinge of Chapter 10, don't resolve it here. Marking it as a coming payoff keeps the motivate-before-formalize spirit and builds anticipation for the Boolean shock.


## Chapter Summary


The little words we generalize with, *all, some, only, no, none but*, are slippery, and in real reasoning the slips are invisible and costly (the members'-club sign silently flips "only members may enter" into "all members may enter"). Categorical logic tames them by reducing statements about categories to just **four** standard forms, got by crossing two axes: **quantity** (universal vs. particular) and **quality** (affirmative vs. negative). They are **A** (All S are P, universal affirmative), **E** (No S are P, universal negative), **I** (Some S are P, particular affirmative), and **O** (Some S are not P, particular negative), labeled from the Latin *affirmo* (A, I) and *nego* (E, O). Each relates a **subject** term S and a **predicate** term P.


The precise readings matter: **I's "some" means "at least one,"** with no hint about the rest, so "Some S are P" does *not* imply "Some S are not P" (the chapter's central misconception). A and E are sweeping claims about *every* S, and we deliberately left open whether they assume any S *exists*, a question saved for Chapter 10's empty-class shock. The chapter's working skill is **translation**: rewriting real sentences into standard form via the recipe (find the categories, then quantity, then quality), while watching the traps, *only/none but* **reverse** subject and predicate (A), *all...not* usually means **O**, singular statements behave as **A**, and quantity hides in words like *every, whoever, nothing, always*.


This rigid four-box scaffolding is the price of rigor, and the rigor is about to pay off spectacularly. In Chapter 8 we give each of A, E, I, O a *picture*, the two-circle Venn diagram, turning the slippery words into regions you can see, shade, and reason about, the first step toward testing whole arguments with a drawing.


---

© Socratopia — socratopia.app← PreviousDeductive, Inductive, AbductiveNext →Picturing Statements: Venn Diagrams for A, E, I, O•*Some S are P never quietly implies some S are not P, and that precise reading of some is the chapter's easiest trapdoor. Next we give each of A, E, I, O a Venn picture, turning slippery words into regions you can shade and see; want to sketch one first?

Download FreeSocratopia · No reading required · No language barrier