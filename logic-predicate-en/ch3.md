# Chapter 3: Relations and Variables: The Expressive Leap


In Chapter 2 we learned to write a property of a single object: $M(s)$
Here is the leap in one sentence. So far every statement has been about *one* object at a time. But most of what we reason about concerns *how objects stand to one another*: Aristotle was a student *of* Plato; 3 is less *than* 5; this city lies *between* those two; everyone loves *someone*. These are **relations**, and no logic before predicate logic (not the syllogism, not propositional logic) could express them. We'll see why the inability was fatal, fix it, and along the way meet the last piece of basic notation we need: the **variable**, a new kind of symbol that does *not* name any particular thing, and which will turn out to be exactly what the quantifiers grab hold of.


## 3.1 Two blanks instead of one


Take "Aristotle was a student of Plato." Try to fit it into Chapter 2's mold. The property would be "____ was a student of Plato," fine, a one-place predicate, call it $S_p(\;)$
The honest move is to admit the sentence has **two holes**:


> ____ was a student of ____.


Fill the first with Aristotle and the second with Plato to get our true sentence. Fill them the other way and you get "Plato was a student of Aristotle," a *different* (and false) sentence. So the predicate has two argument-slots, and the *order* of the slots carries meaning.


### Definition: Relation (Many-Place Predicate)


A **relation** is a predicate with two or more blanks. A **two-place** (binary) relation, written $R(x, y)$
So with the key $S(x, y)$


The order point deserves a beat of its own, because it is a workhorse of the whole book. $S(a, p)$
A small fixed cast will help us throughout the book. Meet **Alex, Bo, and Cleo** (constants $a$
> Alex loves Bo: $L(a, b)$


Notice three features we'll lean on later. First, love here is not mutual: $L(a, b)$
## 3.2 Why the syllogism and propositional logic couldn't do this


It is worth being precise about *what* relations buy us, because the gain is the reason predicate logic exists.


Consider this argument:


> Every horse is an animal.
> Therefore, every head of a horse is a head of an animal.


It is valid — obviously, undeniably valid. And yet the entire apparatus of the categorical syllogism from Volume I *cannot certify it.* The syllogism deals in classes (all S are P, some S are P, …) and the simple subject-predicate statements that go with them. But "a head of a horse" hides a *relation* ("____ is a head of ____") and to track the argument you have to follow how the *head-of* relation interacts with the *horse/animal* classes. The syllogism has no slot for a relation; it sees only unanalyzed terms, so it sees "head of a horse" and "head of an animal" as two opaque classes with no logical link, and pronounces the argument unprovable. (This exact example was a famous embarrassment for traditional logic; it took the relational predicate logic of the late nineteenth century to handle it.) Propositional logic, of course, does no better: no connectives, three atoms, "invalid," same blindness as the Socrates case.


The moral is Thread A again, sharpened: the older logics could see *classes of objects* and *combinations of statements*, but not the *relational wiring between objects* — and an enormous amount of real reasoning, and essentially *all* of mathematics, is relational wiring. "Less than," "equals," "is an element of," "divides," "is the derivative of": every one is a relation. The instant you can write $R(x, y)$
> **Thread B — Power and its price.** Where the bill stands: relations just bought us a colossal increase in expressive power, enough, with quantifiers, to express nearly all of mathematics. Keep a mental note of "expressive power purchased here." In Chapter 9 we'll get the first installment of the price (no mechanical test for validity), and in Part 7 the final invoice (Gödel). Power is never free in this book; it is just usually worth it.


## 3.3 Variables: symbols that name nothing


We have constants (names of particular objects) and predicates (properties and relations). One piece is missing, and you've half-seen it already: in writing the *pattern* "____ was a student of ____," what should we put in the blanks when we don't want to name anyone in particular, when we want to talk about the slots themselves?


We use a **variable**.


### Definition: Variable


A **variable** is a symbol (we use lowercase letters from the end of the alphabet, **x, y, z**) that marks an argument-place *without naming any particular object.* A variable is a placeholder, a pronoun, a "whatever": it stands where an object would go, but stays empty until either a name is substituted for it or a quantifier (Chapter 4) binds it.


The distinction between a **name** and a **variable** is the single most important new idea in this chapter, so let's make it sharp:


The grammar word for "not yet a statement because a variable is dangling" is **open**. $M(x)$
### Common Misconception


**"A variable $x$ This is a natural import from algebra and it will quietly mislead you, so let's separate the two ideas. In algebra, "$x$
## 3.4 The target on the horizon


We now have every basic ingredient: names, one-place predicates (properties), many-place predicates (relations), and variables (empty slots). To see why we built variables, look at the sentence this chapter has been circling, the one that *only* relational predicate logic can reach:


> Every boy loves some girl.


Try to feel everything packed into it. There's a relation, *loves*, with two slots. There's a sweep over *all* boys ("every"). There's a claim, for each such boy, that *at least one* girl exists whom he loves ("some"). And (the subtle part that will occupy all of Chapter 6) the "some girl" can be a *different* girl for each boy, or the *same* girl for all of them, and the English is genuinely ambiguous between these. None of this (the relation, the two quantities, the interaction between them) can even be *written down* without variables to mark the slots that "every" and "some" will reach into. In the notation we're about to complete, the most natural reading is


$\forall x\,\bigl(\text{Boy}(x) \to \exists y\,(\text{Girl}(y) \land L(x, y))\bigr),$← PreviousNames and Predicates: Cracking the AtomNext →All and Some: ∀ and ∃•*We now hold every basic ingredient: names, properties, relations, variables. Variables exist so the quantifiers have slots to reach into. Next chapter the two quantifiers themselves—for-all and there-exists—finally arrive. Ready to meet them?

Download FreeSocratopia · No reading required · No language barrier