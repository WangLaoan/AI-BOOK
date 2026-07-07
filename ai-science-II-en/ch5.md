# Chapter 5: Paper Close Read — Scaling Laws, Part 1: The Three-Dimensional Framework (Kaplan et al., 2020)


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. State the three power-law scaling relationships discovered by Kaplan et al. and interpret their exponents ($\alpha_N \approx 0.076$
Derive the compute-optimal allocation formula $N^*(C) \propto C^{\alpha_D/(\alpha_N + \alpha_D)}$
Explain why architectural hyperparameters (depth/width ratio, head count) have minimal effect on performance at fixed parameter count, and why this finding is surprising.
2. Construct a theoretical derivation linking Zipf-distributed feature importance to power-law scaling, showing that $\alpha = \gamma - 1$
Compute the predicted loss reduction from a given increase in model size or data, and interpret the result in terms of the investment required for a given capability improvement.


---


## Recommended Resources


- [Yannic Kilcher: "Scaling Laws for Neural Language Models" (40 min)](https://www.youtube.com/watch?v=W1JJYZDVfvY) — Detailed walkthrough of Kaplan et al.'s findings on neural scaling laws.
- [Lilian Weng: "Some Math behind Neural Scaling Laws" (blog, ~20 min read)](https://lilianweng.github.io/posts/2023-01-27-the-transformer-family-v2/) — Mathematical analysis of scaling laws and their implications.


---


## 5.1 Historical Context: From Alchemy to Chemistry


Before 2020, training a language model involved extensive hyperparameter search, intuition-driven decisions about model size and training duration, and a pervasive sense that deep learning was more art than science. How large should the model be? How much data should it train on? How long should training last? The answers came from trial and error — or, more often, from whatever compute budget was available.


Kaplan et al.'s paper tried to change this, pushing language model training from "alchemy" toward "chemistry" — finding **repeatable, predictable, quantitative laws** governing model performance.


**The paper:** Kaplan, J., McCandlish, S., Henighan, T., Brown, T.B., Chess, B., Child, R., Gray, S., Radford, A., Wu, J., &#x26; Amodei, D. (2020). "Scaling Laws for Neural Language Models." arXiv:2001.08361.


**The central contribution in one sentence:** Language model test loss follows a simple power law in model size, dataset size, and compute budget — and this relationship holds over seven orders of magnitude.


---


## 5.2 The Central Question


Does language model performance follow a predictable, quantifiable relationship with model size $N$

---


## 5.3 The Key Innovation: Six Core Findings


### Finding 1: Smooth Power Laws


The central empirical discovery: test loss $L$
$L(N) \approx \left(\frac{N_c}{N}\right)^{\alpha_N}, \quad \alpha_N \approx 0.076$
From $C = 6ND$
$C = 6N \times 20N = 120N^2$