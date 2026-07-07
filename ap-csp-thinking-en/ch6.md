# Chapter 6: What an Algorithm IS: A Mental Object, Not a Code Snippet


> This chapter lives at Level 5 (Procedures) of the abstraction ladder. It rests on the structured data of Level 4 and is the entry point to Layer II, where the central question becomes *how procedures solve problems*.


A word you have heard already in this book, and one you will hear constantly outside it, is *algorithm*. The news talks about "the algorithm" deciding what shows up in a feed. Mathematics talks about Euclid's algorithm for finding common divisors. Programming talks about sorting algorithms. AI ethics talks about algorithms making consequential decisions about people.


All of these uses of the word point to one thing, but you cannot see what the one thing is by looking at any of them in isolation. To use the word well, and to think well at this level of the ladder, you need to see the algorithm itself, distinct from any specific implementation of it, and distinct from any specific name a discipline has put on it.


The central thinking move of this chapter is exactly that act of separation: *the algorithm is the thinking; the code is the recording.* If you can hold this distinction firmly, several confusions about computing become much easier to untangle.


## 6.1 What an Algorithm Is, Carefully


An **algorithm** is a finite, precise description of how to perform a computation. Each of those three words is doing work:


- **Finite.** The description must eventually stop describing. It cannot ramble on forever. A procedure that has no end is not an algorithm; it is a non-algorithm masquerading as one.
- **Precise.** Each step must be unambiguous. There should be no reasonable interpretation under which a human or machine would do something different than what was intended.
- **Performable.** The steps must be small enough that whoever is following them can actually do each one, given the resources available.


A worked example. Suppose someone asks you to find the largest number in a list. One algorithm goes like this:


> 1. Look at the first number; remember it as the *current largest*.
2. Look at each remaining number in order. For each one, compare it to the current largest. If this number is larger, replace the current largest with it.
3. When you reach the end of the list, the current largest is the answer.


This description is finite (the steps end when the list ends), precise (each step says exactly what to do), and performable (each step is a comparison, which you can do for any pair of numbers). It is an algorithm.


Notice what this description is *not*. It is not Python. It is not a flowchart. It is not a spoken sentence. It is a procedure you could carry out in your head, or in code, or on paper. The same algorithm could be written in any programming language, rendered as a flowchart, taught to a child, or executed by a person sorting through receipts. Every one of those is the same algorithm in a different recording medium.


The recording is not the algorithm. The algorithm is the *idea* the recording is recording.


This is the move. Hold it.


## 6.2 The Three Primitives: Sequencing, Selection, Iteration


What are algorithms made of? Almost every algorithm you will ever read or write is built from three primitive control structures: **sequencing**, **selection**, and **iteration**.


**Sequencing** is the move "do this, then do that." Each step happens once, in a specified order. The "find the largest number" algorithm above is mostly a sequence: first remember the first number, then look at the others, then report the answer.


**Selection** is the move "if this, do that; otherwise do something else." It is a *choice* made during execution, based on a condition. In our algorithm, the line "if this number is larger, replace the current largest" is a selection: the action depends on whether the comparison is true.


**Iteration** is the move "do this again, for each thing in a collection" or "do this again, until some condition is met." In our algorithm, "for each remaining number" is iteration: the comparison-and-maybe-replace step happens many times, once per number.


Surprisingly, almost everything else in computing is a combination of these three primitives. (There is a fourth move, recursion, which is iteration in a particular self-referential shape; we will return to it later in the layer.) Once you can read a procedure and identify which parts are sequencing, which are selections, and which are iterations, you can read any algorithm in any programming language, even one whose syntax you have never seen.


A worked example. Here is the same "find the largest number" algorithm, written as pseudocode that should be readable without any specific language background:


```
function find_largest(numbers):
    current_largest = numbers[0]              # sequencing: do this once
    for each number in numbers[1:]:           # iteration: repeat for each
        if number > current_largest:          # selection: choice
            current_largest = number          # action inside the choice
    return current_largest                    # sequencing: end with this
```


The structure has three sequencing steps wrapping one iteration that contains one selection. That structural sentence is what an experienced programmer "sees" when reading the code. The variable names, the syntax, the language: those are noise around the structure.


## 6.3 Different Recordings of the Same Algorithm


To make the algorithm-vs-recording distinction concrete, consider the "find the largest number" algorithm rendered in four different ways.


**As English prose** (already given above): "Look at the first number; remember it as the current largest. Look at each remaining number; if it is larger, update the current largest. Report the current largest at the end."


**As Python-flavored pseudocode** (above).


**As a flowchart** (in words, since this book uses text):


