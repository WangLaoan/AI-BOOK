# Chapter 8: Interpretations and Countermodels


We can now *say* almost anything in predicate logic. The remaining question is the one this whole series has been about since Volume I: which **arguments** are **valid**? When does a set of predicate-logic premises genuinely *force* a conclusion, and when does the conclusion merely tag along without being compelled?


In Volume I we answered "invalid" by finding a **counterexample**: an instance with the same form, true premises, and a false conclusion. In Volume II we answered "invalid" by finding a **bad row** of a truth table, an assignment of truth values making the premises true and the conclusion false. This chapter gives predicate logic's version of the same idea, and it is the most powerful of the three: the **countermodel**, a small imagined world in which the premises all hold and the conclusion fails. You already built one in Chapter 6 (the love-ring that broke "everyone loves someone ⟹ someone is loved by all"). Now we make it a method. By the end you'll be able to take a plausible-sounding predicate argument and either feel its validity or *kill it stone dead* with a three-element world; and crucially, you'll learn to *verify* your countermodel element by element, because an unchecked countermodel is worse than none.


## 8.1 What makes a predicate argument valid


First, the definition we're testing against. It is the same spine (*validity is about form, valid = no counterexample possible*) recast for predicate logic in terms of **interpretations** (also called **models**).


### Definition: Interpretation (Model)


An **interpretation** (or **model**) for a set of predicate-logic statements consists of:


1. a **domain**, a nonempty collection of objects to quantify over; and
2. an **assignment** giving meaning to each non-logical symbol: each **name** (constant) is assigned a specific object in the domain; each **one-place predicate** is assigned a set of objects (the ones it's true of, its *extension*); each **relation** is assigned a set of ordered tuples (the pairs/triples it holds of).


Given an interpretation, every *closed* statement of the logic comes out **true** or **false** in it, computed from the assignments by the meanings of the connectives and quantifiers.


In plain language: an interpretation is a *completely specified little world.* You say what objects exist (the domain), who each name points to, and exactly which objects have each property and which stand in each relation. Once all that is fixed, there's no ambiguity left; every statement is definitely true or false in that world. Our love-ring of Chapter 6 was an interpretation: domain {Alex, Bo, Cleo}, and $L$
Now validity:


### Definition: Validity and Countermodel (Predicate Logic)


An argument (premises $\Rightarrow$
This is exactly the validity-vs-truth spine, lifted to its most general form. Valid still means "the form guarantees the conclusion," now "guarantees across all possible worlds." And to *refute* a claim of validity you need just one bad world, exactly as Volume I needed one counterexample and Volume II one bad row. The asymmetry of Chapter 4 returns with a vengeance here: **proving validity** means surveying *all* interpretations (a universal claim, hard, the job of Part 5's proofs), while **proving invalidity** means exhibiting *one* countermodel (an existential claim, a single witness, the job of this chapter). One countermodel, fully checked, settles invalidity forever. That's the leverage.


## 8.2 Building a countermodel: the craft


Here is the method, then a worked example. To show an argument invalid:


1. **Aim for small.** Try a domain of one object; if that can't separate premises from conclusion, try two, then three. Almost every invalid predicate argument at this book's level has a countermodel with one, two, or three objects. Big worlds are rarely needed and always harder to check.
2. **Make the premises true and the conclusion false.** Choose the extensions of the predicates and relations deliberately so that every premise comes out true and the conclusion comes out false. This is a *design* problem; you're engineering a world to order.
3. **Write the world out explicitly.** State the domain, every name's referent, and every predicate's exact extension. No hand-waving; a countermodel you can't write down fully is a countermodel you can't trust.
4. **Verify, element by element.** Check *each* premise is true and the conclusion is false *in your world*, computing through the quantifiers concretely. This step is non-negotiable: an unverified countermodel is the single most common source of error in this part of logic, because it's easy to *think* you've made the premises true when one of them quietly fails.


Let's run it on a real argument. Consider:


> Some students are athletes.
> Some athletes are scholarship-holders.
> Therefore, some students are scholarship-holders.


This *feels* like it might be valid (it has the rhythm of a syllogism), but recall the Chapter 1 warning about two "some"s not having to overlap. Let's translate ($S$
$\text{Premises: }\exists x\,(S(x)\land A(x)),\ \ \exists x\,(A(x)\land H(x)).\qquad \text{Conclusion: }\exists x\,(S(x)\land H(x)).$← PreviousNo, Only, Any, and Counting a LittleNext →No Decision Procedure: A First Look at Undecidability•*A deep asymmetry runs through it all: invalidity is existential, settled by one countermodel; validity is a universal claim over infinitely many worlds, never settled by confirming models, it needs a proof. Two tools attack one question from opposite ends, do they always agree? That's Gödel's completeness theorem in Chapter 15. Want to sit with that cliffhanger first?

Download FreeSocratopia · No reading required · No language barrier