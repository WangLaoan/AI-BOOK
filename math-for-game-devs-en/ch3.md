# Chapter 3: The Cross Product as Perpendicular Generator (3D) and Signed-Area Calculator (2D)


The dot product answers "how aligned?" Its partner, the cross product, answers a different question: given two vectors, find a third that is perpendicular to both, with a magnitude that tells you the area of the parallelogram they span. That is what the cross product does in 3D. In 2D, where there is no "third dimension" to be perpendicular to a plane, we have a degenerate but very useful cousin called the **2D pseudo-cross** (or **perp-dot** or **signed area**) which gives a single number whose sign tells you orientation and whose magnitude tells you area.


We need both. The 3D cross product builds surface normals (so we can light surfaces — recall the dot product from Chapter 2 needs unit normals as input). It computes torque in physics. It detects perpendicularity. The 2D pseudo-cross tells us "which side of this line is the point on?" — the question at the heart of polygon containment, triangulation, and the SAT collision algorithm we'll meet in Chapter 14a.


One caveat right up front: the cross product is **not a "rotation detector"**, despite framings you may encounter in introductory tutorials. That phrasing is misleading and isn't how the operation is described in the canonical literature. The cross product is, exactly: perpendicular generator (3D) and signed-area-of-parallelogram (2D and 3D). When we want a rotation we'll need quaternions (Chapter 11a), and the cross product will appear as one of the ingredients, but the cross product on its own is not a rotation.


## 3.1 The 3D cross product, geometric definition


For two vectors $\mathbf{a}$


Three properties, three things to remember. The first one (perpendicularity) is the defining property; the second (the $\sin\theta$
### The handedness wrinkle


A coordinate system is "right-handed" when, after pointing your right thumb along $+x$
The cross-product formula computed componentwise (next section) is the same in both conventions, but the *geometric meaning* of "thumb points up" depends on which hand you used to pick the formula. In a left-handed system, if you mechanically use the right-handed formula, the resulting "normal" points in the opposite direction from where geometric intuition says it should. Engines paper this over by being self-consistent: their cross-product API returns whichever vector their renderer expects for "outward-facing normal." But if you mix engines or porting math from a textbook, this is the most common source of "my lighting is inverted" or "my shadows are on the wrong side" bugs.


The pragmatic rule: when porting code between engines, check the sign of one known cross product (e.g., $(1, 0, 0) \times (0, 1, 0)$
## 3.2 The 3D cross product, algebraic formula


For $\mathbf{a} = (a_1, a_2, a_3)$
$\mathbf{a} \times \mathbf{b} = (a_2 b_3 - a_3 b_2, \; a_3 b_1 - a_1 b_3, \; a_1 b_2 - a_2 b_1)$