# Chapter 1: Scalars, Vectors, and the Geometry of Space


Suppose you are hiking in an unfamiliar forest. You know that your campsite is exactly two kilometers away. Is that enough information to find it?


No — obviously not. Two kilometers in which direction? North? Southwest? That single number, 2, tells you something about the journey but is completely silent about where to go. To navigate, you need both a *magnitude* and a *direction*.


This simple observation is the seed of one of the most powerful ideas in mathematics: the concept of a **vector**. Almost everything in this book — systems of equations, transformations, eigenvalues, machine learning algorithms — grows from this seed. So let us plant it carefully.


## 1.1 Scalars and Vectors


The physical world is full of quantities. Some of them are completely described by a single number: the temperature in a room (72°F), the mass of a stone (3 kg), the time elapsed since sunrise (4.5 hours). We call these **scalars**. They have magnitude but no intrinsic direction.


Other quantities resist being reduced to a single number: the velocity of a car (60 mph *northbound*), the gravitational pull on an apple (9.8 m/s² *downward*), the displacement from your starting point to your destination (2 km *southwest*). These are **vectors**. They carry both magnitude *and* direction as inseparable parts of their meaning.


### Definition: Scalar


A **scalar** is a real number. In this book, scalars are typically denoted by lowercase letters: $a$
### Definition: Vector in $\mathbb{R}^n$
A **vector** in $\mathbb{R}^n$
$\mathbf{v} = \begin{pmatrix} v_1 \\ v_2 \\ \vdots \\ v_n \end{pmatrix}$

---

# Chapter 2: Measuring Vectors — Norms, Dot Products, and Angles


In Chapter 1, we learned to add vectors and scale them, and we closed with a tantalizing question: Alice the music listener and Carol share a similar taste vector, while Bob's is very different. But how *different*, exactly? If you had to pick the user most similar to Alice from a database of a million users, you would need a precise, computable measure of "similarity."


That measure is the subject of this chapter. It goes by several names — **dot product**, **inner product**, **cosine similarity** — but the idea is singular: we want a way to multiply two vectors together and get a single number that captures their geometric relationship. Once we have it, we will be able to measure lengths, compute angles, detect perpendicularity, and build the engine of every recommendation system, search algorithm, and neural network attention mechanism in the world.


## 2.1 The Length of a Vector — Norms


Before we can measure angles, we need to measure lengths. The length of a vector generalizes the familiar distance formula from the coordinate plane.


Start with $\mathbb{R}^2$=25

---

# Chapter 3: Systems of Linear Equations — The Central Problem


The dot product, as we saw in Chapter 2, answers the question: "how aligned are these two vectors?" But there is a companion question, equally fundamental: "what vector, when aligned with this one, gives this result?" In other words — given a target, what input produces it?


This is the question of **solving a system of equations**, and it is the central computational problem of all linear algebra. Nearly everything in this book — from matrix inverses to eigenvalues to least squares regression — reduces, in the end, to solving or approximately solving a system of linear equations.


Let us begin with geometry, not formulas.


## 3.1 Two Equations, Two Unknowns — Geometry First


A **linear equation** in two variables $x_1$
$a_1 x_1 + a_2 x_2 = b$

---

# Chapter 4: Matrices as Transformations


In Chapter 3, we introduced the expression $A\mathbf{x}$
In this chapter, we pause computation and ask the deeper question: **what does a matrix *do*?**


The answer will reshape how you think about matrices for the rest of your mathematical life. A matrix is not just a table of numbers. A matrix is a **transformation** — a function that takes vectors as input and produces vectors as output. Every matrix is a machine that moves, rotates, stretches, squishes, or reflects the entire space it operates on. Understanding this geometric view of matrices is the single most important conceptual leap in the first half of this book.


## 4.1 Functions That Act on Vectors


You have encountered functions before: $f(x) = x^2$
$T: \mathbb{R}^n \to \mathbb{R}^m$(x1+x2x2−x3)

---

# Chapter 5: Matrix Arithmetic — Multiplication, Inverses, and Transposes


