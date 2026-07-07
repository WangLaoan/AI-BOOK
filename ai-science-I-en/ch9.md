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