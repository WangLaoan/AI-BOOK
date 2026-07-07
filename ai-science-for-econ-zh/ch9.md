# Chapter 9: 论文精读 — Deep Residual Learning for Image Recognition (He et al., 2015)


**📺 推荐视频**


[李沐: ResNet 论文精读 (40 min)](https://www.bilibili.com/video/BV1P3411y7nn/)


李沐逐段精读ResNet论文，讲解残差连接的创新点和数学直觉。这个视频是论文精读的最佳补充，能帮助你理解为什么跳跃连接能解决深度网络的退化问题，以及ResNet如何影响后续所有深度架构设计。


> **本日目标**：逐节精读 ResNet 论文，达到无需阅读原文即可掌握论文全部核心内容的程度。理解退化问题的本质；掌握残差学习 $\mathcal{F}(\mathbf{x}) = \mathcal{H}(\mathbf{x}) - \mathbf{x}$


**论文信息**：


- **标题**：Deep Residual Learning for Image Recognition
- **作者**：Kaiming He, Xiangyu Zhang, Shaoqing Ren, Jian Sun (Microsoft Research)
- **发表**：CVPR 2016（2015 年 12 月首次公开）
- **引用**：截至 2025 年超过 22 万次，是深度学习领域被引用最多的论文之一
- **主要贡献**：提出残差学习框架 (residual learning framework) 和跳跃连接 (skip connection)，使训练极深网络（超过 100 层）成为可能


---


## 第1节：退化问题 — 论文的出发点


### 更深 ≠ 更好：令人困惑的实验发现


论文的出发点是一个看似矛盾的实验观察。直觉上，更深的网络应该至少不比更浅的网络差——因为我们总可以让额外的层学习恒等映射 (identity mapping)，从而退化为浅层网络。但实验结果却与这个直觉相悖。


He 等人在 CIFAR-10 数据集上做了一个清晰的对比实验：


| 网络 | 层数 | 训练误差 | 测试误差 |
|---|---|---|---|
| "浅"网络 | 20 层 | 较低 | 较低 |
| "深"网络 | 56 层 | **较高** | **较高** |


关键观察：56 层网络不仅在测试集上误差更高（这可能是过拟合），而且在**训练集**上的误差也更高。这说明问题不是过拟合（过拟合的特征是训练误差低、测试误差高），而是优化本身的困难。


### 退化问题的理论分析


为什么更深的网络更难优化？让我们从理论上分析。


考虑一个浅层网络 $f_{\text{shallow}}$
但实际上，梯度下降很难让一个非线性层学习到精确的恒等映射。考虑一个标准的网络层：


$\mathbf{y} = \sigma(\mathbf{W}\mathbf{x} + \mathbf{b})$ReLU