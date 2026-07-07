# Chapter 6: Linear Transformations as Matrices — Rotation, Scale, Shear as Functions on Space


Layer I gave us vectors and the operations on them. We can add them, scale them, dot-product them, cross-product them, project them. What we cannot yet do is **transform** them as a unified operation; for instance, rotate every vertex of a mesh by 30°, or scale every position by a factor of 2, or shear an object so it leans. We could write componentwise code for each (a rotation by 30° has its own pair of formulas for the new $x$
The fix is to express each transform as a **matrix**, a small grid of numbers that represents a function from vectors to vectors. The composition of two transforms is then the **product** of the two matrices, which is itself another matrix. The engine can collapse a chain of transforms into one matrix at setup time and apply that single matrix to every vertex at render time. This is what GPUs do, billions of times per second, for every model in every game.


This chapter introduces the matrix as a function, three canonical examples (rotation, scale, shear), and the multiplication that composes them. By the end you will read a 3x3 matrix and know what it does to space.


## 6.1 A matrix is a function on vectors


A matrix has rows and columns. We'll mostly work with **square** matrices — 2x2 for 2D transforms, 3x3 for 3D transforms (and 4x4 in Chapter 7 for the homogeneous trick). A 2x2 matrix has the shape


$M = \begin{pmatrix} a &#x26; b \\ c &#x26; d \end{pmatrix}$xyz