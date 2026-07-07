### Why This Book Exists


Somewhere between your first "Hello, World!" program and your first real software project, a subtle truth emerges: computers are not really about code. They are about **precise reasoning on discrete structures**. Every `if`-statement is a proposition. Every database query is a predicate. Every data structure is a graph or a tree. Every algorithm is an argument, and the mathematics of computer science — **discrete mathematics** — is the grammar of those arguments.


This book teaches discrete mathematics the way a computer science undergraduate actually needs it: not as a collection of dusty theorems to memorize, but as a toolkit for thinking clearly about what your programs do, whether they do it correctly, and why they run as fast (or as slow) as they do.


We aim for the sweet spot between a dry reference text and a motivational popular-science book. The theorems are here, proved completely. The examples are concrete. The applications connect directly to the code you will write in your career. And because this book is published on **Socratopia**, every page is designed not just to be read, but to be *discussed* — turned into Socratic dialogue by your AI companion, who will probe, question, and rebuild your understanding one conversation at a time.


### What You'll Learn


The book is twenty-three chapters organized into five arcs:


1. **Logic and proofs (Chapters 1–5).** Propositional and predicate logic; direct proof, contradiction, and induction. The foundation of every argument that follows.


2. **Sets, functions, and number theory (Chapters 6–9).** Sets, functions, the algebra of integers, modular arithmetic, and RSA cryptography — a first taste of discrete mathematics put to dramatic practical use.


3. **Counting and combinatorics (Chapters 10–12).** Permutations, combinations, inclusion-exclusion, pigeonhole. The arithmetic of possibility.


4. **Recursion, relations, and graphs (Chapters 13–20).** Recurrence relations, the Master theorem, relations and partial orders, graph theory, BFS and DFS, Dijkstra, minimum spanning trees. The analytical toolkit for algorithms on networks.


5. **Computer science theory (Chapters 21–23).** Boolean algebra and digital circuits, finite automata and regular expressions, context-free grammars and a glimpse of Turing machines. How discrete math compiles down to the hardware that runs your code.


### What Makes This Book Different


- **Three threads weave through every chapter.** A running social network example called **FriendsConnect** illustrates every concept in a concrete application. A **proofs thread** builds up the art of proving algorithms correct, from informal arguments to fully rigorous induction. A **cryptography thread** arcs from elementary number theory to RSA and back to the hardware.


- **Every example is concrete before abstract.** We never state a definition before we have shown you the thing it defines. This makes the book especially suited to Socratic teaching — your AI companion can ask "what pattern do you notice?" before naming it.


- **Every exercise has a complete solution.** Not a sketch, not "left as an exercise," but a full argument you can follow line by line. This is so your companion can guide you through each step when you get stuck.


- **Common misconceptions are flagged explicitly.** Every chapter calls out the specific mistakes learners typically make, so you can recognize and avoid them — and so your companion can probe to make sure you have not quietly fallen for them.


- **Cross-chapter connections are everywhere.** A theorem in Chapter 9 reappears in Chapter 15 from a new angle. A proof pattern from Chapter 5 powers the MST correctness proof in Chapter 20. Reading the whole book builds a web of understanding that no chapter could give you on its own.


### Who This Book Is For


This book is written for first- or second-year computer science undergraduates, self-taught programmers who want to understand the mathematical foundations of their craft, and anyone with a year or two of programming experience who has felt that something is missing between their intuition about code and the theory that explains why code works.


The only hard prerequisite is high-school algebra. Familiarity with a programming language is helpful, because examples are framed in terms of programs, but all algorithms are written in pseudocode that any attentive reader can follow.


### How to Read This Book


- **In order.** The chapters build on one another. Skipping around will leave gaps. A typical reader spends 2.5 to 3.5 hours per chapter — 60 to 75 hours for the full book.


- **With your companion.** This book is published on **Socratopia**, where an AI companion reads ~10 pages at a time, then guides you through that material by asking questions, giving hints, and verifying understanding through the exercises. The book is designed to support this dialogue; it is not meant to be read passively.


- **With a pen and paper handy.** Work the exercises. Prove the proofs. Trace the algorithms. Discrete math is a skill, not knowledge — it only sticks if you practice it.


- **With patience for the proofs.** Proof-writing is the single hardest part of this book for most readers. It gets easier with practice. By Chapter 10 you will be reading proofs fluently; by Chapter 20 you will be writing your own.


### A Note on Style


Mathematics books fall on a spectrum from terse and axiomatic (Bourbaki at one end) to chatty and example-driven (Knuth at the other). We lean toward Knuth: conversational, example-first, with proofs that feel less like ritual and more like argument. Definitions are stated precisely — that is non-negotiable — but they appear *after* you have seen the idea in action, not before.


You will notice that this book talks to you. It asks questions. It flags the moments when a concept gets subtle. It gently points out where you might get confused. These are not random quirks — they are an attempt to write a book that supports the Socratic method rather than undercutting it. When you are reading alone, these prompts slow you down just enough to think. When you are reading with a companion, they are the raw material of the next great question.


### Acknowledgements


This book stands on the shoulders of the giants who built the field: Claude Shannon, John von Neumann, Alan Turing, Noam Chomsky, Donald Knuth, Leonhard Euler, and countless others whose discoveries are the content of what follows. It also stands on the shoulders of the textbooks that taught generations of computer scientists before — particularly Rosen's *Discrete Mathematics and Its Applications*, Sipser's *Introduction to the Theory of Computation*, and Cormen et al.'s *Introduction to Algorithms*. We aim not to replace any of them but to add a new voice: one tuned to the Socratic teaching experience that Socratopia makes possible.


Thank you for choosing to spend sixty-plus hours with us. We believe you will come out the other side with a deeper intuition for computing than most working programmers ever develop — and, we hope, with a lasting taste for the kind of careful, precise thinking that discrete mathematics rewards.


Let's begin.


— The SocraLab Team

© Socratopia — socratopia.appNext →Why Discrete Math Runs Your Computer•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier

---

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

---

# Chapter 2: Propositional Logic — The Grammar of If-Statements


At the end of Chapter 1, we asked whether these two lines of code do the same thing:


```
if A and B and not C:
    show_dashboard()
```


```
if A and B or not C:
    show_dashboard()
```


We found — by trying the case A = B = C = False — that they don't. But that argument only showed the two formulas disagree on one specific input. Are they different on other inputs? On most inputs? What if the bug hides in some rare combination we didn't try? These are exactly the questions that **propositional logic** — the topic of this chapter — answers with mechanical certainty. By the end of Section 2.2, you'll have a tool (the truth table) that checks any two boolean expressions for equivalence on *all* inputs in one table, and by the end of Section 2.4, you'll have algebraic rules that let you simplify complex formulas without writing out any truth tables at all.


## 2.1 Propositions and Connectives


### Definition: Proposition


A **proposition** is a declarative statement that is either true or false, but not both.


In plain language: a proposition is any English sentence for which "is this true?" has a definite yes-or-no answer. We don't need to *know* the answer — the sentence "there is intelligent life elsewhere in the universe" is a proposition even though we don't know whether it's true. We just need the sentence to have a truth value in principle.


**Examples of propositions:**


- "Paris is the capital of France." (True)
- "7 is a prime number." (True)
- "9 is a prime number." (False)
- "Every even integer greater than 2 is the sum of two primes." (Truth value unknown — this is the Goldbach conjecture, unresolved for 280 years.)


**Examples of non-propositions:**