In Chapter 4, we saw that matrices are transformations. In a graphics pipeline, you first rotate a scene, then apply a perspective projection. In a neural network, you pass a vector through one layer of weights, then another. In each case, you are applying two transformations *in sequence*.


This chapter asks: what is the single transformation equivalent to applying two transformations one after the other? The answer is **matrix multiplication** — and its geometric meaning will dominate our understanding for the rest of the book.


## 5.1 Matrix Multiplication as Composition


Let $S: \mathbb{R}^p \to \mathbb{R}^n$
The composition $T \circ S$
$\text{Composition } T \circ S \text{ has matrix } AB$∣Ab1∣∣Ab2∣⋯∣Abp∣

---

# Chapter 6: Gaussian Elimination and LU Decomposition


In Chapter 5, we learned that the equation $A\mathbf{x} = \mathbf{b}$
The answer is **Gaussian elimination** — one of the oldest, most practical, and most important algorithms in all of mathematics. It has been known in various forms for over 2,000 years (appearing in ancient Chinese mathematical texts), formalized by Gauss in the 19th century, and today runs billions of times per second inside computers solving real engineering problems.


In this chapter, we will also discover a deeper reward hiding inside the elimination process: a factorization of $A$
## 6.1 Row Echelon Form — Systematic Elimination


We previewed Gaussian elimination in Chapter 3. Now we do it systematically.


The goal: transform an augmented matrix $[A \mid \mathbf{b}]$
### Definition: Row Echelon Form


A matrix is in **row echelon form** if:


1. All zero rows are at the bottom
2. In each nonzero row, the **leading entry** (leftmost nonzero entry, called a **pivot**) is strictly to the right of the leading entry of the row above it
3. All entries below a pivot are zero


The staircase of pivots is the defining visual pattern. The pivots march down and to the right like steps.


### Definition: Reduced Row Echelon Form


A matrix is in **reduced row echelon form** (RREF) if, in addition to REF:
4. Each pivot equals 1
5. All entries *above* each pivot are also zero (not just below)


The RREF is unique — every matrix has exactly one RREF. The REF is not unique (different elimination sequences can give different REF forms), but they all lead to the same RREF.


### The Elimination Algorithm


Given $[A \mid \mathbf{b}]$
1. **Find the pivot column**: the leftmost column with a nonzero entry.
2. **Swap rows** if needed to bring a nonzero entry to the top of that column (this is **partial pivoting** — choose the largest entry for numerical stability).
3. **Eliminate**: for each row below the pivot row, subtract a suitable multiple of the pivot row to create a zero in the pivot column.
4. **Repeat** on the sub-matrix below and to the right of the current pivot.


This is the forward elimination phase, producing REF. Then **back-substitute** to solve.


### A Full Example — $3 \times 3$
Solve $A\mathbf{x} = \mathbf{b}$
$A = \begin{pmatrix} 2 &#x26; 4 &#x26; -2 \\ 4 &#x26; 9 &#x26; -3 \\ -2 &#x26; -3 &#x26; 7 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 2 \\ 8 \\ 10 \end{pmatrix}$2810

---

# Chapter 7: Determinants — Measuring Volume and Orientation


In Chapter 6, we solved systems by elimination, and we noticed that the $2 \times 2$
But what *is* the determinant, geometrically? The answer is beautiful and surprising: the determinant measures the **signed volume** of the parallelepiped formed by the column vectors of the matrix. Equivalently, it is the factor by which the transformation $A$
This geometric interpretation is not just a pretty metaphor — it is the essential key to understanding why determinants appear in formulas for eigenvalues (Chapter 12), differential equations (Chapter 23), and probability (covariance matrices in Chapter 19).


## 7.1 The 2×2 Determinant — Area of a Parallelogram


Start with two vectors in $\mathbb{R}^2$
The area of this parallelogram is:


$\text{Area} = |ad - bc|$), the height is the perpendicular distance from $\mathbf{b}$

---

# Chapter 8: Vector Spaces and Subspaces


We have been computing with vectors in $\mathbb{R}^n$
This suggests a powerful abstraction: **define a vector space** as any collection of objects where addition and scalar multiplication are defined and obey the eight axioms we already know. Then everything we prove about abstract vector spaces will automatically apply to all these diverse examples at once.


