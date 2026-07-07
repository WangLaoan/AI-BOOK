# Chapter 7: Decomposition: The Move That Makes Hard Problems Tractable


> This chapter lives at Level 5 (Procedures) and reaches into Level 6 (Modules). It rests on the algorithm primitives of Chapter 6 and prepares the way for Chapter 8's procedural abstraction.


A first-year computer science student is asked to "build an app that lets people in a neighborhood share tools." She stares at the assignment for forty minutes and writes nothing. Not because she does not know how to write code; she has done plenty of small exercises. Not because the assignment is impossibly hard; it is well within what an attentive student can do over a semester. She stares because the problem, as written, is too big to fit in her head all at once. Every line she could write seems to depend on every other line she has not written yet.


What she is missing is a thinking move, not a technical skill. The move is called *decomposition*, and it is the single most useful mental habit you can develop for any task larger than a few minutes. Decomposition turns "build an app that lets people in a neighborhood share tools" into ten or fifteen smaller, named questions, each of which fits in your head, each of which can be answered separately, and each of which uses the algorithm primitives of Chapter 6.


This chapter is about how decomposition works, why it is the move that makes computational thinking scale, and where it goes wrong if applied carelessly.


## 7.1 The Shape of the Move


Decomposition is the move: when you cannot see how to solve a problem whole, ask, "what smaller problems would, combined, solve it?" Then ask the same question of each smaller problem, and continue until each piece is small enough that you can see how to solve it directly.


The shape is recursive: the same move is applied at every level. A large problem decomposes into medium problems; each medium problem decomposes into small problems; each small problem is a procedure you can write using sequencing, selection, and iteration. By the time you stop decomposing, you have not solved the problem; you have *organized your understanding of it* in a way that lets you solve each piece without holding the others in your head at the same time.


This is the cognitive trick. Working memory is small. Humans can keep only a handful of things in mind at once. A task that requires holding thirty interlocking dependencies in mind is impossible. A task that requires holding three named pieces, each of which can be opened up later, is straightforward. Decomposition is what makes a thirty-thing problem behave like a three-thing problem.


A worked example. Take our student's assignment: "build an app that lets people in a neighborhood share tools." Decomposing once:


1. A way for users to *describe a tool they are willing to lend.*
2. A way for users to *find a tool they want to borrow.*
3. A way for two users to *coordinate the lending* once they have matched.


Three named pieces. Each is much smaller than the original. None of the three requires thinking about the others while you are working on it: if the description piece works and the find piece works and the coordinate piece works, the whole works.


Now decompose each. *Describe a tool* might break down into: form for entering the tool's name; field for a photograph; field for typical availability; storage of the entry. *Find a tool* might break down into: a search interface; a way to filter results; a way to display a chosen result. *Coordinate the lending* might break down into: messaging; a way to mark a tool as currently lent out; a return reminder.


Now each of those is small enough that you can imagine writing it. A form is a few procedures. A search interface is a few procedures. Messaging is more elaborate but recognizably doable.


The student who decomposes the problem this way can sit down and write the first procedure in fifteen minutes. The student who tries to hold the whole problem in mind cannot start at all.


## 7.2 Top-Down and Bottom-Up


There are two complementary styles of decomposition.


**Top-down** starts with the whole problem and recursively splits it into smaller pieces, as in the example above. This style works well when the problem has a clear high-level shape and you can see the right way to carve it before you have built anything.


**Bottom-up** starts with the pieces you already know how to build (or can quickly figure out) and asks how to combine them to address the larger problem. A bottom-up thinker might say, "I know how to build a list of items with a search bar. I know how to build a form for entering an item. I know how to build a simple chat. The tool-sharing app is some combination of those." Bottom-up works well when you have a good library of solved pieces and the high-level shape is not obvious.


Real engineering uses both. You sketch a top-down decomposition, then you try to build the bottom-up pieces, and the act of building reveals that your top-down sketch was wrong in places, so you revise. After a few iterations, the decomposition stabilizes. This back-and-forth is what experienced practitioners do automatically; novices often try to do one or the other exclusively and get stuck.


## 7.3 What Makes a Good Decomposition


Not every decomposition is equally good. Two decompositions of the same problem can produce wildly different downstream experiences: one can make the rest of the project pleasant and tractable; another can produce endless interlocking pain. The differences come down to a small handful of qualities, which experienced practitioners learn by repeated exposure.


**Each piece should make sense on its own.** If you cannot describe a piece without describing how it fits into the rest, the decomposition has not yet separated the piece from the whole. The act of naming each piece is a test: if the name is clear and self-contained, the piece is probably well-decomposed.


**The pieces should hide their internals from each other.** If solving piece A requires you to know how piece B was solved internally, the two are tangled. The decomposition has not cleanly cut between them. A well-decomposed system lets you change A's internals without touching B's. (This is the principle of *information hiding*, which we will return to in Chapter 8 and Chapter 13.)


