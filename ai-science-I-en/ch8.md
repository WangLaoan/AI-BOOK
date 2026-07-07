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