But the practical heart of this chapter is more concrete: understanding the **subspaces** that live inside $\mathbb{R}^n$
## 8.1 Abstract Vector Spaces


Consider three very different objects:


In each case, the rules of addition and scalar multiplication are exactly the same as in $\mathbb{R}^n$
The concept of a **vector space** captures precisely this shared structure. Once you verify those laws for any collection of objects, *everything* we prove about vector spaces in the abstract immediately applies — the rank-nullity theorem, bases, dimension, projections, eigenvalues. The abstraction is not for its own sake; it is a force multiplier.


### Definition: Vector Space


A **vector space** over $\mathbb{R}$


satisfying eight axioms for all $\mathbf{u}, \mathbf{v}, \mathbf{w} \in V$
| # | Axiom | Name |
|---|---|---|
| 1 | $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$
Commutativity of addition |
| 2 | $(\mathbf{u}+\mathbf{v})+\mathbf{w} = \mathbf{u}+(\mathbf{v}+\mathbf{w})$
Associativity of addition |
| 3 | There exists $\mathbf{0}$
Zero vector (additive identity) |
| 4 | For each $\mathbf{v}$
Additive inverses |
| 5 | $c(\mathbf{u}+\mathbf{v}) = c\mathbf{u} + c\mathbf{v}$
Distributivity over vector sum |
| 6 | $(c+d)\mathbf{v} = c\mathbf{v} + d\mathbf{v}$
Distributivity over scalar sum |
| 7 | $(cd)\mathbf{v} = c(d\mathbf{v})$
Associativity of scaling |
| 8 | $1\cdot\mathbf{v} = \mathbf{v}$
Identity for scaling |


The "vectors" do not have to be arrows. They just have to be objects that can be added and scaled in a way that satisfies these axioms.


### Important Examples


**1. $\mathbb{R}^n$ Addition and scaling are component-wise. This is our primary workspace.


**2. The space of polynomials of degree $\leq n$ Elements are expressions like $p(t) = a_0 + a_1t + a_2t^2 + \cdots + a_nt^n$
**Example.** In $\mathcal{P}_2$
This is a vector space! And it has exactly three "basis polynomials": $1, t, t^2$
**3. The space of $m \times n$ Addition is matrix addition; scaling is scalar multiplication. The zero vector is the zero matrix. This space has dimension $mn$
**4. The space of continuous functions on $[0,1]$ Elements are continuous functions $f: [0,1] \to \mathbb{R}$
This is an **infinite-dimensional** vector space — no finite list of functions spans it. But it is genuinely a vector space. In Chapter 16, we will define the inner product $\langle f, g\rangle = \int_0^1 f(t)g(t)\,dt$
### What Is NOT a Vector Space


The set $\{x \in \mathbb{R} : x \geq 0\}$
The set of solutions to $A\mathbf{x} = \mathbf{b}$
### Common Misconception


Students sometimes think that "abstract" vector spaces (functions, polynomials) are harder than $\mathbb{R}^n$
## 8.2 Subspaces


Working inside a vector space $V$
### Definition: Subspace


A subset $H$


These three conditions ensure that all the vector space axioms are inherited from $V$
**The shortcut check:** Conditions 2 and 3 can be combined: $H$
Why must we check the zero vector separately? Because condition 2 alone doesn't guarantee it: the set $\{(x, y) : x + y = 1\}$
> **Geometric Key:** A subspace is a flat, linear subset of space that passes through the origin. In $\mathbb{R}^3$


### Subspace Tests in Practice


To verify something is a subspace, we check three things. To show it is NOT a subspace, we just find ONE counterexample to any condition.


**Example (is a subspace).** $H = \left\{\begin{pmatrix} a \\ b \\ 0 \end{pmatrix} : a, b \in \mathbb{R}\right\}$ab0

---

# Chapter 9: Linear Independence, Basis, and Dimension


