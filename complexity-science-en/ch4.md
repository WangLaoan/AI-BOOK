# Chapter 4: Strange Attractors and Fractal Geometry


> **Background needed:** Chapter 3's notion of an iterated map; comfort with thinking geometrically about phase space. No new mathematics.


In 1967, Benoit Mandelbrot published a paper in *Science* with the disarmingly simple title "How Long Is the Coast of Britain?" The answer, he showed, depends on how closely you measure. With a yardstick a hundred kilometers long, you trace the broad outline and miss every bay; the coastline measures perhaps two thousand kilometers. With a yardstick of one kilometer, you trace bays but miss inlets; the coastline measures perhaps three thousand kilometers. With a yardstick of one meter, you trace inlets but miss the boulders; the coastline measures even more. With a yardstick the size of a sand grain, you trace boulders and miss the grains themselves; the coastline measures still more. There is no convergent answer. Britain's coast has no well-defined length, in the way a circle does. It has a different kind of geometric property altogether.


The property is called *fractal dimension*. A smooth curve has dimension 1. A smooth surface has dimension 2. The coast of Britain has dimension approximately 1.25. It is more than a line and less than a surface, in a precise sense that Mandelbrot would formalize. The same fractional dimension characterizes the surface of a lung (about 2.97), a river network drainage basin (about 1.85), the boundary of a rain cloud (about 1.35), the perimeter of a snowflake (about 1.26), and the famous strange attractor of the Lorenz system (about 2.06).


This chapter introduces the geometry of complex systems. It does three things. First, it defines phase space and the kinds of attractors that dynamical systems exhibit. Second, it introduces fractal geometry as a language for describing self-similar structure, with the box-counting dimension as the basic measurement tool. Third, it returns to Storyline A: the logistic map at $r = 4$
By the end of the chapter you should be able to: distinguish fixed-point, limit-cycle, and strange attractors in phase-space diagrams; compute the box-counting dimension of the Cantor set, Sierpinski triangle, and Koch snowflake by hand; recognize fractal structure in real-world objects (coastlines, lungs, river networks, animal vasculature); and connect the strange attractor of a chaotic system to its Lyapunov spectrum.


## 4.1 Phase space


For a dynamical system, the *phase space* is the abstract space of all possible states. For the logistic map, the state at any moment is a single number $x \in [0, 1]$
The trajectory of the system over time traces a curve through phase space. For a one-dimensional map iterated discretely, the trajectory is a sequence of points on an interval. For a continuous-time system, the trajectory is a continuous curve in phase space.


What makes phase space useful is that it lets us see *all possible behaviors at once*. A fixed point appears as a single point. A periodic orbit appears as a closed loop. A chaotic trajectory appears as a complicated curve that fills some region of phase space without ever quite repeating itself.


### Definition: Attractor


An *attractor* of a dynamical system is a subset of phase space toward which trajectories converge from a wide range of initial conditions. The set of initial conditions whose trajectories converge to a given attractor is called the *basin of attraction* of that attractor.


In plain language, an attractor is where the system ends up. Given enough time to settle in, almost any starting configuration will be drawn into one of the attractors. Different attractors can coexist in the same system, each pulling in a different region of starting conditions.


Three types of attractor are common.


A *fixed-point attractor* is a single point in phase space. Trajectories that begin near it converge to it and stay. The damped pendulum settling to the bottom of its swing has a fixed-point attractor at the down position.


A *limit-cycle attractor* is a closed loop in phase space. Trajectories near it converge to the loop and then cycle around it indefinitely. A grandfather clock's pendulum, kept in motion by a falling weight, has a limit-cycle attractor that traces out the same back-and-forth motion forever (until the weight runs down).


A *strange attractor* is something more exotic. It is not a point and not a closed loop. It is a region of phase space, often with intricate fractal structure, on which trajectories wander without ever exactly repeating. The Lorenz system at standard parameters has a strange attractor; the logistic map at $r = 4$
The discovery that strange attractors exist, and that they are the geometric signature of chaos, is one of the central results of mid-twentieth-century mathematical physics. The name "strange attractor" was coined by David Ruelle and Floris Takens in a 1971 paper that proposed strange attractors as a model for fluid turbulence. The proposal turned out to be approximately right. By the mid-1980s, strange attractors had been observed experimentally in convection cells, dripping faucets, oscillating chemical reactions, and laser cavities. The geometry that began as a mathematical curiosity became a tool for understanding many real systems.


## 4.2 Fractals


Strange attractors are typically *fractals*: geometric objects with structure at every scale and a non-integer dimension. To understand strange attractors, we must first understand fractals on their own terms.


A useful way in is to construct three classical fractals explicitly. Each is built by an infinite iterative procedure, so the precise object is a limit. But after only a few iterations the structure is already clear.


### The Cantor set


Start with the closed interval $[0, 1]$
The set that remains in the limit is the *Cantor set*. It is uncountably infinite (it has the same cardinality as the original interval), yet its total length (Lebesgue measure) is zero. It is nowhere dense: it contains no interval. It is self-similar: if you zoom in on any part by a factor of 3, you see a smaller copy of the original Cantor set.


What is its dimension? Intuitively, the Cantor set is more than a collection of isolated points (which would have dimension 0) but less than a line segment (dimension 1). The box-counting dimension formalizes this intuition. Cover the Cantor set with intervals of length $\epsilon$
$d = \lim_{\epsilon \to 0} \frac{\ln N(\epsilon)}{\ln (1/\epsilon)}.$