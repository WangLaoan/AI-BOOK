# Chapter 9: No Decision Procedure: A First Look at Undecidability


This is a short chapter about a large fact. We've spent four chapters building the power of predicate logic (relations, quantifiers, multiple generality, countermodels), and at the end of the last one we hit a wall: there seems to be no *mechanical* way to certify that a predicate argument is valid, the way Volume II's truth tables mechanically certified propositional validity. This chapter looks at that wall and reports what's behind it. The news is startling: the wall is not a temporary gap in our cleverness. It is *permanent*, and *provable*. Predicate logic is **undecidable**: there is no algorithm, none, ever, that decides for every predicate-logic statement whether it is valid. This is the first installment of Thread B's "power has a price," and it is the appetizer for the feast of limits in Part 7.


We'll state the fact carefully (precision is everything from here on, per Thread C), see *why* it's plausible by contrasting predicate logic with the decidable propositional logic below it, and place it exactly relative to the Gödel results to come, so the two are never confused.


## 9.1 What "decidable" means


First, the concept. In Volume II, propositional logic had a wonderful feature: a *decision procedure.*


### Definition: Decision Procedure; Decidable


A **decision procedure** for a class of questions is a mechanical method (an algorithm, a finite recipe a machine could follow with no insight or luck) that, applied to any question in the class, is *guaranteed to halt after finitely many steps* and output the correct yes-or-no answer. A class of questions is **decidable** if it has a decision procedure, and **undecidable** if it provably has none.


The key words are *guaranteed* and *halt*. A decision procedure can't just usually work, or work if you're clever; it must *always terminate* with the right answer, on *every* input, no matter how large. Propositional logic's validity question is decidable, and the decision procedure is exactly the **truth table**: given any propositional argument, build its (finite) truth table, scan every row, and answer "valid" if no row has true premises with a false conclusion, "invalid" otherwise. This always halts (a formula with $n$
The question of this chapter: does predicate logic have the same luxury? Is there a decision procedure for *predicate*-logic validity, some algorithm that, handed any argument with quantifiers and relations, always halts and correctly says "valid" or "invalid"?


## 9.2 Why the truth table can't be lifted


Your first hope would be to lift the truth-table method. It fails, and seeing *why* it fails is half of understanding undecidability.


A truth table works because a propositional argument has *finitely many* relevant possibilities: $n$
1. **Domains come in every size.** An interpretation can have a domain of 1 object, or 2, or 17, or infinitely many (the whole numbers). To check validity by surveying interpretations, you'd have to check domains of *every* size, and there is no largest size to stop at. The "table of all interpretations" has no finite number of rows; it doesn't even have a *countable list* you could march through and finish.
2. **Some invalid arguments are only refuted by infinite worlds.** This is the genuinely deep part. There exist predicate arguments that are invalid (they *do* have a countermodel) but *every* countermodel is **infinite**; no finite world refutes them. (A classic example involves a relation forced to be like "less than" on an endless sequence: you can write premises satisfiable only in an infinite domain.) So even a procedure that patiently checked all *finite* domains, 1, 2, 3, …, would *never halt* on such an argument: it would keep finding the premises satisfiable-with-true-conclusion in every finite world and never reach the infinite world that finally breaks it. The search runs forever without an answer.


So the truth-table strategy doesn't merely get slow; it *fails to terminate*. And termination, recall, is the whole point of a decision procedure. The finiteness that made propositional logic decidable is exactly what predicate logic, with its unbounded domains, throws away. (This is the precise cash-value of Chapter 8's remark that failing to find a countermodel never proves validity: you can't finish the search.)


But maybe (this is the natural next hope) some *cleverer* algorithm, nothing like a truth table, could still always decide validity. Maybe there's a smart shortcut. The Entscheidungsproblem (German for "decision problem"), posed by David Hilbert and Wilhelm Ackermann in 1928, asked exactly this: *is there an algorithm that decides the validity of any first-order formula?* It was one of the great open questions of the 1920s, and Hilbert expected the answer to be yes. The answer turned out to be no.


## 9.3 The verdict: predicate logic is undecidable


### The Undecidability of First-Order Logic (proved by Church and Turing in 1936)


There is **no decision procedure for the validity of first-order (predicate) logic**: no algorithm that, given any predicate-logic formula, is guaranteed to halt and correctly report whether it is valid. This was proved independently in 1936 by **Alonzo Church** (using his lambda calculus) and **Alan Turing** (using what we now call Turing machines), settling Hilbert and Ackermann's *Entscheidungsproblem* in the negative. Predicate logic is **undecidable**.