In Chapter 8, we built the four fundamental subspaces and described them geometrically as flat sets through the origin. But we have been vague about one crucial question: **how large is a subspace?** A line is "smaller" than a plane, which is "smaller" than all of $\mathbb{R}^3$
The answer requires two ideas: **linear independence** (the absence of redundancy in a set of vectors) and **dimension** (the minimal number of vectors needed to span a space). Together, they give us the right vocabulary to describe the geometry of subspaces quantitatively.


This chapter also answers a question from Chapter 1: why do the standard basis vectors $\mathbf{e}_1, \ldots, \mathbf{e}_n$
## 9.1 Linear Dependence and Independence


Recall from Chapter 1: the span of two parallel vectors is only a line, not a plane. The second vector "wastes" its effort by pointing in the same direction as the first. We said the two vectors are "redundant" — one can be expressed as a scalar multiple of the other.


The concept of linear independence captures exactly this: a set of vectors is linearly independent when no vector in the set is "redundant" (expressible as a linear combination of the others).


### Definition: Linear Independence


A set of vectors $\{\mathbf{v}_1, \mathbf{v}_2, \ldots, \mathbf{v}_k\}$
$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \cdots + c_k\mathbf{v}_k = \mathbf{0}$

---

# Chapter 10: The Four Fundamental Subspaces and the Rank-Nullity Theorem


Here is a question that might seem elementary: given a $5 \times 7$
The answer depends entirely on *where* $\mathbf{b}$
Gilbert Strang has called this the "Big Picture of Linear Algebra." It is perhaps the most complete single image of what a matrix *is*: not just a table of numbers, but a geometric machine that divides space into what it preserves, what it destroys, and where it sends things.


## 10.1 The Rank-Nullity Theorem


Before stating the theorem, consider a small experiment. Take the $3 \times 5$
Coincidence? Try any other matrix. A $4 \times 6$
This is not coincidence. It is a conservation law.


### Theorem: Rank-Nullity (Dimension Theorem)


For any $m \times n$
$\text{rank}(A) + \text{nullity}(A) = n$

---

# Chapter 11: Linear Transformations and Change of Basis


In Chapter 10, we learned that the four fundamental subspaces are intrinsic to a matrix — they describe the geometry of the transformation, independent of how we describe vectors. But the matrix *representation* of a transformation does depend on our choice of coordinate system. Change the coordinate system, and the same transformation looks like a different matrix.


