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