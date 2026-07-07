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