This chapter makes that dependency precise: how does the matrix of a transformation change when we change the basis? The answer — the **change-of-basis formula** $[T]_{\mathcal{B}'} = P^{-1}[T]_{\mathcal{B}}P$
## 11.1 Linear Transformations as Geometric Objects


You have been working with linear transformations since Chapter 4 — rotations, reflections, projections, shears. Each was defined by a matrix, and the matrix seemed to *be* the transformation. But is it? If you describe the same rotation in polar coordinates instead of Cartesian, you get a different matrix. The rotation itself hasn't moved an inch. Only the description changed.


This gap — between a transformation as a geometric object and its matrix as a coordinate-dependent description — is what we now need to make precise. The payoff is enormous: once we understand the gap, we can choose coordinates to make the matrix as simple as possible. That is the entire strategy of diagonalization.


### Definition: Linear Transformation


A **linear transformation** (or linear map) $T: V \to W$


Together these say: $T$
In plain language: scaling before or after applying $T$
A linear transformation is a geometric object independent of coordinates. It sends each vector in $V$
A **matrix** is the computational representation of $T$
**Analogy:** The planet Earth is a geometric object. Its coordinates are $51.5°\text{N}, 0.1°\text{W}$
### The Standard Matrix (Recap)


For $T: \mathbb{R}^n \to \mathbb{R}^m$
In this standard coordinate system, the matrix is the most natural one.


### Matrix in a General Basis


Suppose $\mathcal{B} = \{\mathbf{b}_1, \ldots, \mathbf{b}_n\}$

---

# Chapter 12: Eigenvalues and Eigenvectors


Chapter 11 ended with a quest: find the basis in which a transformation's matrix is diagonal. That basis, when it exists, consists of **eigenvectors** — the special vectors that a transformation maps to scalar multiples of themselves.


Eigenvectors are not merely a computational convenience. They are the "preferred directions" of a transformation — the directions that the transformation recognizes as special, stretching or compressing them without rotating. Every linear transformation has a set of preferred directions, and understanding those directions tells us everything about the long-term behavior of the transformation: how repeated applications evolve, where systems converge, why PageRank finds the most important web pages.


We begin with a simple but profound observation.


## 12.1 What Is an Eigenvector?


Consider the transformation $T(\mathbf{x}) = A\mathbf{x}$
What happens to the vector $\mathbf{v}_1 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$
$A\mathbf{v}_1 = \begin{pmatrix} 3 \\ 0 \end{pmatrix} = 3\begin{pmatrix} 1 \\ 0 \end{pmatrix} = 3\mathbf{v}_1$(d1−λ)(d2−λ)(d3−λ)

---

# Chapter 13: Diagonalization and the Spectral Theorem


In Chapter 11, we understood that similar matrices $B = P^{-1}AP$
Diagonalization is perhaps the most algorithmically powerful tool in linear algebra. It reduces matrix powers from $O(n^3 \cdot k)$
## 13.1 The Diagonalization Theorem


Let us watch the idea emerge from a specific matrix. Take $A = \begin{pmatrix} 3 &#x26; 1 \\ 0 &#x26; 2 \end{pmatrix}$
$P^{-1}AP = \begin{pmatrix} 1 &#x26; 1 \\ 0 &#x26; -1 \end{pmatrix}^{-1} \begin{pmatrix} 3 &#x26; 1 \\ 0 &#x26; 2 \end{pmatrix} \begin{pmatrix} 1 &#x26; 1 \\ 0 &#x26; -1 \end{pmatrix} = \begin{pmatrix} 3 &#x26; 0 \\ 0 &#x26; 2 \end{pmatrix}$

---

# Chapter 14: Markov Chains, Steady States, and PageRank


In Chapter 13, we saw that power iteration — repeatedly multiplying by a matrix — converges to the dominant eigenvector. We noted this as the mathematical soul of Google's PageRank algorithm. Now we make good on that promise.


Imagine a random web surfer. They arrive at a page, glance at the outgoing links, pick one at random, and move on. Pick another link at random. Move on again. They do this forever, never stopping, never remembering where they were two steps ago. Where do they spend most of their time? That question — deceptively simple — turns out to require eigenvalues, stochastic matrices, and the most elegant theorem about positive matrices ever written.


The answer will give us PageRank: the algorithm that, more than any other, built the modern web.


## 14.1 Probability Vectors and Stochastic Matrices


Before we reach the web, let's start somewhere more tangible: the weather.


Suppose the weather in a certain city can be described by three states: **Sunny (S)**, **Cloudy (C)**, and **Rainy (R)**. Based on historical data, you observe:


- If today is Sunny, then tomorrow is Sunny with probability 0.7, Cloudy with 0.2, Rainy with 0.1.
- If today is Cloudy, then tomorrow is Sunny with probability 0.4, Cloudy with 0.4, Rainy with 0.2.
- If today is Rainy, then tomorrow is Sunny with probability 0.2, Cloudy with 0.3, Rainy with 0.5.


We can encode all of this in a single matrix. Let column 1 correspond to "today is Sunny", column 2 to "today is Cloudy", column 3 to "today is Rainy". The entry in row $i$
$A = \begin{pmatrix} 0.7 &#x26; 0.4 &#x26; 0.2 \\ 0.2 &#x26; 0.4 &#x26; 0.3 \\ 0.1 &#x26; 0.2 &#x26; 0.5 \end{pmatrix}$

---

# Chapter 15: The Cayley-Hamilton Theorem and Minimal Polynomials


In Chapter 12, we defined the characteristic polynomial $p(\lambda) = \det(\lambda I - A)$
If $p(\lambda) = \lambda^2 - 5\lambda + 6$
The answer — miraculous when you first encounter it — is the **zero matrix**.


Every matrix is a root of its own characteristic polynomial. This is the Cayley-Hamilton theorem, and its consequences reach all the way from reducing computation in robotics to laying the algebraic groundwork for the Jordan form we'll meet in Chapter 22.


## 15.1 Polynomials of Matrices


Before stating the theorem, let's make sure we're comfortable evaluating polynomials at matrices.


If $p(t) = a_n t^n + a_{n-1} t^{n-1} + \cdots + a_1 t + a_0$
$p(A) = a_n A^n + a_{n-1} A^{n-1} + \cdots + a_1 A + a_0 I$

---

# Chapter 16: Inner Product Spaces and Orthogonality


In Chapter 2, we defined the dot product $\mathbf{u} \cdot \mathbf{v} = u_1 v_1 + u_2 v_2 + \cdots + u_n v_n$
Consider polynomials: two polynomials $p(x) = 1 + x$
The answer to both questions is yes, and the key is to recognize that the dot product is just **one example** of a more general structure: the **inner product**. Abstract inner product spaces give us angle, length, and orthogonality in polynomial spaces, function spaces, and beyond — and the same geometric intuition you built in Chapter 2 applies in all of them.


## 16.1 The Inner Product Axioms


The dot product in $\mathbb{R}^n$


These three properties are all we need for the geometric theory to work. We abstract them into a definition.


### Definition: Inner Product


Let $V$


A vector space equipped with an inner product is called an **inner product space**.


In plain language, an inner product is any "multiplication-like" operation on pairs of vectors that measures how much they point in the same direction, generalizing the dot product.


**The induced norm and angle.** Every inner product automatically gives us:


- A **norm**: $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v}, \mathbf{v} \rangle}$

