# Chapter 4: From One Layer to Many


> **Recommended Resources**


> - 3Blue1Brown, *Neural Networks* series, Episode 1 — "But what is a neural network?" (visual walkthrough with digit classification)
- Andrej Karpathy, *"The spelled-out intro to neural networks and backpropagation: building micrograd"* — constructs MLP from scratch
- Michael Nielsen, *Neural Networks and Deep Learning*, Chapter 1 — free online textbook with detailed visual explanations


---


> **Chapter Learning Objectives**


> By the end of this chapter you should be able to:


> 1. State the perceptron model and its learning algorithm, and prove by contradiction that a single-layer perceptron cannot compute XOR
2. Prove that a network of $L$
> Define and differentiate sigmoid, tanh, ReLU, Leaky ReLU, and GELU — including their formulas, derivatives, and primary failure modes
3. Write out the MLP forward pass using unified notation and compute the parameter count of a given architecture
4. State the Universal Approximation Theorem and explain both its power and its fundamental limitations


---


## 4.1 The Perceptron: The First Learnable Neuron


### Rosenblatt's Model (1958)


Frank Rosenblatt at Cornell introduced the **perceptron** in 1958 — the first computational model that could *learn* from data. Its design was inspired by neuroscience: biological neurons receive electrical signals from other neurons and "fire" when the total input exceeds a threshold.


The mathematical definition is minimal:


$y = \text{sign}(\mathbf{w} \cdot \mathbf{x} + b) = \text{sign}\!\left(\sum_{i=1}^n w_i x_i + b\right)$