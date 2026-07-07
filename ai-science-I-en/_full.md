# Chapter 1: The AI Landscape and the Learning Paradigm


> **Series Context**


> This is the first chapter of *AI Science I: Neural Networks and the Transformer*, the first volume of a three-volume series. Volume I builds the mathematical foundations of modern AI, arriving at the Transformer — the architecture that underlies every major AI system of the current era. Volume II, *Large Language Models and Alignment*, takes the Transformer and asks what happens when you pretrain it at scale and fine-tune it on human preferences. Volume III, *Generative Models and the Frontier*, extends the framework to generation, multimodality, and frontier systems: diffusion models, vision-language models, and AI agents. A reader who completes all three volumes will have a mathematically complete picture of modern AI, sufficient to read any primary paper as a peer.


> The series is organized around a single question, posed here and answered only in Chapter 24: **why does the Transformer look the way it does?** Every component of that architecture — scaled dot-product attention, multi-head attention, positional encoding, residual connections, layer normalization, the feed-forward sublayer — is the solution to a specific problem. This chapter introduces the framework within which those problems and solutions will be understood.


---


> **Recommended Resources**


> *3Blue1Brown — "But what is a neural network?" (YouTube, ~19 min)*
> Grant Sanderson's animated introduction visualizes what it means for a neural network to "recognize" something, using handwritten digit classification as the running example. Watch this before reading Section 1.3 to build spatial intuition for what the mathematical machinery of Sections 1.1–1.2 is ultimately trying to accomplish.


> *Andrej Karpathy — "The spelled-out intro to neural networks and backpropagation: building micrograd" (YouTube, ~2.5 hrs)*
> Karpathy constructs a miniature automatic differentiation library from scratch in Python, deriving every gradient by hand. This is the practical complement to the theoretical treatment in Chapters 3–5. The first 30 minutes are appropriate alongside Chapter 1; the full video becomes relevant by Chapter 5.


---


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> - Explain the AI ⊃ ML ⊃ DL ⊃ LLM hierarchy and why each layer inherits the mathematical tools of the layer below it.
- Describe the three paradigms of AI (symbolic, connectionist, statistical) — what each paradigm believes, what it achieves, and where it fails.
- State the three-element framework (hypothesis space, loss function, optimization algorithm) that organizes the entire field and apply it to classify any learning algorithm.
- Explain the paradigm shift from "writing rules" to "learning from data," and identify the specific conditions under which this shift became feasible.
- Situate this volume within the three-volume series and articulate the central question that the series progressively answers.


---


## 1.1 The Nested Hierarchy: AI ⊃ ML ⊃ DL ⊃ LLM


The field of artificial intelligence is not a single discipline. It is a set of nested research programs, each inheriting and extending the methods of its predecessor:


$\text{AI} \supset \text{ML} \supset \text{DL} \supset \text{LLM}$Next →From Estimation to Learning•*The three-element framework — hypothesis space, loss function, optimizer — will show up in every chapter from here on. Want to walk through a simple example together to lock it in?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: From Estimation to Learning


> **Recommended Resources**


> - 3Blue1Brown, *Neural Networks* series, Episode 1 — "But what is a neural network?" (visual intuition for hypothesis spaces and loss surfaces)
- Andrej Karpathy, *"The spelled-out intro to neural networks and backpropagation"* — builds the three-element framework by hand
- Stanford CS229, Lecture 1 — Andrew Ng's formalization of supervised learning (hypothesis, loss, optimizer triad)


---


> **Chapter Learning Objectives**


> By the end of this chapter you should be able to:


> 1. Articulate the three-element framework — hypothesis space, loss function, optimizer — and explain why each element is independently necessary
2. Derive the bias-variance decomposition from first principles and identify which model choices control each term
3. Prove the equivalence between minimizing mean squared error and maximizing a Gaussian likelihood
4. Explain regularization as a prior probability in a Bayesian framework
5. Distinguish *prediction* (minimizing expected loss) from *statistical inference* (recovering causal structure)


---


## 2.1 The Three-Element Framework


Every supervised learning problem, regardless of domain or architecture, is an instance of the same abstract structure. Before a single number is computed, you must specify three things:


1. **Hypothesis space** $\mathcal{H}$
2. **Loss function** $\mathcal{L}$
3. **Optimizer**: an algorithm that searches $\mathcal{H}$


The framework is deliberately minimal. It says nothing about what $\mathcal{H}$
### Why Each Element Is Necessary


Remove the hypothesis space and you have no notion of what "a model" is — the optimizer has no space to search.


Remove the loss function and you have no signal — the optimizer cannot tell whether one hypothesis is better than another.


Remove the optimizer and the hypothesis space and loss function together define the problem but provide no procedure for solving it.


This tripartite structure also tells you where to intervene when a model fails:


- **Underfitting** (the model cannot represent the true relationship) → expand the hypothesis space, or choose a richer function class
- **Overfitting** (the model fits training noise) → constrain the hypothesis space, add regularization, or collect more data
- **Optimization failure** (the model converges to a bad local minimum) → change the optimizer or its hyperparameters


The rest of this chapter makes the first two elements — hypothesis space and loss — mathematically precise. Optimization has its own chapter (Chapter 3).


---


## 2.2 What Are We Actually Minimizing?


In supervised learning the true signal comes from an unknown joint distribution $p(x, y)$
**Expected risk** (the quantity we actually care about):


$R(f) = \mathbb{E}_{(x,y) \sim p}[\mathcal{L}(f(x), y)]$

---

# Chapter 3: Gradient Descent from First Principles


> **Recommended Resources**


> - 3Blue1Brown, *Neural Networks* series, Episode 2 — "Gradient descent, how neural networks learn" (geometric intuition for optimization)
- Andrej Karpathy, *"micrograd"* walkthrough — building a scalar autograd engine from scratch
- Sebastian Ruder, *"An overview of gradient descent optimization algorithms"* — comprehensive survey with visual comparisons


---


> **Chapter Learning Objectives**


> By the end of this chapter you should be able to:


> 1. Explain why closed-form solutions fail for deep networks and why iterative optimization is necessary
2. Derive and compare batch gradient descent, stochastic gradient descent, and mini-batch SGD — including the unbiasedness proof for SGD
3. Describe learning rate schedules (step decay, cosine annealing, warmup) and explain the purpose of each
4. Derive the Momentum update rule as an exponentially weighted moving average and show analytically why it suppresses oscillations while accelerating consistent directions
5. Derive the Adam optimizer from first principles, including the bias-correction argument, and explain what each component contributes


---


## 3.1 Why Iterative Optimization Is Necessary


Some learning problems admit closed-form solutions. For a linear model $f(\mathbf{x}) = \mathbf{w}^\top \mathbf{x} + b$
$\hat{\mathbf{w}} = (\mathbf{X}^\top \mathbf{X})^{-1} \mathbf{X}^\top \mathbf{y}$
**Numerical methods for differential equations** (Runge-Kutta, Adams-Bashforth) face exactly the same stability-accuracy tradeoff as gradient descent: large step sizes are fast but unstable; small step sizes are accurate but slow. The condition $\eta \leq 2/L$