---

# Chapter 17: The Gram-Schmidt Process and QR Decomposition


In Chapter 16, we discovered that orthonormal bases are computationally ideal: coordinates are just inner products, projections are trivial, and computations with orthogonal matrices are numerically stable. But most bases we encounter in practice — the columns of a data matrix, the vectors from a physical model, the monomials $\{1, x, x^2, \ldots\}$
What if we could always convert an arbitrary basis into an orthonormal one, without changing the subspace it spans?


This is exactly the Gram-Schmidt process. Its idea is simple enough to explain in one paragraph: given vectors $\mathbf{a}_1, \mathbf{a}_2, \ldots, \mathbf{a}_k$
The result is not just a beautiful algorithm — it encodes itself into one of the most important matrix factorizations in numerical computing: the **QR decomposition**.


## 17.1 Projection Revisited: The Building Block


Everything in this chapter rests on one operation from Chapter 2: the projection of one vector onto another.


Recall (from Chapter 2): the projection of $\mathbf{b}$
$\text{proj}_{\mathbf{u}}\mathbf{b} = \frac{\langle \mathbf{b}, \mathbf{u} \rangle}{\langle \mathbf{u}, \mathbf{u} \rangle} \mathbf{u} = \frac{\langle \mathbf{b}, \mathbf{u} \rangle}{\|\mathbf{u}\|^2} \mathbf{u}$

---

# Chapter 18: Orthogonal Projections and Least Squares


Most real data is inconsistent. Ask five engineers to measure the same resistor, and you'll get five slightly different numbers. Fit a straight line to fifty experimental data points, and the line won't pass through any of them exactly. Build a model with 10 parameters to explain 1,000 observations, and the system $A\mathbf{x} = \mathbf{b}$
This is not a failure. It is the normal condition of science.


The question is: what do we do when an exact solution doesn't exist? We find the **best approximate** solution — the one that comes closest. And "closest" has a precise geometric meaning: the point in the column space of $A$
That nearest point is the orthogonal projection. And the map from $\mathbf{b}$
## 18.1 Projection onto a Subspace


Let's start from what we know. We've seen (Chapter 2 and Chapter 17) that the projection of $\mathbf{b}$
$\text{proj}_\mathbf{a}\mathbf{b} = \frac{\mathbf{a}^T\mathbf{b}}{\mathbf{a}^T\mathbf{a}} \mathbf{a}$

---

# Chapter 19: Quadratic Forms and Positive Definite Matrices


