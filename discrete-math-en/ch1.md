# Chapter 1: Why Discrete Math Runs Your Computer


When you wrote your first `if`-statement, you did mathematics. When you wrote your first `for`-loop, you did mathematics. When you typed a search query and got a ranked list of results, a mathematician's reasoning — from a century ago — was the reason you got anything at all.


Most computer science students don't learn this until their second year, and when they do, they react one of two ways. Some say: "Oh. So every piece of code I've ever written was already this thing called discrete mathematics, and I didn't know." Others say: "But when will I actually *use* this?" This book is written for both groups. By the end, the first group will have the vocabulary to say what they already knew; the second group will see that they've been using discrete mathematics every day without the word for it.


Let's begin with a puzzle.


## 1.1 A Puzzle About the Internet


Suppose you want to find the shortest driving route between two cities. You could:


- Ask a friend who knows the area.
- Open a paper map and trace routes with your finger.
- Type both cities into a navigation app and wait half a second.


The first two methods are how humans have solved this problem for a thousand years. The third method — the one that feels instant — became possible only in the last fifty years, and it became possible because of ideas in this book.


How does a navigation app find the shortest route?


Take a moment to guess before reading on. Think about what the app would need to "know" to solve your problem. What information does it need about the roads? What does it do with that information?


The app models every intersection in the country as a *node* and every road segment as an *edge*. Then it runs an algorithm — named after the Dutch computer scientist Edsger Dijkstra, and invented in 1956 — that systematically explores those edges in order of increasing distance from your starting point. When the algorithm first reaches your destination, it stops. The path it took back is guaranteed to be the shortest.


Every word in the previous paragraph — *node*, *edge*, *algorithm*, *systematically*, *guaranteed* — comes from discrete mathematics. *Nodes and edges* belong to graph theory (Chapter 17). *Algorithms* are defined, analyzed, and proved correct using the logic, counting, and induction of Chapters 2 through 14. And the word *guaranteed* means something very specific: someone has written a proof that the algorithm can never return a wrong answer. That proof is what makes the app trustworthy.


This is the first thing discrete math gives you: **precise language for reasoning about algorithms**. Without it, "my code works" is a hope. With it, "my code works" can become a theorem.


### Definition: Discrete Mathematics


Discrete mathematics is the branch of mathematics concerned with objects that come in separate, distinguishable pieces — integers, sets, graphs, finite logical statements, countable structures — rather than smooth, continuous quantities.


In plain language, this means: if you can ask "how many?" and expect an integer answer, you're in the world of discrete mathematics. If you'd ask "how much?" and expect a quantity you could measure to arbitrary precision, you're usually in the world of *continuous* mathematics — calculus, analysis, differential equations.


There is nothing inferior about continuous math, of course. It describes planetary motion, electromagnetic fields, and the airflow around an airplane wing. But a computer is not an airplane. A computer is a machine built from a finite number of switches, each either on or off. Every variable in every program has a finite number of possible values. Every program runs for a finite number of steps (we hope). So the mathematics that describes what a computer *does* is, fundamentally, discrete.


## 1.2 Three Ideas That Changed Computing Forever


Let's preview three ideas that will recur throughout this book. We'll return to each many times, each time more deeply.


### Idea 1: If-Statements Are Logic


Here is a line of code most of you have written:


```
if user.is_logged_in and user.email_verified:
    show_dashboard()
```


This line is a *propositional formula*. The symbol `and` is the logical connective `∧`. The variables `user.is_logged_in` and `user.email_verified` are propositions — statements that are either true or false. The compiler's job is to evaluate that formula; the programmer's job is to write formulas that mean what they want them to mean.


Now consider a subtler example. Suppose you want to show the dashboard only to users who are logged in, have verified their email, and are *not* suspended. You write:


```
if user.is_logged_in and user.email_verified and not user.suspended:
    show_dashboard()
```


What if you wrote this instead?


```
if user.is_logged_in and user.email_verified or not user.suspended:
    show_dashboard()
```


Do these two lines do the same thing? Pause and think. We'll return to this exact question in Chapter 2, and by the end of that chapter you'll have a name for what's going on here (operator precedence and parenthesization of boolean formulas), a tool for checking your answer mechanically (truth tables), and a way to prove that two formulas are equivalent without checking every case.


### Idea 2: Recursion Is a Structure, Not a Trick


You've probably seen recursive functions — functions that call themselves. A classic example:


```
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
```


