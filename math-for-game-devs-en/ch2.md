# Chapter 2: The Dot Product as Alignment Detector


The knight from Chapter 1 walks. He has position, velocity, and a sense of which way is forward. He cannot yet ask any of the questions that make a game feel alive: is the enemy in front of me, or behind me? Is this surface lit by the torch, or in shadow? Am I about to walk into the wall head-on, or just brush past it at a grazing angle?


Every one of those questions is a question about **alignment**: how much does one direction line up with another? And it turns out that all of them are answered by a single operation that takes two vectors and produces one number. The number is positive when the vectors point in roughly the same direction, zero when they're perpendicular, and negative when they point in roughly opposite directions. The operation is the dot product. We will spend this chapter understanding it from three angles (algebraic, geometric, and operational) until you can read `dot(a, b)` in any codebase and know what question it is asking.


## 2.1 Building the dot product from a question


Suppose the knight is facing east — direction vector $\hat{\mathbf{f}} = (1, 0)$
Consider the direction-to-enemy, normalized: $\hat{\mathbf{d}} = (d_x, d_y)$
Here is the geometric reasoning. Project the enemy's direction vector onto the knight's facing axis. The projection's length is the $x$
Now suppose the knight rotates to face northeast: $\hat{\mathbf{f}} = (0.707, 0.707)$
A little geometry (or a little algebra; we'll do both) shows that this component is exactly $0.707 \cdot d_x + 0.707 \cdot d_y$
That sum-of-products is the dot product. We've just discovered it by asking one specific game question.


### Definition: Dot product


For two vectors $\mathbf{a} = (a_1, a_2, \ldots, a_n)$
$\mathbf{a} \cdot \mathbf{b} = a_1 b_1 + a_2 b_2 + \cdots + a_n b_n = \sum_{i=1}^{n} a_i b_i$