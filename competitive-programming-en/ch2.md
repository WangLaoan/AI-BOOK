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