# Chapter 3: Generative Adversarial Networks — Paper Close Read (Goodfellow et al., 2014)


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. Derive the optimal discriminator $D^*(x)$
Prove that training the GAN generator under the optimal discriminator is equivalent to minimizing the Jensen-Shannon divergence between real and generated distributions.
2. Explain why GANs represent an "implicit density" approach and contrast this with the explicit density models (VAEs) studied in Chapter 2.
3. Analyze the three principal training pathologies — mode collapse, vanishing gradients, and oscillation — and articulate their mathematical origins.
4. Derive the Wasserstein distance formulation via Kantorovich-Rubinstein duality and explain why it resolves the vanishing gradient problem.
5. Connect the GAN minimax game to Nash equilibrium concepts and density ratio estimation in statistics.


---


## Recommended Resources


- Yannic Kilcher: "Generative Adversarial Networks (paper explained)" (YouTube, ~25 min)
- Lilian Weng: "From GAN to WGAN" (blog, ~30 min read)
- Original paper: Goodfellow, I.J. et al. (2014). "Generative Adversarial Nets." *NeurIPS 2014*.


---


## 3.1 Historical Context


By 2014, deep generative modeling was dominated by two paradigms: directed graphical models with intractable posteriors (addressed by VAEs, as we saw in Chapter 2) and undirected models like Boltzmann machines that required expensive MCMC sampling. Both approaches demanded explicit computation of likelihood or its bounds.


Ian Goodfellow, in a now-legendary conversation at a Montreal bar, proposed a radically different idea: what if we could train a generative model without ever computing a likelihood? What if, instead of deriving tractable density functions, we simply trained a neural network to produce samples that a second network could not distinguish from real data?


The result — published as "Generative Adversarial Nets" at NeurIPS 2014 — introduced a framework that would reshape the field. GANs did not optimize a likelihood. They did not require variational bounds. They did not need MCMC. They only needed a game.


## 3.2 The Paper's Central Question


Chapter 2 derived the ELBO as a lower bound on log-likelihood. GANs take a radically different approach: **can we train a generative model by defining an adversarial game rather than maximizing likelihood?**


The key insight is that evaluating sample quality does not require knowing the density. A human art expert can identify a forgery without knowing the probability distribution over all possible paintings. The GAN paper formalizes this intuition: replace the human expert with a learned discriminator, and replace the forger with a learned generator.


## 3.3 The Implicit Density Approach


### Intuition: The Forger and the Critic


Imagine an art forger and a museum curator locked in escalating competition. The forger produces counterfeits; the curator identifies them. Each time the curator catches a fake, the forger studies what went wrong and improves. Each time the forger slips a fake past the curator, the curator sharpens her detection criteria. Over many rounds, both become extraordinarily skilled — and the forger's output converges toward indistinguishability from genuine masterworks.


This is the GAN paradigm. The **generator** $G$
### The Mathematical Framework


The generator $G: \mathbb{R}^k \to \mathbb{R}^n$
The generator **implicitly** defines a distribution $p_g$
This is the fundamental contrast with Chapter 2's VAE:


|  | VAE (Chapter 2) | GAN (this chapter) |
|---|---|---|
| Density |
| Training signal | ELBO (lower bound on log-likelihood) | Adversarial loss from discriminator |
| Sample quality | Often blurry (due to MSE reconstruction) | Sharp, realistic |
| Mode coverage | Good (likelihood penalizes missing modes) | Prone to mode collapse |


The discriminator $D: \mathbb{R}^n \to [0, 1]$
## 3.4 The Minimax Game


The GAN training objective is a **minimax problem**:


$\min_G \max_D \; V(D, G) = \mathbb{E}_{x \sim p_{\text{data}}(x)}[\log D(x)] + \mathbb{E}_{z \sim p_z(z)}[\log(1 - D(G(z)))]$