Most first-time programmers find recursion confusing. *How does the function call itself? Doesn't it just run forever?* The thing that makes recursion work is called **mathematical induction**, and once you understand it (Chapter 5), recursion stops being a trick and becomes a fundamental method for thinking about any problem that has a "smaller version of itself" inside.


More ambitiously: some data structures are *defined* recursively. A file system is a tree; each directory contains files and subdirectories, and each subdirectory is itself a file system. An HTML document is a tree; each element contains text and child elements, and each child is itself a document. A JSON object is a tree; and so on. Chapter 19 will show that almost every hierarchical structure in computing is a tree, and trees are exactly the recursive structures you'll understand by the end of this book.


### Idea 3: Cryptography Is Number Theory


When you type your credit card number into a website, the browser sends it to the website's server. That data travels through dozens of routers and switches owned by companies you've never heard of. Yet your card number is safe — not because the routers are honest, but because the data is **encrypted**: scrambled in a way only the intended recipient can unscramble.


How? With mathematics invented in the 1970s, based on ideas that trace back to Euclid around 300 BCE. The scheme is called **RSA**, after the initials of its inventors (Rivest, Shamir, Adleman). It uses prime numbers and modular arithmetic — subjects most people last saw in middle school, if at all.


In Chapter 9 you'll build RSA from scratch. You'll understand *why* it's secure. You'll see that its security depends on a single unsolved problem — factoring a 600-digit number into two primes is, in practice, impossible with current computers — and that if anyone ever found an efficient algorithm for that problem, online commerce would have to be rebuilt overnight.


This is the second thing discrete math gives you: **the power to build things that are mathematically guaranteed to do what they claim**. You can't build RSA without number theory, and you can't understand number theory without discrete math.


## 1.3 Discrete vs. Continuous — A Side-by-Side


Let's make the distinction concrete with a table.


| Question | Discrete | Continuous |
|---|---|---|
| How many friends do I have on a social network? | 247 | Not meaningful |
| How much coffee is in my cup? | Not meaningful | 237.4 ml (or arbitrarily precise) |
| How many prime numbers are less than 1,000? | 168 | Not meaningful |
| How fast is this car traveling? | Not meaningful | 27.31 m/s (or arbitrarily precise) |
| How many steps does bubble sort take on an array of size 10? | 45 | Not meaningful |
| How much fuel remains in the rocket? | Not meaningful | 1243.6 kg |


Notice the pattern. Questions about *counts*, *orderings*, *connections*, and *discrete choices* live in discrete math. Questions about *quantities*, *rates*, and *smoothly-varying values* live in continuous math.


Computers handle continuous quantities, of course — your phone measures temperature, your car's ECU reads the throttle position thousands of times a second. But a computer always handles a continuous quantity by **discretizing** it: turning it into a finite number of possible values. A temperature reading on your phone might be one of about 1000 possible integer values between -200 and +200 degrees, each representing a 0.4°C range. The world is continuous; the computer is discrete; some program has to translate between the two.


### Common Misconception


Many students assume that "discrete" means "easy" and "continuous" means "hard." The truth is almost the opposite. In calculus, if a function is well-behaved — smooth, continuous, differentiable — you can often say a lot about it very quickly using powerful general theorems. In discrete mathematics, there are no such guarantees. Each problem can be uniquely tricky, because discrete objects don't have smoothness to lean on.


The payoff is that the results in discrete math apply *exactly*. When you prove a theorem about prime numbers, it's true for all prime numbers, for all time — no approximation, no round-off, no "up to a constant factor." This sharpness is what makes discrete mathematics the natural language of algorithms and logic, even though it demands more ingenuity per theorem.


## 1.4 Introducing Three Threads


This book has three running examples that will reappear, in deeper and deeper form, across chapters. Watch for them. They're what the companion will use to build "aha" moments — the moment in Chapter 17 when you realize the social network from Chapter 2 has been *secretly a graph the whole time*. The moment in Chapter 9 when the Euclidean algorithm from Chapter 8 becomes the mathematical core of online shopping. These connections are the soul of the book.


### Thread A: Building FriendsConnect


We'll design a fictional social network application called **FriendsConnect** across the book. In Chapter 2, FriendsConnect needs a privacy filter — a propositional formula — to decide who sees each post. In Chapter 6, the set of users who mutually follow each other is a natural example of a *set intersection*. In Chapter 17, we'll finally admit what we've been building: a graph. Each time we revisit FriendsConnect, you'll understand it one layer deeper.


### Thread B: Proving Algorithms Correct


