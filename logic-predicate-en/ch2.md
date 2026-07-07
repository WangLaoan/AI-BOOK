# Chapter 2: Names and Predicates: Cracking the Atom


Last chapter we found a scandal: an argument we'd bet our lives on ("All men are mortal; Socrates is a man; so Socrates is mortal") that our best logic so far calls *invalid*, because it cannot see inside a simple statement. We promised to crack the atom open. This chapter makes the first incision.


We start small and concrete, with the simplest thing language does: point at one object and say something about it. "Socrates is mortal." "The number 7 is prime." "Paris is in France." Every one of these has the same hidden shape (*an object, and a property attributed to it*), and once we can write that shape down, we will have taken the first real step past propositional logic. By the end of the chapter you'll be reading and writing expressions like $M(s)$
## 2.1 Naming an object


Look again at "Socrates is mortal." There are two jobs being done. One word, **Socrates**, *picks out an individual*: it points at exactly one thing in the world and says "that one." The rest, **is mortal**, *says something about* whatever is pointed at. Logic until now had no way to do the first job at all. Propositional logic could only handle whole statements; it had no machinery for *referring to an individual thing.* That is the first gap we close.


### Definition: Name (Constant)


A **name**, or **constant**, is a symbol that refers to one specific object in our domain of discussion. We write names as **lowercase letters**, often the first letter of the thing named: $s$
In plain language: a constant is a logician's proper noun. It is a finger pointing at one particular thing and holding still. Just as "Socrates" always means the same philosopher every time it appears in a paragraph, the constant $s$
A few ground rules, each of which will earn its keep later:


- **One name, one object, throughout a piece of reasoning.** If $s$
**A name picks out an object that exists in our *domain***, the collection of things we've agreed to talk about. If we're doing the logic of arithmetic, the domain is the numbers, and our constants name numbers. If we're talking about the people at a dinner party, the domain is those people. We'll make the domain precise in Chapter 4 (it turns out to matter enormously for the quantifiers); for now, just hold the intuition: *names point at members of whatever world we're reasoning about.*


## 2.2 Predicates: the unfinished sentence


Now the second job: saying something *about* the named object. Look at "**is mortal.**" By itself it is not a statement: it can't be true or false, because it isn't *about* anything yet. It is a sentence with a hole in it:


> ____ is mortal.


Drop "Socrates" into the hole and you get a complete, evaluable statement: "Socrates is mortal" (true). Drop in "the number 7" and you get "7 is mortal" — a complete statement, this time absurd, hence false, but still a perfectly definite statement with a truth value. This is the deep idea: a property is a *function from objects to statements.* Feed it an object, get back something true or false.


### Definition: Predicate


A **predicate** is an expression with one or more blanks that becomes a complete statement when each blank is filled by a name (or, later, bound by a quantifier). We write predicates as **capital letters**, and we write the blanks as arguments in parentheses after the letter. A predicate with one blank is a **one-place** (or *unary*) predicate, expressing a **property**.


So "____ is mortal" becomes the one-place predicate $M(\;)$
$M(s)\quad\text{means}\quad\text{"Socrates is mortal."}$