Sit with how strong this is. It does not say "we haven't found a decision procedure yet" or "validity is hard to decide." It says, with full mathematical rigor, that *no such procedure can exist*: not now, not ever, not with any amount of cleverness or computing power. To prove a *negative* like this (that a thing is impossible), Church and Turing had to do something remarkable: give a precise mathematical definition of what "an algorithm" or "a mechanical procedure" even *is* (lambda calculus, Turing machines), and then prove that *nothing* satisfying that definition can decide validity. In doing so they founded the theory of computation itself. (Turing's machines, invented for exactly this proof, became the mathematical model of the computer, so the device you may be reading this on owes its conceptual birth to a 1936 theorem about the limits of logic. Power and price, intertwined from the start.)


There is, however, a crucial *consolation* in the result, and it's the seed of the next great theorem. Validity is undecidable, but it is **semi-decidable**: there is a procedure (systematically searching for a proof) that, *if* a formula is valid, will eventually find a proof and halt saying "valid"; it just may run forever on an *invalid* formula without ever being sure. So the *valid* formulas can be mechanically *listed* (enumerated), one after another, by a tireless proof-search; you can confirm validity when it holds, you just can't always confirm invalidity. The valid formulas are, in the technical phrase, *recursively enumerable.* Hold that thought tightly: **"every valid formula can eventually be proved"** is not a triviality; it's a profound theorem in its own right, and it is exactly **Gödel's completeness theorem** (Chapter 15). The semi-decidability we're noting here is the computational shadow of completeness. Undecidability says there's no *full* mechanical test; completeness says the *positive* half (valid ⟹ provable) nonetheless always works. The two fit together precisely, and we'll snap them together in Part 7.


## 9.4 Undecidability is not incompleteness (keep them separate)


This is the one place in the chapter where precision is non-negotiable, because these two famous limits get blurred constantly, and Thread C demands we keep them apart from the start.


- **Undecidability** (proved by Church and Turing in 1936) is about **algorithms**: there is no *mechanical procedure* that decides validity (or, relatedly, provability) for first-order logic. It's a limit on *what can be computed.*
- **Incompleteness** (Gödel, 1931) is about **provability within a system**: any sufficiently strong, consistent, axiomatizable theory of *arithmetic* contains a sentence that is *true but unprovable in that theory.* It's a limit on *what a given axiom system can prove.*


They are *related* — both are limits flowing from the same deep source (self-reference and the power of arithmetic), both shattered Hilbert's dream, and Turing's and Gödel's results illuminate each other — but they are **different theorems about different things**, and saying "Gödel proved logic is undecidable" or "Church proved arithmetic is incomplete" garbles both. A slogan to keep them straight: **undecidability is about the limits of machines; incompleteness is about the limits of axioms.** We'll meet incompleteness properly in Chapter 16 and explicitly re-separate it from undecidability there. For now, file undecidability under "machines/algorithms," and notice we have *not* yet said anything about truth-but-unprovability; that's a different limit, still ahead.


> **Thread B: Power and its price.** The first invoice has arrived, and it's bigger than expected. We bought enormous expressive power (relations, quantifiers, the infinite, from Chapter 3 onward), and the price, due here, is the loss of *decidability*: unlike the modest propositional logic beneath it, predicate logic admits no mechanical validity test, *provably and permanently.* Notice the shape of the trade: propositional logic is *weaker* (can't express relations or "all"/"some" over a domain) but *decidable*; predicate logic is *stronger* but *undecidable.* More power, less mechanical control. That trade is not a coincidence or a temporary state of the art; in Part 7 we'll see it deepen into Gödel's incompleteness, where the same arithmetic power that lets a system say so much is exactly what prevents it from proving all that's true. Power and limit, the two faces, again.


## 9.5 Why this is good news, not bad


It's easy to read this chapter as deflating: logic has a hole in it, machines can't do everything, the dream of mechanizing reason is dead. That's the pop reading, and it's wrong (a warm-up for the much more important "what Gödel does NOT mean" of Chapter 17). The truth is more interesting and more hopeful.