---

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

---

# Chapter 5: Backpropagation: The Engine of Deep Learning


> **Recommended Resources**


> - 3Blue1Brown, *Neural Networks* series, Episodes 3–4 — "What is backpropagation really doing?" and "Backpropagation calculus" (geometric and algebraic walkthrough)
- Andrej Karpathy, *"micrograd"* — 25-line implementation of backpropagation in Python; watching him build it reveals the computational graph mechanism
- Andrej Karpathy, CS231n Lecture 4 — "Backpropagation and Neural Networks" (Stanford open courseware, covers the material in this chapter in full detail)


---


> **Chapter Learning Objectives**


> By the end of this chapter you should be able to:


> 1. Apply the univariate and multivariate chain rules to composite functions
2. Construct a computational graph for a given expression and identify forward and backward operations at each node
3. Perform a complete backpropagation calculation on the 2→3→1 network introduced in Chapter 4, deriving gradients for all 13 parameters
4. Explain the Dead ReLU problem in terms of gradient blocking at the activation node


---


## 5.1 The Chain Rule


Backpropagation is entirely an application of the chain rule from calculus. Before working through neural networks, we establish the tool precisely.


### Univariate Chain Rule


If $y = f(u)$
$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} = f'(g(x)) \cdot g'(x)$0.1−0.20.3

---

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

---

# Chapter 7: The Challenge of Depth — Stabilizing Training


> **Chapter Learning Objectives**


By the end of this chapter, you will be able to:


1. Derive the matrix product structure of gradient flow through deep networks and explain why exponential decay or explosion is inevitable without intervention.
2. State the precise conditions under which gradients vanish or explode, using spectral radius analysis.
3. Derive the Batch Normalization forward pass from first principles and distinguish its behavior in training vs. inference mode.
4. Explain why Batch Normalization solves the internal covariate shift problem and compute its gradient contribution in backpropagation.
5. Derive the Dropout regularization mechanism and interpret it as implicit ensemble averaging.
6. Apply the bias-variance diagnostic framework to identify overfitting vs. underfitting from train/validation loss curves.
7. Compare early stopping, weight decay, and dropout as regularization strategies, explaining the mathematical mechanism of each.


---


## 7.1 The Fundamental Instability of Deep Networks


### 7.1.1 Revisiting the Gradient Recursion


Chapter 5 established the general delta recursion for backpropagation:


$\boldsymbol{\delta}^{(l)} = \left[(\mathbf{W}^{(l+1)})^\top \boldsymbol{\delta}^{(l+1)}\right] \odot \sigma'^{(l)}(\mathbf{z}^{(l)})$k=1∏L−1ρ(Jk)

---

# Chapter 8: Convolutional Neural Networks


> **Chapter Learning Objectives**


By the end of this chapter, you will be able to:


1. Define the 1D and 2D discrete convolution operations mathematically and perform hand calculations for small examples.
2. State the output size formula for a convolution with given input size, kernel size, stride, and padding.
3. Explain the three inductive biases of CNNs — local connectivity, parameter sharing, and translation equivariance — and prove the equivariance property.
4. Compute the parameter count for a multi-channel convolutional layer and compare it to the equivalent fully connected layer.
5. Explain what $1\times1$
Describe the feature hierarchy learned by CNN layers and connect it to the universal approximation perspective.
6. Trace the design evolution from LeNet-5 through AlexNet and VGGNet, identifying the engineering insight in each.
7. Explain the degradation problem that motivates residual connections (bridge to Chapter 9).


---


## 8.1 The Mathematical Foundations of Convolution


### 8.1.1 One-Dimensional Discrete Convolution


In signal processing, the discrete convolution of two sequences $f$
$(f * g)[n] = \sum_{k=-\infty}^{\infty} f[k] \cdot g[n - k]$

---

# Chapter 9: Paper Close Read — Deep Residual Learning (He et al., 2015)


> **Chapter Learning Objectives**


By the end of this chapter, you will be able to:


1. State the degradation problem precisely: why deeper networks produce higher training loss than shallower networks, independently of overfitting.
2. Explain the residual learning hypothesis: why learning $\mathcal{F}(\mathbf{x}) = \mathcal{H}(\mathbf{x}) - \mathbf{x}$
Prove that residual connections provide a direct gradient path that bypasses the vanishing gradient problem.
3. Compute the parameter count for both basic and bottleneck residual blocks.
4. Read the original ResNet architecture table and trace a forward pass through ResNet-50.
5. Identify the three key experimental results in He et al. (2015) and explain what each proves.
6. Explain how residual connections influenced the design of the Transformer architecture.


---


## 9.1 Reading a Research Paper


This chapter takes a different format from the preceding chapters: rather than introducing a technique through worked examples before citing its origin, we will **read the source paper directly** — He, Zhang, Ren, and Sun, "Deep Residual Learning for Image Recognition," CVPR 2015 (arXiv:1512.03385).


The goal is to develop a skill that will serve you throughout this text and beyond: extracting the core mathematical contribution from a paper, separating it from the surrounding experiments and claims, and connecting it to the foundations built in earlier chapters.


**Reading protocol**: For each section of the paper, we will identify:


1. The precise claim being made
2. The mathematical argument (or the gap where one is absent)
3. How it connects to material we have already established
4. What the experiments do and do not prove


---


## 9.2 The Problem: Degradation


### 9.2.1 The Empirical Observation


He et al. begin with an empirical observation that violated the expectations of the field. The standard intuition in 2015 was: deeper networks should perform better, since shallower networks are a special case of deeper ones (extra layers could learn the identity function).


What they found instead:


> "With the network depth increasing, accuracy gets saturated (which might be unsurprising) and then degrades rapidly. Unexpectedly, such degradation is not caused by overfitting, and adding more layers to a suitably deep model leads to higher training error, as reported in [11, 42] and thoroughly verified by our experiments."


**Figure 1 of the paper** (which we describe verbally): On CIFAR-10, a 56-layer plain network achieves higher training error than a 20-layer plain network. Both converge — they are not failing to train — but the deeper one is stuck at a worse solution. Since we are looking at training error, not test error, this is definitively not overfitting.


### 9.2.2 Why This Shouldn't Happen (But Does)


The theoretical counterargument is simple: a 56-layer network should be able to do at least as well as a 20-layer network, because it can always set the extra 36 layers to implement the identity function $\mathbf{x} \mapsto \mathbf{x}$
The problem is that gradient descent does not automatically find this solution. A randomly initialized residual-free layer $\mathbf{y} = \text{ReLU}(\mathbf{W}\mathbf{x} + \mathbf{b})$
He et al. propose a structural fix that makes identity the **default**, with departure from identity requiring explicit learning.


