# Chapter 6: Denoising Diffusion Probabilistic Models — Paper Close Read (Ho et al., 2020)


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. Prove the closed-form forward-process result $q(x_t|x_0) = \mathcal{N}(\sqrt{\bar{\alpha}_t}\,x_0,\,(1-\bar{\alpha}_t)I)$ by mathematical induction.
2. Derive the reverse-process mean parameterization $\mu_\theta(x_t,t)$
Carry out the complete six-step derivation from the variational lower bound (VLB) to the simplified training objective $L_{\text{simple}}$
Write both the training algorithm and the sampling algorithm from memory.
3. Explain the U-Net architecture and the role of time-step conditioning.
4. State the precise mathematical relationship between noise prediction and score matching.
5. Explain how DDIM converts the stochastic sampler into a deterministic ODE solver, enabling fewer sampling steps.
6. Connect diffusion denoising to Kalman filtering and Euler-method numerical integration.