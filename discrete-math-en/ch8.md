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