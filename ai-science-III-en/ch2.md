# Chapter 2: Variational Autoencoders — Paper Close Read (Kingma &#x26; Welling, 2013)


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. Explain why the marginal likelihood $\int p_\theta(\mathbf{x}|\mathbf{z})p(\mathbf{z})d\mathbf{z}$
Derive the Evidence Lower Bound (ELBO) from three independent starting points: KL divergence decomposition, Jensen's inequality, and importance sampling.
2. Interpret the two terms of the ELBO (reconstruction loss and KL regularizer) and explain their competing roles during training.
3. Explain the reparameterization trick, derive the relevant partial derivatives, and articulate why it enables gradient-based optimization through a stochastic sampling step.
4. Compute the closed-form KL divergence between two multivariate Gaussians and specialize it to the VAE setting.
5. Describe the complete VAE architecture (encoder, sampling layer, decoder) and trace the flow of gradients during a single training step.


---


## Recommended Resources


- **Lilian Weng**: "From Autoencoder to Beta-VAE" (blog post, ~30 min read) — comprehensive walkthrough of VAE theory and extensions.
- **Arxiv Insights**: "Variational Autoencoders" (YouTube, 12 min) — excellent visual explanation of the reparameterization trick and latent space geometry.
- **Original paper**: Kingma, D. P. &#x26; Welling, M. (2013). "Auto-Encoding Variational Bayes." arXiv:1312.6114.


---


## 2.1 Historical Context and the Paper's Central Question


### The Generative Modeling Landscape in 2013


By late 2013, deep learning had already demonstrated remarkable success in *discriminative* tasks — image classification (Krizhevsky et al., 2012), speech recognition, and natural language processing. Yet the *generative* side of deep learning remained largely underdeveloped. Researchers wanted models that could:


- Learn the underlying data distribution $p(\mathbf{x})$
Generate new, realistic samples from that distribution.
- Learn meaningful latent representations without supervision.


The dominant approaches at the time had significant limitations:


- **Boltzmann Machines** required expensive MCMC sampling during training.
- **Deep Belief Networks** used layer-wise pretraining that did not scale gracefully.
- **Traditional autoencoders** could compress data but had no principled probabilistic interpretation — their latent spaces were irregular, making generation unreliable.


### The Intuition: Compression Through a Structured Bottleneck


Before diving into the mathematics, let us build the core intuition that Kingma and Welling formalized.


Imagine squeezing a high-dimensional image (say, 784 pixels of a handwritten digit) through a narrow bottleneck of just 20 numbers, and then reconstructing the image from those 20 numbers alone. A traditional autoencoder does exactly this — but there is no guarantee that the 20-dimensional space has any *structure*. Nearby points in latent space might decode to wildly different images; large regions might correspond to nothing meaningful at all.


The VAE's key insight is to *impose structure on the bottleneck*. Specifically:


1. **The encoder does not output a single point** in latent space. Instead, it outputs the parameters of a probability distribution (a mean $\boldsymbol{\mu}$
**A regularization term** encourages these distributions to stay close to a standard normal distribution $\mathcal{N}(\mathbf{0}, \mathbf{I})$
**The decoder** must reconstruct the input from a *sample* drawn from the encoder's distribution — not from a deterministic point.


The result is a latent space that is *continuous* (small movements produce small changes in decoded output), *complete* (every point decodes to something plausible), and *smooth* (interpolation between encoded points produces semantically meaningful transitions).


This is the physical intuition: **compressing and decompressing data through a bottleneck that forces the model to learn a smooth, structured latent space**. The mathematics that follows makes this intuition precise and trainable.


### The Paper's Central Question


> How can we efficiently train deep generative models with continuous latent variables when the marginal likelihood and the true posterior are both intractable?


This single question drives every innovation in the paper.


---


## 2.2 The Latent Variable Model


### The Generative Story


The VAE posits a simple generative process for data $\mathbf{x}$


The parameters $\theta$
### The Marginal Likelihood


To train this model via maximum likelihood, we need the marginal likelihood:


$p_\theta(\mathbf{x}) = \int p_\theta(\mathbf{x}|\mathbf{z})\, p(\mathbf{z})\, d\mathbf{z}$