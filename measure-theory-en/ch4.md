# Chapter 4: Outer Measure and Carathéodory Extension


This chapter is the technical center of gravity of Part II, the abstract construction that promotes a primitive notion of "size" into a bona fide measure on a $\sigma$
**Warning** (a difficulty flag the chapter earns honestly). The Carathéodory measurability criterion is genuinely subtle. It looks like a technical condition cobbled together for the proof, and on first read it can feel arbitrary — "why this strange test-set condition?" The chapter walks through the reason. The payoff is large: one abstract theorem (Theorem 4.4.1) does the work of every individual measure construction in the rest of the book.


Take this chapter slowly. Re-read §4.3 if it does not click immediately. The investment pays back for every measure-theoretic construction you ever do.


## 4.1 Why an Extension Theorem Is Needed


A natural way to define a measure on $\mathbb{R}$
> For an open set $U \subseteq \mathbb{R}$


This construction *does* succeed up to a point: it defines length on open and closed subsets of $\mathbb{R}$
The Carathéodory approach inverts the strategy. Instead of building the measure up to larger and larger families, we **overshoot**: we define a function (the outer measure $\mu^*$
This is the analytic strategy at its purest: rather than build up, build down: define something too large, identify the maximal nice substructure, restrict to it. The Carathéodory theorem will be the prototype for several similar constructions later in the book.


## 4.2 Outer Measures


We start with the looser of the two notions.


### Definition: Outer Measure


An **outer measure** on a set $X$


$\mu^*\left(\bigcup_n A_n\right) \leq \sum_n \mu^*(A_n).$← PreviousMeasures: Definition and First ExamplesNext →Constructing Lebesgue Measure•*The abstract machinery is finally built, and Chapter 5 will point it at its most important target by actually constructing Lebesgue measure on the real line out of length—want to fire the whole thing up together?

Download FreeSocratopia · No reading required · No language barrier