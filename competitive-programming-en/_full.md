# Chapter 1: How to Read a Problem


> **Notation.** Unless otherwise stated, all logarithms in this book are base 2: we write $\log n$


There is a particular silence that falls over a contest room in the first three minutes of a round. No typing. No clicking. No whiteboarding. The strongest competitors are not coding. They are not even thinking about code. They are reading.


And they are reading in a very specific way.


If you have ever watched a grandmaster solve a problem, you have probably been struck by how little time they spend writing compared to how much time they spend on a single page of problem statement. The first skill in competitive programming — the one that separates people who *consistently* solve problems from people who sometimes do — is not an algorithm. It is the discipline of reading adversarially, extracting exactly what the problem promises and what it requires, and refusing to move a single finger toward code until that contract is clear.


In this chapter we will build that discipline.


## 1.1 What "Reading a Problem" Actually Means


Let us start with a small example. Here is a problem statement typical of a beginner-friendly round.


> **Problem — Ticket Line.** There are $n$
> Input: the first line contains $n$
> Output: a single integer — the number of happy people.


A beginner reads this and immediately starts coding a loop that tracks "current time" and counts. That may work. But notice how many questions we skipped.


- The clerk serves people *in order*. Are we allowed to reorder the line? No — "in the order they appear." So this is a simulation, not an optimization.
- A person is happy if they finish *no later than* their target time. "No later than" includes equality. (If you misread this as "strictly before," you will get every edge case wrong.)
- The service time is measured in seconds and adds to the current clock. When does the clock start? Implied: at time 0. (The problem says "seconds from now.")


None of these observations required any algorithmic thought. They are just *reading*.


### Definition: The Problem Contract


A **problem contract** is the complete, unambiguous specification of what the program is given and what it must produce. A contract has four parts:


1. **Inputs.** What values arrive, in what format, in what ranges, in what order.
2. **Outputs.** What values must be produced, in what format, with what precision.
3. **Rules.** The laws of the mini-universe the problem describes, stated as precisely as possible.


In plain language, this means: before you start coding, you should be able to restate the problem to a friend who has never seen it, and they should have no remaining questions about format, bounds, or edge cases.


Extracting the contract is the first act of problem solving. Everything else — the algorithm, the data structures, the complexity analysis — stands or falls on whether the contract was extracted correctly.


### Common Misconception


Beginners often treat the problem statement as a narrative to understand at a high level, like the first paragraph of a novel. They skim it, build a mental picture, and then start thinking "what algorithm would solve this kind of thing?" This is dangerous. Competitive problem statements are written more like contracts than like novels: every sentence carries constraints, and a single word — "any," "all," "distinct," "consecutive" — can flip the problem from trivial to impossible. Treat the statement as if a lawyer wrote it. Read every sentence twice.


## 1.2 The Contract Extraction Ritual


Let us make this concrete. Every time you see a problem, you are going to follow the same five-step ritual. The ritual is short enough to do in your head for easy problems and long enough to save you in hard ones.


1. **Underline the verbs.** What does the output represent? "Count," "find the minimum," "construct any," "determine whether," "print all." Each verb implies a very different output.
2. **Circle the quantifiers.** "Any," "all," "exactly," "at most," "at least," "distinct," "unique." Each quantifier narrows the problem.
3. **Bracket the bounds.** For each input variable, write its range in the margin. $n \le 2 \cdot 10^5$
**Star the rules.** Every statement of the form "X must Y" or "Y cannot Z" is a rule. Star them and number them. Later, when your solution feels wrong, you will come back to this list.
4. **Question mark the non-promises.** Anything the problem could have said but *didn't* — "the array is sorted," "all values are distinct," "the graph is connected" — mark as explicitly *not guaranteed.*


Let us apply the ritual to a harder problem.


> **Problem — Coin Trail.** A path of $n$
> Input: $n, c$
> Output: a single integer — the maximum net profit.


Let us do the ritual.


1. **Underline the verbs.** "Maximize." So we are optimizing. Output is a single integer.
2. **Circle the quantifiers.** "You *may* move," "you *may* stop." Both movement and termination are your choice. "Each time you enter a cell" — entering is the collection trigger, not passing through.
3. **Bracket the bounds.** $n \le 10^5$
**Star the rules.**
- $n = 0$
All elements equal.
- All elements zero.
- Maximum possible values (test for overflow).
- Negative values (test for sign-handling bugs).
- Empty string / single-character string (for string problems).
- Disconnected graph / isolated vertices (for graph problems).
- Self-loops / multi-edges / negative edges (for graph problems).
- The "unreachable" case (where the answer is "no solution exists").
- Unsorted input that looks sorted in the samples.
- Input with duplicates where you assumed uniqueness.


Running this checklist in your head takes thirty seconds. In exchange, you catch problems you would have spent twenty minutes debugging later. The ROI is enormous.


## 1.6 Exercises


### Concept Check


**Q1.** In the Ticket Line problem from Section 1.1, what is the output if $n = 1$

Hint
Walk through the problem rules. Person 1 starts being served at time 0 and finishes at time $s_1$

**Answer:** Person 1 finishes at time 1, but their target time is 0. They are happy only if they finish at time $\le t_1 = 0$
**Q2.** In the Coin Trail problem from Section 1.2, suppose $n = 1$

Hint
You start at cell 1 and collect $a_1$

**Answer:** You enter cell 1 at the start, collecting $a_1$
**Q3.** In the Coin Trail problem, can the answer ever be negative?


**Answer:** No. You can always refuse to move (by Rule 5, stopping is allowed), and the coin at cell 1 is collected with 0 cost. So the answer is at least $a_1 \ge 0$
**Q4.** A problem says "Print the minimum number of operations to sort the array, or $-1$
**Answer:** Yes. If there exists an input for which sorting is impossible under the rules of the problem, your program must print $-1$
**Q5.** In contest problems, if the statement reads "the graph is simple," what does that mean?


**Answer:** A simple graph has no self-loops (no edge from a vertex to itself) and no multi-edges (no two edges between the same pair of vertices). This is a *promise* — the judge will not give you these degenerate cases.


### Application Problems


**Q1.** Below is a shortened problem statement. Extract the complete contract (inputs, outputs, rules, promises, and non-promises).


> Given an integer array $a$


Hint
Go through each of the five steps of the ritual. Pay close attention to the subarray definition and to possible negative values.


**Answer:**


- **Inputs:** An integer $n$
**Output:** A single integer — the length of the longest subarray whose sum is divisible by $k$
**Rules:**

Subarray is *contiguous* (by the standard definition).
- Sum divisibility: we need $(\sum_{i=l}^{r} a_i) \bmod k = 0$
"Longest" is by number of elements.


**Promises:** $n \ge 1$
**Non-promises:** The $a_i$

**Q2.** Apply the adversarial-reading table to the following problem statement. List three specific input cases the judge might use that a naive solver would likely forget.


> Given a rooted tree with $n$


Hint
Look at the adversarial-reading table from Section 1.3. Which entries apply to trees with queries?


**Answer:** Three adversarial cases:


