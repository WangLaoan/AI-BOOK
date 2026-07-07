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