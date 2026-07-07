# Chapter 4: Particle in a Box


The simplest quantum system that actually does something is a particle confined by infinite walls. Boring? Not at all. The particle-in-a-box is where the operator-eigenvalue recipe of Ch 2-3 produces its first chemical result, and it is rich enough to give us zero-point energy, quantization from boundary conditions, the correspondence principle, and a semi-quantitative theory of π-electron absorption in conjugated molecules, all in one chapter. It is also a recurring sub-system: q_trans in Ch 19 is a 3D particle-in-a-box integrated to large volume; the polyene model returns in Ch 11; and the "boundary conditions force discrete spectra" pattern repeats in every subsequent eigenvalue problem.


## 4.1 Setting Up the Problem


Consider a particle of mass m moving in one dimension, free between x = 0 and x = L but unable to be outside this interval. We model "unable to be outside" by an infinite potential:


$V(x) = \begin{cases} 0 &#x26; 0 &#x3C; x &#x3C; L \\ \infty &#x26; \text{otherwise} \end{cases}$