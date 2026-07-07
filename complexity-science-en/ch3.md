# Chapter 3: The Logistic Map and Chaos


> **Background needed:** Single-variable calculus (derivatives, fixed points). See Appendix A.1; no prior dynamical-systems background assumed.


In the winter of 1961, Edward Lorenz sat at a vacuum-tube computer at MIT and accidentally invented the modern study of chaos. He was running a simplified atmospheric model, twelve coupled differential equations meant to capture the bare bones of weather. He wanted to redo a particular run to look at it more carefully. The computer had stored the relevant variables to six decimal places. To save time, Lorenz typed in the previous run's output as the new initial conditions, but he typed only three decimal places: 0.506 instead of 0.506127.


For the first few simulated minutes, the new run looked identical to the old. By an hour or so of simulated time, the two trajectories had begun to drift apart. By a simulated day or two, they were entirely unrecognizable as the same forecast. A 0.0002 difference in initial conditions had produced wildly different weather.


Lorenz spent the next decade thinking about this. In 1963 he published a paper titled "Deterministic Nonperiodic Flow" in a meteorology journal almost no one in physics or mathematics read. In 1972, at a meeting of the American Association for the Advancement of Science, he gave a talk with the most famous title in the history of dynamical systems: *Predictability: Does the Flap of a Butterfly's Wings in Brazil Set Off a Tornado in Texas?* The "butterfly effect" was born. So was nonlinear dynamics as a recognized field.


This chapter introduces, mostly through one extraordinary one-line equation, the phenomena that Lorenz's typo revealed: deterministic systems in which small differences in initial conditions grow exponentially over time, making long-term prediction impossible in principle. The equation is the *logistic map*. It will be our running mathematical character for the rest of the book (Storyline A from the syllabus). We will meet it, in this chapter, as the cleanest possible example of how a one-line nonlinear rule generates chaos. We will return to it in Chapter 4 to study its fractal attractor, in Chapter 9 to read its period-doubling cascade as a phase transition, in Chapter 12 to relate it to discrete cellular automata, and in Chapter 17 to audit honestly what its lessons can and cannot predict.


By the end of this chapter you should be able to: iterate the logistic map by hand and in code; sketch its bifurcation diagram from memory; define and compute the Lyapunov exponent on a small example; state Feigenbaum's universal constant and explain in plain language why it is universal; and recognize Lorenz's three-dimensional attractor as a continuous cousin of the discrete logistic map.


## 3.1 The map itself


Consider the equation


$x_{n+1} = r\,x_n(1 - x_n)$), even though no single trajectory is predictable. This distinction will become very important in Chapter 17 and is one of the few pieces of good news about chaotic systems.