Throughout this book, we've seen eigenvalues govern the long-term behavior of dynamical systems (Chapter 14), the convergence of iterative algorithms (Chapter 13), and the structure of subspaces (Chapter 10). But there's one setting where eigenvalues have an especially direct and beautiful interpretation: when we ask whether a function $f(\mathbf{x}) = \mathbf{x}^T A \mathbf{x}$
This question — the most fundamental question in optimization — leads to **positive definite matrices**, a concept so central that it appears in machine learning (loss functions), statistics (covariance matrices), physics (energy), computer vision (the Harris corner detector), and numerical computing (Cholesky factorization). Positive definiteness is where linear algebra meets calculus at their common boundary.


## 19.1 Quadratic Forms


A **quadratic form** is a scalar-valued function of a vector that is quadratic (degree 2) in the components. In one dimension, $f(x) = ax^2$
In higher dimensions, the analogue is $f(\mathbf{x}) = \mathbf{x}^T A \mathbf{x}$
### Definition: Quadratic Form


A **quadratic form** on $\mathbb{R}^n$
In plain language: it's a sum of all products $x_i x_j$
**Why symmetric?** For any matrix $A$
**In 2D:** For $A = \begin{pmatrix}a &#x26; b \\ b &#x26; c\end{pmatrix}$
$Q(x_1, x_2) = ax_1^2 + 2bx_1x_2 + cx_2^2$. Both positive — this is an elliptic bowl, and the level curves are ellipses.

---

# Chapter 20: Singular Value Decomposition — The Crown Jewel


Every major decomposition we've studied so far has a limitation. LU decomposition (Chapter 6) works only for square invertible matrices (with pivoting, more generally). Eigendecomposition (Chapter 13) requires $n$
The **Singular Value Decomposition** — SVD — has no such restrictions. It works for every matrix, of every shape and every rank. It reveals the intrinsic geometry of any linear transformation, generalizes both the eigendecomposition and the spectral theorem, gives the best possible low-rank approximation to any matrix, and lies at the heart of modern data science, signal processing, and machine learning.


If you had to choose one theorem to take to a deserted island, the SVD would be a strong candidate.


## 20.1 Deriving the SVD


Let $A$
The key insight: focus on $A^TA$
**$A^TA$ (from Chapter 19). By the Spectral Theorem (Chapter 13), it has an orthonormal eigenbasis $\{\mathbf{v}_1, \ldots, \mathbf{v}_n\}$
Define the **singular values**: $\sigma_i = \sqrt{\lambda_i} \geq 0$.

---

# Chapter 21: Principal Component Analysis — SVD Meets Data Science


Imagine you've collected data on 1,000 music listeners. For each listener, you've measured 500 features: listening hours per genre, favorite BPMs, skipping behavior, time of day they listen, and hundreds more. You want to understand the structure of your listener population — are there natural clusters? What are the "main dimensions" along which listeners differ?


Plotting 500-dimensional data is impossible. Analyzing it directly is slow and noisy. But there's a beautiful way out: find the few directions in the 500-dimensional space that capture the most variation. Project everything onto those directions. Suddenly, your data lives in 2D or 3D, and you can see it.


This is **Principal Component Analysis** — PCA. And after the tools we've built, we can understand it completely.


## 21.1 The Problem: Reducing Dimensions While Preserving Information


We have a data matrix $X \in \mathbb{R}^{m \times n}$
**The question:** Find a $k$
**What is "information"?** In PCA, information = **variance**. A direction that all data points agree on (small variance) carries little discriminating information — it doesn't help distinguish observations. A direction where data points spread out (large variance) is where the interesting variation lives.


**Formalization.** For a unit direction $\mathbf{w} \in \mathbb{R}^n$
$\text{Var}(\mathbf{w}) = \frac{1}{m-1}\sum_{i=1}^m (z_i - \bar{z})^2 = \mathbf{w}^T \Sigma \mathbf{w}$ and the short axis in the direction $(1,-1)/\sqrt{2}$

---

# Chapter 22: Jordan Canonical Form


