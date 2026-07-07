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