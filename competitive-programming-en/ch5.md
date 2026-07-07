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