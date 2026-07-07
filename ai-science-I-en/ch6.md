# Chapter 6: Building Deep Networks


> **Recommended Resources**


> - Andrej Karpathy, CS231n Lecture 6 — "Training Neural Networks, Part I" (initialization, batch normalization, activation functions in practice)
- fastai Practical Deep Learning, Lesson 1 — pragmatic walkthrough of modern training setup
- Andrew Ng, Coursera Deep Learning Specialization, Course 2 — hyperparameter tuning, regularization, optimization


---


> **Chapter Learning Objectives**


> By the end of this chapter you should be able to:


> 1. Select the appropriate output activation and loss function for regression, binary classification, multiclass classification, and multilabel tasks
2. Derive the softmax gradient and the combined softmax + cross-entropy gradient $\partial L / \partial z_j = p_j - y_j$
> Explain why zero initialization breaks symmetry and why random initialization is necessary
3. Derive the Xavier and He initialization variance formulas from variance propagation analysis
4. Distinguish parameters from hyperparameters and describe the role each plays in training


---


## 6.1 The Depth Advantage: Hierarchical Representation


Chapter 4 proved that nonlinearity is necessary for depth to add expressive power. Now we ask: how exactly does depth help, beyond the theoretical efficiency argument?


**Depth adds abstraction stages.** Each layer takes the previous layer's features as its "raw data" and extracts higher-level structure from them. The key property is **representation reuse**: a feature learned at layer 2 (say, an edge detector) is used by multiple neurons at layer 3, each combining it with other features in different ways. One basic component contributes to exponentially many compound patterns.


This compositionality matches the structure of natural data. Images are compositional: pixels form edges, edges form textures, textures form parts, parts form objects. Language is compositional: characters form morphemes, morphemes form words, words form phrases. A network that can learn hierarchically can exploit this structure efficiently.


**The exponential efficiency argument** (Chapter 4) can be quantified: for the class of functions computable by depth-$O(k)$

---


## 6.2 Output Layer Design


The output layer is the only part of a neural network that couples directly to the task. Hidden layers can be reused across tasks; the output layer cannot.


### Output Conventions by Task Type


| Task | Output activation | Loss function | Output interpretation |
|---|---|---|---|
| Regression | Linear (identity) | MSE |
| Binary classification | Sigmoid | Binary cross-entropy |
| Multiclass classification | Softmax | Cross-entropy |
| Multilabel classification | Element-wise sigmoid | Binary CE per label |


### Softmax: Full Derivation


For multiclass classification with $K$
$\text{softmax}(z_k) = \frac{e^{z_k}}{\sum_{j=1}^K e^{z_j}}, \qquad k = 1, \ldots, K$