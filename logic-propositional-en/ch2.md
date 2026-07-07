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