Starting with the simplest of arguments in Chapter 4 and building to full algorithm correctness proofs in Chapters 18 and 20. The guiding question: *how do we know Dijkstra's algorithm always gives the right answer?* By the end, you'll be able to answer that question with a full proof.


### Thread C: The Road to RSA


From "what is a prime number?" in Chapter 8 to "here is a complete description of how your browser secures your credit card number" in Chapter 9. This thread is short but deep — a proof that a handful of theorems, rigorously stated, can power a trillion-dollar economy.


## 1.5 How to Read This Book


Two practical notes before we begin.


First: **proofs are the point**. In almost every chapter there will be theorems and proofs. Resist the temptation to skim them. A proof is the mathematical equivalent of a compile-and-run: it checks that the theorem actually holds. If you only read the theorem statements, you're like a programmer who has only ever read specifications and has never actually executed a program. You won't really understand until you've watched the proof unfold.


That said: you don't have to produce proofs at the level of the textbook on day one. We'll build up to it. Chapter 4 introduces proof techniques at a genuinely beginner level.


Second: **exercises are not optional**. Every chapter ends with 8 to 15 exercises, distributed as concept checks, application problems, and open-ended "think deeper" questions. Doing these is where learning happens. You can read the solution too — every exercise has one — but try the problem first. You'll remember it ten times longer if you struggled with it before reading the answer.


## 1.6 Exercises


### Concept Check


**Q1.** Classify each of the following quantities as discrete, continuous, or mixed (i.e., can be meaningfully discussed either way depending on context). Briefly justify each answer.


(a) The number of likes on a social media post.
(b) The exact height of a person in meters.
(c) The number of operations a sorting algorithm performs on an array of 50 elements.
(d) The amount of time a program takes to execute, measured by a clock.
(e) The set of all possible passwords of length 8 using lowercase letters.


Hint
For each, ask yourself: "Can the answer be any real number, or is it restricted to a discrete set of values?" For time, think about how time is ultimately measured inside a computer.


**Answer:**


(a) **Discrete.** Likes are countable; you can have 0 likes or 1,000,000 likes, but never 3.5 likes. The set of possible values is the non-negative integers ℕ.


(b) **Continuous.** A person's height is a physical quantity on the continuous real line — you could measure it to arbitrary precision (1.73 m, 1.734 m, 1.7342 m, …), limited only by your measuring device.


(c) **Discrete.** An algorithm's operation count is always a non-negative integer. Asking "what does it mean for bubble sort to perform 45.7 operations?" has no answer.


(d) **Mixed in concept, discrete in practice.** Physically, time is continuous: a program's execution lasts some real-valued number of seconds. But when measured by a clock, it's reported in discrete ticks (nanoseconds, microseconds). Inside the computer — which is the system doing the measuring — everything is discrete.


(e) **Discrete.** There are exactly 26⁸ possibilities — a large but finite integer. The set is discrete because it consists of separate, distinguishable strings.


**Q2.** In Section 1.2, we gave two slightly different `if`-statements:


```
if A and B and not C:
    show_dashboard()
```


and


```
if A and B or not C:
    show_dashboard()
```


Assume Python's standard operator precedence rules (where `not` binds tighter than `and`, and `and` binds tighter than `or`). Find one assignment of truth values to A, B, C for which the two lines give *different* behaviors. Then explain in words why they differ.


Hint
Try A = False, B = False, C = False. Walk through both expressions with Python's precedence rules.


**Answer:**


Let A = False, B = False, C = False.


For the first expression, `A and B and not C`:


- Python evaluates left to right with `and` left-associative: `(A and B) and (not C)`
- `(False and False) and (not False)` = `False and True` = **False**


For the second expression, `A and B or not C`:


- Precedence: `not` binds tightest, then `and`, then `or`. So this parses as `(A and B) or (not C)`.
- `(False and False) or (not False)` = `False or True` = **True**


So with A = B = C = False, the first `if`-statement does not trigger, while the second does — they behave differently. The reason is that adding `or` to the mix changes the expression's logical structure: the first expression requires all three conditions (A, B, not C) to hold simultaneously, whereas the second is satisfied if *either* (A and B) is true *or* (not C) is true.


This is exactly the kind of bug that creeps into real code because spoken English is ambiguous about "and" and "or." Chapter 2 will give you tools — truth tables and logical equivalences — to check which formula you actually wrote.


**Q3.** Explain in one or two sentences what it means for an algorithm to be "proved correct." Why is this a stronger guarantee than "I've tested it on 100 inputs and it worked"?


