# Chapter 4: 从感知机到万能近似器


> **前置知识**：第二章、第三章的线性回归 (linear regression)、损失函数 (loss function)、梯度下降 (gradient descent)、偏差-方差权衡 (bias-variance tradeoff)。


> **本章目标**：从最简单的人工神经元出发，逐步构建多层神经网络，掌握神经网络架构设计的核心原则，理解万能近似定理的含义与局限。


---


**📺 推荐视频**


[3Blue1Brown: But what is a neural network? (19 min)](https://www.youtube.com/watch?v=aircAruvnKk)


如果第一章还没看，这个视频是最好的神经网络入门。用手写数字识别为例，直观展示了感知机和多层网络如何逐层提取特征，帮助理解今天的核心主题——为什么多层网络比单层强大。


## 第1节：感知机的历史与数学 (The Perceptron)


### Rosenblatt 的感知机 (1958)


1958 年，康奈尔大学心理学家 Frank Rosenblatt 提出了**感知机** (perceptron)——第一个可以从数据中学习的人工神经元模型。它的灵感来自神经科学：生物神经元接收来自其他神经元的电信号，当信号总和超过某个阈值时，神经元"激发" (fire)。


感知机的数学定义极其简洁：


$y = \text{sign}(\mathbf{w} \cdot \mathbf{x} + b) = \text{sign}\left(\sum_{i=1}^{n} w_i x_i + b\right)$