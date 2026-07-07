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