> Start at the top. Box: "Set current_largest = first number." Arrow down. Box: "Are there more numbers to check?" If no, arrow to "Return current_largest. End." If yes, arrow to "Get the next number." Arrow to box: "Is this number > current_largest?" If yes, arrow to "Set current_largest = this number." If no, arrow back to the "more numbers" check. After the update, arrow also back to the "more numbers" check.


**As a hand-execution recipe for a person sorting paper receipts to find the largest amount:**


> 1. Put the first receipt on the table; remember its amount.
2. Pick up each remaining receipt one at a time.
3. Compare it to your remembered amount. If larger, replace.
4. When you have picked up the last one, the remembered amount is the answer.


All four recordings encode the same algorithm. The differences between them are surface differences: prose is best for human reading, pseudocode is best for programming, flowcharts are best for visualizing branching, hand-execution is best for non-programmers carrying out the procedure by hand.


The right time to write an algorithm in code is when you actually intend to run it on a computer. The right time to write it in prose is when you are thinking, explaining, or convincing yourself it is correct. *Confusing these uses is a common reason early programmers struggle.* They sit down to code before they have written the algorithm in any form they can think with, and they end up debugging their understanding through the much narrower lens of the compiler.


## 6.4 Tracing by Hand: Why and How


If you cannot trace an algorithm by hand on a small input, you do not understand the algorithm yet. *Tracing* means executing each step yourself, with paper and pencil, keeping track of the values of every variable as you go. It is the cheapest, most reliable way to build understanding of a new procedure.


Here is the find-largest algorithm traced on the input $[4, 9, 2, 7, 6]$
| Step | Action | current_largest |
|---|---|---|
| 1 | Set to first number (4) | 4 |
| 2 | Compare 9 > 4? Yes. Update. | 9 |
| 3 | Compare 2 > 9? No. Do nothing. | 9 |
| 4 | Compare 7 > 9? No. Do nothing. | 9 |
| 5 | Compare 6 > 9? No. Do nothing. | 9 |
| 6 | End of list. Return current_largest. | 9 |


The trace confirms the algorithm gives the right answer on this input. Trying a few more inputs (an empty list, a list of one element, a list where the largest is at the end) is the next step. Each trace either confirms the algorithm works on that case or reveals a bug.


Notice that the empty list case is a problem here. If the input is empty, the first step (set current_largest to the first number) cannot happen, because there is no first number. The algorithm as written has an implicit precondition: the input list is non-empty. A more careful version would handle this case explicitly, perhaps by returning a special "no answer" value or by refusing to run.


This is the kind of issue that hand-tracing finds, and it finds the issue *before* you have written any code. The thinking move: *trace before you code, and trace on the unusual cases as well as the obvious ones.*


## 6.5 Seen vs. Built


Most people interact with algorithms through the systems built on top of them. A user opens a music app and sees "songs you might like." What is Seen is a list. What is Built is a recommendation algorithm: a procedure that takes the user's history and the catalog of songs and produces a ranked list, probably using sequencing, many iterations, and many selections inside.


The user does not need to know the algorithm to use the app. Indeed, the whole point of the Seen layer is that the algorithm is hidden. But a user who wants to *reason* about why the recommendations look the way they do, or to *complain* about how they look, is reasoning about the algorithm, even if they do not have the code. They are inferring, from the Seen behavior, what the Built procedure must be doing.


This inferential move is essential. When a feed shows you posts from accounts you have never followed, you can infer that the algorithm includes some kind of "expand the user's interest graph" step. When a search engine returns very different results for the same query in different countries, you can infer that the algorithm includes some kind of regional filter. The inferences may be wrong (you do not have the code, after all), but the *attempt* is what distinguishes someone who reads computing news as a thinker from someone who reads it as a consumer.


## 6.6 The Ethics of Naming Procedures


When we name something an "algorithm" in a public context, we attribute a kind of objective neutrality to it. "The algorithm decided this." This phrasing can hide that the algorithm was *chosen*, *designed*, and *tuned* by humans, and that the choices, design, and tuning all reflect values.


A simple example: a school district uses an algorithm to assign students to high schools. The algorithm takes preferences and capacities and produces assignments. The algorithm's *internals* (probably a variant of a well-known matching procedure) are mathematical and value-neutral in some narrow sense. But the *use* of the algorithm encodes value choices made by the people who set it up: how much weight to give a student's first choice versus the school's preference; whether siblings should be grouped; whether disadvantaged students should receive preference; what happens to students who get no preferred school. None of those choices is in the algorithm; all of them are around it. The algorithm is the *mechanism*; the values are the *settings*.


The general principle: *an algorithm has a clean technical core and a fuzzy ring of human choices around it.* When someone says "the algorithm decided," ask: which mathematical core? which settings? who chose them? on whose behalf? This is the algorithmic version of Thread 3, and we will return to it explicitly in Chapter 24, where bias in deployed algorithms is shown to be a property of those settings far more than of the cores.


