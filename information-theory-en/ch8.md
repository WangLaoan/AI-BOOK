# Chapter 8: KL Divergence and Cross-Entropy


We have spent seven chapters developing entropy as a measure of uncertainty: first for one variable, then for joint and conditional pairs, then for sources and channels. The logical next step is a measure of *distance* between distributions: a quantity that compares one distribution to another, telling us how different they are.


The natural candidate is **Kullback-Leibler divergence**, also called **relative entropy**. It is the most important non-symmetric divergence in mathematics and the central organizing concept of modern machine learning. Cross-entropy loss, the workhorse objective for training every modern classifier and language model, is essentially KL divergence in a particular form. Variational inference, reinforcement learning policy gradients, and the entire generative-modeling literature speak the language of KL.


This chapter introduces KL formally, proves Gibbs' inequality (KL is non-negative), develops cross-entropy and its identity with KL, proves Pinsker's inequality (KL bounds total variation), and establishes the data-processing inequality for KL. We close with the AI angle: cross-entropy minimization is maximum likelihood is, in a sense to be made precise, the only natural training objective for probabilistic models.


## 8.1 Definition and Properties


### Definition: Kullback-Leibler Divergence


For two probability distributions $p$
$D(p \| q) = \sum_x p(x) \log \frac{p(x)}{q(x)},$