# Chapter 1: The Three Families of Generative Models


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. State the generative modeling problem precisely, distinguishing it from discriminative modeling in terms of what is learned and what can be done with it.
2. Explain why learning $p_{data}(x)$
Classify any generative model into one of three families — explicit density, implicit density, or score-based — and articulate the defining mathematical commitment of each.
3. Describe the geometric intuition behind VAE (bidirectional mapping through a bottleneck), GAN (unidirectional mapping with adversarial feedback), and diffusion (iterative refinement from noise).
4. Trace the historical timeline of generative modeling from 2013 to 2024 and identify the key inflection points.
5. Apply the comparison framework (sample quality, diversity, training stability, inference speed, density estimation) that will accumulate through Parts I and II.


---


## Recommended Resources


- **Lilian Weng**, "From Autoencoder to Beta-VAE" and "What are Diffusion Models?" (lilianweng.github.io, ~30 min each) — mathematically precise blog posts covering VAE and diffusion fundamentals
- **Yannic Kilcher**, "Generative Adversarial Networks" paper explanation (YouTube, ~25 min) — intuitive walkthrough of the original GAN paper
- **Arxiv Insights**, "Generative Models" (YouTube, ~15 min) — visual overview of VAE, GAN, Flow, and Diffusion paradigms
- **Hugging Face**, Diffusion Models Course, Unit 1: Introduction (huggingface.co, ~20 min) — hands-on introduction to the generative modeling landscape


---


## 1.1 Discriminative vs. Generative Models


In the preceding two volumes, we studied models that overwhelmingly belong to the **discriminative** family: given an input $x$
**Generative models** pursue a more ambitious goal: they model the full data distribution $P(x)$
- **Generate** new samples by drawing from the learned distribution.
- **Classify** by applying Bayes' theorem: $P(y \mid x) \propto P(x \mid y) P(y)$
**Detect anomalies** by identifying inputs where $P(x)$
**Impute** missing data by conditioning on observed dimensions.


The distinction can be stated precisely:


|  | Learns | Capabilities | Analogy |
|---|---|---|---|
| **Discriminative** | $P(y \mid x)$
Classification, regression | A boundary between classes |
| **Generative** | $P(x)$
Sampling, density estimation, classification, imputation | A complete model of how data arises |


> **Cross-Disciplinary Connection**


> *Econometrics*: The discriminative/generative distinction maps onto **reduced-form** vs. **structural** models. A reduced-form model (e.g., instrumental variables regression) directly estimates causal effects $\partial y / \partial x$
> *Cognitive neuroscience*: The brain is widely theorized to maintain generative models of its environment under the **predictive coding** framework (Rao &#x26; Ballard, 1999; Friston, 2010). Perception is understood not as passive classification but as active inference: the brain generates predictions of sensory input top-down, compares them to actual input, and updates its internal model based on prediction errors. This is structurally identical to the encoder-decoder architecture we will encounter in VAEs.


The autoregressive generation paradigm from Vol II — GPT's next-token prediction — is one answer to the generation problem. Given a sequence $x = (x_1, x_2, \ldots, x_n)$
$P(x) = \prod_{i=1}^{n} P(x_i \mid x_1, \ldots, x_{i-1})$