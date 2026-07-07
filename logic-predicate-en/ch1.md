# Chapter 1: The Argument We Still Can't Prove


Here is an argument. Read it once, at normal speed, the way you would read it in a book or hear it in a conversation:


> All men are mortal.
> Socrates is a man.
> So Socrates is mortal.


If you have a pulse, you believe it. Not "find it plausible"; you would stake your savings on it. The conclusion does not merely *happen* to be true; it is *forced*. If the first two lines hold, the third cannot fail to hold. This is the gold standard we have been chasing for two volumes: an argument whose **form guarantees the conclusion**, an argument that is, in the exact sense of Volume I, **valid**.


And here is the scandal. The most powerful logical machine we have built so far (the propositional logic of Volume II, the logic of *and*, *or*, *not*, and *if*) **cannot prove it.** Worse than that: handed this argument, propositional logic shrugs and pronounces it *invalid.*


This chapter is about why that happens, what it reveals, and what we are going to do about it. The answer will occupy the rest of this book, and it will carry us further than you might expect: past the logic of "all" and "some," past the most powerful reasoning system humans have ever found, and all the way to a 1931 theorem that tells us, with perfect rigor, exactly where logic's power *ends.* But it starts here, with three sentences about a dead Greek that our best logic cannot certify.


## 1.1 Why propositional logic goes blind


Let us watch the failure in slow motion, because the failure is the whole point.


Volume II taught us to find the logical skeleton of a statement by locating its **connectives** (*not*, *and*, *or*, *if…then*) and treating everything between them as an unbreakable unit, an atom, which we label with a single capital letter. "It is raining and the streets are wet" has a skeleton: $R \land W$
Now apply that lens to our three sentences. What connectives appear in "All men are mortal"? None. There is no *and*, no *or*, no *if*. So propositional logic must treat the entire sentence as a single atom. Call it $P$
> $P$


Stare at that. From $P$
The machine is not malfunctioning. It is **blind**, blind by design. It sees the connectives *between* statements and is constitutionally unable to see the structure *inside* one. And all the action in the Socrates argument is inside. The word **all** in the first line, the way **man** appears in both the first and second lines (once as a class, once as a property of Socrates), the way **Socrates** is a specific individual the third line is also about: none of it registers. Propositional logic reads "All men are mortal" the way you would read a word in a language you don't speak: as an undifferentiated blob of sound.


> **Thread A: Open the atom (launched here).** This is the third turn of a lens that has been deepening for three volumes. Volume I taught you to see an *argument's* shape: premises, conclusion, the form that links them. Volume II went one level finer and saw the shape *within* compound statements, the *and*s and *if*s that bolt simple statements together. But both volumes stopped at the simple statement, the atom, and called it indivisible. This volume **cracks the atom open.** Inside we will find objects, the properties and relations we ascribe to them, and above all the two great quantity-words, *all* and *some*. Each volume has pointed the same x-ray one layer deeper. Here it reaches the bottom, and then, astonishingly, turns and points at *itself.*


## 1.2 What's actually inside the atom


So let us do the forbidden thing and look inside "All men are mortal." What is in there?


First, there are **objects**, the things the statement is about. Socrates is an object. So is every other man, and for that matter every mortal thing. Logic until now has had no way to *refer* to an individual object; it only had whole statements. We will fix that in Chapter 2 with **names**.


Second, there are **properties**, the things we say *about* objects. "…is mortal" is a property; so is "…is a man." A property is a kind of unfinished sentence with a hole in it: "____ is mortal" becomes a complete statement only once you drop an object into the blank. "Socrates is mortal" is what you get by putting Socrates in the hole of "____ is mortal." We will capture properties in Chapter 2 with **predicates**.


Third (and this is the expressive leap that *nothing* in the previous two volumes could make), there are **relations**, properties that need *more than one* object to complete them. "____ loves ****" has two holes. "**** is between ____ and ____" has three. Relations are where ordinary reasoning lives ("every student admires some teacher," "no number is larger than every number"), and Chapter 3 will show you that they are precisely what syllogisms and propositional logic could never touch.


Fourth, and most importantly, there are the two little words that turn a property into a sweeping claim: **all** and **some**. "____ is mortal" is about no one in particular. But put "all men" in front and you have made a claim about *every man at once*; put "some man" and you have claimed *at least one*. These two words (logicians call them **quantifiers**) are the secret engine of the Socrates argument and of nearly all serious reasoning. They are so central that this entire logic is named for them: **predicate logic**, the logic of predicates *and quantifiers*, also called **first-order logic**. Chapter 4 introduces the two symbols that capture them, **∀** ("for all") and **∃** ("there exists").


Once we can write objects, properties, relations, and quantifiers, the Socrates argument stops being three blank atoms. Its real skeleton (the one propositional logic couldn't see) turns out to be something like: *every object that is a man is also mortal; Socrates is a man; therefore Socrates is mortal.* Written in the notation we'll build, that is


$\forall x\,(\text{Man}(x) \to \text{Mortal}(x)),\quad \text{Man}(s),\quad \therefore \text{Mortal}(s).$← PreviousPrefaceNext →Names and Predicates: Cracking the Atom•*Propositional logic goes blind because all the validity-making structure hid inside the atom—objects, properties, and that little word "all." Next chapter we crack the atom open, starting with naming a single object. Want to take that first cut together?

Download FreeSocratopia · No reading required · No language barrier