### Common Misconception


A common misconception is to equate an algorithm with the program that implements it. *Sort the list* is an algorithm; *the Python code that calls `sorted()`* is one implementation of that algorithm. The same algorithm could be implemented in any language, on any computer, by any procedure-following agent. Conversely, two programs that look similar (because they are both in Python, say) might implement entirely different algorithms with very different behaviors. The algorithm is the *thinking*; the program is the *recording*. Mixing them up makes it hard to reason about either. Programmers who improve over their first few years usually do so partly by learning to think at the algorithm level, regardless of the language in front of them.


## 6.7 Exercises


### Concept Check


**Q1.** Define *algorithm* in one sentence, in your own words, using the three key adjectives from §6.1.


Hint
Finite, precise, performable.


**Answer:** An algorithm is a *finite*, *precise*, and *performable* description of how to carry out a computation, where each step is small enough to be executed unambiguously and the whole procedure eventually ends. The description is independent of any specific recording medium (English, pseudocode, programming language, flowchart, hand procedure).


**Q2.** Name the three primitive control structures of algorithms and give one sentence of plain-English explanation for each.


Hint
Sequencing, selection, iteration.


**Answer:** **Sequencing**: do step A, then step B, then step C, each once and in order. **Selection**: depending on whether a condition is true, do one thing or another. **Iteration**: repeat a step or group of steps, either for each item in a collection or until some condition becomes true.


### Application Problems


**Q3.** *(Connects to Chapter 1, ladder; locating where algorithms live.)* Identify the three primitive control structures in the following hand-executable algorithm: "To pack a lunchbox for school, first put in a sandwich. For each fruit available in the fridge, decide whether it fits; if yes, add it. Stop when the box is full." Then locate this procedure on the abstraction ladder: at which level does the procedure live, and at which level does the lunchbox itself live?


Hint
Find sequencing, then selection, then iteration. Then think about what kind of thing each is on the ladder.


**Answer:** **Sequencing**: "first put in a sandwich" is a single ordered step (do this before anything else). **Iteration**: "for each fruit available in the fridge" is iteration across a collection. **Selection**: "decide whether it fits; if yes, add it" is a choice based on a condition. "Stop when the box is full" is a loop termination condition. The procedure lives at Level 5 (Procedures) on the ladder. The lunchbox itself, as an organized container of items, lives at Level 4 (Data Structures): it is a structured collection of food items, with structure (capacity, current contents). The procedure operates on the data structure. The ladder reasoning helps clarify that the algorithm and the object it works on live at different but adjacent levels.


**Q4.** *(Connects to Chapter 3, representation; precondition awareness.)* The find-largest algorithm in §6.4 has an implicit precondition that the input list is non-empty. Modify the algorithm to handle the empty case gracefully, and describe (in plain English) what your modified version does for each of these inputs: $[\,]$

Hint
Two reasonable strategies: return a special value, or refuse to run with a clear error.


**Answer:** Two reasonable modifications:


*Strategy 1: return a special value.*


> If the list is empty, return None (or some agreed-on "no answer" marker). Otherwise, set current_largest to the first number and proceed as before.


For $[\,]$
*Strategy 2: refuse to run with an error.*


> If the list is empty, raise an error saying "find_largest requires a non-empty list." Otherwise, proceed as before.


For $[\,]$
The thinking move: *every algorithm has preconditions, and a robust procedure either handles edge cases gracefully or makes the precondition explicit so callers cannot violate it silently.* This applies to chapter 12's debugging move as well, where the bugs you find are often violations of implicit preconditions.


**Q5.** *(Connects to Chapter 4, representation choices.)* The find-largest algorithm assumes the numbers can be compared with `>`. If the list contained text strings instead (say, names), the algorithm would still work using a string-comparison convention (typically alphabetical). What does "largest" mean for strings? Discuss how the algorithm's interface (numbers in, largest number out) is itself a representation choice with consequences.


Hint
Think about what "alphabetical" means for international text, building on Chapter 4.


**Answer:** "Largest" for strings usually means "comes last in alphabetical order," which works only after you have decided what alphabetical order means. For ASCII strings, this is well defined (codepoint order, which gives Roman alphabetical for letters). For Unicode strings, the order depends on which sorting convention you adopt; Swedish, German, and Spanish all have customs about where accented characters belong. The algorithm is identical (sequencing, iteration, selection); the *comparison* is what changes. So the algorithm itself is language-agnostic, but applying it requires picking a comparison procedure, and that comparison procedure is a representation choice (a Level-3 choice) about what "largest" means. The general lesson: *many algorithms are parameterized by a comparison or other operation, and the choice of that operation is where the representation, and the cultural assumptions in the representation, enter.* This is also how sorting works in modern programming languages: a `sort` function lets you supply your own comparison, and what counts as "in order" depends on what comparison you supplied.


