# Chapter 4: Architecture Taxonomy, Tokenization Deep Dive, and the Complete Language Model Framework


## Chapter Learning Objectives


By the end of this chapter, you will be able to:


1. Classify any Transformer-based model into one of three architecture families (encoder-only, decoder-only, encoder-decoder) by examining its attention mask pattern and training objective.
2. Execute the BPE tokenization algorithm by hand on a small corpus, tracking merge operations and vocabulary construction — and explain how byte-level BPE eliminates out-of-vocabulary tokens for any language.
3. Compare BPE, WordPiece, and SentencePiece by their merge criteria and explain why SentencePiece's language-agnostic design matters for multilingual models.
4. Explain why tokenization choices directly affect arithmetic performance, multilingual equity, and API cost, with specific examples.
5. Articulate the "density estimation" perspective on language modeling: any task expressible as a conditional distribution over text can, in principle, be solved by a sufficiently good language model.


---


## Recommended Resources


- [Andrej Karpathy: "Let's build GPT from scratch" (2 hrs)](https://www.youtube.com/watch?v=kCc8FmEb1nY) — Builds a GPT from first principles, including tokenization and the decoder-only architecture.
- [Hugging Face: "Summary of the Tokenizers" (blog, ~15 min read)](https://huggingface.co/docs/transformers/tokenizer_summary) — Practical comparison of BPE, WordPiece, and SentencePiece with code examples.


---


## 4.1 The Three Transformer Families


After BERT and GPT-1, the landscape of Transformer-based models split into three architectural families. Each family is defined by its **attention mask pattern** and **pretraining objective**, which together determine what the model can and cannot do.


### Encoder-Only (BERT Family)


**Attention pattern:** Fully bidirectional — no masking. Every token attends to every other token. The attention mask matrix is a full $n \times n$
$M_{\text{enc}} = \begin{pmatrix} 1 &#x26; 1 &#x26; \cdots &#x26; 1 \\ 1 &#x26; 1 &#x26; \cdots &#x26; 1 \\ \vdots &#x26; &#x26; \ddots &#x26; \vdots \\ 1 &#x26; 1 &#x26; \cdots &#x26; 1 \end{pmatrix}$