# Chapter 9: Phase Transitions


> **Background needed:** Single-variable calculus and introductory statistical thinking. No prior statistical-physics background required.


If you cool a glass of water, slowly enough that the temperature is always uniform, at some moment around 0 °C the water will begin to freeze. The transition is sharp and qualitative. Just above the threshold the water flows freely; just below it the water is rigid ice. The two states have entirely different mechanical, optical, and thermodynamic properties. The change happens at a definite temperature called the *critical temperature* or *transition temperature*, and it is one of the most familiar examples in everyday life of what physicists call a *phase transition*.


Water freezing is an old phenomenon, but the systematic understanding of phase transitions is recent. Before the 1930s, there was no general theory; each transition was studied empirically in its own domain. The 1930s and 1940s saw the development of mean-field theories (Landau theory) and the first solution of a non-trivial model (Lars Onsager's exact solution of the two-dimensional Ising model in 1944). The 1960s and 1970s saw the deepest result of the program: Kenneth Wilson's renormalization group, which explained why systems near continuous phase transitions exhibit *universal* scaling behavior, with critical exponents that depend only on the symmetry of the order parameter and the dimensionality of space, not on the microscopic details of the system. Wilson received the Nobel Prize for this work in 1982.


This chapter develops the theory of phase transitions at a level appropriate for a complexity-science textbook. Our goal is not to retrace Wilson's full machinery (that takes a graduate physics course) but to understand the qualitative phenomena well enough to recognize them when they appear in non-physical systems. We will see that the phase transitions we have already met (synchronization in Chapter 5, giant component in Chapter 6, epidemic threshold in Chapter 8) are all instances of the same mathematical structure, and we will set the stage for Chapter 10 (self-organized criticality) and Chapter 11 (phase transitions in social systems).


Storyline A returns: the period-doubling cascade of the logistic map (Chapter 3) is itself a sequence of phase transitions, with critical exponents that fit into the universality framework. We will see this in §9.5.


By the end of the chapter you should be able to: distinguish first-order from second-order phase transitions; identify the order parameter, control parameter, and critical exponents of a given transition; sketch the Ising model and explain its phase transition qualitatively; compute mean-field critical exponents for a simple model; and recognize the universality framework as a unifying principle across complexity science.


## 9.1 First-order versus second-order


Phase transitions are classified by their behavior at the transition point.


A *first-order* (or *discontinuous*) transition involves a jump in some thermodynamic quantity at the transition. Water freezing is first-order: the volume of ice is about 9% larger than the volume of liquid water at the transition, and the latent heat released during freezing (about 334 J/g) is also discontinuous. First-order transitions involve coexistence of the two phases at the transition point: just at 0 °C, you can have a glass containing both liquid water and ice in equilibrium.


A *second-order* (or *continuous*) transition has no jump. Some quantity (the *order parameter*) is zero on one side of the transition and grows continuously from zero on the other side, with no discontinuity. The classical example is the magnetization of a ferromagnet at the Curie temperature: above the Curie temperature, the spontaneous magnetization is zero; below, it grows continuously from zero as the temperature drops, with magnetization scaling as a power of the distance below the critical temperature.


Most of the interesting phase transitions in complexity science are second-order or near-second-order. The synchronization transition of the Kuramoto model (Chapter 5), the giant-component transition of the Erdős-Rényi graph (Chapter 6), and the epidemic threshold of the SIR model (Chapter 8) are all second-order, with continuous order parameters that grow as power laws above the critical value.


The mathematical reason second-order transitions are special is that they admit a *scaling theory*. Near the critical point, all the relevant physical quantities depend on the distance from criticality through power laws, with a small set of exponents (called *critical exponents*) characterizing the entire transition. Different physical systems can have entirely different microscopic details and yet share the same critical exponents, in which case they belong to the same *universality class*. The universality classification is one of the deepest results of statistical physics and provides the unifying framework for thinking about second-order transitions across all of science.


## 9.2 The Ising model


The simplest model of a phase transition is the Ising model, introduced by Wilhelm Lenz to his student Ernst Ising in the early 1920s. Ising solved the one-dimensional version (which has no transition) in his 1924 thesis and was discouraged. The two-dimensional version was solved in 1944 by Lars Onsager and shown to have a sharp phase transition with non-trivial critical exponents. The three-dimensional version remains analytically unsolved but has been characterized to high precision by computer simulation and renormalization-group analysis.


### The model


Consider a square lattice of $N$
$E = -J \sum_{\langle i,j \rangle} s_i s_j - h \sum_i s_i,$