Hint
Think about the difference between "works on every input I tried" and "works on every input that exists."


**Answer:**


An algorithm is proved correct when there is a mathematical argument showing that, for every legal input, it produces the correct output. Testing on 100 inputs only shows the algorithm works on those 100 inputs — it says nothing about the 101st, which might trigger a bug. A proof, by contrast, is like a test that implicitly covers every possible input simultaneously, including ones no one has ever run (or could ever run). This is a qualitatively stronger guarantee, especially for algorithms used in safety-critical systems like aircraft control, medical devices, or cryptography.


**Q4.** Give three examples of data structures used in programming that are hierarchical or "tree-like." For each, name one operation you perform on it in daily life or coding.


Hint
Think about the file system on your computer, the documents on the web, and how programming languages are parsed.


**Answer:** Three examples:


1. **A file system.** Each directory contains files and subdirectories; subdirectories are themselves directories. You navigate it by opening folders (traversing from parent to child) and searching by name. A natural operation is "find all files matching `*.py`" — this is a depth-first traversal of the tree.


2. **An HTML document (the DOM).** The document has a root `&#x3C;html>` element, which contains `&#x3C;head>` and `&#x3C;body>` children, which contain further elements, and so on. You operate on this tree every time a web page renders — and JavaScript's `document.querySelector` is literally a tree-search operation.


3. **An abstract syntax tree (AST) of a program.** When you run Python, the interpreter first parses your source code into a tree whose nodes are syntactic constructs (function definitions, expressions, statements). Tools like linters and refactoring tools walk this tree to analyze or transform code.


