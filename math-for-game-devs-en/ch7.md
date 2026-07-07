# Chapter 7: Affine Transformations and the Homogeneous-Coordinate Trick — Why 3D Math Uses 4x4 Matrices


Chapter 6 introduced 3x3 matrices for 3D linear transformations. They handle rotations, scales, and shears beautifully. But they cannot handle **translation** — moving every point of a model by a constant displacement, the most basic operation you do every frame when you reposition a character.


The reason is a deep one about linear functions. A linear function $f$
The fix is a clever trick: embed 3D space into 4D by adding a coordinate called $w$
This trick has a name — **homogeneous coordinates** — and an entire branch of mathematics (projective geometry) built around it. We don't need the deep theory; we need the practical consequence: every transform in 3D graphics is a 4x4 matrix that combines rotation, scale, shear, and translation into one object. That's why your engine's `Matrix4x4` type is 4x4 and not 3x3.


## 7.1 Why translation isn't linear


A linear function $f: V \to V$


Together these imply $f(\mathbf{0}) = \mathbf{0}$
Translation by a fixed vector $\mathbf{t}$
This isn't a quirk; it's the precise mathematical reason why pure 3x3 matrices can rotate and scale points but cannot translate them. Every 3x3 matrix $M$
The combined class of transforms that includes translations is called **affine transformations**: an affine transformation is a linear transformation plus a translation. $A(\mathbf{v}) = M \mathbf{v} + \mathbf{t}$
The bad news: affine transformations are not linear, so we can't just throw them into a 3x3 matrix.


The good news: there's a workaround.


## 7.2 The homogeneous embedding


Take a 3D point $\mathbf{p} = (p_x, p_y, p_z)$
$\mathbf{p}_h = \begin{pmatrix} p_x \\ p_y \\ p_z \\ 1 \end{pmatrix}$