# Chapter 4: Source Coding: Lossless Compression


In Chapter 3 we saw that long sequences from an i.i.d. source are concentrated on a typical set of about $2^{n H(X)}$
The central result is **Shannon's Source Coding Theorem**, which states that the entropy $H(X)$
The chapter ends with the most important AI connection in the book: language model perplexity is a compression rate, and modern large language models are world-class compressors of text. When GPT predicts your next sentence, it is, mathematically, performing source coding on the universe of plausible sentences.


## 4.1 Codes and Code Trees


We begin with the building blocks. A **source code** $C$
The **expected codeword length** is


$L(C) = \mathbb{E}[\ell(X)] = \sum_x p(x) \ell(x).$ (with the $\sqrt{n}$