**Each piece should be tractable.** If a piece, after decomposition, is still too large to fit in your head, decompose it further. The rule of thumb: every piece should be small enough that you could explain its job to a thoughtful peer in two minutes.


**The pieces should compose into the whole.** It is possible to decompose a problem into pieces that, while each individually clear, do not actually combine to solve the original problem. A good decomposition is one where, after you have solved every piece, you have a clear story of how the pieces come together. If you cannot tell that story, you may have decomposed the wrong way.


These qualities are not formal rules; they are aesthetic judgments that experienced practitioners learn through practice. A junior engineer's first decompositions are usually too coarse (pieces still too big) or too tangled (pieces still depend on each other in messy ways). A senior engineer's decompositions look almost effortless, because the work has gone into many revisions you do not see. There is no shortcut to fluency; only practice.


## 7.4 The Same Move in Non-Programming Domains


Decomposition is not a programming technique. It is a general thinking move that happens to be central to programming. Once you have it, you will notice it everywhere.


Planning a school event: it decomposes into venue, schedule, communication, food, cleanup. Each of those decomposes further. Holding the whole event in your head is impossible; holding "venue, schedule, communication, food, cleanup" is easy.


Writing an essay: it decomposes into a claim, the evidence for the claim, the counterarguments, the response to the counterarguments, and the conclusion. Each section decomposes further into paragraphs. Holding "an essay" is paralyzing; holding "five sections, each three paragraphs" is workable.


Diagnosing a sick computer (Chapter 12 will return to this): the problem decomposes into "what level of the abstraction ladder is the symptom at," "what level is the cause likely at," and "what experiment would distinguish two candidate causes." Without decomposition, debugging is panic; with decomposition, debugging is detective work.


The transferability is the point. Computational thinking, in this dimension, is not a set of tricks that work only inside computers. It is a set of mental moves that, once learned, change how you handle complexity in any domain. The fact that the move was sharpened by programming is incidental; the move is older than computing and will outlast it.


## 7.5 Seen vs. Built


The Seen layer of a well-built system shows the user a coherent surface: an app that "lets you share tools." The user does not see, and does not need to see, that the app is twenty named modules each handling its own concern.


The Built layer is the decomposition tree, which extends from the top-level "tool-sharing app" down to the smallest procedures handling individual button clicks. Every well-built system has a decomposition tree, even if it was never drawn explicitly, because the engineers had to think their way to the pieces before they could write any of the code.


When two pieces of a Built system suddenly start interacting in unexpected ways (a change in piece A breaks piece B), the engineers are watching their decomposition fail. The cut they made between A and B was not clean enough; one of the pieces still relied on internals of the other. This kind of failure is so common that experienced practitioners spend significant time on what they call *interface design*: making sure each piece presents a clean face to its neighbors and the neighbors rely only on what that face promises, not on how the piece is built behind it.


## 7.6 The Ethics of Cutting Lines


Decomposition is value-laden in a subtle way that is easy to miss. The lines you draw between pieces determine who can change what without coordinating with whom, which determines the politics of a system over its lifetime.


A practical example. A school district's student information system can be decomposed into modules for grades, attendance, discipline, special services, and demographics. If "grades" and "attendance" are in the same module, every change to how attendance is computed risks affecting how grades are computed. If they are in separate modules with a clean interface, the two can evolve independently, and the people in charge of attendance do not need to negotiate with the people in charge of grades for every routine change.


But the choice of where to cut can also entrench political arrangements. If "demographics" is a separate module that other modules query for information, then changes to how race is recorded (a sensitive choice with real consequences for student services) only happen with the consent of whoever maintains the demographics module. The line of decomposition becomes a line of authority — meaning that wherever you draw the boundary between two pieces of the system, you also draw a boundary between two roles or groups of people who control those pieces. *Where you cut a system is also where you put doors and locks*, and who holds the keys to each piece is consequential.


This is one reason large systems are sometimes hard to change for reasons that look technical but are actually political. The decomposition encodes the organization's structure; changing the system requires renegotiating the organization. This phenomenon has been studied for over half a century in software engineering and is sometimes called *Conway's Law*, after Melvin Conway, the engineer who first wrote it down in the 1960s. The general principle is: *the structure of a system tends to mirror the structure of the organization that built it*, and the decomposition is where the mirror is fused.


### Common Misconception


A common misconception is that "good decomposition" is a kind of cleverness, available only to gifted engineers. It is not. Good decomposition is a *habit*: thinking, before you build, about what the pieces should be, and revising the picture as you build and learn. The reason senior engineers' decompositions look effortless is that they have done it many hundreds of times. The reason junior engineers' decompositions are clumsy is that they have done it a dozen times. Practice closes the gap. The mental move is the same at both levels of fluency; only the pattern recognition differs. Every fluent decomposer was once a clumsy one.


