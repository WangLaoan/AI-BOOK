# Chapter 4: Comparing Generative Approaches — From VAE and GAN to Diffusion


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. Systematically compare VAEs and GANs across six evaluation axes (sample quality, training stability, latent structure, likelihood estimation, mode coverage, inference speed).
2. Articulate the fundamental quality-stability tension in generative modeling and explain why it is not merely an engineering limitation.
3. Contrast the mathematical structure of the ELBO (a single smooth objective) with the GAN minimax objective (a saddle-point problem) and explain the optimization consequences.
4. Explain why VAE latent spaces are structured and directly useful for downstream tasks, while GAN latent spaces require additional regularization.
5. Motivate the diffusion model family as a resolution of the quality-stability tension and preview the DDPM training objective.
6. Construct a running comparison table that organizes knowledge across all three generative families.


---


## Recommended Resources


- Lilian Weng: "What are Diffusion Models?" (blog, ~40 min) — previews the diffusion content of Part II
- Ali Ghodsi: "Generative Models" lecture (University of Waterloo, YouTube, ~50 min)
- Doersch, C. (2016): "Tutorial on Variational Autoencoders" — consolidates the VAE perspective
- Goodfellow, I. (2016): "NIPS Tutorial on Generative Adversarial Networks" — consolidates the GAN perspective


---


## 4.1 The Comparison Framework Revisited


In Chapter 1, we introduced six axes along which generative models can be evaluated. At that point, the axes were abstract — placeholders awaiting concrete knowledge. Having now studied VAEs (Chapter 2) and GANs (Chapter 3) in depth, we can fill in the comparison with precision.


**Axis 1: Sample Quality.** GANs produce visually sharp, high-fidelity samples because the discriminator provides a rich perceptual training signal (Chapter 3). VAEs produce blurrier outputs because the MSE reconstruction loss yields the conditional mean $\mathbb{E}[x|z]$
**Axis 2: Training Stability.** Chapter 2 derived the ELBO as a single, smooth objective function that increases monotonically during training (barring learning rate issues). Chapter 3 showed that the GAN minimax game has no such guarantee — the discriminator and generator can oscillate, diverge, or collapse. The ranking is equally clear: VAE $\gg$
**Axis 3: Latent Structure.** The VAE's KL regularization term $\mathrm{KL}(q(z|x) \| p(z))$
**Axis 4: Likelihood Estimation.** The ELBO provides a tractable lower bound on the log-likelihood $\log p(x)$
**Axis 5: Mode Coverage.** The VAE's reconstruction term encourages the model to assign probability mass to every training example, promoting full mode coverage (at the cost of blurriness between modes). The GAN generator, optimizing to fool the discriminator, may find it advantageous to specialize in a subset of modes — the phenomenon of mode collapse analyzed in Chapter 3.


**Axis 6: Inference Speed.** Both models are fast at generation time. The VAE decoder performs a single forward pass $z \to x$

---


## 4.2 The Fundamental Tension


The comparison in Section 4.1 reveals a striking pattern: every axis where GANs excel corresponds to an axis where VAEs struggle, and vice versa. This is not coincidence — it reflects a **fundamental tension** in generative modeling.


### The Quality-Stability Tradeoff


Consider what each model's training signal communicates:


- **VAE:** The ELBO tells the model "reconstruct each training example as well as possible while keeping the latent distribution close to the prior." This is a precise, stable instruction — but as analyzed in Chapter 2 (Section 2.8), the optimal $L_2$
- **GAN:** The discriminator tells the generator "your output must be indistinguishable from real data at every level of perceptual detail." This is a demanding, rich instruction — but it is delivered through an adversarial game whose dynamics are fundamentally unstable.


The tradeoff is structural: **richer training signals are harder to optimize**. The ELBO is smooth precisely because it asks less of the model. The adversarial objective produces sharper samples precisely because it asks more — but at the cost of optimization difficulty.


### Why This Is Not an Engineering Problem


One might hope that sufficient architectural innovation (better discriminators, spectral normalization, progressive growing) would eliminate the instability of GANs while preserving their quality. Indeed, the innovations reviewed in Chapter 3 have substantially improved GAN training. But the tension is mathematical, not merely practical:


- The GAN objective is a saddle-point problem. Gradient descent on saddle-point problems does not converge in general, even for bilinear games (the simplest case).


> **Cross-Disciplinary Connection: The Bias-Variance Tradeoff in Statistical Learning**


> The quality-stability tension in generative models mirrors the bias-variance tradeoff in supervised learning. A high-bias model (e.g., linear regression) is stable — it will produce similar predictions across different training sets — but systematically underfits complex patterns. A high-variance model (e.g., a deep decision tree) captures fine-grained structure but is sensitive to training noise. Just as the bias-variance tradeoff is not eliminated by choosing a "better" model class but rather managed through regularization and model selection, the quality-stability tension in generative models is not eliminated but managed — and ultimately, as we will see, reframed by the diffusion approach.


---


## 4.3 Mathematical Comparison of Training Objectives


We now make the comparison precise by examining the mathematical structure of each training objective.


### The VAE Objective: A Single Smooth Function


Chapter 2 derived the ELBO:


$\mathcal{L}_{\text{VAE}}(\theta, \phi; x) = \mathbb{E}_{q_\phi(z|x)}\left[\log p_\theta(x|z)\right] - \mathrm{KL}\left(q_\phi(z|x) \| p(z)\right)$
**VAE:** $x \xrightarrow{\text{enc}} z \xrightarrow{\text{dec}} \hat{x}$