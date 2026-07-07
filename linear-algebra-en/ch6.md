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