---


## 9.3 The Solution: Residual Learning


### 9.3.1 Reformulating the Learning Problem


**Definition** (from the paper): Let $\mathcal{H}(\mathbf{x})$
$\mathcal{F}(\mathbf{x}) := \mathcal{H}(\mathbf{x}) - \mathbf{x}$← PreviousConvolutional Neural NetworksNext →The Sequence Modeling Problem and Recurrent Neural Networks•*The residual connection you just studied reappears as a first-class component in the Transformer architecture, Chapters 21 through 24. That thread will tie the whole book together when we get there.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 10: The Sequence Modeling Problem and Recurrent Neural Networks


> **Chapter Learning Objectives**


By the end of this chapter, you will be able to:


1. State precisely why feedforward networks are insufficient for sequence data, and identify the three structural properties that a sequence model must have.
2. Write the RNN hidden state update equation and explain what each term represents.
3. Trace a complete RNN forward pass through a 3-step numerical example, computing all intermediate values.
4. Identify the four major task architectures (many-to-one, one-to-many, many-to-many equal-length, many-to-many variable-length) and give one example application of each.
5. Describe the BPTT algorithm and explain why it is simply backpropagation applied to an unrolled network.
6. Explain why the hidden state is an information bottleneck, and connect this to the concept of representation capacity.


---


## 10.1 Why Sequences Require a New Architecture


### 10.1.1 The Structural Mismatch


Every architecture we have studied — MLP, CNN, ResNet — processes a fixed-size input and produces a fixed-size output. An image is a tensor of shape $H \times W \times C$
Sequential data violates this assumption at the most basic level:


- A sentence in English might be 3 words or 300 words.
- A DNA sequence might be a thousand base pairs or a billion.
- An audio recording might be one second or three hours.


Beyond variable length, sequential data has a second structural property: **temporal dependencies**. In the sentence "The trophy did not fit in the suitcase because it was too large," the word "it" refers to "trophy" — a long-range dependency that requires the model to remember what was said eight tokens earlier. Bag-of-words models (which treat each word independently) cannot represent this.


### 10.1.2 Three Attempts with Feedforward Networks


**Attempt 1: Fixed sliding window.** Process the last $k$
Failure modes: (a) the window size $k$
**Attempt 2: Independent per-step processing.** Apply the same MLP independently to each $x_t$
Failure modes: total loss of sequential structure. "The cat sat on the mat" and "The mat sat on the cat" produce identical per-step embeddings. No model that ignores order can distinguish these.


**Attempt 3: Full concatenation.** Flatten the entire sequence $[x_1, \ldots, x_T] \in \mathbb{R}^{Td}$
Failure modes: (a) requires a fixed sequence length $T$
All three approaches share a fundamental deficiency: **no persistent memory**. The model processes each input without any representation of what it has seen before. For long sequences with complex dependencies, this is architecturally fatal.


### 10.1.3 What a Sequence Model Needs


The requirements, stated precisely:


1. **Variable-length input**: the model must accept sequences of any length without structural modification.


The **Recurrent Neural Network (RNN)** is the simplest architecture satisfying all three requirements.


> **Cross-Disciplinary Connection**


> **Control theory, signal processing, and computational neuroscience**: The requirement for a "running summary" is structurally identical to the state variable in a dynamical system. In **control theory**, the state $\mathbf{x}_t$


---


## 10.2 The RNN: Core Mathematics


### 10.2.1 The Hidden State Update Equation


The RNN maintains a **hidden state** $\mathbf{h}_t \in \mathbb{R}^n$
$\boxed{\mathbf{h}_t = f(\mathbf{W}_h \mathbf{h}_{t-1} + \mathbf{W}_x \mathbf{x}_t + \mathbf{b}_h)}$

---

# Chapter 11: Vanishing Gradients, Gating, and the LSTM Solution


> **Chapter Learning Objectives**


By the end of this chapter, you will be able to:


1. Derive the complete BPTT gradient formula for a vanilla RNN and identify the matrix product that causes instability.
2. Apply the spectral radius analysis to determine when RNN gradients vanish or explode.
3. Compute the "gradient half-life" of an RNN given its weight matrix and activation function.
4. State the core idea of gating: why an additive rather than multiplicative state update prevents exponential gradient decay.
5. Write down the four LSTM equations and identify what each gate controls.
6. Prove that the cell state gradient $\partial c_t / \partial c_{t-1} = f_t$
Describe the GRU as a simplified LSTM with two gates and state when each is preferred.


---


## 11.1 The Gradient Instability of Vanilla RNNs


### 11.1.1 Setting Up the Analysis


Consider a many-to-one RNN: input sequence $(x_1, \ldots, x_T)$
Because $\mathbf{W}_h$
$\frac{\partial L}{\partial \mathbf{W}_h} = \sum_{t=1}^{T} \boldsymbol{\delta}_t \mathbf{h}_{t-1}^\top$

---

# Chapter 12: Paper Close Read — Long Short-Term Memory (Hochreiter &#x26; Schmidhuber, 1997)


> **Chapter Learning Objectives**


By the end of this chapter, you will be able to:


1. Describe the intellectual context of the LSTM paper: why RNNs were nearly abandoned in 1997 and what problem the paper set out to solve.
2. State the constant error flow requirement precisely and derive why additive self-connections satisfy it.
3. Reconstruct the derivation of the cell state update from first principles.
4. Trace the historical evolution: original 1997 LSTM (no forget gate) → Gers et al. (2000) with forget gate → modern LSTM.
5. Apply the gradient analysis from Chapter 11 to the LSTM cell, quantifying the improvement in gradient retention over a vanilla RNN.
6. Compare LSTM and GRU across five dimensions: state variables, gate count, parameter count, coupled vs. independent control, and expressive power.
7. Identify the three residual limitations of gated RNNs and explain which each motivates.


---


## 12.1 Historical Context: The Second Winter


### 12.1.1 The State of Sequence Modeling in 1997