(Other valid answers: JSON objects, the registry on Windows, an organization chart, the structure of a chess game's possible moves, etc.)


### Application Problems


**Q5.** A simple programming problem: you are given a list of `n` distinct integers, and you want to find the largest one. Describe an algorithm that solves this problem, and argue informally that your algorithm always returns the correct answer.


Hint
The algorithm is probably one you'd write without thinking. The goal is to practice *explaining* it clearly. State what the algorithm does step by step, then state why it must return the largest element.


**Answer:**


**Algorithm:** Call the list `A` with elements `A[0], A[1], …, A[n-1]`. Maintain a variable `best` that stores "the largest element seen so far."


1. Initialize `best ← A[0]`.
2. For `i` from 1 to `n-1`: if `A[i] > best`, set `best ← A[i]`.
3. Return `best`.


**Informal argument for correctness:** We claim that after processing the element at index `i`, the variable `best` equals the largest element among `A[0], A[1], …, A[i]`.


This claim is true after step 1: `best = A[0]`, which is the largest element in the one-element subarray `A[0..0]`.


Whenever we process a new element `A[i]`:


- If `A[i]` is larger than the current maximum `best`, we update `best ← A[i]`, so `best` is now the max of the new larger subarray.
- If `A[i]` is not larger, then the max of `A[0..i]` is the same as the max of `A[0..i-1]`, which is still stored in `best`.


Either way, the claim continues to hold after processing `A[i]`. So when the loop ends, `best` holds the max of `A[0..n-1]`, which is the entire list. ∎


This informal reasoning will become a *formal* proof by induction in Chapter 5. For now, notice three important features of this argument:


1. We stated clearly what our variable `best` is supposed to mean at each stage (this is called a **loop invariant**).
2. We verified the invariant is true at the start.
3. We verified that each iteration preserves the invariant.


This three-step pattern — invariant + initialization + preservation — will become our main tool for reasoning about iterative algorithms.


**Q6.** Write pseudocode for an algorithm that takes a list of integers and returns True if any two elements are equal, and False otherwise. Then count (by hand) how many comparison operations your algorithm performs in the worst case on a list of size 5. What about size `n`?


Hint
The simplest correct algorithm compares every pair of elements. How many such pairs are there in a list of size n? You'll learn the formal counting tools for this in Chapter 11, but you can work out size 5 by hand.


**Answer:**


**Pseudocode:**


```
HasDuplicate(A):
  n ← length of A
  for i from 0 to n-2:
    for j from i+1 to n-1:
      if A[i] == A[j]:
        return True
  return False
```


**Counting comparisons for size 5.** The pairs (i, j) with i &#x3C; j and both in {0, 1, 2, 3, 4} are:


(0,1), (0,2), (0,3), (0,4), (1,2), (1,3), (1,4), (2,3), (2,4), (3,4)


That's 10 pairs. In the worst case — no duplicates, so the algorithm checks every pair — it performs **10 comparisons**.


**Size n.** By the same reasoning, the algorithm performs one comparison for every pair (i, j) with 0 ≤ i &#x3C; j ≤ n-1. The number of such pairs is the number of ways to choose 2 items from n, which Chapter 11 will formalize as the binomial coefficient `C(n, 2) = n(n-1)/2`.


For n = 5, this gives 5·4/2 = 10, matching our hand count.


This is also our first glimpse of **algorithm analysis**: an algorithm's running time is a function of its input size. For `HasDuplicate`, it's proportional to n²/2 — written in the notation of Chapter 14 as Θ(n²). For large n, this becomes slow, which is why computer scientists spend so much effort finding faster algorithms.


**Q7.** Think about the `HasDuplicate` algorithm from the previous problem. Can you think of a *faster* algorithm that solves the same problem? How does its running time compare?


Hint
What if you sorted the list first? Or used a data structure that makes "have I seen this element before?" very fast to check?


**Answer:**


Two faster algorithms:


**Option 1: Sort first, then scan for adjacent duplicates.**


```
HasDuplicate_Sort(A):
  A ← sort(A)
  for i from 0 to length(A) - 2:
    if A[i] == A[i+1]:
      return True
  return False
```


After sorting, any duplicates must be adjacent. The scan is `n - 1` comparisons. Sorting takes Θ(n log n) time (as we'll see in Chapter 14 using the Master theorem). So total: Θ(n log n). For n = 1,000,000 this is about 20 million operations, compared to 500 billion for the naive algorithm — a 25,000× speedup.


**Option 2: Use a hash set.**


```
HasDuplicate_Hash(A):
  seen ← empty hash set
  for x in A:
    if x in seen:
      return True
    add x to seen
  return False
```


Each operation on a hash set takes O(1) time on average (Chapter 7 discusses hash functions), so the whole algorithm takes O(n) time on average — even faster.


This is a preview of a recurring theme in computer science: **picking the right data structure can turn a quadratic algorithm into a linear one**. Chapters 18 and 20 will show several such transformations for graph problems.


**Q8. FriendsConnect, Meeting 1.** The FriendsConnect social network has 200 users. Each user can choose whether to make their profile "public" (anyone can see it) or "private" (only friends can see it). Today, we'll just ask a simple counting question: if each user independently chooses "public" or "private," how many distinct combinations of settings for the whole network are possible?


Hint
If one user has 2 choices, two users have 2 × 2 = 4 combinations. For n users…?


**Answer:**


Each of the 200 users independently has 2 choices. By the rule of product (which we'll formalize in Chapter 10), the total number of combinations is:


2 × 2 × 2 × … × 2 (200 times) = 2²⁰⁰


To get a feel for the size: 2²⁰⁰ ≈ 1.6 × 10⁶⁰, which is vastly more than the number of atoms in the observable universe (about 10⁸⁰ — although that's 10²⁰ times more, the scales are both incomprehensible). This illustrates why the "key space" of cryptographic systems is so enormous: small numbers of binary choices combine to produce astronomical totals. In Chapter 9 we'll see that RSA's security rests on a similar counting fact.


### Think Deeper


**Q9.** We said in Section 1.3 that a computer handles continuous quantities by *discretizing* them. Can you think of a situation where this discretization causes a real-world problem — a bug, a lost penny, or a failed system? You don't need to give the full technical story — a sketch or hypothesis is fine.


**Discussion:**


Many good answers exist. Some worth exploring:


- **Floating-point arithmetic.** Computers use a discrete approximation of real numbers called IEEE 754 floating point. Most real numbers — including famously simple ones like 0.1 — cannot be exactly represented. When you sum 0.1 + 0.2 in Python, you get 0.30000000000000004. In banking software, accumulating tiny rounding errors over millions of transactions can lead to small but systematic losses (or, historically, to legal disputes about whose error they are).


- **Time zone / leap second discretization.** Computers measure time in discrete ticks, yet the Earth's rotation isn't perfectly regular, so atomic time and astronomical time drift apart. International authorities periodically insert "leap seconds" to correct for this. In 2012, a leap second caused servers at Reddit, LinkedIn, and several airlines to crash, because their software assumed the discretization of time was always uniform.


- **Pixel representation.** A digital image represents color intensities with a finite number of bits per pixel (often 8, giving 256 values per color channel). For photographs of natural scenes, this is usually enough. But for medical imaging or scientific data, 8-bit discretization can hide important detail — leading to the development of 12-bit and 16-bit image formats.


- **Discretization of physics in games.** Video game physics engines use discrete time steps (typically 60 per second). If objects move very fast, they can "tunnel" through walls between steps — a well-known bug class. Games either shrink the time step or use special algorithms (swept-volume collision detection) to avoid it.


These examples reinforce a theme that runs through computer science: *the map is not the territory.* The discrete representation inside a computer is always an approximation of the continuous reality outside, and understanding the approximation's limits is essential to building reliable software.


**Q10.** Section 1.4 introduces three threads: FriendsConnect, proving algorithms correct, and the road to RSA. Which thread are you most curious about, and why? There are no wrong answers — but the question is worth thinking about, because what you're most curious about will shape how you read the book.


**Discussion:**


This is a reflection question, but here are three common patterns of answer, which the companion can use to tailor the reading experience:


- *"I'm most curious about FriendsConnect because I want to build apps like that someday."* Great — focus extra attention on Chapters 2, 6, 15, 17, and 18. By Chapter 23, you'll have designed a real application implicitly through the book.


- *"I'm most curious about proving algorithms correct because I want my code to be reliable."* Great — focus extra attention on Chapters 4, 5, and 18. The skill you're building is the core skill of anyone who writes code for mission-critical systems.


- *"I'm most curious about RSA because encryption feels like magic."* Great — Chapters 8 and 9 will give you the full explanation. You'll be able to explain RSA at dinner parties by the end of Chapter 9. Few other books get you there in two chapters.


A common experience of readers is that by the end of the book, they're most curious about a thread they weren't initially drawn to. This is a sign that you're expanding intellectually — an excellent sign.


**Q11.** One surprising idea in this chapter is that "my code works" can become a theorem. But can it really? Can you think of any *limitation* on what proving code correct can actually achieve? (This is an open question; even working computer scientists disagree.)


**Discussion:**


Several deep issues here:


- **Specifications can be wrong.** A proof shows your code satisfies its specification. But if the specification is wrong — if it doesn't capture what the user actually wants — the proof is useless. Specifying correctly is often harder than coding correctly.


- **Real systems interact with a messy world.** A program that talks to a database, a network, a human user, or a physical sensor can't be fully "proved correct" in isolation — its correctness depends on the correctness of everything it interacts with. Programs rarely run alone.


- **Proving code correct at scale is extraordinarily expensive.** For a typical commercial application with millions of lines of code, writing a full proof would take thousands of person-years. This is why proofs tend to be reserved for the core algorithms of mission-critical systems (operating systems kernels, cryptography libraries, aerospace control software).


- **Undecidability.** There are fundamental theoretical limits on what can be proved by algorithm. Turing's halting problem (Chapter 23) shows that no algorithm can correctly decide whether an arbitrary program halts. This means full automation of "prove any program correct" is impossible in principle.


None of these observations undermines the value of proof. They just narrow what it can and cannot do. In practice, the highest-reliability software today — the code that runs nuclear reactors, airliners, and cryptocurrency systems — uses a combination of careful specification, formal proofs of critical pieces, extensive testing, and careful review. Discrete math gives you one piece of this toolkit, and a crucial one.


## Chapter Summary


Discrete mathematics is the mathematics of distinct, countable things: integers, sets, graphs, and logical statements. Because computers ultimately handle everything as a finite collection of discrete values, discrete mathematics is the natural language of computer science.


Three themes will run through this book:


1. **Logic** gives us precise language for the conditions in our code (Chapter 2) and the statements of our theorems (Chapter 3 onwards).
2. **Induction** (Chapter 5) gives us a method for proving recursive algorithms correct — a skill that will reappear in Chapters 13, 14, 18, 19, and 20.
3. **Number theory** (Chapters 8 and 9) shows that deep mathematical facts can be engineered into systems that secure real-world commerce.


Three threads will weave these themes into concrete running examples: the FriendsConnect application, the craft of proving algorithms correct, and the road to RSA cryptography. Watch for each as they return.


Looking ahead: Chapter 2 begins the formal work by developing propositional logic — the mathematics underlying every `if`-statement you've ever written — and will give us our first precise vocabulary for reasoning. Let's begin.


---

© Socratopia — socratopia.app← PreviousPrefaceNext →Propositional Logic — The Grammar of If-Statements•*The author weaves the whole book into three threads — FriendsConnect, proving algorithms correct, and the road to RSA. Pick the one that pulls you hardest and let's follow it into Chapter 2 together.

Download FreeSocratopia · No reading required · No language barrier