# Chapter 2: Mathematical Foundations I — Linear Algebra Essentials


In Chapter 1, we described machine learning as "learning a function $f$
Before we can learn from data, we need a mathematical language for representing data. That language is linear algebra. The central insight is this: almost anything can be represented as a *vector* — a list of numbers — and almost any transformation of data can be represented as a *matrix multiplication*. Once you see data as vectors and transformations as matrices, the structure of machine learning becomes transparent.


This chapter is not a full linear algebra course — for that, consult the companion Socratopia *Linear Algebra* textbook. Instead, we develop precisely the tools we'll need: vectors, matrices, dot products, norms, and projections. These concepts will appear in every chapter that follows.


## 2.1 Vectors: Data as Points in Space


### Definition: Vector


A **vector** is an ordered list of numbers. A vector $\mathbf{x}$
$\mathbf{x} = \begin{pmatrix} x_1 \\ x_2 \\ \vdots \\ x_n \end{pmatrix} \in \mathbb{R}^n$Rn