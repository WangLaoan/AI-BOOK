# Chapter 2: Measuring Vectors — Norms, Dot Products, and Angles


In Chapter 1, we learned to add vectors and scale them, and we closed with a tantalizing question: Alice the music listener and Carol share a similar taste vector, while Bob's is very different. But how *different*, exactly? If you had to pick the user most similar to Alice from a database of a million users, you would need a precise, computable measure of "similarity."


That measure is the subject of this chapter. It goes by several names — **dot product**, **inner product**, **cosine similarity** — but the idea is singular: we want a way to multiply two vectors together and get a single number that captures their geometric relationship. Once we have it, we will be able to measure lengths, compute angles, detect perpendicularity, and build the engine of every recommendation system, search algorithm, and neural network attention mechanism in the world.


## 2.1 The Length of a Vector — Norms


Before we can measure angles, we need to measure lengths. The length of a vector generalizes the familiar distance formula from the coordinate plane.


Start with $\mathbb{R}^2$=25