## 7.7 Exercises


### Concept Check


**Q1.** In two sentences, explain why decomposition makes hard problems tractable.


Hint
Think about working memory and what fits in it.


**Answer:** Working memory can hold only a small number of things at once, so a problem that requires keeping dozens of interlocking pieces in mind simultaneously is effectively impossible to think about. Decomposition replaces "one impossible-sized problem" with "a few human-sized named pieces," each of which can be thought about separately, recursively, until every piece is small enough to solve directly.


**Q2.** Distinguish top-down and bottom-up decomposition. Give one situation in which each would be the natural starting style.


Hint
Top-down starts with the goal; bottom-up starts with what you already have.


**Answer:** Top-down decomposition starts with the whole problem and splits it recursively into smaller pieces; this is natural when the problem has a clear high-level shape that you can carve before building anything. Bottom-up decomposition starts with pieces you already know how to build and asks how to combine them to address the larger problem; this is natural when you have a good library of solved pieces and the high-level shape is not obvious. In real engineering practice, the two are used together: a top-down sketch is revised as bottom-up implementation reveals what the sketch missed.


### Application Problems


**Q3.** *(Connects to Chapter 1, ladder.)* Take the problem "build a quiz game that asks users questions and tracks their score." Decompose it into three to five top-level pieces. For each piece, briefly note which level of the ladder it predominantly lives at.


Hint
Three to five named pieces. Each should be self-contained and recognizable.


**Answer:** A reasonable decomposition:


1. **Question source** (Level 4, data structures): where the questions come from, how each question is structured (text, possible answers, the correct answer), and how the set of questions is stored.
2. **Question display and answer collection** (Level 5-7, procedures running inside a user-facing application): the procedure that shows a question, accepts the user's answer, and reports whether it was correct.
3. **Score tracking** (Level 5, procedures over a data structure): the procedure that updates the score after each question and exposes the current total.
4. **Game flow control** (Level 5-6, procedures and modules): the higher-level procedure that runs the quiz from start to finish, calling the other pieces in order.
5. **End-of-game summary** (Level 5-7): a procedure that, when the quiz ends, displays the final score and perhaps a short summary.


Each piece is recognizable, self-contained, and small enough to think about on its own. None of them requires understanding the internals of the others; they only need to agree on a clean interface (e.g., "give me a question," "tell me whether the user got it right," "report the current score"). This is what good decomposition looks like in a small project.


**Q4.** *(Connects to Chapter 6, primitive control structures.)* Pick one of the pieces from your decomposition in Q3, and sketch its internal procedure using the three primitives (sequencing, selection, iteration). Then identify the precondition: what does the piece assume about its inputs?


Hint
Even small pieces have implicit assumptions. Naming them is the move.


**Answer:** Take "question display and answer collection."


```
function ask_and_check(question):
    display question.text                 # sequencing
    for each option in question.options:  # iteration
        display option
    user_answer = wait for user input     # sequencing
    if user_answer == question.correct:   # selection
        return True
    else:
        return False
```


Precondition: the question must be a structured object with text, options, and a correct answer; the input mechanism must be available (the user can see the question and provide an answer). The procedure does not handle the case where the user takes hours to answer, or where the input device fails partway through; those are higher-level concerns. The naming of the precondition is itself part of good decomposition: by stating "this procedure assumes a well-formed question and a working input mechanism," you make it clear that other pieces of the system are responsible for those guarantees. This is the kind of clean interface that good decomposition produces.