- "What time is it?" (A question — no truth value.)
- "Please close the door." (A command.)
- "This sentence is false." (A paradox — cannot consistently be assigned either truth value. We'll set such sentences aside; they require more sophisticated logic to handle.)
- "x + 3 = 7." (Depends on x — neither definitively true nor definitively false. We'll give this a name, *predicate*, in Chapter 3.)


In a computer program, a proposition corresponds to a boolean-valued expression: `user.is_logged_in`, `x > 5`, `A == B`. Each of these is either true or false given a fixed state of the program.


### Notation for propositions


We use capital letters (P, Q, R, A, B) as variables ranging over propositions. Writing "let P be the proposition that it is raining" means: P takes the value true if it is raining, false otherwise. You can read P as a shorthand for the English statement.


### The Connectives


We combine propositions using **logical connectives**. Programmers know most of these by name already — and, or, not — but mathematicians have standard notation that is worth learning because it is universal and unambiguous.


| Connective | Symbol | English | Programming keyword |
|---|---|---|---|
| Negation | ¬P | "not P" | `not P`, `!P` |
| Conjunction | P ∧ Q | "P and Q" | `P and Q`, `P &#x26;&#x26; Q` |
| Disjunction | P ∨ Q | "P or Q" | `P or Q`, `P ‖ Q` |
| Implication | P → Q | "if P, then Q" | (often absent; see below) |
| Biconditional | P ↔ Q | "P if and only if Q" | `P == Q` (when P, Q are booleans) |


The first three should feel natural. The last two — implication and biconditional — are worth pausing over.


### Implication


The implication `P → Q` reads "if P, then Q." It is false exactly when P is true and Q is false. In all three other cases (both true, both false, or P false and Q either), the implication is true.


This trips up beginners because the case "P is false, Q is anything" also makes the implication true — a "vacuous truth" that feels unnatural. Think of implication as a **promise**: "If you do the homework, you'll get a good grade." If you don't do the homework, the promise hasn't been broken, regardless of what grade you get. The promise is only broken when the hypothesis holds but the conclusion fails.


In programming, implications don't correspond to a single operator, but they appear in specifications all the time. "If the input is sorted, the output is sorted" is an implication. "If `x > 0`, then `sqrt(x)` is defined" is an implication.


### Biconditional


The biconditional `P ↔ Q` reads "P if and only if Q" and means: P and Q have the same truth value. So `P ↔ Q` is true when both are true or both are false; false when they differ. Programmers see this every day when writing `==` between two booleans — `isLoggedIn == isVerified` is exactly `isLoggedIn ↔ isVerified`.


### Common Misconception


Students often think the English "or" in ordinary speech matches mathematical `∨`. It usually does — but there's a subtle case. Consider "Would you like soup or salad?" at a restaurant. In English this is usually understood as **exclusive or**: one, not both. But mathematical `∨` (called *inclusive or*) is true when either one or both are true. So `P ∨ Q` is true if P, Q, or both are true.


Programming languages follow the mathematical convention: `P or Q` in Python is inclusive or. If you want exclusive or — true when exactly one is true — you use `!=` on booleans, or `^` (XOR) in bitwise context. In this book, "or" always means inclusive or unless explicitly stated.


## 2.2 Truth Tables


### Pause: guess before you read the table


Before we write down the official truth table, try it yourself. Grab a scrap of paper (or do it in your head) and answer four questions:


1. `¬P` is true when P is **___**, false when P is **___**.
2. `P ∧ Q`: for each of the four combinations of P, Q (TT, TF, FT, FF), is the conjunction true?
3. `P ∨ Q`: same four combinations, which are true?
4. `P → Q` — the tricky one. Read it as "if P, then Q." Under which of the four rows would you say the statement has been **broken**? Mark each row T or F.


Commit to an answer, then read on. If your guess for `P → Q` disagrees with the table below, that disagreement is valuable — it pinpoints exactly where your English intuition and the logician's definition diverge, and the table becomes an *explanation* rather than something to memorize.


Now we come to the central computational tool of propositional logic: the **truth table**. A truth table lists every possible combination of truth values for the input propositions and computes the resulting truth value of a compound formula.


### Truth tables for the basic connectives


| P | Q | ¬P | P ∧ Q | P ∨ Q | P → Q | P ↔ Q |
|---|---|---|---|---|---|---|
| T | T | F | T | T | T | T |
| T | F | F | F | T | F | F |
| F | T | T | F | T | T | F |
| F | F | T | F | F | T | T |


Read carefully: each row is one possible assignment of truth values to P and Q. With two variables, there are 2² = 4 rows. With three variables, 2³ = 8. With n variables, 2ⁿ. This growth — exponential in the number of variables — will come up repeatedly.


### Truth tables for compound formulas


To build a truth table for a complicated formula, introduce one column per sub-expression and build up from the smallest pieces.


**Example.** Build a truth table for `(P → Q) ∧ (Q → P)`. This is a conjunction of two implications. We'll see that it's logically equivalent to `P ↔ Q`.


| P | Q | P → Q | Q → P | (P → Q) ∧ (Q → P) |
|---|---|---|---|---|
| T | T | T | T | T |
| T | F | F | T | F |
| F | T | T | F | F |
| F | F | T | T | T |


The last column matches the biconditional column of the previous table exactly. This is one instance of a **logical equivalence**: `(P → Q) ∧ (Q → P) ≡ P ↔ Q`.


### Definition: Logical Equivalence


Two formulas φ and ψ are **logically equivalent**, written `φ ≡ ψ`, if they have the same truth value under every assignment to the variables.


In plain language: two formulas are equivalent when their truth tables match column for column. Any two equivalent formulas can be substituted for each other in any expression without changing the expression's truth value.


### FriendsConnect, Meeting 2: The Privacy Filter


Our running social network FriendsConnect needs to decide who sees each post. Rather than throw a five-variable Boolean formula at you all at once, we'll build it up the way a real product team would — one requirement at a time — and each time, write down both the English rule and its symbolic translation side by side.


**Iteration 1 — Basic access control.**


> *English:* "Show the post to user U if U is logged in AND U has verified their email AND U is not suspended."


Introduce three propositions: $L$
$\text{show}_1 = L \wedge V \wedge \neg S.$← PreviousWhy Discrete Math Runs Your ComputerNext →Predicate Logic — Quantifying the World•*DNF and CNF look like academic housekeeping but are actually the lingua franca of SAT solvers and circuit design. Next chapter we'll add quantifiers so this logic can speak about infinitely many things at once.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 3: Predicate Logic — Quantifying the World


Propositional logic, we saw in Chapter 2, handles statements with a definite truth value. But many of the most important claims in mathematics and computer science are not statements about particular things — they're statements about *all* things of a certain kind, or about *some* thing we don't name.


"Every prime greater than 2 is odd."


"There exists a positive integer larger than any other positive integer." (A false claim worth knowing how to state.)


"For every user u and every friend f of u, the friend count for u is at least 1."


These sentences talk about *all* or *some* of an infinite collection of objects. Propositional logic alone cannot express them — there's no proposition `P` that means "every prime greater than 2 is odd" while letting you reason about the individual primes inside. We need richer machinery. That machinery is **predicate logic**, built on top of propositional logic by adding *predicates* (propositions that depend on a variable) and *quantifiers* (the symbols ∀ and ∃).


## 3.1 Predicates


### Definition: Predicate


A **predicate** is a statement containing one or more free variables, which becomes a proposition once each variable is assigned a value from a specified **domain**.


In plain language: a predicate is a template for a proposition. "x > 5" isn't a proposition — it could be true or false depending on x. But once we pick x, like x = 7, it becomes the proposition "7 > 5" with truth value True.


We write predicates using function-like notation. If `P(x)` denotes the predicate "x > 5," then:


- `P(7)` is the proposition "7 > 5" — true.
- `P(3)` is the proposition "3 > 5" — false.
- `P(x)` alone (with x unspecified) is a predicate, not a proposition.


Predicates can have more than one variable. Let `F(x, y)` denote "x and y are friends" on FriendsConnect. Then `F(alice, bob)` is a proposition (true or false in the social graph), but `F(x, y)` with neither specified is a two-variable predicate.


### The domain of discourse


When we say `P(x)` is "x > 5," we need to specify *what x ranges over*. If x is a natural number, the domain is ℕ = {0, 1, 2, 3, …}. If x is an integer, the domain is ℤ. If x is a user of FriendsConnect, the domain is the set of current users.


The domain matters. The predicate "x > 5" behaves differently over ℕ (only finitely many counterexamples: 0, 1, 2, 3, 4, 5) than over ℝ (infinitely many counterexamples, densely packed). Always state the domain when using predicates.


**Programmer's analogue:** a predicate is like a function that returns a boolean. `is_adult(user)` is a predicate. `is_friend(user_a, user_b)` is a two-variable predicate. Every SQL `WHERE` clause is a predicate. Every type check (`isinstance(x, int)`) is a predicate.


## 3.2 Quantifiers


### The programmer's intuition first


Before the formal definitions, here is the one-sentence bridge to code you already write. Predicate logic's two quantifiers correspond almost exactly to two built-in list operations in every mainstream language:


| Logic | Python | JavaScript | SQL | Plain English |
|---|---|---|---|---|
| `∀x ∈ D, P(x)` | `all(P(x) for x in D)` | `D.every(x => P(x))` | `NOT EXISTS (... WHERE NOT P)` | "every x in D satisfies P" |
| `∃x ∈ D, P(x)` | `any(P(x) for x in D)` | `D.some(x => P(x))` | `EXISTS (... WHERE P)` | "at least one x in D satisfies P" |


If you've ever written `all(x > 0 for x in prices)` to check that a cart has no free items, you've written `∀x ∈ prices, x > 0`. If you've ever written `any(u.is_admin for u in users)` to check whether any user is an admin, you've written `∃u ∈ users, \text{isAdmin}(u)`. The mathematical symbols are just a compact, language-independent way to state the same idea.


One subtlety worth naming now: in both code and logic, `∀` over the **empty** collection is vacuously true (`all([])` returns `True` in Python), and `∃` over the empty collection is vacuously false (`any([])` returns `False`). If this feels backwards, the short explanation is: "for every x in the empty set, anything" — there are no x's to violate anything — versus "there exists an x in the empty set such that..." — there's nothing there to witness the claim. We'll see why this convention keeps the algebra of quantifiers clean.


### Definition: Universal Quantifier


The statement `∀x ∈ D, P(x)` — read "for all x in D, P(x)" — is true if P(x) is true for every x in the domain D. Otherwise it is false.


### Definition: Existential Quantifier


The statement `∃x ∈ D, P(x)` — read "there exists x in D such that P(x)" — is true if P(x) is true for at least one x in the domain D. Otherwise it is false.


In plain language:


- `∀` means "for every," "for all," "always."
- `∃` means "for some," "there exists at least one," "there is."


We often drop the `∈ D` when the domain is clear from context.


### Basic examples


Let the domain be integers ℤ.


- `∀x (x² ≥ 0)`: True. Every integer squared is non-negative.
- `∃x (x &#x3C; 0)`: True. For instance, x = -1 satisfies x &#x3C; 0.
- `∀x (x > 0)`: False. The integer x = -1 is a counterexample.
- `∃x (x² = 2)`: False in ℤ (no integer squares to 2). True in ℝ (take x = √2).


The last example shows why the domain matters.


### FriendsConnect, Meeting 3: Database Queries Are Quantified Statements


FriendsConnect lets you search for people. One search the app supports: "find users who have at least one friend who lives in France." Let:


- U = the set of users
- F(x, y) = "x and y are friends"
- L(x, c) = "x lives in city/country c"


Then the query "which user `u` has at least one friend living in France?" is answered by finding all u such that:


`∃y ∈ U, (F(u, y) ∧ L(y, "France"))`


A database engine would translate this into a SQL query like:


```
SELECT u.name FROM users u
WHERE EXISTS (
  SELECT 1 FROM users y, friendships f
  WHERE f.user_a = u.id AND f.user_b = y.id
    AND y.country = 'France'
);
```


The `EXISTS` keyword in SQL corresponds exactly to `∃`. The implicit `WHERE` condition matching a row in `users` corresponds to `∀` over users (we're finding all u for which the existential is true). **Every SQL query is a formula in predicate logic.** This isn't a metaphor — it's literally the formal foundation of how relational databases were designed in the 1970s.


Think about what that means. The person who designed the SQL you use today was applying the predicate logic you're reading about now.


## 3.3 Nested Quantifiers


Many important statements combine multiple quantifiers.


- "For every user, there exists a unique friend list": `∀u ∃L, (L is u's friend list)` — combines ∀ and ∃.
- "There exists an integer greater than every other integer" — `∃x ∀y (x ≥ y)` — a false claim.
- "For every integer, there exists a larger integer" — `∀x ∃y (y > x)` — a true claim, saying ℤ has no maximum.


**Order matters.** Look carefully at the two statements above:


- `∃x ∀y (x ≥ y)`: "There's one x that is ≥ every y." (False: no integer dominates all others.)
- `∀y ∃x (x ≥ y)`: "For every y, there's some x that is ≥ it." (True: given any y, take x = y.)


These are different statements with different truth values, just by swapping the order of quantifiers. This is one of the most common errors in both mathematics and specification writing.


### A programmer's analogue of nested quantifiers


In a doubly-nested loop:


```
for i in range(n):
    for j in range(n):
        check(i, j)
```


If the inner check depends on both `i` and `j`, the iteration is checking `∀i ∀j P(i, j)`. But now consider:


```
for i in range(n):
    x = None
    for j in range(n):
        if condition(i, j):
            x = j
            break
    if x is None:
        return "FAIL"
return "OK"
```


This is checking `∀i ∃j, condition(i, j)` — for every i, there exists a j satisfying condition. The outer `for` handles the ∀, the inner loop + break handles the ∃. Understanding which is which prevents a whole class of subtle bugs.


### Common Misconception


Students often assume that `∀x ∃y P(x, y)` and `∃y ∀x P(x, y)` are equivalent. **They are not.**


Compare:


- `∀x ∈ Humans, ∃y ∈ Humans, (y is x's mother)`: "Every human has a mother." **True.**
- `∃y ∈ Humans, ∀x ∈ Humans, (y is x's mother)`: "There is one woman who is the mother of every human." **False.**


The first says each x can have its *own* y; the second says there's a single y that works for all x. Never swap quantifier order without carefully checking — in general, ∀∃ and ∃∀ express different ideas.


An equivalence that *does* hold: consecutive same-type quantifiers can be swapped. `∀x ∀y P(x, y) ≡ ∀y ∀x P(x, y)` and `∃x ∃y P(x, y) ≡ ∃y ∃x P(x, y)`. The subtlety only arises with mixed quantifiers.


## 3.4 Negating Quantified Statements


One of the most useful skills in predicate logic — and in writing correct software specifications — is negating a quantified statement.


### The negation rules


- `¬(∀x P(x)) ≡ ∃x ¬P(x)`
- `¬(∃x P(x)) ≡ ∀x ¬P(x)`


In plain language:


- The negation of "every x satisfies P" is "there exists an x that does *not* satisfy P" (i.e., a counterexample).
- The negation of "some x satisfies P" is "every x *fails* to satisfy P."


These are the quantifier-world generalizations of De Morgan's laws from Chapter 2. If the domain is finite, say {a, b, c}, then `∀x P(x)` is just `P(a) ∧ P(b) ∧ P(c)`, and De Morgan's gives:


`¬(P(a) ∧ P(b) ∧ P(c)) ≡ ¬P(a) ∨ ¬P(b) ∨ ¬P(c)`


which is exactly `∃x ¬P(x)`. The quantifier rules extend this to infinite domains.


### Negating nested statements


The rules apply one quantifier at a time, turning ∀ into ∃ and ∃ into ∀ as the negation "moves inward." Consider:


`¬(∀x ∃y P(x, y))`
`≡ ∃x ¬(∃y P(x, y))` (negate the outermost quantifier)
`≡ ∃x ∀y ¬P(x, y)` (negate the next quantifier)


**The negation of "for every x there exists a y" is "there exists an x for which no y works."** This is an extremely common pattern in mathematical reasoning and debugging.


### Example: Negating a specification


Suppose a software specification says: "For every user u logged in at least 5 days in the past month, there exists at least one recommendation in their feed."


Formally: `∀u ∈ U, (LoggedIn5Days(u) → ∃r, Recommended(u, r))`.


What does it mean for this spec to be *broken*? Negate:


- `¬(∀u, (LoggedIn5Days(u) → ∃r, Recommended(u, r)))`
- `≡ ∃u, ¬(LoggedIn5Days(u) → ∃r, Recommended(u, r))`
- `≡ ∃u, (LoggedIn5Days(u) ∧ ¬∃r, Recommended(u, r))` (using `¬(P → Q) ≡ P ∧ ¬Q`)
- `≡ ∃u, (LoggedIn5Days(u) ∧ ∀r, ¬Recommended(u, r))`


In words: "There exists a user who logged in at least 5 days but has no recommendations at all." This is a concrete, testable bug description. Your QA team can search for such a user and, if they find one, report the failing spec.


Converting positive specs into negations is how you design useful test cases. The negation tells you *what broken looks like*.


## 3.5 Free and Bound Variables


### Definition: Bound and Free Variables


In a quantified expression, a variable is **bound** if it is covered by (in the scope of) a quantifier. A variable is **free** if it is not bound by any quantifier.


In plain language: a bound variable is "owned" by a quantifier; changing its name doesn't change the meaning. A free variable is "open" — it looks to the outside context to be assigned.


- In `∀x P(x)`, x is bound.
- In `P(x) ∧ ∃y Q(x, y)`, y is bound (by ∃), and x is free — its value must come from context.


### The scope of a quantifier


The **scope** of a quantifier is the sub-expression it governs. Usually, this is marked by parentheses or the natural grammatical extent.


- `∀x (P(x) ∧ Q(x))`: x is bound throughout the parenthesized expression.
- `∀x P(x) ∧ Q(x)`: x is bound only in P(x); in Q(x) it is free. (Most mathematicians avoid writing this — it's ambiguous — but formally, this is the rule.)


When in doubt, add parentheses. Clarity in specifications is worth the extra characters.


### Bound variables can be renamed


Because a bound variable is "owned" by its quantifier, you can rename it to any fresh name without changing meaning. `∀x (x² ≥ 0)` means exactly the same as `∀n (n² ≥ 0)` or `∀z (z² ≥ 0)`. This is called **alpha-renaming**, a concept that will reappear in logic, in database query optimization, and (most vividly) in programming-language theory.


Practical consequence: when you debug a specification, renaming a confusing variable is always safe. If someone wrote `∀x ∃x (P(x, x))` (which is technically ambiguous because of shadowing), you can rename inner x to a fresh letter: `∀x ∃y (P(x, y))`. The expression is now unambiguous.


## 3.6 Translating English to Predicate Logic


Translation is where predicate logic becomes a practical skill. Let's work through typical examples.


**Domain**: all students at a university. Predicates: `CS(x)` = "x is a computer-science student," `G(x)` = "x has graduated."


- "All CS students have graduated." → `∀x (CS(x) → G(x))`
- "Some CS student has graduated." → `∃x (CS(x) ∧ G(x))`
- "No CS student has graduated." → `∀x (CS(x) → ¬G(x))` or equivalently `¬∃x (CS(x) ∧ G(x))`
- "Only CS students have graduated." → `∀x (G(x) → CS(x))`. Equivalent to "if x has graduated, x is a CS student."


Notice the subtle pattern: **"all P are Q"** translates with `→` and `∀`; **"some P are Q"** translates with `∧` and `∃`. Why the difference?


If you wrote "all CS students have graduated" as `∀x (CS(x) ∧ G(x))`, that would say *everyone* in the domain is a CS student who has graduated — way too strong. With `→`, we say: *for every x, if x is CS, then x has graduated.* Non-CS students are irrelevant (they make the implication vacuously true).


For "some CS student has graduated," if you wrote `∃x (CS(x) → G(x))`, that's weaker than intended — it's true the moment *any* non-CS student exists, because the implication is vacuously true for them. With `∧`, we require a specific x that is *both* a CS student *and* has graduated.


This pattern — `∀ + →` for "all," `∃ + ∧` for "some" — is a reliable translation template. Memorize it.


## 3.7 A Worked Example: Stating an Algorithm's Correctness


Here's a predicate-logic specification of what it means for a sorting algorithm to be correct. Let `A` be an input array of length n, and `B` the output array. The sort is correct if:


1. **B is in non-decreasing order**: `∀i, j (0 ≤ i &#x3C; j &#x3C; n → B[i] ≤ B[j])`
2. **B is a permutation of A**: there is a bijection σ from {0, …, n-1} to itself such that `∀i, B[i] = A[σ(i)]`. (Chapter 7 will formalize "bijection.")


The correctness spec has *both* parts — a sort that just returns [0, 1, 2, …, n-1] would satisfy part 1 but not part 2. A correctness proof for your sorting algorithm must establish both. Writing specifications in predicate logic forces you to state these nuances precisely.


## 3.8 Exercises


### Concept Check


**Q1.** Translate each English sentence into predicate logic. Use the specified predicates. State the domain clearly.


(a) "Every integer has an additive inverse." Domain: ℤ. Predicate: `Inverse(x, y)` = "x + y = 0."


(b) "Some integer has no multiplicative inverse in ℤ." Domain: ℤ. Predicate: `MultInv(x, y)` = "x · y = 1."


(c) "Between any two distinct rationals, there is another rational." Domain: ℚ (rational numbers). Predicate: `Between(x, y, z)` = "x &#x3C; z &#x3C; y."


Hint
For (a) and (b), identify whether the outer quantifier is "every" (∀) or "some" (∃). For (c), note that the outer quantifiers bind two variables, and the "between" claim is existential.


**Answer:**


(a) `∀x ∃y, Inverse(x, y)` — "for every integer x, there exists some y such that x + y = 0." (True: take y = -x.)


(b) `∃x ∀y, ¬MultInv(x, y)` — "there exists an integer x such that for all y, xy ≠ 1." (True: take x = 0. Then 0y = 0 ≠ 1 for all y.)


(c) `∀x ∀y (x &#x3C; y → ∃z, (x &#x3C; z ∧ z &#x3C; y))` — "for any two rationals with x &#x3C; y, there's a rational z strictly between them." (True in ℚ. Take z = (x+y)/2.)


**Q2.** Negate each statement. Push the negation all the way to the atomic level (so no `¬` appears except on atomic predicates).


(a) `∀x ∃y P(x, y)`


(b) `∀ε > 0, ∃δ > 0, ∀x (|x - a| &#x3C; δ → |f(x) - L| &#x3C; ε)` (the formal definition of a limit in calculus)


(c) `∃x ∀y (P(x) ∧ Q(x, y))`


Hint
Apply the quantifier negation rules one level at a time. For (b), remember that the negation of an implication is `P ∧ ¬Q`.


**Answer:**


(a) `¬(∀x ∃y P(x, y)) ≡ ∃x ∀y ¬P(x, y)`.


(b) Negating the limit definition:


- `¬(∀ε ∃δ ∀x (|x-a|&#x3C;δ → |f(x)-L|&#x3C;ε))`
- `≡ ∃ε ¬(∃δ ∀x (|x-a|&#x3C;δ → |f(x)-L|&#x3C;ε))`
- `≡ ∃ε ∀δ ¬(∀x (|x-a|&#x3C;δ → |f(x)-L|&#x3C;ε))`
- `≡ ∃ε ∀δ ∃x ¬(|x-a|&#x3C;δ → |f(x)-L|&#x3C;ε)`
- `≡ ∃ε > 0, ∀δ > 0, ∃x (|x-a|&#x3C;δ ∧ |f(x)-L|≥ε)`


In words: "There is some ε > 0 such that for every δ > 0, there is some x within δ of a where f(x) differs from L by at least ε." This is precisely what it means to say **the limit does not exist** (or is not L). Calculus students who have never seen this negation often struggle with discontinuity proofs — now you have a mechanical way to generate the condition to check.


(c) `¬(∃x ∀y (P(x) ∧ Q(x, y))) ≡ ∀x ∃y ¬(P(x) ∧ Q(x, y)) ≡ ∀x ∃y (¬P(x) ∨ ¬Q(x, y))`.


**Q3.** Determine whether each of the following statements is true or false. The domain is the integers ℤ.


(a) `∀x ∃y (y = x + 1)`
(b) `∃y ∀x (y = x + 1)`
(c) `∀x ∀y (x + y = y + x)`
(d) `∃x ∀y (x · y = y)`


Hint
For the ones with ∃ followed by ∀, ask whether there's a *single* choice of the first variable that works for all values of the second.


**Answer:**


(a) **True.** For every x, take y = x + 1.


(b) **False.** Would require a single y that equals x + 1 for every x simultaneously. Impossible — as x varies, x + 1 varies too.


(c) **True.** Integer addition is commutative.


(d) **True.** Take x = 1. Then 1 · y = y for every y. (This says 1 is a multiplicative identity — a fact about ℤ we'll revisit in Chapter 6.)


**Q4.** Give a predicate-logic statement that says "there exists exactly one x such that P(x)." (This quantifier is sometimes written `∃!`.)


Hint
"Exactly one" is two claims: existence, and uniqueness. Uniqueness can be phrased as "if two things both satisfy P, they're equal."


**Answer:**


`∃x (P(x) ∧ ∀y (P(y) → y = x))`


In words: "There exists some x such that P(x) is true, *and* for every y satisfying P, y must equal x."


The first conjunct is existence; the second is uniqueness. This matters in CS because many specifications require uniqueness — "there is exactly one user with this email address," "there is a unique shortest path."


### Application Problems


**Q5.** (Building on FriendsConnect from Section 3.2.) Let U be the set of FriendsConnect users, `F(x, y)` = "x and y are friends" (assume F is symmetric: `F(x, y) ↔ F(y, x)`), `L(x, c)` = "x lives in country c," and `A(x)` = "x is an adult." Translate these into predicate logic:


(a) "Every user has at least two friends."
(b) "Some French user has no friends who live in Germany."
(c) "There is a user who is friends with every adult."
(d) Negate (c).


Hint
For (a), "at least two friends" means there exist two *distinct* ys, both friends with the user. For (d), walk the negation through the quantifiers.


**Answer:**


(a) `∀u ∈ U, ∃y, ∃z (F(u, y) ∧ F(u, z) ∧ y ≠ z)`.


Note the `y ≠ z` is essential — without it, `∃y ∃z, F(u, y) ∧ F(u, z)` could be satisfied by y = z, not giving two distinct friends.


(b) `∃u ∈ U, (L(u, "France") ∧ ∀y (F(u, y) → ¬L(y, "Germany")))`.


In words: there's a French user all of whose friends live outside Germany.


(c) `∃u ∈ U, ∀x (A(x) → F(u, x))`.


In words: some user is friends with every adult.


(d) Negation of (c): `∀u ∈ U, ∃x (A(x) ∧ ¬F(u, x))`.


In words: every user has at least one adult who is not their friend. Or equivalently: no user is friends with *all* adults.


**Q6.** Consider an algorithm that's supposed to compute the maximum element in an array. Write a predicate-logic specification of what it means for the algorithm to be correct. Assume the input is an array A of length n ≥ 1, and the output is a single integer m. Your spec should capture two properties: (1) m is one of the elements of A, (2) m is at least as large as every element of A.


Hint
Property 1 is "there exists an index i such that A[i] = m." Property 2 is "for all indices j, A[j] ≤ m."


**Answer:**


`(∃i, (0 ≤ i &#x3C; n ∧ A[i] = m)) ∧ (∀j, (0 ≤ j &#x3C; n → A[j] ≤ m))`


Splitting into parts:


- **Membership:** `∃i (0 ≤ i &#x3C; n ∧ A[i] = m)` — m is one of the elements of A.
- **Upper bound:** `∀j (0 ≤ j &#x3C; n → A[j] ≤ m)` — every element is ≤ m.


Both properties are required. If we had only the membership claim, m could be any element, not necessarily the max. If we had only the upper bound, m could be some huge number like 10¹⁰⁰ that isn't in A at all.


This kind of two-part spec — membership plus an optimality property — will become the standard way to specify "argmax" operations, MST problems (Chapter 20), shortest paths (Chapter 18), and more.


**Q7.** Translate the following common programming contract into predicate logic: "For a priority queue, the top element is always the element with the smallest key among all elements in the queue."


Hint
Let Q be the multiset of elements, Key(e) be the key of element e, Top(q) be the element returned by `top()`. Your spec says: for every non-empty q, Top(q) ∈ q and Key(Top(q)) ≤ Key(e) for every e ∈ q.


**Answer:**


Let Q denote the queue (a multiset of elements), and Key(e) the key of e. Then:


`∀q (q ≠ ∅ → (Top(q) ∈ q ∧ ∀e ∈ q, Key(Top(q)) ≤ Key(e)))`


In words: "For every non-empty queue q, Top(q) is an element of q, and its key is the minimum among all elements of q."


This kind of specification is what's called a *class invariant* in software engineering. Formal verification tools translate such specs into runtime assertions or into proof obligations for a theorem prover.


**Q8.** A **prime number** is an integer p > 1 whose only positive divisors are 1 and p. Express "p is prime" as a predicate-logic statement. Then express "there are infinitely many primes" as a predicate-logic statement (hint: "infinitely many" is an existential-style claim — for every bound N, there's a prime larger than N).


Hint
"d divides p" can be expressed as `∃k, p = d · k` with k a positive integer. "Only 1 and p divide p" means: for all d dividing p, d = 1 or d = p.


**Answer:**


**"p is prime" formally:**


`Prime(p) ≡ (p > 1) ∧ (∀d ∈ ℤ⁺, ((∃k ∈ ℤ⁺, p = d · k) → (d = 1 ∨ d = p)))`


In words: p is greater than 1, and for every positive divisor d of p, d must be 1 or p.


**"There are infinitely many primes":**


`∀N ∈ ℕ, ∃p ∈ ℕ, (p > N ∧ Prime(p))`


In words: "For every natural number N, there exists a prime greater than N." This is the correct way to say "infinitely many": not that we have ∞ as a number, but that no finite bound contains them all. We'll prove this statement — one of Euclid's most elegant theorems — in Chapter 4.


### Think Deeper


**Q9.** Compare and contrast `∀x (P(x) → Q(x))` and `∀x P(x) → ∀x Q(x)`. Are they equivalent? If so, prove it; if not, give an example where they differ.


Hint
Consider a domain where P holds for some but not all elements.


**Discussion:**


They are **not equivalent**.


- `∀x (P(x) → Q(x))`: For every x, if P(x) holds, then Q(x) holds. This allows some x to have P false (the implication is vacuously true for them) and still be true overall.


- `∀x P(x) → ∀x Q(x)`: If every x satisfies P, then every x satisfies Q. This is a claim about whole predicates.


**Counterexample:** Domain = {1, 2}, P(1) = T, P(2) = F, Q(1) = T, Q(2) = F.


- `∀x (P(x) → Q(x))`: Check x=1: T → T = T. Check x=2: F → F = T. Conjunction: **True.**
- `∀x P(x) → ∀x Q(x)`: `∀x P(x)` is (T ∧ F) = F, so the whole implication is vacuously **True.**


Here both are true, so they don't disagree. Let me find a better counterexample.


Domain = {1, 2}, P(1) = T, P(2) = T, Q(1) = T, Q(2) = F.


- `∀x (P(x) → Q(x))`: x=1: T → T = T. x=2: T → F = F. Conjunction: **False.**
- `∀x P(x) → ∀x Q(x)`: `∀x P(x)` = T, `∀x Q(x)` = F. So T → F = **False.**


Both false here — still no disagreement. Let me try another setup.


Domain = {1, 2}, P(1) = T, P(2) = F, Q(1) = F, Q(2) = F.


- `∀x (P(x) → Q(x))`: x=1: T → F = F. x=2: F → F = T. Conjunction: **False.**
- `∀x P(x) → ∀x Q(x)`: `∀x P(x)` = F, `∀x Q(x)` = F. F → F = **True.**


**Here they disagree.** So the two formulas are not equivalent. In general, `∀x (P(x) → Q(x))` is stronger: it says "P implies Q element by element," whereas `∀x P(x) → ∀x Q(x)` says only "if all P, then all Q."


A common student error is to treat these as interchangeable. They are not.


**Q10.** In many programming languages, `for` loops iterate over a collection and a `while` loop tests a condition. Thinking of `for` as a universal quantifier over the collection and `while` as something like an existential reach, describe:


(a) What a `for` loop that returns False if any element fails a check is computing, in predicate-logic terms.
(b) What a `while` loop that searches for an element satisfying a condition is computing, in predicate-logic terms.


**Discussion:**


(a) A `for` loop like this:


```
for x in collection:
    if not P(x):
        return False
return True
```


is computing the boolean value of `∀x ∈ collection, P(x)` — a universal quantifier over a finite domain. If the domain is infinite, we can't evaluate this in finite time, which is why quantifiers over infinite domains are not directly computable in general.


(b) A `while` loop like this:


```
i = 0
while i &#x3C; n and not P(collection[i]):
    i += 1
return i &#x3C; n
```


is computing `∃x ∈ collection, P(x)`. The loop terminates either when an x is found (returning True) or when the whole collection is exhausted (returning False).


Programmers do this every day without thinking of it as quantifier evaluation. But seeing it this way unifies `all(...)`, `any(...)`, `filter(...)`, and `find(...)` in Python as computing quantified formulas over finite domains.


**A broader point:** **Finite-domain predicate logic is computable.** Infinite-domain predicate logic is only *partially* computable (and in general, undecidable). We'll glimpse this limitation in Chapter 23. For now, think of `for`/`while` as your programming vocabulary for finite-domain quantifiers.


**Q11.** SQL's `WHERE` clause applies a predicate to every row and keeps those satisfying it. What about SQL's `GROUP BY` and `HAVING`? Describe these at the level of predicate logic — what are they quantifying over, and with which quantifiers?


**Discussion:**


`GROUP BY` partitions rows into groups by the value of some key. `HAVING` then applies a predicate to each group. Together, they compute:


"For each group g (formed by GROUP BY), keep g if HAVING(g) is true."


The predicate in a HAVING clause often involves aggregates like COUNT, SUM, AVG. For instance, `HAVING COUNT(*) > 5` means: "the size of the group is greater than 5."


In predicate logic, this is: for each group g, the predicate is `|g| > 5`. So `GROUP BY` is effectively a grouping operation (not a quantifier per se), and `HAVING` is a filter — like an applied predicate on groups. The aggregate functions (COUNT, SUM) are higher-order operations that take a group and return a number — these go beyond first-order predicate logic into richer logics.


This is why SQL is often taught as "predicate logic for databases": the core is first-order predicate logic, and the extensions (aggregates, window functions) reach into richer logics.


This connection — between logic and databases — was made rigorous by Edgar F. Codd, who won a Turing Award for it in 1981. His insight: if you base the query language on predicate logic, you get a language that is expressive, composable, and theoretically clean. Every database engine in use today (PostgreSQL, MySQL, SQL Server, Oracle) traces its conceptual ancestry to predicate logic.


## Chapter Summary


Predicate logic extends propositional logic with:


- **Predicates**: parameterized propositions like `P(x)`, one of the central vocabulary items of mathematics and CS.
- **Universal quantifier** `∀`: "for every x."
- **Existential quantifier** `∃`: "there exists some x."
- **Nested quantifiers** and the importance of their order.
- **Quantifier negation rules**: ¬∀ becomes ∃¬ and ¬∃ becomes ∀¬.
- **Free vs. bound variables** — structural bookkeeping that matters more as formulas grow.


We used predicate logic to express the specifications of sorting algorithms, priority queues, and database queries, and we saw how SQL is essentially predicate logic for data. The FriendsConnect thread reappeared: predicate logic is how we phrase queries over a social graph (Chapter 2's propositional filter + this chapter's quantifiers together form the basis of any search feature).


Looking ahead: Chapter 4 puts predicate logic to work by writing actual mathematical proofs — direct proofs, proofs by contrapositive, and proofs by contradiction. Induction, the most important proof technique for computer science, gets its own dedicated chapter (Chapter 5). The vocabulary of quantifiers that you learned here will be our primary tool: you can't state or prove "for every n, P(n)" without ∀. Onwards to the craft of proof.


---

© Socratopia — socratopia.app← PreviousPropositional Logic — The Grammar of If-StatementsNext →Proof Techniques — How to Convince Another Mathematician (or Yourself)•*Codd won a Turing Award for turning predicate logic into SQL — so every query you've ever run traces its ancestry to this chapter. Next stop: Chapter 4, where we finally start writing actual proofs.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 4: Proof Techniques — How to Convince Another Mathematician (or Yourself)


In Chapter 3, we ended with "there are infinitely many primes" — Euclid's theorem from around 300 BCE. We wrote down the statement in predicate logic: `∀N ∈ ℕ, ∃p ∈ ℕ, (p > N ∧ Prime(p))`. But stating a theorem is not the same as proving it.


This chapter is about proof — the central activity of mathematics and a skill no computer scientist can do without. By the end, you'll understand three classical proof techniques (direct, contrapositive, contradiction), and you'll have proven Euclid's theorem and a handful of others.


A word of encouragement first. If you've never written a proof, you're in exactly the right place. Many students feel proofs are "hard" — but mostly that's because they haven't seen them broken down yet. A proof is just a chain of logical steps from premise to conclusion, where each step is justified by a rule you already know from Chapters 2 and 3. You'll write some that feel easy and some that feel impossible; this chapter focuses on building the pattern-matching skill that lets you see which proof technique fits which situation.


## 4.1 What Is a Proof, Really?


### Definition: Proof


A **proof** is a finite sequence of statements, each of which is either (a) a premise of the theorem or a previously established fact, or (b) a consequence of earlier statements by a valid rule of inference. The final statement is the theorem's conclusion.


In plain language: a proof is a chain of reasoning. Every statement in the chain is either "given" or "follows from earlier statements by a rule we're entitled to use." The chain ends with what you set out to prove.


Notice three features this definition highlights:


1. **Finite.** A proof must have a finite number of steps. You can't argue forever.
2. **Justified.** Every step must have a reason. "This is true because I say so" is not a reason; "by modus ponens applied to steps 3 and 7" is.
3. **Valid rules of inference.** The rules come from propositional and predicate logic — tautologies, equivalences, and specific inference patterns we'll introduce.


In practice, proofs written by humans are less formal than this strict definition. They use English prose, leave some obvious steps unspoken, and trust the reader to fill gaps. But the underlying logical structure must be there — if challenged, every step must have a rigorous justification.


### Informal vs. formal proofs


Most of this book uses **semi-formal** proofs: English prose with careful logical structure. At one extreme, you can write a proof as a completely formal sequence of logical steps that a computer can check (this is what "automated theorem proving" does). At the other, you can give an intuitive argument that's correct but elides details. The right level depends on your audience.


Throughout this book, our standard is: **precise enough that another mathematician can fill in any missing steps without difficulty**. Vague words like "clearly" or "obviously" are OK when they really are clear; they're dangerous when they hide a gap.


## 4.2 Direct Proofs


The simplest and most common proof strategy: assume the hypothesis and derive the conclusion step by step. This is how we prove statements of the form "if P, then Q."


### Template for a direct proof of `P → Q`


1. Assume P.
2. Derive a chain of consequences.
3. Conclude Q.


Let's do one.


### Theorem 1. The sum of two even integers is even.


**Proof.** Let m and n be even integers. By the definition of even, there exist integers a and b such that m = 2a and n = 2b. Then:


`m + n = 2a + 2b = 2(a + b)`


Since a + b is an integer, 2(a + b) is of the form 2k for some integer k. Therefore m + n is even. ∎


(The symbol ∎ — sometimes a hollow square □ or the letters "QED" — marks the end of a proof. "QED" is from the Latin *quod erat demonstrandum*, "which was to be demonstrated.")


What made that proof work?


- **We started with the hypothesis**: "Let m and n be even."
- **We unpacked the definition**: "there exist integers a and b such that m = 2a, n = 2b."
- **We performed algebra**: factored 2.
- **We recognized the result fit the definition of even**: "of the form 2k."
- **We stated the conclusion**: "Therefore m + n is even."


Every good direct proof has this rhythm: unpack the definitions in the hypothesis, manipulate, re-pack into the definitions required by the conclusion. Knowing definitions *exactly* is therefore essential — the whole proof lives in the gap between "what we're given" and "what we need to show," and the definitions bridge the two.


### Theorem 2. The product of two odd integers is odd.


**Proof.** Let m and n be odd. By definition, there exist integers a and b such that m = 2a + 1 and n = 2b + 1. Then:


`m · n = (2a + 1)(2b + 1) = 4ab + 2a + 2b + 1 = 2(2ab + a + b) + 1`


Since 2ab + a + b is an integer, m · n has the form 2k + 1 for integer k. Therefore m · n is odd. ∎


Notice the pattern is identical to Theorem 1: **unpack → compute → re-pack**.


### Theorem 3. If n² is even, then n is even. — or is it?


Try to prove this directly. You assume n² is even, so n² = 2k for some k. Now… what? You want to derive that n = 2 × something. But taking the square root of 2k doesn't give you anything of the form 2 × integer without more work.


This is a case where **direct proof doesn't easily work**. When that happens, it's time for a different technique. Enter: proof by contrapositive.


## 4.3 Proof by Contrapositive


Recall from Chapter 2 that `P → Q ≡ ¬Q → ¬P`. These two statements are logically equivalent. So proving `P → Q` is the same as proving `¬Q → ¬P`, and sometimes the contrapositive is much easier to prove directly.


### Template for a proof by contrapositive of `P → Q`


1. Assume ¬Q (the negation of the conclusion).
2. Derive a chain of consequences.
3. Conclude ¬P (the negation of the hypothesis).


Let's revisit Theorem 3.


### Theorem 3. If n² is even, then n is even.


**Proof (by contrapositive).** We prove the contrapositive: if n is odd, then n² is odd.


Assume n is odd. Then n = 2a + 1 for some integer a. So:


`n² = (2a + 1)² = 4a² + 4a + 1 = 2(2a² + 2a) + 1`


Since 2a² + 2a is an integer, n² is of the form 2k + 1 for integer k. Therefore n² is odd. ∎


Beautiful! We avoided taking a square root entirely. **When the conclusion is easier to negate than the hypothesis, try contrapositive.**


### When to reach for contrapositive


Patterns where contrapositive often works best:


- The hypothesis is an equation or "object exists," and the conclusion is a divisibility or parity statement that's hard to reach from the equation.
- The conclusion is a negation already: "if X, then not Y." The contrapositive starts with "if Y…" — no double negatives.
- The conclusion is about a property of a specific construction, and negating the property gives you structural information.


## 4.4 Proof by Contradiction


The third classical technique. To prove P, you assume `¬P` and derive a contradiction — that is, derive some statement of the form `Q ∧ ¬Q`, or equivalently, derive something you know to be false. The assumption `¬P` must therefore be wrong, so P must be true.


### Template for proof by contradiction


1. Assume ¬P (the negation of what you want to prove).
2. Derive a chain of consequences.
3. Arrive at a contradiction (a statement and its negation, or a false statement).
4. Conclude P.


### Contradiction vs. contrapositive — when to pick which


Beginners often feel that contradiction and contrapositive look the same; both involve "assuming the negation." The subtle but important difference:


|  | You assume... | You derive... | You conclude... |
|---|---|---|---|
||
||


Key differences:

---

# Chapter 5: Mathematical Induction — The Programmer's Proof Technique


At the end of Chapter 4 we proved a handful of theorems by direct argument, contrapositive, and contradiction. But many true statements in mathematics have a very specific shape:


"For every natural number n, P(n) is true."


You might hope to prove such a statement by checking each n in turn: P(0), P(1), P(2), …. But this never ends — there are infinitely many natural numbers. And in Chapter 4 we pointed out that checking examples is not a valid proof technique.


**Mathematical induction** is the technique that rescues us. It lets us prove "for every natural number n, P(n)" by proving just two things: (1) P(0) is true, and (2) *whenever* P(k) is true, P(k+1) must also be true. These two ingredients, somehow, cover every n ≥ 0 all at once.


The reason induction works is deep. The reason induction *matters* for computer science is almost every recursive algorithm needs an inductive correctness proof. The connection between recursion and induction is so tight that once you understand induction, recursion stops looking mysterious: a recursive function is just a function whose correctness is proved by induction, and an inductive proof is just a mathematical recursion.


## 5.1 The Principle of Mathematical Induction


### Theorem (Principle of Mathematical Induction)


Let P(n) be a statement about the natural number n. If:


1. **Base case:** P(0) is true, and
2. **Inductive step:** For every k ≥ 0, `P(k) → P(k+1)`,


then P(n) is true for every natural number n ≥ 0.


### Intuition: the "domino effect"


Imagine an infinite line of dominos, labeled 0, 1, 2, …. The inductive step tells us: "if domino k falls, then domino k+1 falls." The base case tells us: "domino 0 falls." Together, these force *every* domino to fall.


Here's the argument in symbols: by the base case, P(0) holds. By the inductive step at k = 0, P(0) → P(1), and since P(0) holds, P(1) holds. By the inductive step at k = 1, P(1) → P(2), so P(2) holds. And so on: each P(n) follows from P(n-1) via one application of the inductive step, iterated n times.


### Definition: Mathematical Induction


**Mathematical induction** is a proof technique for statements of the form `∀n ∈ ℕ, P(n)` that consists of:


- A **base case**: prove P of the smallest value of n (usually n = 0 or n = 1).
- An **inductive step**: assume P(k) for an arbitrary k ≥ base, and prove P(k+1). The assumption P(k) is called the **inductive hypothesis**.


If both are established, then P(n) holds for all n ≥ base.


Notice the base case doesn't have to be 0; sometimes it's 1 or even a larger starting value. The principle is: prove the first case, and prove each step advances. Whatever "first" is.


## 5.2 A First Inductive Proof


### Theorem 1. For every n ≥ 1, `1 + 2 + 3 + … + n = n(n+1)/2`.


This is the famous triangular-number formula, allegedly discovered by Gauss when his teacher asked the class to sum the first 100 integers.


**Proof (by induction on n).**


**Base case (n = 1):** The left side is just 1. The right side is 1·2/2 = 1. Both equal 1. ✓


**Inductive step:** Assume (the inductive hypothesis) that `1 + 2 + … + k = k(k+1)/2` for some k ≥ 1. We must show:


`1 + 2 + … + k + (k+1) = (k+1)(k+2)/2`


Starting from the left:


`1 + 2 + … + k + (k+1) = [1 + 2 + … + k] + (k+1)`


By the inductive hypothesis, the bracketed sum equals k(k+1)/2:


`= k(k+1)/2 + (k+1)`
`= (k+1) · [k/2 + 1]`
`= (k+1) · (k + 2)/2`
`= (k+1)(k+2)/2` ✓


So P(k) implies P(k+1). By induction, the formula holds for every n ≥ 1. ∎


### Anatomy of an induction proof


A well-written induction proof has four explicit parts:


1. **"By induction on n"** (naming the variable).
2. **Base case**: plug in the smallest value, verify by computation.
3. **Inductive hypothesis**: state clearly what you're assuming for k (a specific but arbitrary number).
4. **Inductive step**: using the hypothesis, derive P(k+1).


Every induction proof in this book follows this structure. When you write your own, use these four labels — it keeps your reasoning honest and your reader grateful.


## 5.3 More Sum Formulas


### Theorem 2. For every n ≥ 1, `1 + 3 + 5 + … + (2n-1) = n²`.


The sum of the first n odd positive integers equals n².


**Proof (by induction on n).**


**Base case (n = 1):** Left side: 1. Right side: 1² = 1. ✓


**Inductive step:** Assume `1 + 3 + … + (2k-1) = k²`. Show:


`1 + 3 + … + (2k-1) + (2k+1) = (k+1)²`


The left side, by IH:


`= k² + (2k + 1) = k² + 2k + 1 = (k+1)²` ✓


So the formula holds for all n ≥ 1 by induction. ∎


A striking geometric interpretation: the odd numbers 1, 3, 5, 7, … are the sizes of L-shaped "shells" you can wrap around a square to grow it from k² to (k+1)². Adding the (k+1)-th odd number increases the square's side from k to k+1.


### Theorem 3. For every n ≥ 1, `1² + 2² + 3² + … + n² = n(n+1)(2n+1)/6`.


**Proof (by induction on n).**


**Base:** n = 1. Left: 1. Right: 1·2·3/6 = 1. ✓


**Step:** Assume `1² + 2² + … + k² = k(k+1)(2k+1)/6`. Show:


`1² + 2² + … + k² + (k+1)² = (k+1)(k+2)(2k+3)/6`


Using IH:


`k(k+1)(2k+1)/6 + (k+1)²`
`= (k+1)[k(2k+1)/6 + (k+1)]`
`= (k+1)[k(2k+1)/6 + 6(k+1)/6]`
`= (k+1)[2k² + k + 6k + 6]/6`
`= (k+1)(2k² + 7k + 6)/6`
`= (k+1)(k+2)(2k+3)/6` ✓


(Factoring 2k² + 7k + 6 = (k+2)(2k+3) — check: (k+2)(2k+3) = 2k² + 3k + 4k + 6 = 2k² + 7k + 6. ✓)


By induction, the formula holds for all n ≥ 1. ∎


## 5.4 Inductive Proofs of Inequalities


Induction also handles inequalities.


### Theorem 4. For every n ≥ 5, `2ⁿ > n²`.


Notice the base case is n = 5, not 0 or 1. The claim actually fails for n = 2, 3, 4 (equality or falsity), so we start where it first holds.


**Proof (by induction on n, base n = 5).**


**Base (n = 5):** 2⁵ = 32, 5² = 25. 32 > 25. ✓


**Step:** Assume `2^k > k²` for some k ≥ 5. Show `2^(k+1) > (k+1)²`.


Starting from the left:


`2^(k+1) = 2 · 2^k > 2 · k²` (by IH)


It suffices to show `2k² ≥ (k+1)²` for k ≥ 5:


`2k² - (k+1)² = 2k² - k² - 2k - 1 = k² - 2k - 1`


We need `k² - 2k - 1 ≥ 0`, i.e., `k² ≥ 2k + 1`. For k = 5: 25 ≥ 11. ✓ For larger k the gap only grows (the left grows quadratically, the right linearly).


More carefully: for k ≥ 3, k² ≥ 2k + 1 (easy to verify; or consider that k² - 2k - 1 is increasing past its vertex at k = 1). So for k ≥ 5 (≥ 3), 2k² ≥ (k+1)².


Combining: `2^(k+1) > 2k² ≥ (k+1)²`, so `2^(k+1) > (k+1)²`. ✓


By induction, 2ⁿ > n² for all n ≥ 5. ∎


### A subtlety worth noting


In the inequality step we used two facts:


1. `2^k > k²` — the inductive hypothesis.
2. `2k² ≥ (k+1)²` — an auxiliary algebraic inequality that holds for the relevant k.


The second was proved separately. When you do induction on an inequality, you often need a "helper" inequality. Don't let this distract from the induction structure — the overall proof is still IH + algebra → conclusion for k+1.


## 5.5 Strong Induction


Regular induction lets us use P(k) to prove P(k+1). Sometimes we need to use several (or all) previous cases to prove the next one.


### Theorem (Principle of Strong Induction)


Let P(n) be a statement about natural numbers. If:


1. **Base case:** P(0) is true, and
2. **Strong inductive step:** For every k ≥ 0, `[P(0) ∧ P(1) ∧ … ∧ P(k)] → P(k+1)`,


then P(n) is true for every n ≥ 0.


The difference: regular induction assumes only P(k); strong induction assumes the entire history P(0), …, P(k).


Is strong induction more powerful than regular induction? Surprisingly, *no*: they are logically equivalent. Anything provable by one can be provable by the other, with work. But **strong induction is often more convenient** — the extra assumptions make some proofs simpler to write.


### Theorem 5. Every integer n ≥ 2 has a prime factorization.


**Proof (by strong induction on n).**


**Base (n = 2):** 2 is prime, and "2" is its own prime factorization. ✓


**Step:** Assume every integer 2, 3, …, k has a prime factorization (for some k ≥ 2). Show k+1 has a prime factorization.


**Case 1:** k+1 is prime. Then "k+1" is its own prime factorization. ✓


**Case 2:** k+1 is not prime. Then k+1 = a · b for some integers a, b with 2 ≤ a, b ≤ k (since a, b &#x3C; k+1 and both ≥ 2). By the strong inductive hypothesis, a has a prime factorization, and b has a prime factorization. Concatenating these two factorizations gives a prime factorization of a · b = k+1. ✓


By strong induction, every integer n ≥ 2 has a prime factorization. ∎


Notice why regular induction would be awkward here. To factor k+1, we didn't want to assume k has a factorization — we wanted to assume that *both* a and b have factorizations, for a, b that we don't know in advance. Strong induction lets us assume all earlier cases, so we can pick whichever earlier cases we need.


### Theorem 6. Every integer amount of postage ≥ 12 cents can be made using only 4-cent and 5-cent stamps.


**Proof (by strong induction on n, starting from 12).**


**Base cases** — we need to verify n = 12, 13, 14, 15 because the inductive step will depend on n-4 being at least 12 (so the first case that works via n-4 is n = 16).


- n = 12: three 4's. 4+4+4 = 12. ✓
- n = 13: two 4's + one 5. 4+4+5 = 13. ✓
- n = 14: one 4 + two 5's. 4+5+5 = 14. ✓
- n = 15: three 5's. 5+5+5 = 15. ✓


**Step:** Assume every amount from 12 to k cents (for some k ≥ 15) can be made with 4's and 5's. Show k+1 can be made.


Since k ≥ 15, we have k+1 ≥ 16, so (k+1) - 4 = k - 3 ≥ 12. By the strong inductive hypothesis, k-3 can be made with 4's and 5's. Adding one 4-cent stamp gives k+1.


By strong induction, the claim holds for every n ≥ 12. ∎


The interesting technique: multiple base cases. We had to check enough base cases that the step could always reach down to a covered case. The step reaches k+1 from k-3, so we need the initial range to cover at least 4 consecutive values: 12, 13, 14, 15.


### Common Misconception


A frequent student mistake in strong induction: forgetting to check multiple base cases when the step refers to n-c for c > 1. If your inductive step uses n-4 (say), you need 4 base cases; if it uses n-2 or n-3 in different branches, make sure the earliest values are all covered. Otherwise, you may invoke a "step" from a value you haven't proved.


## 5.6 Induction and Recursion — Why They're the Same Thing


Here is the central truth of this chapter. **Recursion in code corresponds exactly to induction in proof.** Consider this recursive function:


```
def factorial(n):
    if n == 0:
        return 1
    return n * factorial(n - 1)
```


How do we prove this function is correct — that `factorial(n) = n!` for every n ≥ 0?


**Claim:** For every n ≥ 0, `factorial(n) = n!`.


**Proof (by induction on n).**


**Base (n = 0):** `factorial(0)` hits the first branch and returns 1. By convention, 0! = 1. ✓


**Step:** Assume `factorial(k) = k!` for some k ≥ 0. Show `factorial(k+1) = (k+1)!`.


`factorial(k+1)` hits the second branch (since k+1 ≥ 1, not 0) and returns `(k+1) * factorial(k)`. By IH, `factorial(k) = k!`, so this equals `(k+1) · k! = (k+1)!`. ✓


By induction, `factorial(n) = n!` for every n ≥ 0. ∎


The proof's structure mirrors the function's structure exactly:


- The base case of the proof corresponds to the base case of the recursion.
- The inductive step of the proof corresponds to the recursive call.


**Every recursive function has a corresponding inductive correctness proof, and every inductive proof can be read as the spec of a recursive function.** Induction and recursion are the same idea viewed from two angles: induction is how we reason about ∀n; recursion is how we compute over ∀n.


## 5.7 Proving Algorithms Correct with Loop Invariants


Most programming isn't done with recursive functions — it's done with `for` and `while` loops. How do we prove an iterative algorithm correct? **Loop invariants** — a structured form of induction.


### Definition: Loop Invariant


A **loop invariant** is a property that is true each time the loop condition is checked.


We verify a loop invariant by induction on the number of iterations. The base case is "the invariant holds before the first iteration." The inductive step is "if the invariant holds at the start of iteration k, it holds at the end of iteration k (= start of iteration k+1)." Together, these let us conclude the invariant holds at every iteration.


### Example: Correctness of the max-finding algorithm


Recall from Chapter 1:


```
max(A):
  best ← A[0]
  for i from 1 to n-1:
    if A[i] > best:
      best ← A[i]
  return best
```


**Loop invariant:** At the start of iteration `i`, `best` equals the maximum of A[0..i-1].


**Proof (that the invariant holds).**


**Base (before iteration i = 1):** `best = A[0]`, which is the max of A[0..0]. ✓


**Step:** Assume `best` is the max of A[0..i-1] at the start of iteration i. Show: at the end of iteration i (= start of iteration i+1), `best` is the max of A[0..i].


- If A[i] > best: the algorithm updates best ← A[i]. Since A[i] > previous best, and previous best was the max of A[0..i-1], A[i] is the new max. So `best = A[i] = max of A[0..i]`. ✓
- If A[i] ≤ best: the algorithm leaves best unchanged. `best` = previous best = max of A[0..i-1]. Since A[i] ≤ best, adding A[i] to the subarray doesn't change the max. So best = max of A[0..i]. ✓


**Termination:** The loop runs through i = 1, 2, …, n-1 and then stops. After the last iteration (i = n-1), the invariant says `best` is the max of A[0..n-1] — the whole array.


Therefore, at `return best`, best is the maximum of the whole array. ∎


This is a complete correctness proof for the max algorithm. Notice the three ingredients:


1. **Initialization** (invariant holds before the loop).
2. **Maintenance** (each iteration preserves the invariant).
3. **Termination + post-condition** (at loop exit, the invariant, combined with the exit condition, gives the desired correctness property).


This is literally induction in disguise. And these three ingredients are the standard recipe for proving any iterative algorithm correct.


## 5.8 When Induction Goes Wrong


Induction is powerful but fragile. Many students write proofs that "look like induction" but have subtle bugs. A classic example:


### A fake proof: "All horses are the same color."


**Claim:** For every n ≥ 1, any set of n horses are all the same color.


**"Proof" (by induction on n):**


**Base (n = 1):** A set of 1 horse has only one color in it. ✓


**Step:** Assume in any set of k horses they are all the same color. Consider any set of k+1 horses: {h₁, h₂, …, h_{k+1}}. The subset {h₁, …, h_k} has k horses, so by IH they're all the same color. The subset {h₂, …, h_{k+1}} also has k horses, so by IH they're all the same color. Since both subsets contain h₂, …, h_k (the overlap), all k+1 horses are the same color. ✓


By induction, any set of n horses are the same color. Therefore all horses are the same color.


**Where is the bug?**


Look carefully at the step where k = 1. We consider 2 horses {h₁, h₂}. The IH says "in any set of 1 horse, they're all the same color" (trivially true). The step says: "{h₁} has 1 horse, same color. {h₂} has 1 horse, same color. Overlap …" **But the overlap is empty!** The two singleton sets {h₁} and {h₂} don't share any horse, so the argument that "the overlap forces them to agree" fails when k = 1.


The step is valid for k ≥ 2, but it doesn't cover k = 1. So we can't chain from the base case (n = 1) to n = 2. The whole induction breaks.


**Moral:** The inductive step must work for *all* k from the base case onward. Forgetting to check this for the very first step is a classic mistake. When writing induction proofs, always trace what happens for the smallest k — if the argument needs something you don't have, the proof is broken.


**Deeper reflection: a general diagnostic for broken inductions.** The horse proof is fun, but the underlying failure pattern is worth naming because it recurs. The inductive step implicitly assumed *"the k+1 set can be split into two overlapping k-sets."* That assumption depends on $k \ge 2$
Written as a principle:


> **An induction proof establishes $P(n)$


Concretely, the horse proof could have been patched if we'd shown the step works for $k = 1$
This is why seasoned problem-solvers always test the inductive step at the *smallest* value it claims to handle. If the step uses "pick a subset of size $k-1$
## 5.9 Thread B: Proving Algorithms Correct — Meeting 1


This is the opening of Thread B — the thread where we learn to prove algorithms correct. Induction is Thread B's primary tool. Every subsequent correctness proof in this book — BFS finds shortest paths (Chapter 18), Kruskal's algorithm is optimal (Chapter 20), a recursive algorithm terminates (Chapter 13) — will be some variant of the techniques from this chapter.


The skill you're building is the skill of professional software engineers at their best. Most working programmers don't prove code correct day-to-day. But the ability to write a correctness proof — even mentally, even sketchily — transforms how you write code. You start to think in terms of invariants, preconditions, postconditions. You write functions with contracts in your head. Bugs that would have slipped through get caught because you catch yourself thinking "wait, does the invariant still hold here?"


The long game of discrete math for CS is partly about learning *specific tools* (logic, counting, graphs) and partly about learning *this habit of thought*. This chapter is where the habit starts.


## 5.10 Exercises


### Concept Check


**Q1.** Prove by induction: for every n ≥ 1, `1 + 2 + 4 + 8 + … + 2^(n-1) = 2ⁿ - 1`.


Hint
Sum of powers of 2. Standard induction.


**Answer:**


**Base (n = 1):** Left: 2⁰ = 1. Right: 2¹ - 1 = 1. ✓


**Step:** Assume `1 + 2 + 4 + … + 2^(k-1) = 2^k - 1`. Show `1 + 2 + … + 2^k = 2^(k+1) - 1`.


Left side: `[1 + 2 + … + 2^(k-1)] + 2^k = (2^k - 1) + 2^k = 2·2^k - 1 = 2^(k+1) - 1`. ✓


By induction, the formula holds for all n ≥ 1. ∎


This formula is the reason an n-bit unsigned integer can represent values 0 through 2ⁿ - 1: the representations are 0, 1, 2, …, up to all n bits set, which equals 2ⁿ - 1.


**Q2.** Prove by induction: for every n ≥ 1, `1³ + 2³ + 3³ + … + n³ = (n(n+1)/2)²`.


(That is: the sum of the first n cubes equals the square of the sum of the first n integers.)


Hint
Expand (k(k+1)/2)² + (k+1)³ and factor.


**Answer:**


**Base (n = 1):** Left: 1. Right: (1·2/2)² = 1. ✓


**Step:** Assume `1³ + 2³ + … + k³ = (k(k+1)/2)²`. Show `1³ + … + k³ + (k+1)³ = ((k+1)(k+2)/2)²`.


Using IH:


`(k(k+1)/2)² + (k+1)³`
`= (k+1)² · [k²/4 + (k+1)]`
`= (k+1)² · [k² + 4(k+1)]/4`
`= (k+1)² · (k² + 4k + 4)/4`
`= (k+1)² · (k+2)²/4`
`= ((k+1)(k+2)/2)²` ✓


By induction, the formula holds for all n ≥ 1. ∎


**Q3.** Prove by induction: for every n ≥ 0, `n³ - n` is divisible by 6.


Hint
Factor n³ - n and then apply the inductive step. Alternatively, use the fact that (k+1)³ - (k+1) - (k³ - k) simplifies to something divisible by 6.


**Answer:**


**Base (n = 0):** 0³ - 0 = 0, which is divisible by 6. ✓


**Step:** Assume 6 | (k³ - k). Show 6 | ((k+1)³ - (k+1)).


Expand: (k+1)³ - (k+1) = (k³ + 3k² + 3k + 1) - (k + 1) = k³ + 3k² + 2k = (k³ - k) + (3k² + 3k) = (k³ - k) + 3k(k+1).


By IH, 6 | (k³ - k). Now k(k+1) is the product of two consecutive integers, so one of them is even: k(k+1) is divisible by 2. Thus 3k(k+1) is divisible by 6.


The sum of two multiples of 6 is a multiple of 6: (k³-k) + 3k(k+1) is divisible by 6. So (k+1)³ - (k+1) is divisible by 6. ✓


By induction, n³ - n is divisible by 6 for all n ≥ 0. ∎


**Q4.** Suppose you're proving `∀n ≥ 2, P(n)` by strong induction, and your inductive step uses P(n-5). How many base cases do you need?


Hint
Count which starting values are not reached by the step.


**Answer:**


If the step reaches n from n-5, it can only handle n ≥ n₀ + 5, where n₀ is the first covered value. So you need to cover all of n₀, n₀+1, n₀+2, n₀+3, n₀+4 as base cases. With n₀ = 2, that's **5 base cases**: n = 2, 3, 4, 5, 6.


This ensures that when the step first kicks in (at n = 7), the step can reference n-5 = 2, which is covered by a base case.


### Application Problems


**Q5.** A **Fibonacci number** is defined by F₀ = 0, F₁ = 1, Fₙ = Fₙ₋₁ + Fₙ₋₂ for n ≥ 2. Prove by induction: for every n ≥ 0, Fₙ ≤ 2ⁿ.


Hint
Use strong induction. You'll need to verify two base cases before the recurrence kicks in.


**Answer:**


**Base cases:** F₀ = 0 ≤ 1 = 2⁰. ✓  F₁ = 1 ≤ 2 = 2¹. ✓


**Step (strong):** Assume F_k ≤ 2^k and F_{k-1} ≤ 2^(k-1) for some k ≥ 1. Show F_{k+1} ≤ 2^(k+1).


`F_{k+1} = F_k + F_{k-1} ≤ 2^k + 2^(k-1) = 2^(k-1)(2 + 1) = 3 · 2^(k-1)`


We need to show this is ≤ 2^(k+1) = 4·2^(k-1). Since 3 ≤ 4:


`3 · 2^(k-1) ≤ 4 · 2^(k-1) = 2^(k+1)` ✓


By strong induction, Fₙ ≤ 2ⁿ for all n ≥ 0. ∎


This bound is useful but not tight; the actual growth rate of Fₙ is approximately φⁿ, where φ = (1+√5)/2 ≈ 1.618. We'll derive this tighter bound in Chapter 14.


**Q6.** Prove by induction: for every n ≥ 1, a 2ⁿ × 2ⁿ chessboard with any one square removed can be tiled by L-shaped trominoes (tiles covering 3 squares in an L shape).


Hint
Split the 2^(k+1) × 2^(k+1) board into four quadrants, each of size 2^k × 2^k. Place one tromino at the center to create a "removed square" in three of the four quadrants. Apply the IH to each quadrant.


**Answer:**


**Base (n = 1):** A 2 × 2 board with one square removed has 3 squares remaining, which form an L shape — exactly one L-tromino. ✓


**Step:** Assume the claim for n = k. Consider a 2^(k+1) × 2^(k+1) board with one square S removed.


Divide the board into four 2^k × 2^k quadrants (NE, NW, SE, SW). The removed square S lies in exactly one quadrant, say NE.


Place one L-tromino at the *center* of the board, covering one square in each of the other three quadrants (NW, SE, SW) — specifically, the squares closest to the center. Now:


- The NE quadrant has S removed.
- The NW quadrant has its center-corner square covered (effectively "removed" from the tiling's perspective — it's occupied).
- Similarly SE and SW.


Each of the four quadrants is a 2^k × 2^k board with exactly one square "removed" (either the actual removed square, or the central square covered by the first tromino). By IH, each can be tiled with L-trominoes. Combining, the whole 2^(k+1) × 2^(k+1) board with S removed is tiled. ✓


By induction, the claim holds for all n ≥ 1. ∎


This beautiful induction illustrates how a cleverly chosen "first move" — placing a tromino at the center — reduces the problem to four independent subproblems, each solvable by IH. The same pattern appears in divide-and-conquer algorithms like mergesort (Chapter 14).


**Q7.** Prove the correctness of the following algorithm by finding a loop invariant and proving it by induction. The algorithm computes x^n for n ≥ 0.


```
power(x, n):
  result ← 1
  base ← x
  exp ← n
  while exp > 0:
    if exp is odd:
      result ← result * base
    base ← base * base
    exp ← exp / 2  (integer division)
  return result
```


(This is the *fast exponentiation* or *binary exponentiation* algorithm — it computes x^n in O(log n) multiplications rather than O(n).)


Hint
The invariant should relate `result`, `base`, `exp` to the original values x and n. Something like "result · base^exp = x^n."


**Answer:**


**Loop invariant:** At the start of each iteration, `result · base^exp = x^n`.


**Initialization:** Before the first iteration, `result = 1, base = x, exp = n`. So `result · base^exp = 1 · x^n = x^n`. ✓


**Maintenance:** Assume `result · base^exp = x^n` at the start of an iteration. We need to show this invariant holds at the end of the iteration. Two cases on the parity of `exp`.


**Case 1:** `exp` is even. Write exp = 2e. Then after the iteration:


- result is unchanged (since the `if exp is odd` branch didn't execute).
- base becomes base².
- exp becomes exp/2 = e.


New invariant value: `result · (base²)^e = result · base^(2e) = result · base^exp = x^n`. ✓


**Case 2:** `exp` is odd. Write exp = 2e + 1. Then after the iteration:


- result becomes result · base.
- base becomes base².
- exp becomes exp/2 = e (integer division of 2e+1 gives e).


New invariant value: `(result · base) · (base²)^e = result · base · base^(2e) = result · base^(2e+1) = result · base^exp = x^n`. ✓


**Termination:** `exp` is a non-negative integer that strictly decreases each iteration (integer division by 2 of a positive integer is strictly smaller). Eventually `exp = 0` and the loop exits.


**Postcondition:** At loop exit, `exp = 0`, so the invariant says `result · base^0 = x^n`, i.e., `result = x^n`. The algorithm returns result = x^n. ✓


**Correctness:** For every n ≥ 0 and every x, the algorithm returns x^n. ∎


This proves the fast exponentiation algorithm correct. The invariant — `result · base^exp = x^n` — was the key piece; once you have the right invariant, the induction writes itself.


**Q8. FriendsConnect, Meeting 5.** Suppose FriendsConnect has n users, each with a single preference level from 1 to 10. Claim: among any 11 users, at least two have the same preference level. Prove it, then generalize: among any n+1 users with preferences from 1 to n, at least two share a preference.


Hint
This is the **pigeonhole principle**. An induction proof is possible, but the pigeonhole principle itself is worth understanding on its own. We'll formalize it in Chapter 12.


**Answer:**


**Claim (n+1 users, n preferences):** Among any n+1 users with preferences in {1, …, n}, at least two share a preference.


**Proof (by contradiction):** Suppose all n+1 users have distinct preferences. Then the n+1 preference values are all different elements of {1, 2, …, n} — a set of size n. But a set of size n cannot contain n+1 distinct elements. Contradiction.


Therefore, at least two users share a preference. ∎


**Special case (n = 10):** 11 users, preferences from 1 to 10. At least two share. ✓


This is the **pigeonhole principle**: n+1 objects cannot fit into n boxes without at least one box containing two or more objects. The proof is a one-line contradiction argument; the *applications*, as we'll see in Chapter 12, are astonishingly broad. It lets us prove the existence of all kinds of coincidences without explicit construction.


### Think Deeper


**Q9.** In the "all horses are the same color" fake proof, we saw that the induction breaks at k = 1 because the overlap between {h₁} and {h₂} is empty. But here's a related question: for what size n is the claim actually *true*? Is there any size for which "all n horses are the same color" is always true?


**Discussion:**


**For n = 1:** Trivially true. Any set of 1 horse has all its horses the same color (there's only one!).


**For n ≥ 2:** False in general — there exist sets of 2+ horses of different colors. (Take one brown horse and one white horse.)


So the base case is vacuously fine, but the claim fails everywhere else. The induction doesn't "prove a true claim by flawed reasoning" — it fails because the inductive step is genuinely broken. The claim "all horses are the same color" is simply false.


This is a good reminder: when induction "proves" something false, look carefully at the step. The base case is usually innocent; the step is where the fallacy hides.


**Q10.** Recursion is sometimes said to be a "trick" that students find unnatural. After reading this chapter, how would you explain recursion to a student who has never seen it? Use the language of induction.


**Discussion:**


Try this: "A recursive function is a function that works by trusting itself. Specifically: when you write `factorial(n) = n * factorial(n-1)`, you're saying 'I know how to compute factorial(n-1), and I'll use that result.' You can trust this because of induction: you've established a base case (`factorial(0) = 1`) and an inductive step (`factorial(n) = n * factorial(n-1)`), and induction says these two together cover every n."


"Equivalently: think of the recursion as the mathematical dual of an induction proof. The proof establishes a claim for every n by base case + step. The function computes a value for every n by base case + recursive call. The structures mirror each other."


"The reason recursion feels like a trick when you first see it is that students are asked to *trust* the recursive call before they've seen induction. Once you understand induction, recursion stops being a trick: it's just computation following the same pattern as the proof."


This reframing often helps: if recursion is just induction in code, and induction is familiar by the end of this chapter, then recursion should stop feeling mysterious by Chapter 13 when it returns.


**Q11.** Induction proves statements of the form ∀n P(n) where n ranges over ℕ. Can induction work over other kinds of sets? For example, can it prove statements about all binary trees? All possible Python programs? All possible configurations of a game of chess?


**Discussion:**


Yes — there's a generalization called **structural induction**. It works whenever the objects you're proving about are built up recursively from simpler pieces.


- **Binary trees:** Every binary tree is either empty, or a root plus a left subtree and a right subtree. To prove "every binary tree satisfies P," prove P(empty), then prove "if left and right both satisfy P, the combined tree satisfies P."
- **Lists:** Every list is either empty, or an element followed by a shorter list. To prove P, handle empty case + extension case.
- **Strings:** Every string is either the empty string, or a character followed by a shorter string.
- **Arithmetic expressions:** Every expression is either a literal, or an operator applied to two (or one) sub-expressions.


For games of chess, the analog is *induction on game length* — proves statements about all positions by induction on the number of moves since the start. This is how game-theoretic results (e.g., "chess has a definite outcome with perfect play," though we don't know which) are established.


Structural induction will appear explicitly in Chapter 13 (recursive data structures) and Chapter 19 (trees). It's essentially the same idea, applied to a different recursive domain.


**Q12.** Is there anything induction *cannot* prove about natural numbers? That is: is there a true statement of the form ∀n ∈ ℕ, P(n) that cannot be proved by induction?


**Discussion:**


This is a deep question touching foundational logic. A few things are true:


**From a purely mathematical perspective:** Within the standard foundations of arithmetic (Peano axioms + first-order logic + induction as an axiom), there exist true statements about ℕ that cannot be proved. This is **Gödel's incompleteness theorem** (1931). Any sufficiently powerful formal system has true statements it cannot prove. Induction is powerful, but not all-powerful.


**From a practical perspective:** Most statements of the form ∀n P(n) that mathematicians care about CAN be proved, usually by some clever form of induction or reduction to a known result. But there are famously hard open problems (Goldbach's conjecture, the Riemann hypothesis) that we don't know how to prove — it's unknown whether induction in its current form suffices.


**From a CS perspective:** There are statements like "my specific program halts on all inputs" that in general cannot be decided by *any* algorithm (the halting problem). But for most specific programs, a clever induction on loop iterations or recursion depth suffices.


In short: induction is extremely powerful, but not magic. Some problems require creativity beyond the standard induction template — which is why mathematicians keep inventing new proof techniques.


## Chapter Summary


Mathematical induction is the proof technique for statements about all natural numbers. We learned:


- **Regular induction:** prove P(base) and `P(k) → P(k+1)`.
- **Strong induction:** prove P(base) and `[P(0) ∧ … ∧ P(k)] → P(k+1)`.
- **Multiple base cases** may be needed when the inductive step reaches back by more than 1.
- **Recursion and induction** are structurally the same — every recursive algorithm has a corresponding inductive proof.
- **Loop invariants** generalize induction to iterative algorithms: prove initialization, maintenance, and termination.
- **Common errors**: the "all horses" proof, missing base cases, circular reasoning disguised as a step.


Thread B — proving algorithms correct — officially opens here. The max-finding algorithm got its first rigorous correctness proof. Later chapters (13, 14, 18, 20) will use the same pattern to prove recursive algorithms, divide-and-conquer algorithms, BFS, and MST algorithms correct.


Looking ahead: Chapter 6 introduces sets — the universal container in which all of discrete math lives. We'll revisit FriendsConnect (users as elements of sets, friend lists as subsets), prove set identities, and count the number of subsets. The induction tools from this chapter will see regular use — for instance, proving `|P(S)| = 2^|S|` (the size of the power set) is a direct induction argument we'll do in Chapter 6.


---

© Socratopia — socratopia.app← PreviousProof Techniques — How to Convince Another Mathematician (or Yourself)Next →Sets — The Universal Container•*Loop invariants drag induction into for-loops and while-loops, so from now on you can ask of any loop: what's its invariant? Next chapter sets arrive — the universal container where the rest of discrete math lives.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 6: Sets — The Universal Container


Everything in discrete mathematics lives in a set. Integers form a set: ℤ. Users of FriendsConnect form a set: U. Even chains of logical formulas and proofs can be encoded as sets, if you look carefully enough. Sets are the universal container of modern mathematics — not because they are interesting in themselves, but because every other structure we study can be built from sets.


This chapter introduces sets formally, develops the algebra of set operations, and applies those operations to running examples — including FriendsConnect, which this chapter formalizes for the first time. By the end, you'll be able to prove set identities rigorously (using the induction from Chapter 5 and the proof techniques from Chapter 4), compute power sets, and recognize where set operations sit inside the code you write every day.


## 6.1 What Is a Set?


### Definition: Set


A **set** is an unordered collection of distinct objects, called its **elements** (or **members**).


In plain language: a set is a bag of things with no repetitions and no inherent order. You can ask of any object "is it in this set?" and get a yes-or-no answer. That's almost the whole definition. The objects inside the set are called its elements; we write `x ∈ S` to mean "x is an element of S" and `x ∉ S` for "x is not an element."


### Notation for sets


Two common ways to specify a set:


**Roster notation (list the elements):**


- `{1, 2, 3, 4, 5}` — a finite set with 5 elements.
- `{apple, banana, cherry}` — a set of fruit names.
- `{}` — the empty set, also written `∅`.


**Set-builder notation (describe by a property):**


- `{x ∈ ℤ | x > 5}` — the set of integers greater than 5.
- `{x ∈ ℝ | x² = 2}` — the set `{-√2, √2}`.
- `{2n | n ∈ ℕ}` — the set of even natural numbers.


Set-builder notation is read "the set of all x in [domain] such that [condition]." The vertical bar `|` means "such that" (some authors use a colon `:` instead).


### Some famous sets


These names will recur throughout the book:


- **ℕ** = {0, 1, 2, 3, …} — natural numbers. (Some authors exclude 0; in this book we include it.)
- **ℤ** = {…, -2, -1, 0, 1, 2, …} — integers.
- **ℚ** = {p/q | p, q ∈ ℤ, q ≠ 0} — rational numbers.
- **ℝ** — real numbers. Can't easily list them (they're uncountably infinite), but they include all decimals.
- **ℂ** — complex numbers.


### Two sets are equal iff they have the same elements


The order doesn't matter: `{1, 2, 3} = {3, 1, 2}`. Repetitions don't matter (or, if you write them, they're redundant): `{1, 2, 2, 3} = {1, 2, 3}`. Two sets A and B are equal if and only if every element of A is in B and every element of B is in A:


`A = B ⟺ ∀x, (x ∈ A ↔ x ∈ B)`


This is called the **axiom of extensionality**. Sets are determined entirely by what's in them.


## 6.2 Subsets


### Definition: Subset


A set A is a **subset** of B, written `A ⊆ B`, if every element of A is also in B. Formally:


`A ⊆ B ⟺ ∀x, (x ∈ A → x ∈ B)`


A is a **proper subset** of B, written `A ⊂ B` (or `A ⊊ B`), if A ⊆ B and A ≠ B.


In plain language: A is a subset of B when B contains everything A contains (and maybe more). A is a proper subset when A is contained in B but is strictly smaller.


### Key facts about subsets


- **Empty set is a subset of everything**: ∅ ⊆ A for every set A. (The statement "∀x ∈ ∅, x ∈ A" is vacuously true — there are no elements to check.)
- **Every set is a subset of itself**: A ⊆ A. (Trivial: every element of A is in A.)
- **Transitivity**: if A ⊆ B and B ⊆ C, then A ⊆ C. (If every A-element is in B and every B-element is in C, then every A-element is in C.)
- **Proving set equality via double inclusion**: A = B if and only if A ⊆ B and B ⊆ A. This is one of the most useful proof techniques in set theory — instead of arguing `∀x, (x ∈ A ↔ x ∈ B)` directly, prove both `⊆` directions.


### FriendsConnect, Meeting 6: Users and Subsets


FriendsConnect has a set of users U. Important subsets:


- A = {active users} ⊆ U.
- P = {premium users} ⊆ U.
- V = {verified users} ⊆ U.


Typical queries can be phrased as subset questions:


- "Is every premium user verified?" — Is P ⊆ V?
- "Are there any unverified active users?" — Is A ⊆ V? (If false, there exists an active unverified user.)


Chapter 7 will make "user" → "profile" a *function*, but right now the users are just elements of sets, and questions about groups of users are questions about subsets and set operations.


## 6.3 Set Operations


Sets combine via three basic operations.


### Definition: Union, Intersection, Difference


For sets A, B:


- **Union**: `A ∪ B = {x | x ∈ A ∨ x ∈ B}`. The set of elements in A or B (or both).
- **Intersection**: `A ∩ B = {x | x ∈ A ∧ x ∈ B}`. The set of elements in both A and B.
- **Difference**: `A \ B = {x | x ∈ A ∧ x ∉ B}`. The set of elements in A but not in B. Also written A − B.


In plain language: union is "or," intersection is "and," difference is "in the first but not the second." Notice the correspondence with the logical connectives from Chapter 2.


### Complement


Often we work within a fixed **universal set** U (context-dependent — not the same as FriendsConnect's user set, though we're sorry about the notation clash). The **complement** of A (with respect to U) is `Aᶜ = U \ A = {x ∈ U | x ∉ A}`.


### Symmetric Difference


One more operation — used less often but occasionally convenient:


- **Symmetric difference**: `A △ B = (A \ B) ∪ (B \ A) = (A ∪ B) \ (A ∩ B)`. The set of elements in exactly one of A, B.


Think of this as "exclusive or" for sets.


### A worked example


Let A = {1, 2, 3, 4, 5}, B = {4, 5, 6, 7, 8}. Compute:


- A ∪ B = {1, 2, 3, 4, 5, 6, 7, 8}
- A ∩ B = {4, 5}
- A \ B = {1, 2, 3}
- B \ A = {6, 7, 8}
- A △ B = {1, 2, 3, 6, 7, 8}


## 6.4 Visualizing Sets — Verbal Venn Diagrams


A Venn diagram is a classic picture: overlapping circles representing sets, with regions representing operations. Since this is a text-only book, we'll describe Venn diagrams verbally.


**For two sets A and B**, the plane is divided into four regions:


1. The region **inside both A and B**: this is A ∩ B.
2. The region **inside A only**: this is A \ B.
3. The region **inside B only**: this is B \ A.
4. The region **outside both A and B**: this is `(A ∪ B)ᶜ`.


Every element of the universe falls into exactly one of these four regions. **This partition is the secret to every Venn-diagram proof.**


**For three sets A, B, C**, we get 8 regions (every subset of {A, B, C} corresponds to a region: inside exactly this subset, outside the rest). These 8 regions form a **partition of the universe** into pieces classified by which of A, B, C they belong to.


We'll formalize "partition" in Chapter 15. For now, just note: a partition cuts a set into non-overlapping non-empty pieces that cover everything.


## 6.5 Set Identities


Like propositional logic has equivalences (Chapter 2), set theory has identities. They look strikingly similar.


**Commutativity.** `A ∪ B = B ∪ A`. `A ∩ B = B ∩ A`.


**Associativity.** `(A ∪ B) ∪ C = A ∪ (B ∪ C)`. Same for ∩.


**Distributivity.**


- `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`
- `A ∪ (B ∩ C) = (A ∪ B) ∩ (A ∪ C)`


**Identity laws.**


- `A ∪ ∅ = A`.
- `A ∩ U = A` (where U is the universe).


**Domination laws.**


- `A ∪ U = U`.
- `A ∩ ∅ = ∅`.


**Idempotent laws.**


- `A ∪ A = A`.
- `A ∩ A = A`.


**Complement laws.**


- `A ∪ Aᶜ = U`.
- `A ∩ Aᶜ = ∅`.
- `(Aᶜ)ᶜ = A`.


**De Morgan's laws.**


- `(A ∪ B)ᶜ = Aᶜ ∩ Bᶜ`
- `(A ∩ B)ᶜ = Aᶜ ∪ Bᶜ`


**Absorption laws.**


- `A ∪ (A ∩ B) = A`.
- `A ∩ (A ∪ B) = A`.


### Why do these look like propositional logic?


Because they *are* propositional logic, translated from truth values to membership. The map `x ∈ A` ↔ a proposition "A(x) is true" turns every set identity into a logical equivalence (from Chapter 2) and vice versa. The algebra of sets and the algebra of propositions are the same algebra in two costumes. Chapter 21 will give this "same algebra" a name — **Boolean algebra** — and extend it to circuit design.


## 6.6 Proving Set Identities


Two standard methods: **element-wise** and **membership tables**.


### Method 1: Element-wise (via double inclusion)


**Theorem.** `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`.


**Proof.** We show both inclusions.


**⊆:** Let `x ∈ A ∩ (B ∪ C)`. Then x ∈ A and x ∈ B ∪ C. The latter means x ∈ B or x ∈ C.


- If x ∈ B: then x ∈ A and x ∈ B, so x ∈ A ∩ B, hence x ∈ (A ∩ B) ∪ (A ∩ C).
- If x ∈ C: then x ∈ A and x ∈ C, so x ∈ A ∩ C, hence x ∈ (A ∩ B) ∪ (A ∩ C).


In either case, `x ∈ (A ∩ B) ∪ (A ∩ C)`.


**⊇:** Let `x ∈ (A ∩ B) ∪ (A ∩ C)`. Then x ∈ A ∩ B or x ∈ A ∩ C.


- If x ∈ A ∩ B: then x ∈ A and x ∈ B, so x ∈ A and x ∈ B ∪ C, hence x ∈ A ∩ (B ∪ C).
- If x ∈ A ∩ C: symmetrically, x ∈ A and x ∈ C, hence x ∈ A ∩ (B ∪ C).


Both inclusions hold, so `A ∩ (B ∪ C) = (A ∩ B) ∪ (A ∩ C)`. ∎


This kind of proof is verbose but clear: trace an arbitrary element through each side, show it's in the other. It's the same pattern for every set identity.


### Method 2: Membership tables


A set-theoretic analog of the truth table. For each element x, we record whether it's in each operand set (columns A, B, C, …) and compute whether it's in each operation (columns A ∩ B, …).


For the same identity as above: columns are membership in A, B, C, B ∪ C, A ∩ B, A ∩ C, A ∩ (B ∪ C), (A ∩ B) ∪ (A ∩ C). Build all 2³ = 8 rows.


| A | B | C | B ∪ C | A ∩ B | A ∩ C | A ∩ (B ∪ C) | (A ∩ B) ∪ (A ∩ C) |
|---|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 1 | 0 | 1 | 1 | 0 | 1 | 1 |
| 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |


Both last two columns match for every row → the identity holds. ∎


Membership tables are mechanical but can be tedious; element-wise proofs are more readable. Choose based on what you're doing — if you're proving many identities in sequence, memberships tables are faster; if you're demonstrating elegance, element-wise arguments shine.


### Common Misconception


A sometimes-tempting but **wrong** identity:


`A \ (B ∪ C) ≠ (A \ B) ∪ (A \ C)` in general.


Let A = {1, 2, 3}, B = {1}, C = {2}. Then:


- Left side: A \ (B ∪ C) = {1, 2, 3} \ {1, 2} = {3}.
- Right side: (A \ B) ∪ (A \ C) = {2, 3} ∪ {1, 3} = {1, 2, 3}.


These disagree. The correct identity (using De Morgan):


`A \ (B ∪ C) = (A \ B) ∩ (A \ C)`.


Verify: {2, 3} ∩ {1, 3} = {3}. ✓


**Moral:** when you negate "B or C," you get "not B AND not C," which translates to intersection, not union. The structure of the Boolean algebra is what governs set identities — when in doubt, translate to logic and check.


## 6.7 Power Sets and Cartesian Products


### Definition: Power Set


The **power set** of a set S, written `P(S)` or `2^S`, is the set of all subsets of S:


`P(S) = {A | A ⊆ S}`


In plain language: the power set is the set of all possible subsets, including the empty set and S itself.


**Example.** Let S = {a, b, c}. Then:


`P(S) = {∅, {a}, {b}, {c}, {a, b}, {a, c}, {b, c}, {a, b, c}}`


Eight subsets — 2³.


### Theorem. If S has n elements, then P(S) has 2ⁿ elements.


**Proof (by induction on n).**


**Base (n = 0):** S = ∅ has 0 elements. P(∅) = {∅} has 1 = 2⁰ element. ✓


**Step:** Assume the theorem for sets with k elements. Let S have k+1 elements. Pick any element x ∈ S. The subsets of S split into two groups:


- Subsets *not containing* x. Each such subset is a subset of S \ {x}, which has k elements. By IH, there are 2^k such subsets.
- Subsets *containing* x. Each such subset is {x} together with a subset of S \ {x}. By IH, there are 2^k such subsets.


Total: 2^k + 2^k = 2^(k+1). ✓


By induction, |P(S)| = 2^n for all n ≥ 0. ∎


This is a beautiful and important formula. **A set with n elements has 2ⁿ subsets.** It grows exponentially, which is why "the power set of ℕ" is uncountably infinite (Chapter 4 Q12's diagonal argument).


### Definition: Cartesian Product


The **Cartesian product** of A and B, written `A × B`, is the set of all ordered pairs (a, b) with a ∈ A and b ∈ B:


`A × B = {(a, b) | a ∈ A, b ∈ B}`


**Example.** A = {1, 2}, B = {x, y}. Then:


`A × B = {(1, x), (1, y), (2, x), (2, y)}`


Four ordered pairs — 2 × 2.


### Theorem. If |A| = m and |B| = n, then |A × B| = mn.


**Proof.** For each a ∈ A (there are m choices) and each b ∈ B (there are n choices), we get a distinct pair (a, b). The total number of pairs is m·n by the rule of product (Chapter 10). ∎


### Why Cartesian products matter


- **Database joins** are Cartesian products in disguise: `SELECT * FROM A, B` produces every row of A paired with every row of B.
- **Graphs** can be represented as subsets of V × V: each element (u, v) says "there's an edge from u to v."
- **Relations** (Chapter 15) are defined as subsets of A × B.
- **Functions** (Chapter 7) are defined as subsets of A × B with a special single-valued property.


In plane geometry, ℝ × ℝ = ℝ² is the coordinate plane — every point is an ordered pair. Cartesian products literally give you coordinates.


### Ordered triples and beyond


`A × B × C` is the set of ordered triples `(a, b, c)`. For n sets, `A₁ × A₂ × … × Aₙ` is the set of ordered n-tuples. `|A₁ × A₂ × … × Aₙ| = |A₁| · |A₂| · … · |Aₙ|`.


## 6.8 Cardinality and Infinity


### Definition: Cardinality


The **cardinality** of a set S is the "size" of S, written |S|. For finite sets, this is just the number of elements.


For infinite sets, cardinality is more subtle — there are *different sizes of infinity*, and the framework for comparing them is Cantor's theory of cardinal numbers. Briefly:


- ℕ, ℤ, ℚ all have the same cardinality, called ℵ₀ ("aleph-null") — countably infinite.
- ℝ has strictly greater cardinality, called `c` or 2^ℵ₀.


The diagonal argument from Chapter 4 showed ℝ is "bigger" than ℕ. This is not just a technicality — it has real consequences for computation (most functions are uncomputable, Chapter 23).


For this chapter, we mostly stay with finite sets. But whenever we say |S| for a finite set, we mean the non-negative integer equal to the count.


## 6.9 A Pitfall — Russell's Paradox


For completeness, we mention a famous paradox that motivated much of 20th-century set theory.


Consider: R = "the set of all sets that don't contain themselves." Is R ∈ R?


- If R ∈ R, then R satisfies the criterion for membership, which is "doesn't contain itself." So R ∉ R. Contradiction.
- If R ∉ R, then R satisfies the criterion, so R ∈ R. Contradiction.


This paradox — discovered by Bertrand Russell in 1901 — showed that naive set theory (allowing any property to define a set) is inconsistent. Modern set theory (ZFC — Zermelo-Fraenkel with Choice) restricts how sets can be formed to avoid the paradox. For everything we do in this book, the naive notion is fine — we just won't form sets like "the set of all sets that don't contain themselves." We'll stick to familiar domains like integers, users, strings, graphs, etc., where no paradoxes threaten.


This isn't an idle curiosity. The paradox forced mathematicians to rebuild the foundations of mathematics in the early 20th century — work that directly led to the development of computability theory and computer science itself. Chapter 23 will glimpse this history.


### Thread Tracker


> **Thread A (FriendsConnect).** Sets are the most natural model for user collections: the set of friends of Alice, the set of users who liked a post, the set of users blocked. Mutual-friends lookup, audience computation for targeted posts, and "people you may know" suggestions are all set operations in disguise. We'll formalize these as *relations* (Chapter 15) and as *graphs* (Chapter 17), but the set-theoretic substrate is here.


> **Thread B (proving algorithms correct).** The set-identity proof techniques (element-wise double-containment, membership tables) are a warm-up for the correctness proofs later in the book: both are "show two descriptions agree on every element," and the logic moves (universal introduction, case analysis) carry over directly.


> **Bridge to Chapter 7.** A function is defined as a special subset of a Cartesian product — so Chapter 7 literally builds on Section 6.7's $A \times B$


## 6.10 Exercises


### Concept Check


**Q1.** Let A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, C = {5, 6, 7, 8}. Compute:


(a) A ∪ B
(b) A ∩ B
(c) A \ B
(d) (A ∪ B) ∩ C
(e) A ∩ B ∩ C
(f) A △ B (symmetric difference)


**Answer:**


(a) {1, 2, 3, 4, 5, 6}
(b) {3, 4}
(c) {1, 2}
(d) (A ∪ B) ∩ C = {1, 2, 3, 4, 5, 6} ∩ {5, 6, 7, 8} = {5, 6}
(e) A ∩ B ∩ C = {3, 4} ∩ {5, 6, 7, 8} = ∅
(f) A △ B = (A \ B) ∪ (B \ A) = {1, 2} ∪ {5, 6} = {1, 2, 5, 6}


**Q2.** Let S = {a, b, c, d}. List all subsets of S of size 2.


Hint
Pairs of distinct elements.


**Answer:**


{a, b}, {a, c}, {a, d}, {b, c}, {b, d}, {c, d} — six subsets of size 2.


(This is C(4, 2) = 6, using the formula you'll see in Chapter 11.)


**Q3.** Determine whether each is True or False:


(a) ∅ ⊆ ∅
(b) ∅ ∈ ∅
(c) {∅} = ∅
(d) ∅ ∈ {∅}
(e) {1, 2} ⊆ {1, 2, 3}
(f) {1, 2} ∈ {1, 2, 3}


Hint
Be careful to distinguish "is a subset of" (⊆) from "is an element of" (∈). A set is the thing, its elements are inside it.


**Answer:**


(a) **True.** Every set is a subset of itself; empty set included.
(b) **False.** The empty set has no elements, so nothing (not even ∅ itself) can be an element.
(c) **False.** {∅} is a set containing one element — the empty set. It has 1 element, while ∅ has 0.
(d) **True.** The set {∅} has ∅ as its only element.
(e) **True.** Both 1 and 2 are in {1, 2, 3}.
(f) **False.** {1, 2, 3} has elements 1, 2, 3 (numbers), not the set {1, 2}.


**Q4.** For each claim, decide whether it holds for every choice of A, B, C, or only sometimes. Give a brief justification.


(a) (A ∪ B) \ C = (A \ C) ∪ (B \ C).
(b) A \ (B ∪ C) = (A \ B) ∪ (A \ C).
(c) A ∩ B ⊆ A ∪ B.


Hint
For each, test with small concrete sets. For (b), remember Section 6.6's warning.


**Answer:**


(a) **Always true.** Element-wise: x ∈ (A ∪ B) \ C iff (x ∈ A ∪ B) ∧ (x ∉ C) iff (x ∈ A ∨ x ∈ B) ∧ (x ∉ C). Distribute: (x ∈ A ∧ x ∉ C) ∨ (x ∈ B ∧ x ∉ C) iff x ∈ (A \ C) ∪ (B \ C). ✓


(b) **Not always true.** Counterexample: A = {1, 2}, B = {1}, C = {2}. Left: A \ (B ∪ C) = A \ {1, 2} = ∅. Right: (A \ B) ∪ (A \ C) = {2} ∪ {1} = {1, 2}. Different.


The correct identity is A \ (B ∪ C) = (A \ B) ∩ (A \ C).


(c) **Always true.** If x ∈ A ∩ B, then x ∈ A (and also x ∈ B), so x ∈ A ∪ B.


### Application Problems


**Q5.** Prove by element-wise argument: `A \ (A \ B) = A ∩ B`.


Hint
Unpack the definition of set difference twice.


**Answer:**


**⊆:** Let x ∈ A \ (A \ B). Then x ∈ A and x ∉ (A \ B). The latter means: it is not the case that (x ∈ A and x ∉ B), i.e., x ∉ A or x ∈ B. Since we already know x ∈ A, the first option fails, so x ∈ B. Combining with x ∈ A: x ∈ A ∩ B.


**⊇:** Let x ∈ A ∩ B. Then x ∈ A and x ∈ B. We need to show x ∈ A \ (A \ B), i.e., x ∈ A (yes, by assumption) and x ∉ (A \ B). The latter: (A \ B) requires x ∈ A and x ∉ B. But x ∈ B, so x is not in A \ B. Done.


Both inclusions hold. ∎


**Q6.** Prove: `(A \ B) \ C = A \ (B ∪ C)`.


Hint
Unpack set differences.


**Answer:**


`(A \ B) \ C = {x | x ∈ A ∧ x ∉ B ∧ x ∉ C}` (unpacking twice).


`A \ (B ∪ C) = {x | x ∈ A ∧ x ∉ (B ∪ C)} = {x | x ∈ A ∧ ¬(x ∈ B ∨ x ∈ C)} = {x | x ∈ A ∧ x ∉ B ∧ x ∉ C}` (De Morgan).


The two descriptions are identical, so the sets are equal. ∎


**Q7. FriendsConnect, Meeting 7.** FriendsConnect has 10,000 users. Let A = users who have posted at least once (|A| = 6000), V = verified users (|V| = 8000). We know: |A ∩ V| = 5500 (users who have both posted and verified).


(a) How many users have posted but aren't verified?
(b) How many users are verified but haven't posted?
(c) How many users have neither posted nor verified?
(d) How many users have posted OR verified (or both)?


Hint
Use the formula |A ∪ V| = |A| + |V| − |A ∩ V|. Draw a mental Venn diagram.


**Answer:**


(a) **|A \ V|** = |A| - |A ∩ V| = 6000 - 5500 = **500** users.


(b) **|V \ A|** = |V| - |A ∩ V| = 8000 - 5500 = **2500** users.


(c) Users with neither: |(A ∪ V)ᶜ| = 10000 - |A ∪ V| = 10000 - (|A| + |V| - |A ∩ V|) = 10000 - (6000 + 8000 - 5500) = 10000 - 8500 = **1500** users.


(d) **|A ∪ V|** = |A| + |V| - |A ∩ V| = 6000 + 8000 - 5500 = **8500** users.


The formula |A ∪ V| = |A| + |V| − |A ∩ V| is the **inclusion-exclusion principle** for two sets — we'll generalize it to many sets in Chapter 12.


**Q8.** List all elements of `{1, 2} × {a, b, c}`. How many elements total?


**Answer:**


`{1, 2} × {a, b, c}` = {(1,a), (1,b), (1,c), (2,a), (2,b), (2,c)} — 6 elements total (matching |{1,2}| · |{a,b,c}| = 2 · 3 = 6).


**Q9.** The power set P({a, b, c, d}) has 2⁴ = 16 elements. List all 16 subsets, organized by size.


**Answer:**


- Size 0 (1 subset): ∅
- Size 1 (4 subsets): {a}, {b}, {c}, {d}
- Size 2 (6 subsets): {a,b}, {a,c}, {a,d}, {b,c}, {b,d}, {c,d}
- Size 3 (4 subsets): {a,b,c}, {a,b,d}, {a,c,d}, {b,c,d}
- Size 4 (1 subset): {a,b,c,d}


Total: 1 + 4 + 6 + 4 + 1 = 16 ✓


The counts 1, 4, 6, 4, 1 are the binomial coefficients C(4, 0), C(4, 1), …, C(4, 4) — Chapter 11.


**Q10.** Prove that for any set S, `|P(S × S)| = 2^(|S|²)`. (Hint: S × S has |S|² elements; power set of an n-element set has 2^n elements.)


Hint
Chain the two cardinality results: |S × S| = |S|·|S| = |S|². Then |P(T)| = 2^|T| for T = S × S.


**Answer:**


|S × S| = |S| · |S| = |S|² (Cartesian product of finite sets).


|P(S × S)| = 2^|S × S| = 2^(|S|²). ∎


This cardinality appears in graph theory: the number of directed graphs on n vertices is 2^(n²), because each of the n² possible ordered pairs (u, v) is either an edge or not.


### Think Deeper


**Q11.** The **countably infinite union** of finite sets can be infinite. For instance, ℕ = ⋃ {n} for n ∈ ℕ (each singleton is finite; the union is infinite). Yet the countably infinite union of *countable* sets is still countable (a classical result). What does this suggest about the granularity of infinity?


**Discussion:**


This result — that countably many countable sets have a countable union — is an important theorem in set theory and requires a non-trivial argument (using the axiom of choice or a careful enumeration). Its punchline: if you have countably many buckets and each bucket has countably many pebbles, you can still enumerate all pebbles in order.


But once you jump from "countably infinite many countable sets" to "uncountably many countable sets," you can produce uncountable sets. And ℝ itself is already uncountable (Chapter 4).


This means infinities come in discrete layers — ℵ₀ (countable), 2^ℵ₀ (the size of ℝ), 2^(2^ℵ₀) (the power set of ℝ), and so on. Each is genuinely larger than the previous. Whether there's a "size between ℵ₀ and 2^ℵ₀" is the **continuum hypothesis**, famously shown by Cohen and Gödel to be **independent of the standard axioms of set theory**: neither provable nor disprovable from ZFC. An entirely new axiom is needed to settle the question, and mathematicians disagree on what that axiom should be.


This is one of the most unsettling results in 20th-century mathematics and a sign that "what's true in set theory" depends on choices we make — mathematics at that level is not fully determined by logic alone.


**Q12.** The **Cartesian product** is named after René Descartes, who introduced coordinate geometry. In what sense is `(a, b)` an "ordered pair"? Contrast with `{a, b}` which is unordered. Can we define ordered pairs using only unordered sets?


**Discussion:**


Yes — this is an important move in foundational mathematics. One standard definition (due to Kuratowski, 1921):


`(a, b) := {{a}, {a, b}}`


That is: the ordered pair (a, b) *is* the set containing {a} (a singleton) and {a, b} (the unordered pair). From this definition, you can recover a and b as follows: the element appearing in the one-element set is a; the other element of the two-element set is b.


Verify: if (a, b) = (c, d), then {{a}, {a,b}} = {{c}, {c,d}}. The singletons must match: {a} = {c}, so a = c. Then {a, b} = {c, d} = {a, d}, so b = d. So equality of ordered pairs forces equality of components — the defining property.


This reduces Cartesian products (and hence all relations, functions, graphs) to pure sets. **Set theory can be used as a foundation for all of mathematics.** This was one of the great 19th–20th century discoveries: the primitive concept of "unordered set" is enough to build the integers, the rationals, the reals, functions, and every other mathematical object.


Connection to CS: programming languages make this explicit. A tuple type in Python is a distinct thing from a set type, but under the hood, one could simulate tuples using sets of sets. Type systems in Haskell and Coq are built on this insight.


**Q13.** Russell's paradox says "the set of all sets not containing themselves" leads to contradiction. Can you construct a similar paradox using FriendsConnect? (A hint: consider "the user who follows exactly those users who don't follow themselves.")


**Discussion:**


The analog: suppose FriendsConnect has a user U such that U follows X iff X does not follow themselves. Does U follow U?


- If U follows U: by the definition of U's following policy, U doesn't follow themselves. Contradiction.
- If U does not follow U: by the definition of U's following policy, U follows themselves. Contradiction.


So no such user U can exist. This is a real phenomenon in social networks: certain self-referential "follow rules" cannot be instantiated. A design specification that reads like "U follows those who don't follow themselves" is **unsatisfiable** — no user can meet that spec.


More generally: **self-reference with negation** often produces paradoxes. The "liar paradox" ("this sentence is false") is the oldest example. Russell's paradox, Gödel's incompleteness, and the halting problem (Chapter 23) are all variations on the same theme — each is a formal version of the liar.


For working programmers and product managers, the moral is: when designing self-referential rules, be careful. Ask whether a user that satisfies the rule can actually exist; if not, the specification is broken.


## Chapter Summary


Sets — unordered collections of distinct elements — are the universal language of discrete mathematics. We learned:


- **Basic notation**: roster, set-builder, ∈, ∉, ⊆, ⊂.
- **Operations**: union, intersection, difference, complement, symmetric difference. Each corresponds to a Boolean connective from Chapter 2.
- **Identities**: commutativity, associativity, distributivity, De Morgan, etc. — the same structure as propositional logic.
- **Proof techniques for identities**: element-wise (double inclusion) and membership tables.
- **Power sets and Cartesian products** — two ways to build new sets from old. Key facts: |P(S)| = 2^|S| (proved by induction), |A × B| = |A|·|B|.
- **Cardinality** and the landscape of infinite sets — preview only; full theory in advanced courses.


FriendsConnect (Thread A, Meetings 6 and 7) is now grounded in sets: users, active users, verified users, and the counting questions about their overlaps. The inclusion-exclusion preview we saw today (|A ∪ B| = |A| + |B| - |A ∩ B|) will become the main theorem of Chapter 12.


Looking ahead: Chapter 7 introduces **functions** — special subsets of Cartesian products that satisfy the "one output per input" rule. Functions are the next building block. Every hash function, every authentication mapping, every cryptographic primitive in Chapter 9 is a function. The tools of this chapter — subsets, power sets, Cartesian products — will be the vocabulary.


---

© Socratopia — socratopia.app← PreviousMathematical Induction — The Programmer's Proof TechniqueNext →Functions — The Machine That Transforms Inputs to Outputs•*That Russell's paradox at the end — a set that contains itself iff it doesn't — floored me the first time. Want to walk through the circle together and see why the liar, Gödel, and the halting problem are all secretly the same trick?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 7: Functions — The Machine That Transforms Inputs to Outputs


In Chapter 6 we built the universal container: sets. We saw that Cartesian products let us pair elements of one set with elements of another. Now we specialize. A **function** is a way of associating each element of one set with *exactly one* element of another. Every programmer has used this concept — `f(x) = …` — since the first week of learning to code. This chapter makes it precise.


Why does precision matter? Because the properties we'll define — injective, surjective, bijective, invertible — are exactly what determine whether two data structures can be losslessly converted, whether a hash function might collide, whether a cipher can be decrypted, whether two sets have "the same size." The vocabulary is technical but earns its keep quickly.


## 7.1 What Is a Function?


### Definition: Function


A **function** from a set A to a set B, written `f: A → B`, is a rule that assigns to each element a ∈ A exactly one element f(a) ∈ B.


More formally: f is a subset of A × B such that for every a ∈ A, there exists exactly one b ∈ B with (a, b) ∈ f. We write b = f(a).


- A is called the **domain** of f.
- B is called the **codomain** of f.
- For a ∈ A, f(a) is the **image** of a (or "f of a," or the "value at a").
- The set of all images — `{f(a) | a ∈ A}` — is called the **range** (or "image") of f. The range is always a subset of the codomain but is not always equal to it.


In plain language: a function takes an input from A and produces an output in B. The "exactly one" rule is essential — if f(a) had two possible values, it wouldn't be a function.


### Programming intuition


In most programming languages, a pure function — one whose output depends only on its input, with no side effects — is exactly this mathematical notion. `def square(x): return x * x` defines a function square: ℤ → ℤ.


Things that are *not* mathematical functions, despite being called "functions" in programming:


- A function with side effects (modifies global state). The output isn't determined solely by the input.
- A function that uses randomness. Two calls with the same input can give different outputs.
- A function that depends on time. `time.now()` gives different results each call.


These are what functional programmers call "impure" — they're useful, but they don't match the mathematical definition. Much of the theory of programming languages revolves around making this distinction explicit.


### Examples


- `f: ℤ → ℤ` defined by `f(x) = x²`. Domain ℤ, codomain ℤ, range {0, 1, 4, 9, 16, …} (non-negative squares).
- `g: ℝ → ℝ` defined by `g(x) = x³ + 1`. Domain ℝ, codomain ℝ, range ℝ (every real is some real cubed plus 1).
- A hash function `h: Strings → {0, 1, …, 2³² - 1}` mapping a string to a 32-bit integer.
- The identity function `id_A: A → A` defined by `id_A(a) = a`. Every element maps to itself.


### Non-examples


- "f(x) = 1/x on ℝ." This is not a function ℝ → ℝ because f(0) is undefined. It's a function (ℝ \ {0}) → ℝ — domain matters.
- "f(x) = √x on ℝ." Two issues: f(-1) is undefined (so domain must exclude negatives), AND √4 is ambiguous (do we mean 2 or -2?) unless we choose one convention. Usually in mathematics, √x on non-negatives means the positive square root.
- "f(user) = a friend of user on FriendsConnect." Not a function, because a user typically has many friends — no single output.


Always specify the domain and codomain precisely. Sloppy specifications cause bugs.


## 7.2 Injective, Surjective, Bijective


### Definition: Injective (One-to-One)


A function f: A → B is **injective** (or **one-to-one**) if different inputs give different outputs:


`∀a₁, a₂ ∈ A, (f(a₁) = f(a₂) → a₁ = a₂)`


In plain language: f never "collapses" two distinct inputs into the same output.


**Examples:**


- `f(x) = 2x + 1` on ℤ is injective. If 2a + 1 = 2b + 1, then a = b.
- `f(x) = x²` on ℤ is **not** injective: f(2) = f(-2) = 4, but 2 ≠ -2.
- `f(x) = x²` on ℕ (non-negative integers) **is** injective. If a² = b² with a, b ≥ 0, then a = b.


### Definition: Surjective (Onto)


A function f: A → B is **surjective** (or **onto**) if every element of B is the image of some element of A:


`∀b ∈ B, ∃a ∈ A, (f(a) = b)`


In plain language: f "covers" all of B — nothing in B is missed.


**Examples:**


- `f(x) = x + 1` on ℤ → ℤ is surjective. Given any b ∈ ℤ, take a = b - 1; then f(a) = b.
- `f(x) = x²` on ℤ → ℤ is **not** surjective: 3 is in the codomain but no integer squares to 3. It's also not surjective on ℤ → ℕ (3 is not a square).
- `f(x) = x²` on ℝ → ℝ_{≥0} (non-negative reals as codomain) **is** surjective. Every non-negative real has a real square root.


### Definition: Bijective


A function f: A → B is **bijective** if it is both injective and surjective — every b ∈ B is the image of exactly one a ∈ A.


Equivalently: a bijection sets up a perfect matching between A and B. Every element of A is paired with a unique element of B, and vice versa.


**Examples:**


- `f(x) = x + 1` on ℤ → ℤ is bijective.
- `f(x) = 2x` on ℕ → (even naturals) is bijective.
- `f(x) = x²` on ℕ → (perfect squares) is bijective.


### Visualizing the three properties


For f: A → B, imagine arrows from each element of A to its image in B.


- **Injective**: no two arrows point to the same element in B. (B may have "unhit" elements.)
- **Surjective**: every element of B has at least one arrow pointing to it. (A may have elements whose arrows collide.)
- **Bijective**: every element of B has exactly one arrow pointing to it. (Perfect pairing.)


### Why bijections matter


Two finite sets have the same number of elements if and only if there is a bijection between them. This is the **counting principle via bijection**:


`|A| = |B| ⟺ there exists a bijection f: A → B`


Cantor generalized this to infinite sets to define "same size." We'll use this heavily in Chapter 11 (counting via bijection).


## 7.3 Composition of Functions


### Definition: Composition


If f: A → B and g: B → C are functions, their **composition** `g ∘ f: A → C` is defined by:


`(g ∘ f)(a) = g(f(a))`


In plain language: first apply f, then apply g to the result.


The order matters. `g ∘ f` is read "g after f" — you read right-to-left because the input a hits f first.


**Example.** f(x) = x + 1 and g(x) = 2x. Then:


- (g ∘ f)(x) = g(f(x)) = g(x + 1) = 2(x + 1) = 2x + 2.
- (f ∘ g)(x) = f(g(x)) = f(2x) = 2x + 1.


These are different functions. Function composition is **not commutative** in general.


### Properties of composition


- **Associativity**: (h ∘ g) ∘ f = h ∘ (g ∘ f). So we can write h ∘ g ∘ f unambiguously.
- **Identity**: f ∘ id_A = f and id_B ∘ f = f for any f: A → B.
- **Composition preserves injectivity and surjectivity**: if both f and g are injective, so is g ∘ f; similarly for surjective and bijective.


**Theorem.** If f: A → B and g: B → C are both injective, then g ∘ f is injective.


**Proof.** Suppose (g ∘ f)(a₁) = (g ∘ f)(a₂), i.e., g(f(a₁)) = g(f(a₂)). Since g is injective, f(a₁) = f(a₂). Since f is injective, a₁ = a₂. Therefore g ∘ f is injective. ∎


### Programmer's analogue


Function composition is the mathematical parent of **pipelines** in programming. When you write `result = step3(step2(step1(input)))`, you've applied `step3 ∘ step2 ∘ step1` to input. Composition is how we build complex operations from simple ones — a theme running through every branch of computing.


## 7.4 Inverse Functions


### Definition: Inverse Function


Given a function f: A → B, an **inverse** of f is a function f⁻¹: B → A such that:


- f⁻¹ ∘ f = id_A (i.e., f⁻¹(f(a)) = a for all a ∈ A).
- f ∘ f⁻¹ = id_B (i.e., f(f⁻¹(b)) = b for all b ∈ B).


In plain language: f⁻¹ "undoes" f.


### Theorem. A function f has an inverse if and only if f is bijective.


**Proof (sketch).**


**(⇒)** If f has inverse f⁻¹:


- Injective: suppose f(a₁) = f(a₂). Apply f⁻¹: f⁻¹(f(a₁)) = f⁻¹(f(a₂)), so a₁ = a₂. ✓
- Surjective: for any b ∈ B, take a = f⁻¹(b). Then f(a) = f(f⁻¹(b)) = b. ✓


**(⇐)** If f is bijective, define f⁻¹(b) = "the unique a such that f(a) = b." This is well-defined because bijectivity ensures "exactly one such a." Verify that f⁻¹ ∘ f = id_A and f ∘ f⁻¹ = id_B (straightforward). ∎


### Why inverses matter


- **Cryptography.** Encryption is a bijection e: Plaintexts → Ciphertexts. Decryption is its inverse e⁻¹. If e isn't bijective, the message isn't recoverable. If e⁻¹ is easy to compute, the cipher is broken. Most of Chapter 9 is about finding a bijection that is easy to compute forwards but hard to invert without a secret.
- **Parsing.** Converting a string to a data structure (parsing) and back (serializing) should be inverse functions. If parse(serialize(x)) ≠ x, there's a bug somewhere — something was lost in the round trip.
- **Data conversion.** `encode` and `decode` functions for any format (JSON, protobuf, UTF-8) should be inverses. Each one without the other is useless.


## 7.5 Hash Functions — A Non-Injective Workhorse of Computing


A **hash function** takes an input (typically a string or arbitrary-length data) and produces a fixed-size output (like a 32-bit or 256-bit integer). Formally: h: Strings → {0, 1}ⁿ for some fixed n.


Hash functions are **not** injective. The domain (all possible strings) is much larger than the codomain (finite bit strings), so by the pigeonhole principle (Chapter 12), two different strings must hash to the same value. These are called **collisions**.


**Surprisingly, non-injectivity isn't a defect — it's essential.** Hash functions are used for three very different jobs, and each job demands a different set of properties. Confusing the three is the number-one way people misuse hash functions.


**Use 1: Hash tables (e.g., Python's `dict`).** Map an arbitrary key to a small integer (bucket index) for fast lookup. What we want: **uniform distribution** (so buckets fill evenly, keeping lookup O(1) on average) and **speed** (the hash is called on every key operation, billions of times a day). What we *don't* need: collision resistance, preimage resistance, anything cryptographic. Python's built-in `hash()` is optimized for speed and distribution; it is *trivially* attackable if you're worried about adversarial inputs (hence Python's random hash seed). But for most code, speed beats security: hash-table hashes are designed to be fast and forgettable.


**Use 2: Checksums (CRC-32, MD5 for file integrity).** Detect accidental corruption — cosmic rays, disk errors, network hiccups. What we want: **collision detection against random noise**. If two bits flip in a 1 GB file, the checksum should almost certainly change. What we *don't* need: resistance against a clever attacker. CRC-32 is fine for detecting random corruption; it is catastrophically broken against adversaries, who can easily craft two files with the same CRC-32. Don't use a checksum to verify that a downloaded file hasn't been **tampered with** by an attacker — that's the next job.


**Use 3: Cryptographic hashes (SHA-256, SHA-3, BLAKE3).** Used in password storage, digital signatures, blockchains, commitment schemes. What we want: **three simultaneous security properties**:


Cryptographic hashes pay for these properties with speed: SHA-256 is roughly 30× slower than a hash-table hash per byte, and for password storage we *deliberately* make it even slower (bcrypt, Argon2) to frustrate brute-force attackers. Real-world example of mixing these up: using MD5 to "hash" passwords in a database. MD5 was *intended* as a general-purpose cryptographic hash when Rivest designed it in 1991, but it has three problems for password storage today: (1) collision attacks are now practical — researchers have crafted colliding inputs in seconds, which disqualifies MD5 from any security-critical role; (2) even if it were unbroken, MD5 was never designed for *passwords* specifically (which additionally need slowness and memory-hardness to frustrate offline brute force); (3) MD5 is so fast that a commodity GPU can try billions of password guesses per second against any leaked hashes. If you want a cryptographic hash, use SHA-256 or better; if you want a password hash, use a *slow* key-derivation function like Argon2.


The takeaway: **"hash function" is not one thing**. The job determines the properties, and the properties determine the algorithm. Confusing a hash-table hash with a cryptographic hash is like confusing a screwdriver with a crowbar — superficially similar, used for wildly different tasks.


### FriendsConnect, Meeting 8: User IDs as a Function


Every FriendsConnect user has a unique user ID. This ID assignment is a function:


`id: Users → ℤ⁺`


Two requirements:


- **Injective**: distinct users have distinct IDs. No two users share the number 42.
- **Easy to invert** (sort of): given an ID, we can find the user. In practice this is a database lookup, O(1) amortized.


So the ID function is a bijection from Users to a subset of ℤ⁺ (specifically, the set of IDs actually in use). It's the mathematical backbone of user authentication, session tracking, and relational integrity in databases.


### Looking Ahead: One-Way Functions and Trapdoor Functions


Cryptographic hashes (§7.5) are **one-way functions**: easy to compute forward, infeasible to invert. There is a second, more powerful flavor that CS and cryptography care about: a **trapdoor one-way function** — a function that is *easy to compute forward*, *infeasible to invert for anyone who doesn't have a secret piece of information (the "trapdoor")*, and *easy to invert for whoever holds the trapdoor*.


Cryptographic hashes are one-way but not trapdoor — nobody can invert them, not even the designer. **RSA encryption** (Chapter 9) is the canonical trapdoor function: encrypting a message with a public key is easy; decrypting without the private key is as hard as factoring a 2048-bit integer; decrypting *with* the private key is easy. The private key is the trapdoor.


The properties we introduced this chapter — injectivity, surjectivity, invertibility — are the right vocabulary to state these ideas precisely. RSA's encryption function, restricted to messages $0 \le M &#x3C; n$
### Common Misconception


Students sometimes conflate "range" and "codomain," treating them as the same. They are different:


- **Codomain**: the set B in f: A → B. This is declared as part of the function's type.
- **Range**: {f(a) | a ∈ A}. This is computed from the function's behavior.


**Example.** f: ℤ → ℤ by f(x) = x². Codomain is ℤ, range is {0, 1, 4, 9, …} — the non-negative perfect squares.


Why does this distinction matter? **A function is surjective only relative to its codomain.** f(x) = x² is not surjective ℤ → ℤ (because -1 is not a square). But the same rule with codomain changed, f: ℤ → {non-negative perfect squares}, *is* surjective.


Always specify codomain explicitly when the answer depends on it. When in doubt, the codomain is what the problem states; the range is what the function actually produces.


## 7.6 Images and Preimages


Two operations that extend functions to subsets.


### Definition: Image of a Subset


For f: A → B and S ⊆ A, the **image** of S under f is:


`f(S) = {f(a) | a ∈ S}`


In plain language: apply f to every element of S and collect the results.


### Definition: Preimage of a Subset


For f: A → B and T ⊆ B, the **preimage** (or **inverse image**) of T under f is:


`f⁻¹(T) = {a ∈ A | f(a) ∈ T}`


In plain language: find every a whose image is in T.


Note: `f⁻¹(T)` is defined even when f doesn't have an inverse function. It's a set operation, not a function inversion.


### Examples


f: ℤ → ℤ by f(x) = x².


- f({1, 2, 3}) = {1, 4, 9}.
- f({-2, -1, 0, 1, 2}) = {0, 1, 4}. (Note: |input| = 5, |output| = 3 — because f isn't injective on this set.)
- f⁻¹({0, 1, 4}) = {-2, -1, 0, 1, 2}. Multiple preimages per element.
- f⁻¹({3}) = ∅. No integer squares to 3.


### Why preimages matter


In database queries, the `WHERE` clause is a preimage: `SELECT * FROM users WHERE age >= 18` computes the preimage of `[18, ∞)` under the `age` function. More generally, filtering in any programming language is preimage computation.


In machine learning, decision regions are preimages: given a classifier f: inputs → classes, the "region of class c" is f⁻¹({c}) — the set of all inputs classified as c.


## 7.7 Functions as Building Blocks


Most interesting objects in computer science are (or contain) functions.


- **Arrays** are functions from indices to values: `A[i]` is A at position i.
- **Dictionaries/maps** are functions from keys to values.
- **Graphs** can be represented as functions from vertex pairs to {0, 1} (is there an edge?).
- **Matrices** are functions from (row, column) pairs to values.
- **Probability distributions** are functions from outcomes to probabilities.


Once you see functions everywhere, you can transfer intuition: a hash table is just an implementation trick for representing a function, a `dict` is a function you can modify, etc.


### Thread Tracker


> **Thread A (FriendsConnect), Meeting 8–9.** User IDs (§7.5 meeting 8) are an injection $\text{Users} \to \mathbb{Z}^+$
> **Thread C (road to RSA).** Chapter 7.5's hash taxonomy foreshadows Chapter 9's RSA: cryptographic hashes (SHA-256 family) are designed to make preimage-finding infeasible, and RSA encryption is itself a function that is *easy to compute forward* (exponentiation mod n) and *hard to invert without the private key*. The formal name for a function of that kind is a **trapdoor one-way function**, and Chapter 9 will build one explicitly.


> **Bridge to Chapter 8.** The modular inverse computation you'll see in Chapter 8 ($a^{-1} \bmod m$


## 7.8 Exercises


### Concept Check


**Q1.** For each, decide whether it defines a function f: ℤ → ℤ. If not, why not?


(a) f(x) = 3x - 7.
(b) f(x) = x / 2.
(c) f(x) = √x.
(d) f(x) = the smallest prime factor of x (with f(1) defined as 1).
(e) "f(x) = any integer such that the integer is even."


Hint
A valid function must be total (defined everywhere in the domain) and single-valued (exactly one output per input).


**Answer:**


(a) **Yes.** Total (defined on all ℤ) and single-valued.


(b) **No.** f(1) = 1/2 isn't an integer — f's output isn't in the declared codomain.


(c) **No.** f(-1) isn't defined in ℤ (or in ℝ for that matter). Also, √4 is ambiguous without a convention.


(d) **Yes** (with the convention f(1) = 1 and f(-x) = f(x) for negatives). Every nonzero integer has a smallest prime factor. (If we want it to be a function ℤ → ℤ we must also define f(0), which is a minor issue.)


(e) **No.** Multiple outputs per input — not single-valued.


**Q2.** Consider f: ℤ → ℤ given by f(x) = x² − 4. Is f injective? Surjective? Bijective?


Hint
Check whether different inputs can give the same output, and whether every integer in the codomain is hit.


**Answer:**


**Not injective.** f(2) = 4 - 4 = 0 and f(-2) = 4 - 4 = 0. Two different inputs to the same output.


**Not surjective.** f(0) = -4, and we can show no integer x has f(x) = -5. (Would need x² = -1, impossible for real x.)


Not injective and not surjective, hence **not bijective**.


**Q3.** Give an example of a function from ℝ to ℝ that is:


(a) Injective but not surjective.
(b) Surjective but not injective.
(c) Bijective.
(d) Neither injective nor surjective.


Hint
Try polynomial functions, exponential, absolute value, etc.


**Answer:**


(a) **f(x) = eˣ.** Injective (strictly increasing). Not surjective (range is (0, ∞), misses negatives and 0).


(b) **f(x) = x³ − x.** Range is all of ℝ (polynomial of odd degree). Not injective: f(0) = f(1) = f(-1) = 0.


(c) **f(x) = 2x + 3.** Bijective — a linear non-constant function on ℝ is always bijective.


(d) **f(x) = x².** Not injective (f(-1) = f(1) = 1). Not surjective (no negatives in range).


**Q4.** Let f: A → B and g: B → C, both bijective. Prove (g ∘ f)⁻¹ = f⁻¹ ∘ g⁻¹.


Hint
Verify that (f⁻¹ ∘ g⁻¹) ∘ (g ∘ f) = id_A. That confirms it's the inverse.


**Answer:**


By associativity of composition:


`(f⁻¹ ∘ g⁻¹) ∘ (g ∘ f) = f⁻¹ ∘ (g⁻¹ ∘ g) ∘ f = f⁻¹ ∘ id_B ∘ f = f⁻¹ ∘ f = id_A`


Similarly `(g ∘ f) ∘ (f⁻¹ ∘ g⁻¹) = id_C`. So f⁻¹ ∘ g⁻¹ is the inverse of g ∘ f. ∎


The mnemonic: **to invert a composition, reverse the order**. Like taking off clothes: socks before shoes going on, shoes before socks coming off.


### Application Problems


**Q5.** Consider the function f: ℕ × ℕ → ℕ defined by f(m, n) = 2^m · (2n + 1). Prove f is injective. (This is the standard **pairing function** — it maps pairs of natural numbers to a single natural number without collisions.)


Hint
Every positive integer has a unique factorization as 2^m · k where k is odd.


**Answer:**


Suppose f(m₁, n₁) = f(m₂, n₂), i.e., 2^m₁ (2n₁ + 1) = 2^m₂ (2n₂ + 1).


Both sides are positive integers. Each has a unique factorization into a power of 2 and an odd number (by the fundamental theorem of arithmetic, Chapter 8). The power of 2 is 2^m₁ on the left and 2^m₂ on the right — so m₁ = m₂.


Then 2n₁ + 1 = 2n₂ + 1, so n₁ = n₂. Therefore (m₁, n₁) = (m₂, n₂), and f is injective. ∎


**Note:** f is also surjective onto ℕ_{≥ 1} (every positive integer is 2^m · odd), so f is a bijection ℕ × ℕ → ℕ_{≥ 1}. This proves that ℕ × ℕ has the same cardinality as ℕ — a countable set crossed with itself is still countable. A central result in set theory.


**Q6.** Consider the **hash function** h(x) = x mod 10 on ℤ → {0, 1, …, 9}.


(a) Find three elements in the preimage h⁻¹(3).
(b) Is h injective? Surjective? Bijective?
(c) Give an example of two distinct integers that collide under h.


Hint
h(x) = 3 iff x has remainder 3 on division by 10.


**Answer:**


(a) h⁻¹(3) = {…, -17, -7, 3, 13, 23, 33, …}. Three examples: 3, 13, 23.


(b) **Not injective** (many x's map to 3, as shown). **Surjective** (every output in {0, …, 9} is achieved). Not bijective (fails injectivity).


(c) 3 and 13: both hash to 3. A collision.


This is why hash tables use **collision handling** (chaining, probing, etc.) — collisions are inevitable when the domain is larger than the codomain.


**Q7.** **FriendsConnect, Meeting 9.** A password hashing function h: Passwords → {0, 1}²⁵⁶ maps every password to a 256-bit digest. The domain of possible passwords is effectively infinite (all strings). The codomain has 2²⁵⁶ elements (a very large finite number).


(a) Is h injective?
(b) Why is non-injectivity not a security problem here (if h is a good cryptographic hash)?
(c) What property of h *is* essential for security?


Hint
For (a), think about pigeonhole. For (b) and (c), think about what attackers need to do to break the system.


**Answer:**


(a) **No.** The domain has infinitely many possible passwords; the codomain has 2²⁵⁶ elements. By the pigeonhole principle, at least two passwords must hash to the same digest — so h can't be injective.


(b) **Non-injectivity is not a security problem because collisions are astronomically hard to find.** An attacker doesn't need "no collisions"; they just can't find any specific collision quickly. 2²⁵⁶ is such a huge number (about 10⁷⁷, more than the number of atoms in the visible universe) that even with vast computing power, finding one collision takes essentially forever.


(c) The essential security property is **preimage resistance**: given a hash digest d, it's computationally infeasible to find any input x with h(x) = d. This is what stops an attacker who stole a password database from recovering the original passwords. The database stores hashes, not passwords; recovering the password means inverting h, which the hash function is designed to make hard.


Cryptographic hash functions like SHA-256 are designed with these properties in mind. Chapter 9 touches on the related theme of encryption, which requires *reversible* transformations — unlike hashing, which is intentionally one-way.


**Q8.** Let A = {1, 2, 3} and B = {a, b}. How many functions f: A → B are there? How many are surjective?


Hint
A function assigns to each of 3 inputs a value in B (2 choices). For surjectivity, both a and b must appear as outputs.


**Answer:**


**Total functions:** Each of the 3 inputs independently chooses from 2 outputs: 2³ = 8 functions.


**Surjective functions:** We need both a and b to be images. The only non-surjective functions are those missing a or missing b.


- Missing a: all 3 inputs map to b. 1 function.
- Missing b: all 3 inputs map to a. 1 function.
- Total non-surjective: 2.
- Surjective: 8 − 2 = **6 functions**.


This is a small case of the inclusion-exclusion principle applied to surjection counting. Chapter 12 generalizes.


**Q9.** Consider the function f: ℝ → ℝ defined by f(x) = (x + 3) / 2. Show f is bijective and find its inverse.


Hint
Prove injectivity and surjectivity; then solve y = (x + 3)/2 for x.


**Answer:**


**Injective:** If f(x₁) = f(x₂), then (x₁ + 3)/2 = (x₂ + 3)/2, so x₁ + 3 = x₂ + 3, so x₁ = x₂. ✓


**Surjective:** For any y ∈ ℝ, take x = 2y - 3. Then f(x) = (2y - 3 + 3)/2 = 2y/2 = y. ✓


**Inverse:** Solve y = (x + 3)/2 for x: 2y = x + 3, x = 2y - 3. So f⁻¹(y) = 2y - 3.


Verify: f(f⁻¹(y)) = f(2y - 3) = (2y - 3 + 3)/2 = y ✓. And f⁻¹(f(x)) = 2 · ((x + 3)/2) - 3 = x + 3 - 3 = x ✓.


### Think Deeper


**Q10.** A **cryptographic trapdoor function** is a function that is easy to compute forwards, hard to compute backwards *unless you have a secret*, in which case backwards is also easy. Can you describe (informally) what such a function might look like? Why would it be useful for encryption?


**Discussion:**


A trapdoor function f has three properties:


1. **Easy forward**: given x, compute f(x) quickly.
2. **Hard backward without the trapdoor**: given f(x), finding x is infeasible.
3. **Easy backward with the trapdoor**: given f(x) *and a secret key*, recovering x is easy.


The classic example, which we'll build in Chapter 9, is **RSA**. To encrypt, you multiply numbers modulo a large composite N. To decrypt, you need the factorization of N — a secret that can't be recovered from N alone in reasonable time.


Why useful for encryption:


- Everyone can encrypt (forward direction is public).
- Only the person holding the secret (trapdoor) can decrypt.
- Anyone intercepting the ciphertext faces "hard backward" — they can't recover the plaintext.


This asymmetry — public encryption key, private decryption key — is the basis of **public-key cryptography**, which secures basically all online commerce. It was invented in the 1970s (Diffie-Hellman, then Rivest-Shamir-Adleman), and is today implemented in every web browser, every banking app, every cryptocurrency wallet.


**Q11.** Two sets A and B have the same cardinality if there's a bijection f: A → B. By this definition, ℕ and ℤ have the same cardinality. Can you exhibit a bijection? (Informal argument okay.)


Hint
Think about interleaving positives and negatives: 0, 1, -1, 2, -2, 3, -3, …


**Discussion:**


Define f: ℕ → ℤ by:


- f(0) = 0.
- f(2k - 1) = k for k ≥ 1.
- f(2k) = -k for k ≥ 1.


So: f(0) = 0, f(1) = 1, f(2) = -1, f(3) = 2, f(4) = -2, …


Every natural number maps to a unique integer, and every integer is the image of exactly one natural number (f is both injective and surjective). This is a bijection.


Conclusion: ℕ and ℤ have the same cardinality, denoted ℵ₀ ("aleph-null," the first infinite cardinal).


This may feel counterintuitive — "ℤ has twice as many elements as ℕ" (positives and negatives both) — but for infinite sets, "twice as many" doesn't mean what it does for finite sets. The correct notion of "same size" for infinite sets is bijection. By this criterion, ℕ and ℤ are indistinguishable.


A similar argument (with slightly more work) shows |ℕ| = |ℚ|. But Cantor's diagonal argument shows |ℕ| &#x3C; |ℝ| — the reals are a strictly larger infinity.


**Q12.** Functions from ℕ to ℕ are uncountable — there are more such functions than there are natural numbers. Use a diagonal argument (inspired by Chapter 4, Q12) to sketch why.


**Discussion:**


Suppose, for contradiction, we could list all functions ℕ → ℕ as f₀, f₁, f₂, …. Define a new function g by:


`g(n) = fₙ(n) + 1`


For each n, g(n) differs from fₙ(n) (specifically, g(n) = fₙ(n) + 1). So g is not equal to fₙ for any n — but g is supposed to be in the list. Contradiction.


Therefore, no such enumeration exists, and the set of functions ℕ → ℕ is uncountable.


**Consequence for computing:** Every program corresponds to a string of symbols in a finite alphabet. The set of all such strings is countable. So there are only countably many programs — but uncountably many functions ℕ → ℕ. **Most functions are not computable**: there's no program for them. This is the foundational limitation of computing, first established by Turing in 1936. Chapter 23 will return to this.


## Chapter Summary


A function f: A → B assigns each input a ∈ A to a unique output b ∈ B. We developed:


- **Basic vocabulary**: domain, codomain, range, image.
- **Three key properties**: injective (one-to-one), surjective (onto), bijective (both).
- **Composition** and its properties (associative, preserves bijectivity).
- **Inverses** exist iff the function is bijective; "to invert a composition, reverse the order."
- **Hash functions**: non-injective but useful when collisions are rare.
- **Images and preimages** of subsets — the set-theoretic tools behind database WHERE clauses and classification regions.


FriendsConnect's user-ID system (Meeting 8) and password-hash system (Meeting 9) were framed formally as functions with the right properties. Thread C (the road to RSA) quietly advanced: we saw the trapdoor-function concept in Q10, which will be instantiated by RSA itself in Chapter 9.


Looking ahead: Chapter 8 introduces number theory — divisibility, GCD, the Euclidean algorithm. This is the arithmetic foundation on top of which Chapter 9's RSA will be built. Two chapters from now, you'll understand how your credit card is protected online.


---

© Socratopia — socratopia.app← PreviousSets — The Universal ContainerNext →Number Theory I — Divisibility, GCD, and the Euclidean Algorithm•*That diagonal argument at the end — most functions on the naturals can't be programmed at all — is where the whole limits-of-computation story begins. Want to walk through it together and pre-touch Chapter 23's doorknob?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 8: Number Theory I — Divisibility, GCD, and the Euclidean Algorithm


Number theory is the oldest part of mathematics still actively studied. It asks the simplest-sounding questions — "what are the factors of this integer?", "are there infinitely many primes?", "given two integers, what is their greatest common divisor?" — and answers them with arguments that are sometimes elementary, sometimes breathtakingly hard.


For computer science, number theory has a special importance: it's the mathematics of cryptography. The RSA encryption scheme, which secures essentially every credit card transaction online, is built on the content of this chapter and the next. By the end of Chapter 9, you'll understand RSA from first principles.


This chapter focuses on the building blocks: divisibility, the GCD, and Euclid's algorithm. Chapter 9 will put them to work.


## 8.1 Divisibility


### Definition: Divisibility


Let a, b be integers with a ≠ 0. We say a **divides** b, written `a | b`, if there exists an integer k such that b = a · k. We read `a | b` as "a divides b," "b is divisible by a," or "a is a factor of b."


In plain language: a divides b if b is a whole-number multiple of a.


**Examples.**


- 3 | 12 because 12 = 3 · 4.
- 5 | 20 because 20 = 5 · 4.
- -7 | 21 because 21 = (-7) · (-3).
- 6 ∤ 20 (six does not divide twenty — 20/6 is not an integer).


### Basic properties


**Theorem 1 (Divisibility properties).** For integers a, b, c, d (with divisors nonzero where relevant):


1. If a | b and a | c, then a | (b + c).
2. If a | b and a | c, then a | (mb + nc) for any integers m, n.
3. If a | b and b | c, then a | c. (Transitivity.)
4. If a | b, then a | bc for any integer c.
5. If a | b and b | a (and both nonzero), then a = ±b.


**Proof.** We prove (2), which implies (1). Suppose a | b and a | c. Then b = a · k₁ and c = a · k₂ for some integers k₁, k₂. For any integers m, n:


`mb + nc = m(a·k₁) + n(a·k₂) = a(mk₁ + nk₂)`


Since mk₁ + nk₂ is an integer, a divides mb + nc. ∎


(3) follows similarly: if b = a·k₁ and c = b·k₂, then c = a·(k₁·k₂). (5) requires a bit more care — left as an exercise.


### Property (2) is central


Property (2) — that any integer linear combination of multiples of a is still a multiple of a — is the engine behind the Euclidean algorithm. Remember it.


## 8.2 Division with Remainder


### Theorem (Division Algorithm)


For any integers a, b with b > 0, there exist unique integers q and r such that:


`a = b · q + r`, with `0 ≤ r &#x3C; b`.


The integer q is called the **quotient** and r the **remainder** (also denoted `a mod b`).


**Proof (sketch).** Existence: let q be the largest integer with bq ≤ a, and set r = a - bq. Then 0 ≤ r (because bq ≤ a) and r &#x3C; b (because b(q+1) > a, so bq + b > a, so r = a - bq &#x3C; b). Uniqueness: if a = bq₁ + r₁ = bq₂ + r₂ with both remainders in [0, b), subtract: b(q₁ - q₂) = r₂ - r₁, so b divides r₂ - r₁. But |r₂ - r₁| &#x3C; b, so r₁ = r₂ and q₁ = q₂. ∎


### Programmer's note: what is `a mod b` for negative a?


Mathematicians typically define `a mod b` to always be in [0, b), even for negative a. In Python, `-7 % 3 == 2` — matching the mathematical convention. But in C and Java, `-7 % 3 == -1` — the sign follows the dividend. **These are different conventions; know which one your language uses.**


In this book, `a mod b` always refers to the mathematical convention: the non-negative remainder.


## 8.3 Greatest Common Divisor


### Definition: Greatest Common Divisor


For integers a, b not both zero, the **greatest common divisor** (GCD), written `gcd(a, b)`, is the largest positive integer that divides both a and b.


By convention, `gcd(0, 0)` is undefined (every integer divides 0; no largest).


**Examples.**


- gcd(12, 18) = 6. (Divisors of 12: 1, 2, 3, 4, 6, 12. Divisors of 18: 1, 2, 3, 6, 9, 18. Common: 1, 2, 3, 6. Largest: 6.)
- gcd(15, 28) = 1. (15 and 28 share no prime factors.)
- gcd(0, n) = |n| for n ≠ 0. (Every integer divides 0; the largest divisor of n is |n|.)


### Definition: Coprime (Relatively Prime)


Two integers a, b are **coprime** (or **relatively prime**) if gcd(a, b) = 1.


Coprime integers share no common prime factors. Coprimality is a *much* weaker condition than "both primes" — many pairs of composite integers are coprime (e.g., 15 and 28).


### A naïve way to compute gcd(a, b)


List all divisors of a, list all divisors of b, intersect, take the max. This is correct but horribly slow for large numbers — factoring large integers is (as far as anyone knows) computationally hard. For RSA-sized numbers (2048 bits), listing divisors is infeasible.


**Euclid had a much better idea** around 300 BCE, and that idea — the Euclidean algorithm — remains the best general-purpose GCD algorithm 2300 years later.


## 8.4 The Euclidean Algorithm


### The key lemma


**Lemma.** For integers a, b with b > 0, `gcd(a, b) = gcd(b, a mod b)`.


**Proof.** Write a = bq + r, so r = a - bq, i.e., r is an integer linear combination of a and b. By Theorem 1(2): any common divisor of a and b also divides r. Conversely, a = bq + r means a is a linear combination of b and r, so any common divisor of b and r also divides a.


Thus: {common divisors of a and b} = {common divisors of b and r}.


The largest element of each set is the same, so `gcd(a, b) = gcd(b, r) = gcd(b, a mod b)`. ∎


### The algorithm


Iterate the lemma. Starting with (a, b), replace with (b, a mod b), then (a mod b, b mod (a mod b)), etc. The second argument strictly decreases each step (it's a remainder, always less than the divisor), so eventually it reaches 0. At that point, `gcd(x, 0) = x` and we're done.


```
gcd(a, b):
  while b ≠ 0:
    (a, b) ← (b, a mod b)
  return a
```


### Example: gcd(48, 18)


- (48, 18): 48 = 18·2 + 12. Replace: (18, 12).
- (18, 12): 18 = 12·1 + 6. Replace: (12, 6).
- (12, 6): 12 = 6·2 + 0. Replace: (6, 0).
- Return 6.


So gcd(48, 18) = 6. ✓


### Why is the Euclidean algorithm fast?


At each step, the second argument drops. How fast? **Each pair of consecutive steps drops the second argument to less than half its original value.** This is the key complexity fact; once we have it, $O(\log b)$
Here is the proof sketch. Look at two consecutive steps: (a, b) → (b, r) → (r, s), where $r = a \bmod b$


Either way, $s &#x3C; b/2$
**Is this bound tight?** Yes: the *worst case* for the Euclidean algorithm is consecutive Fibonacci numbers. If $a = F_{n+1}$ with $\varphi \approx 1.618$

---

# Chapter 9: Number Theory II — Modular Arithmetic and RSA


Chapter 8 built the arithmetic toolkit: divisibility, GCD, the Euclidean algorithm, Bézout's identity. This chapter puts it to work. We introduce **modular arithmetic** — arithmetic where numbers "wrap around" modulo some integer — and use it to prove two of the most famous theorems of classical number theory: Fermat's little theorem and Euler's generalization.


Then we combine everything into **RSA**, the public-key cryptosystem that secures essentially all online commerce. By the end of this chapter, you'll be able to encrypt, decrypt, and — more importantly — *explain* RSA. Few results of pure mathematics have had such concrete economic impact.


## 9.1 Modular Arithmetic


### Definition: Congruence


For a positive integer m and any integers a, b, we write `a ≡ b (mod m)` and say "a is congruent to b modulo m" if `m | (a - b)`.


Equivalently: a and b have the same remainder when divided by m.


**Examples.**


- 17 ≡ 2 (mod 5). Because 17 - 2 = 15 = 5·3. Both 17 and 2 leave remainder 2 when divided by 5.
- 100 ≡ 0 (mod 4). Because 100 - 0 = 100 = 4·25. 100 is divisible by 4.
- -3 ≡ 4 (mod 7). Because -3 - 4 = -7, divisible by 7.


### Basic properties of congruence


**Theorem.** For integers a, b, c, d and positive integer m:


1. **Reflexive**: a ≡ a (mod m).
2. **Symmetric**: a ≡ b (mod m) → b ≡ a (mod m).
3. **Transitive**: a ≡ b and b ≡ c → a ≡ c (mod m).
4. **Addition**: a ≡ b and c ≡ d → a + c ≡ b + d (mod m).
5. **Multiplication**: a ≡ b and c ≡ d → a·c ≡ b·d (mod m).
6. **Power**: a ≡ b (mod m) → aⁿ ≡ bⁿ (mod m) for n ≥ 0.


**Proofs** are all straightforward. For (5): if m | (a - b) and m | (c - d), then:


`a·c - b·d = a·c - a·d + a·d - b·d = a(c - d) + d(a - b)`


Both terms on the right are divisible by m (using property 1 from Chapter 8). So m | (ac - bd), i.e., ac ≡ bd (mod m). ∎


### The integers modulo m


The set `ℤ/mℤ` (also written `ℤ_m`) consists of **congruence classes** modulo m. Concretely, ℤ/mℤ = {0, 1, 2, …, m-1}, where each element represents all integers congruent to it modulo m.


Arithmetic in ℤ/mℤ:


- Addition: 3 + 4 ≡ 7 ≡ 0 (mod 7). So in ℤ/7ℤ, 3 + 4 = 0.
- Multiplication: 3 · 4 ≡ 12 ≡ 5 (mod 7). So in ℤ/7ℤ, 3 · 4 = 5.


Modular arithmetic is how computers handle fixed-width integers: a 32-bit unsigned integer is effectively an element of ℤ/2³²ℤ. When you compute 4294967295 + 1 in a 32-bit context, you get 0 — the hardware performs addition mod 2³².


## 9.2 Fast Modular Exponentiation


Computing `a^n (mod m)` for large n can seem hard — a² · a · a · … is an n-step computation. But there's a clever algorithm using repeated squaring that takes only O(log n) multiplications.


### Binary exponentiation (revisited)


We saw this algorithm in Chapter 5, Q7, applied to ordinary exponentiation. The same algorithm works mod m:


```
modPow(a, n, m):
  result ← 1
  base ← a mod m
  exp ← n
  while exp > 0:
    if exp is odd:
      result ← (result * base) mod m
    base ← (base * base) mod m
    exp ← exp / 2  (integer division)
  return result
```


### Example: 3¹³ mod 7


13 in binary = 1101. So 13 = 8 + 4 + 1.


`3^13 = 3^8 · 3^4 · 3^1`


Compute incrementally mod 7:


- 3¹ = 3.
- 3² = 9 ≡ 2.
- 3⁴ = (3²)² = 4.
- 3⁸ = (3⁴)² = 16 ≡ 2.
- 3¹³ = 3⁸ · 3⁴ · 3¹ = 2 · 4 · 3 = 24 ≡ 3 (mod 7).


So 3¹³ mod 7 = 3.


### Why fast exponentiation matters


RSA encryption and decryption both compute `x^e (mod N)` for very large exponents e and moduli N (often 2048 bits). Without fast exponentiation, these operations would take 2^2048 multiplications — longer than the age of the universe. With fast exponentiation, they take about 2048 multiplications — milliseconds.


This is why the Euclidean algorithm and fast exponentiation are the two workhorses of applied number theory: both turn "infeasible" problems into "nearly instant" ones.


## 9.3 Fermat's Little Theorem


A beautiful result from 1640 that will be central to RSA.


### Theorem (Fermat's Little Theorem)


If p is a prime and a is an integer with `gcd(a, p) = 1` (i.e., p ∤ a), then:


`a^(p-1) ≡ 1 (mod p)`


Equivalently: for any integer a (whether divisible by p or not), `a^p ≡ a (mod p)`.


**Example.** p = 7, a = 2. Fermat says 2⁶ ≡ 1 (mod 7). Check: 2⁶ = 64 = 9·7 + 1. ✓


### Proof


We give a slick proof using the "permutation of multiples" argument.


**Proof.** Consider the p-1 integers: a, 2a, 3a, …, (p-1)a, all taken mod p.


**Claim 1**: no two of these are congruent mod p. Suppose ia ≡ ja (mod p) with 1 ≤ i, j ≤ p-1. Then p | (i - j)a. Since gcd(a, p) = 1, p | (i - j). But |i - j| &#x3C; p - 1 &#x3C; p, so i - j = 0, i.e., i = j.


**Claim 2**: none of these are ≡ 0 (mod p). ia ≡ 0 (mod p) means p | ia, which (by gcd(a, p) = 1) means p | i. But 1 ≤ i ≤ p-1, so this is impossible.


Combining: {a, 2a, 3a, …, (p-1)a} mod p is a set of p-1 distinct non-zero residues. But there are exactly p-1 non-zero residues mod p, namely {1, 2, …, p-1}. So the two sets are equal (as sets mod p):


`{a, 2a, 3a, …, (p-1)a} ≡ {1, 2, …, p-1} (mod p)`


Multiply all elements of each side:


`a · 2a · 3a · … · (p-1)a ≡ 1 · 2 · 3 · … · (p-1) (mod p)`
`a^(p-1) · (p-1)! ≡ (p-1)! (mod p)`


Since p is prime, gcd((p-1)!, p) = 1 (because p doesn't divide any of 1, 2, …, p-1, hence not their product). So we can cancel (p-1)! from both sides:


`a^(p-1) ≡ 1 (mod p)` ∎


This proof is an early example of a common pattern in group theory: an invertible element induces a **permutation** of the group's elements by multiplication. Modern abstract algebra calls this **Lagrange's theorem**; Fermat's little theorem is a special case.


## 9.4 Euler's Totient Function and Euler's Theorem


Fermat's theorem works for prime moduli. Euler (1763) generalized it to all moduli.


### Definition: Euler's Totient Function


For a positive integer n, Euler's totient function `φ(n)` (some write `ϕ(n)`) is the number of integers in {1, 2, …, n} that are coprime to n.


**Examples.**


- φ(1) = 1 (conventionally — the empty product).
- φ(p) = p - 1 for any prime p (every integer in {1, …, p-1} is coprime to p).
- φ(12) = 4: the integers in {1, …, 12} coprime to 12 are {1, 5, 7, 11}.


### Computing φ for prime powers


**Theorem.** For a prime p and k ≥ 1: `φ(p^k) = p^k - p^(k-1) = p^(k-1)(p - 1)`.


**Proof.** The integers in {1, …, p^k} not coprime to p^k are exactly the multiples of p: p, 2p, 3p, …, p^(k-1) · p. There are p^(k-1) of them. So:


`φ(p^k) = p^k - p^(k-1)` ∎


### Multiplicativity


**Theorem.** If gcd(a, b) = 1, then φ(ab) = φ(a) · φ(b).


(This is called *multiplicativity*. The proof uses the Chinese remainder theorem; we cite it.)


**Example.** φ(12) = φ(4) · φ(3) = 2 · 2 = 4. ✓ (We computed φ(12) = 4 above.)


### Formula using prime factorization


Combining the above:


`φ(p₁^k₁ · p₂^k₂ · … · p_n^k_n) = p₁^(k₁-1)(p₁ - 1) · p₂^(k₂-1)(p₂ - 1) · … · p_n^(k_n-1)(p_n - 1)`


**Example.** φ(72) = φ(2³ · 3²) = (2² · 1) · (3 · 2) = 4 · 6 = 24. So 24 integers in {1, …, 72} are coprime to 72.


### Euler's Theorem


**Theorem.** If gcd(a, n) = 1, then `a^φ(n) ≡ 1 (mod n)`.


For n = p prime, φ(p) = p - 1, so Euler's theorem reduces to Fermat's little theorem.


**Proof (sketch).** Mirror the proof of Fermat. Consider the φ(n) integers in {1, …, n} coprime to n: call them r₁, r₂, …, r_{φ(n)}. Multiply each by a (coprime to n). By an argument analogous to Claim 1 and 2 above, {a·r₁, a·r₂, …, a·r_{φ(n)}} is the same set mod n as {r₁, r₂, …, r_{φ(n)}}. Multiplying all elements of each side and canceling the product gives a^{φ(n)} ≡ 1 (mod n). ∎


### Why Euler's theorem matters for RSA


RSA's decryption relies on this exact theorem. We'll need to compute `a^k (mod n)` and recognize that `a^(φ(n)) ≡ 1`, which lets us simplify the exponent.


## 9.5 Linear Congruences and Modular Inverses


### Solving `ax ≡ b (mod m)`


Let's revisit modular inverses in context. A linear congruence `ax ≡ b (mod m)` has solutions iff `gcd(a, m) | b`. If gcd(a, m) = 1, there is a unique solution mod m, found via the modular inverse:


`x ≡ b · a⁻¹ (mod m)`


where a⁻¹ is found by the extended Euclidean algorithm (Chapter 8).


**Example.** Solve 3x ≡ 7 (mod 11).


First: gcd(3, 11) = 1 (since 11 is prime). So a unique solution exists.


Find 3⁻¹ mod 11. Extended Euclidean: 11 = 3·3 + 2, 3 = 2·1 + 1, 2 = 1·2. So 1 = 3 - 2 = 3 - (11 - 3·3) = 4·3 - 11. So 3⁻¹ ≡ 4 (mod 11).


Solution: x ≡ 7 · 4 = 28 ≡ 6 (mod 11). Check: 3·6 = 18 = 11 + 7 ≡ 7 (mod 11). ✓


### Chinese Remainder Theorem (mention)


If you have a system of congruences with pairwise coprime moduli — like `x ≡ 2 (mod 3), x ≡ 3 (mod 5), x ≡ 2 (mod 7)` — the **Chinese Remainder Theorem** (CRT) tells you there's a unique solution mod the product of moduli. We'll mention it briefly without full proof — the CRT is important for RSA optimization but not essential for understanding RSA itself.


## 9.6 Building RSA


Now we assemble the ingredients.


### The RSA setup


RSA provides a way to:


- **Encrypt** a message using a **public key** (anyone can encrypt).
- **Decrypt** using a **private key** (only the recipient can decrypt).


### Key generation


**Step 1.** Choose two large prime numbers p and q (each 1024 bits or more, giving a 2048-bit modulus). Keep these secret.


**Step 2.** Compute n = p · q. This is the **modulus**. It will be public.


**Step 3.** Compute φ(n) = (p - 1)(q - 1). This is kept secret (along with p, q).


**Step 4.** Choose an integer e with 1 &#x3C; e &#x3C; φ(n) and gcd(e, φ(n)) = 1. This is the **encryption exponent** or **public exponent**. Common choice: e = 65537 = 2¹⁶ + 1 (has a short binary representation, making exponentiation fast; small and fixed value).


**Step 5.** Compute d = e⁻¹ mod φ(n). This is the **decryption exponent** or **private exponent**. Compute with the extended Euclidean algorithm. Keep d secret.


**Public key:** (n, e). Anyone can know this.


**Private key:** d (or (n, d)). Only the recipient knows this. (Also: p, q, φ(n) must stay secret.)


### Encryption


To encrypt message M (an integer with 0 ≤ M &#x3C; n), compute:


`C = M^e mod n`


C is the ciphertext.


### Decryption


To decrypt C, compute:


`M = C^d mod n`


### Why it works


The central theorem:


**Theorem.** For any integer M with 0 ≤ M &#x3C; n, `(M^e)^d ≡ M (mod n)`.


**Proof.** We need to show M^(ed) ≡ M (mod n).


By construction, ed ≡ 1 (mod φ(n)), so ed = 1 + k·φ(n) for some integer k ≥ 0. Therefore:


`M^(ed) = M^(1 + k·φ(n)) = M · (M^φ(n))^k`


**Case 1**: gcd(M, n) = 1. By Euler's theorem, M^φ(n) ≡ 1 (mod n), so:


`M^(ed) ≡ M · 1^k = M (mod n)`


**Case 2**: gcd(M, n) ≠ 1. Since n = pq with p, q distinct primes, gcd(M, n) is either p, q, or n. Since 0 ≤ M &#x3C; n, M = 0 or M is a nonzero multiple of p or q (but not both). Handle this using the Chinese Remainder Theorem: we'll show M^(ed) ≡ M separately modulo p and modulo q, then combine.


Modulo p: either p | M (then M ≡ 0 and M^(ed) ≡ 0 ≡ M), or gcd(M, p) = 1, in which case by Fermat, M^(p-1) ≡ 1 (mod p), so M^((p-1)(q-1)·k) = (M^(p-1))^((q-1)·k) ≡ 1, giving M^(ed) = M · 1^k · something ≡ M.


Modulo q: symmetrically, M^(ed) ≡ M (mod q).


By CRT, M^(ed) ≡ M (mod n). ∎


So decryption is exactly inverse to encryption. ✓


### Worked example with small primes


**Let p = 61, q = 53.** Then:


- n = 61 · 53 = 3233
- φ(n) = 60 · 52 = 3120
- Choose e = 17 (gcd(17, 3120) = 1, since 17 is prime and 17 ∤ 3120).
- Find d = 17⁻¹ mod 3120. Extended Euclidean algorithm (skipping the arithmetic — the answer is d = 2753).


**Public key:** (n, e) = (3233, 17). **Private key:** d = 2753.


**Encrypt message M = 65.** C = 65¹⁷ mod 3233. Using fast exponentiation: we get C = 2790.


**Decrypt C = 2790.** M = 2790²⁷⁵³ mod 3233 = 65. ✓


(These are not secure-sized primes — just illustrative. Real RSA uses primes with 1024 bits or more.)


### Why it's secure (informally)


An attacker who sees (n, e) and C wants to recover M. They would need to compute M = C^d mod n — but they don't know d. To find d, they need φ(n) = (p-1)(q-1) — but they don't know the factorization of n. The only way (as far as anyone knows) to find p and q is to factor n, and no efficient algorithm for that exists for large n.


**A warm-up estimate: how bad is brute-force trial division?** Imagine you try every prime up to $\sqrt{n}$. For a 2048-bit $n$

---

# Chapter 10: Counting — How Many Ways Can That Happen?


> "The art of counting is the art of turning 'obviously a lot' into a number."


Chapter 9 ended with a casual boast: breaking RSA-2048 by brute force would require testing more keys than there are atoms in the observable universe. That claim is a counting claim. It rests on the ability to answer, exactly, the question "how many keys are there?" Not an estimate. An exact count — or at least an exact growth rate — because cryptographic security *requires* that the adversary's search space be rigorously enormous, not vaguely big.


Counting is the gateway to almost everything quantitative in computer science. Probability begins with "how many outcomes are there?" Complexity analysis begins with "how many operations does the algorithm perform?" Cryptography begins with "how many keys could the attacker try?" Machine learning begins with "how many possible configurations does this model have?" A programmer who can count well writes faster code, more secure systems, and more honest performance claims.


This chapter builds the two atomic counting rules — the rule of sum and the rule of product — and shows how almost every counting question you will meet in a computer science career is a carefully composed sequence of those two rules. Chapter 11 will promote the patterns that recur most often (permutations, combinations) into named shortcuts, and Chapter 12 will develop the heavyweight tools for counting with overlap (inclusion-exclusion) and for proving existence (the pigeonhole principle). But every single one of those tools rests on the foundation we lay now.


By the end of this chapter you will not just know how to count — you will have the habit of *decomposing* any counting question into a short sequence of sum-and-product moves, and you will know how to check your work by counting the same thing two different ways.


---


## 10.1 Why Counting Is Worth a Whole Unit


It is tempting to assume counting is easy. After all, a six-year-old can count the apples in a bowl. But computer science counting problems almost always involve numbers too large to count directly — numbers so large that "just list them and count" is mathematically impossible in the lifetime of the universe. Consider three quick examples.


**Example 10.1.1 (Password strength).** A password is exactly 12 characters long, and each character is one of 94 printable ASCII symbols. How many possible passwords are there? You cannot list them — there are $94^{12}$
**Example 10.1.2 (Algorithm analysis).** A recursive algorithm makes two recursive calls on inputs of half the size. How many leaves does the recursion tree have for an input of size $n = 2^{20}$
**Example 10.1.3 (Combinatorial explosion).** A programmer asks "how many ways can I arrange 10 tasks in a build pipeline, respecting certain dependencies?" The raw answer (without dependencies) is $10! = 3{,}628{,}800$
In all three cases, counting is not a game — it is the size of a problem. And the size of a problem determines whether that problem is solvable, secure, or fast. So we start with the atomic rules.


---


## 10.2 The Rule of Sum


The rule of sum answers a question that begins with "or."


### Definition: The Rule of Sum


If a task can be done in one of two disjoint ways — $n_1$
More generally: if a finite set $S$
$|S| = |A_1| + |A_2| + \cdots + |A_k|.$ — roughly $2^{1024}$

---

# Chapter 11: Permutations, Combinations, and the Binomial Theorem


> "Count what must be counted. Then count it again, in a different way. If the two answers disagree, something interesting is happening."


Chapter 10 gave us two rules — sum and product — and four sampling scenarios. The scenarios themselves were stated, but two of the four formulas were left unproved: the number of $k$
The payoff is enormous. **Permutations** and **combinations** appear on every page of probability, every running-time analysis of a divide-and-conquer algorithm, every discussion of coding theory or information theory. The **binomial theorem** — which generalizes the familiar $(a+b)^2 = a^2 + 2ab + b^2$
This chapter is heavy on identities, but we will not simply list them. We will derive each one twice: once algebraically (manipulating factorials) and once combinatorially (counting the same set two ways, a practice we started in Chapter 10 Section 10.7). The reason: algebraic proofs convince us the identity is *true*; combinatorial proofs convince us the identity is *meaningful*. For computer scientists, meaning is often more important than truth — because meaning tells us what the identity is counting in our algorithms.


---


## 11.1 Permutations


Permutations are the most fundamental "order matters" count.


### Definition: Permutation


A **permutation** of $n$
$n! = n \cdot (n-1) \cdot (n-2) \cdots 3 \cdot 2 \cdot 1.$In this chapter[01Permutations](#s1)[02Combinations](#s2)[03Pascal's Triangle and Pascal's Identity](#s3)[04The Binomial Theorem](#s4)[05Multisets and Stars and Bars](#s5)[06Combinatorial Proof Examples](#s6)[07Algorithm Connections](#s7)[08Exercises](#s8)[09Chapter Summary](#s9)*Iris Linden

Chat about this chapter →

---

# Chapter 12: Advanced Counting — Inclusion-Exclusion and the Pigeonhole Principle


> "To count things that overlap, subtract the overlap. To prove two things must collide, count the rooms and the pigeons."


Chapter 10 taught two atomic rules of counting and insisted that the rule of sum requires **disjoint** cases. Chapter 11 built permutations, combinations, and the binomial theorem on top of those rules. But real counting problems often feature overlap — a user can follow multiple pages, an algorithm can trigger multiple error conditions, a random string can contain several patterns. When cases overlap, naive addition overcounts. We need a tool that systematically tracks the overlap and corrects for it. That tool is the **principle of inclusion-exclusion** (often abbreviated **PIE**), and it is one of the most useful counting techniques in discrete mathematics.


The second half of this chapter introduces a counterweight: the **pigeonhole principle**. It is the simplest "big theorem" in all of combinatorics — so simple that it sounds trivial — yet it unlocks non-obvious proofs of existence in number theory, graph theory, and distributed systems. We will see how a principle that basically says "if you put 4 items into 3 boxes, some box has ≥ 2 items" can prove that any 7 people at a party contain a group of at least 3 mutual friends or 3 mutual strangers (a Ramsey-theoretic result).


Together, inclusion-exclusion and pigeonhole round out your counting toolkit. By the end of this chapter you'll have the tools to handle problems that resist decomposition into disjoint cases, and you'll be able to prove existence results that seem surprising because they hold regardless of the specific configuration.


---


## 12.1 Inclusion-Exclusion for Two Sets


Start with the simplest case.


### Theorem: Inclusion-Exclusion for Two Sets


For any finite sets $A$
$|A \cup B| = |A| + |B| - |A \cap B|.$i∑∣Ai∣−i&#x3C;j∑∣Ai∩Aj∣+i&#x3C;j&#x3C;k∑∣Ai∩Aj∩Ak∣−⋯+(−1)n+1∣A1∩A2∩⋯∩An∣.

---

# Chapter 13: Recursion and Recurrence Relations


> "A recursive definition is a promise: tell me how to solve the base case, and I'll show you how to handle everything else — by calling on a slightly smaller version of myself."


Recursion is the first truly self-referential idea in this book. Every earlier definition we made was **static**: sets are collections, functions are rules, binomial coefficients are counts. Recursion introduces a new kind of definition where an object is defined *in terms of itself*, with a base case to ground the recursion and a recursive step to handle everything else. The result is enormously powerful. Trees, balanced parentheses, arithmetic expressions, linked data structures, divide-and-conquer algorithms — all are most naturally described recursively. And once you have a recursive description, **induction** (Chapter 5) becomes the natural proof technique.


The bridge between a recursive definition and a concrete quantitative statement is a **recurrence relation**: an equation that expresses a sequence's value at index $n$
This chapter teaches the setup. Chapter 14 teaches the solution. The two chapters together give you the standard toolkit for analyzing recursive algorithms — a toolkit that you will use in every algorithms, systems, or ML course you take from here on.


---


## 13.1 Recursive Definitions


A **recursive definition** of a sequence or structure has two parts:


1. A **base case** (or cases) that directly specifies the value(s) for one or more small inputs.
2. A **recursive step** that specifies the value for a larger input in terms of smaller inputs.


The structure mirrors mathematical induction: the base case is where the induction "starts," and the recursive step is the engine that propagates to all larger values.


### Example 13.1.1 (The factorial function)


$n! = \begin{cases} 1 &#x26; \text{if } n = 0, \\ n \cdot (n-1)! &#x26; \text{if } n \ge 1. \end{cases}$

---

# Chapter 14: Solving Recurrences — Characteristic Equations and the Master Theorem


> "Give me a recurrence, and I'll give you a running time — in two lines."


Chapter 13 set up recurrences. Chapter 14 solves them. The goal of this chapter is to equip you with two systematic techniques: the **characteristic equation method** for linear homogeneous recurrences (and a small extension for non-homogeneous ones), and the **Master theorem** for divide-and-conquer recurrences. With these tools, algorithm-running-time analysis becomes a one-page exercise rather than a battle.


We will also introduce **Big-O notation** and its cousins ($\Theta$
This is a technical chapter, but the payoff is immense. After it, every algorithmic recurrence you meet — in this book, in your algorithms course, in your first systems job — will fall in seconds.


---


## 14.1 Big-O, Big-Theta, Big-Omega


Before we solve recurrences, let us nail down the notation.


### Definition: Big-O, Big-Theta, Big-Omega


Let $f, g: \mathbb{N} \to \mathbb{R}_{\ge 0}$


### Example 14.1.1


### Example 14.1.2 (Usage)


When we say "Mergesort runs in $O(n \log n)$
### Why $\Theta$
We use $O$
### Common Misconception


> "Big-O is just about the leading term."


Approximately, yes — but the formal definition is in terms of constants $c, n_0$

---


## 14.2 The Unwinding (Recursion-Tree) Method


The simplest way to solve a recurrence is to unwind it explicitly. This rarely gives the cleanest solution, but it gives intuition and often works for simple cases.


### Example 14.2.1 (First-order linear, constant coefficient)


Recurrence: $a_n = 2 a_{n-1} + 1$
Unwind:


$a_n = 2 a_{n-1} + 1 = 2(2 a_{n-2} + 1) + 1 = 4 a_{n-2} + 2 + 1 = 8 a_{n-3} + 4 + 2 + 1 = \cdots$

---

# Chapter 15: Relations — Connecting Elements of Sets


> "A relation doesn't say what a thing *is*; it says what that thing *stands with respect to* something else. Friendship, divisibility, equality, 'less than' — all are relations."


Chapter 7 introduced **functions** — a special kind of association between elements where each input has exactly one output. Relations are the more general structure: an association between elements where an input may stand in association with zero, one, or many outputs. "Is a friend of," "is divisible by," "is less than," "is a subset of" — these are all relations, not functions.


Relations are the structural skeleton of much of computer science. A database's "foreign key" is a relation between rows in different tables. A program's "depends on" graph is a relation between modules. A social network is a graph, which is a relation between users. A partial order — the next chapter's topic — is a relation with extra structure. Chapter 17 will see relations become graphs.


This chapter teaches us to classify relations by their properties — reflexivity, symmetry, antisymmetry, transitivity — and to combine relations (composition, transitive closure). We'll see how equivalence relations partition sets, and how relations encode database schemas. The abstract-looking definitions of the next few pages are the mathematical foundation of the data structures you use every day.


---


## 15.1 Binary Relations


The simplest kind of relation involves two elements.


### Definition: Binary Relation


A **binary relation** $R$
When $A = B$
### Example 15.1.1 (The "less than" relation)


On $A = \{1, 2, 3\}$
$R = \{(1, 2), (1, 3), (2, 3)\}.$← PreviousSolving Recurrences — Characteristic Equations and the Master TheoremNext →Partial Orders, Lattices, and Hasse Diagrams•*Next chapter zooms in on a special kind of relation — partial orders, the mathematical skeleton behind scheduling, build systems, version control, and type systems.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: Partial Orders, Lattices, and Hasse Diagrams


> "Not every pair of things is comparable. In a build graph, 'compile A' is neither before nor after 'compile B' if they don't share dependencies. A partial order admits that reality."


The $\le$
This chapter studies **partial orders**, which sit between equivalence relations (reflexive, symmetric, transitive) and total orders (where every pair is comparable). Partial orders are reflexive, antisymmetric, and transitive. They model:


- **Scheduling and build systems.** "Target X depends on target Y" — a partial order on build targets. Make, Bazel, Gradle all compute topological sorts of this order.
- **Version control.** "Commit A is an ancestor of commit B" — a partial order on commits. Git's merge and rebase logic operates on this order.
- **Type systems.** "Type S is a subtype of type T" — a partial order on types. Java's type checker uses this to determine assignment compatibility.
- **Subset lattices.** Subset of a set — a partial order that has more structure (a **lattice**).


By the end of this chapter you'll read and construct Hasse diagrams, know how to identify maximal/minimal/greatest/least elements, understand what makes a partial order a lattice, and be able to topologically sort — a trick you'll use in almost every system you build.


---


## 16.1 Partial Orders


### Definition: Partial Order


A **partial order** on a set $P$


A set $P$
If additionally every two elements are comparable — that is, for all $a, b \in P$
### Example 16.1.1


- $(\mathbb{Z}, \le)$
$(\mathbb{Z}_+, \mid)$
$(\mathcal{P}(A), \subseteq)$
On a string alphabet, the "is prefix of" relation is a partial order: "foo" is a prefix of "foobar" but not of "foobaz."


### Example 16.1.2 (Task dependencies)


Let $T$
- $\text{compile} \preceq \text{link}$
$\text{compile} \preceq \text{test}$
$\text{link} \preceq \text{package}$
$\text{test} \preceq \text{package}$
$\text{package} \preceq \text{deploy}$
Plus the reflexive self-loops.


By transitivity: $\text{compile} \preceq \text{package}$
### Example 16.1.3 (FriendsConnect post thread — Thread A)


On a post comment thread, let $\preceq$

---


## 16.2 Hasse Diagrams


Drawing the full directed graph of a partial order is cluttered — every transitive edge, every reflexive self-loop appears. The **Hasse diagram** is a cleaner visualization.


### Constructing a Hasse Diagram


1. Draw vertices for each element, with "larger" elements (in the $\preceq$
Omit self-loops (they're implicit from reflexivity).


We call such edges **covering relations**: $b$
### Example 16.2.1 (Divisibility on $\{1, 2, 3, 4, 6, 12\}$
Covering relations:


- 1 is covered by 2, 3 (these are the smallest multiples of 1 beyond 1 itself).
- 2 is covered by 4, 6.
- 3 is covered by 6.
- 4 is covered by 12.
- 6 is covered by 12.


Hasse diagram (described verbally): at the bottom, vertex 1. Above it and to the left, vertex 2; above and to the right, vertex 3. Edges: 1–2, 1–3. Above 2: vertex 4 (to the left); above 2 and 3 both: vertex 6. Edges: 2–4, 2–6, 3–6. At the top, vertex 12. Edges: 4–12, 6–12.


Note what's missing: no direct edge from 1 to 4 (transitivity gets us there via 2), no edge 1–6, no edge 1–12, no edge 2–12, etc.


### Example 16.2.2 (Subset lattice on $\{a, b, c\}$
$\mathcal{P}(\{a, b, c\})$


Total vertices: 8. Covering edges: 12 (the edges of a cube).


---


## 16.3 Distinguished Elements


In a poset, certain elements are structurally special.


### Definition: Maximal and Minimal


Let $(P, \preceq)$


Note: a poset can have multiple maximals and minimals. In the divisibility poset on $\{1, 2, 3, 4, 6, 12\}$
### Definition: Greatest and Least


Greatest and least are stronger than maximal and minimal. A greatest element, if it exists, is unique and also maximal. But a maximal element may not be greatest (if other elements are incomparable to it).


### Example 16.3.1


Poset $\{\{a\}, \{b\}, \{a, b\}\}$


Poset $\{2, 3, 4, 6\}$
- Maximal: 4 and 6.
- Minimal: 2 and 3.
- No greatest, no least.


### Definition: Upper and Lower Bounds, Supremum and Infimum


Let $S \subseteq P$


For two elements $a, b$
### Example 16.3.2 (Divisibility)


On $\mathbb{Z}_+$


For example, $6 \vee 8 = 24, 6 \wedge 8 = 2$
### Example 16.3.3 (Subsets)


On $(\mathcal{P}(A), \subseteq)$


So for subsets, meet is intersection and join is union. This is the reason set-theoretic notation ($\cap, \cup$

---


## 16.4 Lattices


### Why we want every pair to have a join


The previous section showed that in a general poset, a pair of elements may or may not have an upper bound, and if they do, the bound may or may not be unique. That's a nuisance when you want to *compute* something — "find the common ancestor" or "find the combined version" — because you can't know in advance whether the answer exists.


Here's a concrete example every developer has lived through: **Git's merge-base.** When you run `git merge feature-branch` into `main`, Git first asks: "What is the most recent common ancestor of these two commits?" That ancestor is the starting point for the three-way merge. Commits in Git form a partial order (ancestor-of), and the merge-base is the **greatest lower bound** of the two branch tips — the *meet* of the two commits in the poset of commits.


But a poset's greatest lower bound isn't always unique. In a so-called **criss-cross merge** — where two branches each merge the other, creating two separate commits that are both common ancestors of each tip, with neither dominating the other — the greatest-lower-bound fails to exist, and Git falls back on one of several heuristics (usually a "recursive" merge strategy that merges the two candidate ancestors first). This is not a Git bug; it is the inevitable consequence of working in a general poset rather than a lattice.


A poset where **every pair of elements has both a meet and a join** dodges this whole category of edge case. Such a poset is called a **lattice**, and the algebraic guarantee — "pairwise meets and joins always exist" — is exactly what lets you build clean algorithms like "supremum of a set of versions" or "minimum subtype of a pair of types." Lattices show up wherever a clean "combine" operation is needed: version control (when it's possible), type systems (subtype lattices), database query planners (selectivity lattices), and — historically — Boolean algebra (Chapter 21's coming backbone).


With the motivation in place, the formal definition is one sentence.


### Definition: Lattice


A **lattice** is a poset $(L, \preceq)$


### Example 16.4.1 (Familiar lattices)


### Example 16.4.2 (Not a lattice)


Consider the poset $\{1, 2, 3, 4\}$
Now remove the top: consider just $\{1, 2, 3\}$
### Lattice Axioms


The meet and join operations of a lattice satisfy:


These axioms can alternatively *define* a lattice, by taking $\vee$
### Example 16.4.3 (Boolean lattice)


$(\mathcal{P}(A), \subseteq)$

---


## 16.5 Chains and Antichains


Two useful concepts in posets.


### Definition: Chain and Antichain


- A **chain** in a poset is a subset in which every pair is comparable. (A totally ordered subset.)
- An **antichain** is a subset in which no two distinct elements are comparable.


### Example 16.5.1


In the divisibility poset on $\{1, 2, 3, 4, 6, 12\}$


### Theorem: Dilworth's Theorem (Statement Only)


In any finite poset, the maximum size of an antichain equals the minimum number of chains needed to cover the poset. (A consequence relates to scheduling: this number equals the minimum number of "machines" needed to process a partially-ordered set of jobs, one chain per machine.)


Dilworth's theorem is beautiful and non-trivially proved (via König's theorem on bipartite matching, which is a Chapter 17 topic). We will not prove it here but mention it as a landmark result in combinatorics.


---


## 16.6 Topological Sorting


One of the most practical uses of partial orders.


### Definition: Topological Sort


A **topological sort** of a finite poset $(P, \preceq)$
Equivalently: a total order extending the partial order.


### Why It Exists


### Theorem: Topological Sort Exists for Every Finite Poset


Every finite poset has at least one topological sort.


**Proof sketch (by induction on $|P|$ Base: $|P| = 1$
Inductive step: assume every poset of size $&#x3C; n$
### The Standard Algorithm


```
topological_sort(P):
    result = []
    while P is non-empty:
        pick any minimal element m of P
        append m to result
        remove m from P
    return result
```


Running time: $\Theta(|P| + |E|)$
### Example 16.6.1 (Build order — Thread A)


Given the FriendsConnect build dependencies from Example 16.1.2, a valid topological sort:


$\text{compile}, \text{link}, \text{test}, \text{package}, \text{deploy}.$← PreviousRelations — Connecting Elements of SetsNext →Graph Theory — Modeling the Connected World•*Once you've got topological sort in hand, you can read the logic behind Make, Bazel, and Git. Next chapter we step into the full world of graph theory.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 17: Graph Theory — Modeling the Connected World


> "Take a set of things. Draw lines between some of them. You have just constructed the structure that underlies the Internet, the brain, every map, every circuit, every social network."


If there's a "most applied" area of discrete math, graph theory is it. The road system is a graph. The Internet is a graph. Your brain is a graph of neurons. A PERT chart is a graph. A build-dependency DAG is a graph. FriendsConnect is a graph. Computing, operations research, neuroscience, linguistics — all lean heavily on graph theory.


This chapter defines graphs formally, introduces the vocabulary (degree, path, cycle, connectivity, planarity, coloring), and states some landmark theorems (Euler, the four-color theorem). Chapter 18 will turn to algorithms — BFS, DFS, Dijkstra. Chapter 19 will specialize to trees. Chapter 20 will add weights and optimize. Together, Chapters 17–20 form the heart of the book's applied content.


The tone of this chapter is intentionally more descriptive than the number-theory or counting chapters. Graphs are visual objects, and many proofs are easiest to see once the picture is clear. We will describe diagrams verbally (since we have no graphics), but you should sketch as you read.


---


## 17.1 Graphs: The Basic Definitions


### Definition: Graph


A **graph** $G$


If edges are ordered pairs $(u, v)$
By default, "graph" in this chapter means undirected; when we mean directed, we'll say so.


We typically draw vertices as dots and edges as line segments (for undirected) or arrows (for directed).


### Example 17.1.1


Let $V = \{1, 2, 3, 4\}$
### Example 17.1.2 (FriendsConnect — Thread A)


FriendsConnect is naturally a graph: vertices are users, edges are friendships. We've used this relation before; now we formalize its graph structure.


### Definition: Variants


- A **multigraph** allows multiple edges between the same pair of vertices (distinct edges with the same endpoints).
- A graph has **loops** if it allows edges $\{v, v\}$
A **simple graph** has no multi-edges and no loops.


Unless otherwise stated, our graphs are simple.


### Definition: Weighted Graph


A **weighted graph** has a function $w: E \to \mathbb{R}$
### Representations in Memory


1. **Adjacency matrix:** An $n \times n$
2. **Adjacency list:** Each vertex has a list of its neighbors. Size: $\Theta(n + m)$


For sparse graphs ($m \ll n^2$

---


## 17.2 Degree and the Handshake Lemma


### Definition: Degree


The **degree** $\deg(v)$
### Theorem: Handshake Lemma


For any undirected graph $G = (V, E)$
$\sum_{v \in V} \deg(v) = 2 |E|.$← PreviousPartial Orders, Lattices, and Hasse DiagramsNext →Graph Algorithms — Searching and Shortest Paths•*The static vocabulary is in place — next chapter we set graphs in motion with the BFS, DFS, and Dijkstra trio.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: Graph Algorithms — Searching and Shortest Paths


> "Give me a graph and a start vertex, and I'll tell you what's reachable, how to get there, and how far. The three classic algorithms — BFS, DFS, and Dijkstra — do nothing more than organize your curiosity."


Chapter 17 gave us static graph concepts. Now we set them in motion. This chapter studies three foundational graph algorithms:


- **BFS (Breadth-First Search):** layer-by-layer exploration; yields shortest paths in unweighted graphs.
- **DFS (Depth-First Search):** go deep before going wide; yields cycle detection, topological sort, and strongly connected components.
- **Dijkstra's algorithm:** shortest paths in graphs with non-negative edge weights.


These three algorithms, together with a few supporting data structures (queue, stack, priority queue), solve the vast majority of graph problems you will encounter in practice. We will prove correctness carefully — this is **Thread B's richest chapter**, where the induction techniques of Chapter 5 pay off in rigorous algorithm proofs.


---


## 18.1 Breadth-First Search (BFS)


### Motivation


You want to know, in an unweighted graph, the minimum number of edges to traverse from a source vertex $s$
### The Algorithm


```
BFS(G, s):
    for each vertex v: dist[v] = infinity
    dist[s] = 0
    Q = empty queue
    enqueue s in Q
    while Q is non-empty:
        u = dequeue Q
        for each neighbor v of u:
            if dist[v] == infinity:
                dist[v] = dist[u] + 1
                enqueue v in Q
    return dist
```


The key insight: BFS processes vertices in order of increasing distance from $s$
### Example 18.1.1 (FriendsConnect — Thread A)


Thread A check-in. BFS on FriendsConnect, starting from user Alice:


- Layer 0 (distance 0): {Alice}.
- Layer 1 (distance 1): Alice's direct friends.
- Layer 2 (distance 2): friends-of-friends (minus those already known).
- Layer 3: third-degree connections, etc.


The "six degrees of separation" observation is a statement about BFS: starting from any user, Layer 6 typically contains most of the network.


### Running Time


BFS visits each vertex once and examines each edge once (from each of its two endpoints). Total work: $\Theta(V + E)$
### Theorem: BFS Correctness


For an unweighted graph $G$
**Proof by induction on the shortest-path distance $d$


*Claim:* After BFS runs, `dist[v] = d` iff the shortest path from $s$
*Base ($d = 0$ Only $s$
*Inductive step:* Assume for all $u$
When $u$
Moreover, no vertex gets a distance *smaller* than its shortest-path distance, since `dist[v] = dist[u] + 1` with $u$
### The BFS Layer Invariant


At any point during BFS execution, the queue contains vertices of (distance $d$

---


## 18.2 Depth-First Search (DFS)


### Motivation


Where BFS explores breadth-first (layer by layer), DFS goes as deep as possible before backtracking. DFS is the algorithm behind recursion on graphs — most naturally written recursively.


### The Algorithm


```
DFS(G):
    for each vertex v: color[v] = white
    time = 0
    for each vertex v:
        if color[v] == white:
            DFS_visit(v)

DFS_visit(u):
    time = time + 1; discovery[u] = time
    color[u] = gray
    for each neighbor v of u:
        if color[v] == white:
            parent[v] = u
            DFS_visit(v)
    color[u] = black
    time = time + 1; finish[u] = time
```


- White: undiscovered.
- Gray: discovered, DFS still processing its subtree.
- Black: fully processed.


Discovery and finish times help classify edges and support applications.


### DFS Edge Classification


During DFS on a directed graph, every edge $(u, v)$


Undirected graphs have only tree and back edges (modulo directional interpretation).


### Application: Cycle Detection


A directed graph has a cycle iff DFS discovers a back edge.


**Proof.** A back edge $(u, v)$
Conversely, if there's a cycle $v_0 \to v_1 \to \cdots \to v_k = v_0$
**Corollary:** A directed graph is a DAG iff DFS discovers no back edges.


### Application: Topological Sort


We promised in Chapter 16 a linear-time topological sort. Here it is:


```
topological_sort(G):
    run DFS on G
    output vertices in reverse order of finish time
```


### Theorem: DFS-Based Topological Sort


For any DAG, listing vertices in decreasing order of DFS finish time gives a valid topological ordering.


**Proof.** We must show: if $(u, v)$
Consider $(u, v)$


In all admissible cases, $\text{finish}(u) > \text{finish}(v)$
### Running Time


$\Theta(V + E)$
### Example 18.2.1 (Build system)


A build system's dependency DAG runs DFS-based topological sort in a single pass over the dependency graph. For a 1000-target project with 5000 dependencies, topological sort runs in $\Theta(6000) \approx 6{,}000$

---


## 18.3 BFS vs DFS: When to Use Which


| Problem | BFS | DFS |
|---|---|---|
| Shortest path (unweighted) | ✓ | — |
| Cycle detection | possible but awkward | ✓ natural |
| Topological sort | awkward (needs in-degree tracking) | ✓ natural (finish-order) |
| Strongly connected components | — | ✓ (Kosaraju's, Tarjan's) |
| Web crawling, puzzle search | ✓ typically | — |
| Bipartiteness testing | ✓ (2-color layers) | also possible |
| Connectivity / component labeling | either | either |


Rule of thumb:


- "Shortest distance" or "fewest steps": BFS.
- "Is there a cycle?" or "Process in dependency order": DFS.
- "Visit everything reachable": either works.


---


## 18.4 Dijkstra's Algorithm: Weighted Shortest Paths


### From BFS to Dijkstra: what breaks when edges have weights?


Pause before looking at Dijkstra. BFS solved the unweighted shortest-path problem by processing vertices in waves: distance 1, then distance 2, then distance 3, each wave completed before the next begins. The structural reason it works is that the FIFO queue automatically pops vertices in order of their **hop count**, which in an unweighted graph equals their distance.


Now give every edge a weight — say travel time in minutes — and ask for the shortest-time path. Try running BFS unchanged. What goes wrong?


The FIFO queue still pops vertices in order of hop count, not in order of accumulated weight. So BFS might "finalize" a vertex u after 2 hops for a total weight of 20 minutes, without realizing there's a 5-hop path to u totaling 12 minutes. BFS doesn't notice because it's only counting hops.


So what's the minimal fix? We want a queue that pops vertices in order of **accumulated edge weight**, not hop count. That is exactly a **priority queue** (min-heap) keyed by current best-known distance. Swap FIFO queue → priority queue, and almost everything else stays the same. That substitution is Dijkstra's algorithm:


- BFS: FIFO queue, pop by insertion order, all edges contribute 1 to distance.
- Dijkstra: priority queue, pop by min-distance, each edge contributes its weight.


One subtle consequence of the swap: in BFS, a vertex's distance is *fixed* the moment it's enqueued (because all later arrivals via other paths have at least as many hops). In Dijkstra, a vertex's distance can be *improved* multiple times before it's finally extracted from the PQ — so we need a "relax" step that checks whether a newly discovered path is shorter than the best known one. We call this operation **edge relaxation**.


With this lens, Dijkstra isn't a "new algorithm"; it's BFS running on a queue that respects weights. Let's now state it precisely.


### The Algorithm


```
Dijkstra(G, s):
    for each vertex v: dist[v] = infinity
    dist[s] = 0
    PQ = priority queue of (dist[v], v) for all v
    while PQ is non-empty:
        (d, u) = extract min from PQ
        for each neighbor v of u with edge weight w(u,v):
            if dist[u] + w(u,v) &#x3C; dist[v]:
                dist[v] = dist[u] + w(u,v)
                decrease-key(PQ, v, dist[v])
    return dist
```


### Theorem: Dijkstra Correctness


For a graph $G$
**Proof by induction on the order of vertex extraction from the priority queue.**


*Invariant:* When a vertex $u$
*Base:* The first extraction is $s$
*Inductive step:* Suppose the invariant holds for all vertices extracted before $u$
Consider a shortest path $P$


So $\text{dist}[y]$
But we extracted $u$
Since $\text{dist}[u]$
By induction, the invariant holds for all extractions. ∎


### The Crucial Assumption: Non-Negative Weights


If weights can be negative, Dijkstra fails. **Counter-example.** Vertices $s, a, b$
Trace Dijkstra from $s$
The underlying assumption Dijkstra relies on is this: once a vertex $u$
For graphs with negative weights (but no negative cycles), use **Bellman-Ford** ($\Theta(VE)$
### Running Time


With a binary heap priority queue: $\Theta((V + E) \log V)$
### Example 18.4.1 (Network routing)


Internet routing protocols (like OSPF) use link-state algorithms that essentially run Dijkstra on a weighted graph where vertices are routers and edges are links, with weights set by administrator preferences (latency, cost, reliability).


Dijkstra's algorithm underpins every GPS navigation system and every maps app — the running time is low enough that real-time re-routing is feasible.


### Example 18.4.2 (FriendsConnect "relevance distance" — Thread A)


FriendsConnect could compute "social distance" between users by Dijkstra on a weighted friendship graph, where edge weights are inverse-interaction-frequency (low weight for close friends, high weight for acquaintances). Paths with low total weight are "socially close." This is the mathematical basis for friend suggestions based on "common ground."


---


## 18.5 Cycle Detection in Directed Graphs


Combining Chapter 17's concepts with DFS:


```
has_cycle(G):             # G is directed
    run DFS
    if any edge is a back edge: return true
    return false
```


This runs in $\Theta(V + E)$
### Detecting Cycles in Undirected Graphs


In undirected graphs, every non-tree edge is technically a "back edge" (there are no forward or cross edges in DFS on undirected graphs). So:


```
undirected_cycle(G):
    run DFS keeping track of parent
    for each tree edge (u, v): OK
    for each non-tree edge (u, v): if v != parent(u): return true (cycle found)
    return false
```


The subtlety: the edge to the DFS parent is a "tree edge" — we don't want to count it as a cycle.


---


## 18.6 Strongly Connected Components (SCCs)


### Definition: Strongly Connected Component


In a directed graph, a **strongly connected component** (SCC) is a maximal subset of vertices such that every pair is mutually reachable by directed paths.


### Kosaraju's Algorithm (Sketch)


```
Kosaraju(G):
    run DFS on G, recording finish times
    compute G^T (reverse all edge directions)
    run DFS on G^T, choosing vertices in decreasing order of finish time
    each DFS tree in the second pass is an SCC
```


Running time: $\Theta(V + E)$
The correctness proof (omitted) relies on a subtle observation: after the first DFS, the vertex with the highest finish time belongs to a "source SCC" in the DAG of SCCs. Reversing edges turns it into a "sink SCC," so DFS from it traces exactly that one SCC.


### Applications


- **Web page clusters.** SCCs of the web's link graph identify thematic clusters where pages mutually link.
- **Social network communities.** SCCs of Twitter's follow graph identify tight-knit follower circles.
- **Package dependency.** Before topological sort, collapse SCCs. If any SCC has size ≥ 2, there's a cyclic dependency — fatal for build systems.


### Example 18.6.1 (FriendsConnect follow graph — Thread A)


If FriendsConnect had a one-way "follow" relation (not symmetric like friendship), SCCs would identify groups where members mutually follow each other — "tight" community clusters. The global follow graph often has one giant SCC (the main social core) plus many small SCCs (fringe communities).


---


## 18.7 A Deeper BFS Application: Bipartite Testing


### Definition: Bipartite Graph


A graph $G = (V, E)$
Equivalently, $G$
### BFS-Based Testing


BFS can test bipartiteness: color the root with color 0, color layers alternately 0 and 1. The graph is bipartite iff no edge connects two vertices of the same layer.


```
is_bipartite(G):
    for each unvisited vertex s:
        BFS from s, assigning color = (layer number) mod 2
        if any edge connects two vertices of the same color: return false
    return true
```


Running time: $\Theta(V + E)$
### Applications


- **Job assignment.** Workers on one side, jobs on the other; edges represent "worker can do this job."
- **Two-colorable maps.** Bipartite iff chromatic number $\le 2$
**Relationship networks.** "X buys from Y" is bipartite if X's are customers and Y's are sellers.


---


### Common Misconception


Graph-search algorithms look deceptively simple, and that simplicity hides three persistent misconceptions:


**Misconception 1: "BFS finds the shortest path in any graph."**


BFS finds the shortest path only in **unweighted** graphs (or equivalently, graphs where every edge has weight 1). Counterexample: three vertices $A, B, C$
**Misconception 2: "DFS's visit order is uniquely determined by the graph."**


No. DFS visits neighbors in whatever order your adjacency-list data structure happens to store them. If the adjacency list for vertex A is [B, C, D], DFS visits B's subtree first; if the list is [D, C, B], DFS visits D's subtree first. The set of discovered vertices is the same, but start-times, finish-times, tree edges, and even which edges are classified as "back" vs "cross" can all change. This matters: Kosaraju's SCC algorithm depends on a *specific* DFS finish-time order, and topological sort produces different (but all valid) orderings depending on adjacency-list order. Any statement of the form "DFS will visit X before Y" must cite a specific adjacency-list layout.


**Misconception 3: "Dijkstra works fine on graphs with negative edges — you just need to be more careful."**


Dijkstra is fundamentally broken on graphs with negative edges, and no amount of care saves it. To see *exactly why*, it helps to pinpoint the one line of the correctness proof that fails.


Look back at §18.4's inductive argument. The central claim was:


> **(★) When a vertex $u$


The proof of (★) reasons as follows: any path from $s$
**The last step — "everything beyond $y$ If edges can be negative, a later path may detour through a negative edge and arrive with lower total weight, contradicting the "at most" bound the proof needed.


Concrete break: vertices $s, a, b$
For negative edges (no negative *cycles*), use **Bellman-Ford**; for negative cycles, no finite shortest path exists (you can loop around indefinitely, decreasing weight each time) and Bellman-Ford detects this and reports "undefined."


---


## 18.8 Exercises


### Concept Check


**Q1.** In the graph with vertices $\{1, 2, 3, 4, 5\}$
HintTrace BFS layer by layer.
**Answer:** Layer 0: {1}. Layer 1: {2, 3}. Layer 2: {4}. Layer 3: {5}. Distances: $\text{dist}(1) = 0, \text{dist}(2) = 1, \text{dist}(3) = 1, \text{dist}(4) = 2, \text{dist}(5) = 3$

---


**Q2.** What's the time complexity of BFS with adjacency lists? With adjacency matrices?


**Answer:** Lists: $\Theta(V + E)$

---


**Q3.** True or false: Dijkstra's algorithm always finds shortest paths correctly.


**Answer:** False. Dijkstra requires non-negative edge weights. With negative weights, use Bellman-Ford.


---


**Q4.** Explain how to use DFS to detect a cycle in a directed graph.


**Answer:** Run DFS. Color vertices white/gray/black. If a gray-to-gray edge is encountered (a back edge), there's a cycle.


---


### Application Problems


**Q5.** FriendsConnect (Thread A). Starting from user Alice, BFS reveals 150 users in Layer 1, 15000 in Layer 2, 350000 in Layer 3. What's the average friend count at distance 1? Use the total network size to estimate the six-degrees property.


HintLayer 1 is Alice's direct friends; the 150 count the degree of Alice, approximately.
**Answer:** Alice has 150 direct friends (average degree estimate). Layer 2's 15,000 means each Layer 1 friend has average ~100 additional connections (after subtracting Alice and overlaps). Layer 3 at 350,000 suggests we reach much of a medium-sized network within 3 hops. For a 10M-user network, by Layer 4 or 5, most users would be reachable — consistent with the six-degrees observation.


---


**Q6.** Given a directed graph with edges A→B, A→C, B→D, C→D, D→E, and a separate component F→G, perform DFS starting at A. List tree edges and any back/forward/cross edges.


**Answer:** Starting at A: DFS visits A, then say B (first neighbor). From B, visits D. From D, visits E. Backtrack to D (finish E), backtrack to B (finish D), backtrack to A (finish B). From A, visit C. From C, D is black — this is a **forward edge** (D is a descendant of A in the DFS tree, specifically via B). Back to A; A finishes.


Then a new DFS from F visits F and G.


Tree edges: A→B, B→D, D→E, A→C, F→G. Forward edge: C→D. No back or cross edges.


Since no back edges, no cycle — this is a DAG.


---


**Q7.** Run Dijkstra on the graph with vertices $\{s, a, b, c, t\}$
**Answer:** Initialize dist[s] = 0, others ∞.


Extract s (dist 0). Relax: dist[a] = 2, dist[b] = 5.


Extract a (dist 2). Relax: dist[b] = min(5, 2+1) = 3; dist[c] = 2 + 3 = 5.


Extract b (dist 3). Relax: dist[c] = min(5, 3+1) = 4; dist[t] = 3 + 7 = 10.


Extract c (dist 4). Relax: dist[t] = min(10, 4+2) = 6.


Extract t (dist 6). Done.


Shortest distances from s: a=2, b=3, c=4, t=6.


---


**Q8.** A project has 7 tasks with dependencies: T1→T2, T1→T3, T2→T4, T3→T4, T3→T5, T4→T6, T5→T6, T6→T7. Find a valid topological order.


**Answer:** Reverse DFS finish time gives one valid sort. Starting from T1 and going greedy: T1, T2, T3, T4, T5, T6, T7. Check: every edge (u, v) satisfies u &#x3C; v. ✓. Another valid: T1, T3, T2, T4, T5, T6, T7.


---


### Think Deeper


**Q9.** Prove by strong induction that after BFS completes from $s$
**Answer:** This was Theorem 18.1. We proved it by induction on the true shortest-path distance $d$
Inductive step: assume for all $u$
By induction, the invariant holds. ∎


---


**Q10.** Give an example of a directed graph where BFS from some vertex fails to find the correct shortest paths (i.e., it works on *unweighted* but fails on *weighted* graphs). Explain.


**Answer:** Graph: $s \to a$
BFS (ignoring weights) from $s$
BFS doesn't account for weights — it just counts edges. Hence it's correct for unweighted graphs but not for weighted. Use Dijkstra instead.


---


**Q11.** Thread B check-in: Describe how you'd prove Dijkstra's algorithm correct using loop invariants. State the key invariant and a proof sketch.


**Answer:** Loop invariant: at the start of each iteration of the main while loop, for every "settled" vertex $u$
Initialization: before the loop, no vertex is settled (only $s$
Maintenance: when we extract $u$
Termination: when the PQ is empty, all reachable vertices are settled; the invariant gives correctness for all vertices. ∎


This is the style of algorithm-correctness proof you'll write (or consume) over and over in CS.


---


## Chapter Summary


- **BFS** processes vertices layer by layer using a queue; yields shortest paths in unweighted graphs in $\Theta(V + E)$
**DFS** processes vertices depth-first using recursion (or a stack); yields cycle detection, topological sort, and SCCs in $\Theta(V + E)$
**Dijkstra's algorithm** generalizes BFS to weighted graphs with non-negative weights, using a priority queue; runs in $\Theta((V + E) \log V)$
**Negative weights** break Dijkstra; use **Bellman-Ford** ($\Theta(VE)$
**DFS edge classification** (tree, back, forward, cross) gives algorithmic insight. Back edges in DFS correspond exactly to cycles.
- **Topological sort** = reverse DFS finish order on a DAG.
- **SCCs** computed via Kosaraju's or Tarjan's algorithm in $\Theta(V + E)$
**Bipartite testing** by 2-coloring during BFS.


You can now solve virtually any reachability or shortest-path problem in a graph. The three algorithms — BFS, DFS, Dijkstra — are the bread and butter of applied graph work.


**Looking ahead.** Chapter 19 specializes: **trees** are graphs with the simplest possible "connected but acyclic" structure. Most of the data structures in practical software are tree-shaped (file systems, XML/HTML, binary search trees, Huffman codes). We'll prove the key tree properties using induction.


---

© Socratopia — socratopia.app← PreviousGraph Theory — Modeling the Connected WorldNext →Trees — The Most-Used Graph Structure in Computer Science•*With these three algorithms in hand, nearly any reachability or shortest-path problem is yours. Next chapter we zoom into the most practical graph of all — trees.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19: Trees — The Most-Used Graph Structure in Computer Science


> "A tree is the shape of 'connected but no redundancy.' Remove any edge, and it falls apart; add any edge, and it forms a cycle. The Goldilocks structure of graphs."


Of all graph structures in computer science, trees are the most ubiquitous. File systems are trees. HTML/XML documents are trees. Abstract syntax trees (ASTs) are the output of every compiler's parser. Binary search trees underlie `std::map` and `std::set`. Tries index strings. B-trees and B+trees back every relational database on earth. Decision trees classify.


Trees are what you get when you take a graph and insist on two properties: connected and acyclic. That's it — no more, no less. From those two constraints flow a hundred practical data structures.


This chapter defines trees and proves their key properties (including the classic "$n$

---


## 19.1 Trees: Definition and Basic Properties


### Definition: Tree


A **tree** is a connected, acyclic, undirected graph.


A **forest** is an undirected graph that is acyclic but not necessarily connected — it's a disjoint union of trees.


A vertex of a tree is called a **node**. A vertex of degree 1 is a **leaf**. All other vertices are **internal nodes**.


### Theorem: The Fundamental Tree Property


For any tree $T$
**Proof by induction on $n$


*Base ($n = 1$ A single vertex has 0 edges. $0 = 1 - 1$
*Inductive step:* Assume the claim for trees on $&#x3C; n$
Suppose for contradiction every vertex has degree $\ge 2$
Remove the leaf $\ell$
By induction, every tree on $n$
### Theorem: Equivalent Characterizations of Trees


Let $G$
1. $G$
$G$
$G$
There is exactly one path between every pair of vertices.


The equivalences (1) ⇔ (2) ⇔ (3) follow from the counting lemma. (1) ⇔ (4) says "connected + acyclic" iff "unique path between any two vertices." (5) and (6) are the "extremal" characterizations. Every characterization captures the same object from a different angle — a signal that "tree" is a deeply natural notion.


**Proof of (1) ⇔ (4).** Suppose $G$
Conversely, if every pair has a unique path, then: $G$

---


## 19.2 Rooted Trees


Many applications distinguish one vertex as special.


### Definition: Rooted Tree


A **rooted tree** is a tree with one designated vertex, called the **root**. All edges can then be oriented to point away from the root (giving a natural direction to parent-child relationships).


Terminology:


- The **parent** of a non-root vertex $v$
**Children** are vertices whose parent is $v$
**Ancestors** are vertices on the path from $v$
**Descendants** are vertices for which $v$
**Siblings** share a parent.
- A vertex's **depth** is the length of the path from it to the root.
- The **height** of a rooted tree is the maximum depth of any vertex.
- A vertex's **subtree** is the subgraph consisting of itself and all its descendants.


### Example 19.2.1 (File system)


A file system directory tree has:


- Root: `/` (on Unix) or `C:\` (on Windows).
- Subdirectories as children.
- Files as leaves.
- A file's "depth" is its nesting level from the root.


### Definition: k-ary Tree


A **$k$ is a rooted tree where every internal node has at most $k$
A **full $k$ has every internal node with *exactly* $k$

---


## 19.3 Tree Traversals


When processing a tree, we visit every node. The order of visitation matters depending on the application.


For a binary tree rooted at $r$
### Definition: Preorder, Inorder, Postorder Traversals


### Example 19.3.1


Binary tree: root 1, left child 2 (with left child 4, right child 5), right child 3 (with left child 6).


- Preorder: 1, 2, 4, 5, 3, 6.
- Inorder: 4, 2, 5, 1, 6, 3.
- Postorder: 4, 5, 2, 6, 3, 1.


### Pseudocode (recursive)


```
preorder(T):
    if T is empty: return
    visit(T.root)
    preorder(T.left)
    preorder(T.right)

# inorder and postorder are similar, with the visit in a different position.
```


### When to Use Which


- **Preorder:** print a hierarchy (directory listing), serialize a tree (saving XML).
- **Inorder** on a binary search tree: yields nodes in sorted order. (This is the main reason BSTs are useful — see next section.)
- **Postorder:** delete all nodes (must delete children before parent), compute expressions (operands before operator), compile an AST (process subtrees before combining).


### Running Time


Each vertex is visited once; constant work per visit (ignoring recursion overhead). Total: $\Theta(n)$

---


## 19.4 Binary Search Trees


### Definition: Binary Search Tree (BST)


A **binary search tree** is a binary tree in which every node $v$
The BST property lets us search efficiently: to find a key $k$
### Operations


```
search(T, k):
    if T is empty: return "not found"
    if k == T.root.key: return T.root
    if k &#x3C; T.root.key: return search(T.left, k)
    else: return search(T.right, k)
```


```
insert(T, k):
    if T is empty: return new node with key k
    if k &#x3C; T.root.key: T.left = insert(T.left, k)
    else if k > T.root.key: T.right = insert(T.right, k)
    return T  # key already present
```


Deletion is slightly more involved; we omit the full pseudocode but mention the key case: to delete a node with two children, replace it with its in-order successor (or predecessor).


### Running Time


Each operation (search, insert, delete) runs in $\Theta(h)$


### Balanced BSTs


Real-world libraries use **self-balancing BSTs** (AVL trees, red-black trees) that guarantee $\Theta(\log n)$

---


## 19.5 Huffman Coding


### A compression puzzle you can solve by hand


Here's the puzzle that launches this section. Suppose you have a 1000-character message using only four letters: A, B, C, D. You want to encode each letter as a string of bits for storage or transmission. The obvious thing to do is to use 2 bits per letter (A=00, B=01, C=10, D=11) — that's $1000 \times 2 = 2000$
But suppose the letters aren't equally common. In your message, A appears 700 times, B appears 200 times, C appears 60 times, D appears 40 times. Could you encode the frequent letters with *fewer* bits and the rare letters with *more* bits, and come out ahead overall?


Try it. Suppose you give A the shortest code — just "0". Then B, C, D can't start with "0" (why not? because reading "0..." you'd already think the message starts with A and you'd decode incorrectly — this is called the **prefix property**). So B, C, D each start with "1". Give B the code "10". Now C and D must start with "11". Give C the code "110", D the code "111". Let's count bits:


- A (700 copies × 1 bit) = 700 bits
- B (200 × 2 bits) = 400 bits
- C (60 × 3 bits) = 180 bits
- D (40 × 3 bits) = 120 bits
- **Total: 1400 bits.** That's 30% savings over the uniform 2000 bits.


Could you do even better? Was the choice "A=0, B=10, C=110, D=111" the optimal assignment? How would you even check? And if instead of four letters you had *thousands* of distinct characters (as in Unicode), how would you systematically construct the optimum?


This is the problem **Huffman coding** solves — provably, optimally, and in $O(n \log n)$
### Problem


Given a set of symbols with frequencies (e.g., letters in English text), assign each symbol a binary code (sequence of 0s and 1s) such that:


1. No code is a prefix of another (so decoding is unambiguous).
2. The total encoded length is minimized.


### Prefix Codes and Trees


A **prefix code** corresponds to a binary tree: each leaf is a symbol, and its code is the sequence of edge labels (0 = left, 1 = right) from the root to that leaf.


Example: the tree with root, left child "A", right subtree having root with left "B" and right "C", gives codes A = "0", B = "10", C = "11".


### Huffman's Greedy Algorithm


```
Huffman(symbols, frequencies):
    create a leaf node for each symbol with its frequency
    PQ = priority queue of leaves, ordered by frequency
    while PQ has >= 2 nodes:
        x = extract-min
        y = extract-min
        z = new internal node with left = x, right = y, freq = freq(x) + freq(y)
        insert z into PQ
    return the remaining node (the root of the Huffman tree)
```


At each step, greedily combine the two lowest-frequency nodes. After $n - 1$
### Example 19.5.1


Symbols: A (frequency 5), B (frequency 9), C (frequency 12), D (frequency 13), E (frequency 16), F (frequency 45).


Step 1: combine A (5) and B (9) into AB (14).


Step 2: combine C (12) and D (13) into CD (25).


Step 3: combine AB (14) and E (16) into ABE (30).


Step 4: combine CD (25) and ABE (30) into CDABE (55).


Step 5: combine F (45) and CDABE (55) into root (100).


Now read off codes: from root, go left (to F) or right. F = "0". Going right leads to CDABE. From CDABE, left is CD, right is ABE. And so on:


- F: "0"
- C: "100"
- D: "101"
- E: "111"
- A: "1100"
- B: "1101"


Note that A and B (lowest frequencies) get longer codes; F (highest frequency) gets the shortest code. That's the greedy intuition: frequent symbols deserve short codes.


### Theorem: Huffman Coding Optimality


The Huffman algorithm produces a prefix code minimizing total encoded length $\sum_i f_i \cdot l_i$
**Proof sketch.** An exchange argument: consider an optimal prefix code. The two lowest-frequency symbols must be at the maximum depth (otherwise swapping them deeper reduces cost). These two symbols must be siblings at that depth (otherwise swap to make them siblings — no cost increase). Now collapse those two siblings into a single "meta-symbol" with combined frequency, giving a smaller problem. By induction, the Huffman algorithm finds the optimal prefix code on the smaller problem. Expanding the meta-symbol back gives the original optimal code. ∎


### Applications


Huffman coding is used in:


- **ZIP files** (in the "deflate" algorithm, combined with LZ77).
- **JPEG, PNG** (for encoding the Huffman-coded portions).
- **HTTP/2 HPACK** (header compression).
- **MP3** (in the Huffman tables for audio frames).


---


## 19.6 Applications of Trees


Trees appear everywhere. A sampler:


### File Systems


Every major OS has a hierarchical file system: a rooted tree where internal nodes are directories and leaves are files. Operations:


- `ls -R` traverses a directory tree (DFS preorder).
- `du -a` computes sizes (DFS postorder — summing children's sizes).
- Permissions inherit along the tree (child permissions default from parent).


### HTML and XML


An HTML document is a rooted tree (the DOM) with elements as nodes. `&#x3C;html>` is the root; `&#x3C;head>` and `&#x3C;body>` are children; nested elements become deeper descendants. Every browser parses HTML into this tree before rendering.


### Abstract Syntax Trees


A compiler parses source code into an AST. For the expression `(a + b) * c`:


```
*
       / \
      +   c
     / \
    a   b
```


AST traversal (typically postorder) generates the bytecode or machine code: compute `a + b`, then multiply by `c`.


### Decision Trees


Machine learning: a decision tree classifies inputs by asking a sequence of questions, branching on answers. Each internal node is a question; each leaf is a classification. Tree depth controls expressiveness — deep trees overfit, shallow trees underfit. Decision trees and their ensembles (random forests, gradient-boosted trees) remain competitive with deep neural networks on tabular data.


### Database Indexes (B-Trees)


A B-tree is a generalization of a BST where each node has many children (often hundreds). Designed for disk-based storage: each node fits in one disk block, so reading a node costs one disk I/O. B-trees keep height low: a database table with a billion rows is typically indexed by a B-tree of height 4 or 5, so a lookup requires only 4–5 disk reads.


### FriendsConnect Comment Threads — Thread A


Every FriendsConnect comment thread under a post is a rooted tree: the original comment is the root; replies are children; replies-to-replies are grandchildren. Traversal order (rendered UI) is preorder, with depth-based indentation. This is why you see nested threads indented under one another on every modern social network.


---


## 19.7 Tree Induction (Structural Induction, Revisited)


**Thread B check-in.** Trees are the canonical recursive structure, so structural induction (Chapter 13) is the natural proof technique. We've already proved the edge-count property via induction. Here are two more.


### Theorem: Height-Node Relationship


A binary tree of height $h$
**Proof by induction on $h$


*Base ($h = 0$ a single-node tree has $1 = 2^1 - 1$
*Inductive step:* a tree of height $h$
By induction, the bound holds. ∎


**Corollary:** a binary tree with $n$
### Theorem: Leaf-Count Relationship


In a full binary tree (every internal node has exactly 2 children), the number of leaves is exactly one more than the number of internal nodes.


**Proof by structural induction.**


*Base:* single leaf. Leaves = 1, internals = 0. $1 = 0 + 1$
*Inductive step:* a full binary tree $T$


So $\text{leaves}(T) = (\text{internals}(T_L) + 1) + (\text{internals}(T_R) + 1) = \text{internals}(T) + 1$
This is the same result as Chapter 13 Q9 — proved again here to reinforce the structural induction template.


---


### Common Misconception


Trees have so many equivalent definitions that students often latch onto one property and mistakenly use it as a *definition* on its own. Three persistent traps:


**Misconception 1: "Any graph with n vertices and n−1 edges is a tree."**


False. Consider the graph on vertices $\{1, 2, 3, 4\}$
The correct equivalent characterization requires **two** properties (any two imply the third): connected, acyclic, $n - 1$
**Misconception 2: "Only binary trees are real trees."**


Because most algorithms courses spend 90% of their tree content on binary trees (BSTs, heaps, AVL trees), students come to equate "tree" with "binary tree." The graph-theoretic definition — a connected acyclic graph — puts no bound on branching factor. File systems are trees where a directory can have any number of children. HTML DOMs are trees. Phylogenetic trees in biology are trees. B-trees (used in databases) have hundreds of children per node. Binary is one shape; "tree" is the general category.


Relatedly: an unrooted tree has no notion of "left child" and "right child." Those labels presume a *rooted* tree with additional ordering. Don't apply binary-tree vocabulary to every tree you see.


**Misconception 3: "In a rooted tree, the root is unique — you can't change it."**


Any vertex in an *unrooted* tree can be chosen as the root, producing a different rooted tree. Rerooting a tree is a well-defined operation. This is not a quirk; it's useful: algorithms like centroid decomposition repeatedly reroot the tree at its centroid. If the problem says "a tree $T$

---


## 19.8 Exercises


### Concept Check


**Q1.** A tree has 100 vertices. How many edges does it have?


**Answer:** By the fundamental tree property, 99 edges.


---


**Q2.** Prove that adding any edge to a tree creates exactly one cycle.


HintBetween any two vertices $u, v$ in a tree there's a unique path. Adding edge $(u, v)$ adds a second.
**Answer:** In a tree, the unique path from $u$

---


**Q3.** Write the preorder traversal of the binary tree: root A, left child B (leaf), right child C (with left child D leaf and right child E leaf).


**Answer:** Preorder: A, B, C, D, E.


---


**Q4.** For the same tree, give the inorder and postorder traversals.


**Answer:** Inorder: B, A, D, C, E. Postorder: B, D, E, C, A.


---


### Application Problems


**Q5.** A binary tree has height 4. What's the maximum number of nodes? The minimum?


**Answer:** Maximum: $2^5 - 1 = 31$

---


**Q6.** Insert the keys 50, 30, 70, 20, 40, 60, 80, 10 into an empty BST in the given order. Draw (describe) the resulting tree. Is it balanced?


**Answer:**


- 50 at root.
- 30 goes left of 50.
- 70 goes right of 50.
- 20 goes left of 30.
- 40 goes right of 30.
- 60 goes left of 70.
- 80 goes right of 70.
- 10 goes left of 20.


Tree (verbal):


- Root: 50

Left: 30

Left: 20

Left: 10


Right: 40


Right: 70
- Left: 60
- Right: 80


Balanced: left subtree has depth 3 (50→30→20→10), right subtree has depth 2. Not perfectly balanced but close.


---


**Q7.** Compute the Huffman tree for symbols with frequencies: A (10), B (15), C (30), D (5), E (40).


**Answer:** Sort by frequency: D (5), A (10), B (15), C (30), E (40).


Step 1: combine D (5) and A (10) → DA (15).
Step 2: combine B (15) and DA (15) → BDA (30).
Step 3: combine C (30) and BDA (30) → CBDA (60).
Step 4: combine E (40) and CBDA (60) → root (100).


Codes (left = 0, right = 1):


- E: "0"
- C: "10"
- B: "110"
- A: "1111"
- D: "1110"


Verify prefix property: no code is a prefix of another. ✓


---


**Q8.** FriendsConnect (Thread A) has a comment thread with a root post and a reply tree of depth 3. If every commenter replies to exactly 2 others at each level, how many comments are in the thread at depths 0 through 3?


**Answer:** Depth 0: 1 (root). Depth 1: 2 (replies to root). Depth 2: 4 (replies to depth-1 replies, 2 each). Depth 3: 8 (replies to depth-2 replies). Total: 1 + 2 + 4 + 8 = 15.


---


### Think Deeper


**Q9.** Prove that in any BST, the inorder traversal visits keys in sorted order.


**Answer:** By structural induction. Base: empty tree visits 0 keys — trivially sorted.


Inductive step: consider BST $T$
Inorder of $T$


The entire sequence is sorted. ∎


This is why BSTs are useful: they implement a sorted dictionary.


---


**Q10.** A full $k$
HintStructural induction. Alternatively, count edges in two ways.
**Answer:** Structural induction on $n$
Claim: leaves $= (k - 1) n + 1$
Base ($n = 0$
Inductive step: the tree has a root internal node with $k$
By induction, leaves = $(k - 1) n + 1$
For binary tree ($k = 2$

---


**Q11.** Consider an AST for the expression $(3 + 4) \cdot (5 - 2)$
**Answer:** AST:


- Root: * (multiplication)
- Left child: + (addition), with children 3 and 4
- Right child: - (subtraction), with children 5 and 2


Postorder: 3, 4, +, 5, 2, -, *.


This corresponds to **reverse Polish notation** (RPN, or postfix). A compiler emitting stack-based bytecode (like JVM bytecode or Python's stack machine) generates code by post-order traversal: push operands onto a stack, then apply operators. The postorder traversal *is* the stack-machine program for evaluating the expression.


---


## Chapter Summary


- A **tree** is a connected, acyclic graph. Equivalent characterizations abound: "connected with $n - 1$
**Rooted trees** distinguish a root and orient everything else as parent-child.
- **Traversals:** preorder, inorder, postorder — each with distinct applications (printing, sorting, evaluation).
- **Binary search trees** implement sorted dictionaries with $\Theta(h)$
**Huffman coding** is a greedy algorithm producing optimal prefix codes; it underlies ZIP, JPEG, PNG, HTTP/2.
- Trees model file systems, HTML/XML, ASTs, decision trees, database indexes, and comment threads.


**Looking ahead.** Chapter 20 brings weights into the picture: **minimum spanning trees** are the optimization problem of picking the cheapest connected subtree of a weighted graph. Kruskal's and Prim's algorithms — two greedy algorithms that both find MSTs — are among the most elegant results in the entire book.


---

© Socratopia — socratopia.app← PreviousGraph Algorithms — Searching and Shortest PathsNext →Minimum Spanning Trees and Optimization on Graphs•*With tree properties and algorithms behind us, next chapter we weight the edges and watch greedy MSTs work their magic.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 20: Minimum Spanning Trees and Optimization on Graphs


> "The shortest connection is not the same as the cheapest connection. Sometimes you have to pay a little more on this edge to save a lot on that one — but if you are greedy in just the right way, you cannot go wrong." — A network engineer's field note


In Chapter 17 we defined graphs. In Chapter 18 we walked across them. In Chapter 19 we discovered that trees — the acyclic connected graphs — are the minimal structures that hold a network together. Now we combine these threads and ask a question that shows up everywhere from laying fiber optic cable to clustering gene expression data: given a weighted graph, what is the cheapest way to connect all its vertices?


The answer is called a **minimum spanning tree**, and two classical algorithms find one efficiently. Both are greedy — they make locally optimal choices and never look back. That fact alone should make you suspicious: greedy algorithms are famously wrong for most optimization problems. Why does greed work here? That is the real lesson of this chapter. We will prove, with full rigor, that making the myopic choice at every step produces the globally best answer — a proof that will sharpen every instinct you have about when greedy algorithms are safe to trust.


---


## 20.1 The Problem: Connecting a Network Cheaply


Imagine you are laying fiber between seven data centers. For every pair of centers, a surveyor has quoted a price for running cable between them — some pairs are cheap (short distance, flat terrain), others are expensive (mountains, right-of-way disputes). You must connect all seven centers so that data can flow from any one to any other, but every redundant cable is wasted money.


This is exactly a graph problem. The vertices are the data centers. The edges are the possible cable routes, each labeled with its price. Your task is to select a subset of edges such that:


1. The selected edges form a connected subgraph that includes every vertex.
2. The total cost (sum of selected edge weights) is minimized.


From Chapter 19, you already know something crucial: any connected subgraph that spans all $n$
### Definition: Spanning Tree


Let $G = (V, E)$
Every connected graph has at least one spanning tree (pick any DFS or BFS tree from Chapter 18). Most graphs have many — in fact, a complete graph on $n$
### Definition: Minimum Spanning Tree (MST)


Let $G = (V, E, w)$
$w(T) = \sum_{e \in E_T} w(e)$← PreviousTrees — The Most-Used Graph Structure in Computer ScienceNext →Boolean Algebra and Digital Circuits•*Once you've grasped the exchange argument, every future greedy algorithm you meet will have a clear checklist to run through.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 21: Boolean Algebra and Digital Circuits


> "A computer is a device for multiplying truth tables at high speed." — A paraphrase of Shannon's 1938 master's thesis, the moment symbolic logic became engineering


We opened this book, 20 chapters ago, by claiming that discrete mathematics is the grammar of computing. In Chapter 2 we studied **propositional logic**: propositions, connectives, truth tables. At the time, you might have thought these were pencil-and-paper abstractions — useful for proofs, perhaps, but several steps removed from the actual silicon that runs your code.


This chapter collapses that distance to zero.


When Claude Shannon was an undergraduate at Michigan in 1936, he took two courses that changed computing forever: a mathematics course on Boolean algebra, and an engineering course on telephone switching circuits. He realized — in what became the most influential master's thesis in history — that the two subjects are **identical**. Every Boolean formula corresponds to a switching circuit. Every switching circuit computes a Boolean formula. The truth tables you drew in Chapter 2 are the specifications your CPU implements in gates every clock cycle.


This chapter is a loop back to the beginning. We will reformalize Boolean algebra as an algebraic structure, build circuits out of gates, minimize them with Karnaugh maps, and construct the basic arithmetic circuits that make a CPU go. At the end, you will see propositional logic, digital hardware, and the design of your computer's ALU as three views of one mathematical object.


---


## 21.1 Boolean Algebra as an Algebraic Structure


We begin abstractly. In Chapter 2 we worked with truth values $\{T, F\}$
### Definition: Boolean Algebra


A **Boolean algebra** is a set $B$


satisfying the following axioms. For all $x, y, z \in B$
| Law | AND form | OR form |
|---|---|---|
| Commutativity |
| Associativity |
| Distributivity |
| Identity |
| Complement |


The symmetric pairing of columns is no accident. In Boolean algebra, for every identity there is a **dual** identity obtained by swapping $+ \leftrightarrow \cdot$
**The two-element Boolean algebra.** The primary example, and the one that matters for hardware, has $B = \{0, 1\}$
**Other Boolean algebras exist.** The power set $\mathcal{P}(U)$
### Derived Laws


From the axioms, many useful identities follow:


| Law | Statement |
|---|---|
| Idempotence |
| Absorption |
| Double negation |
| De Morgan |
| Annihilator |


Every one of these was proved informally in Chapter 2 using truth tables. Here they can be derived from the axioms alone — try proving idempotence from distributivity and identity (see Q9).


### Common Misconception


> "Boolean algebra is just propositional logic in disguise."


Not quite — the algebraic framing matters. **Propositional logic** is a *deductive system* concerned with proof and entailment; Boolean algebra is an *algebraic structure* that supports calculational reasoning. The two agree on what formulas are equivalent — but the algebraic view lets you simplify circuits by pushing symbols around like you would in high-school algebra, without ever drawing a truth table. It is also what makes SAT solvers, optimization software, and theorem provers possible in practice.


---


## 21.2 Boolean Functions and Canonical Forms


A **Boolean function** of $n$
Every Boolean function can be expressed as a formula in the operators $\{\cdot, +, \bar{~}\}$
### Sum of Products (SOP), a.k.a. Disjunctive Normal Form


A **minterm** in $n$
The **sum-of-products** form of $f$
**Example.** Consider the majority function $\text{maj}(x, y, z) = 1$
||
|---|
| 0 | 0 | 0 | 0 | — |
| 0 | 0 | 1 | 0 | — |
| 0 | 1 | 0 | 0 | — |
| 0 | 1 | 1 | 1 |
| 1 | 0 | 0 | 0 | — |
| 1 | 0 | 1 | 1 |
| 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 |


SOP form: $\text{maj}(x,y,z) = \bar{x}yz + x\bar{y}z + xy\bar{z} + xyz$
This is a mechanical recipe: for every row where $f=1$
### Product of Sums (POS), a.k.a. Conjunctive Normal Form


Dually, a **maxterm** in $n$
For the majority function, rows where $f=0$
### Simplification Is the Name of the Game


Hardware is expensive. Fewer gates means faster circuits, less power consumption, and less silicon area. The SOP/POS forms are canonical but rarely minimal. The engineering problem is: given a truth table, find the shortest Boolean formula that computes it.


This is where Karnaugh maps come in.


### Common Misconception


> "If two Boolean expressions have different forms, they compute different functions."


No. There are infinitely many ways to write the same Boolean function. $x(y+z)$

---


## 21.3 Karnaugh Maps — Geometric Simplification


A **Karnaugh map** (K-map) is a grid-based diagram invented by Maurice Karnaugh in 1953 to visually simplify Boolean functions. It is a clever rearrangement of the truth table where adjacent cells differ in exactly one variable, so simplifications jump out as rectangles.


### How a K-Map Is Laid Out


For two variables $x, y$

```
y=0   y=1
x=0 | f(0,0) f(0,1)
x=1 | f(1,0) f(1,1)
```


For three variables $x, y, z$

```
yz=00  yz=01  yz=11  yz=10
   x=0  |     a      b      c      d
   x=1  |     e      f      g      h
```


For four variables, a $4 \times 4$
### The Minimization Procedure


1. Fill the K-map: write a 1 in every cell corresponding to a row where $f=1$
**Group the 1s** into rectangles whose side lengths are powers of 2 (1, 2, 4, 8 cells), wrapping around edges because the K-map is topologically a torus.
2. Each rectangle must contain only 1s. Make rectangles as large as possible; they may overlap.
3. Cover every 1 with at least one rectangle, using as few rectangles as possible.
4. Each rectangle corresponds to a product term: the variables that are **constant** across the rectangle appear in the term (directly or complemented depending on whether they are 1 or 0 in the rectangle); variables that change across the rectangle disappear.
5. The final expression is the OR of the terms produced by the chosen rectangles.


**Worked example: majority function.**


K-map for $\text{maj}(x,y,z)$

```
yz=00  yz=01  yz=11  yz=10
   x=0  |     0      0      1      0
   x=1  |     0      1      1      1
```


Groupings:


Result: $\text{maj}(x, y, z) = yz + xz + xy$
Compare to the SOP form, which had four minterms each of three literals — the K-map gave us three terms each of two literals. Many fewer gates to build.


**Worked example: a four-variable function.**


Let's walk through a four-variable K-map to show the procedure at full scale. Consider the function $f(w, x, y, z)$

```
yz=00  yz=01  yz=11  yz=10
   wx=00  |   1      1      0      0
   wx=01  |   1      1      0      0
   wx=11  |   1      1      1      1
   wx=10  |   0      0      0      0
```


Groupings (seek the largest possible power-of-2 rectangles covering every 1):


These two rectangles cover all the 1s (check: the $wx = 11$
$f(w, x, y, z) = \bar{w}\bar{y} + wx.$← PreviousMinimum Spanning Trees and Optimization on GraphsNext →Finite Automata and Regular Expressions•*Next chapter we give our circuits memory: finite automata take the stage, and you'll see the math behind grep, regex engines, and every compiler's lexer.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 22: Finite Automata and Regular Expressions


> "A computer is just a machine with memory. Take the memory away and you get an automaton. Give it back, one cell at a time, and you get back up to the universe of what is computable." — A paraphrase of the theory-of-computation story you are about to enter


Chapter 21 built circuits with no memory: every output is a pure function of the current inputs. Real computers have memory — they remember what happened yesterday, last second, or one clock cycle ago. The smallest possible amount of memory — a finite, fixed number of states — gives us **finite automata**, the simplest of the computational machines.


Finite automata are everywhere in practice. They power regular-expression matchers (`grep`, `sed`, `awk`, lexers in every compiler), validate email addresses and URLs, drive protocol state machines in TCP, model UI flows in React, detect patterns in DNA, and decide whether a username meets your website's rules. They are also the entry point to the **theory of computation** — a subject that asks which problems can be solved by any machine at all, and which cannot. By the end of this chapter you will know what finite automata can do, what they cannot do, and why that matters.


---


## 22.1 Alphabets, Strings, and Languages


Before we meet the machine, we need the formalism it operates on.


### Definition: Alphabet and String


An **alphabet**, written $\Sigma$
A **string** over $\Sigma$
The set of all strings over $\Sigma$
### Definition: Language


A **language** $L$
Some example languages over $\Sigma = \{0, 1\}$


The great question of this chapter and the next is: **which languages can which kinds of machines recognize?**


### Operations on Languages


These three operations (union, concatenation, star) are the building blocks of **regular expressions**. And the astonishing fact we will prove — **Kleene's theorem** — is that the languages built from these three operations are exactly the languages that finite automata can recognize.


---


## 22.2 Deterministic Finite Automata (DFA)


A **deterministic finite automaton** is the simplest computational machine we will study. Informally: a machine with a finite number of **states**, a rule that says which state to move to when it reads a symbol, a designated **start** state, and a set of designated **accepting** states. The machine reads its input one symbol at a time, left to right, following the rule; at the end, if the current state is accepting, the machine **accepts** the input; otherwise it rejects.


### Definition: Deterministic Finite Automaton


A **DFA** is a 5-tuple $M = (Q, \Sigma, \delta, q_0, F)$


The transition function extends naturally to strings. Define $\hat{\delta} : Q \times \Sigma^* \to Q$
$\hat{\delta}(q, \varepsilon) = q, \qquad \hat{\delta}(q, wa) = \delta(\hat{\delta}(q, w), a).$
NFA for $b$

---

# Chapter 23: Context-Free Grammars and Beyond — Where CS Theory Begins


> "A programming language is a mathematical object. You can feel its shape. You can argue about it with theorems. You can write programs that operate on other programs because programs are trees of symbols — and the grammar is what tells you which trees are legal." — Paraphrase of a common sentiment among compiler writers


Chapter 22 left us at the edge of what finite memory can recognize. A language like $\{0^n 1^n\}$
We need one more piece of machinery: a **stack**. Add a pushdown stack to a finite automaton and you get a **pushdown automaton** (PDA), which recognizes exactly the **context-free languages**. These are the languages that programming-language grammars, XML, JSON, and natural-language syntax live in.


This is the final chapter. It is also the book's capstone. We will introduce context-free grammars, connect them back to Chapter 19's trees (via parse trees), survey the **Chomsky hierarchy** that organizes all the language classes we have met, glimpse the edge where computability itself ends — the Turing machine — and close by reflecting on how the three threads running through this book weave together into the mathematical anatomy of a running computer.


---


## 23.1 Context-Free Grammars


### Why regular expressions aren't enough


Before defining CFGs, let's see precisely where finite automata run out. Chapter 22's pumping lemma showed that $\{0^n 1^n\}$
- **Balanced parentheses.** "$(())()$
**Arithmetic expressions with precedence.** $a + b * c$
**Programming languages.** `if (x) { ... }` — braces, brackets, and parentheses can nest to any depth.
- **XML and HTML.** `&#x3C;ul>&#x3C;li>...&#x3C;/li>&#x3C;/ul>` — opening tags and closing tags must match in a nested way.
- **Natural language.** "The cat [that the dog [that the vet [that ...] treated] chased] scratched me" — center-embedding is unbounded.


All of these have an unbounded depth of nesting, and a DFA's $p$
But first the grammar version, because writing grammars is how you actually describe programming languages in practice. A context-free grammar is a *generative* device: it says what strings are in the language by telling you how to build them, rather than by checking a string step by step.


A **context-free grammar** (CFG) is a set of recursive rules that generate strings. Each rule says: "Wherever you see this placeholder symbol, you may substitute this sequence of symbols." You start from a designated **start symbol** and apply rules until no placeholders remain; the resulting string of terminal symbols is in the language.


### Definition: Context-Free Grammar


A **context-free grammar** is a 4-tuple $G = (V, \Sigma, R, S)$


A string $w \in \Sigma^*$
### Example: Balanced Parentheses


A CFG for the language of balanced parentheses over $\Sigma = \{(, )\}$
$S \to (S) \mid SS \mid \varepsilon$← PreviousFinite Automata and Regular Expressions•*Congratulations on making it here — discrete mathematics is the language in which every exact claim about computing can be stated and proved, and you now speak it. The road ahead is wide open.

Download FreeSocratopia · No reading required · No language barrier

---