# Chapter 8: Many-Electron Atoms and the Periodic Table


> *Conceptually loaded chapter.* The two-electron problem has no analytic solution; from here on, chemistry runs on approximations. We will introduce the **independent-electron approximation** (each electron in an effective potential from nucleus + average of other electrons), the **Slater determinant** that enforces antisymmetry, and the **Pauli exclusion principle** as a consequence of antisymmetry, not a separate postulate. Then we walk the periodic table: aufbau, Hund's rules, screening, term symbols. By the end you should be able to write the ground-state electron configuration of any first- or second-row element and compute its ground-state term symbol.


Hydrogen was solvable because the Schrödinger equation for one electron + one nucleus is separable. With two electrons, the equation contains a non-separable electron-electron repulsion term $e^2/(4\pi\epsilon_0 r_{12})$
## 8.1 The N-Electron Hamiltonian


For an atom with nuclear charge Z and N electrons, the Hamiltonian is (in atomic units)


$\hat{H} = \sum_{i=1}^N \left[ -\frac{1}{2}\nabla_i^2 - \frac{Z}{r_i} \right] + \sum_{i &#x3C; j}^N \frac{1}{r_{ij}}$