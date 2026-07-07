# Chapter 9: The Hydrogen Molecular Ion H₂⁺


> *Two-tool chapter.* Two big new tools land here: the **Born-Oppenheimer approximation** that lets us think of "molecular geometry" at all, and the **variational theorem** that gives an upper bound on the ground-state energy. A third workhorse — the **LCAO molecular orbital** ansatz — is the concrete application of these two tools that we will use everywhere in Chapters 10-11. The payoff is enormous: by the end you should understand why a bond exists in H₂⁺ and be able to reproduce its bonding/antibonding MO energies from the overlap and resonance integrals. Read the variational theorem section carefully; we will use it everywhere in Chs 10-12.


H₂⁺, two protons and one electron, is the simplest molecule. Its Hamiltonian admits an exact analytic solution in prolate spheroidal coordinates, worked out by Burrau in 1927, but the exact solution is unwieldy and not very chemistry-friendly. The much more illuminating approach uses two big approximations — the **Born-Oppenheimer approximation** (separating electronic from nuclear motion) and the **variational theorem** (giving energy upper bounds) — together with the **LCAO ansatz** (building molecular orbitals as linear combinations of atomic orbitals) as the concrete trial-wavefunction family on which the variational machinery acts. This combination is the foundation of all of chemistry's MO theory — Chapters 10-12.


## 9.1 The Born-Oppenheimer Approximation


The full H₂⁺ Hamiltonian is


$\hat{H}_\text{total} = -\frac{\hbar^2}{2 m_A}\nabla_A^2 - \frac{\hbar^2}{2 m_B}\nabla_B^2 - \frac{\hbar^2}{2 m_e}\nabla_e^2 - \frac{e^2}{4\pi\epsilon_0}\left[\frac{1}{r_{eA}} + \frac{1}{r_{eB}} - \frac{1}{R}\right]$ is the 1s orbital centered at nucleus A, and similarly $\chi_B$