# Chapter 7: The Hydrogen Atom


> *This is the hardest chapter so far.* It is also chemistry's most celebrated quantum-mechanical triumph. We solve the Schrödinger equation for one electron around one proton, recover the Balmer-Rydberg formula from first principles, find the atomic-orbital wavefunctions, and along the way fix the reduced-mass correction that Ch 1's Bohr model was off by. By the end you should be able to write the 1s, 2s, and 2p_z wavefunctions in closed form, distinguish $|\psi|^2$


The hydrogen atom is the only neutral atom with an analytic solution to the Schrödinger equation. Every other atom, helium and beyond, requires the approximations of Ch 8 (and the computational methods of Ch 12). So hydrogen is both the foundation and the calibrating standard. Spectroscopic Rydberg-energy measurements on hydrogen are accurate to 10⁻¹³ relative precision; the prediction from QM (with QED corrections from the Lamb shift, hyperfine, etc.) agrees to the same level. Hydrogen is where QM was born and where its precision is most ferocious.


## 7.1 The Hamiltonian and the Separation Argument


A hydrogen atom has a proton (mass $m_p$
$\hat{H} = -\frac{\hbar^2}{2 m_e} \nabla^2 - \frac{e^2}{4\pi\epsilon_0 r}$ at large $\rho$