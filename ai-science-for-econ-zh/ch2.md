# Chapter 2: 从回归到学习 (From Regression to Learning)


**📺 推荐视频**


[StatQuest: Gradient Descent, Step-by-Step (10 min)](https://www.youtube.com/watch?v=sDv4f4s2SB8)


Josh Starmer用简单的例子逐步演示梯度下降的工作原理，非常适合建立直觉。虽然我们今天重点是回归与学习的框架，但理解优化算法的基本思想会让明天的内容更容易理解。


> **今日目标**：用线性回归作为桥梁,建立机器学习的三要素框架（假设空间、损失函数、优化算法）；深入理解 prediction vs. inference 的区别；完整推导 bias-variance tradeoff；掌握损失函数的概率解释（MSE 与高斯 MLE、交叉熵与伯努利/多项式 MLE）；理解正则化的统计和贝叶斯含义；建立经验风险最小化 (ERM) 的统一框架。


---


## 2.1 线性回归：你最熟悉的"机器学习"模型


让我们用线性回归作为桥梁，从计量经济学走向机器学习。在计量经济学中，你这样理解 OLS 回归：


$y_i = \mathbf{x}_i^{\top} \boldsymbol{\beta} + \varepsilon_i, \quad \varepsilon_i \sim \mathcal{N}(0, \sigma^2)$