# Chapter 8: Composition and the Order-Matters Principle


The end of Chapter 6 noted that matrix multiplication is not commutative: $M_1 M_2 \neq M_2 M_1$
The good news is that the rule is simple to state, and once you've internalized why each transform is applied in a particular frame of reference, the answer is unambiguous. The bad news is that beginners almost never get the order right on the first try, because the "natural-language" ordering ("translate, then rotate") tends to feel like $T R$
## 8.1 Two concrete demonstrations of order


**Demonstration 1**: translate by $(5, 0)$
Translate-then-rotate ($R T$


Final position: $(0, 5)$
Rotate-then-translate ($T R$


Final position: $(5, 0)$
These are different geometric operations:


**Demonstration 2**: scale by $(2, 1)$
Scale-then-rotate: The square stretches to width 2 (a rectangle), then rotates 90° CCW. The stretched dimension (originally horizontal) is now vertical. Final shape: a vertical rectangle, tall and thin.


Rotate-then-scale: The square rotates 90° (it's still a square, just rotated), then stretches horizontally by factor 2. The stretched dimension is the world's horizontal axis, which doesn't care what was rotated. Final shape: a horizontal rectangle, wide and short.


The two results are 90° rotations of each other but they're different orientations. Order matters in a way that has direct visual consequences.


## 8.2 The intuition: each matrix operates in the frame of reference defined by what's to its right


Here's the conceptual key that makes order-of-operations make sense.


In column-vector convention, when you write $M_2 M_1 \mathbf{v}$
So both matrices act in the *world's* coordinate frame, but they act on sequentially modified versions of the input. The order changes "what's been done to the point already" before each operation.


There's a dual intuition that some people find easier (and that's the convention some engines and some textbooks adopt): read the composition **left-to-right** with each successive matrix acting in the **local** coordinate frame established by the previous matrices. In this reading, $M_2 M_1$
The two intuitions give the same answer (it's the same algebra) but they think about it differently. The right-to-left "operations on world points" reading is more direct for animation and physics; the left-to-right "successive local frames" reading is more direct for skeletal hierarchies (parent-to-child chains).


For the rest of this chapter we'll use the right-to-left reading.


## 8.3 The standard TRS composition


The conventional way to build an object's world transform from its position, rotation, and scale is


$M = T \cdot R \cdot S$