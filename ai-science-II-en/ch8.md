# Chapter 8: Paper Close Read — GPT-3, Part 1: 175 Billion Parameters and In-Context Learning (Brown et al., 2020)


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. Distinguish among three evaluation paradigms — zero-shot, one-shot, and few-shot — and explain why few-shot in-context learning represents a fundamentally new capability that does not require gradient updates.
2. Describe GPT-3's architecture (175B parameters, 96 layers, 12,288 hidden dimension) and verify that the 117× parameter increase from GPT-2 XL comes primarily from increased width, not depth.
3. Formalize in-context learning as $\hat{y}_q = \arg\max_y P_\theta(y \mid \mathcal{P})$
Analyze GPT-3's evaluation across 42 tasks, identifying the pattern of which task types benefit most from few-shot examples and which still require fine-tuning.
4. Explain why GPT-3 was dramatically undertrained by Chinchilla standards and what this implies about the relationship between the model's demonstrated and potential capabilities.


---


## Recommended Resources


- [Yannic Kilcher: "GPT-3 Paper Explained" (50 min)](https://www.youtube.com/watch?v=SY5PvZrJhLE) — Comprehensive walkthrough of GPT-3's 175B parameters and in-context learning.
- [Lilian Weng: "GPT-3 and Beyond" (blog, ~20 min read)](https://lilianweng.github.io/) — Analysis of GPT-3's capabilities, limitations, and implications.


---


## 8.1 Historical Context: From Zero-Shot to Few-Shot


GPT-2 (Chapter 7) demonstrated that large language models can perform tasks in zero-shot mode — without any task-specific training. But GPT-2's zero-shot performance, while impressive as a proof of concept, remained well below supervised baselines on most tasks.


GPT-3 scaled from 1.5B to 175B parameters — a 117× increase — and discovered something qualitatively new: **in-context learning (ICL).** By placing a few examples of a task in the model's input prompt, GPT-3 could perform new tasks with dramatically improved accuracy — all without any gradient updates.


This was not merely a quantitative improvement. It represented a **paradigm shift** in how AI systems interact with tasks: from "train a model" to "write a prompt."


**The paper:** Brown, T., Mann, B., Ryder, N., et al. (2020). "Language Models are Few-Shot Learners." NeurIPS 2020.


Note the title shift from GPT-2: "Language Models are **Unsupervised Multitask** Learners" → "Language Models are **Few-Shot** Learners." The emphasis moves from "no supervision needed" to "a few examples suffice" — a more practical and more powerful claim.


---


## 8.2 The Central Question


At sufficient scale, can a language model learn new tasks from a few examples provided in its input context — without any parameter updates?


---


## 8.3 The Key Innovation: In-Context Learning Systematized


### Three Evaluation Paradigms


GPT-3 defined three evaluation modes, none of which involve gradient descent:


**Zero-shot:** Only a task description, no examples.


```
Translate English to French.
English: cheese
French:
```


**One-shot:** One input-output example.


```
Translate English to French.
English: sea otter => French: loutre de mer
English: cheese => French:
```


**Few-shot:** Multiple examples (typically 10–100, limited by context window).


```
Translate English to French.
English: sea otter => French: loutre de mer
English: peppermint => French: menthe poivrée
English: plush giraffes => French: girafes en peluche
English: cheese => French:
```


### What Makes ICL Fundamentally Different


The distinction between ICL and fine-tuning cannot be overstated:


| Dimension | Fine-Tuning | In-Context Learning |
|---|---|---|
| Parameter updates | Yes — gradient descent | **None** — parameters frozen |
| Where learning happens | Backpropagation | Forward pass |
| Requirements | Labeled dataset + GPU + time | A few examples in the prompt |
| Model state change | Permanent weight modification | No change whatsoever |
| Per-task cost | Hours to days | Milliseconds |
| Analogy | Going to school (changes your knowledge) | Reading instructions (uses existing knowledge) |


### Mathematical Formalization


Let the prompt be $\mathcal{P} = [\text{instruction}, (x_1, y_1), (x_2, y_2), \ldots, (x_k, y_k), x_q]$
$\hat{y}_q = \arg\max_{y} P_\theta(y \mid \mathcal{P})$
$N^* = \sqrt{\frac{3.15 \times 10^{23}}{120}} = \sqrt{2.625 \times 10^{21}} \approx 51.2 \times 10^9 \approx 51\text{B}$