# Chapter 1: Why Pretraining Changed Everything


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. Explain why NLP's "ImageNet moment" arrived six years after computer vision's and identify the specific technical barriers that delayed it.
2. Compare three pretraining objectives — Masked Language Modeling (MLM), autoregressive language modeling, and Next Sentence Prediction (NSP) — in terms of their conditioning direction, signal density, and suitability for downstream tasks.
3. Explain the connection between the language modeling objective and maximum likelihood estimation, showing that minimizing cross-entropy forces the model to learn syntax, semantics, and world knowledge.
4. Trace the evolution from Word2Vec (2013) through ELMo (2018) and ULMFiT (2018) to BERT/GPT (2018), identifying the specific limitation each step resolved.
5. Articulate why "predict the next token" is not a trivial task but a proxy objective that encodes the full statistical structure of natural language.


---


## Recommended Resources


- [3Blue1Brown: "But what is a GPT?" (27 min)](https://www.youtube.com/watch?v=wjZofJX0v4M) — Grant Sanderson's visual explanation of how GPT works, including pretraining and autoregressive generation.
- [Jay Alammar: "The Illustrated BERT, ELMo, and co." (blog, ~20 min read)](https://jalammar.github.io/illustrated-bert/) — Visual walkthrough of the pretraining paradigm from ELMo through BERT.


---


## 1.1 The Problem: Every Task from Scratch


Before 2018, the standard approach to any NLP task was to train a model from scratch on task-specific labeled data. Sentiment analysis required one model; named entity recognition required another; question answering required a third. These models shared almost nothing — each began with randomly initialized parameters and learned its own representations of language from its own (usually small) labeled dataset.


The inefficiency of this approach is obvious. Consider: if every time you wrote a new research paper, you had to start by learning calculus and statistics from scratch, academic productivity would collapse. Worse, many NLP tasks have extremely scarce labeled data — legal text classification, biomedical relation extraction, low-resource language processing — making it nearly impossible to train a good model from scratch.


**Transfer learning** broke this impasse. The core idea:


$\underbrace{\text{Massive unlabeled text}}_{\text{Pretraining}} \;\longrightarrow\; \underbrace{\text{Small labeled dataset}}_{\text{Fine-tuning}}$