Undecidability does *not* mean predicate logic is broken, unreliable, or unusable. Every valid argument is *still valid*, still provable, still certifiable, by *proof* (Part 5). What's missing is only a *uniform mechanical shortcut* that works on every formula without thought. And honestly, why would we expect one? It would be strange if the full richness of mathematical reasoning, which predicate logic captures, could be reduced to a mindless lookup that a machine completes by rote. Undecidability is, in a sense, a *dignifying* result: it says that finding proofs in a logic rich enough for mathematics genuinely requires insight, search, creativity — that there's no algorithm to put mathematicians out of work. The valid arguments are all there, all provable; you just have to *find* the proofs, and finding them is real intellectual work, not a crank to turn. (Semi-decidability even guarantees that the search, pursued faithfully, *will* succeed whenever there's a proof to find, by completeness again.)


So the right posture toward this chapter's wall is not dismay but respect. We have, in predicate logic, a logic powerful enough to express essentially all of mathematics, and that very power places it, lawfully, beyond the reach of any mechanical decision method. That's not a defect; it's the *signature of real depth.* Part 7 will show the same lesson at its most profound, with Gödel, and Chapter 17 will defend it fiercely against the mistranslations. For now, we turn from the question we *can't* mechanize (a uniform test for validity) to the thing we *can* do, by hand and with insight, on any valid argument we meet: **prove it.** That's Part 5, the second peak, and it's where the Socrates argument finally gets its proof.


## 9.6 Exercises


This chapter is conceptual, so the exercises probe understanding rather than build a manipulation skill. As always, work each before reading the answer.


### Concept Check


**Q1.** What exactly does it mean to say propositional logic is *decidable* but predicate logic is *undecidable*? What is the single most important property a decision procedure must have, and which logic's validity-checking method lacks it?


Hint
Think about the word "guaranteed to halt."


**Answer:** Propositional logic is **decidable**: there's a mechanical procedure (the truth table) that, on *any* propositional argument, is *guaranteed to halt* after finitely many steps and correctly answer "valid" or "invalid." Predicate logic is **undecidable**: it is *provable* (proved by Church and Turing in 1936) that *no* algorithm can do the same for every predicate-logic argument: any proposed procedure must either give a wrong answer on some input or fail to halt on some input. The single most important property a decision procedure must have is **guaranteed termination** (it always halts with the right answer, on every input). Predicate logic's natural "check all interpretations" method lacks it: because domains come in every size (including infinite) and some invalid arguments are refuted only by *infinite* countermodels, the search can run forever without reaching an answer. Truth tables halt because propositional arguments have only finitely many ($2^n$
**Q2.** True or false, with a one-sentence reason: "Because predicate logic is undecidable, some valid predicate arguments cannot be proved."


Hint
Undecidability is about a *mechanical decision method*, not about whether proofs exist.


**Answer:** **False.** Undecidability says there's no single *algorithm* that decides validity for *every* formula by rote; it does *not* say valid arguments lack proofs. In fact *every* valid first-order argument *does* have a proof: that's Gödel's completeness theorem (Chapter 15), and it's why validity is at least *semi*-decidable (a proof-search will find the proof if one exists). What's missing is only a guaranteed-to-halt mechanical test that also handles the *invalid* cases; the valid ones are all provable. (Conflating "no decision procedure" with "some truths are unprovable" is exactly the undecidability/incompleteness confusion of 9.4, and even incompleteness is about *arithmetic theories*, not about validity in logic.)


### Application Problems


**Q1.** Carefully distinguish undecidability (Church–Turing) from incompleteness (Gödel) by completing this table in your own words: for each result, say (a) what kind of thing it limits, (b) the year and who proved it, and (c) a one-line statement of the result. Then give the slogan that keeps them apart.


Hint
One is about machines/algorithms; the other about axiom systems/provability.


**Answer:**


|  | Undecidability | Incompleteness |
|---|---|---|
| (a) limits what? | **algorithms / mechanical computation**: what a machine can decide | **axiom systems**: what a given consistent theory can prove |
| (b) who/when | **Church and Turing, independently, 1936** | **Gödel, 1931** |
| (c) the result | there's **no algorithm that decides validity** of every first-order formula (the Entscheidungsproblem is unsolvable) | any consistent, axiomatizable theory **strong enough for arithmetic has a true-but-unprovable sentence** |


Slogan: **undecidability is about the limits of machines; incompleteness is about the limits of axioms.** They share a deep root (self-reference and the power of arithmetic) and both broke Hilbert's program, but they are distinct theorems about distinct things, and conflating them ("Gödel proved logic undecidable") garbles both. (We're only previewing incompleteness here; Chapter 16 states it exactly.)


**Q2.** Explain, in your own words, why undecidability is *not* a reason to distrust predicate logic or to think it's "broken," and why the author calls it "the signature of real depth." What would have to be true of predicate logic for it to be *decidable*, and why might that be a sign of *weakness* rather than strength?


Hint
Which logics are decidable, the expressively rich ones or the modest ones? What does a decidable logic give up?


**Answer:** Undecidability doesn't make predicate logic unreliable: every valid argument is still valid and still *provable* (completeness, Chapter 15); what's absent is only a *uniform mechanical shortcut* that decides every case by rote. Distrust would be misplaced: the logic's verdicts are all sound and all certifiable by proof; you just sometimes have to *find* the proof with insight rather than turn a crank. It's "the signature of real depth" because decidability tends to come with *weakness*: the decidable logics (propositional logic, or weak fragments like the arithmetic of addition alone) are decidable precisely because they're too *limited* to express the full richness of relations, infinity, and general mathematical structure. A logic decidable by a mindless algorithm couldn't capture all of mathematics — if it could, mathematics itself would be a mechanical lookup, which it manifestly is not. So predicate logic's undecidability is the flip side of its *expressive power*: it can say enough to be beyond rote decision. For it to be decidable, it would have to be *weaker*, unable to express the relational, infinite structures that make it the logic of mathematics. Undecidability is the price of that power, and (as 9.5 argues, and Chapter 17 will insist for Gödel) the price is a mark of richness, not a flaw.


### Think Deeper


**Q1.** Turing invented his "machines" — the mathematical model of the modern computer — *in order to prove* this chapter's undecidability result. So the conceptual foundation of computing was laid by someone trying to establish a *limit* on what computing could do. Reflect on this irony: how can an impossibility proof give birth to a whole technology? And what does it suggest about the relationship between knowing a thing's *limits* and understanding the thing itself?


Hint
To prove *no* machine can do something, you must first say *exactly* what a machine is.


**Discussion:** The irony is profound and genuinely instructive. To prove that *no* mechanical procedure can decide validity, Turing first had to answer a prior question nobody had pinned down: *what, precisely, is a mechanical procedure?* His answer (an idealized machine reading and writing symbols on a tape according to a finite table of rules) was invented as the *target* of an impossibility proof: he needed a rigorous definition of "algorithm" so he could prove something true of *all* algorithms. But that definition turned out to be the conceptual blueprint of the general-purpose computer: the very notion of a programmable machine, of software, of computation as a subject, crystallized out of a theorem about computation's *limits.* This is a recurring pattern in the deepest parts of this book, and it's worth internalizing: **you often understand a thing most precisely at the moment you map its boundary.** You cannot prove "no machine can do X" until you have understood *exactly* what a machine is and can do, so the limit and the understanding arrive together. Gödel's incompleteness is the same story at a higher pitch: to prove a system can't prove its own consistency, he had to understand *with total precision* how the system represents and reasons about its own statements, and that understanding (the arithmetization of syntax, "coding" sentences as numbers) is itself a permanent intellectual advance, independent of the limit it was built to establish. The lesson cuts against the gloomy pop reading of these results. Discovering reason's limits is not a defeat for reason; it is one of reason's highest achievements, because *finding the exact edge requires fully comprehending the territory.* The map of the boundary and the map of the interior are drawn in the same stroke. Hold this thought — it is the antidote, prepared nine chapters early, to the "Gödel shows knowledge is impossible" mistranslation we'll demolish in Chapter 17. Knowing where logic ends is logic at its most powerful, not its most defeated.


## Chapter Summary


A short chapter, a large fact. A **decision procedure** is a mechanical method *guaranteed to halt* with the correct yes/no answer on every input; a class of questions is **decidable** if it has one. Propositional logic's validity is decidable: the **truth table** is its decision procedure (finite, always halts). But the truth-table strategy *cannot be lifted* to predicate logic, because predicate interpretations come in *every* size (including infinite) and some invalid arguments have *only* infinite countermodels, so the "check all worlds" search need never terminate. Hilbert and Ackermann's 1928 *Entscheidungsproblem* asked whether some cleverer algorithm could still decide first-order validity; in **1936, Church and Turing independently proved the answer is no** — predicate logic is **undecidable**, provably and permanently, with no possible decision procedure. (Turing built his "machines," the model of the computer, precisely to prove this.) The consolation: validity is **semi-decidable**, since valid formulas can be enumerated by proof-search (the computational shadow of completeness, Chapter 15).


Two disciplines for the road ahead. First (Thread C): **undecidability ≠ incompleteness**. Undecidability (proved by Church and Turing in 1936) limits *algorithms*; incompleteness (Gödel, 1931) limits *axiom systems' provability of arithmetic truth.* Keep them apart: "machines vs. axioms." Second (Thread B): this is the first installment of power's price — the stronger logic loses the decidability the weaker one enjoyed — and (per 9.5) that's the *signature of depth*, not a defect: every valid argument is still provable, just not by rote. We turn now from the test we *can't* mechanize to the thing we *can* do with insight on any valid argument, **prove it**, in Part 5, where the Socrates argument finally gets its proof. Turn the page.


---

© Socratopia — socratopia.app← PreviousInterpretations and CountermodelsNext →The Two Easy Rules: ∀-Elimination and ∃-Introduction•*Don't read this as deflating, the pop reading (logic has a hole, machines can't do everything) is wrong. Every valid argument is still valid and still provable, just by insight, not by rote. And keep two limits apart: undecidability isn't incompleteness, it's machines versus axioms. Want to untangle those two famously-confused results together?

Download FreeSocratopia · No reading required · No language barrier