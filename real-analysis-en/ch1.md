# Chapter 1: Why Calculus Needed Rebuilding, A Tour of What Goes Wrong


Most of mathematics is built twice. The first time, you build it for use: you compute, you apply, you trust the rules. The second time, if you go on, you build it for understanding: you ask why the rules work, where they break, and what stays standing when the obvious arguments fall apart.


Calculus is the first half of this story. You can integrate, differentiate, compute Taylor series, work through optimization problems. You can do real engineering with what you already know. None of what follows in this book is going to take that away from you.


But sometime in the nineteenth century, a small generation of mathematicians, Bolzano, Cauchy, Weierstrass, Riemann, Dedekind, started noticing that calculus, as Leibniz and Newton had left it, could not actually answer some natural questions about its own objects. The questions were not exotic. *Does this series add up to a number?* *Does this function have a derivative everywhere?* *What is the area under a wild graph?* Computations gave answers. The trouble was that for some functions, the computations gave **different** answers depending on which technique you used. And for some functions, no computation gave an answer at all.


You can ignore this kind of trouble for a while. Engineers and physicists do, and for the functions they meet most days, they are right to. But mathematics, once it has noticed that the floor is creaking, cannot keep pretending. The job of real analysis is to go down to the cellar and rebuild the floor.


This chapter is a tour of three places where the old floor creaks audibly. We will not seal the cracks here. We are going to look at them honestly, in plain words, and let the question hang in the air: **what would calculus look like if it were built to handle these objects?** The next nineteen chapters are the answer.


## 1.1 Crisis One: A Function That Is Continuous Everywhere, Differentiable Nowhere


In a first course in calculus, every function whose graph you actually drew was differentiable except at a few obvious places, corners, jumps, vertical tangents. You probably came to believe, without anyone saying it out loud, that a continuous function is "mostly" differentiable. Maybe it fails to be differentiable at a few isolated points, but everywhere else, the tangent line is right there waiting.


This belief is wrong, and not by a little. In 1872, Karl Weierstrass published an example of a function that is continuous at every real number and differentiable at none of them. Pick any point on the graph; zoom in as far as you like; the function never settles into a line. It is jagged at every scale, like a coastline.


Weierstrass built his function as an infinite sum of cosines, each one a finer version of the previous:


$W(x) = \sum_{n=0}^{\infty} a^n \cos(b^n \pi x),$Next →The Real Numbers: Completeness as the Crucial Property•*Three cracks, three deep currents: completeness, compactness, and the failure of intuition at the boundary. Chapter 2 starts the actual rebuild from the rationals. Want to head down to the cellar with me?

Download FreeSocratopia · No reading required · No language barrier