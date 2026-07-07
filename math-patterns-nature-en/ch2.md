# Chapter 2: The Fibonacci Sequence and the Golden Angle


In Chapter 1, we counted spirals and found something remarkable: every plant uses consecutive Fibonacci numbers. A small pinecone: 5 and 8. A medium sunflower: 34 and 55. Always Fibonacci, always consecutive, always.


You probably wrote down a guess for why. Most guesses fall into two camps: "It's a coincidence" or "It's something about spirals being efficient." Neither is quite right.


The real explanation involves an angle. A very specific angle. And to understand why *that* angle, we need to think about a packing problem.


---


## 2.1 The Packing Problem


Imagine you're a sunflower. (Stay with me here.) You're growing seeds, one at a time, from the center outward. You want to pack as many seeds as possible into the circular disk of your head — with no wasted gaps and no overlapping seeds.


Here's the constraint: each new seed grows at a fixed angle from the previous one. The same angle, every time, for every seed. You can't vary it partway through.


The question is: what angle should you choose?


Let's think about bad choices first.


**Bad choice #1: 180°.** Each new seed grows directly opposite the last one. You'd get two straight lines of seeds running outward — one going up and one going down. All the space to the sides would be completely empty. Terrible packing.


**Bad choice #2: 120°.** Seeds would grow in a three-arm pattern. Better than two arms, but still lots of empty space between the arms.


**Bad choice #3: 90°.** Seeds form a four-arm cross. Still leaving large gaps.


What if we try a fraction of a circle? Let's say we rotate by exactly 1/3 of the full 360°, which is 120°. After three seeds, we're back to where we started. We'd fill three positions, then keep retracing the same three spots. The entire area between those three spots would be empty forever.


This is the problem with any **rational** rotation — any angle that is a fraction of 360° with whole numbers on top and bottom. After a certain number of seeds, the pattern repeats and you start stacking seeds on top of each other, while other areas stay empty forever.


### Definition: Rational and Irrational Numbers


A **rational number** is any number that can be written as a fraction $\frac{p}{q}$
An **irrational number** cannot be written as such a fraction — its decimal expansion never ends and never repeats. Examples: $\pi$, the golden ratio $\phi$