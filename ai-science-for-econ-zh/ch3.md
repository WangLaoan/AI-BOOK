# Chapter 3: 梯度下降与优化 (Gradient Descent and Optimization)


**📺 推荐视频**


[3Blue1Brown: Gradient descent, how neural networks learn (21 min)](https://www.youtube.com/watch?v=IHZwWFHWa-w)


Grant深入讲解梯度下降在神经网络训练中的作用，配合精美的可视化。这个视频能帮助你建立对优化过程的几何直觉，理解为什么梯度下降能找到损失函数的最小值。


> **今日目标**：理解为什么深度学习需要迭代优化；掌握批量梯度下降、随机梯度下降、小批量 SGD 的完整数学；理解学习率调度策略（阶梯衰减、余弦退火、预热）的原理和公式；推导 Momentum 和 Adam 优化器的完整更新规则；理解凸优化与非凸优化的区别以及深度学习为什么在非凸设定中仍然有效。


---


## 3.1 为什么需要迭代优化？


在 Day 2 中，我们看到 OLS 线性回归有一个优美的闭式解：


$\hat{\mathbf{w}} = (\mathbf{X}^{\top}\mathbf{X})^{-1}\mathbf{X}^{\top}\mathbf{y}$——比 BGD 慢。但在实践中，SGD 的每一步快得多，所以在给定计算预算下，SGD 通常能到达更好的解。