Long Short-Term Memory (Hochreiter &#x26; Schmidhuber, 1997) was published in *Neural Computation* at one of the lowest points in the history of neural networks. The community had absorbed two years earlier (Bengio et al., 1994) the formal proof that gradient-based learning was fundamentally unable to capture long-range temporal dependencies in standard RNNs. The response was largely abandonment: by 1997, support vector machines, hidden Markov models, and other non-gradient-based methods dominated sequence modeling research.


Hochreiter and Schmidhuber's paper was, at the time, almost entirely ignored. Hochreiter had analyzed the vanishing gradient problem in his 1991 diploma thesis — five years before the paper. The paper would wait a decade for wide recognition, rediscovered when deep learning began producing record-breaking results on tasks like speech recognition (2011) and machine translation (2013–2014) that depended critically on LSTM-based architectures.


The paper is 42 pages long. Its contribution is not the empirical results (which, by today's standards, are small-scale) but its **precise mathematical diagnosis** of what fails and **rigorous construction** of an architecture that, by design, does not fail.


### 12.1.2 The Paper's Central Question


The opening of the paper is explicit:


> "Recurrent networks or 'simple recurrent networks' suffer from fundamental difficulties with learning to bridge long time lags. Theoretical analysis revealed two problems: (1) the exploding gradient problem and (2) the vanishing gradient problem."


The central question: **Is it possible to design a recurrent architecture that provably avoids the vanishing gradient problem — not as an approximation or with particular initialization, but structurally, by construction?**


The answer is yes, and the construction is the LSTM.


---


## 12.2 The Constant Error Flow Analysis


### 12.2.1 The Requirement


Chapter 11 derived that the gradient product for a vanilla RNN is:


$\frac{\partial h_T}{\partial h_k} = \prod_{t=k+1}^{T} \mathbf{D}_t \mathbf{W}_h$

---

# Chapter 13: The Representational Problem — From One-Hot to Distributed Semantics


## 13.1 Why Sequences Alone Are Not Enough


The previous three chapters developed powerful machinery for processing sequential data. RNNs can in principle maintain arbitrary state across time steps; LSTMs solved the gradient problem that prevented learning long-range dependencies. Yet all of this temporal reasoning rests on a foundation we have so far taken for granted: the input representation itself.


Consider the word *equity*. How should a neural network represent it as input? The simplest answer is: assign each word in the vocabulary a unique integer index, then convert that index to a vector using one-hot encoding. If the vocabulary has $V = 50{,}000$
This representation is *correct* in the narrow sense that it uniquely identifies the word. But it is catastrophically uninformative. Two synonyms — *equity* and *stock* — are represented by vectors that are perfectly orthogonal:


$\langle \mathbf{v}_{\text{equity}}, \mathbf{v}_{\text{stock}} \rangle = 0$

---

# Chapter 14: Paper Close Read — Word2Vec (Mikolov et al., 2013)


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Describe the CBOW and Skip-gram architectures, explain their prediction tasks, and articulate why Skip-gram performs better on rare words.
2. Identify the computational bottleneck in the full softmax and explain why it scales as O(V) per training example.
3. Derive the negative sampling objective from noise contrastive estimation and explain what matrix SGNS implicitly factorizes (Levy-Goldberg theorem).
4. Explain hierarchical softmax using a binary tree and prove that path probabilities sum to 1 via the identity σ(x) + σ(−x) = 1.
5. Compute the subsampling discard probability for a given word frequency and explain its effect on co-occurrence statistics.
6. Apply the five-section paper reading methodology to analyze the Word2Vec papers' contributions and limitations.


## 14.1 Reading Strategy


This chapter performs a close reading of two landmark papers:


1. **Mikolov, T., Chen, K., Corrado, G., &#x26; Dean, J. (2013).** *Efficient Estimation of Word Representations in Vector Space.* ICLR.
2. **Mikolov, T., Sutskever, I., Chen, K., Corrado, G., &#x26; Dean, J. (2013).** *Distributed Representations of Words and Phrases and their Compositionality.* NeurIPS.


The first paper introduced the CBOW and Skip-gram architectures. The second introduced negative sampling and demonstrated the analogy arithmetic at scale. Together they constitute the Word2Vec contribution that transformed NLP.


Our reading protocol follows the five-section structure introduced in Chapter 9: (1) What problem does the paper solve? (2) What is the key insight? (3) What is the mathematical formulation? (4) What experiments support the claims? (5) What did it leave unsolved?


---


## 14.2 What Problem Does Word2Vec Solve?


Chapter 13 established that co-occurrence matrices + PMI + SVD can produce semantically meaningful word representations. The Levy-Goldberg (2014) result — which we will derive in this chapter — later showed that Word2Vec is *implicitly* doing the same thing. So what was the actual problem Word2Vec solved?


**The answer is scale.**


LSA on a $V = 50{,}000$


With modern corpora containing billions of words and vocabularies of $10^5$
Word2Vec's key contribution was showing that high-quality word representations could be learned from raw text using a shallow neural network trained with gradient descent — *without ever materializing the full co-occurrence matrix*. Training on a billion-word corpus took minutes to hours on a single machine.


The **softmax bottleneck** remained: computing $P(w_j \mid w_i) \propto \exp(\mathbf{v}_{w_j}^\top \mathbf{v}_{w_i})$

---


## 14.3 The Two Architectures


Word2Vec introduces two architectures for learning word embeddings from context prediction.


### 14.3.1 Continuous Bag of Words (CBOW)


CBOW predicts the center word from its context:


$P(w_t \mid w_{t-k}, \ldots, w_{t-1}, w_{t+1}, \ldots, w_{t+k})$

---

# Chapter 15: Paper Close Read — GloVe (Pennington, Socher &#x26; Manning, 2014)


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Explain why co-occurrence probability ratios $P_{ik}/P_{jk}$
> Reproduce the six-step GloVe derivation from the ratio observation to the weighted least squares objective.
2. Prove that the exponential function is the unique continuous group homomorphism from $(\mathbb{R},+)$
> Explain the role of bias terms in restoring word-context symmetry and absorbing marginal frequency information.
3. Analyze the GloVe weighting function and explain why it downweights both very rare and very common co-occurrences.
4. Compare GloVe and Word2Vec on theoretical, empirical, and computational dimensions.


## 15.1 The Paper in Context


**Pennington, J., Socher, R., &#x26; Manning, C.D. (2014).** *GloVe: Global Vectors for Word Representation.* EMNLP 2014.


GloVe appeared one year after Word2Vec, from a team at Stanford NLP. Its motivating question: Word2Vec learns representations that implicitly approximate the PMI matrix — so why not learn them by *explicitly* optimizing a matrix factorization objective? If the goal is factorizing co-occurrence statistics, the training procedure should reflect that goal directly.


GloVe's answer is elegant: derive the word embedding objective from first principles, using only two assumptions — (1) the distributional hypothesis, and (2) the algebraic structure of vector spaces. The derivation is a masterclass in mathematical modeling: starting from an empirical observation about co-occurrence probability ratios, applying symmetry constraints, and arriving at a least-squares objective through a chain of principled steps.


This chapter performs a close reading of the paper, deriving every step in the mathematical argument and understanding what GloVe reveals about the connection between co-occurrence statistics and geometric structure in word embedding spaces.


---


## 15.2 The Core Observation: Ratios Encode Semantics


GloVe's starting point is a simple but powerful empirical observation: **semantic information is encoded not in co-occurrence probabilities themselves, but in their ratios.**


### 15.2.1 The Ice-Steam Example


Pennington et al. provide a compelling illustration using *ice* and *steam* as target words and four probe words $k$
|  |
|---|
||
||
| $P(k \mid \text{ice}) / P(k \mid \text{steam})$
**8.9** | **$8.5 \times 10^{-2}$ | **1.36** | **0.96** |


Analyzing each probe word:


**$k =$ (related to ice, not steam):


- Both raw probabilities are small and similar in magnitude: $1.9 \times 10^{-4}$
Looking at either number alone, you cannot tell which word *solid* is associated with


**$k =$ (related to steam, not ice):


**$k =$ (related to both):


**$k =$ (related to neither):


**The key insight:** The ratio $P(k \mid i) / P(k \mid j)$


This is precisely the information we need for word similarity. And raw probabilities cannot provide it: both $P(\text{solid} \mid \text{ice})$
### 15.2.2 Why Ratios Cancel Noise


Consider probe word $k =$
Raw probabilities obscure this: $P(\text{the} \mid \text{ice})$
More formally: for any word $k$
$\frac{P(k \mid i)}{P(k \mid j)} = \frac{P(k) \cdot \text{Assoc}(k, i)}{P(k) \cdot \text{Assoc}(k, j)} = \frac{\text{Assoc}(k, i)}{\text{Assoc}(k, j)}$

---

# Chapter 16: From Static to Contextualized Representations


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Identify the polysemy problem as the fundamental limitation of static word embeddings and explain why a single vector per word type cannot capture context-dependent meaning.
2. Evaluate three attempted static-embedding patches (sense disambiguation, subword models, retrofitting) and explain why each is insufficient.
3. Define contextualized embeddings formally: a function from (word, context) pairs to vectors, producing different representations for different occurrences of the same word.
4. Describe ELMo's architecture (bidirectional LSTM + task-specific layer combination) and explain why layer weights are task-dependent.
5. Articulate why RNN-based contextualization (ELMo) inherits the sequential computation and fixed-context-capacity limitations of LSTMs, motivating the Transformer.


## 16.1 A Bridge Chapter


The preceding four chapters developed the theory and practice of static word representations: how the distributional hypothesis motivates dense embeddings, and how two landmark methods (Word2Vec and GloVe) learn them efficiently from large corpora. These methods transformed NLP. Between 2013 and 2017, essentially every state-of-the-art NLP system used pretrained word embeddings as its input layer.


But Word2Vec and GloVe share a fundamental limitation that no engineering improvement can fix. This chapter identifies that limitation precisely, traces the chain of ideas that addresses it, and previews the architecture — the Transformer — that makes the solution computationally viable.


This chapter serves a structural role in the book. Part V (Chapters 17–20) develops the encoder-decoder architecture and attention mechanism. Part VI (Chapters 21–26) introduces the Transformer. The limitation identified here is the *reason* those architectures were built.


---


## 16.2 The Single-Vector Constraint


The core limitation of Word2Vec and GloVe is architectural: both methods assign each word type exactly one vector, regardless of context.


**Formally:** A word embedding is a function $f: \mathcal{V} \to \mathbb{R}^d$
This is what we mean by "static" or "type-level" representations. The word *bank* is not represented as an occurrence in a sentence — it is represented as an entry in a lookup table:


```
embedding_matrix["bank"] = [0.34, -0.12, 0.87, ..., 0.23]   # same vector always
```


Contrast this with what we actually need: a representation of *this occurrence of bank, in this sentence, meaning this specific thing*.


---


## 16.3 The Polysemy Problem


**Polysemy** — multiple distinct meanings for one word form — is ubiquitous in natural language. Consider the word *bank*:


1. *"I went to the **bank** to deposit money."* (financial institution)
2. *"We sat on the **bank** of the river."* (river bank)
3. *"You can **bank** on me to show up."* (rely on)


In Word2Vec or GloVe, *bank* has exactly one vector $\mathbf{e}(\text{bank}) \in \mathbb{R}^d$
**Theorem (informal, Arora et al. 2018).** Under mild distributional assumptions, the Word2Vec/GloVe vector for a polysemous word is approximately a frequency-weighted average of its sense vectors:


$\mathbf{e}(w) \approx \sum_{k=1}^K \alpha_k \, \mathbf{v}_{s_k}$

---

# Chapter 17: The Encoder-Decoder Framework and the Information Bottleneck


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Describe the encoder-decoder framework and explain why it is the natural architecture for variable-length input-to-output sequence tasks.
2. Trace the information flow from input tokens through the LSTM encoder to the context vector and explain the compression that occurs.
3. Derive the autoregressive factorization $P(\mathbf{y} \mid \mathbf{x}) = \prod_t P(y_t \mid y_{&#x3C;t}, \mathbf{x})$
> Explain teacher forcing, identify the exposure bias problem it creates, and describe how scheduled sampling addresses it.
4. Quantify the information bottleneck: explain why a fixed-size context vector becomes a performance ceiling for long sequences.
5. Describe beam search, compute beam scores with length normalization, and explain why large beam widths produce degenerate outputs.


## 17.1 A New Class of Problems


The first four parts of this book developed tools for two types of tasks: (1) mapping fixed-size inputs to fixed-size outputs (feedforward networks), and (2) mapping variable-length sequences to fixed-size outputs or element-wise labels (RNNs). Chapter 16 added a third capability: mapping any position in a sequence to a context-dependent embedding.


A fourth type of problem remains: **mapping a variable-length input sequence to a variable-length output sequence**, where the two lengths need not be equal.


Formally, given $\mathbf{x} = (x_1, \ldots, x_{T_x})$
**Sequence-to-sequence (Seq2Seq) tasks:**


| Task | Input | Output | Length relationship |
|---|---|---|---|
| Machine translation | English sentence | French sentence | Variable |
| Summarization | Long article | Short summary |
| Dialogue | User utterance | System response | Variable |
| Speech recognition | Audio frame sequence | Text tokens | Variable |
| Code generation | Natural language description | Program code | Variable |


None of the architectures developed so far can handle this class of problems. A fixed-output network cannot produce variable-length sequences. An RNN language model can generate sequences, but not sequences conditioned on an arbitrary input sequence of different length.


The **encoder-decoder** (or Seq2Seq) framework is the natural solution. This chapter derives it in full, identifies its fundamental limitation — the information bottleneck — and sets up the motivation for attention.


---


## 17.2 Before Neural Seq2Seq: Statistical Machine Translation


The history of machine translation illuminates what the encoder-decoder framework replaced. Before 2014, the dominant approach was **Phrase-Based Statistical Machine Translation (PBSMT)**. A PBSMT system decomposes translation into separately trained components:


1. **Word alignment model:** estimate which source words correspond to which target words (IBM Models 1–5)
2. **Phrase extraction:** build a table of translated phrase pairs from aligned sentences
3. **Language model:** ensure the output sounds fluent in the target language ($n$
**Reordering model:** handle different word orders between languages
4. **Parameter tuning:** optimize the combination weights using MERT


The Seq2Seq framework replaced this entire pipeline with a single end-to-end neural network. No hand-engineered alignment rules, no phrase tables, no separately trained components — one model, one training procedure, one loss function.


The price of this simplicity was initially paid in quality (early neural MT was worse than PBSMT) and ultimately recovered through scale (deep LSTMs with enough data surpassed PBSMT by 2015-2016).


---


## 17.3 The Encoder


### 17.3.1 Function


The encoder reads the entire input sequence and compresses it into a fixed-dimensional representation:


$\mathbf{c} = f_{\text{enc}}(x_1, x_2, \ldots, x_{T_x})$

---

# Chapter 18: Paper Close Read — Seq2Seq (Sutskever et al., 2014)


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Describe the Seq2Seq architecture (4-layer LSTM encoder-decoder) and compute the total parameter count.
2. Explain the input reversal heuristic, derive path-length formulas for standard vs reversed input, and articulate why reversal improves translation of initial words.
3. Apply the five-section paper reading methodology to analyze the contributions, experiments, and limitations of Sutskever et al. (2014).
4. Explain exposure bias (train-test mismatch from teacher forcing) and describe scheduled sampling as a mitigation strategy.
5. Compare the Seq2Seq fixed-context approach with the attention-based approach (Chapter 19–20) on the dimensions of information access and scalability.


## 18.1 Reading Strategy


**Sutskever, I., Vinyals, O., &#x26; Le, Q.V. (2014).** *Sequence to Sequence Learning with Neural Networks.* NeurIPS 2014.


This paper proved for the first time that a purely neural, end-to-end system could match (and in some conditions exceed) heavily engineered statistical machine translation on a competitive benchmark. It established the deep LSTM encoder-decoder as the standard architecture for Seq2Seq tasks and directly motivated Bahdanau attention (Chapter 20).


Our five-section protocol: (1) What problem? (2) Key insight? (3) Mathematical formulation? (4) Experimental evidence? (5) What remained unsolved?


---


## 18.2 What Problem Does Seq2Seq Solve?


### 18.2.1 The State of Machine Translation in 2014


The dominant approach in 2014 was **Phrase-Based Statistical Machine Translation (PBSMT)**, represented by the Moses decoder (Koehn et al., 2007). A PBSMT system requires:


- **Word alignment:** IBM Models 1–5, tuned over years of research
- **Phrase tables:** millions of source-target phrase pairs extracted from aligned corpora
- **Language model:** 5-gram Kneser-Ney, trained on hundreds of billions of tokens
- **Reordering model:** specialized component for handling word-order differences
- **MERT tuning:** minimum error-rate training to weight the components


Each component required domain experts to design, implement, and tune. The entire pipeline was a collection of separately trained modules, each with its own assumptions and failure modes.


**The question Sutskever et al. asked:** Can a single end-to-end neural network, trained on nothing but parallel sentence pairs, match this 20-year engineering effort?


### 18.2.2 Why Neural Approaches Had Struggled


Neural approaches to sequence generation had existed for years (Bengio et al., 2000; Elman, 1990) but had not scaled to competitive machine translation:


1. **Fixed input length:** most neural classifiers required fixed-size inputs — incompatible with variable-length text
2. **Fixed output length:** generating variable-length sequences token by token was not standard practice
3. **Vanishing gradients:** long-range dependencies required by translation were not learnable with plain RNNs
4. **Computational cost:** training on millions of sentence pairs was prohibitively expensive without efficient implementations


Sutskever et al. addressed all four problems simultaneously: encoder-decoder for variable I/O, LSTM for long-range dependencies, and large-scale distributed training on 8 GPUs.


---


## 18.3 Key Insight and Architecture


### 18.3.1 The Core Idea


Sutskever et al.'s core insight: **treat any Seq2Seq task as two separate problems — encoding and decoding — and connect them through a compact vector.**


The encoder reads the input and produces a vector. The decoder reads the vector and produces the output. The two LSTMs communicate through one interface: the final encoder state.


This is conceptually simple but had never been validated at scale on competitive benchmarks. The paper's contribution was the validation: it proved the approach worked.


### 18.3.2 Architecture Details


**Encoder:** 4-layer LSTM, 1000 hidden units per layer


Layer $\ell$
$\mathbf{h}_t^{(1)} = \text{LSTM}^{(1)}(\mathbf{e}(x_t), \mathbf{h}_{t-1}^{(1)})$← PreviousThe Encoder-Decoder Framework and the Information BottleneckNext →The Mathematics of Attention•*A pure neural system beating Moses in 2014 was genuinely shocking. But the fixed-vector limitation was already visible in the results. Next, we build the math of attention that fixes it.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19: The Mathematics of Attention


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. State the three-step attention template (compute scores, normalize via softmax, aggregate values) and explain why it produces a differentiable soft-retrieval mechanism.
2. Explain the Query-Key-Value abstraction and articulate why Keys and Values are separate (retrieval optimization vs content delivery).
3. Derive the additive (Bahdanau) attention score function and count its parameters.
4. Derive the scaled dot-product attention score, prove that scaling by $1/\sqrt{d_k}$ restores unit variance, and explain why this prevents softmax saturation.
5. Connect attention to the Nadaraya-Watson kernel regression estimator and identify the kernel bandwidth analogue.
6. Compute attention weights and context vectors by hand for small numerical examples.

---

# Chapter 20: Paper Close Read — Bahdanau Attention (Bahdanau, Cho &#x26; Bengio, 2015)


> **Chapter Goal**: Read *Neural Machine Translation by Jointly Learning to Align and Translate* with full technical depth — understanding its motivation, architectural innovations (bidirectional encoder, additive attention), complete mathematics, the landmark Figure 3 visualization, experimental results, and its place as the founding paper of attention mechanisms in deep learning.


> **Paper**: Bahdanau, D., Cho, K., &#x26; Bengio, Y. (2014/2015). Neural Machine Translation by Jointly Learning to Align and Translate. *arXiv:1409.0473*. Published at ICLR 2015.


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Explain why Bahdanau et al. use s_{i-1} (not s_i) to compute alignment scores and identify the circular dependency that would arise otherwise.
2. Derive the complete Bahdanau attention computation: alignment scores → softmax weights → context vector → decoder state update.
3. Compute the parameter count of the additive alignment model given encoder dimension 2n, decoder dimension m, and attention dimension d_a.
4. Interpret an attention weight matrix (alignment plot) and identify patterns such as monotonic alignment, reordering, and many-to-one mappings.
5. Compare the bidirectional GRU encoder with the deep unidirectional LSTM encoder on informational richness, efficiency, and compatibility with attention.
6. Articulate what the paper left unresolved (sequential computation bottleneck) and how this motivates the Transformer.


---


## 20.1 Historical Position


### A Paper That Changed Everything


If one were to select the ten most consequential papers in deep learning history, Bahdanau et al. (2014) would appear on virtually every such list. This paper introduced the **attention mechanism** to deep sequence models for the first time, broke the fixed-length bottleneck of the encoder-decoder framework, and achieved breakthrough results in machine translation.


More importantly, the attention idea it pioneered subsequently evolved into:


- **Luong attention** (2015): simplified and generalized attention variants
- **Self-attention** (2016–2017): sequences attending to themselves
- **Transformer** (Vaswani et al., 2017): fully attention-based architecture
- **BERT, GPT, and beyond** (2018–): attention as the core of all modern large language models


From Bahdanau's additive attention to GPT-4's multi-head self-attention, the core mathematical logic has not changed — it is always "compute similarity → normalize → take weighted sum." The Bahdanau paper is the origin of this entire evolutionary chain.


### The Paper's Immediate Predecessors


The introduction explicitly cites two direct predecessors (covered in Chapters 17–18):


1. **Cho et al. (2014)**: proposed the RNN Encoder-Decoder framework and GRU
2. **Sutskever et al. (2014)**: achieved end-to-end translation with deep LSTMs


Bahdanau et al. identify the **shared weakness** of both:


> *"A potential issue with this encoder-decoder approach is that a neural network needs to be able to compress all the necessary information of a source sentence into a fixed-length vector."*


This is exactly the information bottleneck we analyzed formally in Chapter 17. The Bahdanau paper is the direct answer to that problem.


### Academic Context


An interesting historical footnote: this paper was first posted on arXiv in September 2014, before Sutskever et al.'s formal NeurIPS 2014 publication (December). It was accepted at ICLR 2015. First author Dzmitry Bahdanau was a PhD student in Yoshua Bengio's lab (Bengio received the 2018 Turing Award). Second author Kyunghyun Cho was the first author of the RNN Encoder-Decoder paper — the collaboration united Cho's encoder-decoder framework with Bahdanau's attention idea.


---


## 20.2 Core Innovation: Let the Decoder Look Back


### From Fixed Vector to Dynamic Lookup


The core insight of Bahdanau et al. can be stated in one sentence: **do not compress all information into a single vector; instead, let the decoder consult the encoder's full state at every position at each decoding step.**


In the original Seq2Seq model:


$\mathbf{c} = h_{T_x}^{\text{enc}} \qquad \text{(fixed — all decoding steps share one context)}$

---

# Chapter 21: Self-Attention — The Core Mechanism


> **Chapter Goal**: Derive Scaled Dot-Product Attention from first principles, carry out a complete numerical example, prove the variance justification for the $\sqrt{d_k}$ scaling factor, and systematically compare self-attention with RNNs on parallelism, path length, and complexity.

---

# Chapter 22: Multi-Head Attention and Positional Encoding


> **Chapter Goal**: Derive the complete mathematics of Multi-Head Attention including the $d_k = d_{\text{model}}/h$


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Derive the multi-head attention formula and explain why d_k = d_model/h maintains parameter parity with single-head attention.
2. Compute the total parameter count for a multi-head attention layer given d_model, h, d_k, d_v.
3. State the sinusoidal positional encoding formula and prove that PE_{pos+k} is a linear function of PE_{pos} (rotation in each frequency plane).
4. Explain why the Transformer needs explicit positional encoding (permutation equivariance of self-attention).
5. Compare LayerNorm and BatchNorm: explain why LayerNorm is preferred for variable-length sequences.
6. Verify numerically that different attention heads can specialize in different linguistic relationships.


---


## 22.1 Multi-Head Attention: Why Multiple Heads?


### The Limitation of Single-Head Attention


Consider the sentence:


> "The central bank didn't raise the interest rate because **it** was concerned about recession."


The word "it" simultaneously participates in multiple distinct relationships:


- **Coreference**: it refers to "central bank"
- **Semantic**: it is the subject of "concerned"
- **Causal**: it appears in a causal clause linking non-action (no rate hike) to reason (recession concern)
- **Syntactic**: it occupies the subject position of the subordinate clause


A single attention head must use one set of projection matrices $W^Q, W^K, W^V$
### The Solution: Multiple Subspaces


Multi-Head Attention's solution is direct: **let multiple independent attention heads each learn different relationship types in different subspaces, then combine their outputs**.


Each head has its own projection matrices $W_i^Q, W_i^K, W_i^V$
> **Cross-Disciplinary Connection — Ensemble Methods and Sensor Fusion**


> The multi-head design instantiates a general principle from **ensemble learning** and **multi-sensor fusion**: combining weak or partial estimators into a richer composite. In **sensor fusion** for autonomous systems (LIDAR + camera + radar), each sensor captures a different aspect of the scene — LIDAR provides precise range but poor color; cameras provide rich texture but no depth; radar penetrates fog but has low resolution. Combining sensors after projection into a common representation space (analogous to the $W^O$


---


## 22.2 Complete Mathematics of Multi-Head Attention


### Setup


Given input matrices (in self-attention, $Q = K = V = X$


### Step 1: Project into Multiple Subspaces


For each head $i = 1, 2, \ldots, h$


Execute projections:


$Q_i = Q W_i^Q \in \mathbb{R}^{n \times d_k}, \quad K_i = K W_i^K \in \mathbb{R}^{n \times d_k}, \quad V_i = V W_i^V \in \mathbb{R}^{n \times d_v}$

---

# Chapter 23: The Complete Transformer Architecture


> **Chapter Goal**: Assemble every component from Chapters 21–22 into the full Transformer architecture; trace information flow and dimension changes layer by layer; understand the design logic of Masked Self-Attention, Cross-Attention, the Feed-Forward Network, and Residual Connections.


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Describe the complete Transformer encoder-decoder architecture, identifying all sublayers and their functions.
2. Explain why causal masking is necessary in the decoder's self-attention and demonstrate its effect on the attention matrix.
3. Distinguish self-attention from cross-attention: identify what serves as Q, K, V in each case and explain the resulting attention matrix dimensions.
4. Explain the feed-forward sublayer's role as a position-wise nonlinear transformation and justify the 4× inner dimension expansion.
5. Trace information flow from input tokens to output probabilities through all encoder and decoder layers, tracking dimensions at each step.
6. Compute the total parameter count for the base Transformer model (d=512, h=8, N=6).


---


## 23.1 Global Architecture Overview


The original Transformer (Vaswani et al., 2017) uses an **Encoder-Decoder** structure designed for sequence-to-sequence (Seq2Seq) tasks such as machine translation.


**Base model core parameters**:


| Parameter | Symbol | Value |
|---|---|---|
| Model dimension | $d_{\text{model}}$
512 |
| Attention heads | $h$
8 |
| Per-head dimension | $d_k = d_v$
64 |
| FFN hidden dimension | $d_{ff}$
2048 |
| Encoder layers | $N_{\text{enc}}$
6 |
| Decoder layers | $N_{\text{dec}}$
6 |
| Vocabulary size | $\|V\|$
~37,000 |
| Dropout rate | $p$
0.1 |


What follows traces a complete forward pass through every component in sequence.


---


## 23.2 Encoder


### Input Processing


**Step 1 — Token Embedding**


The input sequence (e.g., "I love mathematics") is tokenized to a sequence of token IDs $[t_1, \ldots, t_n]$
$E = \text{Embedding}([t_1, \ldots, t_n]) \in \mathbb{R}^{n \times d_{\text{model}}}$:

---

# Chapter 24: Paper Close Read — "Attention Is All You Need" (Vaswani et al., 2017)


> **Chapter Goal**: Read *Attention Is All You Need* section by section. Focus on Table 1's three-dimensional architecture comparison, the mathematics of the Adam warmup schedule and label smoothing, the ablation study's implications, and why this paper structurally altered the entire field of artificial intelligence.


> **Paper**: Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, Ł., &#x26; Polosukhin, I. (2017). Attention Is All You Need. *NeurIPS 2017*. *arXiv:1706.03762*.


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Reproduce Table 1's three-dimensional architecture comparison (complexity per layer, sequential operations, maximum path length) and identify the crossover point n = d where self-attention becomes more expensive than recurrence.
2. Derive the Transformer warmup learning rate schedule and compute the learning rate at any training step.
3. Compute label smoothing target distributions and explain why label smoothing improves BLEU despite hurting perplexity.
4. Interpret the ablation study (Table 3): explain the effect of removing multi-head attention, reducing d_k, and comparing positional encoding variants.
5. Articulate the two questions the paper left unresolved (scaling laws and pre-training) and how they were answered by subsequent work.
6. Apply the five-section paper reading methodology to analyze the paper's contributions and limitations.


---


## 24.1 The 2017 Landscape: What Was Wrong with RNNs?


### The Sequential Bottleneck


In 2017, the standard architecture for sequence-to-sequence tasks was:


$\text{RNN/LSTM encoder} + \text{RNN/LSTM decoder} + \text{Attention (Bahdanau or Luong)}$ factor:

---

# Chapter 25: The Pre-training Paradigm


> **Prerequisites**: Chapter 22 (Multi-Head Attention and Positional Encoding), Chapter 23 (Complete Transformer Architecture), Chapter 24 ("Attention Is All You Need" Paper Close Read)
> **Core Papers**: Devlin et al. (2018) *BERT*; Radford et al. (2018) *GPT-1*


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Explain the pre-train → fine-tune paradigm and articulate why it succeeded in NLP after succeeding in computer vision.
2. Compare three pre-training objectives (MLM, autoregressive LM, NSP) on directionality, signal density, and suitability for downstream tasks.
3. Derive the information-theoretic result that minimizing cross-entropy is equivalent to minimizing KL divergence from the data distribution.
4. Explain the BERT masking strategy (80/10/10) and articulate why each component is necessary to avoid shortcuts.
5. Compute BERT-Base's parameter count from its architectural specification (12 layers, d=768, h=12).
6. Distinguish encoder-only (BERT) from decoder-only (GPT) architectures and explain why each is suited to different task types.


---


**Introduction**


If the Transformer is a universal engine, the pre-training paradigm tells us how to drive it. The year 2018 was a watershed moment in the history of NLP: BERT and GPT-1 were published within months of each other, taking the Transformer's encoder and decoder down two sharply divergent technical paths. One path led toward deep language understanding; the other toward open-ended generation. The competition between these two paradigms, their divergence, and their eventual convergence define the most important narrative arc in AI over the past six years.


This chapter covers the conceptual foundations, mathematical details, and experimental results of the pre-training paradigm. We examine three pre-training objectives and the philosophies behind them, explain why self-supervised learning on text is so effective, trace the evolutionary lineage from Word2Vec to BERT/GPT-1, and provide close technical readings of both foundational papers. These topics form the substrate on which everything that follows—scaling laws, instruction tuning, in-context learning, chain-of-thought reasoning—is built.


---


## 25.1 From Task-Specific Models to Pre-train-then-Fine-tune


### The Pre-training Era's Starting Point


Before 2018, the standard NLP workflow was: for every new task, train a new model from scratch. Sentiment analysis required one model, named-entity recognition another, and question answering yet another. These models shared almost no knowledge.


The inefficiency was obvious. More critically, many NLP tasks—legal text classification, biomedical relation extraction, clinical event detection—have extremely scarce annotated data. Training a competent model from random initialization on a few thousand labeled examples was barely feasible.


**Transfer learning** breaks this deadlock through a two-stage separation:


$\underbrace{\text{Large-scale unlabeled corpus}}_{\text{Pre-training}} \;\longrightarrow\; \underbrace{\text{Small labeled dataset}}_{\text{Fine-tuning}}$

---

# Chapter 26: Language Model Mathematics, Tokenization, and Architecture Variants


> **Prerequisites**: Chapter 25 (The Pre-training Paradigm), Chapter 23 (Complete Transformer Architecture)
> **Core References**: Shannon (1948, 1951); Sennrich et al. (2016); Holtzman et al. (2019); Kudo &#x26; Richardson (2018)


> **Chapter Learning Objectives**


> By the end of this chapter, you will be able to:


> 1. Derive the autoregressive factorization P(w) = Π P(w_t|w_{&#x3C;t}) from the chain rule and explain why it is exact (not an approximation).
2. Prove that minimizing cross-entropy loss is equivalent to maximum likelihood estimation, which is equivalent to minimizing KL divergence from the data distribution.
3. Compute perplexity from cross-entropy loss and interpret it as the effective branching factor of the model's predictions.
4. Execute the BPE tokenization algorithm by hand on a small corpus, tracking merge operations and vocabulary construction.
5. Compare decoding strategies (greedy, beam search, top-k, nucleus/top-p, temperature) and explain the quality-diversity tradeoff.
6. Distinguish encoder-only, decoder-only, and encoder-decoder architectures by their attention patterns and explain the suitability of each for different task types.


---


**Introduction**


This final chapter closes the circle that began in Chapter 1. We have built up the mathematical machinery — gradient descent, backpropagation, attention — and watched it crystallize into the Transformer architecture and the pre-training paradigm. Now we go back to first principles and ask: what exactly is a language model doing, in precise probabilistic terms? What does it mean for a language model to be "good"? How does raw text become the token sequences that flow through a Transformer? And why have decoder-only models come to dominate the field over encoder-only and encoder-decoder alternatives?


These questions have rigorous answers grounded in probability theory, information theory, and algorithmic design. The mathematics here is not decorative — it determines what loss functions to use, how to interpret evaluation metrics, how to control text generation at inference time, and why certain architectural choices scale better than others. Understanding these foundations enables you to read and evaluate any technical paper in the field, design experiments, and reason about model behavior in deployment.


---


## 26.1 The Autoregressive Decomposition


### Chain Rule of Probability: An Exact Identity


The mathematical core of autoregressive language modeling is the **chain rule of probability**. For any sequence of random variables $w_1, w_2, \ldots, w_T$
$P(w_1, w_2, \ldots, w_T) = \prod_{t=1}^{T} P(w_t \mid w_1, w_2, \ldots, w_{t-1})$

---