# Chapter 4: All and Some: ∀ and ∃


We have spent three chapters earning the right to this one. We opened the atom and found objects, properties, and relations; we built names to point at objects and variables to mark the empty slots where objects go. Twice now we've hit the same wall: "All men are mortal" (Chapter 2) and "every boy loves some girl" (Chapter 3) both needed something we didn't have — a way to say *all* or *some* without naming anyone. This chapter hands you that something. It is two symbols, **∀** and **∃**, and they are the heart of the entire logic. Everything before now was preparation; everything after is consequence.


## 4.1 The two great words


Step back from the symbols for a moment and feel the two ideas. Almost every general claim humans make comes in one of two flavors:


- **Universal**, a claim about *everything* (in some domain): "all men are mortal," "every prime above two is odd," "nothing is faster than light," "each guest got a gift." The mark of a universal claim is that *no exception is allowed*: one counterexample sinks it.
- **Existential**, a claim that *at least one* thing exists: "some politicians are honest," "there is a prime between 8 and 12," "something is rotten in Denmark," "a few birds can't fly." The mark of an existential claim is that *one witness is enough*: a single example confirms it.


These two (*all* and *some*, the universal and the existential) are the **quantifiers**, so called because they answer the question "how *many* of the domain?" with the two answers logic most cares about: *all of them* and *at least one of them.* Predicate logic is sometimes called *quantificational logic* or *first-order logic* precisely because these two words are its engine. Volume I's A/E/I/O categorical statements were a first, restricted brush with them; now we get the unrestricted, fully general version that can reach into relations and across infinite domains.


We give each its own symbol, declared, you'll recall, as series standard all the way back in Volume I, and now finally put to work:


### Definition: The Universal Quantifier (∀)


The symbol **∀**, read "**for all**" or "**for every**," asserts that what follows holds of *every* object in the domain. Written before a variable, **∀x** binds that variable and means "for every object $x$
$\forall x\, M(x)$