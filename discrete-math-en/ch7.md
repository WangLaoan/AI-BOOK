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