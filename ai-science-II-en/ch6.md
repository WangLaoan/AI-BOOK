# Chapter 6: Paper Close Read — Scaling Laws, Part 2: The Chinchilla Correction (Hoffmann et al., 2022)


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. State the Chinchilla finding that overturned Kaplan's compute-optimal allocation: parameters and data should scale equally ($N^* \propto C^{0.5}$
Describe the three independent estimation methods used by Hoffmann et al. and explain why methodological triangulation strengthens the conclusion.
2. Identify the specific methodological flaw in Kaplan et al.'s analysis (failure to adjust learning rate schedules for different training durations) and explain how it biased their compute-optimal allocation toward larger models.
3. Compute the Chinchilla-optimal model size and data quantity for a given compute budget and compare it to the Kaplan-optimal allocation.
4. Evaluate the practical impact of the Chinchilla correction by comparing Chinchilla (70B, 1.4T tokens) against Gopher (280B, 300B tokens) at the same compute budget.


---


## Recommended Resources


- [Yannic Kilcher: "Chinchilla Paper Explained" (35 min)](https://www.youtube.com/watch?v=bmeF9XYm7yQ) — Detailed walkthrough of the Chinchilla paper and its correction of Kaplan et al.'s scaling advice.
- [Lilian Weng: "Large Language Model Training" (blog)](https://lilianweng.github.io/) — Analysis of compute-optimal training strategies including the Chinchilla findings.


---


## 6.1 Historical Context: The Undertrained Giants


By 2022, the Kaplan scaling laws (Chapter 5) had guided the design of several landmark models:


| Model |
|---|
| GPT-3 (2020) | 175B | 300B | 1.7 |
| Gopher (2021) | 280B | 300B | 1.1 |
| MT-NLG (2021) | 530B | 270B | 0.5 |


Notice the $D/N$
Kaplan's scaling advice ($N^* \propto C^{0.73}$
**The paper:** Hoffmann, J., Borgeaud, S., Mensch, A., et al. (2022). "Training Compute-Optimal Large Language Models." arXiv:2203.15556.


---


## 6.2 The Central Question


For a given compute budget $C$
This is the same question Kaplan et al. asked in Chapter 5 — but Hoffmann et al. answered it differently, using more careful methodology and more extensive experiments.


---


## 6.3 The Key Innovation: Three Independent Estimation Methods


The Chinchilla paper's methodology is exemplary. Rather than relying on a single fitting approach, Hoffmann et al. used three independent methods — each with different assumptions and potential biases — and showed they converge on the same answer. This **methodological triangulation** dramatically increases confidence in the result.


### Method 1: Fixed Model Size, Varying Training Duration


For each fixed model size (from 70M to 16B parameters), train with different numbers of tokens and plot $L$
### Method 2: Fixed Compute, Varying Model Size


For each fixed FLOP budget (from $6 \times 10^{18}$
### Method 3: Parametric Fitting


Assume the loss function has the form:


$L(N, D) = E + \frac{A}{N^{\alpha}} + \frac{B}{D^{\beta}}$