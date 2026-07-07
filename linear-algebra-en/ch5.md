# Chapter 5: Matrix Arithmetic — Multiplication, Inverses, and Transposes


In Chapter 4, we saw that matrices are transformations. In a graphics pipeline, you first rotate a scene, then apply a perspective projection. In a neural network, you pass a vector through one layer of weights, then another. In each case, you are applying two transformations *in sequence*.


This chapter asks: what is the single transformation equivalent to applying two transformations one after the other? The answer is **matrix multiplication** — and its geometric meaning will dominate our understanding for the rest of the book.


## 5.1 Matrix Multiplication as Composition


Let $S: \mathbb{R}^p \to \mathbb{R}^n$
The composition $T \circ S$
$\text{Composition } T \circ S \text{ has matrix } AB$∣Ab1∣∣Ab2∣⋯∣Abp∣