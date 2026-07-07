# Chapter 3: Paper Close Read — GPT-1: Generative Pretraining (Radford et al., 2018)


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. Explain GPT-1's two-stage framework (unsupervised pretraining + supervised fine-tuning) and why the auxiliary language model loss during fine-tuning acts as a regularizer against catastrophic forgetting.
2. Describe how GPT-1 uses a decoder-only Transformer (without cross-attention) and explain why cross-attention is unnecessary for a pure language model.
3. Apply GPT-1's task-specific input transformations to convert classification, entailment, similarity, and multiple-choice tasks into a unified sequence format.
4. Interpret GPT-1's zero-shot performance curves during pretraining as evidence that language modeling implicitly learns task-relevant capabilities.
5. Compare BERT and GPT-1 on 2018 benchmarks and explain why GPT-1's short-term disadvantage masked a long-term architectural advantage.


---


## Recommended Resources


- [Jay Alammar: "The Illustrated GPT-2" (blog, ~25 min read)](https://jalammar.github.io/illustrated-gpt2/) — Visual guide to the GPT architecture and generation process (GPT-2 extends GPT-1's architecture with no fundamental changes).
- [Andrej Karpathy: "Let's build GPT from scratch" (2 hrs)](https://www.youtube.com/watch?v=kCc8FmEb1nY) — Builds a GPT from first principles in code, showing every architectural component.


---


## 3.1 Historical Context: The Other Path


GPT-1 and BERT were published within four months of each other in 2018 — GPT-1 in June (OpenAI), BERT in October (Google). Both addressed the same question: how to leverage unlabeled text to improve NLP. But they made opposite bets.


BERT bet on **bidirectionality**: the richest representations come from conditioning on both left and right context. The cost was that BERT could not generate text.


GPT-1 bet on **generativity**: the most powerful and general capability is generating text left-to-right, because any NLP task can be reformulated as text generation. The cost was that GPT-1 could only condition on left context, producing theoretically less informative representations for understanding tasks.


In 2018, BERT's bet appeared correct — it dominated benchmarks. But GPT-1 contained a seed that would grow over the next five years into the dominant paradigm in AI. This chapter reads the paper that planted that seed.


**The paper:** Radford, A., Narasimhan, K., Salimans, T., &#x26; Sutskever, I. (2018). "Improving Language Understanding by Generative Pre-Training." OpenAI.


---


## 3.2 The Central Question


Can a Transformer decoder, pretrained as an autoregressive language model on unlabeled text, learn representations that transfer effectively to diverse downstream NLP tasks through fine-tuning?


This question was less obvious than it sounds. In 2018, the prevailing view was that left-to-right language models were too "limited" for understanding tasks — they could only see half the context at any given position. GPT-1 challenged this view by showing that, with the right architecture and fine-tuning methodology, autoregressive pretraining produces representations competitive with (though not yet surpassing) bidirectional approaches.


---


## 3.3 The Key Innovation: A Two-Stage Framework


### Stage 1: Unsupervised Pretraining


GPT-1 trains a standard autoregressive language model on a large corpus of unlabeled text. Given a sequence of tokens $\{u_1, u_2, \ldots, u_n\}$
$\mathcal{L}_1(\mathcal{U}) = \sum_{i} \log P(u_i \mid u_{i-k}, \ldots, u_{i-1}; \Theta)$← PreviousPaper Close Read — BERT: Bidirectional Pretraining (Devlin et al., 2018)Next →Architecture Taxonomy, Tokenization Deep Dive, and the Complete Language Model Framework•*GPT-1 lost to BERT on every 2018 benchmark, yet its architecture dominates today — what does that tell us about how to evaluate research at the time it comes out?

Download FreeSocratopia · No reading required · No language barrier