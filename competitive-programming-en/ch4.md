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