### Think Deeper


**Q6.** *Design a system.* You are designing a simple recommendation procedure that suggests a book to a school librarian's "book of the week" feature, based on which books students have recently checked out. Describe the procedure in pseudocode, identifying each use of sequencing, selection, and iteration. Then describe one reasonable variation of the procedure that would produce very different recommendations, and discuss what choice changed.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "What does 'best book to recommend' mean? Three different librarians might give three different answers — which would your procedure pick?"


A baseline procedure might be:


```
function pick_book_of_the_week(recent_checkouts, library_catalog):
    book_counts = empty dictionary               # sequencing
    for each book in recent_checkouts:           # iteration
        if book is in library_catalog:           # selection
            book_counts[book] = book_counts.get(book, 0) + 1
    most_popular = book with highest count       # sequencing (could itself be a find_largest call)
    return most_popular
```


This recommends the most-checked-out book of the recent period. A variation: instead of recommending the most popular book, recommend a book that *students who checked out the most popular book also checked out*. This is a tiny "collaborative filtering" idea. Or: recommend the book that is in the catalog but has *not* been checked out yet, to surface neglected titles. Or: recommend the most popular book *from a category that has not had a featured selection recently*, to diversify the weekly highlights.


The same algorithmic primitives appear in every variation. What changes is the *value choice* about what "best" means: popularity, similarity, surprise, fairness, diversity. The algorithm's mechanics are mostly unchanged; the values that shape "best" are the design decision, and they live in the choice of which procedure to use, not in the procedure's internals.


This is exactly the design move at the center of every recommender system in the real world. The mechanics are universal; the values are the contested layer.


**Q7.** Discuss the claim, "Once you write an algorithm down precisely, the algorithm is value-neutral, because it just executes mechanically." When is this true? When is it misleading?


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "Name an algorithm you'd happily call 'value-neutral.' Now name one you wouldn't. What's different?"


A thoughtful answer holds two things at once. *Locally*, an algorithm is mechanical: given the same inputs, it produces the same outputs, and the procedure that takes you from input to output is unambiguous. In that narrow sense the algorithm is "value-neutral": it does not improvise. *Globally*, the claim is misleading. The algorithm was *chosen*: someone decided to use this particular procedure instead of a different one. The inputs to the algorithm were *chosen*: someone decided what information would be made available to it. The interpretation of the outputs was *chosen*: someone decided what to do with the procedure's result. Each of these surrounding choices reflects values, and the algorithm's "neutrality" is exactly the property that makes those choices *invisible* to anyone who looks only at the procedure. Chapter 24 (Algorithmic Bias as Engineering Choice Made Upstream) will return to exactly this distinction — between the mechanical procedure and the value-laden deployment around it — and use it to do most of the work of clarifying what "algorithmic bias" means.


## Chapter Summary


An algorithm is a finite, precise, performable description of a computation, and it is distinct from any specific recording of it in code, prose, flowchart, or hand procedure. Algorithms are built from three primitives: sequencing, selection, and iteration. Reading any algorithm is, mostly, reading those three things in combination.


The central thinking move of the chapter is to separate the algorithm from the program. The algorithm is the *idea* of a procedure; the program is the *recording*. Confusing these makes it hard to reason about either, and learning to think at the algorithm level (regardless of the specific language or recording medium) is one of the markers of computational maturity.


Hand-tracing is the cheapest and most reliable way to understand a new algorithm: walk through it on a small input, track every variable, find the edge cases the algorithm does not handle. This is also Chapter 12's debugging move applied to procedure understanding.


The chapter also surfaced an important framing for Layer V: *the algorithm has a clean mechanical core and a fuzzy ring of human choices around it*. The procedure itself is mechanical; the deployment, the inputs, the outputs' interpretation, and the choice of which procedure to use are all value-laden. When we talk about "algorithmic" decisions in public life, we are almost always talking about the deployment, not the core.


Chapter 7 will take the next big step: *decomposition*, the move that makes hard problems tractable by breaking them into smaller named pieces that the algorithm primitives of Chapter 6 can each handle. Decomposition is the move that makes computational thinking scale beyond toy procedures into systems large enough to do real work.

© Socratopia — socratopia.app← PreviousCompression as Design Choice: Lossless vs. Lossy, and Why That Choice Has Ethical WeightNext →Decomposition: The Move That Makes Hard Problems Tractable•*The chapter leaves us a framing we'll lean on later: an algorithm has a clean mechanical core wrapped in a fuzzy ring of human choices, and public talk about 'algorithmic' decisions usually means the ring, not the core. Chapter 7 brings decomposition—the move that finally fits big problems into one head.

Download FreeSocratopia · No reading required · No language barrier