**Q5.** *(Connects to Chapter 5's ethical discussion of design choices.)* You are decomposing a system for routing emergency calls in a city. Two reasonable decompositions are: (a) one module for "call intake," one for "dispatch decision," one for "vehicle routing"; (b) one module for "fire emergencies," one for "medical emergencies," one for "police emergencies." Compare the two decompositions in terms of how change requests, organizational responsibility, and ethical accountability would play out under each. There is no single right answer; the goal is to see how the cut shapes consequences.


Hint
Conway's Law: the structure mirrors the organization.


**Answer:** Each decomposition produces a different politics of change. Under decomposition (a), changes propagate by *function*: if the dispatch logic improves, all three emergency types benefit at once; if call intake changes (e.g., supporting new languages), every emergency type sees the improvement together. Organizational responsibility is per function: an "intake team," a "dispatch team," a "routing team." Cross-emergency consistency is easier to maintain; agency-specific specialization is harder, because each function is shared. Under decomposition (b), changes propagate by *agency*: if the fire department's protocols change, only the fire module is touched. Organizational responsibility maps cleanly to the existing fire, EMS, and police departments. But improvements made by one agency do not automatically benefit the others, and inconsistencies between modules can drift over time, which has ethical weight (a medical caller might receive different intake quality than a fire caller for purely structural reasons). Neither decomposition is wrong; they encode different priorities. Decomposition (a) prioritizes consistency across emergency types and centralized improvements; decomposition (b) prioritizes agency autonomy and local accountability. The choice is not just a design choice; it is a choice about how the city's emergency response will *evolve*, and who will hold authority over which parts of it. Conway's Law is operating here: whichever decomposition is chosen, the system will tend to mirror the organizational structure that maintains it.


### Think Deeper


**Q6.** *Design a system.* Take any real-world problem you care about (other than a software project) and decompose it into three top-level pieces, then decompose one of those into smaller pieces. Reflect on whether the decomposition felt natural or forced, and what you learned about the problem from the act of decomposing it.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "Pick a problem you've been putting off. Don't solve it — just split it into three named pieces out loud."


Almost any real problem can be decomposed productively, but the act of doing it reveals things about the problem that were not visible before. A student decomposing "study for the SAT" into "vocabulary practice, math review, full-length practice tests" notices that the three pieces interact: vocabulary affects reading-section performance on the practice tests, math review changes which problems are hard on the practice tests. So the decomposition is not clean, and the student has to think about *order* (probably do some of each kind every week) and *feedback* (let practice-test results adjust the time spent on vocabulary and math). What was learned is not "the SAT" but "the structure of preparation for the SAT": the dependencies between pieces and the rhythm of how they interact. This is the deeper value of decomposition. It is not just a way to organize work; it is a way to *understand* what you are working on. The discomfort of "this decomposition does not feel clean" is itself information: it tells you the problem has interactions you have not yet thought through. The thinking move continues with the discomfort, not in spite of it.


**Q7.** Discuss the relationship between decomposition and trust. When you decompose a problem so that one piece relies on another piece's behavior, you are trusting the second piece to deliver as promised. What does that trust depend on, and what happens when it is misplaced?


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "When was the last time you trusted one part of your own plan to deliver, and it didn't? What broke — the plan, or the trust?"


Trust between decomposed pieces depends on the *interface* between them: the explicit contract about what each piece promises to do and what it requires to be true. When the interface is clear and the implementation honors it, trust is well-placed and the pieces can evolve independently. When the interface is ambiguous, or when the implementation does things the interface does not advertise, trust becomes fragile. A piece that relies on a non-documented behavior of another piece (a side effect, a particular ordering, a specific failure mode) is *trusting outside the contract*, and any change to the other piece's internals can break it. This is one of the most common sources of bugs in large systems: a "small" change to module A breaks module B, because module B relied on something module A used to do but had never promised to do. The general lesson, beyond software: *good interfaces make trust cheap and reliable*; bad interfaces make trust expensive and brittle. The skill of interface design (deciding what to promise and what to keep private) is one of the most undervalued in engineering education, and it is built on the same decomposition move this chapter has been about.


## Chapter Summary


Decomposition is the thinking move that turns problems too large to hold in your head into a few human-sized named pieces, each of which can be thought about separately. The move is recursive: each piece can itself be decomposed until every leaf is small enough to solve directly using the algorithm primitives of Chapter 6. Top-down decomposition starts from the whole and carves; bottom-up decomposition starts from pieces and assembles; real engineering uses both, alternating as building reveals what carving missed.


A good decomposition makes each piece self-contained, hides each piece's internals from its neighbors, makes each piece tractable, and lets the pieces compose into the whole. These qualities are not formal rules but aesthetic judgments built up through practice. The same move applies far beyond programming: planning, writing, debugging, and life-organization all become much more manageable when you can decompose them cleanly.


The cut between pieces is also a cut between authority: whoever maintains a piece controls its internals, and the interface between pieces becomes the interface between roles or organizations. Conway's Law observes that systems tend to mirror the structures of the organizations that build them; this is decomposition's political dimension, and it matters in any system whose lifetime is measured in years.


Chapter 8 will take the next step: once you have decomposed a problem and identified the pieces, how do you *name* them so that you can reason about them as units? Procedural abstraction (functions as named ideas) is the move that turns each decomposed piece into something you can use without re-thinking. The naming is what locks the decomposition into the structure of your thinking.

© Socratopia — socratopia.app← PreviousWhat an Algorithm IS: A Mental Object, Not a Code SnippetNext →Procedural Abstraction: Functions as Named Ideas (and Why Naming Is the Whole Game)•*Conway's Law says systems mirror the orgs that build them—every decomposition cut is also a cut between roles and authority. Chapter 8 promotes each decomposed piece another notch: name it, and it becomes a unit you can use without re-thinking it.

Download FreeSocratopia · No reading required · No language barrier