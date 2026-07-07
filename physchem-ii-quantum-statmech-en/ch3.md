# Chapter 3: Postulates of Quantum Mechanics


> *This is one of the book's hardest chapters.* It is also one of the most important: every later result rests on the postulate framework laid out here, and the commutator-and-selection-rule machinery introduced at the end is what will derive every spectroscopic rule in Chapters 13-16. Read once for the storyline, then again with paper and pen for the algebra. By the end you should be able to (a) state the five postulates from memory, (b) compute [$\hat{x}$


Chapter 2 motivated the Schrödinger equation by analogy with classical wave mechanics, then gave Born's probabilistic interpretation. We had operators, eigenvalue equations, normalization, expectation values — pieces, but no architecture. This chapter assembles the pieces into a system: five postulates that *define* quantum mechanics. From those postulates we will derive the canonical commutation relation, the Heisenberg uncertainty principle, and (via time-dependent perturbation theory) the origin of every selection rule.


## 3.1 The Five Postulates


The five postulates below are the standard "Copenhagen" formulation. Other formulations exist (path integrals, decoherent histories, many-worlds) but produce the same predictions. For chemistry, this formulation suffices.


**Postulate 1 (State).** The state of a quantum system at time $t$
**Postulate 2 (Observables).** Every physical observable $A$


Operators for compound observables are built by replacing classical variables with their operator counterparts. Care is sometimes needed for ordering when classical observables involve products like $xp$
**Postulate 3 (Measurement outcomes).** The result of a single measurement of $A$
**Postulate 4 (Probabilities and collapse).** If the system is in state $\psi$
**Postulate 5 (Time evolution).** Between measurements, the wavefunction evolves under the time-dependent Schrödinger equation $i\hbar \, \partial \psi/\partial t = \hat{H}\psi$
In plain language, this means: a wavefunction holds all there is to say about a quantum system; observables are operators; measurement outcomes are eigenvalues with probabilities given by overlap-squared; between measurements the wavefunction evolves smoothly by Schrödinger's equation; on measurement, the wavefunction collapses to the eigenstate corresponding to the outcome. The dual evolution (smooth Schrödinger + abrupt collapse) is what makes QM probabilistic, and Postulate 4 is the focus of every "measurement problem" discussion in the foundations literature.


### Common Misconception


Beginners sometimes say "the wavefunction collapses because we look at it," meaning that the act of conscious observation collapses the wavefunction. This is not a claim quantum mechanics makes. The collapse postulate refers to a measurement *interaction* — coupling the quantum system to a much larger apparatus (microscope, detector, photographic plate) whose subsequent state correlates with the eigenvalue obtained. Whether and how that interaction "really" collapses anything is a deep foundational question (decoherence theory says the apparent collapse is an emergent consequence of the system's entanglement with a huge environment; many-worlds interpretation says nothing collapses; Bohmian mechanics says the collapse is illusory; etc.). For practical chemistry, Postulate 4 is a calculational tool that gives correct experimental predictions, and we will use it as such without taking a foundational stand.


## 3.2 Hermitian Operators and Why They Give Real Eigenvalues


An operator $\hat{A}$
$\int \psi^* (\hat{A}\phi) \, d\tau = \int (\hat{A}\psi)^* \phi \, d\tau$