(An advanced solver might also note: the tree could be a degenerate "caterpillar" shape, making naive path traversal $O(n)$
**Q3.** You are reading the following problem and want to decide whether it is solvable by brute force within the time limit (we will develop this budget explicitly in Chapter 3, but you can already ballpark it now).


> Given $n$


Does a naive "check all pairs" brute force fit?


Hint
"Check all pairs" means $O(n^2)$

**Answer:** No. $O(n^2) = 10^{10}$
**Q4.** A problem says: "Construct any string of length $n$
(a) $n = 0$

Hint
For small $n$

**Answer:**


Note the adversarial point: if you wrote a loop "for $i$
### Think Deeper


**Q1.** Consider this problem: *"Given an array $a_1, \dots, a_n$ A beginner might say this problem has no edge cases. Find at least three genuine edge cases that could cause a real program to fail on this trivially-stated problem.


**Discussion:** Even a "trivial" problem has pitfalls.


- **Integer overflow.** If $a_i$
**$n = 0$ Did the problem promise $n \ge 1$
**Input parsing.** If the array is given on multiple lines, or with weird whitespace, your parser might silently read wrong values. Always read the format carefully.
- **Trailing newline / precision.** If the output format requires a specific line ending, get it right. For this problem, an integer is unambiguous, but for real-valued sums the output format matters.


Takeaway: there are no trivial problems, only problems whose difficulty is hidden in the contract.


**Q2.** The Competitive Programmer's Dilemma: you have 15 minutes left in a round and two problems remain. Problem A looks complicated but you've read it carefully; Problem B looks simple and you've skimmed it. Should you attempt B first? Why might this be a trap?


**Discussion:** The seductive answer is "Problem B is simple, go for it." The actual answer depends on whether you have *read* Problem B carefully.


Remember: every contest regular has a story about a "simple" problem that cost them a contest because they misread a single rule. If you skim Problem B, you risk:


- Missing a crucial constraint that makes your simple approach wrong.
- Missing an edge case that sinks your submission.
- Submitting a "quick" solution that wastes 10 of your 15 minutes on a Wrong Answer.


The right thing to do is to spend the first 3 minutes of those 15 *reading* B adversarially — treating it like any other problem. Only then decide between A and B. Reading is never wasted time.


This connects to a deeper point we will return to throughout the book (especially in Chapter 26): **speed in contests comes from pre-read discipline, not from skipping reading.**


**Q3.** In Chapter 2, we will introduce the "brute force first" principle. Explain in your own words why, even when you believe you know the "right" algorithm immediately, it is often still worth writing a brute force solution.


**Discussion:** Several reasons stack up.


- **Correctness oracle.** The brute force is (almost always) correct. If your clever algorithm disagrees with brute force on a small case, the clever algorithm is wrong.
- **Edge case debugging.** The brute force, being simple, tends to handle trivial cases (e.g., $n = 0, 1$
**Contract verification.** Writing brute force forces you to re-state the rules explicitly. If your brute force gives a weird answer, often the real issue is that you misread the problem.
- **Stress testing.** With brute force as a reference, you can generate random small inputs, compare outputs, and catch subtle bugs. This is the subject of Chapter 2.
- **Humility.** Sometimes the "right" algorithm you have in mind is actually wrong — you remembered a similar problem with a different contract. Brute force keeps you honest.


We will make all of this operational in Chapter 2.


## Chapter Summary


Every problem in this book — every contest problem, really — begins with a contract. The problem statement is not a narrative but a specification, and your first job is to extract the contract with precision: inputs, outputs, rules, promises, non-promises. We introduced the **contract extraction ritual** (underline verbs, circle quantifiers, bracket bounds, star rules, question-mark non-promises) and the practice of **adversarial reading** (assume an adversarial judge constructs tests against any assumption you did not justify from the statement).


Throughout the rest of the book, we will never skip this step. In Chapter 2, we will pair contract extraction with a companion discipline — **brute force first** — that turns the contract into a concrete, correct, and verifiable starting point. In Chapter 3, we will introduce the **complexity budget** that tells us whether our proposed algorithm is plausible, given the bounds we extracted from the contract here. And in every chapter after that — in our excursions through dynamic programming (Chapters 4–5, 10, 19), graph algorithms (Chapters 7–9, 12, 13, 18), data structures (Chapters 14–16), strings (Chapter 17), and mathematics (Chapters 20–23) — the discipline we build today will show up as the invisible scaffolding under every solution.


If you take exactly one habit away from this chapter, make it this: **before you touch the keyboard, you have read the problem twice and you can restate the contract.**

© Socratopia — socratopia.appNext →The Brute Force Mindset•*The chapter ends noting that brute force keeps you honest — if your clever solution disagrees with it, you probably misread the problem. Want to run the contract-extraction ritual together on a real problem?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: The Brute Force Mindset


In Chapter 1 we insisted on reading the problem with the discipline of a lawyer reading a contract. We extracted the inputs, the outputs, the rules, and — just as importantly — the non-promises. What did we *not* do? We did not try to be clever. We did not look for a "trick." We certainly did not announce an algorithm. We only established what the problem is.


Now, in Chapter 2, we begin solving. But here, too, we will not start with the clever solution. We will start with the dumbest one that works. This is not hedging; it is strategy. In this chapter you will learn why **"brute force first" is a professional habit, not a beginner move**, and how treating brute force as a first-class artifact — rather than something to skip — is what unlocks almost every subsequent chapter of this book.


## 2.1 What Brute Force Is (and Isn't)


When competitive programmers say "brute force," they mean the most *obvious* correct solution — the one that enumerates every possibility the problem allows, checks each, and picks the best (or counts, or returns the first valid one, depending on what the problem asks).


Brute force is not random guessing. It is not hacky. It is not slow because it is badly written; it is slow because the problem's search space is, in the general case, large. Brute force captures the full combinatorial structure of the problem, and its time complexity is a direct measurement of that combinatorial size.


### Definition: Brute Force Solution


A **brute force solution** to a problem is an algorithm that:


1. Enumerates a superset of the answer candidates (often: all possible configurations, all possible subsets, all possible pairs, etc.).
2. For each candidate, checks whether it satisfies the problem's rules.
3. Aggregates across all valid candidates to produce the final answer (maximum, minimum, count, existence, etc.).


In plain language, this means: you are asking "what is the universe of things the problem lets me consider?" and then visiting each of them, one by one, with a checker that the problem statement itself described.


The three ingredients — *enumeration of candidates, checking, aggregation* — line up with the contract we extracted in Chapter 1. The candidates are determined by the inputs and rules. The checker is determined by the rules. The aggregation is determined by the output verb (Chapter 1's "underline the verbs" step).


## 2.2 Why Brute Force First?


There are four concrete reasons, and every serious competitor internalizes all four.


**Reason 1: Correctness oracle.** For small inputs, brute force gives the right answer because it literally tries every possibility. If your clever algorithm disagrees with brute force on a small case, your clever algorithm is wrong. (Once in a rare while, brute force itself is subtly wrong — typically because you misread the problem. This happens, and when it does, it is a sign that the error is upstream, at the contract extraction step.)


**Reason 2: Stress testing.** Once you have brute force and a clever algorithm, you can generate random small inputs, feed them to both, and see where they disagree. This is called **stress testing**, and it is the most reliable debugging tool in competitive programming. We will cover it in detail in Section 2.5.


**Reason 3: Edge case lubrication.** Brute force tends to be short and direct. It handles $n = 0$
**Reason 4: The bottleneck becomes visible.** Once brute force is working, you can *measure* what's slow. You see which loop has $n^2$
> **A note on discipline.** It is tempting to skip brute force when you think you see the "right" solution. Don't. The 30 seconds you spend writing brute force repays itself many times over in confidence, debugging speed, and, occasionally, a correction. The strongest contestants are the ones who *always* write brute force when there's a chance of bugs — and only skip it when the target algorithm is truly trivial (e.g., "print the sum").


### Common Misconception


"Brute force is something beginners do. Grandmasters go straight to the optimal solution." This is wrong on both ends. Beginners often *don't* write brute force — they start with something they think is optimal, mess it up, and debug for an hour. Grandmasters *do* write brute force, frequently — as a correctness check, as a stress tester, or because on a hard problem it takes 20 seconds to write and instantly clarifies the contract. Brute force is not a crutch; it is a *tool*, and every competitive programmer keeps it in their belt.


## 2.3 Thread A Begins: The Scheduling Problem, Brute Force


Now we begin the first storyline of the book — **Thread A**, the Scheduling Problem. We will solve the same problem four times across the book, each time with a new technique, and each time we will compare what the new technique buys us. This first encounter is pure brute force.


### The Problem


> **The Scheduling Problem.** You have $n$
> Input: $n$
> Output: the maximum achievable total profit.


This is a classical problem. Let us extract the contract first (Chapter 1 habit).


- **Inputs:** $n$
**Output:** one integer — the maximum profit.
- **Rules:**

Exactly one job processed per unit time slot.
- Job $i$
Since each job takes 1 unit and slots are integer-valued, job $i$
We want to maximize the total profit of scheduled jobs.


**Promise:** Jobs we don't schedule contribute 0 profit.
**Non-promise:** Not every subset of jobs can be scheduled feasibly. We have to check feasibility.

### Candidate Enumeration


What are our candidates? Any subset of jobs, in any order.


A subset $S \subseteq \{1, \dots, n\}$
(This is necessary because slots are numbered $1$
(We will revisit this feasibility criterion in Chapter 6 when we give the *greedy* solution. For now, treat it as a checker.)


### The Brute Force Algorithm


Here is the brute force, step by step.


```
BruteForceScheduling(jobs):
  best = 0
  for each subset S of {1, 2, ..., n}:
    sort S by d_i in increasing order
    feasible = true
    for k from 1 to |S|:
      if d_{S[k]} &#x3C; k:
        feasible = false
        break
    if feasible:
      total = sum of p_i for i in S
      if total > best:
        best = total
  return best
```


Let's work a small example to make sure we believe it. Take $n = 3$


Best feasible profit: 17 (take jobs 2 and 3). Done.


### Complexity


Let's count work per subset.


Total: $O(2^n \cdot n \log n)$
For $n = 20$
So brute force works for small $n$
### Common Misconception


"Brute force is $O(2^n)$
## 2.4 The Universal Pattern: Brute Force Templates


Brute force isn't one algorithm. It's a family of enumeration strategies, each matched to a kind of problem. Here is the taxonomy that will serve you the rest of the book.


### Subset Enumeration


When the candidates are subsets of $n$

```
for mask from 0 to (1 &#x3C;&#x3C; n) - 1:
    S = { i : bit i of mask is 1 }
    process S
```


This is the bedrock of Chapter 19's bitmask DP. You will use it constantly.


### Permutation Enumeration


When the candidates are orderings of $n$

```
for each permutation p of [1, 2, ..., n]:
    process p
```


$n!$
### Pair / Triple Enumeration


When the candidates are pairs ($O(n^2)$

```
for i from 1 to n:
    for j from 1 to n:
        process (i, j)
```


This is enough for a lot of Chapter 16's monotonic-stack motivation problems (where we reduce the $O(n^2)$
### Recursive Exploration


When the candidate space has structure — e.g., build a solution step by step, where each step extends a partial solution — recursive enumeration (a.k.a. **backtracking**) is the brute force template.


```
explore(partial_solution):
    if partial_solution is complete:
        check and aggregate
        return
    for each extension e of partial_solution:
        explore(partial_solution + e)
```


Backtracking is the precursor to Chapter 4's recursion and Chapter 5's DP. You will see this pattern repeatedly.


### State Enumeration


When the problem has a bounded state space (e.g., a grid, a position in a graph, a partial assignment), enumerate all reachable states.


This is the precursor to Chapters 7 and 8's BFS/DFS traversals. Brute force over states is not different in spirit — you are just exploring a state graph.


## 2.5 Stress Testing: Brute Force as a Validator


Here is where brute force shines as more than an answer — it becomes a **tool** for finding bugs in other solutions.


### The Setup


Suppose you have two solutions:


1. A slow, correct brute force (call it `brute`).
2. A fast solution you think is correct (call it `fast`).


You don't fully trust `fast`. Maybe it TLEs on the first hidden test, or — worse — gives the wrong answer on the third.


Stress testing: run both on random small inputs, compare, find the smallest input where they disagree. That is your counterexample. Usually, staring at it for a minute tells you exactly where `fast` went wrong.


### The Stress Loop


```
Stress(brute, fast, generator):
    while true:
        input = generator()   // random small input
        if brute(input) != fast(input):
            print input
            print brute(input), "vs.", fast(input)
            break
```


The **generator** is usually a simple function that picks small $n$
### Example


Suppose you wrote a fast LIS (longest increasing subsequence) algorithm and suspect a bug. Brute force is "try all subsequences, check monotonicity, return max length." Stress loop: generate random arrays of length 3 to 8, values 1 to 5, compare. Let's say the stress loop outputs:


```
Input: [3, 1, 4, 1, 5]
brute: 3
fast:  2
```


Now you have a concrete 5-element array on which your fast solution is wrong. Debugging becomes easy. (In this case, likely a subtle off-by-one or tie-breaking bug.)


### Why Stress Testing Is So Effective


- It doesn't require you to *guess* edge cases. The randomness finds them.
- It works for every kind of problem: arrays, graphs, strings, games.
- It converts "I have a bug somewhere" into "I have a 5-element counterexample." The latter is 100× easier to debug.


Every serious competitor has a stress-testing template ready to go. Build one now, early, and use it throughout the book.


### Definition: Stress Testing


**Stress testing** is the technique of comparing a trusted (but slow) solution against a fast (but suspected) solution on random small inputs, searching for a counterexample that exposes a bug in the fast solution.


In plain language, this means: use the dumb solution to police the smart solution. When they disagree on a small input, you have a concrete debugging target. When they agree on thousands of small inputs, you have strong — though not bulletproof — evidence that the smart solution is correct.


## 2.6 The Brute Force → Optimize Loop


Everything in this book can be read as variations on one central loop:


1. **Brute force.** Write the obvious solution.
2. **Identify the bottleneck.** Where is the work going?
3. **Optimize.** Use a data structure, a mathematical observation, a reformulation, or a clever algorithm to eliminate the bottleneck.
4. **Verify.** Stress test against the brute force.


This loop is not a beginner's learning aid; it is the actual process professionals use. Even when they have seen a problem before and "know" the solution, they often write brute force anyway — as an oracle, as a debugging tool, or simply because it is faster than second-guessing.


Every chapter of this book will apply this loop in some form. In Chapter 3, we formalize step 1 and step 2 — when is brute force fast enough, and how do we measure the bottleneck. In Chapters 4 and 5, we take our first step in optimization — converting exponential recursion to polynomial DP. In Chapter 6, we contrast brute force with a greedy shortcut that sometimes works and sometimes doesn't. In Chapter 10, we return to brute force scheduling and replace its $O(2^n)$
Same problem, four chapters, four versions. The brute force version was never a throwaway; it was the foundation.


## 2.7 Exercises


### Concept Check


**Q1.** Write a brute force algorithm (in pseudocode) for the following problem: given an array $a_1, \dots, a_n$

Hint
Enumerate all contiguous subarrays. Each is determined by a pair $(l, r)$

**Answer:**


```
BruteMaxSubarray(a):
  best = a[1]
  for l from 1 to n:
    for r from l to n:
      total = 0
      for k from l to r:
        total = total + a[k]
      if total > best:
        best = total
  return best
```


Complexity: $O(n^3)$
**Q2.** Classify the following problems by brute force template (subset / permutation / pair / recursive / state):


(a) "Find the shortest Hamiltonian path in a graph with $n$
**Answer:**
(a) Permutation — try every ordering of vertices.
(b) Recursive — build a partition by deciding which parts to include; this is classical subset-sum-style recursion.
(c) Pair — try each pair $(i, j)$
**Q3.** In Chapter 1, we introduced the problem "Given an integer array of length $n$

Hint
Subarrays are identified by $(l, r)$

**Answer:**


```
BruteDivSubarray(a, k):
  best = 0
  for l from 1 to n:
    for r from l to n:
      total = sum a[l..r]
      if total mod k == 0:
        if (r - l + 1) > best:
          best = r - l + 1
  return best
```


Naive complexity: $O(n^3)$
**Q4.** When is brute force the *intended* solution on a contest, rather than a stepping stone?


**Answer:** When the constraints are small enough that brute force fits in the time budget. For $n \le 20$
### Application Problems


**Q1.** You are given an array $a_1, \dots, a_n$

Hint
Use subset enumeration with a bitmask.


**Answer:**


```
CountSubsetsWithSum(a, T):
  count = 0
  for mask from 0 to (1 &#x3C;&#x3C; n) - 1:
    total = 0
    for i from 0 to n-1:
      if bit i of mask == 1:
        total = total + a[i+1]
    if total == T:
      count = count + 1
  return count
```


Complexity: $O(2^n \cdot n)$
**This exercise connects back to Chapter 1:** the contract here might include negative $a_i$
**Q2.** Given an $n \times n$

Hint
An arrangement of $n$

**Answer:**


```
BruteRooks(grid):
  best = -infinity
  for each permutation p of [1..n]:
    total = sum of grid[i][p[i]] for i from 1 to n
    if total > best:
      best = total
  return best
```


Complexity: $O(n! \cdot n)$
This problem has a non-brute-force solution: it is the **assignment problem**, solvable in $O(n^3)$
(Weighted assignment via the Hungarian / Kuhn–Munkres algorithm is a separate technique, not covered in this book — see Chapter 12 for the unweighted bipartite matching case.)


**Q3.** Consider the Scheduling Problem from Section 2.3. Write a stress-testing framework that compares the brute force against any future solution you write. Describe each component (the generator, the comparison loop).


Hint
The generator should produce small random instances (small $n$

**Answer:**


**Generator.** Pick $n$
**Comparison loop.**


```
while true:
  jobs = Generator()
  ans_brute = BruteForceScheduling(jobs)
  ans_fast  = FastScheduling(jobs)
  if ans_brute != ans_fast:
    print jobs
    print "brute:", ans_brute, "fast:", ans_fast
    break
```


**Small-input bias.** Why $n \le 6$
**Looking ahead.** We will reuse exactly this framework in Chapter 6 when we test our greedy solution against this brute force, and again in Chapter 10 when we test the DP, and again in Chapter 14 when we test the segment-tree-accelerated DP. *Each time, we will need this brute force as the trusted oracle.* This is a concrete demonstration of why Chapter 2 is foundational.


### Think Deeper


**Q1.** In Section 2.4 we listed five brute force templates. Propose a sixth, different from all five. Give an example problem it would solve.


**Discussion:** One candidate: **interval enumeration**. Many problems have candidate answers that are intervals $[l, r]$
**Q2.** Consider a problem where brute force is $O(2^n)$
**Discussion:** This is the **meet in the middle** technique. Split the $n$
Notice: meet in the middle is still "brute force" in spirit. It's brute force over subsets, just organized to exploit a structural shortcut (the two halves are independent). This is exactly what the "brute force → optimize" loop produces: the brute force establishes the correct enumeration, and the optimization reorganizes the search.


**Q3.** The Scheduling Problem brute force is $O(2^n \cdot n \log n)$
**Discussion:** Several possible optimizations, each a different flavor:


- **Prune infeasible prefixes.** Use a recursive enumeration (backtracking) and prune any partial subset that is already infeasible. Instead of enumerating $2^n$
**Incremental sorted insertion.** When adding a job to a subset, don't re-sort; insert into a sorted list. This brings per-subset work down to $O(n)$
**Bit tricks.** Represent subsets as 64-bit integers. Feasibility check and profit sum using bit operations. This gives you 8× to 16× constant factor speedup — often enough to turn a TLE into an AC.


Each of these is a pure brute force speedup — no new algorithm, just engineering. Sometimes, on a contest, these are enough. More often, they buy you time while you think of a real algorithmic improvement. Both are competitive programming skills.


This also connects to a deeper theme we will revisit throughout the book, especially in Chapter 26: **"optimization" is a spectrum, not a binary.** Sometimes a constant-factor speedup is enough. Sometimes you need a logarithmic improvement. Sometimes you need a totally different algorithm. Knowing which to reach for is judgment, and judgment comes from practice.


## Chapter Summary


**Brute force first** is not a beginner's habit. It is the professional's first move. A brute force solution enumerates candidate answers, checks each against the rules, and aggregates — directly from the contract we extracted in Chapter 1. Brute force gives us a correctness oracle, a stress-testing anchor, edge-case robustness, and a visible bottleneck to optimize against.


We introduced five brute force templates — subset, permutation, pair/triple, recursive, state — and will return to each throughout the book. The Scheduling Problem made its first appearance as **Thread A, Chapter 2**: the $O(2^n \cdot n \log n)$
We also introduced **stress testing** — using brute force as a policeman against more complex solutions. This technique will be invoked constantly going forward, and its value grows as the algorithms we study get harder to reason about.


The next chapter connects this directly to contest reality: given the constraints in the problem, *is* brute force fast enough? And if not, what complexity do we need to aim for? Chapter 3 makes the "budget" part of the brute force → optimize loop precise. By the end of Chapter 3, you will look at a problem with $n \le 10^5$© Socratopia — socratopia.app← PreviousHow to Read a ProblemNext →Complexity Budget Discipline•*The chapter closes noting that constant-factor engineering sometimes flips a TLE to AC without any new algorithm. Knowing when to tune versus when to redesign is itself a competitive programming skill.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 3: Complexity Budget Discipline


In Chapter 2, we claimed that brute force for the Scheduling Problem — $O(2^n \cdot n \log n)$
This chapter turns that intuition into discipline. By the end, you will look at a problem statement, note the value of $n$
This is **complexity budget discipline**, and it is the difference between competitors who finish their rounds on time and competitors who always submit one problem too late.


## 3.1 The Budget Principle


Modern judges run your program on hardware that can do, very roughly, $10^8$
### Definition: Complexity Budget


A problem's **complexity budget** is the maximum number of elementary operations your program may perform before exceeding the time limit. Given a time limit $T$
In plain language, this means: if the time limit is 1 second, you get about 100 million operations. If it is 2 seconds, about 200 million. If it is 3 seconds, about 300 million.


These are rough rules of thumb. In practice, code written in C++ with inner loops doing integer arithmetic and array accesses gets closer to $10^9$
**When in doubt, aim for $10^8$ This is the competitive programming default.


## 3.2 From $n$
Here is the master table of the book. Memorize it.


| Constraint on $n$
Time limit 1s → ops budget | Target complexity |
|---|---|
||
||
||
||
||
||
||
||
||
||
||

---

# Chapter 4: Recursion Fundamentals


A recursive function is a function that calls itself. Described that way, it sounds simple — and often it is. But recursion is also the gateway to some of the most powerful techniques in this book. Dynamic programming (Chapters 5, 10, 19) is recursion with memory. Backtracking (used throughout competitive programming) is recursion with pruning. Divide and conquer (Chapter 13's Floyd-Warshall, Chapter 17's suffix arrays, and several segment-tree operations in Chapter 14) is recursion with a combining step.


In this chapter we start with recursion in its purest form: no memoization yet, no cleverness, just the direct translation of a recursive definition into code. We'll analyze recursion trees to understand when recursion is efficient (divide and conquer) and when it explodes (overlapping subproblems). And in the second half, we'll meet **Thread C of this book — the Fibonacci recurrence** — and see exactly how recursion fails on it, which will motivate memoization in Chapter 5.


## 4.1 The Structure of Recursion


A well-formed recursive function has two parts: **base cases** that stop the recursion, and **recursive cases** that reduce the problem to smaller instances of itself.


### Definition: Base Case and Recursive Case


The **base case** of a recursive function is the input (or set of inputs) for which the answer is directly returned, without any recursive call. The **recursive case** is the input for which the function calls itself on a smaller subproblem, then combines the results.


In plain language, this means: every recursion must have a termination condition (otherwise it recurses forever), and the recursive calls must be on strictly smaller subproblems (otherwise the termination condition never triggers).


### A Simple Example: Factorial


The factorial function $n! = n \cdot (n-1) \cdot (n-2) \cdots 1$
$n! = \begin{cases} 1 &#x26; \text{if } n = 0 \\ n \cdot (n-1)! &#x26; \text{if } n \ge 1 \end{cases}$ is the golden ratio.

---

# Chapter 5: From Recursion to Dynamic Programming — Memoization


Chapter 4 closed with a puzzle. The Fibonacci recursion is perfectly correct, just one line that follows the mathematical definition:


```
Fib(n):
  if n == 0: return 0
  if n == 1: return 1
  return Fib(n-1) + Fib(n-2)
```


And yet — for $n = 50$
Meanwhile, we showed that there are *only* $O(n)$
In this chapter, we fix this. We introduce **memoization**, the single idea that converts most exponential recursions into polynomial ones. It is one line of code for one-line gain, and it is the gateway to dynamic programming — the single most important technique in competitive programming.


## 5.1 The Core Idea


When a function is called on an input it has already computed, return the cached answer. When it is called on a new input, compute, store in the cache, and return. This is memoization.


### Definition: Memoization


**Memoization** is the technique of caching the results of function calls so that identical subsequent calls return the cached result rather than recomputing.


In plain language, this means: you add a dictionary (or array) to your function; check the dictionary before computing; write to the dictionary after computing.


### Memoized Fibonacci


```
memo = empty dictionary

MemoFib(n):
  if n in memo:
    return memo[n]
  if n == 0: return 0
  if n == 1: return 1
  result = MemoFib(n-1) + MemoFib(n-2)
  memo[n] = result
  return result
```


Three new lines: the initial cache, the cache check at the top, and the cache write before return. That's it.


### What Happens Now


Trace `MemoFib(5)`:


```
MemoFib(5)
  MemoFib(4)
    MemoFib(3)
      MemoFib(2)
        MemoFib(1) = 1
        MemoFib(0) = 0
        result: 1; memo = {2: 1}
      MemoFib(1) = 1
      result: 2; memo = {2: 1, 3: 2}
    MemoFib(2) → cache hit, returns 1
    result: 3; memo = {..., 4: 3}
  MemoFib(3) → cache hit, returns 2
  result: 5; memo = {..., 5: 5}
```


Each `MemoFib(k)` value is computed exactly once. Total recursive calls: $O(n)$
We went from $O(\phi^n) = O(1.618^n)$
That's what one line of caching bought us.


## 5.2 When Memoization Applies


Memoization helps when a recursion has the property we called **overlapping subproblems** in Chapter 4.4: the same subproblem is solved more than once during the recursion tree's traversal.


There's a more precise way to say this:


### Definition: Optimal Substructure


A problem has **optimal substructure** if an optimal solution to the problem can be constructed from optimal solutions to smaller subproblems of the same type.


In plain language, this means: if I know the answer to smaller versions of the problem, I can combine them to get the answer to the bigger version — without revisiting the smaller subproblems' *internals*, just using their answers.


### Definition: Dynamic Programming (DP)


**Dynamic programming** is the technique of solving a problem by combining optimal substructure with memoization (or its iterative cousin, **tabulation**) to eliminate redundant computation on overlapping subproblems.


DP = optimal substructure + memoization. Two properties in combination.


Both are needed. Optimal substructure without overlap (like merge sort) doesn't benefit from memoization. Overlap without optimal substructure (like some recursive exhaustive search without a composable answer) can't reuse subproblem results meaningfully.


When both hold, DP converts a $O(\text{tree size})$
## 5.3 The Top-Down vs. Bottom-Up Dichotomy


There are two ways to implement dynamic programming, and both are worth knowing.


### Top-Down: Memoized Recursion


This is what we did above. The function is recursive. It calls itself; the cache prevents repeated computation.


**Pros:**


- Closely mirrors the mathematical recurrence.
- Only computes subproblems that are actually needed.
- Easier to write and verify correctness.


**Cons:**


- Recursion overhead (stack frames, function calls).
- Deep recursion may overflow the stack.
- Harder to release memory incrementally.


### Bottom-Up: Tabulation


Start from the base cases and iteratively build up to the answer.


```
TabFib(n):
  if n == 0: return 0
  if n == 1: return 1
  dp = array of size n+1
  dp[0] = 0
  dp[1] = 1
  for i from 2 to n:
    dp[i] = dp[i-1] + dp[i-2]
  return dp[n]
```


**Pros:**


- No function call overhead.
- No stack depth concerns.
- Easy to optimize space (see Section 5.5).
- Naturally fast constants.


**Cons:**


- Requires you to figure out the right order to compute subproblems (easy for Fibonacci, nontrivial for harder DPs).
- Computes all subproblems, even ones that might not be needed.


### Which Should I Use?


**Start with top-down** while you're getting comfortable with the recurrence. Prove correctness by thinking recursively. Once it works, consider rewriting as bottom-up if you need the performance gain or simpler memory management.


In competitive programming, both are used constantly. Strong competitors can fluently go between them.


### Definition: State and Transition


In a DP solution, the **state** is the set of variables that identifies a subproblem (what $n$
In plain language, this means: a DP solution is fully specified by (1) what the state variables are, (2) the transition rule, (3) the base cases, (4) the order of evaluation, and (5) the answer extraction (which state gives the final answer).


This 5-part framework will guide the rest of the chapter and every DP in the book.


## 5.4 Designing a DP: A Worked Example


Let's design a DP from scratch on the grid-path problem from Chapter 4's exercises.


### The Problem


> **Grid Paths.** In an $m \times n$


### Step 1: Identify the State


What determines a subproblem? The position $(i, j)$
### Step 2: Write the Recurrence


Any path to $(i, j)$
$P(i, j) = P(i-1, j) + P(i, j-1)$← PreviousRecursion FundamentalsNext →Greedy Algorithms•*The chapter closes with rolling arrays — when a DP only looks back a fixed window you can compress the whole table to that window. Want to convert the coin-change DP from memoization to a rolling-array solution together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 6: Greedy Algorithms


Dynamic programming (Chapter 5) solves a huge class of optimization problems by enumerating all relevant subproblems and combining their answers. It's powerful, but it's expensive — the state space can be large, and for many problems the memory or time is too much.


**Greedy algorithms** take a radically different approach. Instead of computing every subproblem, they make one locally-best choice at each step and commit to it. They never reconsider. They are short, fast, and often elegant.


They are also frequently *wrong*. A greedy algorithm that looks natural can give suboptimal answers on adversarial inputs. The art of greedy design is knowing when the greedy choice is provably correct — and proving it, rigorously, before you write code.


In this chapter we build that art. We'll see the classical greedy success stories, learn the **exchange argument** that certifies correctness, and catalog the failure modes that catch beginners. And we'll revisit the **Scheduling Problem (Thread A)** for the second time — not with the $O(2^n \cdot n \log n)$
## 6.1 What Greedy Means


A greedy algorithm builds a solution step by step. At each step, it chooses the option that looks best "right now" without considering how it will affect future steps.


### Definition: Greedy Algorithm


A **greedy algorithm** is one that constructs its solution incrementally, at each step selecting the option that maximizes (or minimizes) an immediate, local criterion — and never revising past choices.


In plain language, this means: take the best step *now*, repeatedly, and hope that the accumulated local-best steps give the overall best.


The key words are "hope" and "criterion." A greedy algorithm works if, and only if, its criterion is well-chosen — if the locally-best step is *also* consistent with a globally-optimal solution. When the criterion is wrong, greedy fails.


### Why Greedy Is Fast


A greedy algorithm usually makes $n$
### Why Greedy Is Dangerous


The correctness of greedy depends on a problem-specific structural property: that the locally-best step is never worse than any step that a globally-optimal solution would take. This property does not hold in general — most problems don't admit a correct greedy. When it does hold, it's usually provable via an **exchange argument** (Section 6.3).


Beginners often fall into this trap: they see a problem, propose a natural greedy, submit, and get wrong answer. The fix is not to abandon greedy — it's to train yourself to *always* sanity-check the greedy criterion before submitting.


## 6.2 A Canonical Success: Activity Selection


Let's warm up with a classical problem where greedy works.


### The Problem


> **Activity Selection.** You have $n$


### The Greedy


**Greedy criterion:** Among all activities whose start time is at or after the end of the last chosen activity, choose the one with the smallest end time.


Implementation:


```
Sort activities by end time (ascending).
selected = empty
lastEnd = -infinity
for each activity (s, e) in sorted order:
  if s >= lastEnd:
    add this activity to selected
    lastEnd = e
return selected
```


Complexity: $O(n \log n)$
### Does It Work?


Let's hand-check on a small input:


$(s, e)$
After sorting by end time: $(1, 4), (3, 5), (0, 6), (5, 7), (3, 9), (5, 9), (6, 10), (8, 11), (8, 12), (2, 14), (12, 16)$
Greedy trace:


- Pick (1, 4). lastEnd = 4.


Selected: (1, 4), (5, 7), (8, 11), (12, 16). Four activities. Is this maximum? The careful reader can check there's no way to fit five non-overlapping activities.


But why does "sort by end time" work? Couldn't "sort by start time" or "sort by duration" also be reasonable?


### Why Earliest End Time Is the Right Criterion


**Exchange argument.** Suppose the greedy picks activity $G_1$
Why? $G_1$
Now the solution $G_1, O_2, \ldots, O_k$
Recursively apply the same argument to $O_2, \ldots, O_k$
### Definition: Exchange Argument


An **exchange argument** is a proof technique for greedy correctness. To prove a greedy is optimal, you show that any optimal solution can be transformed — by exchanging one of its elements for the greedy's choice — into another optimal solution that includes the greedy's first choice. Then apply the argument recursively.


In plain language, this means: "Whatever an optimal solution does, my greedy's first choice is at least as good — and I can prove it by swapping."


The exchange argument is the most common correctness proof for greedy algorithms. When you design a greedy, always attempt the exchange argument before trusting it. If you can't prove it, your greedy might be wrong.


### Common Misconception


"Greedy and dynamic programming are interchangeable; greedy is just faster." This is false. DP applies broadly. Greedy applies narrowly — only when the locally-best choice is provably consistent with some globally-optimal solution. Many problems where greedy "seems" right are actually DP problems; the greedy gives wrong answers on specific inputs. Always prove the greedy, or at a minimum stress-test it against DP or brute force.


## 6.3 Building Intuition: When Does Greedy Work?


There are a few structural patterns where greedy tends to work. Learning to recognize them is half the skill.


### Pattern 1: "Sort by a criterion, then take in order."


This is the pattern above (activity selection). You sort by end time. You iterate and take whatever fits. It works when the exchange argument applies.


### Pattern 2: "At each step, choose what minimizes future regret."


Example: the fractional knapsack. With fractional knapsack (where you can take fractions of items), the optimal greedy is "take items in decreasing order of value-per-unit-weight, taking as much as possible."


Fractional knapsack works greedily. But **0/1 knapsack** (where items are indivisible) does *not* — the natural greedy ("take the item with highest value-per-weight") can fail. Example: $n = 3$
The difference: fractional knapsack's local choice (include one more unit of the best item) truly doesn't affect future choices' feasibility (since we can always split). 0/1 knapsack's choice affects feasibility non-trivially (taking a big item uses up capacity that smaller items could share).


### Pattern 3: "Build a matroid / matroid-like structure."


This is formal and deep. A **matroid** is an abstract structure where greedy always works. Activity selection, MST (minimum spanning tree, Chapter 15), and several other classical problems have matroid structure. The formal theory is beautiful but outside this book's scope — consult a matroid theory reference if curious. For competitive programming, "does this problem have matroid structure?" is rarely the right question; "can I find an exchange argument?" is.


### Pattern 4: "The problem has an intrinsic priority."


When an item has a natural priority that dictates ordering (earliest deadline, smallest cost, etc.), and the priorities are independent (one item's priority doesn't change based on what else is chosen), greedy often applies.


## 6.4 Thread A Returns: Scheduling with Greedy


Back to our running Thread A problem. We had:


> **The Scheduling Problem.** $n$


In Chapter 2, we solved this with brute force in $O(2^n \cdot n \log n)$
### The Greedy


**Greedy criterion:** Sort jobs by profit in decreasing order. Process each in turn. For each, try to schedule it: pick the latest available time slot $t$
Intuition: high-profit jobs first. Each such job gets the latest-available slot (to leave earlier slots free for future jobs with earlier deadlines).


### A First Pass


```
sort jobs by profit descending
max_deadline = max d_i over all jobs
slot = array of size max_deadline + 1 (all false)
total_profit = 0
for each job (d, p) in sorted order:
  for t from d down to 1:
    if not slot[t]:
      slot[t] = true
      total_profit += p
      break
return total_profit
```


Complexity: $O(n \log n)$
### Does It Work?


Let's revisit Chapter 2's example: $n = 3$


Total profit: 17. Matches the brute force answer from Chapter 2.


### Why It Works: Exchange Argument


**Claim.** The greedy schedules a set of jobs of maximum total profit.


**Proof sketch (exchange argument).** Let $G$
Step 1: Both $G$
Step 2: Suppose some job $j^*$
Step 3: By the time the greedy processes $j^*$
Step 4: In the optimal solution $O$
Step 5: Swap out $j^*$
Iterate the argument: for every job in $O \setminus G$
This is informal — a careful proof requires bookkeeping — but the idea is the standard exchange. The full formal proof is a nice exercise in combinatorial reasoning and appears in many algorithms texts.


### Thread A Progress


- **Chapter 2: Brute force.** $O(2^n \cdot n \log n)$
**Chapter 6 (now): Greedy.** $O(n \log n)$
Coming: Chapter 10 (DP for a more general version), Chapter 14 (segment tree), Chapter 26 (synthesis).


Our complexity jumped by orders of magnitude. The problem, though, is exactly the same.


> **Scope Caveat for Thread A.** The greedy algorithm we just developed solves the **unit-time scheduling with deadlines** variant: every job takes exactly one time unit, and each has a deadline after which it cannot be scheduled. This is a *special case* of Thread A's general scheduling problem. For the full problem (jobs with arbitrary start/end times and weights), greedy fails — we'll need dynamic programming (Chapter 10). See the comparison at the end of Chapter 26.


## 6.5 Greedy Failure Modes


Let us now catalog the common pitfalls.


### Failure 1: "Greedy doesn't work on this problem."


The most important case. Some problems that look greedy-friendly actually require DP. 0/1 knapsack is the canonical example. Another: given jobs with deadlines, profits, *and durations* (not all 1), the scheduling problem becomes NP-hard in general — no polynomial greedy works.


**Rule:** If you can't prove the greedy correct via exchange argument (or equivalent), don't trust it. Stress test against brute force.


### Failure 2: Wrong greedy criterion.


The problem admits *some* greedy, but your choice of criterion is wrong.


Example: Coin change (minimum coins). Greedy "take the largest coin that fits" works for standard coin denominations (US, EU, most real currencies). But with denominations like {1, 3, 4} and target 6, greedy takes 4 + 1 + 1 = 3 coins, while optimal is 3 + 3 = 2 coins.


**Rule:** Verify your criterion on adversarial inputs. Simple coin denominations? Try {1, 7, 10} with target 14. Simple scheduling? Try overlapping cases.


### Failure 3: Greedy is correct but implementation is wrong.


Sometimes the algorithm is right but the code has off-by-one errors (e.g., strict vs. non-strict inequality), tie-breaking bugs (ties handled differently), or incorrect sort order. Stress test to catch these.


### Failure 4: The problem admits a greedy but it's not the "obvious" one.


Some problems have greedy solutions that are non-obvious. For instance, Huffman coding (optimal prefix codes) is a greedy: at each step, merge the two smallest-probability nodes. It takes some work to see this is correct; the naive "big first" or "small first" greedy doesn't work.


**Note — Huffman uses a distinct greedy template:** *repeatedly merge the two smallest elements via a priority queue*. This is **not** one of the five brute-force templates from Chapter 2; it's a fresh pattern worth knowing separately.


**Rule:** If the problem looks like it *should* have a greedy but the obvious criteria all fail, look for a less obvious one. Data structures (priority queues) often indicate that a non-trivial greedy exists.


## 6.6 How to Design a Greedy (Workflow)


When a problem smells greedy, use this workflow.


1. **Propose a criterion.** What local choice seems best? (Largest first? Earliest deadline? Smallest cost?)
2. **Hand-trace on examples.** Does the criterion give the right answer on small cases?
3. **Try to prove correctness via exchange argument.** If any element of the optimal solution is different from the greedy's choice, can you exchange without loss?
4. **Stress test against brute force.** Generate random small inputs. Compare. If they match on thousands of inputs, evidence grows (not proof, but strong).
5. **If correctness is shaky, switch to DP.** DP is slower but reliable.


This workflow is crucial. Steps 2–4 — hand-check, prove, stress test — separate a correct greedy from a plausible one.


## 6.7 Exercises


### Concept Check


**Q1.** For the activity selection problem in Section 6.2, give a counterexample to the "sort by start time" greedy.


**Answer:** Consider activities $(0, 100), (1, 2), (3, 4), (5, 6)$
Optimal: skip (0, 100), take (1, 2), (3, 4), (5, 6). Total: 3.


"Sort by start time" fails.


**Q2.** For 0/1 knapsack with items $(v, w) = (60, 10), (100, 20), (120, 30)$
**Answer:** Value/weight ratios: 6, 5, 4.


Greedy: pick item 1 (weight 10, value 60), pick item 2 (weight 30 total, value 160), skip item 3 (weight 60 > 50, doesn't fit). Total: 160.


Optimum: pick items 2 and 3 (weight 50, value 220). Total: 220.


Greedy fails. This is why 0/1 knapsack is a DP problem (Chapter 10).


**Q3.** Cash register cashier with denominations {1, 5, 10, 25} and target 30. What does the "largest first" greedy give? Is it optimal?


**Answer:** Largest first: 25 + 5 = 30, using 2 coins. Optimal: also 2 coins. Greedy wins.


With denominations {1, 5, 10, 25}, greedy "largest first" is provably optimal for any target. This is because these denominations form a "canonical" system. But with {1, 3, 4} and target 6, greedy gives 4 + 1 + 1 = 3 coins, while optimal is 3 + 3 = 2. Non-canonical systems need DP.


**Q4.** In the Scheduling Problem from Section 6.4, what is the greedy's time complexity using a naive implementation (scan for the latest free slot)?


**Answer:** $O(n \log n)$
Faster: use a DSU (disjoint set union, Chapter 15) to find the "next free slot" in near-constant amortized time. This brings it to $O(n \log n)$
**Q5.** True or false: "If an exchange argument proves greedy correct on the first choice, the greedy is correct for the whole problem."


**Answer:** This requires clarity. The exchange argument on the first choice shows that *some* optimal solution contains the greedy's first choice. To fully prove greedy correctness, you then argue recursively on the remaining problem (after making the first choice, the rest is a smaller instance of the same problem, and the greedy's second choice is correct by the same argument).


So: the exchange argument applies to each step, proved recursively. The key insight is that after the first greedy choice, the reduced problem still admits the same greedy criterion — an "induction step."


### Application Problems


**Q1.** You have $n$

Hint
Think of it as a Huffman-style problem. At each step, join the two shortest cables.


**Answer:**


**Greedy:** repeatedly join the two shortest cables. Use a min-heap (priority queue).


```
heap = min-heap of lengths
cost = 0
while size(heap) > 1:
  a = pop min
  b = pop min
  c = a + b
  cost += c
  push c
return cost
```


Complexity: $O(n \log n)$
**Proof (sketch via exchange).** In any optimal solution, the two shortest cables must be joined at some point. Joining them *first* is at least as good: the combined cable is then counted in every subsequent join, and this sum contribution is minimized if we do it as early as possible with small lengths. Formally, this is Huffman coding in disguise — the two lowest-weight items are always siblings at the bottom of the optimal binary merge tree.


**This problem echoes Chapter 5's themes:** we're "combining" subproblem answers, but instead of DP, we use greedy because the structure permits it. Priority queue is the enabling data structure.


**Q2.** (Fractional knapsack.) Given $n$

Hint
Sort by value/weight ratio descending. Take items fully while they fit; take a fraction of the next one.


**Answer:**


```
sort items by v/w descending
total = 0
remaining = W
for each item (v, w):
  if w &#x3C;= remaining:
    total += v
    remaining -= w
  else:
    total += v * (remaining / w)
    remaining = 0
    break
return total
```


Complexity: $O(n \log n)$
**Proof.** The item with highest $v/w$
This contrasts with 0/1 knapsack (Chapter 10), which greedy fails on. The difference: here, fractional amounts let us "fill the gap" perfectly.


**Q3.** (Scheduling variant.) $n$

Hint
Think: if you have jobs $(t_a, t_b)$

**Answer:**


**Greedy:** sort jobs by running time ascending, process in that order.


**Proof.** Consider two adjacent jobs in the schedule with times $t_a, t_b$
If we swap the order: $T + t_b$
The first order is better iff $t_a &#x3C; t_b$
By this "local swap" argument, the globally optimal schedule sorts jobs by running time ascending.


Complexity: $O(n \log n)$
**Q4.** Given $n$

Hint
This is a harder scheduling variant. Consider: sort by deadline; maintain a priority queue of chosen jobs; if a new job doesn't fit, swap with the longest already-chosen job if that makes things better.


**Answer:**


**Greedy (classical):**


1. Sort jobs by deadline ascending.
2. Maintain a max-heap of processing times of chosen jobs. Maintain the running total time.
3. For each job:
- **Million tests of size $\le 10$ is strong evidence that the greedy is correct for small inputs. If an adversary has an input where greedy fails, that input is usually findable on random tests of size $\le 10$
**But not guaranteed.** Some greedy failures appear only on specific adversarial structures (e.g., inputs where ties are broken unusually). Random testing may not hit them.
- **Extreme constraint testing.** Try $n = 1, 2$
**The golden move:** if you have time, also implement a DP and stress test that. DP is slower but systematic; if it matches the greedy on adversarial tests, you're more confident.


In contest conditions, random stress testing at size ≤ 10 is usually sufficient. In preparation, be more paranoid.


**Q2.** You have a problem where you can prove a greedy works on small inputs but the proof doesn't generalize cleanly to large ones. What's a potential reason? What do you do?


**Discussion:** The greedy might have a "small-$n$
Options:


1. **Find the actual counterexample for some $n$ If you can construct it, you've learned your greedy is wrong.
2. **Switch to DP.** DP is slow but provably correct.
3. **Hybrid.** Greedy for small $n$
**Revisit the criterion.** Sometimes a small tweak (different tie-breaking, different sort key) fixes the greedy.


Stress testing on adversarial inputs (not just random) is essential.


**Q3.** We proved greedy correctness for the Scheduling Problem via exchange argument. Dynamic programming will give the same answer in Chapter 10. If greedy is simpler and faster, why bother with DP?


**Discussion:** Several reasons.


- **Generalization.** Greedy works for this *specific* problem (unit-time jobs). DP generalizes: Chapter 10's DP handles jobs with arbitrary durations, where greedy fails. DP is the technique that works *when greedy doesn't*.
- **Reconstruction.** DP can easily output not just the best profit but also the specific jobs chosen. Greedy does too here, but in complex scenarios DP's table structure makes reconstruction natural.
- **Verification.** DP stress-tests greedy (and vice versa). Having both algorithms for the same problem is a safety net.
- **Proof of concept.** Understanding both gives you a richer mental model. You see the structure of the problem more clearly when you know both solutions.


The answer to "why both?" is: in contests, you'll see problems that look like they should have a greedy but need DP. Knowing to switch is the skill. Thread A in this book demonstrates *the arc*: brute force → greedy → DP → DP + data structure. Each is worth knowing.


## Chapter Summary


Greedy algorithms build solutions step by step by committing to the locally best choice. They are fast and elegant, but dangerously easy to get wrong. The correctness of greedy rests on the **exchange argument**: the claim that the greedy's first choice is consistent with some optimal solution, proved by showing we can swap a non-greedy choice for the greedy one without loss.


We worked through **activity selection** (sort by end time, take non-overlapping) and revisited our **Scheduling Problem for Thread A** (sort by profit, schedule in latest available slot). The greedy scheduling algorithm solved the problem in $O(n \log n)$
We also cataloged the failure modes of greedy: when the problem doesn't admit a greedy (0/1 knapsack), when the criterion is wrong (non-canonical coin systems), and when the implementation has bugs. For every greedy you write, **always attempt the exchange argument; always stress-test.**


In the next three chapters, we shift gears entirely: we leave optimization and enter the world of **graphs**. Chapter 7 introduces BFS and unweighted shortest paths, opening **Thread B — The Social Network**. Graph algorithms are a different flavor of problem-solving, and the patterns we've built (read the contract, budget the complexity, pick the right tool) will carry us directly in.

© Socratopia — socratopia.app← PreviousFrom Recursion to Dynamic Programming — MemoizationNext →Breadth-First Search and Unweighted Shortest Paths•*Every greedy you write needs an exchange argument before you trust it — want to try constructing one together for a problem you have already seen, and then stress-testing it?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 7: Breadth-First Search and Unweighted Shortest Paths


For the first six chapters, our problems have been about optimization over a sequence or a small combinatorial space — jobs, coins, subarrays. Now we turn to a new kind of structure: **graphs**. A graph is just a set of nodes and connections between them, but that simple abstraction captures an enormous range of real-world problems: social networks, roads, dependencies between tasks, transitions in a game, relationships between any two things.


This chapter introduces the first graph algorithm every competitive programmer learns: **breadth-first search (BFS)**. It's simple to implement, easy to analyze, and surprisingly versatile — it solves not just "can I reach there from here?" but also the entire class of **unweighted shortest path problems**.


And we begin **Thread B** — The Social Network. A graph of $n$
## 7.1 Graphs: Vocabulary and Representation


### Definition: Graph


A **graph** $G = (V, E)$
- A graph is **undirected** if edges have no direction (edge $\{u, v\}$
A graph is **directed** (a **digraph**) if edges have a direction (arc $(u, v)$
A graph is **weighted** if each edge has an associated number (weight, cost, length).
- A graph is **simple** if it has no self-loops (edges from a vertex to itself) and no multi-edges (two edges between the same pair of vertices).


Throughout competitive programming, $|V|$
### Two Main Representations


**Adjacency list.** For each vertex $u$

```
adj = array of n lists
for each edge (u, v):
  adj[u].append(v)
  // for undirected: adj[v].append(u)
```


Iteration over a vertex's neighbors: $O(\deg(u))$
**Adjacency matrix.** A 2D array $A$

```
A = n x n array
for each edge (u, v):
  A[u][v] = 1
  // for undirected: A[v][u] = 1
```


Iteration over all neighbors of $u$
### When to Use Which


- $n \le 10^3$
$n \ge 10^5$
Algorithms like Floyd-Warshall (Chapter 13) naturally use adjacency matrix.
- BFS, DFS, Dijkstra: use adjacency list.


**Complexity budget check (Chapter 3 reflex):** at $n = 10^5$
## 7.2 Breadth-First Search


BFS explores a graph in "layers": start at a source, visit all its neighbors, then their unvisited neighbors, then the next layer, and so on — until no unvisited reachable vertices remain.


### Definition: Breadth-First Search


**BFS** from a source vertex $s$
In plain language, this means: you process vertices in the order they are discovered. First the source. Then all neighbors of the source. Then all unvisited neighbors of those. And so on.


### The Algorithm


```
BFS(adj, s):
  n = number of vertices
  dist = array of size n, initialized to infinity
  dist[s] = 0
  queue = new queue
  queue.enqueue(s)
  while queue is not empty:
    u = queue.dequeue()
    for each v in adj[u]:
      if dist[v] == infinity:
        dist[v] = dist[u] + 1
        queue.enqueue(v)
  return dist
```


After BFS completes, `dist[v]` is the number of edges in the shortest path from $s$
### Trace on a Small Graph


Vertices: $\{1, 2, 3, 4, 5, 6\}$
Initial: `dist = [0, ∞, ∞, ∞, ∞, ∞]`, queue = [1].


- Dequeue 1. Visit neighbors 2, 3. `dist[2] = 1, dist[3] = 1`. Queue: [2, 3].
- Dequeue 2. Visit neighbors 1 (already visited), 4. `dist[4] = 2`. Queue: [3, 4].
- Dequeue 3. Visit neighbors 1, 4 (both visited), 5. `dist[5] = 2`. Queue: [4, 5].
- Dequeue 4. Visit neighbors 2, 3 (both visited). Queue: [5].
- Dequeue 5. Visit neighbors 3 (visited), 6. `dist[6] = 3`. Queue: [6].
- Dequeue 6. Visit neighbors 5 (visited). Queue: [].


Final: `dist = [0, 1, 1, 2, 2, 3]`.


### Complexity


Each vertex is enqueued at most once: $O(n)$
**Total BFS complexity: $O(n + m)$ Linear in the size of the graph. Excellent.


This is a critical baseline. When you see a graph problem with $n, m \le 2 \cdot 10^5$
## 7.3 Thread B Begins: Shortest Chain of Introductions


Here is our first problem in Thread B.


### The Problem


> **Shortest Chain of Introductions.** A social network has $n$


### Modeling as a Graph


Vertices are people. Edges are friendships. The problem is: find the shortest path from $a$
The graph is undirected because friendship is symmetric. The graph is unweighted because we count introductions, not weighted distances.


### Why BFS?


An unweighted shortest path in a graph is exactly what BFS computes. Run BFS from $a$

```
ShortestChain(adj, a, b):
  dist = BFS(adj, a)
  if dist[b] == infinity:
    return -1
  return dist[b]
```


Complexity: $O(n + m)$
### Common Misconception


"BFS works only on trees." BFS works on any graph — directed, undirected, with cycles, disconnected. What BFS gives you is specifically the shortest **unweighted** distance: the number of edges. It does *not* give you shortest path with edge weights (that's Dijkstra — Chapter 13).


Another common misconception: "BFS finds all simple paths." It does not. BFS visits each vertex once and gives you the distance to it, not a list of all paths. Enumerating all simple paths is an exponential-time problem in general.


## 7.4 Variations: Multi-Source BFS and BFS on Grids


### Multi-Source BFS


Sometimes the problem has multiple starting points, and you want the distance from "any of them" to every other vertex.


> **Example.** An $n \times m$


You could run BFS from each fire and take the minimum. That's $O(k \cdot (nm))$
**Multi-source BFS:** initialize the queue with *all* fire cells (with distance 0). Run standard BFS. The result is exactly the distance from each cell to the nearest fire.


```
MultiSourceBFS(adj, sources):
  dist = array of size n, all infinity
  queue = empty
  for s in sources:
    dist[s] = 0
    queue.enqueue(s)
  while queue not empty:
    u = queue.dequeue()
    for v in adj[u]:
      if dist[v] == infinity:
        dist[v] = dist[u] + 1
        queue.enqueue(v)
  return dist
```


Complexity: $O(n + m)$
### Definition: Multi-Source BFS


**Multi-source BFS** is a variant of BFS started simultaneously from multiple sources, producing for each vertex its distance to the nearest source.


### BFS on Grids


Grids are a special case. Each cell is a vertex; each cell has up to 4 neighbors (up, down, left, right). We don't build an explicit adjacency list; we compute neighbors on the fly.


```
GridBFS(grid, sr, sc):
  n, m = grid dimensions
  dist = n x m array, all infinity
  dist[sr][sc] = 0
  queue = [(sr, sc)]
  while queue not empty:
    (r, c) = queue.dequeue()
    for each (dr, dc) in [(1,0),(-1,0),(0,1),(0,-1)]:
      nr, nc = r+dr, c+dc
      if 0 &#x3C;= nr &#x3C; n and 0 &#x3C;= nc &#x3C; m and
         grid[nr][nc] is passable and dist[nr][nc] == infinity:
        dist[nr][nc] = dist[r][c] + 1
        queue.enqueue((nr, nc))
  return dist
```


Complexity: $O(n \cdot m)$
This is the standard template for "shortest path on a grid" problems. Common variants: 8-directional movement (add 4 diagonal neighbors); weighted cells (switch to Dijkstra, Chapter 13); multi-agent (state includes positions of all agents).


## 7.5 The State Graph Pattern


Some problems don't look like graphs at first glance but become graphs when you think of the problem's **state space**.


### Definition: State Graph


A **state graph** for a problem is a graph whose vertices are the problem's states, and whose edges are the allowed transitions between states.


In plain language, this means: even if the problem doesn't mention "graphs" or "vertices," if it has a state (a configuration of the system) and rules for moving between states, it's a graph, and you can apply graph algorithms like BFS.


### Example: Word Ladder


> **Problem.** Given a start word, an end word, and a dictionary of valid words (all of length $L$


State graph: vertices are dictionary words. Edges: two words are connected iff they differ by exactly one letter. BFS from start to end gives the answer.


Complexity: $O(|dict|^2 \cdot L)$
### Example: 15-Puzzle Minimum Moves


> **Problem.** A $4 \times 4$


State graph: vertices are the $16! / 2 \approx 10^{13}$
BFS works in principle but $10^{13}$
### Example: Bitmask States


> **Problem.** A robot in a grid must collect all keys before reaching the exit. Keys are specific cells. What's the minimum number of moves?


State = (current position, bitmask of keys collected so far). Transitions: move to a neighbor (no bitmask change) or pick up a key (bitmask update).


State space: $O(n \cdot m \cdot 2^k)$
This is a preview of Chapter 19's bitmask DP, but in a BFS context.


## 7.6 0-1 BFS (Preview)


BFS assumes unit-weight edges. What if some edges have weight 0 and others weight 1? Standard BFS gives wrong answers. But a variant, **0-1 BFS**, handles this case in $O(n + m)$
The trick: use a **deque** (double-ended queue) instead of a standard queue. When traversing a 0-weight edge, push to the *front*; a 1-weight edge, push to the back. This preserves the invariant that the deque's contents are monotonically non-decreasing in distance.


```
ZeroOneBFS(adj, s):  // adj[u] = list of (v, weight) where weight in {0, 1}
  dist = array, all infinity
  dist[s] = 0
  deque = [s]
  while deque not empty:
    u = deque.pop_front()
    for (v, w) in adj[u]:
      if dist[u] + w &#x3C; dist[v]:
        dist[v] = dist[u] + w
        if w == 0:
          deque.push_front(v)
        else:
          deque.push_back(v)
  return dist
```


We'll see 0-1 BFS applications later (Chapter 13 discusses when to prefer it over Dijkstra). For now: remember that BFS isn't just for unit weights; it generalizes slightly.


## 7.7 Connected Components via BFS


BFS from a vertex $s$
To find all components:


```
FindComponents(adj, n):
  visited = array of size n, all false
  component_id = array of size n, all -1
  components = []
  current_component = 0
  for s from 1 to n:
    if not visited[s]:
      component = []
      queue = [s]
      visited[s] = true
      component_id[s] = current_component
      while queue not empty:
        u = queue.dequeue()
        component.append(u)
        for v in adj[u]:
          if not visited[v]:
            visited[v] = true
            component_id[v] = current_component   // v first visited
            queue.enqueue(v)
      components.append(component)
      current_component += 1
  return components, component_id
```


Complexity: $O(n + m)$
**Note.** In many applications, we need to know *which* component each vertex belongs to, not just the component count. The `component_id` array gives us this in the same pass: `component_id[v] = current_component` is assigned exactly when $v$
### Common Misconception


"Connected components only apply to undirected graphs." For directed graphs, the right concept is **strongly connected components** (SCC, Chapter 9) — where every pair of vertices is reachable from each other. For "weakly connected" directed graphs (ignoring edge directions), BFS on the undirected version works.


## 7.8 Exercises


### Concept Check


**Q1.** Run BFS from vertex 1 on the graph with edges (undirected): $\{1\text{-}2, 2\text{-}3, 3\text{-}4, 4\text{-}1, 5\text{-}6\}$
**Answer:** Vertices 1–4 form a cycle; 5 and 6 form a separate component.


- `dist[1] = 0`
- `dist[2] = 1`, `dist[4] = 1` (both direct neighbors of 1)
- `dist[3] = 2` (via 2 or 4)
- `dist[5] = infinity`, `dist[6] = infinity` (different component)


**Q2.** BFS from vertex 1 on a graph with 100 vertices and 200 edges has what complexity?


**Answer:** $O(n + m) = O(300) = O(1)$
**Q3.** Why does BFS use a queue (FIFO) and not a stack (LIFO)?


**Answer:** The queue ensures vertices at distance $d$
If you used a stack (LIFO), you'd get DFS, which visits vertices in depth-first order and does *not* guarantee shortest paths. Stacks are for DFS (Chapter 8), queues are for BFS.


**Q4.** For the social network problem, if $n = 10^6$
**Answer:** $O(n + m) = 1.1 \cdot 10^7$
In practice, be mindful of constant factors: each BFS iteration involves a queue operation and an adjacency list read. In C++, this is fast (about 10 ns per step). In Python, it's slower (~100 ns per step), and you might need PyPy or numpy tricks for tight limits.


**Q5.** In multi-source BFS, does the order of initial sources in the queue matter?


**Answer:** No. What matters is that all sources have `dist = 0` when BFS begins. Their relative order in the initial queue doesn't affect the final distances, because BFS processes them all before moving to distance 1.


### Application Problems


**Q1.** (Social Network Thread B extension.) You have the friendship graph of $n = 10^5$

Hint
Each query runs its own BFS. How many total operations?


**Answer:**


For each query, run BFS from $a_k$
With $q = 100, n = 10^5, m = 2 \cdot 10^5$
If $q = 10^5$
**Q2.** Grid BFS: given an $n \times m$

Hint
Grid BFS template. Move to 4 neighbors.


**Answer:**


```
GridShortestPath(grid, r1, c1, r2, c2):
  n, m = dimensions
  dist = n x m array, all infinity
  if grid[r1][c1] == '#' or grid[r2][c2] == '#':
    return -1
  dist[r1][c1] = 0
  queue = [(r1, c1)]
  while queue not empty:
    (r, c) = queue.dequeue()
    if (r, c) == (r2, c2):
      return dist[r][c]
    for (dr, dc) in [(1,0),(-1,0),(0,1),(0,-1)]:
      nr, nc = r+dr, c+dc
      if 0 &#x3C;= nr &#x3C; n and 0 &#x3C;= nc &#x3C; m and
         grid[nr][nc] == '.' and dist[nr][nc] == infinity:
        dist[nr][nc] = dist[r][c] + 1
        queue.enqueue((nr, nc))
  return -1
```


Complexity: $O(n \cdot m) = 10^6$
**Q3.** You have a graph with $n$

Hint
By contradiction. Suppose a BFS tree edge went between levels $d$

**Answer:**


Suppose for contradiction that the BFS tree has an edge $(u, v)$
So no edge connects vertices at distance $\ge 2$
**Application in practice:** this fact is used in BFS-based shortest path algorithms and in checking whether a graph is bipartite (it is iff no non-tree edge connects two vertices at the same level — which means no odd cycles).


**Q4.** (Multi-source BFS application — Chapter 7 exercise that connects forward to Chapter 13.) Given a grid with several "fire" cells and several "safe" cells, for each safe cell compute the distance to the nearest fire. Run multi-source BFS once; don't rerun for each safe cell.


Hint
Use the multi-source BFS template from Section 7.4.


**Answer:**


```
FireDistances(grid):
  n, m = dimensions
  dist = n x m, all infinity
  queue = empty
  for each cell (r, c) with grid[r][c] == 'F':
    dist[r][c] = 0
    queue.enqueue((r, c))
  while queue not empty:
    (r, c) = queue.dequeue()
    for (dr, dc) in [(1,0),(-1,0),(0,1),(0,-1)]:
      nr, nc = r+dr, c+dc
      if 0 &#x3C;= nr &#x3C; n and 0 &#x3C;= nc &#x3C; m and
         grid[nr][nc] != '#' and dist[nr][nc] == infinity:
        dist[nr][nc] = dist[r][c] + 1
        queue.enqueue((nr, nc))
  return dist
```


Complexity: $O(nm)$
Compare with running separate BFS for each fire, then taking min: $O(k \cdot nm)$
**This connects forward to Chapter 13** (weighted shortest path with multiple sources is "multi-source Dijkstra" and uses the same trick).


### Think Deeper


**Q1.** BFS computes unweighted shortest paths in $O(n + m)$
**Discussion:**


BFS is asymptotically optimal for unweighted shortest paths in the general case: any algorithm must at least look at the neighbors of the source vertex, which requires $\Omega(\deg(s))$
However, for specific structured problems, you can sometimes do better:


- If the graph has special structure (e.g., a tree), some queries can be answered in $O(\log n)$
If you're asking for the shortest path between two specific vertices (not all pairs), you can terminate BFS early once you reach the target, potentially saving time.
- Bidirectional BFS (from both source and target simultaneously) can reduce constants in practice.


For the general, all-pairs, unweighted shortest-path problem, $O(n + m)$
**Q2.** Compare BFS's memory usage on a large graph. For a grid of size $n \times m$
**Discussion:**


Three memory buckets:


Total: $O(nm)$
For memory-constrained problems (e.g., $n, m = 10^4, nm = 10^8$
**Q3.** In Thread B, we'll revisit the social network graph across several chapters. For each of the following questions, would BFS alone suffice, or do you need something more advanced?


(a) "Is there a path from person A to person B?"
(b) "What's the shortest chain between A and B?"
(c) "How many friendship components are there?"
(d) "Is the friendship graph bipartite (two-colorable)?"
(e) "Are there any echo chambers in the directed follower graph?"
(f) "What's the maximum number of people we can put on teams such that no two friends share a team?"


**Discussion:**


(a) BFS. Run BFS from A; check if B is visited.
(b) BFS. This chapter's main application.
(c) BFS. Run BFS to find each component, count.
(d) BFS with 2-coloring. Possible with BFS alone: color the source 0, neighbors 1, their neighbors 0, etc. Check consistency. (An extension, not covered here explicitly but implied by Section 7.8's Q3.)
(e) Requires SCC — Chapter 9.
(f) Requires bipartite matching — Chapter 12.


This shows that BFS is the foundation: it answers the easiest questions cleanly in $O(n + m)$
Thread B is the story of building that toolkit piece by piece — starting with BFS today.


## Chapter Summary


**BFS** is the foundational graph algorithm: $O(n + m)$
We introduced graph representations (adjacency list for sparse, matrix for dense), traced BFS on a small example, and saw variations: **multi-source BFS** (start from multiple sources simultaneously, same complexity), **grid BFS** (implicit graph where neighbors are computed on the fly), and **0-1 BFS** (deque-based, handles weights 0/1).


We opened **Thread B** by solving the "shortest chain of introductions" problem in our social network — the first of five increasingly sophisticated questions about the same graph.


And we previewed the **state graph pattern**: many non-graph problems become graph problems once you recognize the state space. This is a recurring theme in competitive programming.


In Chapter 8, we switch to **depth-first search** — a sibling of BFS that explores deeply before widely. We'll use DFS to detect cycles, find articulation points and bridges, and topologically sort. Thread B will continue: DFS answers questions about connectivity and structure that BFS alone doesn't.

© Socratopia — socratopia.app← PreviousGreedy AlgorithmsNext →Depth-First Search — Traversal, Cycles, and Bridges•*The state graph pattern — treating each problem configuration as a graph vertex — is one of BFS's most powerful tricks. Want to try recognizing one together in a real contest problem?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 8: Depth-First Search — Traversal, Cycles, and Bridges


BFS (Chapter 7) explores a graph layer by layer — first the neighbors, then their neighbors, then further out. **DFS (depth-first search)** does the opposite: it dives as deep as possible along one path before backtracking.


That difference changes everything. BFS is about distances. DFS is about structure. DFS reveals **which edges are part of the exploration tree, which go back to ancestors (cycles), which cross between subtrees**. These distinctions let DFS answer questions BFS cannot: detecting cycles, finding articulation points and bridges, topologically sorting a DAG, and — by Chapter 9 — finding strongly connected components.


In this chapter we master DFS. We'll formalize the DFS tree, introduce discovery/low-link values (the key trick for bridge and SCC detection), and apply DFS to our **Thread B — social network** to find the bridges in a friendship graph: the single friendships whose removal would disconnect communities.


## 8.1 DFS: Recursive and Iterative


DFS starts at a source, picks an unvisited neighbor, recurses into it, and so on until no unvisited neighbor is found — then backtracks.


### Recursive DFS


```
visited = array of size n, all false

DFS(u):
  visited[u] = true
  for v in adj[u]:
    if not visited[v]:
      DFS(v)
```


This is the cleanest form. It mirrors the mathematical structure of the recursion.


Complexity: $O(n + m)$
### Iterative DFS


Recursive DFS is simple and beautiful, but has one practical hazard: the recursion depth can exceed the call stack's capacity. For a graph that's a long chain of $n = 10^5$
Solution: convert to iterative using an explicit stack.


```
IterativeDFS(s):
  visited[s] = true
  stack = [s]
  while stack not empty:
    u = stack.top()
    let (u, iter) = current state of this frame
    if there's another unvisited v in adj[u]:
      visited[v] = true
      stack.push(v)
    else:
      stack.pop()
```


This is a bit fiddly; if you need to do complex things on enter / exit of each vertex (e.g., computing discovery and low-link for articulation-point detection), iterative DFS is less elegant. Prefer recursive DFS where possible; switch to iterative only when stack depth concerns demand it.


**Complexity budget check:** if $n \le 10^5$
## 8.2 The DFS Tree


DFS from a source $s$
The DFS tree is crucial because it classifies the graph's edges.


### Definition: DFS Tree Edge Classification


In an undirected graph, after DFS completes, each edge falls into one of two classes:


- **Tree edge:** used by DFS to discover a new vertex (i.e., edge $(u, v)$
**Back edge:** connects a vertex to one of its ancestors in the DFS tree. These represent cycles.


In a directed graph, there are four classes:


- **Tree edge:** same as above.
- **Back edge:** connects a vertex to an ancestor in the DFS tree. These represent cycles (specifically, they prove the graph has a cycle).
- **Forward edge:** connects a vertex to a descendant (but not via the tree path). Doesn't create a cycle.
- **Cross edge:** connects a vertex to another subtree (neither ancestor nor descendant).


In plain language, this means: once DFS is run, every edge is categorized by its relationship to the tree. Categorizing edges is how we detect cycles and other structural properties.


### Why This Matters


- **Cycle detection:** The graph has a cycle iff the DFS tree has at least one back edge.
- **Topological sort:** If a directed graph has no back edges (i.e., it's a DAG), DFS finishing order gives a topological ordering.
- **Articulation points and bridges:** Discovered by comparing discovery times to low-link values (Section 8.5).
- **SCC:** Discovered by Tarjan's (Chapter 9) algorithm, which uses the DFS tree and low-links.


## 8.3 Cycle Detection


In an undirected graph, cycle detection is straightforward.


```
DFSForCycle(u, parent):
  visited[u] = true
  for v in adj[u]:
    if not visited[v]:
      if DFSForCycle(v, u):
        return true
    else if v != parent:   // v is ancestor, but not direct parent (edge back edge)
      return true
  return false

HasCycle(adj):
  for s from 1 to n:
    if not visited[s]:
      if DFSForCycle(s, -1):
        return true
  return false
```


Complexity: $O(n + m)$
For directed graphs, cycle detection requires tracking whether a vertex is "currently on the DFS stack." A back edge points to such a vertex.


```
onStack = array of size n, all false
visited = array of size n, all false

DFSDirectedCycle(u):
  visited[u] = true
  onStack[u] = true
  for v in adj[u]:
    if not visited[v]:
      if DFSDirectedCycle(v): return true
    else if onStack[v]:
      return true
  onStack[u] = false
  return false

HasDirectedCycle(adj):
  for s from 1 to n:
    if not visited[s]:
      if DFSDirectedCycle(s):
        return true
  return false
```


Complexity: $O(n + m)$
## 8.4 Topological Sort


A **topological sort** (or topological ordering) of a directed acyclic graph (DAG) is an ordering of the vertices $v_1, v_2, \ldots, v_n$
### Definition: Topological Order


A **topological order** of a DAG is a linear ordering of vertices such that for every directed edge $u \to v$
In plain language, this means: if there's a dependency "$A$
### DFS-Based Topological Sort


Run DFS. When each vertex finishes (pops off the stack), prepend it to a list. The resulting list is a topological order.


```
TopoSortDFS(adj):
  n = number of vertices
  visited = array, all false
  order = []
  DFSForTopo(u):
    visited[u] = true
    for v in adj[u]:
      if not visited[v]:
        DFSForTopo(v)
    order.append(u)
  for s from 1 to n:
    if not visited[s]:
      DFSForTopo(s)
  return reverse(order)
```


Complexity: $O(n + m)$
### Kahn's Algorithm (BFS-based Topological Sort)


Alternative: count in-degrees, start with vertices of in-degree 0, peel off layer by layer.


```
Kahn(adj):
  in_degree = array, count of incoming edges for each vertex
  queue = [v for v in 1..n if in_degree[v] == 0]
  order = []
  while queue not empty:
    u = queue.dequeue()
    order.append(u)
    for v in adj[u]:
      in_degree[v] -= 1
      if in_degree[v] == 0:
        queue.enqueue(v)
  if len(order) &#x3C; n: return "cycle detected — no topo order exists"
  return order
```


Complexity: $O(n + m)$
### Common Misconception


"Topological order is unique." In general, no — a DAG can have many valid topological orderings. If you want a specific one (e.g., lexicographically smallest), that's an additional constraint that changes the algorithm (use a min-priority queue in Kahn's).


## 8.5 Articulation Points and Bridges


Now we come to one of the classical applications of DFS: identifying vulnerable parts of an undirected graph.


### Definitions


A **bridge** is an edge whose removal disconnects a connected component.
An **articulation point** (or **cut vertex**) is a vertex whose removal (along with its incident edges) disconnects a connected component.


In plain language, this means: a bridge is a single edge that, if cut, splits the graph; an articulation point is a single vertex that, if removed, splits the graph. Both are measures of the graph's robustness.


### Example: Thread B — Bridges in the Social Network


> **Thread B, Chapter 8.** In our social network, identify all **bridge friendships**: friendships whose severing would disconnect two communities. These are the "weak ties" that hold the network together.


This is a concrete, well-known social-network question. Algorithmically, it's the bridge-detection problem on an undirected graph.


### Discovery Time and Low-Link


Run DFS. For each vertex $u$


The key insight: for an edge $(u, v)$


### The Algorithm


```
timer = 0
disc = [-1]*n
low = [-1]*n
parent = [-1]*n
bridges = []
art_points = set()

DFSBridges(u):
  global timer
  timer += 1
  disc[u] = low[u] = timer
  children = 0
  for v in adj[u]:
    if disc[v] == -1:   // v unvisited; tree edge
      parent[v] = u
      children += 1
      DFSBridges(v)
      low[u] = min(low[u], low[v])
      if low[v] > disc[u]:
        bridges.append((u, v))
      // non-root articulation point check (safe inside the loop):
      if parent[u] != -1 and low[v] >= disc[u]:
        art_points.add(u)  // non-root with stuck child
    else if v != parent[u]:  // back edge
      low[u] = min(low[u], disc[v])
  // Check AP condition for root only after all children processed
  if parent[u] == -1 and children > 1:
    art_points.add(u)  // root with multiple children

for u from 1 to n:
  if disc[u] == -1:
    DFSBridges(u)
```


Complexity: $O(n + m)$
### Tracing the Algorithm


Let's walk through a small example: a graph where vertices 1, 2, 3 form a triangle, and vertex 4 connects only to 2.


Edges: 1-2, 2-3, 3-1, 2-4.


Run DFS from 1:


- Visit 1: `disc[1] = low[1] = 1`. Neighbors: 2, 3.
- Go to 2: `disc[2] = low[2] = 2`. Neighbors: 1 (parent, skip), 3, 4.

Go to 3: `disc[3] = low[3] = 3`. Neighbors: 2 (parent, skip), 1.

1 is visited and not parent: back edge. `low[3] = min(3, disc[1]) = 1`.


Back to 2: `low[2] = min(2, low[3]) = 1`. Is edge (2, 3) a bridge? `low[3] = 1 > disc[2] = 2`? No, $1 \not> 2$
Go to 4: `disc[4] = low[4] = 4`. Neighbors: 2 (parent, skip). Back.
`low[2] = min(1, low[4]) = 1`. Is edge (2, 4) a bridge? `low[4] = 4 > disc[2] = 2`? Yes! Bridge: (2, 4).


Back to 1: `low[1] = min(1, low[2]) = 1`. Is edge (1, 2) a bridge? `low[2] = 1 > disc[1] = 1`? No, $1 \not > 1$

Bridges found: (2, 4). Makes sense: removing edge 2-4 isolates vertex 4.


Articulation points: 2 (removing 2 isolates 4). Check: 2 has children 3 and 4 in the DFS tree. `low[3] = 1 &#x3C; disc[2] = 2` → not an AP from this child. `low[4] = 4 ≥ disc[2] = 2` → AP from this child. So 2 is an articulation point.


### Common Misconception


"A bridge is also an edge incident to a leaf (degree-1) vertex." Yes in this specific case, but not in general. A graph like a "dumbbell" (two triangles connected by one edge) has a bridge (the connecting edge) where neither endpoint is a leaf. Bridges aren't just leaf-edges; they are any single edge whose removal disconnects the graph.


## 8.6 Thread B Progress


Thread B's running social network graph has now been analyzed two ways:


- **Chapter 7 (BFS):** Shortest chain of introductions between two people.
- **Chapter 8 (DFS + bridges):** Identify weak-tie friendships — the single connections holding communities together.


Upcoming Thread B milestones:


- **Chapter 9:** Strongly connected components (for directed follower graphs — "echo chambers").
- **Chapter 12:** Bipartite matching (assign people to teams with no two friends on the same team).
- **Chapter 18:** Network flow (maximize communication pathways between two communities).


Each chapter adds algorithmic depth to the same underlying network.


## 8.7 Exercises


### Concept Check


**Q1.** Run DFS from vertex 1 on the graph with edges: 1-2, 1-3, 2-4, 3-4, 4-5. List the DFS tree edges and the back edges.


**Answer:** Assume neighbors are explored in increasing index order.


- Visit 1. Neighbors: 2, 3. Go to 2.
- Visit 2. Neighbors: 1 (parent, skip), 4. Go to 4.
- Visit 4. Neighbors: 2 (parent, skip), 3, 5. Go to 3.
- Visit 3. Neighbors: 1, 4. 1 is an ancestor (visited, not parent): back edge (3, 1). 4 is parent, skip. Return.
- Back at 4. Go to 5.
- Visit 5. Neighbors: 4 (parent, skip). Return.
- Back to 4, 2, 1. Done.


DFS tree edges: 1-2, 2-4, 4-3, 4-5.
Back edges: 3-1. (And implicitly: from vertex 4 to vertex 3's back edge to 1, which we just identified.)


In this run, there's one back edge (3-1), indicating a cycle (1-2-4-3-1).


**Q2.** Can a BFS tree have back edges? Why or why not?


**Answer:** In an undirected BFS tree, edges that are not tree edges connect vertices at the same or adjacent levels (Chapter 7 exercise Q3). These are sometimes called "non-tree edges." BFS doesn't use the terminology "back edges" (which specifically refers to DFS tree), but the spirit is similar: both BFS and DFS find all connectivity; DFS's structure makes cycle identification cleaner.


**Q3.** Give an example of a directed graph that has a forward edge and a cross edge.


**Answer:**


- Forward edge: Consider vertices 1 → 2 → 3 and also 1 → 3. In DFS starting at 1, we might go 1 → 2 → 3. When we return to 1, we then see the edge 1 → 3, which points to a descendant. That's a forward edge.
- Cross edge: Consider a graph with four vertices 1, 2, 3, 4 and edges 1 → 2, 1 → 3, 3 → 2. DFS from 1 might go 1 → 2 (finish 2), back to 1, then 1 → 3. From 3, we see edge 3 → 2. Vertex 2 is not a descendant or ancestor of 3 — it's in a different subtree. That's a cross edge.


Cross edges exist only in directed graphs; undirected graphs only have tree and back edges.


**Q4.** For the graph from Section 8.5 (triangle 1-2-3 plus edge 2-4), is vertex 3 an articulation point?


**Answer:** No. Removing vertex 3 leaves vertices 1, 2, 4 with edges 1-2 and 2-4; still connected.


**Q5.** In the articulation-point algorithm from Section 8.5, why does the root (DFS start vertex) need a special case?


**Answer:** The rule `low[v] >= disc[u]` says: "from v's subtree, you cannot reach anyone strictly better than u." For a non-root u, reaching $u$
But the root has no parent. So the root is an articulation point iff it has 2+ children in the DFS tree (meaning its subtrees can only be connected through it).


### Application Problems


**Q1.** Given a directed graph, output a topological order if one exists, or "NO" if the graph has a cycle. $n \le 10^5, m \le 10^6$

Hint
Use either DFS-based topo sort or Kahn's algorithm.


**Answer:**


```
TopoSort(adj):
  n = len(adj)
  visited = [false]*n
  onStack = [false]*n
  order = []
  has_cycle = false
  DFS(u):
    if has_cycle: return
    visited[u] = true
    onStack[u] = true
    for v in adj[u]:
      if not visited[v]:
        DFS(v)
      elif onStack[v]:
        has_cycle = true
        return
    onStack[u] = false
    order.append(u)
  for s from 1 to n:
    if not visited[s]:
      DFS(s)
    if has_cycle: return "NO"
  return reverse(order)
```


Complexity: $O(n + m) \le 1.1 \cdot 10^6$
**Q2.** In Thread B's social network, you have $n = 10^4$

Hint
Standard bridge-finding algorithm from Section 8.5.


**Answer:**


Apply the discovery/low-link algorithm from Section 8.5. Complexity $O(n + m) = 1.1 \cdot 10^5$
Output: the list of bridge edges.


**Interpretation for the social network:** these are "weak ties" — friendships whose severing would split the network into disconnected components. Famously, such ties are sociologically important: they often carry information between otherwise-isolated groups.


**Q3.** Given a directed graph with $n \le 10^5$

Hint
Either DFS-based cycle detection or Kahn's (check whether topo order has all vertices).


**Answer:**


```
HasCycleDirected(adj):
  n = len(adj)
  visited = [false]*n
  onStack = [false]*n
  DFS(u):
    visited[u] = true
    onStack[u] = true
    for v in adj[u]:
      if not visited[v]:
        if DFS(v): return true
      elif onStack[v]:
        return true
    onStack[u] = false
    return false
  for s from 1 to n:
    if not visited[s]:
      if DFS(s): return "YES"
  return "NO"
```


Complexity: $O(n + m) = 1.1 \cdot 10^6$
**Q4.** (Chapter 8 + Chapter 6 connection.) Given a DAG representing task dependencies, compute the shortest time to complete all tasks given that tasks on different nodes can run in parallel. Each task has a known processing time.


Hint
This is "longest path in a DAG" — but can also be seen as topological-order DP. For each vertex, compute the earliest time it finishes given its predecessors have all finished.


**Answer:**


```
EarliestFinishTime(adj, time):
  n = len(adj)
  order = TopoSort(adj)
  finish = [0]*n
  for u in order:
    start = 0
    for v in adj_reverse[u]:  # predecessors
      start = max(start, finish[v])
    finish[u] = start + time[u]
  return max(finish)
```


Complexity: $O(n + m)$
This is DP on a DAG: once we have topological order, each vertex's answer depends only on its predecessors, which have already been processed.


**Connects back to Chapter 5:** DP on a DAG is one of the most common DP forms. The topological order gives us the "evaluation order" the DP requires.


### Think Deeper


**Q1.** Kahn's algorithm and DFS-based topological sort both produce valid topological orders. Does one produce "better" (more useful) orders than the other?


**Discussion:**


- **DFS-based:** produces the reverse postorder. Often encodes tree structure well — good for recursive dynamic programming on DAGs.
- **Kahn's:** naturally works layer by layer — good when you want to pick the lexicographically smallest topo order (by using a priority queue), or when you want to add/remove vertices dynamically (edges coming in/out require you to maintain in-degree counts anyway).


For most contest problems, either works. Pick the one that matches your code style. Kahn's is often slightly easier to implement correctly because it's iterative and doesn't need cycle-detection machinery.


**Q2.** A tree has no cycles. DFS on a tree therefore has no back edges. What does this imply about articulation points and bridges?


**Discussion:**


- **Every internal node (non-leaf) is an articulation point.** Removing it disconnects the tree.
- **Every edge is a bridge.** Removing any edge disconnects the tree.


This is consistent with the tree being the "most bridge-y" graph structure: it has zero redundancy.


The low-link algorithm (Section 8.5) correctly identifies this. Every non-leaf vertex $u$
**Q3.** In iterative DFS, if we replace the stack with a queue, we get BFS. This small change produces totally different behavior. What's the deeper pattern here?


**Discussion:**


The difference is the **order of processing**.


- Stack (LIFO): latest discovered vertices are processed first → deep exploration → DFS.
- Queue (FIFO): earliest discovered vertices are processed first → layer by layer → BFS.


The underlying abstract algorithm is the same: "explore all reachable vertices, track which are visited." The data structure determines the order.


More abstractly: many graph algorithms can be thought of as "pick a container, add the source, and while the container isn't empty: remove a vertex, expand it, add its unvisited neighbors." The choice of container type defines the algorithm:


- Stack → DFS
- Queue → BFS
- Priority queue (min) → Dijkstra (Chapter 13)
- Deque with 0/1 weights → 0-1 BFS (Chapter 7)


This is one of the most elegant abstractions in algorithm design.


## Chapter Summary


**DFS** is the depth-first sibling of BFS. While BFS gives us unweighted shortest paths in $O(n + m)$
We introduced **discovery time and low-link values** — two numbers per vertex that together let us identify bridges and articulation points. The algorithmic trick is that `low[v] > disc[u]` means "from v's subtree, you cannot bypass u to reach u's ancestors" — exactly the definition of a bridge.


**Thread B** continued: we used DFS to find bridge friendships in the social network — the weak ties holding communities together.


**Thread B progress:** BFS (Chapter 7) → DFS + bridges (this chapter) → SCC (Chapter 9) → bipartite matching (Chapter 12) → network flow (Chapter 18).


Chapter 9 takes us directly to the next layer. We'll study **strongly connected components** in directed graphs — the algorithm (Tarjan's) uses DFS with low-link values almost identically to how we used them for bridges here. If you're comfortable with low-link reasoning after this chapter, Chapter 9 will feel natural.

© Socratopia — socratopia.app← PreviousBreadth-First Search and Unweighted Shortest PathsNext →Strongly Connected Components•*The low-link reasoning you learned for bridges reappears almost unchanged in Chapter 9 for strongly connected components — how comfortable you feel with it now will determine how smooth that chapter goes.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 9: Strongly Connected Components


In an undirected graph, "connected" is straightforward: two vertices are in the same connected component iff there's a path between them. BFS or DFS from any vertex reveals its component in $O(n + m)$
Directed graphs are subtler. In a directed graph, there's a difference between "u can reach v" and "v can reach u." Two vertices are in the same **strongly connected component (SCC)** iff each can reach the other. SCCs partition the vertices of any directed graph into groups — within a group, every vertex reaches every other vertex; between groups, reachability is one-directional.


This chapter teaches two algorithms for finding SCCs in $O(n + m)$
## 9.1 Definition and Intuition


### Definition: Strongly Connected Component


In a directed graph $G$
In plain language, this means: within an SCC, everyone can reach everyone, following edge directions. Different SCCs are separated: reachability between them goes one way (or not at all).


### Example


Consider this small directed graph:


- Vertices: 1, 2, 3, 4, 5, 6, 7, 8
- Edges: 1→2, 2→3, 3→1, 2→4, 4→5, 5→4, 5→6, 6→7, 7→6, 7→8


SCCs:


Within each SCC, all vertices are mutually reachable. Between SCCs, edges go one-directionally: SCC $\{1,2,3\}$
### The Condensation DAG


If you collapse each SCC into a single "super-vertex," the graph you get is a DAG (directed acyclic graph). Call this the **condensation** $G^{scc}$
The condensation is always a DAG — if it had a cycle of SCCs, those SCCs would be mutually reachable and should have been a single SCC.


For our example:


Super-edges: A → B (from edge 2→4), B → C (from 5→6), C → D (from 7→8).


The condensation is a directed chain: A → B → C → D.


### Definition: Condensation


The **condensation** of a directed graph is the graph obtained by contracting each strongly connected component into a single vertex. The resulting graph is always a DAG.


### Why SCCs Matter


- **Many graph problems become trivial on DAGs.** If you can condense a general directed graph into its condensation DAG, then run DAG-specific algorithms, you get powerful reductions.
- **SCCs reveal structural information.** Which sets of vertices are fully interconnected? Which are one-way? For social networks, SCCs = "echo chambers" (Thread B, Section 9.5).
- **2-SAT.** The classical 2-SAT problem reduces to finding SCCs in an implication graph (Section 9.6).


## 9.2 Kosaraju's Algorithm


Kosaraju's is the simplest SCC algorithm to explain. It runs DFS twice.


### The Algorithm


```
Kosaraju(adj):
  n = len(adj)
  visited = [false]*n
  finish_order = []
  DFS1(u):
    visited[u] = true
    for v in adj[u]:
      if not visited[v]:
        DFS1(v)
    finish_order.append(u)
  for s from 1 to n:
    if not visited[s]:
      DFS1(s)

  adj_T = reversed graph
  visited = [false]*n
  components = []
  DFS2(u, component):
    visited[u] = true
    component.append(u)
    for v in adj_T[u]:
      if not visited[v]:
        DFS2(v, component)
  for s in reverse(finish_order):
    if not visited[s]:
      component = []
      DFS2(s, component)
      components.append(component)
  return components
```


Complexity: $O(n + m)$
### Why It Works


**Claim.** After the two passes, each DFS2 tree is one SCC.


**Key observation 1:** If $u$
**Key observation 2:** The vertex with the latest finish time in the first DFS pass belongs to a "source SCC" — an SCC in the condensation with no incoming edges from other SCCs. (This takes proof, but the intuition: a source SCC has no predecessors, so DFS completes it last.)


**Key observation 3:** When we run DFS2 on $G^T$
The same logic applies recursively: the next-latest-finishing unvisited vertex is in a source SCC of the remaining condensation. Repeat.


### Common Misconception


"Kosaraju's requires three DFS passes, two forward and one reverse." No — it's two DFS passes total. The first is on $G$
## 9.3 Tarjan's Algorithm


Tarjan's is slightly harder to understand but more practical: it finds all SCCs in a single DFS pass using discovery times and low-links — the same technique we used for bridges in Chapter 8.


### The Idea


For each vertex $u$
- **disc[u]** = DFS discovery time.


We only relax $\text{low}[u]$
If `low[u] == disc[u]`, then $u$
### The Algorithm


```
timer = 0
disc = [-1]*n
low = [-1]*n
on_stack = [false]*n
stack = []
components = []

TarjanDFS(u):
  global timer
  timer += 1
  disc[u] = low[u] = timer
  stack.push(u)
  on_stack[u] = true
  for v in adj[u]:
    if disc[v] == -1:
      TarjanDFS(v)
      low[u] = min(low[u], low[v])
    elif on_stack[v]:
      low[u] = min(low[u], disc[v])
  if low[u] == disc[u]:
    component = []
    while true:
      v = stack.pop()
      on_stack[v] = false
      component.append(v)
      if v == u:
        break
    components.append(component)

for s from 1 to n:
  if disc[s] == -1:
    TarjanDFS(s)
```


Complexity: $O(n + m)$
### Why It Works


The low-link at $u$
**Claim.** When `low[u] == disc[u]`, the vertices on the stack from $u$
The proof follows by induction on DFS tree structure, using the fact that back edges from within an SCC must stay within the SCC (or we'd be able to escape, contradicting `low[u] == disc[u]`).


### Kosaraju vs. Tarjan


| Feature | Kosaraju | Tarjan |
|---|---|---|
| DFS passes | 2 | 1 |
| Requires reverse graph | yes | no |
| Code complexity | lower | higher |
| Constant factor | slightly higher (two passes) | slightly lower |
| Preferred for SCC | often | often (especially for implementation simplicity) |


Both run in $O(n + m)$
## 9.4 Building the Condensation


Once you have the SCCs, building the condensation is simple.


```
BuildCondensation(adj, components):
  n = len(adj)
  scc_id = [0]*n   // which component each vertex belongs to
  for i, comp in enumerate(components):
    for u in comp:
      scc_id[u] = i

  num_sccs = len(components)
  cond_adj = array of num_sccs empty sets
  for u from 1 to n:
    for v in adj[u]:
      if scc_id[u] != scc_id[v]:
        cond_adj[scc_id[u]].add(scc_id[v])
  return cond_adj
```


Complexity: $O(n + m)$
Once you have the condensation DAG, you can run any DAG algorithm on it: topological sort, DP on DAG, longest path, etc.


## 9.5 Thread B Continues: Echo Chambers


### The Problem


> **Thread B, Chapter 9.** In a social network's directed follower graph (person $u$


### Modeling


This is exactly the SCC problem on the follower graph. Apply Tarjan's or Kosaraju's.


```
FindEchoChambers(follow_adj):
  return SCCs of follow_adj
```


Complexity: $O(n + m)$
Output: a list of SCCs, where each SCC of size > 1 is an "echo chamber." (SCCs of size 1 are just individuals; they're not meaningful echo chambers.)


### Interpretation


An echo chamber of size $k$
Identifying these is a precursor to many downstream analyses: which echo chambers dominate a network, how information flows between them (via the condensation DAG), and how to design interventions to bridge them.


## 9.6 Application: 2-SAT


A beautiful application of SCCs is solving **2-SAT**.


### The Problem


You have $n$
In general, SAT is NP-hard. But 2-SAT (exactly 2 literals per clause) is solvable in $O(n + m)$
### The Implication Graph


Each clause $(a \lor b)$
Build a graph with $2n$
### The Algorithm


1. Find SCCs of the implication graph.
2. If any variable $x_i$
Otherwise, a satisfying assignment can be constructed by topologically sorting the condensation DAG and processing in reverse topological order.


Complexity: $O(n + m)$
We'll not implement this fully, but it's a striking example of how SCC plumbing enables elegant solutions to seemingly unrelated problems.


## 9.7 Exercises


### Concept Check


**Q1.** Consider the directed graph with edges: 1→2, 2→3, 3→1, 3→4, 4→5, 5→6, 6→4. Find all SCCs.


**Answer:**


SCCs: $\{1, 2, 3\}$
**Q2.** What is the condensation of the graph from Q1?


**Answer:** Two super-vertices (call them A = $\{1,2,3\}$
**Q3.** True or false: in an undirected graph, every connected component is also a strongly connected component.


**Answer:** This doesn't apply directly — SCC is a directed-graph concept. If you think of an undirected edge as two directed edges (u→v and v→u), then yes, every undirected connected component becomes a single SCC. In practice: the SCC concept is specifically meaningful for directed graphs; for undirected, we just say "connected components."


**Q4.** For a DAG with no cycles, how many SCCs does it have?


**Answer:** Exactly $n$
This is a useful property: a directed graph is a DAG iff every SCC has size 1.


**Q5.** Kosaraju's algorithm uses the reverse graph in its second pass. Why is this necessary?


**Answer:** The first pass on $G$
On $G^T$
Without reversing, DFS from a source SCC in $G$
### Application Problems


**Q1.** Given a directed graph with $n \le 10^5, m \le 10^6$

Hint
Tarjan's or Kosaraju's gives the list of SCCs.


**Answer:**


```
ScrCount(adj):
  components = Tarjan(adj)   // or Kosaraju
  num = len(components)
  max_size = max(len(c) for c in components)
  return (num, max_size)
```


Complexity: $O(n + m) = 1.1 \cdot 10^6$
**Q2.** Given a directed graph, determine whether it has a Hamiltonian path in its condensation (i.e., a single path that visits every SCC exactly once).


Hint
The condensation is a DAG. A DAG has a Hamiltonian path iff it has a unique topological ordering (no two vertices are "incomparable" in the partial order).


**Answer:**


1. Compute SCCs and build the condensation DAG.
2. Run topological sort on the condensation.
3. For each consecutive pair in the topo order, check if there's a direct edge in the condensation. If all consecutive pairs have a direct edge, a Hamiltonian path exists.


```
HasHamiltonianPathInCondensation(adj):
  components = Tarjan(adj)
  cond_adj = BuildCondensation(adj, components)
  topo = TopoSort(cond_adj)
  for i from 0 to len(topo) - 2:
    if topo[i+1] not in cond_adj[topo[i]]:
      return false
  return true
```


Complexity: $O(n + m)$
**Q3.** (Thread B continuation.) You have the follower graph of $n = 10^5$

Hint
Find all SCCs, then filter by size.


**Answer:**


```
CountEchoChambers(follow_adj, threshold):
  components = Tarjan(follow_adj)
  num_chambers = 0
  total_size = 0
  for comp in components:
    if len(comp) >= threshold:
      num_chambers += 1
      total_size += len(comp)
  return (num_chambers, total_size)
```


Complexity: $O(n + m) = 6 \cdot 10^5$
This is a real analysis one might run on a social network — identifying tight-knit groups that circulate information.


**Q4.** Given a directed graph, output for each vertex $u$

Hint
This is $n$

**Answer:**


1. Compute SCCs and the condensation DAG.
2. For each SCC, compute the number of vertices reachable in the condensation (by DP on the DAG in reverse topological order).


Since the condensation DAG has at most $n$

```
ReachableCounts(adj):
  n = len(adj)
  components = Tarjan(adj)
  scc_id = [0]*n
  scc_size = [0]*len(components)
  for i, comp in enumerate(components):
    for u in comp:
      scc_id[u] = i
    scc_size[i] = len(comp)
  cond_adj = BuildCondensation(adj, components)
  topo = TopoSort(cond_adj)
  reach = [0]*len(components)
  for c in reversed(topo):
    reach[c] = scc_size[c]
    for nxt in cond_adj[c]:
      reach[c] += reach[nxt]
    # Note: this overcounts if two children share descendants.
    # Correct version requires bitmask or different representation.
  # For the simple case (tree-shaped condensation), above works.
  # For general DAG, use inclusion–exclusion or bit-based reachability.
  return [reach[scc_id[u]] for u in 1..n]
```


Note the subtlety: when the condensation DAG has paths that converge, the simple sum overcounts. For exact counts on general DAGs, one needs either inclusion–exclusion or a different approach (e.g., bitwise OR of reachability sets, $O((n/64) \cdot (n + m))$
For most competitive programming problems, the simple approach works when the condensation is "nearly tree-like," or when the output is just the size of the reachable set and overcounting isn't an issue for the specific question.


**This problem connects back to Chapter 5 (DP on DAG) and forward to Chapter 22 (inclusion–exclusion for counting).**


### Think Deeper


**Q1.** Tarjan's SCC algorithm and Tarjan's bridge algorithm (Chapter 8) both use discovery times and low-links. What's the key difference in how `low` is defined?


**Discussion:**


- **Bridge detection (Chapter 8, undirected graph):** `low[u]` = min discovery time reachable from u's subtree via any edge (tree or back), excluding going back through the parent. "Low" represents "the earliest ancestor I can reach from my subtree."


- **SCC (Tarjan's, directed graph):** `low[u]` = min discovery time reachable from u's subtree via DFS edges and back edges, but only considering vertices currently on the DFS stack. The "on-stack" condition is critical: it restricts us to our current SCC in progress.


The difference reflects the structural difference: in undirected graphs, we want to find edges whose removal disconnects — any reachable ancestor counts. In directed graphs, we want to find SCCs — we need to distinguish ancestors in the current SCC from those in finished (already-popped) SCCs.


**Q2.** Is it possible for a directed graph to have exactly one SCC? What does that tell us about the graph?


**Discussion:**


Yes: if the entire graph is one SCC, then every vertex can reach every other. Such a graph is called **strongly connected**.


An undirected graph can always be made strongly connected by converting edges to pairs (u→v and v→u). A directed graph is strongly connected iff: (1) every vertex is reachable from every other, or equivalently, (2) it is connected (as an undirected graph) and every edge is on some cycle.


Strongly connected digraphs come up in many applications: transportation networks (can you get anywhere from anywhere?), web graphs (which portions of the web are mutually reachable?), and software dependency analysis.


**Q3.** The 2-SAT application (Section 9.6) reduces SAT to SCC. Can we reduce SCC to 2-SAT? Why is this kind of reduction useful?


**Discussion:**


Reductions both ways:


- **SAT → SCC:** 2-SAT can be solved in linear time via SCC (as shown). General SAT cannot be reduced to SCC because SAT is NP-complete while SCC is in P. This means 2-SAT is fundamentally easier than general SAT.


- **SCC → 2-SAT:** We can trivially express "does vertex $u$


**Why reductions matter:** They reveal which problems are "equivalent in hardness." 2-SAT ≡ SCC means that improving one algorithm improves the other. Understanding reductions is central to theoretical computer science and to competitive programming (where recognizing a problem as "SCC in disguise" or "2-SAT in disguise" can unlock a solution).


## Chapter Summary


**Strongly connected components** partition a directed graph into maximal mutually-reachable subsets. Both **Kosaraju's** (two DFS passes) and **Tarjan's** (one DFS pass with low-link reasoning) compute SCCs in $O(n + m)$
**Thread B** continued: we found echo chambers in the social network's directed follower graph.


**Thread B progress:**


- Chapter 7 (BFS): shortest chain of introductions.
- Chapter 8 (DFS + bridges): weak-tie friendships.
- Chapter 9 (SCC): echo chambers.
- Coming: Chapter 12 (bipartite matching — team assignment), Chapter 18 (network flow — information pathways).


We also previewed **2-SAT**, a satisfiability problem that reduces to SCC in the implication graph.


Chapter 10 pivots back to **Thread A**. We return to the Scheduling Problem — last seen with a greedy in Chapter 6 — and reformulate it as a DP problem. We'll tackle the full general case: jobs with arbitrary (non-unit) durations. The DP gives us an $O(n^2)$© Socratopia — socratopia.app← PreviousDepth-First Search — Traversal, Cycles, and BridgesNext →Classical DP — LIS, LCS, Knapsack•*2-SAT reducing to SCC means two seemingly unrelated problems are equivalent in algorithmic complexity — want to trace through exactly how the implication graph is constructed and why that reduction is valid?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 10: Classical DP — LIS, LCS, Knapsack


Chapters 4 and 5 introduced dynamic programming through the Fibonacci lens. Chapter 6 showed how greedy can sometimes avoid DP entirely. Now we return to DP in full force — not on a single running example, but across the classical DP families that every competitive programmer must know cold.


This chapter covers:


1. **Longest Increasing Subsequence (LIS)** in $O(n \log n)$
**Longest Common Subsequence (LCS)** and edit distance in $O(nm)$
**Knapsack: 0/1, unbounded, bounded** — the fundamental "pick a subset" DPs.
2. **The Scheduling Problem as weighted interval scheduling** — our third pass at Thread A, now with arbitrary-duration jobs.


By the end, you'll have the DP vocabulary to recognize and solve the classical family of DP problems. Chapter 19 takes DP further into interval, tree, and bitmask territory.


## 10.1 Longest Increasing Subsequence


### The Problem


> Given an array $a_1, a_2, \ldots, a_n$


### Basic DP: $O(n^2)$
**State.** $L(i)$
**Transition.** $L(i) = 1 + \max\{L(j) : j &#x3C; i, a_j &#x3C; a_i\}$
**Base case.** $L(i) \ge 1$
**Answer.** $\max_i L(i)$

```
LISBasic(a):
  n = len(a)
  L = [1]*n
  for i from 0 to n-1:
    for j from 0 to i-1:
      if a[j] &#x3C; a[i]:
        L[i] = max(L[i], L[j] + 1)
  return max(L)
```


Complexity: $O(n^2)$
### The $O(n \log n)$
The trick: instead of tracking $L(i)$
As we scan the array:


The length of the final $T$

```
LISFast(a):
  T = []
  for x in a:
    pos = lower_bound(T, x)   // binary search for smallest T[pos] >= x
    if pos == len(T):
      T.append(x)
    else:
      T[pos] = x
  return len(T)
```


Complexity: $O(n \log n)$
### Why It Works


**Invariant:** After processing $a_1, \ldots, a_i$
When we see a new $a_i$


This gives us LIS length. Reconstructing the actual subsequence requires remembering the "predecessor" of each element — a standard bookkeeping step.


### Common Misconception


"`T` is the actual LIS." No! `T` is an auxiliary structure; its length is the LIS length, but its contents don't necessarily form an actual subsequence of the original array. To reconstruct the LIS, you need to record, for each $a_i$
### Definition: Patience Sorting


The LIS algorithm above is also known as **patience sorting**. It's named after the card game "Patience" (Solitaire): imagine placing cards into piles such that each pile is decreasing from bottom to top. The number of piles equals the LIS length.


The name comes from the card game: *piles are kept strictly decreasing bottom-to-top, and each new card goes to the leftmost pile whose top is at least the card's value (placing a smaller card on top of a larger one).* The number of piles at the end equals the LIS length.


This connection is beautiful: a purely combinatorial game captures a deep algorithmic truth.


## 10.2 Longest Common Subsequence


### The Problem


> Given two strings $S, T$


### The DP


**State.** $C(i, j)$
**Transition.** If $S_i = T_j$
**Base cases.** $C(0, *) = C(*, 0) = 0$
**Answer.** $C(m, n)$

```
LCS(S, T):
  m, n = len(S), len(T)
  C = (m+1) x (n+1) array of zeros
  for i from 1 to m:
    for j from 1 to n:
      if S[i-1] == T[j-1]:
        C[i][j] = 1 + C[i-1][j-1]
      else:
        C[i][j] = max(C[i-1][j], C[i][j-1])
  return C[m][n]
```


Complexity: $O(mn)$
### Edit Distance (Levenshtein)


A close cousin: given strings $S, T$
**State.** $E(i, j)$
**Transition.** If $S_i = T_j$
**Base cases.** $E(0, j) = j$
Complexity: $O(mn)$
### Why These DPs Are Template Examples


LCS and edit distance are the canonical 2D string DPs. Once you're fluent in them, you recognize the pattern: "align two sequences," "decide what to do with each position." Many contest problems are variations on this theme (different scoring, different allowed operations, different constraints).


## 10.3 Knapsack DPs


### 0/1 Knapsack


(Recalled from Chapter 5, now in full detail.)


> $n$


**State.** $K(i, c)$
**Transition.** $K(i, c) = \max(K(i-1, c), K(i-1, c - w_i) + v_i)$
**Base.** $K(0, c) = 0$
**Answer.** $K(n, W)$

```
ZeroOneKnapsack(w, v, W):
  n = len(w)
  K = (n+1) x (W+1) array of zeros
  for i from 1 to n:
    for c from 0 to W:
      K[i][c] = K[i-1][c]
      if c >= w[i-1]:
        K[i][c] = max(K[i][c], K[i-1][c - w[i-1]] + v[i-1])
  return K[n][W]
```


Complexity: $O(nW)$
### Rolling-Array Optimization


Since $K(i, c)$

```
ZeroOneKnapsackOptimized(w, v, W):
  n = len(w)
  dp = [0]*(W+1)
  for i from 0 to n-1:
    for c from W down to w[i]:
      dp[c] = max(dp[c], dp[c - w[i]] + v[i])
  return dp[W]
```


**Notice the direction:** `c` goes from $W$


Space: $O(W)$
### Unbounded Knapsack


> Same as 0/1, but each item has **unlimited supply**.


**State.** $K(i, c)$
**Transition.** $K(i, c) = \max(K(i-1, c), K(i, c - w_i) + v_i)$
The one change: in the "take item $i$
Optimized 1D version:


```
UnboundedKnapsack(w, v, W):
  n = len(w)
  dp = [0]*(W+1)
  for i from 0 to n-1:
    for c from w[i] to W:   // forward this time
      dp[c] = max(dp[c], dp[c - w[i]] + v[i])
  return dp[W]
```


**Notice:** `c` goes forward here. This correctly allows multiple uses of each item.


Complexity: $O(nW)$
### Bounded Knapsack (each item has limited supply $k_i$
More general. Can be reduced to 0/1 by "binary splitting": encode item $i$
Complexity can be improved to $O(nW)$
### Common Misconception


"Forward vs. backward loop direction in knapsack is arbitrary." No. The direction encodes whether items can be reused (forward = reused = unbounded) or not (backward = not reused = 0/1). Getting it wrong gives wrong answers silently. Always double-check the loop direction matches the problem semantics.


## 10.4 Thread A Returns: Weighted Interval Scheduling


Now we return to Thread A's Scheduling Problem — for the third time — in a more general form.


### The Generalized Problem


> **Weighted Interval Scheduling.** $n$


This generalizes Chapter 2 and 6's scheduling: instead of unit-time jobs with deadlines, we have arbitrary-duration jobs with fixed start/end times.


### Why Greedy Fails


The greedy "sort by profit" strategy from Chapter 6 fails here. Counterexample: job A = [0, 100] with profit 10, job B = [0, 1] with profit 5, job C = [1, 100] with profit 5.


Greedy picks A (profit 10). Alternative: pick B and C (profit 10). Equal here, but modify: make job A have profit 9. Now greedy picks A (profit 9), optimal picks B+C (profit 10). Greedy suboptimal.


So we need DP.


### The DP


**Setup.** Sort jobs by end time: $e_1 \le e_2 \le \ldots \le e_n$
For each job $i$
**State.** $B(i)$
**Transition.** Either skip job $i$
$B(i) = \max\bigl(B(i-1),\ p_i + B(p(i))\bigr)$← PreviousStrongly Connected ComponentsNext →Matrix Exponentiation and Fast Power•*The scheduling problem appears for the third time, now handling arbitrary job durations with a DP that greedy could not touch — want to try mapping a new interval scheduling problem to this framework together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: Matrix Exponentiation and Fast Power


We've solved Fibonacci twice. Chapter 4's naive recursion was $O(\phi^n)$
But what if $n = 10^{18}$
Then $O(n)$
This chapter teaches **fast exponentiation** for integers and matrices. These two techniques open the door to linear-recurrence problems at astronomical scales, and they are the backbone of modular arithmetic computations we'll need in Chapters 21 and 22.


And we complete **Thread C's third milestone**: Fibonacci in $O(\log n)$
## 11.1 Fast Exponentiation for Integers


Computing $a^n$
$a^n = \begin{cases} 1 &#x26; \text{if } n = 0 \\ (a^{n/2})^2 &#x26; \text{if } n \text{ even} \\ a \cdot a^{n-1} &#x26; \text{if } n \text{ odd} \end{cases}$

---

# Chapter 12: Bipartite Matching


In **Chapter 7**, your social network introduced you to BFS. In **Chapter 8**, bridges exposed which friendships held the graph together. In **Chapter 9**, SCCs revealed the rumor-trapping echo chambers. Now Thread B reaches its fourth milestone: the administrator of the network wants to assign every user to a **team** such that no two friends share a team. When only two teams are available, the structure that makes this possible has a name — **bipartite** — and the problem of pairing friends with teammates efficiently is called **bipartite matching**.


Matching is one of those rare problems where a small, elegant algorithm solves an enormous class of real-world scenarios: job assignment, roommate pairing, course scheduling, marriage markets (yes, really), stable-configuration detection, and the foundation of network flow (Chapter 18). The core idea — the **augmenting path** — is deceptively simple: find an alternating chain that lets you flip an unmatched edge into a matched one, gaining a pair with no loss.


This chapter builds that idea from scratch. We'll detect bipartiteness with a two-color BFS, define matchings and augmenting paths, prove correctness via Berge's theorem, implement the Hungarian-style algorithm in $O(V \cdot E)$ speedup. Throughout, Thread B returns: we'll assign teams, explore why some networks resist team assignment entirely, and uncover the duality that makes matching so powerful.

---

# Chapter 13: Weighted Shortest Paths


In Chapter 7 you learned **BFS**, which finds the shortest path in unweighted graphs — every edge costs 1, and layers expand uniformly. Real problems rarely comply. Roads have lengths. Flights have durations. Network hops have latencies. Transactions have fees. The moment edges acquire weights, BFS breaks: the algorithm explores by *hop count*, not *distance*, and cheerfully returns a 3-hop path of total weight 100 when a 50-hop path of total weight 10 exists.


This chapter confronts weighted shortest paths head-on. Three classical algorithms partition the space:


We'll build each from the ground up: the relaxation operation, correctness arguments, implementation details, and — critically — when each is the right choice. We'll also meet two important extensions: **0-1 BFS** (for edges weighted $\in \{0, 1\}$
The strategic lesson of this chapter: **weights are not just numbers; they are model choices.** Many problems that don't obviously look like "shortest path" become shortest-path problems after you re-cast what an edge represents.


---


## 13.1 The Relaxation Primitive


Every shortest-path algorithm we'll meet is built from a single operation: **relaxation**.


### Definition: Relaxation


Let $d[v]$

```
if d[u] + w &#x3C; d[v]:
    d[v] = d[u] + w
    parent[v] = u
```


"If going through $u$
A shortest-path algorithm is a strategy for **which edges to relax in what order** such that when it terminates, $d[v]$
- **BFS** relaxes edges in order of BFS layers — correct when all weights are 1.


Understanding the common primitive makes it easy to remember each algorithm: they differ only in the iteration order.


### Invariants


For any shortest-path algorithm, two invariants must hold at termination:


1. **$d[v] \geq \text{dist}(s, v)$ at all times (no update ever *over*shoots).
2. **$d[v] \leq \text{dist}(s, v)$ at termination (every true improvement has been discovered).


Invariant 1 is automatic from the relaxation code. Invariant 2 is the *hard* part — the correctness argument for each algorithm.


---


## 13.2 Dijkstra's Algorithm


**Assumption: all edge weights are non-negative** ($w \geq 0$
### The Idea


Maintain a set of **finalized** vertices $F$
Repeatedly:


Terminate when all vertices are in $F$
### Why It Works (Informally)


When we add $u$
**This argument uses $w \geq 0$ With a negative edge, a path could dip below $d[u]$
### Implementation with a Binary Heap


```
function dijkstra(adj, s, n):
    d = array of infinity, size n
    d[s] = 0
    pq = min-heap of (dist, vertex)
    pq.push((0, s))
    while pq not empty:
        (du, u) = pq.pop_min()
        if du > d[u]:
            continue                  # stale entry, skip
        for each (v, w) in adj[u]:
            if d[u] + w &#x3C; d[v]:
                d[v] = d[u] + w
                pq.push((d[v], u))    # note: we don't decrease-key; we push a new entry
    return d
```


Complexity: each vertex is popped at most once with its *final* distance (later pops are stale and skipped). Each edge is relaxed at most once per vertex pop. Heap operations are $O(\log V)$
### The Lazy-Delete Trick


Classical textbook Dijkstra uses a **decrease-key** operation on the heap to update an existing entry's priority. This gives theoretical $O(V\log V + E)$
In practice, **always push a new heap entry and skip stale pops** (the `if du > d[u]: continue` line). This gives $O((V+E)\log V)$
### Example Trace


Graph: $s \to a$

```
Initial:  d = [0, ∞, ∞, ∞]      pq = [(0, s)]
Pop s (0): relax → d = [0, 2, 5, ∞]          pq = [(2, a), (5, b)]
Pop a (2): relax → d = [0, 2, 3, 6]          pq = [(3, b), (5, b), (6, c)]
  (from a, relax b: new distance d[a] + w(a,b) = 2 + 1 = 3 &#x3C; d[b] = 5, push (3, b) to heap;
   don't decrease-key the old (5, b), just leave it as stale)
Pop b (3): relax → d = [0, 2, 3, 5]          pq = [(5, b), (5, c), (6, c)]
Pop b (5): stale, skip
Pop c (5): no outgoing edges, done           pq = [(6, c)]
Pop c (6): stale, skip
```


Final distances: $d = [0, 2, 3, 5]$
### Common Misconception


*"I'll run Dijkstra on a graph with negative weights; it should still give something reasonable."*


**No.** Dijkstra can produce confidently wrong answers on graphs with negative edges. The finalization invariant fails. If you might have negative weights, use Bellman–Ford or reweight (Johnson's algorithm — Section 13.5).


### Tips from Experience


- **Never decrease-key.** Use the stale-skip pattern. Shorter, faster, no bugs.
- **Priority queue holds `(distance, vertex)` pairs.** Python: `heapq.heappush(pq, (d, v))`. C++: `priority_queue&#x3C;pair&#x3C;long long, int>, vector&#x3C;pair&#x3C;long long, int>>, greater&#x3C;>>`. Java: `PriorityQueue&#x3C;long[]>` with a comparator.
- **Watch for integer overflow.** Sum of edge weights across a long path can exceed `int`. Default to `long long` in C++ / `long` in Java / Python's arbitrary precision.
- **Guard against negative weights.** Add an assertion `assert(w >= 0)` when reading edges during development.


---


## 13.3 Bellman–Ford


**No assumption on weights.** Handles negative weights. Detects negative cycles.


### The Idea


After $k$
One more round (round $V$
### Implementation


```
function bellman_ford(edges, s, n):
    d = array of infinity, size n
    d[s] = 0
    for i in 1..n-1:
        updated = false
        for each (u, v, w) in edges:
            if d[u] + w &#x3C; d[v]:
                d[v] = d[u] + w
                updated = true
        if not updated:
            break                    # early termination
    # Final round: detect negative cycles
    for each (u, v, w) in edges:
        if d[u] + w &#x3C; d[v]:
            return None              # negative cycle reachable from s
    return d
```


Complexity: $O(VE)$
### Negative Cycle Detection


The final round is the cycle detector. If no relaxation happens, all distances are final; if any relaxation happens, the graph contains a negative cycle reachable from $s$
### Reconstructing the Cycle


If cycle detection triggers, reconstruct:


1. Let $v$
Follow `parent[]` backwards $V$
Walk the cycle until you return to the starting vertex.


### When to Use Bellman–Ford


- **Negative edge weights.** Common in currency arbitrage, penalty-reward graphs, and differential constraints.
- **Detecting negative cycles.** The FX-arbitrage classic: log each exchange rate, negate; a negative cycle means you can multiply money with each loop — free profit.


### Common Misconception


*"I only have a few negative edges, so Dijkstra is probably OK."*


**No.** Even one negative edge is enough to break Dijkstra's finalization invariant. The bug is subtle: Dijkstra may return a plausible answer that's silently wrong. Use Bellman–Ford, or reweight with Johnson's trick (Section 13.5).


---


## 13.4 Floyd–Warshall


**Single algorithm, all pairs, $O(V^3)$ Handles negative weights (no negative cycles). $V \leq 500$
### The Idea


Let $d[i][j]$
Induction:


$d_{k}[i][j] = \min(d_{k-1}[i][j],\ d_{k-1}[i][k] + d_{k-1}[k][j])$← PreviousBipartite MatchingNext →Segment Trees and Fenwick Trees•*Any cheapest sequence of operations from state A to state B is secretly a shortest path — model states as nodes, transitions as edges, and pick the right algorithm. Want to try modeling one together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Segment Trees and Fenwick Trees


You now have graph algorithms, DP, matching, and shortest paths — all general-purpose problem-solving weapons. But many problems aren't *about* graphs or optimization at all; they're about **arrays under dynamic queries**. Think: "sum of elements from index $l$
This chapter introduces the two essentials: **Fenwick trees** (also called **Binary Indexed Trees**, BITs) and **segment trees**. Fenwick trees are miraculously short ($\sim 10$
This is also **Thread A milestone 4**: a scheduling problem variant where tasks arrive online, and at each step you need the maximum-weight non-conflicting subset of tasks received so far. We'll build a segment tree over sorted endpoints, support insertion and range maximum queries in $O(\log n)$
By the end, you will have:


- A Fenwick tree for prefix sums and frequency tables.
- A segment tree for general range queries.
- Lazy propagation for range updates.
- A mental model for "any problem reducible to an associative operation on subarrays."


These structures are among the most *reused* tools in competitive programming. Master them, and a huge fraction of ad-hoc problems collapse into routine template calls.


---


## 14.1 The Range Query Problem


**The setup.** You have an array $A[0..n-1]$


**Naïve solution.** Scan the range on each query: $O(n)$
**Prefix-sum speedup (static arrays only).** If $A$
**The ask.** A data structure that supports **both** updates and queries in $O(\log n)$

---


## 14.2 Fenwick Trees (Binary Indexed Trees)


The Fenwick tree is a small masterpiece — $\sim$
### Definition: Fenwick Tree


A Fenwick tree for array $A[1..n]$
Here $\text{lowbit}(i) = i \,\&#x26;\, (-i)$
So $\text{BIT}[12]$
### Operations


**Prefix sum $A[1..i]$


```
function prefix_sum(BIT, i):
    s = 0
    while i > 0:
        s += BIT[i]
        i -= i &#x26; -i       # move to the previous "chunk"
    return s
```


Walks down the binary tree: from $i$
**Point update $A[i] \mathrel{+}= v$


```
function update(BIT, i, v, n):
    while i &#x3C;= n:
        BIT[i] += v
        i += i &#x26; -i       # move to the next "chunk" containing i
    return
```


Walks up: from $i$
**Range sum $A[l..r]$ `prefix_sum(r) - prefix_sum(l - 1)`.


### Full Implementation (C++-flavored pseudocode)


```
class Fenwick {
    int n;
    vector&#x3C;long long> bit;
public:
    Fenwick(int n) : n(n), bit(n + 1, 0) {}
    void update(int i, long long v) {
        for (; i &#x3C;= n; i += i &#x26; -i) bit[i] += v;
    }
    long long prefix(int i) {
        long long s = 0;
        for (; i > 0; i -= i &#x26; -i) s += bit[i];
        return s;
    }
    long long range(int l, int r) {
        return prefix(r) - prefix(l - 1);
    }
};
```


### When to Use Fenwick Trees


- **Prefix sums with point updates.** The canonical use case.
- **Frequency tables with dynamic additions.** "Given a stream of integers, at each step how many are $\leq x$
**Inversion counting.** Count pairs $(i, j)$
**Any associative, invertible operation.** Sum, XOR. Not max or min (not invertible — you can't "remove" a max from a cumulative maximum).


### Why Not Just Use a Segment Tree?


Fenwick trees are:


- Shorter (10 lines vs. 50).
- 2-3× faster constant-factor.
- Easier to memorize under contest pressure.


Segment trees are:


- More general (max, min, gcd — not just sum).
- Support range updates naturally (with lazy propagation).
- Handle arbitrary associative operations.


**Rule of thumb.** If the operation is sum or XOR and updates are point updates, use a Fenwick tree. Otherwise, segment tree.


### Common Misconception


*"Fenwick trees are magic; I don't need to understand them."*


**Half true.** You *can* use them as a black box. But understanding *why* they work (the binary representation of indices partitions prefix sums into $\log n$

---


## 14.3 Segment Trees: The Workhorse


A segment tree is a binary tree where each node represents a subrange of the array, storing $f$
### Structure


For an array of size $n$

```
Array A = [3, 1, 4, 1, 5, 9, 2, 6], f = sum

Segment tree (sums):

                  [0..7]=31
                 /         \
          [0..3]=9         [4..7]=22
          /      \          /       \
     [0..1]=4  [2..3]=5  [4..5]=14  [6..7]=8
      /  \     /  \      /  \       /  \
    [0][1]  [2][3]   [4][5]  [6][7]
    3   1   4   1    5   9   2   6
```


### Implementation: Array-Backed Segment Tree


```
// Mixed indexing: input array A is 0-indexed (start, end, idx range over 0..n-1);
// internal tree array t is 1-indexed (t[1] is root; t[0] unused).
class SegTree {
    int n;
    vector&#x3C;long long> t;    // t[1] is root, t[2i] left child, t[2i+1] right child
public:
    SegTree(int n) : n(n), t(4 * n, 0) {}

    void build(vector&#x3C;long long>&#x26; A, int node, int start, int end) {
        if (start == end) {
            t[node] = A[start];
            return;
        }
        int mid = (start + end) / 2;
        build(A, 2*node,     start, mid);
        build(A, 2*node + 1, mid + 1, end);
        t[node] = t[2*node] + t[2*node + 1];
    }

    void update(int node, int start, int end, int idx, long long val) {
        if (start == end) {
            t[node] = val;
            return;
        }
        int mid = (start + end) / 2;
        if (idx &#x3C;= mid) update(2*node,     start, mid,    idx, val);
        else            update(2*node + 1, mid + 1, end,  idx, val);
        t[node] = t[2*node] + t[2*node + 1];
    }

    long long query(int node, int start, int end, int l, int r) {
        if (r &#x3C; start || end &#x3C; l) return 0;              // no overlap
        if (l &#x3C;= start &#x26;&#x26; end &#x3C;= r) return t[node];      // full overlap
        int mid = (start + end) / 2;
        return query(2*node,     start, mid,    l, r)
             + query(2*node + 1, mid + 1, end,  l, r);
    }
};
```


### Complexity


### Operations You Can Use


Replace `+` with anything **associative**:


| Operation | Identity | Combine |
|---|---|---|
| Sum | 0 |
| Max |
| Min |
| GCD | 0 |
| Bitwise AND | all-1s |
| Bitwise OR | 0 |
| Bitwise XOR | 0 |
| Count of $\leq x$
0 |
| First $\geq x$
no-op | merge with predicate |


Segment trees generalize to any **monoid** — a set with an associative binary operation and an identity.


### Common Misconception


*"Segment trees are only for sums."*


**No.** They handle any associative operation. The sum example above is the most common, but max, min, and gcd are equally valid. You can even store compound structures (like tuples or sorted vectors) at each node.


### Merging Non-Scalar Values


For advanced problems, each segment tree node can store a **complex summary**: a sorted list, a hash, a polynomial, etc. The `combine` operation merges two summaries. Example: **range distinct count** stores a sorted list at each node; `combine` merges two sorted lists.


---


## 14.4 Lazy Propagation: Range Updates


What if an update is to a *range*, not a single point? "Add 5 to every element in $A[l..r]$
**Lazy propagation** fixes this in $O(\log n)$
### Implementation Sketch


```
class LazySegTree {
    vector&#x3C;long long> t, lazy;
    int n;

    void push(int node, int start, int end) {
        if (lazy[node] != 0) {
            t[node] += lazy[node] * (end - start + 1);
            if (start != end) {
                lazy[2*node]     += lazy[node];
                lazy[2*node + 1] += lazy[node];
            }
            lazy[node] = 0;
        }
    }

public:
    LazySegTree(int n) : n(n), t(4*n, 0), lazy(4*n, 0) {}

    void range_add(int node, int start, int end, int l, int r, long long val) {
        push(node, start, end);
        if (r &#x3C; start || end &#x3C; l) return;
        if (l &#x3C;= start &#x26;&#x26; end &#x3C;= r) {
            lazy[node] += val;
            push(node, start, end);
            return;
        }
        int mid = (start + end) / 2;
        range_add(2*node,     start, mid,    l, r, val);
        range_add(2*node + 1, mid + 1, end,  l, r, val);
        t[node] = t[2*node] + t[2*node + 1];
    }

    long long range_sum(int node, int start, int end, int l, int r) {
        if (r &#x3C; start || end &#x3C; l) return 0;
        push(node, start, end);
        if (l &#x3C;= start &#x26;&#x26; end &#x3C;= r) return t[node];
        int mid = (start + end) / 2;
        return range_sum(2*node,     start, mid,    l, r)
             + range_sum(2*node + 1, mid + 1, end,  l, r);
    }
};
```


### Key Invariant


**"Lazy" values represent updates that have been applied to this node's stored sum but not yet propagated to its children's stored sums.** Whenever we visit a node's children, we must first `push` the lazy value down.


### Common Misconception


*"I'll just rebuild the affected portion on every range update."*


**Don't.** That's $O(r - l)$
### Operation Combos


| Update | Query | Supported? |
|---|---|---|
| Point update | Range sum/max/min | Easy (basic segtree) |
| Range add | Range sum | Lazy propagation |
| Range add | Range max | Lazy propagation |
| Range assign | Range sum | Lazy propagation (assign lazy overrides add lazy) |
| Range multiply | Range sum | Lazy propagation with two lazy tags (add + mul) |


Harder combos need careful lazy-tag design. The rule: lazy tags must **compose** cleanly when stacked.


---


## 14.5 Thread A Return: Online Weighted Interval Scheduling


Recall Thread A: the weighted interval scheduling problem from Chapter 10. We solved it with DP in $O(n \log n)$
**New variant: online.** Intervals arrive one at a time. After each arrival, output the maximum-weight non-conflicting subset of all intervals received so far.


### Brute Force ($O(n^2)$
Re-run the DP from scratch after each new interval. Total: $O(n^3)$
### The Key Observation


Sort intervals by end time. Let $\text{dp}[i]$
$\text{dp}[i] = \max(\text{dp}[i-1],\ w_i + \text{dp}[p(i)])$

---

# Chapter 15: Union-Find (Disjoint Set Union)


Some data structures do a lot; Union-Find does almost nothing — and does it astonishingly well. Given a collection of elements, Union-Find answers two questions:


That's it. Two operations. Yet Union-Find underpins Kruskal's minimum spanning tree, offline connectivity queries, grid clustering, Tarjan's offline LCA, and countless ad-hoc "group merging" problems. With two tricks — **path compression** and **union by rank** — both operations run in $O(\alpha(n))$
This chapter will build Union-Find from scratch, explain both optimizations, prove (sketch) the $\alpha$
Fewer ideas than most chapters — but the payoff is enormous. When you see a problem with "merge groups" or "are these two things in the same component," reach for DSU *first*.


---


## 15.1 The Problem Union-Find Solves


### Definition: Disjoint Set Data Structure


A **disjoint set** data structure maintains a partition of elements into non-overlapping groups. It supports:


Two elements $x$
### Motivating Example


You have $n = 10^5$
**Brute force.** Use BFS or DFS from scratch after each addition to count components. $O(m \cdot (n + m))$
**Union-Find.** Maintain a DSU over the $n$
### Connectivity is the Canonical Application


Any problem that boils down to "are these things in the same group?" or "what happens when I merge two groups?" is a Union-Find candidate. Classic examples:


- **Kruskal's MST:** sort edges by weight; add each edge unless both endpoints are already in the same component. DSU handles the connectivity check.
- **Cycle detection in an undirected graph** (offline): add edges one at a time; a cycle forms when `Find(u) == Find(v)`.
- **Counting connected components after a series of queries:** decrement a counter on each successful union.
- **Percolation / reachability in grids:** each cell starts as its own component; merge with neighbors as cells open.


---


## 15.2 Naïve Implementation


**Forest representation.** Each group is a tree; each node points to its parent. The representative is the root (`parent[root] == root`).


```
function make_set(x):
    parent[x] = x

function find(x):
    while parent[x] != x:
        x = parent[x]
    return x

function union(x, y):
    rx = find(x)
    ry = find(y)
    if rx == ry:
        return
    parent[rx] = ry     # attach rx's root under ry
```


**Correctness:** `Find` walks up to the root; `Union` makes one root point to the other, merging the trees.


**Complexity:** in the worst case, trees degenerate into linked lists (each `Union` attaches one root under another, creating chains). `Find` becomes $O(n)$
We need two tricks to fix this.


---


## 15.3 The Two Tricks


### Trick 1: Union by Rank (or Union by Size)


Always attach the **shorter tree** under the **taller tree** during union. This keeps tree height logarithmic.


```
function make_set(x):
    parent[x] = x
    rank[x] = 0

function union(x, y):
    rx = find(x)
    ry = find(y)
    if rx == ry: return
    if rank[rx] &#x3C; rank[ry]:
        parent[rx] = ry
    elif rank[rx] > rank[ry]:
        parent[ry] = rx
    else:
        parent[ry] = rx
        rank[rx] += 1
```


**Why it works.** A tree of rank $r$
"Union by size" is a variant: track subtree sizes and always attach the smaller under the larger. Same asymptotics, slightly different constants.


### Trick 2: Path Compression


During `Find`, make every visited node point **directly to the root**. Amortized speed: every subsequent `Find` on those nodes is $O(1)$

```
function find(x):
    if parent[x] != x:
        parent[x] = find(parent[x])     # recursive compression
    return parent[x]
```


Or iteratively:


```
function find(x):
    root = x
    while parent[root] != root:
        root = parent[root]
    while parent[x] != root:
        next = parent[x]
        parent[x] = root
        x = next
    return root
```


**Why it works.** Nodes visited during a `Find` are "flattened": they become direct children of the root. Subsequent `Find`s on them are instant.


### Combined: $O(\alpha(n))$
With **both** union by rank **and** path compression:


**Effectively constant per operation.** The tightest known bound (Tarjan 1975). Proving this is famously hard — we won't do it here, but trust the result.


**In practice.** Even with just one of the two tricks, you get near-$\log n$
### Full Implementation


```
class DSU {
    vector&#x3C;int> parent, rank_;
public:
    DSU(int n) : parent(n), rank_(n, 0) {
        iota(parent.begin(), parent.end(), 0);     // parent[i] = i
    }

    int find(int x) {
        if (parent[x] != x)
            parent[x] = find(parent[x]);
        return parent[x];
    }

    bool unite(int x, int y) {
        int rx = find(x), ry = find(y);
        if (rx == ry) return false;
        if (rank_[rx] &#x3C; rank_[ry]) swap(rx, ry);
        parent[ry] = rx;
        if (rank_[rx] == rank_[ry]) rank_[rx]++;
        return true;
    }

    bool same(int x, int y) { return find(x) == find(y); }
};
```


20 lines. Memorize this template.


### Common Misconception


*"Path compression alone is good enough."*


**Incomplete.** With only path compression, amortized cost is $O(\log n)$

---


## 15.4 Application: Kruskal's Minimum Spanning Tree


### The MST Problem


Given a connected undirected graph $G = (V, E)$
**Spanning tree:** a subgraph that includes every vertex, has no cycles, and is connected. It has exactly $|V| - 1$
### Kruskal's Algorithm


```
function kruskal(V, edges):
    sort edges by weight ascending
    dsu = DSU(|V|)
    mst = []
    for (u, v, w) in edges:
        if not dsu.same(u, v):
            dsu.unite(u, v)
            mst.append((u, v, w))
            if len(mst) == |V| - 1:
                break
    return mst
```


**Correctness.** By the **cut property**: for any cut (partition of $V$
**Complexity.**


### Kruskal vs. Prim


**Prim's algorithm** grows the MST from a single vertex, using a priority queue: $O(E \log V)$
When to pick which:


- **Kruskal:** sparse graphs, offline edges, natural use of DSU.
- **Prim:** dense graphs, when you have adjacency lists already built.


### Common Misconception


*"Kruskal and Prim give different MSTs."*


**Sometimes true** when edge weights tie. All MST algorithms give a *valid* MST, but when ties exist, they may pick different tied edges. Total weight is always the same.


---


## 15.5 Application: Offline Connectivity Queries


**Setup.** Graph with $n$
- `add_edge(u, v)`


Online (with deletions too) is hard — we'll see later. But with just additions, DSU handles it in $O((n + q) \alpha(n))$

```
dsu = DSU(n)
for each operation:
    if add_edge(u, v): dsu.unite(u, v)
    elif connected(u, v): print(dsu.same(u, v))
```


### With Deletions: the Offline Trick


If operations include `remove_edge(u, v)` too, naive DSU fails. **But if you can preprocess all queries offline**, you can reverse the timeline:


1. Process all operations in reverse: deletions become additions, additions become deletions.
2. At the end of the reversed sequence, the graph is in its initial state minus everything added.
3. Walk forward through reversed operations, building up the graph with DSU, answering queries in reverse order.
4. Reverse the answer list at the end.


This works if the final query result is what matters, and if the edge "being deleted" never *appears again* in the original timeline.


For more complex scenarios, **link/cut trees** or **euler tour trees** handle online deletions — advanced topics we won't cover.


### Thread B Echo


Recall Thread B's network: friendships being added over time. DSU lets us efficiently report, at any moment, the number of connected components of friends, or whether two users are in the same community. Adding defriending (edge deletion) would require offline reversal or advanced structures.


---


## 15.6 Application: Grid Connectivity and Percolation


### Problem


An $n \times n$
- The number of connected components of open cells.
- Whether any top-row cell is connected to any bottom-row cell (percolation).


### DSU Approach


Each cell is a node ($n^2$
**Virtual nodes for row/column checks:** add two extra nodes, `TOP` and `BOT`. At the start, `TOP` is disconnected from everything. When a cell in the top row opens, union it with `TOP`; same for bottom row with `BOT`. Percolation is simply `dsu.same(TOP, BOT)`.


This trick — **virtual nodes for group properties** — generalizes: one virtual node per "equivalence class" to check membership in $O(\alpha(n))$
**Complexity.** $O(n^2 \alpha(n^2))$

---


## 15.7 Beyond Basic DSU


### Weighted Union-Find (for Equations)


Suppose you're tracking not just "are $x$
**Example — parity constraints.** Suppose we process constraints of the form "$x_i$
Use cases:


- "Given a sequence of constraints like $a_i - a_j = c_{ij}$
Preprocessing trees for LCA via offline Tarjan.


### DSU with Rollback


Standard DSU doesn't support "undo." For some problems (divide-and-conquer on time), you need **DSU with rollback**: no path compression, but union by rank + stack of operations. Each rollback is $O(\log n)$
Used in:


- Offline dynamic connectivity (with small-to-large merging + segment tree on timelines).
- Competitive problems like "after how many queries does the graph become connected?"


### Small-to-Large Merging


Not Union-Find itself, but a related pattern. When merging two structures (sets, heaps, maps, segment trees), always merge the **smaller** into the **larger**. Each element is "touched" at most $O(\log n)$
Appears in:


- Tree merging problems.
- DSU-on-tree (Sack).
- Heavy-light decomposition merging.
- Mo's algorithm (a spiritual cousin).


### Common Misconception


*"Weighted DSU is a special-purpose hack."*


**Not quite.** Weighted DSU generalizes cleanly to *any* group-valued weight: integers (mod $p$

---


## 15.8 Strategy: When Is This a DSU Problem?


A problem likely involves DSU if:


1. **You're merging groups.** Partitions, equivalence classes, connected components.
2. **You're asking "are these two things related?"** Connectivity, equivalence.
3. **Operations are incremental.** Adding edges, opening cells, linking elements.
4. **Deletions are absent or offline-reversible.** If deletions are online, DSU alone isn't enough.


Signs it might **not** be a DSU problem:


- Operations are about edges *within* a single group (like shortest path inside a component) — those need graph traversal, not DSU.
- You need per-group aggregations like sum, max — possible with DSU extensions, but check if BFS/DFS isn't simpler.
- Online deletions — need advanced structures.


---


## 15.9 Strategy: The Brute Force → DSU Transition


**Step 1: Brute force.** For each "are $u$
**Step 2: Precompute components.** If the graph is static, BFS once to label components. $O(V + E)$
**Step 3: DSU.** For dynamic edge additions. $O((V + Q) \alpha(V))$
**Step 4: DSU with virtual nodes.** For "does any special set reach another?"


**Step 5: DSU with rollback, or offline reversal.** For dynamic graphs with both additions and deletions.


**Step 6: Link/cut trees or ETT.** Online dynamic connectivity. Rarely needed in contests.


---


## 15.10 Exercises


### Concept Check


**Answer:** Start: `parent = [0,1,2,3,4,5]`, `rank = [0,0,0,0,0,0]`. Trees: six singletons.


**Answer:** With union by rank alone (no path compression), worst-case `Find` is $O(\log n)$
Without *either* optimization (the naïve version), a worst-case sequence produces a chain of length $n$


**Answer:** Without union by rank, unions may attach a large tree under a small one, so *worst-case* single-`Find` cost is $\Theta(n)$
Sketch (potential-function argument, Tarjan): assign each node $x$
1. Why does Kruskal's algorithm need a DSU? (Specifically: what does it check on each edge before adding it?)


**Answer:** Kruskal processes edges in ascending weight order and adds an edge $(u, v)$
A DSU does this in $O(\alpha(V))$
1. Explain the `TOP`/`BOT` virtual node trick for percolation in one paragraph.


**Answer:** Add two extra nodes `TOP` and `BOT` to the DSU that don't correspond to real cells. Whenever an actual top-row cell opens, `unite` it with `TOP`; whenever a bottom-row cell opens, `unite` it with `BOT`. Interior unions happen normally between adjacent open cells. The system percolates iff some path connects the top row to the bottom row — equivalently, iff `dsu.same(TOP, BOT)`. The virtual nodes aggregate "membership in the top/bottom row" into a single representative per set, turning an $O(n)$
### Application Problems


**Answer:**


**Approach.** Maintain a DSU and a running counter `components`, initially $n$

```
DSU dsu(n);
int components = n;
for (int i = 0; i &#x3C; m; i++) {
    auto [u, v] = edges[i];
    if (dsu.unite(u, v)) components--;
    cout &#x3C;&#x3C; components &#x3C;&#x3C; "\n";
}
```


**Complexity.** $O((n + m)\, \alpha(n))$
**Why brute force dies.** BFS per edge would be $O(m \cdot (n + m)) \approx 2 \times 10^{10}$
**Builds on §15.1 motivating example.** This is the textbook case for DSU. If the input also included edge *deletions*, we'd need the offline-reversal trick from §15.5 or DSU-with-rollback on a segment tree (Ch 15 Q14).


1. **Kruskal's on 8 cities.** Given the following weighted edges (8 cities, edges given as `(u, v, w)`):

```
(0,1,4) (0,7,8) (1,2,8) (1,7,11) (2,3,7) (2,5,4) (2,8,2)
(3,4,9) (3,5,14) (4,5,10) (5,6,2) (6,7,1) (6,8,6) (7,8,7)
```


Run Kruskal manually. List selected edges in order. What is the MST total weight?


**Answer:**


**Step 1: Sort edges by weight ascending.**


| Edge | Weight |
|---|---|
| (6,7) | 1 |
| (2,8) | 2 |
| (5,6) | 2 |
| (0,1) | 4 |
| (2,5) | 4 |
| (6,8) | 6 |
| (2,3) | 7 |
| (7,8) | 7 |
| (0,7) | 8 |
| (1,2) | 8 |
| (3,4) | 9 |
| (4,5) | 10 |
| (1,7) | 11 |
| (3,5) | 14 |


**Step 2: Process in order, accepting if endpoints are in different components.** (9 cities ⇒ MST has 8 edges.)


| Edge | w | DSU check | Action |
|---|---|---|---|
| (6,7) | 1 | different | **Take.** Components: `{6,7}` |
| (2,8) | 2 | different | **Take.** `{2,8}` |
| (5,6) | 2 | different | **Take.** `{5,6,7}` |
| (0,1) | 4 | different | **Take.** `{0,1}` |
| (2,5) | 4 | different | **Take.** `{2,5,6,7,8}` |
| (6,8) | 6 | same (both in `{2,5,6,7,8}`) | Skip. |
| (2,3) | 7 | different | **Take.** `{2,3,5,6,7,8}` |
| (7,8) | 7 | same | Skip. |
| (0,7) | 8 | different | **Take.** `{0,1,2,3,5,6,7,8}` |
| (1,2) | 8 | same | Skip. |
| (3,4) | 9 | different | **Take.** All 9 connected. Stop. |


**Selected edges:** (6,7,1), (2,8,2), (5,6,2), (0,1,4), (2,5,4), (2,3,7), (0,7,8), (3,4,9).


**Total weight:** $1 + 2 + 2 + 4 + 4 + 7 + 8 + 9 = 37$
**Verification:** 8 edges for 9 vertices — exactly $|V| - 1$


**Answer:**


**Addition-only case.** Maintain a DSU over users. On `friend(u, v)` call `dsu.unite(u, v)`. On `same_community(u, v)` query, print `dsu.same(u, v)`. Complexity $O((n + q)\, \alpha(n))$
**With deletions — offline reversal.** If we can read all operations in advance and deletions never "re-appear" (once a friendship ends, it doesn't resume in the same form in the input), walk the timeline backward:


```
# preprocess: determine which edges survive to the end
active = set of edges never deleted after their final addition
dsu = DSU(n); apply all 'active' unions upfront

answers = []
for op in reversed(operations):
    if op is friend(u,v) being "undone" going backward:
        # was a live edge at this point going forward — stays live in reverse
        pass  # already in DSU if it was active at end
    elif op is 'stop being friends(u,v)' → going backward becomes "restore the friendship"
        dsu.unite(u, v)
    elif op is a query:
        answers.append(dsu.same(u, v))

reverse(answers)  # to restore chronological order
```


The trick: deletions forward = additions backward. Since DSU supports only additions, we must consume the query stream in reverse. Complexity $O((n + q)\, \alpha(n))$
**When offline reversal fails.** If edges are added *and then added again later* after being deleted, the reverse-timeline trick breaks (you'd need to "un-unite" halfway through). Then use **DSU with rollback + segment tree on timelines** (Ch 15 Q14): $O((n + q) \log^2 n)$
**Thread B echo.** The addition-only version solves the common-case community analytics query. Defriending is rarer and usually offline (audit logs), which is exactly when the reversal trick applies.


1. **Grid Island Count.** A 2D grid of 0s and 1s. Each 1-cell is an island cell; two 1-cells are in the same island if adjacent (4-way). Compute the number of islands. Solve with DSU. Compare to BFS/DFS — when does each win?


**Answer:**


**DSU solution.** Encode each cell $(r, c)$

```
int R = grid.size(), C = grid[0].size();
DSU dsu(R * C);
int islands = 0;
for (int r = 0; r &#x3C; R; r++)
    for (int c = 0; c &#x3C; C; c++)
        if (grid[r][c] == 1) islands++;
for (int r = 0; r &#x3C; R; r++)
    for (int c = 0; c &#x3C; C; c++) {
        if (grid[r][c] != 1) continue;
        int id = r * C + c;
        if (r > 0 &#x26;&#x26; grid[r-1][c] == 1 &#x26;&#x26; dsu.unite(id, (r-1)*C + c)) islands--;
        if (c > 0 &#x26;&#x26; grid[r][c-1] == 1 &#x26;&#x26; dsu.unite(id, r*C + (c-1))) islands--;
    }
```


**Complexity.** $O(R \cdot C \cdot \alpha(RC))$
**DSU vs. BFS/DFS.**


Rule of thumb from §15.9: *static* ⇒ BFS/DFS; *dynamic with additions* ⇒ DSU.


**Answer:**


**State.** For each node $x$
**Find with weight accumulation.**


```
function find(x):
    if parent[x] != x:
        root = find(parent[x])
        weight[x] += weight[parent[x]]   # accumulate offset along compressed path
        parent[x] = root
    return parent[x]
```


Here `weight[x]` becomes $a_x - a_{\text{root}}$
**Relation $a_i - a_j = c$ Let $r_i = \text{find}(i)$


$\text{weight}[r_i] = a_{r_i} - a_{r_j} = (a_{r_i} - a_i) + (a_i - a_j) + (a_j - a_{r_j}) = -\text{weight}[i] + c + \text{weight}[j]$← PreviousSegment Trees and Fenwick TreesNext →Monotonic Stacks and Queues•*Weighted DSU can track relative values inside a group — parity constraints, distance offsets, consistency checks across merges. Want to try solving one of those more subtle DSU problems together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: Monotonic Stacks and Queues


Chapter 14 gave you segment trees — the $O(\log n)$
The pattern behind them is the same: **maintain only the "useful" elements in a deque, discarding ones that can never be the answer.** Each element is pushed and popped at most once, giving $O(n)$
This chapter covers four distinct patterns:


- **Monotonic stack:** "next greater element," histogram maxima, longest-valid-bracket.
- **Monotonic queue:** sliding window maximum in $O(n)$
**Monotonic deque for DP:** transition $\text{dp}[i] = \min(\text{dp}[j] + c(j, i))$
**Cartesian trees:** the data-structural cousin of monotonic stacks.


By the end you'll recognize these patterns immediately — and save a logarithmic factor on half the problems you meet.


---


## 16.1 The Monotonic Stack Pattern


### Problem: Next Greater Element


Given an array $A[0..n-1]$
**Brute force.** For each $i$
### The Monotonic Stack Idea


Process left to right, maintaining a **stack of indices** whose array values are **monotonically decreasing** (from bottom to top).


When we encounter $A[i]$


```
function next_greater_element(A):
    n = len(A)
    ans = [-1] * n
    stack = []                                  # stack of indices
    for i in 0..n-1:
        while stack and A[stack[-1]] &#x3C; A[i]:
            j = stack.pop()
            ans[j] = i
        stack.push(i)
    return ans
```


**Complexity.** Each index is pushed once and popped at most once. $O(n)$
### Why It Works


The stack's **invariant**: at any time, indices in the stack correspond to values that haven't yet found their "next greater." They're decreasing because if $A[j]$
**Why the invariant suffices.** If $A[j]$
### Variants


- **Next smaller element:** flip comparison. Stack is increasing.
- **Previous greater element:** scan right-to-left.
- **Previous smaller element:** scan right-to-left, flip comparison.


### Classic Application: Largest Rectangle in Histogram


Given heights $h[0..n-1]$
**Brute force.** For each pair $(l, r)$
**Monotonic stack.** For each bar $i$
$O(n)$
### Common Misconception


*"Monotonic stack only works for 'next greater' queries."*


**No.** It works for a large family of problems: sums, products, max/min over windows of undetermined size, even DP transitions. Think of it as a tool for **amortizing $O(n)$.


---


## 16.2 Monotonic Queue: Sliding Window Maximum


### Problem


Given $A[0..n-1]$
**Brute force.** For each $i$
**Heap-based.** Maintain a max-heap. Push each new element; when querying, pop stale entries. $O(n \log k)$
### The Monotonic Deque Idea


Maintain a **deque** of indices whose array values are **monotonically decreasing** (front is max, back is smallest).


For each new index $i$
1. **Evict from back:** while the deque's back has value $\leq A[i]$
**Push** $i$
**Evict from front:** while the front has index $\leq i - k$
**Report** `A[deque.front()]` as the current window's max.


```
function sliding_max(A, k):
    n = len(A)
    dq = deque()                              # indices, values monotonically decreasing
    result = []
    for i in 0..n-1:
        while dq and A[dq.back()] &#x3C;= A[i]:
            dq.pop_back()
        dq.push_back(i)
        if dq.front() &#x3C;= i - k:
            dq.pop_front()
        if i >= k - 1:
            result.push(A[dq.front()])
    return result
```


**Complexity.** Each index is pushed once, popped at most once. $O(n)$
### Variants


- **Sliding window minimum:** flip comparison. Deque is increasing.
- **Sliding window with condition:** instead of just max/min, maintain any deque-compatible predicate.


### Common Misconception


*"The deque stores values."*


**Store indices.** You need indices to check "is this element out of window yet?" Values alone lose that information. Always store indices; look up values as `A[dq.front()]`.


---


## 16.3 Monotonic Deque for DP


### The Pattern


Consider a DP with transition


$\text{dp}[i] = \min_{j \in [\max(0, i - k), i - 1]}\ \text{dp}[j] + c(j, i)$-block ordering on window starts), we'd get $O((n + q)\sqrt{n})$

---

# Chapter 17: String Matching and Hashing


Strings are everywhere. DNA sequences, log files, natural language, file paths, chat messages, URLs — each a sequence of characters that we query, search, compare, and manipulate. Competitive programming problems often hide string structure inside innocuous-looking questions: "does this book contain this phrase?", "how many distinct substrings does this password have?", "what's the longest palindrome in this genome?" Brute force is $O(n^2)$
This chapter builds your string toolkit:


- **Polynomial hashing:** the probabilistic Swiss Army knife — compare substrings in $O(1)$
**KMP (Knuth-Morris-Pratt):** deterministic $O(n + m)$
**Z-function:** a sibling to KMP with slightly different mechanics; sometimes easier to reason about.
- **Bonus preview:** suffix arrays and automata (full treatment in a future chapter).


We'll focus on practical implementation patterns you'll reuse in contests, plus the strategic question "when should I hash, and when do I need KMP?"


The deeper lesson: strings look "flat" but have rich internal structure (prefixes that are also suffixes, periodic patterns, etc.), and the fast algorithms exploit exactly this structure. Hashing *pretends* substrings are numbers; KMP *computes* their periodic structure. Both beat brute force by orders of magnitude.


---


## 17.1 The Substring Matching Problem


### Problem


Given a text $T$
### Brute Force


```
function brute_match(T, P):
    n = len(T); m = len(P)
    occurrences = []
    for i in 0..n - m:
        if T[i..i + m - 1] == P:
            occurrences.push(i)
    return occurrences
```


$O(nm)$
Two accelerations:


---


## 17.2 Polynomial Hashing


### The Idea


Treat a string as a base-$B$
$\text{hash}(s) = \sum_{i=0}^{|s|-1} s[i] \cdot B^{|s|-1-i} \pmod{M}$

---

# Chapter 18: Network Flow


**Thread B reaches its grand finale.** Chapter 7 introduced BFS on your social network. Chapter 8 found the bridges that kept communities connected. Chapter 9 uncovered the echo chambers via SCCs. Chapter 12 solved team assignment with bipartite matching. Now: a company wants to route *information packets* through the social network, from a set of source users to a set of destination users, subject to *capacity limits* on each friendship edge (each user can relay only so much per hour). Maximum information throughput: that's **maximum flow**.


Maximum flow is one of the most versatile tools in combinatorial optimization. Bipartite matching (Chapter 12), minimum vertex cover (Chapter 12), edge connectivity, image segmentation, scheduling with precedence constraints, project selection, assignment problems — all reduce to max-flow or min-cost flow. The beautiful **max-flow min-cut theorem** establishes the deep duality that makes these reductions possible.


This chapter covers:


- **Flow networks and the max-flow problem.**
- **The Ford-Fulkerson method** and its **residual graph**.
- **Edmonds-Karp:** BFS-based augmenting paths, $O(VE^2)$
**Dinic's algorithm:** BFS-layered DFS augmentation, $O(V^2 E)$ on bipartite.
- **The max-flow min-cut theorem** and its proof.
- **Applications:** bipartite matching as flow, minimum cut, project selection.
- **Min-cost flow (preview).**

---

# Chapter 19: Advanced Dynamic Programming


Chapter 5 taught you the 5-part DP framework (state, transition, base, order, answer). Chapter 10 built your library of classical DPs (LIS, LCS, edit distance, knapsack). Now we're ready for the advanced arsenal — three DP "shapes" that dominate competitive programming:


- **Interval DP** — DP over subranges. The state is a pair $(l, r)$
**Tree DP** — DP over subtrees. The state is a node (and sometimes a flag); the transition aggregates over children. Tree diameter, independent set on trees, tree coloring, path counting — all tree DP.


Each pattern has a signature complexity: interval DP is usually $O(n^3)$
**Quick refresher.** Recall Chapter 10's **5-part DP template**: state, transition, base cases, iteration order, answer extraction. Every DP in this chapter — interval, tree, bitmask, and the optimization techniques — fills in these five parts with the same discipline. If any feels unclear, write down the five parts explicitly before coding.


This chapter also introduces a bonus technique: **DP optimization tricks**. The **convex hull trick** drops $O(n^2)$

---


## 19.1 Interval DP


### Pattern


**State:** $\text{dp}[l][r]$
**Transition:** pick a split point $k \in [l, r - 1]$
$\text{dp}[l][r] = \min_{k} \text{dp}[l][k] + \text{dp}[k+1][r] + \text{merge\_cost}(l, k, r)$

---

# Chapter 20: Generating Functions and Closed Forms


**Thread C reaches its finale.** We started with naive Fibonacci in $O(\phi^n)$
Now for the grand reveal. Fibonacci has a **closed-form**:


$F_n = \frac{\phi^n - \psi^n}{\sqrt{5}}$

---

# Chapter 21: Modular Arithmetic and Number Theory


Competitive programming problems often say "output the answer modulo $10^9 + 7$
This chapter builds the modular-arithmetic and number-theoretic toolkit every competitive programmer must know:


- **Modular addition, multiplication, exponentiation.** The basics, but done right.
- **Modular inverse** via Fermat's little theorem and extended GCD.
- **Fermat's, Euler's, and the Chinese Remainder Theorem.**
- **Sieve of Eratosthenes** for prime generation.
- **Integer factorization** via trial division, Pollard's rho.
- **Primality testing** via Miller-Rabin.


These tools underpin problems that look very different — counting combinatorial structures, hashing strings, computing $\binom{n}{k} \pmod p$
The deeper lesson: **numbers modulo $p$. This endows them with division (modular inverse), structure (cyclic multiplicative group), and algebraic properties that make algorithms not only possible but elegant.


---


## 21.1 Modular Arithmetic Basics


### Definition: Congruence


For integers $a, b$
### Properties


**Subtraction and division are trickier.** Subtraction works ($a - c \equiv b - d$
**Division** doesn't directly make sense. To "divide by $c$
### Implementation


```
const int MOD = 1'000'000'007;

int add(int a, int b) { return (a + b) % MOD; }
int sub(int a, int b) { return (a - b + MOD) % MOD; }
int mul(long long a, long long b) { return (a * b) % MOD; }
```


Use `long long` for multiplication to avoid overflow (two 30-bit numbers can have 60-bit product).


### Common Misconception


*"I can just use `%` everywhere."*


**True but** watch for:


- Negative numbers: `-3 % 10` is implementation-defined (often `-3`). Always normalize.
- Overflow: `a * b` where both are near $10^9$
Chain of operations: don't let intermediate values exceed `long long` bounds.


In competitive programming, always `(a * b) % MOD` with `long long` arithmetic, even if both operands are already `int`.


---


## 21.2 Modular Exponentiation


### Problem


Compute $a^n \pmod m$
### Fast Power


Recall Chapter 11: fast power in $O(\log n)$

```
function mod_pow(a, n, m):
    result = 1
    a %= m
    while n > 0:
        if n % 2 == 1:
            result = (result * a) % m
        a = (a * a) % m
        n //= 2
    return result
```


$O(\log n)$
### Applications


- **Modular inverse** (Section 21.3).
- **RSA encryption** and other cryptography.
- **Probabilistic primality testing** (Miller-Rabin).


---


## 21.3 Modular Inverse


### Problem


Given $a$
**Existence condition.** $a^{-1}$
### Method 1: Fermat's Little Theorem (when $m$
**Fermat's little theorem.** If $m$
**Corollary.** $a^{-1} \equiv a^{m - 2} \pmod m$

```
function mod_inverse_prime(a, m):
    return mod_pow(a, m - 2, m)
```


$O(\log m)$
### Method 2: Extended Euclidean Algorithm (general case)


**Extended GCD.** Given $a, b$

```
function extended_gcd(a, b):
    if b == 0:
        return (a, 1, 0)
    (g, x1, y1) = extended_gcd(b, a % b)
    x = y1
    y = x1 - (a // b) * y1
    return (g, x, y)
```


If $\gcd(a, m) = 1$

```
function mod_inverse_egcd(a, m):
    (g, x, y) = extended_gcd(a, m)
    if g != 1:
        return None    # inverse doesn't exist
    return (x % m + m) % m
```


$O(\log m)$
### When to Use Which


- **$m$ Fermat's. Shorter, one function call.
- **$m$ Extended Euclidean. More general.


### Common Misconception


*"I'll just precompute `1.0 / a` as a floating-point."*


**No.** Modular inverse is an *integer* arithmetic concept. Floating-point division is unrelated and will give wrong answers modulo $m$

---


## 21.4 Fermat, Euler, and the Chinese Remainder Theorem


### Fermat's Little Theorem (Revisited)


For prime $p$
$a^{p - 1} \equiv 1 \pmod p$:

---

# Chapter 22: Combinatorics and Counting


"How many?" is one of the most common questions in competitive programming. How many ways to arrange $n$
This chapter builds a combinatorial toolkit:


- **Basic counting:** permutations, combinations, multisets, pigeonhole.
- **Binomial coefficients:** identities, Pascal's triangle, computing mod $p$
**Stars and bars:** distributing indistinguishable objects into distinguishable bins.
- **Inclusion-exclusion principle:** the counting swiss-army-knife for "at least one" and "exactly" problems.
- **Stirling numbers:** counting partitions into $k$
**Generating functions revisited:** applied to specific counting problems.


Combinatorics rewards pattern recognition. The same problem, in disguised form, appears over and over: "number of lattice paths," "number of subsets with property X," "number of permutations avoiding pattern Y." This chapter names the patterns so you can spot them instantly.


---


## 22.1 Basic Counting


### The Multiplication Principle


If you make $k$
Example: 3-letter passwords with 26 letters each $\Rightarrow 26^3 = 17576$
### Permutations


**Definition.** A permutation of $n$
**$k$ ordered choice of $k$
### Combinations


**Definition.** A combination is an unordered selection. Number of $k$
$\binom{n}{k} = \frac{n!}{k!(n - k)!}$i∑∣Ai∣−i&#x3C;j∑∣Ai∩Aj∣+i&#x3C;j&#x3C;k∑∣Ai∩Aj∩Ak∣−⋯

---

# Chapter 23: Game Theory


Two players sit across a table. They take turns making moves. The last to move wins. Who wins assuming both play optimally? This deceptively simple question — the setup of every **impartial combinatorial game** — turns out to have a rich, computable theory with surprising algorithmic depth.


This chapter covers **combinatorial game theory** applied to competitive programming:


- **The basic model:** impartial games, turns, winning positions.
- **Nim and the XOR strategy.**
- **Sprague-Grundy theorem:** every impartial game is equivalent to a Nim heap.
- **Game-tree DP** for games that don't decompose neatly.
- **Minimax and alpha-beta** (preview).
- **Partisan games** (preview).


Many contest problems present games in disguise: "two players alternate; each removes a stone from a pile; whoever can't move loses." The solution isn't trial-and-error — it's **Grundy numbers**, and once you have them, the game is solved in $O(1)$
The deeper lesson: **games have algebraic structure.** XOR combines game states; the "Grundy value" of a position summarizes its strategic content. This is analogous to how dynamic programming summarizes subproblem answers into a single number — except now the number lives in a group under XOR rather than $\min$

---


## 23.1 The Basic Model


### Definition: Impartial Game


A two-player game is **impartial** if:


1. Both players can make the same moves from any position (no "my pieces vs. your pieces").
2. The game is finite: eventually, someone has no legal moves.
3. The **last player to move wins** (convention called "normal play").


Examples:


- **Nim:** several piles of stones; on each turn, remove any positive number from any single pile. Last to move wins.
- **Subtraction games:** a pile of $n$
**Wythoff's game:** two piles; remove from one pile OR equally from both.


Non-examples:


- **Chess, go:** partisan (white pieces vs. black pieces). Different theory.
- **Games where the first player who can't move *wins*** ("misère" play): a separate, harder theory.


### Winning vs. Losing Positions


A position is:


- **Losing (P-position)** if every move leads to a winning position (the player about to move will lose).
- **Winning (N-position)** if at least one move leads to a losing position.


Base case: the "no moves" position is **losing** (normal play).


### Computing Win-Loss via DP


```
function winning(pos):
    if terminal(pos):
        return False         # no moves means losing
    for next_pos in moves(pos):
        if not winning(next_pos):
            return True      # we found a move to a losing position
    return False              # every move leads to a winning position
```


With memoization, polynomial in the state space.


### Example: Subtraction Game


Pile of $n$


Pattern: **multiples of 4 are losing.** Winning strategy: always move to a multiple of 4.


This type of pattern is the heart of game theory — a closed-form win-loss characterization obtained through DP or direct reasoning.


---


## 23.2 Nim


### Rules


Several piles with $a_1, a_2, \ldots, a_k$
### The Surprising Theorem


**Nim theorem.** The first player wins if and only if $a_1 \oplus a_2 \oplus \cdots \oplus a_k \neq 0$
### Intuition


If the XOR is 0, every move breaks symmetry, giving the opponent a non-zero XOR position. If the XOR is non-zero, we can restore it to zero in one move.


**Why restoration is always possible.** Let $X = \bigoplus_i a_i \neq 0$
### Strategy


**Existence of the move.** Let $b$
### Proof Sketch


- **If XOR = 0:** every move changes the XOR to non-zero (flipping at least one bit).
- **If XOR = $x \neq 0$ we showed a move exists to reach XOR = 0.


Then by induction, the XOR alternates each move, and the player facing XOR = 0 always loses.


### Example


Piles (3, 4, 5). XOR: $3 \oplus 4 \oplus 5 = 011_2 \oplus 100_2 \oplus 101_2 = 010_2 = 2$
The move: change pile 3 (value 3) to $3 \oplus 2 = 1$
### Implementation


```
function nim_winner(piles):
    x = 0
    for a in piles:
        x ^= a
    return x != 0
```


$O(k)$

---


## 23.3 Sprague-Grundy Theorem


The big generalization: **every impartial game (normal play) is equivalent to a Nim heap with some value $g$ called the **Grundy number** or **nimber**.


### Grundy Numbers


For a game position $P$
$g(P) = \text{mex}\{g(P_1), g(P_2), \ldots, g(P_m)\}$:

---

# Chapter 24: Binary Search on the Answer


You learned binary search in middle school: given a sorted array, find a value in $O(\log n)$
This chapter covers:


- **Classic binary search** — finding a value in a sorted array. The baseline.
- **Binary search on the answer** — the transformation strategy. Minimize/maximize *x* by binary-searching over candidate values of *x*, checking feasibility at each.
- **Parametric search** (preview) — when even the feasibility check is tricky.
- **Ternary search** — for unimodal functions.
- **Floating-point binary search** — handling precision issues.


The pattern is this: **many optimization problems reduce to "find the smallest / largest X such that P(X) holds," where P is a monotonic predicate.** Binary search over X + a polynomial feasibility check gives $O(\log V \cdot T(\text{check}))$
By the end, you'll recognize problems that are "binary-searchable" instantly — and save yourself hours of trying clever but failed approaches.


---


## 24.1 Classic Binary Search


### Problem


Given a sorted array $A[0..n-1]$
### Implementation


```
function binary_search(A, x):
    lo = 0
    hi = len(A) - 1
    while lo &#x3C;= hi:
        mid = (lo + hi) // 2
        if A[mid] == x:
            return mid
        elif A[mid] &#x3C; x:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
```


$O(\log n)$
### Common Pitfalls


- **Integer overflow:** `(lo + hi) // 2` can overflow in languages with fixed-width integers. Use `lo + (hi - lo) // 2`.
- **Off-by-one:** `lo &#x3C;= hi` vs. `lo &#x3C; hi` — picking the wrong one loops forever or misses cases.


### Lower Bound and Upper Bound


Two useful variants:


```
function lower_bound(A, x):
    lo = 0
    hi = len(A)
    while lo &#x3C; hi:
        mid = (lo + hi) // 2
        if A[mid] &#x3C; x:
            lo = mid + 1
        else:
            hi = mid
    return lo
```


Note: `hi = len(A)` (not `len(A) - 1`), and the loop is `lo &#x3C; hi`. Returns `n` if every element is less than `x`.


### Use Cases


---


## 24.2 Binary Search on the Answer


This is the strategic leap. The idea: **instead of searching an array, search over a range of candidate "answers."** You have a monotonic predicate $P(\text{answer})$
### The Template


```
function binary_search_on_answer(lo, hi):
    while lo &#x3C; hi:
        mid = (lo + hi) // 2
        if P(mid):
            hi = mid       # mid is achievable; maybe smaller works
        else:
            lo = mid + 1
    return lo
```


Adaptable to:


- **Find smallest $x$ the above template.
- **Find largest $x$ flip direction.
- **Find $x$ shrink the interval.


### Why It Works


If $P$
### Example: Minimum Capacity to Ship Packages in $D$
Problem: given packages with weights $w_1, w_2, \ldots, w_n$
**Predicate $P(C)$ "Can we ship all packages in $\leq D$
**Monotonic:** if $C' \geq C$
**Binary search range:** $[\max w_i, \sum w_i]$

```
function min_capacity(weights, D):
    def feasible(C):
        days = 1
        load = 0
        for w in weights:
            if load + w > C:
                days += 1
                load = 0
            load += w
        return days &#x3C;= D

    lo = max(weights)
    hi = sum(weights)
    while lo &#x3C; hi:
        mid = (lo + hi) // 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo
```


$O(n \log(\sum w_i))$
### Example: Allocate Pages to Students


Problem: $n$
**Predicate $P(L)$ "Can we partition the books into $\leq m$
**Binary search on $L$


### Example: Minimum Time to Clean a Hallway


Problem: $k$
**Predicate $P(T)$ "Given time $T$
Binary search on $T$
### Example: Thread A Variant


Recall Thread A: weighted interval scheduling. A variant: "given $n$
**Predicate $P(w)$ "Is there a non-overlapping subset consisting only of intervals with weight $\geq w$
Binary search on $w$
### Common Misconception


*"Binary search on the answer requires the answer to be an integer."*


**No.** It works with floating-point too, with some care (Section 24.5). Also works over any totally ordered set — including custom-defined metric spaces.


---


## 24.3 Monotonicity: The Key Ingredient


The predicate $P(x)$


Non-monotonic predicates **cannot be binary-searched**. They need other techniques.


### How to Check Monotonicity


Ask: if the answer is achievable with parameter $x$
- **Shipping capacity:** bigger boat is always better. ✓ Monotonic.
- **Tree diameter:** not monotonic in any natural parameter.


When in doubt, try small cases: compute $P(x)$
### Common Misconception


*"If it's not monotonic, binary search is useless."*


**Partly true.** But sometimes, rephrasing the problem yields a monotonic version. Example: instead of minimizing *X*, minimize *a function of X* that is monotonic. Or: binary search on a different parameter.


---


## 24.4 Ternary Search


For **unimodal functions** — functions that first decrease then increase (or vice versa) — binary search doesn't work (not monotonic), but **ternary search** does.


### Algorithm


Suppose $f: [\text{lo}, \text{hi}] \to \mathbb{R}$

```
function ternary_search(f, lo, hi, eps):
    while hi - lo > eps:
        m1 = lo + (hi - lo) / 3
        m2 = hi - (hi - lo) / 3
        if f(m1) &#x3C; f(m2):
            hi = m2
        else:
            lo = m1
    return (lo + hi) / 2
```


Each iteration shrinks the interval by a factor of $2/3$
For integer domains, do $\sim 100$
### When to Use


- **Minimize a convex function** over a continuous or discrete interval.
- **"Find the best" in a noisy but unimodal space.**


### Common Misconception


*"Ternary search works for any function."*


**Strictly no.** The function must be unimodal. For general functions, you need gradient descent, simulated annealing, or exhaustive search.


---


## 24.5 Floating-Point Binary Search


Binary search over real numbers requires care: exact termination is impossible.


### Two Approaches


**Approach 1: Iteration count.** Run $\sim 60$

```
function float_binary_search(lo, hi):
    for _ in range(100):
        mid = (lo + hi) / 2
        if feasible(mid):
            hi = mid
        else:
            lo = mid
    return lo
```


**Approach 2: Epsilon tolerance.** Continue while `hi - lo > eps`.


```
while hi - lo > 1e-9:
    mid = (lo + hi) / 2
    ...
```


Epsilon choice matters: too large → imprecise; too small → may never terminate due to floating-point rounding.


### Recommendations


- **Use fixed iteration count.** More robust than epsilon comparisons.
- **Output format:** problem specifies tolerance (e.g., $10^{-6}$
**Avoid cumulative error.** Recompute predicate from scratch each time; don't incrementally update with possible drift.


### Example: Square Root


```
function sqrt(x):
    lo, hi = 0, max(1, x)
    for _ in range(100):
        mid = (lo + hi) / 2
        if mid * mid > x:
            hi = mid
        else:
            lo = mid
    return (lo + hi) / 2
```


100 iterations, converges to $2^{-100}$

---


## 24.6 Parametric Search (Preview)


**Parametric search** is an advanced technique where you binary search over a parameter while simultaneously using a feasibility algorithm whose output depends on the parameter.


Examples:


- **Median of running sums.** Find the median of sums $A[l] + A[l+1] + \cdots + A[r]$
**Largest rectangle fitting constraints.** Maximize an edge while varying another edge.


For most contests, regular binary search on the answer suffices. Parametric search is a rare tool for very specific problems.


---


## 24.7 Strategy: When Is This a "Binary Search on Answer" Problem?


**Signals:**


1. **The problem asks "minimize" or "maximize" a value.**
2. **The feasibility of a candidate value can be checked in polynomial time.**
3. **Feasibility is monotonic:** bigger (or smaller) candidates are always "better" or "worse."
4. **Direct DP/greedy is hard or slow.**


### Pattern Recognition


- "Minimize the maximum of ___" — often binary-searchable.
- "Maximize the minimum of ___" — often binary-searchable.
- "Find the k-th smallest ___" — sometimes binary-searchable.
- "Find the largest X such that Y holds" — directly binary search on X.


---


## 24.8 Strategy: The Brute Force → Binary Search Transition


**Step 1: Brute force.** Try every candidate. $O(\text{range} \cdot \text{check})$
**Step 2: Prove monotonicity.** Is $P(x + 1) \Rightarrow P(x)$
**Step 3: Write $P$ The check is usually the crux; spend time here.


**Step 4: Binary search.** $O(\log(\text{range}) \cdot \text{check})$
**Step 5: Handle edge cases.** Empty input, all-identical elements, extreme parameters.


**Step 6: Verify on small inputs.** Brute force vs. binary search should agree.


---


## 24.9 Exercises


### Concept Check


**Q1.** In the shipping problem with weights [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] and 5 days, find the minimum capacity. Show the binary search.


**Answer:** Set $lo = \max w_i = 10$
- `mid = 32`: Day 1: 1+2+3+4+5+6+7=28 (next 8 → 36>32, cut). Day 2: 8+9=17 (+10=27≤32). Day 2 takes 8+9+10=27. Total: 2 days ≤ 5. Feasible → `hi = 32`.
- `mid = 21` (`lo=10, hi=32`): Day 1: 1+…+6=21 (+7=28>21, cut). Day 2: 7+8=15 (+9=24>21, cut). Day 3: 9 (+10=19). Day 3: 9+10=19. Total: 3 days ≤ 5. Feasible → `hi = 21`.
- `mid = 15` (`lo=10, hi=21`): Day 1: 1+2+3+4+5=15 (+6=21>15). Day 2: 6+7=13 (+8=21>15). Day 3: 8 (+9=17>15). Day 4: 9 (+10=19>15). Day 5: 10. Total: 5 days = 5. Feasible → `hi = 15`.
- `mid = 12` (`lo=10, hi=15`): Day 1: 1+2+3=6 (+4=10, +5=15>12); so 1+2+3+4=10 (+5=15>12). Day 2: 5+6=11 (+7=18>12). Day 3: 7 (+8=15>12). Day 4: 8 (+9=17>12). Day 5: 9 (+10=19>12). Day 6: 10. Total: 6 days > 5. Infeasible → `lo = 13`.
- `mid = 14` (`lo=13, hi=15`): Day 1: 1+2+3+4=10 (+5=15>14). Day 2: 5+6=11 (+7=18>14). Day 3: 7 (+8=15>14). Day 4: 8 (+9=17>14). Day 5: 9 (+10=19>14). Day 6: 10. 6 days > 5. Infeasible → `lo = 15`.


Loop exits with `lo = hi = 15`. **Answer: $C = 15$


**Q2.** Verify: the shipping predicate $P(C)$
**Answer:** If capacity $C$
**Q3.** Compute $\sqrt{100}$ using 10 iterations of floating-point binary search starting from $[0, 100]$

---

# Chapter 25: Two Pointers, Sliding Window, Coordinate Compression, and Sweep Line


We've built your toolkit from graphs (Ch 7-9, 12-13, 15, 18) through DP (Ch 5, 10, 19) through data structures (Ch 14-16) through number theory and combinatorics (Ch 20-23) through binary search (Ch 24). This chapter closes the toolkit with four lightweight but powerful techniques that fill important gaps:


- **Two pointers** — linear-time algorithms for pairs $(i, j)$
**Sliding window** — a specific two-pointer pattern for contiguous subarrays.
- **Coordinate compression** — mapping $10^9$
**Sweep line** — processing geometric or interval events in sorted order.


These techniques are **lightweight** — often 10-30 lines, no heavy data structures — yet they solve a huge swath of problems that would otherwise need Fenwick trees, segment trees, or heavy DP. When you recognize the pattern, you cut complexity and code size dramatically.


By the end, you'll see sliding windows in every third problem, use coordinate compression without thinking about it, and sweep lines for any "events over time" scenario.


---


## 25.1 Two Pointers


### The Pattern


Two pointers scan an array with two indices $l, r$
- Both start at 0 (or both at 0 and end).


**Key property:** total movement of each pointer is $O(n)$
### Classic Example: Pair Sum in Sorted Array


Given a sorted array $A$

```
function two_pointer_pair_sum(A, k):
    l = 0
    r = len(A) - 1
    while l &#x3C; r:
        s = A[l] + A[r]
        if s == k:
            return (l, r)
        elif s &#x3C; k:
            l += 1
        else:
            r -= 1
    return None
```


$O(n)$
### Example: Longest Subarray with Sum at Most $k$
Given positive-valued $A$

```
function longest_subarray(A, k):
    l = 0
    s = 0
    best = 0
    for r in 0..len(A) - 1:
        s += A[r]
        while s > k:
            s -= A[l]
            l += 1
        best = max(best, r - l + 1)
    return best
```


$O(n)$
### When Two Pointers Works


**Condition:** when $r$
**Examples of problems where this works:**


- Sorted array pair queries (pair sum, closest pair).
- "Smallest window containing X" or "longest window with at most Y."
- Merging two sorted arrays.


**Examples of problems where it doesn't directly:**


- Unsorted arrays without a sort preprocess.


---


## 25.2 Sliding Window


### The Pattern


A sliding window is a contiguous subarray $[l, r)$
**Key operations:** maintain a summary of the window (sum, max, count of distinct elements, etc.) as $l$
### Example: Maximum Sum of Subarray of Length $k$

```
function max_sum_k(A, k):
    s = sum(A[0..k-1])
    best = s
    for r in k..len(A) - 1:
        s += A[r] - A[r - k]
        best = max(best, s)
    return best
```


$O(n)$
### Example: Longest Substring with at Most $k$

```
function longest_distinct(s, k):
    from collections import defaultdict
    count = defaultdict(int)
    l = 0
    best = 0
    for r in 0..len(s) - 1:
        count[s[r]] += 1
        while len(count) > k:
            count[s[l]] -= 1
            if count[s[l]] == 0:
                del count[s[l]]
            l += 1
        best = max(best, r - l + 1)
    return best
```


$O(n)$
### Sliding Window with Monotonic Deque


Recall Chapter 16: sliding window max uses a monotonic deque. $O(n)$
### Common Misconception


*"Sliding window is just two pointers with an extra structure."*


**Yes, exactly.** Sliding window is a two-pointer pattern over contiguous subarrays, augmented with a summary of the window. The underlying logic — monotonic advancement — is the same.


---


## 25.3 Coordinate Compression


### The Problem


You have $n$
### The Solution


Map all $n$
### Implementation


```
function compress(values):
    sorted_unique = sorted(set(values))
    rank = {v: i for i, v in enumerate(sorted_unique)}
    return [rank[v] for v in values]
```


$O(n \log n)$
### Applications


- **Inversions counting with huge values.** Compress; then Fenwick-tree count.
- **Offline interval queries** where endpoints are huge.
- **2D coordinate compression** for rectangle/sweep line problems.


### Example: Inversions with $A[i] \leq 10^9$
Without compression, Fenwick tree would need size $10^9$

```
function count_inversions(A):
    compressed = compress(A)
    n = len(A)
    bit = Fenwick(n)
    ans = 0
    for i in n - 1..0:
        ans += bit.prefix(compressed[i] - 1)
        bit.update(compressed[i], 1)
    return ans
```


$O(n \log n)$
### Common Misconception


*"Coordinate compression changes the algorithm."*


**No.** It just reindexes. The algorithm runs on ranks instead of original values. Since only order matters (not actual values), results are identical.


---


## 25.4 Sweep Line


The sweep line technique processes **events in sorted order**, maintaining a dynamic state as the "line" moves through.


### Pattern


1. Extract events from the problem. Each event has a coordinate (often a time or a position) and a type.
2. Sort events by coordinate.
3. Maintain a data structure (set, segment tree, etc.) that tracks the current state.
4. Process each event in order, updating the state and recording answers.


### Example: Interval Overlaps (Maximum Concurrent)


Given $n$
**Events:** for each interval, create a `+1` event at $s_i$
Sort by coordinate. Process:


```
function max_overlap(intervals):
    events = []
    for (s, e) in intervals:
        events.push((s, +1))
        events.push((e, -1))
    events.sort()           # tie-breaker: -1 before +1 for [s, e) convention
    count = 0
    best = 0
    for (x, t) in events:
        count += t
        best = max(best, count)
    return best
```


$O(n \log n)$
**Why -1 before +1 at ties?** For half-open intervals $[s, e)$
### Example: Finding All Overlapping Rectangles


$n$
**Sweep line along the x-axis.** Events: "rectangle starts at $x_1$
Using an interval tree or segment tree: $O((n + k) \log n)$
### Example: Closest Pair of Points


$n$
**Sweep along x-axis.** Maintain a sorted-by-y set of points within distance $d$
$O(n \log n)$
### Thread A Connection


Thread A's interval scheduling is essentially a sweep-line problem. Sort intervals by start time; process left-to-right; maintain state about best achievable weight up to current position.


### Common Misconception


*"Sweep line is only for geometry."*


**Far from it.** Sweep line is useful anywhere events occur over a sorted axis: time (for scheduling), space (for geometry), array indices (for ad hoc problems). The pattern is universal.


---


## 25.5 Strategy: Choosing the Right Lightweight Technique


| Situation | Tool |
|---|---|
| Sorted array, pair query | Two pointers |
| Contiguous subarray with fixed size | Sliding window |
| Contiguous subarray with flexible size, monotonic condition | Sliding window |
| Sliding window max/min | Monotonic deque |
| Range queries on huge values | Coordinate compression + Fenwick/segtree |
| Interval events over time/space | Sweep line |
| 2D geometry with overlaps | Sweep line + balanced BST |
| Closest pair | Sweep line + sorted set |


### Recognition Heuristics


- **"Find pairs/subarrays with property X":** Two pointers or sliding window.
- **"Points/intervals in a geometric layout":** Sweep line.
- **"Massive value range":** Coordinate compression.
- **"Fixed window size, aggregated property":** Sliding window with summary maintenance.


---


## 25.6 Strategy: The Brute Force → Lightweight Transition


**Step 1: Brute force.** $O(n^2)$
**Step 2: Observe monotonicity/structure.** Can $l$
**Step 3: Apply the technique.**


- Sorted + monotonic → Two pointers.
- Contiguous windows → Sliding window.
- Events over axis → Sweep line.
- Huge values → Compress first.


**Step 4: $O(n \log n)$ Usually sufficient for contest constraints.


**Step 5: Stress test.** Always compare against brute force for small $n$

---


## 25.7 Recognizing Sweep Line in Disguise


Sweep line is one of the most *underrecognized* techniques in competitive programming. Many problems that look like 2D geometry, graph pathology, or pure counting are, at heart, "process events in sorted order and maintain a running state." This section trains you to spot the pattern even when no "axis" is explicitly mentioned.


### Pattern Recognition: Problems That ARE Sweep Line but Don't Look Like It


| Surface Problem | Hidden Sweep |
|---|---|
| "Count pairs $(i, j)$
Sort one array, sweep through the other; maintain a valid-range pointer (two-pointer on steroids) |
| "Maximum overlap of intervals at any point" | Events = +1 at start, -1 at end; sweep by coordinate, track running count |
| "Offline range updates and point queries" | Sort update endpoints + query points as events; prefix-sum the deltas |
| "Area of union of axis-aligned rectangles" | Sweep vertical line through x-events; maintain segment tree of horizontal coverage |
| "Closest pair of points in 2D" | Sort by x; sweep; maintain balanced BST of active points ordered by y |
| "Skyline / building contour" | Event-based processing with a max-heap of active heights |
| "Count numbers in range $[L, R]$
Sort queries and numbers as events; sweep through values |


Each of these can be described in the same skeleton:


1. Extract *events* from the problem — each with a coordinate and a type.
2. Sort events by coordinate (with a careful tiebreak rule).
3. Maintain a data structure holding the current *state*.
4. Process events in order, updating state and emitting answers.


### Decision Criteria


Ask three questions:


1. **Is there a natural ordering?** Time, space, value, index — any axis along which events can be linearly swept.
2. **Do elements "enter" and "exit" monotonically?** Each element, once excluded, stays excluded (or re-enters at a later, predictable coordinate).
3. **Can state be maintained in a structure supporting $O(\log n)$ Heap, balanced BST, Fenwick/segment tree — not just a scalar.


If all three are yes, sweep line is almost certainly the intended technique.


### Capstone Worked Example: Maximum Overlapping Intervals with Point Queries


> **Problem.** Given $n$


**Naïve solution.** For each query, scan all intervals: $O(nq)$
**Sweep-line solution.** Treat all starts, ends, and queries as events along a shared axis.


**Event types** (for *closed* intervals):


**Tiebreak at the same coordinate.** Encode a secondary sort key `type_order`:


- `0` for starts (apply `+1` first, so a query at the same coordinate sees the interval as active).
- `1` for queries (read state).
- `2` for ends (apply `-1` last, so a query at the endpoint still counts the interval).


**Pseudocode:**


```
function answer_queries(intervals, queries):
    events = []
    for (s, e) in intervals:
        events.push((s, 0, +1, None))       # start
        events.push((e, 2, -1, None))       # end
    for (j, p) in enumerate(queries):
        events.push((p, 1, 0, j))           # query, carrying its index
    events.sort()                           # by (coord, type_order, ...)

    count = 0
    answers = [0] * len(queries)
    for (coord, order, delta, qid) in events:
        if order == 1:                      # query
            answers[qid] = count
        else:
            count += delta
    return answers
```


**Small worked trace.** Let $n = 4$
Events (coordinate, type_order, delta, qid):


| Event | Coord | Type | Δ | qid |
|---|---|---|---|---|
| start #1 | 1 | 0 | +1 | — |
| start #2 | 2 | 0 | +1 | — |
| query p=3 | 3 | 1 | 0 | 0 |
| start #3 | 4 | 0 | +1 | — |
| query p=5 | 5 | 1 | 0 | 1 |
| end #1 | 5 | 2 | −1 | — |
| end #2 | 6 | 2 | −1 | — |
| start #4 | 7 | 0 | +1 | — |
| query p=8 | 8 | 1 | 0 | 2 |
| end #3 | 8 | 2 | −1 | — |
| end #4 | 10 | 2 | −1 | — |


Processing in sorted order (`count` starts at 0):


| Event | Action | `count` after | Emit |
|---|---|---|---|
| (1,0): start #1 | +1 | 1 | — |
| (2,0): start #2 | +1 | 2 | — |
| (3,1): query 0 | read | 2 | **2** |
| (4,0): start #3 | +1 | 3 | — |
| (5,1): query 1 | read | 3 | **3** |
| (5,2): end #1 | −1 | 2 | — |
| (6,2): end #2 | −1 | 1 | — |
| (7,0): start #4 | +1 | 2 | — |
| (8,1): query 2 | read | 2 | **2** |
| (8,2): end #3 | −1 | 1 | — |
| (10,2): end #4 | −1 | 0 | — |


**Answers:** $[2, 3, 2]$
**Complexity.** Sorting $2n + q$
### The "Monotonic in Disguise" Principle


Some problems have no explicit time or space axis but become sweep-line once you **sort by a chosen key** and sweep through in that order, maintaining a structure indexed by a *different* attribute (often the original position).


Examples:


- **Count pairs $(i, j)$ Sort by *value* (descending), sweep; maintain a Fenwick tree indexed by *original position*. At each step, query "how many positions $&#x3C; i$
**Offline range-max queries with point updates.** Sort queries by right endpoint; sweep array left-to-right; after inserting $A[r]$
**"Mo's algorithm"** (not covered in this book) sorts queries by a clever block-based key and sweeps, adding/removing one element at a time.


The deep lesson: **sweep line is about any total ordering** in which events are processed sequentially, not just literal left-to-right motion on a number line.


### Common Pitfalls


- **Half-open vs. closed interval conventions.** For $[s, e)$
**Event ordering at identical coordinates.** When multiple event types collide at the same coordinate, decide explicitly: starts-before-ends? queries-between? A badly-chosen tiebreak looks correct on small inputs and breaks on edge cases.
- **Floating-point coordinates.** If events share coordinates under finite precision, floating-point comparisons can misorder them. Rescale to integers (multiply by a large constant and round) or add an epsilon bias to end events — never sort raw floats that might compare `==`.
- **Forgetting to carry query indices through the sort.** Queries are reordered during the sweep; you must remember each query's original position to emit answers in the input order, not the sweep order.


### When Sweep Line Does *Not* Apply


Sweep line fails when:


- **Events are not linearly orderable.** Events on a 2D grid with no sensible total ordering may need 2D-specific structures (kd-trees, range trees).
- **Events must be processed multiple times.** If the "running state" can't be summarized in a structure reusable across events, sweep degrades to $O(n^2)$
**The problem genuinely requires all events simultaneously.** E.g., solving a global optimization where every event interacts with every other — this is typically DP or flow territory, not sweep.


### Strategic Recap


> **If a problem talks about intervals, points in space/time, "concurrent," "overlap," "coverage," "contour," or "events" — your first thought should be sweep line.**


> If the problem doesn't use those words but reduces to "process elements in sorted order while maintaining structure $S$


Sweep-line thinking, once internalized, collapses many problems into a uniform template. The hard part is *recognition*; once you see the events, the implementation is nearly mechanical.


---


## 25.8 Exercises


### Concept Check


**Q1.** For sorted $A = [1, 3, 5, 7, 9, 11]$
**Answer:** Initialize $l = 0, r = 5$


Return immediately. If we wanted *all* pairs (as in Q6), continue: advance $l = 1, r = 4$


Advance: $l = 2, r = 3$


Advance: $l = 3, r = 2$
**Q2.** For $A = [1, 2, 3, 4, 5]$
**Answer:** Initial window $A[0..2] = [1, 2, 3]$


Sums: $[6, 9, 12]$
**Q3.** Compress the array $[10, 10^9, 5, 10^7, 10]$
**Answer:** Distinct values sorted ascending: $[5, 10, 10^7, 10^9]$


Apply to input: $[10, 10^9, 5, 10^7, 10] \to [1, 3, 0, 2, 1]$
Result: **$[1, 3, 0, 2, 1]$. The original has 4 distinct values mapped into $[0, 4)$
**Q4.** Explain in one paragraph the difference between "sliding window" and "general two pointers."


**Answer:** Sliding window is a *specialization* of two pointers to the case where $[l, r]$
**Q5.** In the interval overlap sweep, why does the tiebreak "-1 before +1" matter for half-open intervals?


**Answer:** For half-open intervals $[s, e)$
For closed intervals $[s, e]$
### Application Problems


**Q6.** **Two Sum in Sorted Array.** Given sorted $A$

Hint
Start $l = 0, r = n-1$

**Answer:**


```
function all_pair_sums(A, k):
    l, r = 0, len(A) - 1
    pairs = []
    while l &#x3C; r:
        s = A[l] + A[r]
        if s == k:
            pairs.append((l, r))
            l += 1
            r -= 1
        elif s &#x3C; k:
            l += 1
        else:
            r -= 1
    return pairs
```


**Why two pointers works.** Sortedness gives monotonicity: if $A[l] + A[r] &#x3C; k$
**Handling duplicates.** If $A = [1, 1, 2, 3, 3, 4]$
**Example.** $A = [1, 3, 5, 7, 9, 11]$
**Complexity.** $O(n)$
**Q7.** **Smallest Subarray with Sum $\geq k$ Given positive $A$

Hint
Grow window by moving $r$

**Answer:**


```
function smallest_subarray(A, k):
    l, s = 0, 0
    best = infinity
    for r in 0..len(A) - 1:
        s += A[r]
        while s >= k:
            best = min(best, r - l + 1)
            s -= A[l]
            l += 1
    return best if best &#x3C; infinity else 0      # 0 = no valid subarray
```


**Why sliding window works.** Since all values are positive, sum is monotonic in window size: shrinking the window from the left strictly *decreases* the sum. So once sum $\geq k$
**Example.** $A = [2, 3, 1, 2, 4, 3], k = 7$
- r=0, s=2. Not ≥7.
- r=1, s=5. Not ≥7.
- r=2, s=6. Not ≥7.
- r=3, s=8 ≥ 7. best = 4 (window [2,3,1,2]). Shrink: s -= 2 → 6, l=1. 6&#x3C;7.
- r=4, s=10 ≥ 7. best = min(4, 4)=4. Shrink: s -= 3 → 7, l=2. 7≥7, best = min(4, 3)=3. Shrink: s -= 1 → 6, l=3. 6&#x3C;7.
- r=5, s=9 ≥ 7. best = min(3, 3)=3. Shrink: s -= 2 → 7, l=4. 7≥7, best = min(3, 2)=2. Shrink: s -= 4 → 3, l=5.


Answer: **2** (window [4, 3]).


**Complexity.** $O(n)$
**Q8.** **Longest Substring without Repeats.** Given $s$

Hint
Maintain a set of characters in the current window. As $r$

**Answer:**


```
function longest_no_repeat(s):
    seen = set()
    l = 0
    best = 0
    for r in 0..len(s) - 1:
        while s[r] in seen:
            seen.remove(s[l])
            l += 1
        seen.add(s[r])
        best = max(best, r - l + 1)
    return best
```


**Why it works.** As $r$
**Example.** `s = "abcabcbb"`.


- r=0 'a': seen={a}, best=1.
- r=1 'b': seen={a,b}, best=2.
- r=2 'c': seen={a,b,c}, best=3.
- r=3 'a': already in seen. Remove s[0]='a', l=1. Now add 'a': seen={b,c,a}, best=max(3, 3)=3.
- r=4 'b': already. Remove s[1]='b', l=2. Add 'b': seen={c,a,b}, best=3.
- r=5 'c': already. Remove s[2]='c', l=3. Add 'c': seen={a,b,c}, best=3.
- r=6 'b': already. Remove s[3]='a', l=4; s[4]='b', l=5. Add 'b': seen={c,b}, best=3.
- r=7 'b': already. Remove s[5]='c', l=6; s[6]='b', l=7. Add 'b': seen={b}, best=3.


Answer: **3** ("abc").


**Optimization.** Replace the shrink loop with an index map: `last_seen[c] = i`. Then on collision, $l = \max(l, \text{last\_seen}[s[r]] + 1)$
**Complexity.** $O(n)$
**Q9.** **Count Inversions.** Given $A$

Hint
After compression, scan $A$

**Answer:**


An *inversion* is a pair $(i, j)$
**Algorithm.**


```
function count_inversions(A):
    ranks = compress(A)
    n = len(A)
    bit = Fenwick(n)
    ans = 0
    for i in n - 1 .. 0:
        ans += bit.prefix(ranks[i] - 1)
        bit.update(ranks[i], 1)
    return ans
```


**Why it works.** When we process index $i$
**Example.** $A = [3, 1, 4, 1, 5]$
- i=4, r=3: prefix(2)=0; ans=0. Insert 3.
- i=3, r=0: prefix(-1)=0; ans=0. Insert 0.
- i=2, r=2: prefix(1)=1 (just 0 is ≤1); ans=1. Insert 2.
- i=1, r=0: prefix(-1)=0; ans=1. Insert 0.
- i=0, r=1: prefix(0)=2 (two 0's seen); ans=3. Insert 1.


Inversions = **3**. Verify manually: pairs $(0,1): 3>1$
**Complexity.** $O(n \log n)$
**Q10.** **Skyline Problem.** Given $n$

Hint
Events: for each building, a "start" event at $l_i$

**Answer:**


**Setup.** Define events:


- `(l_i, +h_i)` — building enters.
- `(r_i, -h_i)` — building exits.


Sort events by x-coordinate. At each x, update the active-height multiset, then compare current max height to previous; if different, emit keypoint $(x, \text{new max})$
**Tiebreak.** At identical x: process starts (with larger h first) before ends (with smaller h first), to avoid spurious drops. Concretely, sort key: `(x, +h if start else -h)` gives starts with larger h earlier.


```
function skyline(buildings):
    events = []
    for (l, r, h) in buildings:
        events.push((l, -h))      # start: negative h so that starts sort before ends at same x and larger h first
        events.push((r, +h))      # end
    events.sort()

    import heapq
    heap = [0]                    # ground level; max-heap simulated with negative
    # Lazy deletion: keep a multiset of "to-remove" counts.
    from collections import Counter
    to_remove = Counter()
    skyline_pts = []
    prev_top = 0

    for x, h_signed in events:
        if h_signed &#x3C; 0:                # start event, add -h_signed
            heapq.heappush(heap, h_signed)
        else:                           # end event, schedule -h_signed for lazy removal
            to_remove[-h_signed] += 1
        # Clean top
        while heap and to_remove[-heap[0]] > 0:
            to_remove[-heap[0]] -= 1
            heapq.heappop(heap)
        cur_top = -heap[0] if heap else 0
        if cur_top != prev_top:
            skyline_pts.append((x, cur_top))
            prev_top = cur_top

    return skyline_pts
```


**Example.** Buildings $[(2, 9, 10), (3, 7, 15), (5, 12, 12), (15, 20, 10), (19, 24, 8)]$
Expected skyline (standard LeetCode 218 result): $[(2,10), (3,15), (7,12), (12,0), (15,10), (20,8), (24,0)]$
**Complexity.** $O(n \log n)$
**Alternative.** Use a sorted multiset (C++ `multiset`, Java `TreeMap`) for true deletion. Same complexity but simpler bookkeeping.


### Think Deeper


**Q11.** **Why $O(n)$ In sliding window algorithms, prove that total pointer movement is $O(n)$
**Discussion:**


*Setup.* Pointers $l, r$
*Amortized argument.* Observe that $l$
*Formal accounting.* Assign each index $i \in [0, n)$
*Caveat.* If per-iteration work is $O(f(n))$
*Key condition.* The argument relies on $l$
**Q12.** **When sliding window fails.** Give a problem where the "shrink condition" is non-monotonic — the window can't be made smaller when violated. How do you handle it?


**Discussion:**


*Failing problem.* **Longest subarray with sum = $k$ Sliding window requires monotonic sum-vs-window-size. With negatives, shrinking doesn't necessarily decrease the sum: removing a negative element *increases* the sum. So the usual "while sum > k, shrink" loop is wrong.


*Handling it.* Use **prefix sums + hash map**. Define $P[i] = A[0] + \cdots + A[i-1]$
*Another failing case.* **Shortest subarray with sum $\geq k$ Monotonicity fails for the same reason. Use monotonic deque on prefix sums: maintain a deque of indices in increasing order of $P$
*General lesson.* When the predicate-vs-size relationship is non-monotonic, step back from sliding window and look for alternative structure: prefix sums + hashing, monotonic deques, Fenwick trees, or segment trees. The "shrink freely" property of sliding window is a stronger precondition than it seems.


**Q13.** **Coordinate compression vs. hashing.** For very large value ranges, you could use a hash map instead of sorting. When is hashing preferable? When is sorting?


**Discussion:**


*Hashing advantages.*


- **$O(1)$ insert/lookup vs. $O(\log n)$
**No preprocessing phase**; compresses on-the-fly if values arrive online.
- **Simpler code** (no sort step).


*Sorting (compression) advantages.*


- **Preserves order.** Essential for range queries, Fenwick/segment trees that need rank-by-rank access.
- **Deterministic $O(\log n)$ Hash maps have adversarial worst-case $O(n)$
**Contiguous $[0, n)$ Direct array indexing, cache-friendly.
- **Iteration in sorted order** is free.


*Rule of thumb.*


- **Need ordered access or range queries** (Fenwick tree, segment tree) → **compression (sort-based)**.
- **Need only equality/membership** (set/map lookups, deduplication) → **hashing**.
- **Unknown at compile time** whether you need order → sort-based is safer; the log factor is cheap.


*Hybrid case.* Some solutions use a hash map to assign ranks on first encounter (`rank[v] = rank.size()` when not present). This gives $O(1)$
*Contest pitfall.* Hashing in languages with predictable hash functions (Java, some Python setups) is vulnerable to anti-hash test cases. Using randomized seeds or std::unordered_map with custom hash is a defensive measure. Compression is immune.


**Q14.** **Sweep line with data structure.** Discuss: when does sweep line need a segment tree vs. a balanced BST vs. just a sorted list? Give examples.


**Discussion:**


*Sorted list (or array).* Sufficient when:


- Events are processed left-to-right and the operation is pure *counting* with no mid-stream queries (e.g., max overlap count via +1/-1 events).
- State is a simple counter or sum.


Example: "max number of concurrent intervals" (Section 25.4). A scalar `count` suffices.


*Balanced BST (C++ `std::set`, Java `TreeSet`).* Sufficient when you need:


- **Dynamic ordered set** of active objects.
- **Predecessor/successor queries** (find the nearest neighbor).
- **Insertions and deletions** interleaved.


Example: closest pair of points (Section 25.4). Maintain a y-sorted set of "active" points within x-distance $d$
*Segment tree.* Needed when:


- You need **range queries/updates** on a transformed axis — e.g., "total length currently covered by active intervals on the y-axis."
- **Lazy propagation** is required (range update + range query).


Example: area of union of rectangles (Q15 below). Events are rectangle entry/exit along x; the state is "total y-length currently covered by any active rectangle," which is a union-of-intervals problem on the y-axis — segment tree with coordinate compression handles this.


*Fenwick tree.* A lighter alternative to segment tree when only **prefix-sum queries** suffice (e.g., inversion counting in Q9).


*Heap (priority queue).* Appropriate when the state you need is a **max/min** with lazy deletions, such as skyline (Q10) or Dijkstra-like sweeps.


*Decision rubric.*


- "What's the max/min of active elements?" → heap.
- "Is there an element in range $[a, b]$
"Length of union of active intervals?" → segment tree.
- "Count of active intervals?" → scalar.


**Q15.** **2D sweep.** Describe how to find the area of the union of $n$
**Discussion:**


*$O(n^2)$ Sweep a vertical line left-to-right through x-coordinates. Extract $2n$

```
events = sorted({l_i, r_i for each rect i})     # x-coords
for each consecutive pair (x_j, x_{j+1}):
    active = [rect for rect in rects if rect.l &#x3C;= x_j &#x3C; rect.r]
    y_covered = union_length([(rect.b, rect.t) for rect in active])   # O(n) sort+scan
    area += (x_{j+1} - x_j) * y_covered
```


*$O(n \log n)$ Replace the per-segment y-union computation with a **segment tree + coordinate compression on y-coordinates**:


Each event causes $O(\log n)$
*Segment tree node content.*


- `cnt` — number of active rectangles currently covering all of this node's range (using a specialized range-cover idiom).
- `covered` — total length covered by this subtree. If `cnt > 0`, covered = full range length; else covered = sum of children's covered values.


This idiom handles range increments/decrements with range sum queries in a single pass.


*Historical note.* This is the classical "Klee's measure problem" in 2D, solved by Bentley–Ottmann-style sweep. The $O(n \log n)$
**Q16.** **Thread A as sweep line.** Express the weighted interval scheduling (Thread A) as a sweep-line algorithm. Compare to the DP formulation of Chapter 10.


**Discussion:**


*Sweep-line formulation.* Recall Thread A: $n$
1. Extract events: `(s_i, START, i, w_i)` and `(e_i, END, i, w_i)`.
2. Sort events by coordinate (tiebreak: END before START at same x, for half-open semantics).
3. Maintain `best`, a running variable for "maximum weight of any non-overlapping subset using only intervals that have ended by the current sweep position."
4. At an END event for interval $i$
At a START event: no state change to `best` (intervals contribute only upon ending).
5. At END: update `best = max(best, candidate)`.


*Technicality.* Step 4 requires looking up `best` at a past sweep position. Store, at each START event, the value of `best` at that moment — or equivalently, attach `best_at_start[i]` when the START fires, and use it in the END.


*Complexity.* $O(n \log n)$
*Comparison to DP.*


- **DP formulation** (Ch 10): sort by end time; define $B(i)$
**Sweep formulation**: same sort + same binary search structurally, but viewed as "events" rather than "states." Semantically identical.


*Why learn both views?*


- DP view emphasizes **state + transition**, useful when extending to 2D DP, tree DP, or interval DP.
- Sweep view emphasizes **events + running state**, useful when interleaving with other sweep-line operations (e.g., combining scheduling with a geometric constraint).


*Thread A punchline.* Across Chapters 2 (brute), 6 (greedy, unit-time only), 10 (DP, $O(n \log n)$

---


## Chapter Summary


This chapter rounded out your toolkit with four lightweight techniques that fill crucial gaps:


1. **Two pointers:** $O(n)$
**Sliding window:** contiguous-subarray variant of two pointers. Maintain a window summary.
2. **Coordinate compression:** map large values to $[0, n)$
**Sweep line:** process events in sorted order, maintain dynamic state.


**Strategic lessons:**


- **Two pointers / sliding window** should be your *first* thought for problems involving pairs or contiguous subarrays with monotonic structure.
- **Coordinate compression** is free preprocessing for any problem with huge values. Always apply before using segment trees.
- **Sweep line** scales better than naïve $O(n^2)$
**These techniques are simple.** Don't over-engineer; use the right lightweight tool.


Together with the techniques from earlier chapters (graph algorithms, DP, data structures, binary search), you now have a complete toolkit for competitive programming.


Next is **Chapter 26**, the book's capstone. We return to Thread A one final time for its **grand synthesis**: a complex scheduling problem that requires combining multiple techniques from across the book — interval DP, segment trees, binary search, coordinate compression. We'll walk through the full problem-solving process — **read, brute force, analyze constraints, identify patterns, combine techniques, optimize, stress test** — exactly as you would in a real contest.

© Socratopia — socratopia.app← PreviousBinary Search on the AnswerNext →The Art of Problem Solving — Synthesis•*Chapter 26 is the capstone: a single hard scheduling problem that combines interval DP, segment trees, binary search, and coordinate compression — walked through exactly as you'd approach it in a real contest.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 26: The Art of Problem Solving — Synthesis


You've reached the end. Through 25 chapters, we've built a comprehensive toolkit: how to *read* problems (Chapter 1); the *brute force mindset* that anchors every solution (Chapter 2); **complexity budget discipline** to steer algorithmic choices (Chapter 3); recursion and memoization (Chapters 4-5); greedy algorithms (Chapter 6); breadth-first and depth-first graph traversal, SCCs, classical DP, matrix exponentiation, bipartite matching, weighted shortest paths (Chapters 7-13); segment trees and Fenwick trees, Union-Find, monotonic stacks, string matching, network flow, advanced DP, generating functions, number theory, combinatorics, game theory, binary search, sweep line (Chapters 14-25).


This final chapter is different. It's not about a new technique — it's about **putting it all together** to solve a problem that requires multiple techniques at once.


**Thread A reaches its grand finale.** We've seen scheduling four times: brute force in Chapter 2 ($O(2^n)$
More importantly, this chapter walks through the **full problem-solving process**, the metacognitive layer that separates good competitors from great ones:


1. **Read carefully.** Extract constraints, outputs, and hidden requirements.
2. **Brute force.** Write the slow version. Verify correctness.
3. **Analyze constraints.** What complexity budget do we have?
4. **Identify patterns.** What techniques match? Make a list.
5. **Combine techniques.** The art is composition.
6. **Optimize.** Trim the constants, tighten the loops.
7. **Stress test.** Compare brute force and fast version on random inputs.


By the end, you'll have seen — in one sustained example — how a complex problem yields to the techniques in your arsenal.


---


## 26.0 Warm-up: A Complete Four-Way Worked Example


Before diving into the large Four-Way Scheduling synthesis problem (§26.1), let's resolve Thread A on a **tiny instance** where every arithmetic step fits on the page. We will solve the *same* problem four ways — brute force, greedy, DP, segment tree — and watch all four compute explicitly. The later sections can then focus on the meta-process without having to also carry the numerical burden.


### The Warm-up Problem


**Weighted Interval Scheduling, $n = 5$ Each job $J_i = (s_i, e_i, w_i)$
| job |
|---|
| $J_1$
1 | 4 | 3 |
| $J_2$
3 | 5 | 2 |
| $J_3$
0 | 6 | 10 |
| $J_4$
5 | 7 | 5 |
| $J_5$
6 | 9 | 4 |


Spoiler: the optimum is **14**, achieved by $\{J_3, J_5\}$
### Compatibility Table


For reference (half-open: $i$
| pair | check | compatible? |
|---|---|---|
| $J_1, J_2$
$[1,4) \cap [3,5) \ni 3$
no |
| $J_1, J_3$
$[1,4) \subset [0,6)$
no |
| $J_1, J_4$
$e_1 = 4 \le 5 = s_4$
**yes** |
| $J_1, J_5$
$e_1 = 4 \le 6 = s_5$
**yes** |
| $J_2, J_3$
$[3,5) \subset [0,6)$
no |
| $J_2, J_4$
$e_2 = 5 \le 5 = s_4$
**yes** |
| $J_2, J_5$
$e_2 = 5 \le 6 = s_5$
**yes** |
| $J_3, J_4$
$[0,6) \cap [5,7) \ni 5$
no |
| $J_3, J_5$
$e_3 = 6 \le 6 = s_5$
**yes** (half-open touches) |
| $J_4, J_5$
$[5,7) \cap [6,9) \ni 6$
no |


### Solution 1 — Brute Force


Enumerate all $2^5 = 32$
| subset | weight | compatible? |
|---|---|---|
| $\{J_3, J_5\}$
$10 + 4 = 14$
yes |
| $\{J_1, J_4\}$
$3 + 5 = 8$
yes |
| $\{J_1, J_5\}$
$3 + 4 = 7$
yes |
| $\{J_2, J_4\}$
$2 + 5 = 7$
yes |
| $\{J_2, J_5\}$
$2 + 4 = 6$
yes |
| $\{J_3\}$
$10$
yes |
| all singletons | $\le 10$
yes |


Brute force checks all 32; the maximum is **14** from $\{J_3, J_5\}$
Complexity: $O(2^n \cdot n \log n)$
### Solution 2 — Greedy (Activity Selection)


Sort by end time: $J_1(e=4), J_2(e=5), J_3(e=6), J_4(e=7), J_5(e=9)$
| step | job | $s_i$
action | last_end | chosen so far |
|---|---|---|---|---|
| 1 | $J_1$
$1 \ge -\infty$
**pick** | 4 |
| 2 | $J_2$
$3 &#x3C; 4$
skip | 4 |
| 3 | $J_3$
$0 &#x3C; 4$
skip | 4 |
| 4 | $J_4$
$5 \ge 4$
**pick** | 7 |
| 5 | $J_5$
$6 &#x3C; 7$
skip | 7 |


Greedy weight: $3 + 5 = \mathbf{8}$
The counterexample arithmetic: by taking the light, short $J_1$
### Solution 3 — DP (Chapter 10 Flavor)


Sort by end time ($J_1, J_2, J_3, J_4, J_5$
| $i$
job |
|---|
| 1 | $J_1$
1 | 4 | 3 | no prior jobs | 0 |
| 2 | $J_2$
3 | 5 | 2 | $e_1 = 4 > 3$
0 |
| 3 | $J_3$
0 | 6 | 10 | no prior job has $e \le 0$
0 |
| 4 | $J_4$
5 | 7 | 5 | $e_3 = 6 > 5$
2 |
| 5 | $J_5$
6 | 9 | 4 | $e_4 = 7 > 6$
3 |


Recurrence $\text{dp}[i] = \max(\text{dp}[i-1],\ w_i + \text{dp}[p(i)])$
||
|---|
| 1 | 0 | $3 + \text{dp}[0] = 3$
**3** |
| 2 | 3 | $2 + \text{dp}[0] = 2$
**3** |
| 3 | 3 | $10 + \text{dp}[0] = 10$
**10** |
| 4 | 10 | $5 + \text{dp}[2] = 5 + 3 = 8$
**10** |
| 5 | 10 | $4 + \text{dp}[3] = 4 + 10 = 14$
**14** |


Answer: $\text{dp}[5] = \mathbf{14}$
Traceback: $\text{dp}[5] = 4 + \text{dp}[3]$
### Solution 4 — Segment Tree (Chapter 14 Flavor)


Same recurrence, but data-structure-driven. Compress end times $\{4, 5, 6, 7, 9\}$
| job | $s_i$
query range (end-times $\le s_i$
$q$
$v = q + w_i$
update |
|---|---|
| $J_1$
1 | none (min end-time is 4) | 0 |
| $J_2$
3 | none ($3 &#x3C; 4$
0 |
| $J_3$
0 | none | 0 |
| $J_4$
5 |
| $J_5$
6 |


Final: $T.\text{range\_max}(1, 5) = \max(3, 2, 10, 8, 14) = \mathbf{14}$
Numerically identical to the DP column, as expected — the segment tree is the *same recurrence* implemented as a data structure. What changes is the **interface**: if a sixth job $J_6$
### Four Answers, One Table


| method | answer | complexity | space | online? | handles weights? |
|---|---|---|---|---|---|
| Brute force | **14** ✓ | $O(2^n \cdot n \log n)$
$O(n)$
no | yes |
| Greedy (activity selection) | 8 ✗ | $O(n \log n)$
$O(n)$
no | **no** (wrong here) |
| DP | **14** ✓ | $O(n \log n)$
$O(n)$
no | yes |
| Segment tree | **14** ✓ | $O(n \log n)$
$O(n)$
**yes** | yes |


Three of the four methods agree on 14. Greedy returns 8 — a 43% shortfall. The same $n = 5$
This is Thread A in a nutshell. Keep the table above open as you read §26.1–§26.8 — the *large* problem that follows is built on the same spine, just scaled up until no single one of these four tools suffices alone.


---


## 26.1 The Problem: Four-Way Scheduling


### Problem Statement


You have $n$


Each worker can process at most one task at any moment. Each task, if performed, uses one worker and occupies one time point from its eligible interval.


**Goal:** select a subset of tasks and assign each to a compatible worker + time point, maximizing total weight, subject to:


- No two tasks assigned to the same worker at the same time.
- Each task occupies exactly one time point from its eligible interval.


**Constraints:**


### What Makes This Hard


- **Large $n$ — rules out $O(n^2)$
**Small $m$ — invites bitmask techniques.
- **Huge time range** — needs coordinate compression.
- **Bipartite structure** — tasks to workers, with time conflicts.
- **Weighted selection** — optimization.


No single technique solves this. We need composition.


---


## 26.2 Reading: Extract Every Constraint


**Pause.** Before coding, re-read.


- "Each task has an *eligible interval*." — Time intervals. Sweep line? Segment tree?
- "Each worker processes at most one task at a time." — Disjointness constraint.
- "$m \leq 20$
"Maximize total weight." — Optimization; probably DP or flow.


### Hidden Assumptions


The problem didn't say:


- "Time points are integers" — but we should assume so unless told otherwise.
- "Intervals can overlap" — likely yes.
- "Each task uses **one** time point from the interval." — so it's a *point selection*, not a range.


If any of these matters, we'd need clarification. In contest time, make reasonable assumptions and note them.


### Spot the Patterns


The problem exhibits:


1. **Scheduling structure** (Thread A's home ground).
2. **Bipartite-like assignment** (tasks → workers).
3. **Bitmask opportunity** ($m \leq 20$
**Time compression** ($s_i, e_i \leq 10^9$
**Weighted selection** (DP or flow).


---


## 26.3 Brute Force: Exponential Baseline


The brute force: try every subset of tasks, check feasibility, track max weight.


```
function brute_force(n, tasks):
    best = 0
    for subset in all_subsets(tasks):
        if feasible(subset):
            total = sum of weights in subset
            best = max(best, total)
    return best

function feasible(subset):
    # Each worker gets at most one task per time point
    # Using backtracking: for each task, try each (worker, time) assignment
    return try_assign(subset, 0, worker_busy)

function try_assign(tasks, i, busy):
    if i == len(tasks):
        return True
    for (w, t) in feasible_assignments(tasks[i]):
        if (w, t) not in busy:
            busy[(w, t)] = True
            if try_assign(tasks, i + 1, busy):
                return True
            del busy[(w, t)]
    return False
```


$O(2^n \cdot \text{check})$

---


## 26.4 Analyzing Constraints and Choosing Techniques


$n = 5 \times 10^4$
- **$O(n \cdot 2^m) = 5 \times 10^{10}$ No — too slow.
- **$O(n \log n \cdot 2^m / m) \approx 5 \times 10^7$ Yes — borderline feasible.
- **$O(n \cdot m) = 10^6$ Excellent, but too simple — probably not expressive enough.
- **$O(n^2 \log n) \approx 10^{10}$ No.


**Leading hypothesis:** some combination of bitmask DP ($2^m$

---


## 26.5 Step-by-Step Solution


### Step 1: Coordinate Compression


With $s_i, e_i \leq 10^9$

```
function compress_times(tasks):
    times = []
    for t in tasks:
        times.push(t.s)
        times.push(t.e)
    return sorted(set(times))
```


After this, time-indexed data structures fit.


### Step 2: DP Over Time


**Observation:** tasks are characterized by their eligible intervals. Sort tasks by end time. For each task, decide: include it, and if so, which worker and time point.


Let $\text{dp}[t][\text{mask}]$
Hmm — but "busy at time $t$
### Rethink: DP Over Events


Actually, since each task uses exactly one time point from its interval, and workers can be reused across different time points, we should think of this as **assigning tasks to (worker, time) pairs**.


Model: for each task $i$
This is a **bipartite matching** problem: one side = tasks, other side = (worker, time) pairs. Weighted, maximum.


**Size of (worker, time) side:** $m \cdot (\text{distinct times}) \leq 20 \cdot 10^5 = 2 \times 10^6$
### Rethink Again: Exploit Structure


Key insight: each task uses **one** time point, and each (worker, time) can be used at most once. But across different time points, workers are independent.


Consider a single worker $w$
Worker $w$
Since each task uses a single point, two tasks $i, j$
Hmm — **as long as there are enough time points in the union**, all tasks eligible for $w$
### The Real Structure: Matching


Now we're back to matching, but with structure. Since **there are at most 20 workers**, we can enumerate **assignments**.


### Strategy: Bitmask DP Over Workers Per Time Interval


Sort tasks by end time. Process tasks in order. State: $\text{dp}[\text{mask}]$
Let me try a different formulation: **we assign tasks to time points, sweeping over sorted time points**. At each time point $t$
This is like a **flow** or **DP over positions**. With $m \leq 20$
Actually, let me propose an **O(n \cdot 2^m \cdot m)** solution: bitmask over workers + sweep over compressed time points + DP transitions.


### Concrete Bitmask DP


**State:** $\text{dp}[\text{mask}]$
Sort tasks by end time. For each time point $t$


This is a bipartite matching problem, but small: at each time point, we have some number of tasks × $m$
**Total:** $O(n \cdot 2^m \cdot m) = 10^9$
### Better: Lazy Interval DP


Let me step back. The problem has an intrinsic structure we're missing.


**Reframe:** each task, when included, **chooses** a specific $(w, t)$
This IS a **general maximum-weight bipartite matching** problem where:


- Left side: tasks.
- Right side: $(w, t)$
Edge from task $i$
Edge weight = task weight.


As noted, $(w, t)$
For competitive programming, the **min-cost flow** formulation with edge pruning might work, but with $n = 5 \times 10^4$
### The Exam-Mode Answer


**Bitmask DP with lazy workers.** Key observation: a task needs *one* worker from $W_i$
For workers $m = 20$
**DP by sorted-task:** process tasks in order of end time. For each task, either skip it or add it — when adding, pick the best worker in $W_i$
Since each worker is its own Thread A-style weighted interval scheduling subproblem, we maintain one segment tree per worker (Chapter 14 online style). Queries are "what's the max weight up to position $p$
Task $i$
$\text{dp}_i = \max(\text{dp}_{i - 1},\ \max_{w \in W_i} w_i + \text{best-up-to-predecessor}_w)$
$n \leq 10^6$
$n \leq 10^9$

---