In Chapter 13, we proved that a matrix is diagonalizable if and only if it has $n$
But we left open a fundamental question: when a matrix is NOT diagonalizable, what is the "next best" canonical form? The answer is the **Jordan canonical form** — the final word on the structure of any linear transformation over $\mathbb{C}$
The Jordan form is both theoretically profound and practically important. It classifies all square matrices up to similarity, explains the behavior of dynamical systems at critical parameters, and is indispensable for computing matrix functions of non-diagonalizable matrices.


## 22.1 The Defect: When Eigenvectors Are Missing


We've seen that the matrix $A = \begin{pmatrix}1&#x26;1\\0&#x26;1\end{pmatrix}$
Such a matrix is **defective**: the eigenspace is "too small" — there's a gap between algebraic and geometric multiplicity.


**What does this look like geometrically?** The transformation $\mathbf{x} \mapsto A\mathbf{x}$
Contrast with a diagonalizable $2 \times 2$
## 22.2 Generalized Eigenvectors


When there aren't enough ordinary eigenvectors, we extend the concept.


### Definition: Generalized Eigenvector


A vector $\mathbf{v}$
$(A - \lambda I)^k \mathbf{v} = \mathbf{0} \quad \text{for some positive integer } k$

---

# Chapter 23: Matrix Exponentials and Systems of Differential Equations


In Chapter 14, we analyzed Markov chains: systems that evolve in **discrete** time steps. At each step, the state vector is multiplied by the transition matrix. The long-term behavior was governed by eigenvalues.


Now we turn to **continuous** time. Instead of asking "where does the system go after $k$
This chapter connects linear algebra to differential equations, revealing that the entire machinery of eigenvalues, diagonalization, and Jordan form was built — all along — for this moment.


## 23.1 The Scalar Case: A Review


For a scalar ODE $x'(t) = ax(t)$
The key property: $e^{at}$
Now we want the same for a **system** of ODEs:


$\mathbf{x}'(t) = A\mathbf{x}(t), \quad \mathbf{x}(0) = \mathbf{x}_0$.

---

# Chapter 24: Signal Processing and the Discrete Fourier Transform


In Chapter 11, we learned that a change of basis doesn't change a transformation — it merely re-expresses it in a new coordinate system. Some bases make a transformation look simple. For the heat equation, the natural basis is the Fourier basis. For sound and images, the natural basis is frequencies.


The **Discrete Fourier Transform** (DFT) is a specific, highly structured change of basis: from the "time domain" (or space domain) to the "frequency domain." Its matrix is unitary (a complex orthonormal basis). And its computational structure is so elegant that it can be implemented in $O(n \log n)$
## 24.1 The Idea: Representing Signals as Sums of Waves


Suppose you record a 1-second audio clip sampled at $n$
The Fourier transform answers: what frequencies are present in this signal, and at what amplitudes?


The key insight (Fourier's great observation): any periodic signal of period $n$
Mathematically, the pure complex sinusoid at frequency $k/n$
$\boldsymbol{\omega}_k = (1, \omega^k, \omega^{2k}, \ldots, \omega^{(n-1)k})^T$

---

# Chapter 25: Linear Algebra at the Frontier — Neural Networks, Transformers, and Modern AI


We began this book with the simplest possible question: what is a vector? A number with a direction. An arrow in space. A list of features.


Twenty-four chapters later, you can answer that question with extraordinary depth. A vector is a point in an abstract vector space (Chapter 8). Its coordinates depend on the basis (Chapter 11). Its relationship to other vectors is measured by an inner product (Chapter 16). A linear transformation maps it to another vector, and the geometry of that mapping is revealed by the SVD (Chapter 20). Its pattern of variation in a dataset is captured by PCA (Chapter 21). And in the right basis, every transformation becomes simple — diagonal (Chapter 13).


Now we arrive at the destination: **modern artificial intelligence**. Every concept of this book shows up, transformed and scaled, in the neural networks and language models reshaping civilization. This chapter is a guided tour.


## 25.1 Neural Networks as Compositions of Linear Maps


A neural network with $L$
$\mathbf{h}_1 = \sigma(W_1\mathbf{x} + \mathbf{b}_1)$

---