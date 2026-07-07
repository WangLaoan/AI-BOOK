# Chapter 6: Angular Momentum and the Rigid Rotor


The harmonic oscillator of Chapter 5 modeled molecular vibration; the rigid rotor we develop here models molecular rotation. Both are simple solvable systems that capture real chemical physics: for the rotor, the rotational spectra of diatomic molecules and the angular structure of every atomic orbital. The mathematical machinery is angular momentum operator algebra, which is one of the most beautiful structures in physics: it generalizes the harmonic-oscillator ladder algebra of Ch 5 to the SO(3) rotation group, produces integer and half-integer angular momentum simultaneously (Ch 7-8's spin will exploit the half-integer side), and reappears in every atomic and molecular spectrum we will study. This chapter sets up the algebra; the next two apply it to atoms.


## 6.1 Classical Angular Momentum and Its Quantum Operators


Classical angular momentum of a particle is $\mathbf{L} = \mathbf{r} \times \mathbf{p}$
The quantum operators replace classical position and momentum with the operators of Ch 2:


$\hat{L}_z = \hat{x} \hat{p}_y - \hat{y} \hat{p}_x = -i\hbar\left( x \frac{\partial}{\partial y} - y \frac{\partial}{\partial x} \right)$