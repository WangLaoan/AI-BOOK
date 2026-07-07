# Chapter 1: AI 全景图 (The AI Landscape)


> **课程定位**：本章是 90 天课程的第 1--3 天。我们从经济学博士已经掌握的统计学、优化理论和计量经济学出发，建立机器学习 (machine learning) 的完整思维框架。你会发现，机器学习的核心概念——损失函数、正则化、梯度下降——你早已在不同的名字下使用过。本章的任务是重新组织这些知识，补充历史脉络，为理解神经网络和大语言模型打下坚实基础。


> **前置知识**：线性代数 (linear algebra)、概率论与数理统计 (probability and mathematical statistics)、微积分 (calculus)、计量经济学 (econometrics) 基础。


---


**📺 推荐视频**


[3Blue1Brown: But what is a neural network? (19 min)](https://www.youtube.com/watch?v=aircAruvnKk)


这是理解神经网络最好的可视化入门视频，用直觉化的动画展示了神经网络如何识别手写数字。虽然本节更侧重整体框架，但提前建立神经网络的直觉会让后续学习更顺畅。


> **今日目标**：理解 AI $\supset$


---


## 1.1 从人工智能到大语言模型：一个层次结构


人工智能 (Artificial Intelligence, AI) 这个领域的结构可以用"套娃"来理解——每一层都是上一层的子集，每一层都继承并依赖于上一层的数学工具：


$\text{AI} \supset \text{ML} \supset \text{DL} \supset \text{LLM}$Next →从回归到学习 (From Regression to Learning)•*地图铺开了，接下来我们一站一站地走。第 2 章从你最熟悉的线性回归出发，带你看看机器学习到底“新”在哪里。

免费下载Socratopia · 不需要自己阅读 · 不需要懂书的语言

---

# Chapter 2: 从回归到学习 (From Regression to Learning)


**📺 推荐视频**


[StatQuest: Gradient Descent, Step-by-Step (10 min)](https://www.youtube.com/watch?v=sDv4f4s2SB8)


Josh Starmer用简单的例子逐步演示梯度下降的工作原理，非常适合建立直觉。虽然我们今天重点是回归与学习的框架，但理解优化算法的基本思想会让明天的内容更容易理解。


> **今日目标**：用线性回归作为桥梁,建立机器学习的三要素框架（假设空间、损失函数、优化算法）；深入理解 prediction vs. inference 的区别；完整推导 bias-variance tradeoff；掌握损失函数的概率解释（MSE 与高斯 MLE、交叉熵与伯努利/多项式 MLE）；理解正则化的统计和贝叶斯含义；建立经验风险最小化 (ERM) 的统一框架。


---


## 2.1 线性回归：你最熟悉的"机器学习"模型


让我们用线性回归作为桥梁，从计量经济学走向机器学习。在计量经济学中，你这样理解 OLS 回归：


$y_i = \mathbf{x}_i^{\top} \boldsymbol{\beta} + \varepsilon_i, \quad \varepsilon_i \sim \mathcal{N}(0, \sigma^2)$

---

# Chapter 3: 梯度下降与优化 (Gradient Descent and Optimization)


**📺 推荐视频**


[3Blue1Brown: Gradient descent, how neural networks learn (21 min)](https://www.youtube.com/watch?v=IHZwWFHWa-w)


Grant深入讲解梯度下降在神经网络训练中的作用，配合精美的可视化。这个视频能帮助你建立对优化过程的几何直觉，理解为什么梯度下降能找到损失函数的最小值。


> **今日目标**：理解为什么深度学习需要迭代优化；掌握批量梯度下降、随机梯度下降、小批量 SGD 的完整数学；理解学习率调度策略（阶梯衰减、余弦退火、预热）的原理和公式；推导 Momentum 和 Adam 优化器的完整更新规则；理解凸优化与非凸优化的区别以及深度学习为什么在非凸设定中仍然有效。


---


## 3.1 为什么需要迭代优化？


在 Day 2 中，我们看到 OLS 线性回归有一个优美的闭式解：


$\hat{\mathbf{w}} = (\mathbf{X}^{\top}\mathbf{X})^{-1}\mathbf{X}^{\top}\mathbf{y}$——比 BGD 慢。但在实践中，SGD 的每一步快得多，所以在给定计算预算下，SGD 通常能到达更好的解。

---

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

---

# Chapter 5: 反向传播：深度学习的引擎


**📺 推荐视频**


[3Blue1Brown: What is backpropagation really doing? (13 min)](https://www.youtube.com/watch?v=Ilg3gGewQ5U)


用可视化方式讲解反向传播的本质——如何通过链式法则高效计算梯度。这个视频比纯数学推导更容易理解，能帮助你建立对反向传播工作原理的直觉。如果需要更深入的数学细节，可以继续看他的 [Backpropagation calculus (10 min)](https://www.youtube.com/watch?v=tIeHLnjs5U8)。


## 第6节：链式法则复习 (Chain Rule Review)


### 一元链式法则


反向传播 (backpropagation) 的全部数学基础就是微积分中的**链式法则** (chain rule)。在深入网络的反向传播之前，让我们彻底复习这个工具。


**一元链式法则**：如果 $y = f(u)$
$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} = f'(g(x)) \cdot g'(x)$0.1−0.20.3

---

# Chapter 6: 深度网络的构建


**📺 推荐视频**


[3Blue1Brown: Backpropagation calculus (10 min)](https://www.youtube.com/watch?v=tIeHLnjs5U8)


深入讲解反向传播的微积分细节，是第五章视频的数学补充。理解这些数学推导对于今天搭建和训练深度网络至关重要，特别是在调试网络时需要知道梯度如何在层间传播。


## 第10节：为什么要"深"？ (Why Depth Matters)


### 深度 vs. 宽度的再思考


在第四章中，我们已经提到深度网络比宽度网络更有参数效率。现在我们从**表示能力** (representation power) 的角度更深入地理解这一点。


**宽度的作用**：增加每一层的神经元数量，让该层能够表达更丰富的函数。但每一层内部的运算仍然是"一步"——线性变换 + 非线性激活。宽度增加的是**每步的精度**。


**深度的作用**：增加层数，让网络能够进行**多步抽象**。每一层将上一层的输出作为新的"原始特征"进行再加工。深度增加的是**抽象的层次**。


**类比**：考虑一个经济预测任务——从原始宏观指标预测 GDP 增长率。


- **浅层方法**（一层，很宽）：直接从所有原始指标的线性/非线性组合预测 GDP。这要求一步到位地从低级数据跳到高级预测。
- **深层方法**（多层，不太宽）：

第1层：从原始指标提取"劳动力市场状态"、"消费者信心"、"供应链压力"等中间概念
- 第2层：从这些中间概念提取"总需求趋势"、"总供给趋势"
- 第3层：综合需求和供给趋势预测 GDP


深层方法的每一步都更简单，整体却能捕捉更复杂的关系——这就是**组合性** (compositionality) 的力量。


### 表示复用的指数效率


深度网络的参数效率源于**表示复用** (representation reuse)——低层学到的特征被高层反复使用。


**形式化例子**：考虑布尔函数 $f: \{0, 1\}^n \to \{0, 1\}$


**差距**：$O(n)$
### 深度网络学习的层次化特征


在实际训练好的深度网络中（特别是卷积网络），研究者观察到了清晰的**特征层次** (feature hierarchy)：


- **第1层**：学习简单的局部模式（边缘、纹理、频率）
- **中间层**：组合简单模式为部件（眼睛、轮子、窗户）
- **高层**：组合部件为整体（人脸、汽车、建筑）


这种层次化结构不是人为设计的——它是网络在训练过程中自动发现的。**深度赋予了网络自动发现层次化表示的能力**，而这种层次化结构恰好对应了现实世界的结构。


> **经济学家的视角**


> 深度网络的层次化表示与经济学中的**层次化建模** (hierarchical modeling) 思想有共鸣。宏观经济学中的 DSGE 模型就有这种层次结构：微观层面的家庭和企业决策 → 中观层面的市场均衡 → 宏观层面的总量变量。每一层的输出是下一层的输入。深度网络的创新在于：**你不需要手动指定每一层应该学习什么概念**——网络会自动发现最有用的中间表示。这对经济学的启示是：也许在某些复杂的经济建模任务中，让数据驱动的方法来发现中间变量，比研究者凭直觉预设中间变量更有效。


---


## 第11节：输出层设计 (Output Layer Design)


### 任务类型决定输出层


输出层是神经网络架构中**唯一与任务直接耦合**的部分。隐藏层的设计可以在不同任务间复用，但输出层必须根据任务类型精心选择。


| 任务类型 | 输出层激活 | 输出维度 | 损失函数 | 输出解释 |
|---|---|---|---|---|
| 回归 (Regression) | 线性 (无激活) | 1 (或多个连续值) | MSE |
| 二分类 (Binary) | Sigmoid | 1 | Binary Cross-Entropy |
| 多分类 (Multi-class) | Softmax | $K$
Cross-Entropy |
| 多标签 (Multi-label) | 逐元素 Sigmoid | $K$
Binary CE (逐标签) |


### 回归任务：线性输出层


回归任务是最简单的情形。输出层不需要激活函数（或者说使用恒等激活 $\sigma(z) = z$
$\hat{y} = \mathbf{w}^T \mathbf{h}^{(L-1)} + b$

---

# Chapter 7: 训练深度网络的挑战


> **前置知识**：本章假设你已阅读第一、二章，理解神经网络的基本结构（前向传播、反向传播、损失函数、梯度下降）。本章将探讨训练深度网络时遇到的核心挑战，以及应对这些挑战的关键技术，最后深入卷积神经网络 (CNN) 和残差网络 (ResNet)。


> **本章结构**：第七章聚焦训练深度网络的挑战与正则化技术；第八章全面讲解卷积神经网络；第九章精读 ResNet 论文。


---


**📺 推荐视频**


[StatQuest: Regularization — Dropout (8 min)](https://www.youtube.com/watch?v=ARq74QuavAo)


用简单例子讲解Dropout正则化的工作原理和直觉。Dropout是防止深度网络过拟合的关键技术之一，这个视频能帮助你理解为什么随机"丢弃"神经元反而能提高模型泛化能力。


> **本日目标**：理解为什么"更深"不等于"更好"——深度网络训练中的梯度消失与爆炸问题；掌握 Batch Normalization、Dropout、早停等核心技术；建立过拟合与欠拟合的诊断框架。


---


## 第1节：梯度消失与梯度爆炸 (Vanishing &#x26; Exploding Gradients)


### 问题的根源：链式法则中的连乘——完整推导


在第二章中，我们学习了反向传播 (backpropagation) 通过链式法则 (chain rule) 计算每一层参数的梯度。现在让我们仔细思考：当网络变得很深时，链式法则会带来什么问题？


#### 前向传播的完整定义


考虑一个 $L$
$h^{(k)} = \sigma(z^{(k)})$

---

# Chapter 8: 卷积神经网络 (Convolutional Neural Networks, CNN)


**📺 推荐视频**


[3Blue1Brown: But what is a convolution? (23 min)](https://www.youtube.com/watch?v=KuXjwB4LzSA)


从信号处理角度讲解卷积操作的数学本质，为理解CNN打下基础。Grant用精美的动画展示了卷积如何通过滑动窗口提取局部特征，这对理解今天CNN的核心思想至关重要。


> **本日目标**：从数学上完全理解卷积操作（1D 和 2D）；掌握 CNN 的核心组件——卷积层、池化层、全连接层；理解 CNN 为什么特别适合图像任务（平移不变性、局部性、参数共享）；追踪 CNN 的发展历程从 LeNet 到 ResNet。


---


## 第1节：卷积操作的数学基础


### 一维离散卷积 (1D Discrete Convolution)


在信号处理中，两个离散序列 $f$
$(f * g)[n] = \sum_{k=-\infty}^{\infty} f[k] \cdot g[n - k]$

---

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

---

# Chapter 11: 循环神经网络基础 (RNN Fundamentals)


> **前置知识**：神经网络基础（前向传播、反向传播、梯度下降）、深度学习的基本技巧（正则化、Batch Normalization、残差连接）。本章假设读者熟悉经济学中的时间序列分析方法，包括 AR/VAR 模型和状态空间模型。


> **本章结构**：Day 11 建立 RNN 基础；Day 12 深入梯度消失的完整数学推导与门控直觉；Days 13--14 精读 LSTM 原始论文；Day 15 讲解 GRU 并总结序列模型的局限与展望。


---


> **本日目标**：理解为什么序列数据需要专门的模型架构；掌握 RNN 的核心公式和展开 (unrolling) 思想；通过具体数值走完一次完整的前向传播；区分 many-to-one、one-to-many、many-to-many 三种任务类型；建立 RNN 与计量经济学中 AR 模型和状态空间模型的深层联系。


> **推荐视频**
> [Andrej Karpathy: The Unreasonable Effectiveness of RNNs (blog, 30 min read)](https://karpathy.github.io/2015/05/21/rnn-effectiveness/)
> Karpathy用生动的例子展示RNN的强大能力，包括生成莎士比亚文本、代码等，建立对RNN的直觉理解。


---


## 第1节：为什么需要序列模型 (Why Sequential Models?)


### 序列数据无处不在


到目前为止，我们讨论的神经网络（多层感知机、卷积神经网络）都在处理一个隐含的假设：**输入数据是固定长度的，且数据点之间相互独立**。一张图片有固定的像素数，一个特征向量有固定的维度。但现实世界中大量数据具有**序列结构 (sequential structure)**——数据点按照时间或位置排列，前后之间存在依赖关系：


- **自然语言 (natural language)**：一句话是词的序列，"我吃了饭"和"饭吃了我"包含相同的词，但顺序决定了语义。
- **时间序列 (time series)**：GDP 增长率、股票价格、利率——这些你在经济学中天天打交道的数据。
- **语音信号 (speech)**：音频是采样点的时间序列。
- **DNA 序列 (DNA sequences)**：碱基对的排列编码了生物信息。
- **事件序列 (event sequences)**：用户的购买行为、金融交易的时间戳——这些在微观经济学和行为经济学中越来越重要。


作为经济学博士，你对序列数据并不陌生。事实上，你可能已经花了大量时间在 AR 模型、VAR 模型、GARCH 模型上。**序列模型 (sequential models)** 在深度学习中的地位，恰恰对应时间序列模型在计量经济学中的地位——都是为了捕捉数据中的**时序依赖关系 (temporal dependencies)**。


### 前馈网络处理序列数据的三种"笨办法"及其缺陷


在引入 RNN 之前，让我们先思考一个问题：能不能用前馈网络 (feedforward network) 来处理序列数据？可以试三种方案：


**方案一：固定窗口 (Fixed Window)**


将过去 $k$
问题：


- 窗口大小 $k$
参数量随 $k$
无法处理变长序列。


这实际上就是计量经济学中 AR($k$
**方案二：每步独立处理 (Independent Processing)**


对每个时间步 $x_t$
问题：完全丢失了序列信息。"我吃了饭"和"饭吃了我"会得到相同的处理结果。


**方案三：所有步拼接 (Full Concatenation)**


将整个序列 $[x_1, x_2, \ldots, x_T]$
问题：


- 参数量随序列长度 $T$
不同序列长度不同，无法处理。
- 没有参数共享——"位置 3 的处理规则"和"位置 7 的处理规则"完全独立学习，浪费数据。


这三种方案的共同问题可以总结为一句话：**前馈网络没有"记忆"**。它处理完一个输入就忘了，处理下一个输入时完全从头开始。我们需要一种能够在处理序列的过程中**积累和更新信息**的架构。


### 与经济学时间序列模型的联系与区别


让我们从你熟悉的 AR(1) 模型出发：


$y_t = \phi \cdot y_{t-1} + \epsilon_t$h2x3

---

# Chapter 12: 梯度消失与门控机制 (Vanishing Gradients and Gating)


> **本日目标**：从第一性原理推导 RNN 中梯度消失的完整数学机制，包括特征值分析；通过一个 20 步的数值示例亲眼"看到"梯度如何衰减到零；理解门控 (gating) 的核心思想；为 Day 13--14 的 LSTM 精读做好铺垫。


> **推荐视频**
> [StatQuest: LSTM, Clearly Explained (14 min)](https://www.youtube.com/watch?v=YCzL96nL7j0)
> Josh Starmer用清晰的图示讲解LSTM的三个门如何解决梯度消失问题。


---


## 第1节：RNN 梯度消失的完整数学推导


### 问题的精确表述——完整BPTT推导


我们在 Day 11 中提到，BPTT 计算损失 $L$
#### 步骤1：问题设置与符号定义


考虑一个 many-to-one RNN：只在最后一步 $T$
**前向传播方程**（复习）：


对于 $t = 1, 2, \ldots, T$
$z_t = W_h \cdot h_{t-1} + W_x \cdot x_t + b_h$hT−1

---

# Chapter 13: LSTM 精读 (Hochreiter &#x26; Schmidhuber, 1997) (Days 13–14)


> **本日目标**：深入精读 LSTM 的原始论文——理解 constant error flow 的核心洞察；逐个推导遗忘门、输入门、候选记忆、记忆单元更新、输出门、隐藏状态的完整公式；严格论证为什么 LSTM 解决了梯度消失问题；通过一个具体的自然语言处理示例走完 LSTM 的每一步计算；了解 Gers et al. (2000) 引入遗忘门的历史。


> **论文信息**：Hochreiter, S. &#x26; Schmidhuber, J. (1997). *Long Short-Term Memory*. Neural Computation, 9(8), 1735--1780.


> **推荐视频**
> [Christopher Olah: Understanding LSTM Networks (blog, 20 min read)](https://colah.github.io/posts/2015-08-Understanding-LSTMs/)
> Olah的经典博客文章，用精美的图示讲解LSTM的工作原理，是理解LSTM的最佳补充资源。


---


## 第1节：论文的历史背景与核心问题


### 1997 年的深度学习


LSTM 论文发表于 1997 年，远早于现代深度学习的复兴（2012 年 AlexNet）。在那个年代：


- GPU 计算尚未普及，训练大型网络非常困难
- 反向传播算法已经存在了十多年（Rumelhart et al., 1986），但深度网络的训练仍然不可靠
- RNN 被认为是处理序列数据的自然选择，但在实践中几乎无法学习超过 10 步的依赖关系
- Bengio et al. (1994) 已经从理论上分析了梯度消失问题，但没有提出根本性的解决方案


Hochreiter 和 Schmidhuber 的贡献不仅是提出了 LSTM 架构，更重要的是他们对问题的**精确诊断**——constant error flow 分析。


### 论文的核心问题


论文开篇就提出了一个尖锐的问题：**传统 RNN 的误差信号在时间上传播时会指数级衰减或爆炸，这使得学习长距离时间依赖变得不可能。**


论文用了相当多的篇幅来分析这个问题（Section 1--2），然后在 Section 3--4 提出了解决方案。我们在 Day 12 已经完成了问题分析，现在聚焦于解决方案。


---


## 第2节：Constant Error Flow——LSTM 的核心洞察


### 理想的误差传播


Hochreiter 和 Schmidhuber 提出了一个简洁而深刻的问题：**什么样的递推结构能让误差信号以常数量级传播？**


考虑一个单元 $j$
$s_j(t) = f_j(s_j(t-1), \ldots)$

---

# Chapter 15: GRU 与序列模型总结 (GRU and Chapter Summary)


> **本日目标**：掌握 GRU 的完整数学和设计直觉；深入比较 GRU 与 LSTM；理解双向 RNN 和深层 RNN；总结 RNN 家族的根本局限；为第六章（注意力机制）建立动机。


> **推荐视频**
> [StatQuest: LSTM vs GRU (10 min)](https://www.youtube.com/watch?v=8HyCNIVRbSU)
> 对比LSTM和GRU的区别，理解GRU如何简化LSTM结构。


---


## 第1节：GRU 的完整数学 (Gated Recurrent Unit)


### 设计动机


**门控循环单元 (Gated Recurrent Unit, GRU)** 由 Cho et al. (2014) 提出，动机非常直接：**LSTM 的 4 组参数和 2 个状态变量是否都是必要的？能不能设计一个更简洁的门控 RNN？**


GRU 的核心简化思路有两个：


1. **合并记忆单元和隐藏状态**：LSTM 有两个状态变量（$C_t$
2. **合并遗忘门和输入门**：LSTM 的遗忘门 $f_t$


### GRU 的四个公式


**公式一：更新门 (Update Gate)**


$\boxed{z_t = \sigma(W_z \cdot [h_{t-1}, x_t] + b_z)}$ht−1

---

# Chapter 16: 分布式语义 — 词向量的思想基础


> **课程定位**：Days 16--20（模块 2 后半段）
> **前置知识**：线性代数（矩阵分解、特征值分解）、概率论（极大似然估计、条件概率）、第四章的序列模型基础。本章假设读者熟悉因子模型 (factor models)、PCA 和协方差矩阵的概念。
> **本章目标**：从分布式假说出发，掌握 Word2Vec 和 GloVe 两大词向量算法的完整数学推导，理解它们之间的深层联系，并建立从离散符号到连续语义空间的直觉。


---


> **本日目标**：理解传统 NLP 表示方法的局限，掌握分布式假说的核心思想，建立从共现统计到语义表示的数学框架。


> **推荐视频**
> [李沐: Word2Vec (动手学深度学习系列, 35 min)](https://www.bilibili.com/video/BV18h411r7Z7/)
> 李沐详细讲解Word2Vec的Skip-gram和CBOW模型，配合代码实现。


---


## 16.1 语言学的起点：分布式假说 (Distributional Hypothesis)


在进入任何技术细节之前，让我们先理解一个语言学中的深刻观察。英国语言学家 J.R. Firth 在 1957 年写道：


> *"You shall know a word by the company it keeps."*
> （你可以通过一个词的伴随词来认识这个词。）


这就是**分布式假说 (distributional hypothesis)**：一个词的语义 (meaning) 由它出现的上下文 (context) 决定。如果两个词总是出现在相似的上下文中，那么它们的语义就应该相近。


这个假说有一个惊人的推论：**我们不需要人工定义语义，只需要观察词的共现模式 (co-occurrence patterns)，就能自动获取词义。**


让我们用一个经济学的例子来建立直觉。假设你从来没见过"monetary policy"和"interest rate"这两个词。但如果你发现它们总是出现在类似的上下文中——"the Federal Reserve..."、"...tightening cycle"、"...inflation expectations"——你就可以推断它们语义相关。这正是分布式假说的精髓。


### 经济学家的视角


分布式假说在经济学中有一个非常自然的类比。在资产定价中，你不会通过公司章程来定义一只股票的"特征"——你会通过观察它与其他股票和宏观变量的**共变动 (covariance)** 来推断它的风险因子暴露 (factor exposures)。两只股票的收益率如果总是对相同的宏观冲击做出相似反应（即出现在相似的"宏观上下文"中），那么它们就属于相似的"资产类别"。


分布式假说对语义做了完全类似的事情：通过观察词与词之间的共现关系来推断语义结构。


---


## 16.2 传统 NLP 表示方法：从离散到稀疏


在理解为什么需要词向量之前，让我们先看看传统方法是怎么做的，以及它们的局限在哪里。


### 独热编码 (One-Hot Encoding)


最直接的词表示方式是**独热编码**：假设词汇表 (vocabulary) 大小为 $V$
**具体例子**：假设我们有一个极小的词汇表 $\{\text{stock}, \text{equity}, \text{bond}, \text{banana}\}$
$\text{"stock"} = \begin{bmatrix} 1 \\ 0 \\ 0 \\ 0 \end{bmatrix}, \quad \text{"equity"} = \begin{bmatrix} 0 \\ 1 \\ 0 \\ 0 \end{bmatrix}, \quad \text{"bond"} = \begin{bmatrix} 0 \\ 0 \\ 1 \\ 0 \end{bmatrix}, \quad \text{"banana"} = \begin{bmatrix} 0 \\ 0 \\ 0 \\ 1 \end{bmatrix}$0100

---

# Chapter 17: -18：精读 Word2Vec — 从预测任务到语义空间


> **本日目标**：精读 Mikolov et al. (2013) 的两篇论文 *"Efficient Estimation of Word Representations in Vector Space"* 和 *"Distributed Representations of Words and Phrases and their Compositionality"*。完整推导 CBOW 和 Skip-gram 模型的数学形式，理解 softmax 计算瓶颈，掌握 negative sampling 的完整推导过程，了解 hierarchical softmax，并深入分析词向量代数结构（"king - man + woman = queen"）背后的数学原理。


> **论文信息**：


> - P02: Mikolov, T., Chen, K., Corrado, G., &#x26; Dean, J. (2013). *Efficient Estimation of Word Representations in Vector Space.* ICLR Workshop.
- P03: Mikolov, T., Sutskever, I., Chen, K., Corrado, G., &#x26; Dean, J. (2013). *Distributed Representations of Words and Phrases and their Compositionality.* NIPS.


> **推荐视频**
> [Stanford CS224N Lecture 1: Word Vectors (1 hr)](https://www.youtube.com/watch?v=8rXD5-xhemo)
> Chris Manning讲解词向量的理论基础和Word2Vec的数学推导。


---


## 17.1 核心思想：用预测任务学习表示


Day 16 中我们看到，LSA 通过显式地对共现矩阵做 SVD 来获取词向量。Word2Vec 采取了一个完全不同的策略：**通过设计一个简单的预测任务（prediction task），让词向量作为副产物被学出来。**


这个思想的精妙之处在于：我们并不真正关心预测任务本身的性能，我们关心的是在优化这个预测任务的过程中，模型参数（即词向量）所捕捉到的语义结构。


Word2Vec 提出了两种互为镜像的预测任务：


1. **CBOW (Continuous Bag-of-Words)**：给定上下文词，预测中心词
2. **Skip-gram**：给定中心词，预测上下文词


### 经济学家的视角


这种"通过预测学习表示"的思想在经济学中有自然的对应。考虑 VAR (Vector Autoregression) 模型：你训练模型预测下一期的宏观变量，但你真正关心的不是预测本身，而是模型参数所揭示的**脉冲响应 (impulse response)** 和 **Granger 因果结构**。同样，Word2Vec 的预测任务是手段，词向量中编码的语义结构才是目的。


---


## 17.2 CBOW 模型：从上下文预测中心词


### 模型架构


CBOW 的任务是：给定中心词 $w_t$
模型有三层：**输入层 → 投影层 → 输出层**。关键的设计决策是**没有隐藏层 (hidden layer)**，这大幅降低了计算复杂度。


**参数**：模型维护两个矩阵：


每个词有两个向量表示——这是一个重要的细节，在后面的 GloVe 分析中会再次出现。


### 前向传播


**Step 1**：将上下文窗口中的 $2c$
$\mathbf{h} = \frac{1}{2c} \sum_{-c \le j \le c, \, j \ne 0} \mathbf{v}_{w_{t+j}}$

---

# Chapter 19: 精读 GloVe — 从共现比值到全局向量


> **本日目标**：精读 Pennington, Socher &#x26; Manning (2014) 的 GloVe 论文。从共现概率比值 (co-occurrence probability ratio) 出发，逐步推导 GloVe 的目标函数，理解其加权函数的设计，并建立 GloVe 与 Word2Vec 之间的深层联系。


> **论文信息**：


> - P04: Pennington, J., Socher, R., &#x26; Manning, C.D. (2014). *GloVe: Global Vectors for Word Representation.* EMNLP.


> **推荐视频**
> [李沐: GloVe 论文精读 (30 min)](https://www.bilibili.com/video/BV1BK4y1W7Wz/)
> 讲解GloVe如何结合全局统计信息和局部上下文窗口。


---


## 19.1 GloVe 的核心洞察：共现概率的比值


GloVe 的出发点是一个简单而深刻的观察：**语义信息不是编码在共现概率本身中，而是编码在共现概率的比值 (ratio) 中。**


### 符号定义


设 $\mathbf{X}$


### 冰与蒸汽的例子：逐步推导


这是 GloVe 论文中最精彩的部分。让我们用 "ice"（冰）和 "steam"（蒸汽）作为目标词，用不同的探测词 (probe words) $k$
**问题**：我们想区分 ice 和 steam 的语义。直接看共现概率 $P(k \mid \text{ice})$
论文在 60 亿词的语料库上统计了以下数据（Table 1）：


|  |
|---|
||
||
| $P(k \mid \text{ice}) / P(k \mid \text{steam})$
**8.9** | **$8.5 \times 10^{-2}$ | **1.36** | **0.96** |


现在让我们逐个分析四个探测词：


**Case 1: $k = \text{solid}$（与 ice 相关，与 steam 无关）


- $P(\text{solid} \mid \text{ice}) = 1.9 \times 10^{-4}$
$P(\text{solid} \mid \text{steam}) = 2.2 \times 10^{-5}$
单独看这两个数字，很难判断"solid"与哪个更相关——它们都很小


**Case 2: $k = \text{gas}$（与 steam 相关，与 ice 无关）


- 比值 $= 6.6 \times 10^{-5} / 7.8 \times 10^{-4} = 0.085 \ll 1$
比值远小于 1，说明 gas 更多地与 steam 共现


**Case 3: $k = \text{water}$（与 ice 和 steam 都相关）


- 比值 $= 3.0 \times 10^{-3} / 2.2 \times 10^{-3} = 1.36 \approx 1$
比值接近 1，说明 water 与两者的关联强度差不多——它是一个**非区分性 (non-discriminative)** 的词


**Case 4: $k = \text{fashion}$（与 ice 和 steam 都无关）


- 比值 $= 1.7 \times 10^{-5} / 1.8 \times 10^{-5} = 0.96 \approx 1$
比值接近 1，因为 fashion 与两者都没什么关联——噪声相互抵消


### 关键结论


| 比值 $P(k \mid i) / P(k \mid j)$
含义 |
|---|
||
||
||


**比值做到了原始概率做不到的事情**：它自动消除了非区分性词汇（如 water 和 fashion）的噪声，只保留了真正区分两个目标词的信息。


### 经济学家的视角


这个比值的思想在经济学中有一个极好的类比：**差分回归 (difference-in-differences, DID)**。在 DID 中，你不是直接比较处理组和对照组的结果水平（这些水平受到很多共同因素的影响），而是比较它们的**变化量之差**，从而消除共同趋势。


GloVe 的共现比值做了完全类似的事情：不直接比较 $P(k \mid \text{ice})$

---


## 19.2 从比值到目标函数：完整推导


GloVe 论文的数学推导是一个优雅的"从约束到公式"的过程。让我们从头走一遍，补充所有代数细节。


### Step 1: 最一般的起点——三词函数


回顾 19.1 节的核心洞察：**共现概率的比值 $P_{ik}/P_{jk}$ 我们希望用词向量来编码这个比值。


设 $\mathbf{w} \in \mathbb{R}^d$
$F(\mathbf{w}_i, \mathbf{w}_j, \tilde{\mathbf{w}}_k) = \frac{P_{ik}}{P_{jk}} \tag{1}$

---

# Chapter 20: 回顾与前瞻 — 从分布式假说到上下文化嵌入


> **本日目标**：回顾词向量技术的完整发展脉络，建立从 count-based 到 prediction-based 方法的统一理解，深入分析静态词向量的根本局限（多义词问题），并预告下一章的上下文化嵌入 (contextualized embeddings)。


> **推荐视频**
> 无专门视频，推荐回顾Day 16-19的视频作为总结。


---


## 20.1 发展脉络：一条清晰的技术演进线


让我们退后一步，回顾本章四天的内容所描绘的完整发展线索。这条线索可以用一个简洁的逻辑链来概括：


$\text{分布式假说} \xrightarrow{\text{统计化}} \text{共现矩阵} \xrightarrow{\text{降维}} \text{SVD/LSA} \xrightarrow{\text{预测化}} \text{Word2Vec} \xrightarrow{\text{全局化}} \text{GloVe}$SVD/LSA预测化

---

# Chapter 21: 编码器-解码器框架 (The Encoder-Decoder Framework)


> **课程天数**：Day 21 -- Day 25
> **前置知识**：第四章（RNN/LSTM/GRU、梯度消失、门控机制）、第五章（词向量、分布式表示）
> **核心地位**：本章是从序列模型到 Transformer 的桥梁。注意力机制是整个现代 AI 最重要的数学构件之一——没有注意力，就没有 Transformer，就没有 GPT，就没有今天的大语言模型革命。


---


**📺 推荐视频**


[Jay Alammar: Visualizing A Neural Machine Translation Model (blog, 15 min read)](https://jalammar.github.io/visualizing-neural-machine-translation-mechanics-of-seq2seq-models-with-attention/)


用精美的可视化讲解seq2seq模型和注意力机制的工作原理。Jay Alammar的图解是理解编码器-解码器框架的最佳补充材料，能帮助你直观理解今天学习的上下文向量、解码过程等核心概念。


> **本日目标**：理解 Seq2Seq 问题的本质，掌握编码器-解码器架构的数学形式，深刻认识固定长度上下文向量带来的信息瓶颈，并了解这一框架的历史背景。


---


## 21.1 序列到序列问题 (Sequence-to-Sequence Problems)


### 什么是 Seq2Seq？


在第四章中，我们学习了 RNN 如何处理序列数据。但我们主要讨论的是**序列标注 (sequence labeling)** 或**序列分类 (sequence classification)** 这类任务——输入一个序列，输出一个标签或者等长的标签序列。然而，自然语言处理中有一大类更复杂的问题：**给定一个序列，生成另一个长度不同的序列**。这就是 **序列到序列 (sequence-to-sequence, Seq2Seq)** 问题。


形式化地说，给定输入序列 $\mathbf{x} = (x_1, x_2, \dots, x_{T_x})$
这类问题的典型代表包括：


| 任务 | 输入 | 输出 | 长度关系 |
|---|---|---|---|
| 机器翻译 (Machine Translation) | 英文句子 | 中文句子 | 不等长 |
| 文本摘要 (Summarization) | 长篇文章 | 简短摘要 |
| 对话系统 (Dialogue) | 用户问题 | 系统回答 | 不确定 |
| 语音识别 (Speech Recognition) | 音频帧序列 | 文字序列 | 不等长 |
| 代码生成 (Code Generation) | 自然语言描述 | 程序代码 | 不确定 |


### 为什么传统方法不够？


在 Seq2Seq 框架出现之前，这些问题——尤其是机器翻译——主要依赖**统计方法 (statistical methods)**。以机器翻译为例，传统的**统计机器翻译 (Statistical Machine Translation, SMT)** 系统依赖于：


这种方法需要大量的**人工特征工程 (feature engineering)**：词对齐 (word alignment)、短语表 (phrase table)、重排序模型 (reordering model) 等。每一个组件都需要单独设计和调优，整个系统极其复杂。


Seq2Seq 框架的革命性在于：**它用一个统一的端到端 (end-to-end) 神经网络取代了整个流水线**。不需要人工设计对齐规则，不需要短语表，不需要分别训练各个组件——一个模型，一次训练，完成全部工作。


> **经济学家的视角**：这个转变类似于从结构化计量模型到机器学习的转变。在结构化模型中，你需要先指定供给方程和需求方程的函数形式、识别策略、工具变量等——每一步都需要大量的领域知识和判断。而机器学习的思路是：给模型足够多的数据和足够灵活的函数形式，让它自己学出从输入到输出的映射。Seq2Seq 对机器翻译的革新，正是这种"从手工设计到端到端学习"哲学的体现。


---


## 21.2 编码器：压缩信息 (The Encoder: Compressing Information)


### 编码器的数学形式


编码器 (encoder) 的任务是：**读取整个输入序列，将其全部信息压缩成一个固定长度的向量表示**。


在 Sutskever et al. (2014) 和 Cho et al. (2014) 的原始设计中，编码器是一个 RNN（通常是 LSTM 或 GRU）。它按时间步逐个读取输入序列中的词（或 token），并在每一步更新其隐藏状态：


$h_t^{\text{enc}} = f_{\text{enc}}(x_t, h_{t-1}^{\text{enc}})$← Previous回顾与前瞻 — 从分布式假说到上下文化嵌入Next →论文精读 — Seq2Seq (Sutskever et al., 2014)•*编码器-解码器有个明显的瓶颈——整个句子被塞进一个固定向量。第 19 章精读 Sutskever 2014 那篇经典论文,看看工程上怎么把这条路走到尽头。

免费下载Socratopia · 不需要自己阅读 · 不需要懂书的语言

---

# Chapter 22: 论文精读 — Seq2Seq (Sutskever et al., 2014)


**📺 推荐视频**


[Yannic Kilcher: Sequence to Sequence Learning with Neural Networks (25 min)](https://www.youtube.com/watch?v=L8HKweZIOmg)


讲解Sutskever等人的开创性seq2seq论文。Yannic详细分析了论文的架构设计、输入反转技巧和实验结果，帮助你更深入理解这篇奠基性工作。


> **本日目标**：精读 *Sequence to Sequence Learning with Neural Networks*，理解其架构设计决策、关键实验技巧、核心结果，以及它为注意力机制的发明所留下的"接口"。


> **论文信息**：Sutskever, I., Vinyals, O., &#x26; Le, Q. V. (2014). Sequence to Sequence Learning with Neural Networks. *Advances in Neural Information Processing Systems (NeurIPS)*, 27.


---


## 22.1 论文背景与动机


### 2014 年的机器翻译格局


要理解 Sutskever et al. (2014) 的贡献，必须了解 2014 年时机器翻译的技术格局。当时的主流方法是**短语基统计机器翻译 (Phrase-Based Statistical Machine Translation, PBSMT)**，其代表系统是 Moses (Koehn et al., 2007)。这类系统经过了近 20 年的精心工程优化，包含大量手工设计的组件：


- **词对齐模型 (Word Alignment)**：IBM Models 1--5 (Brown et al., 1993)
- **短语抽取 (Phrase Extraction)**：从对齐结果中抽取翻译短语对
- **语言模型 (Language Model)**：n-gram 模型，通常是 5-gram Kneser-Ney
- **调序模型 (Reordering Model)**：处理不同语言的语序差异
- **参数调优 (Tuning)**：MERT (Minimum Error Rate Training)


整个流水线极其复杂，每个组件都需要专家知识来设计和调优。


在这个背景下，Sutskever 等人提出了一个大胆的问题：**能否用一个简单的端到端神经网络来完成整个翻译任务？**


### 前置工作


论文的直接前辈包括：


- **Kalchbrenner &#x26; Blunsom (2013)**：提出了用卷积神经网络做编码器、RNN 做解码器的翻译框架
- **Cho et al. (2014)**：提出了 RNN Encoder-Decoder 框架和 GRU（Day 21 已讨论）
- **Graves (2013)**：展示了 RNN 可以生成复杂的序列（手写体生成）


Sutskever 等人的关键贡献不在于提出全新的理论，而在于**工程规模和实验验证**——他们第一次在大规模翻译任务上证明了神经网络方法的竞争力。


---


## 22.2 模型架构：深层 LSTM


### 架构概览


Sutskever 等人选择了以下架构：


- **编码器**：4 层 LSTM（每层 1000 个隐藏单元）
- **解码器**：4 层 LSTM（每层 1000 个隐藏单元）
- **词向量维度**：1000
- **输出层**：softmax，词汇表大小 80,000（源语言和目标语言各 80,000）
- **总参数量**：约 3.84 亿（384 million）


用数学符号表示这个 4 层 LSTM 编码器：


**第 1 层**：


$h_t^{(1)} = \text{LSTM}^{(1)}(e(x_t), h_{t-1}^{(1)})$← Previous编码器-解码器框架 (The Encoder-Decoder Framework)Next →注意力机制的数学 (The Mathematics of Attention) (Days 23–24)•*Seq2Seq 打开了大门,但瓶颈还在那。第 20 章讲注意力机制的数学,那是解决瓶颈的关键一步,也是通向 Transformer 的前奏。

免费下载Socratopia · 不需要自己阅读 · 不需要懂书的语言

---

# Chapter 23: 注意力机制的数学 (The Mathematics of Attention) (Days 23–24)


> **推荐视频**


> [李沐: 注意力机制 (40 min)](https://www.bilibili.com/video/BV1Kq4y1H7FL/)


> 系统讲解注意力机制的数学原理，包括Bahdanau和Luong注意力的区别。李沐老师从Q-K-V框架出发，详细推导各种注意力分数函数，与本节内容高度契合，强烈推荐配合学习。


> **本日目标**：彻底掌握注意力机制的数学基础。理解 Query-Key-Value 框架中每个组件的含义和直觉；推导加性注意力、点积注意力和缩放点积注意力；理解 softmax 归一化的作用和性质；通过一个完整的手算例子内化注意力的计算过程。


> **注意**：本节内容较多，安排两天完成。Day 23 覆盖 Q-K-V 框架和各种注意力分数函数；Day 24 覆盖完整的 worked example 和注意力的多种解读视角。


---


## 23.1 注意力的核心直觉 (Core Intuition)


### 从固定向量到动态关注


在 Day 21 中，我们看到原始 Seq2Seq 的核心问题：解码器在每一步都使用**同一个**上下文向量 $\mathbf{c}$
注意力机制的核心改进极其简洁：**让解码器在每一步使用一个不同的上下文向量 $\mathbf{c}_t$，这个向量是编码器所有隐藏状态的**加权组合**，权重由当前解码步骤的"需求"动态决定。


$\mathbf{c}_t = \sum_{i=1}^{T_x} \alpha_{t,i} \, h_i^{\text{enc}}$

---

# Chapter 25: 论文精读 — Bahdanau Attention (2014)


**📺 推荐视频**


[StatQuest: Attention for Neural Networks, Clearly Explained (16 min)](https://www.youtube.com/watch?v=PSs6nxngL6k)


用简单例子讲解注意力机制的直觉和计算过程。在精读Bahdanau论文之前，这个视频能帮助你建立清晰的直觉，理解注意力如何在翻译任务中"软对齐"源语言和目标语言。


> **本日目标**：精读注意力机制的奠基论文 *Neural Machine Translation by Jointly Learning to Align and Translate*，理解其动机、架构设计（双向编码器、对齐模型）、完整的数学推导、经典的 Figure 3 可视化、实验结果，以及它在深度学习历史中的里程碑地位。


> **论文信息**：Bahdanau, D., Cho, K., &#x26; Bengio, Y. (2014). Neural Machine Translation by Jointly Learning to Align and Translate. *arXiv:1409.0473*. Published at ICLR 2015.


---


## 25.1 论文的历史定位


### 一篇改变一切的论文


如果要在深度学习的历史中选出十篇最重要的论文，Bahdanau et al. (2014) 几乎一定在列。这篇论文**第一次**在深度学习的序列模型中引入了注意力机制 (attention mechanism)，解决了编码器-解码器框架的固定长度瓶颈问题，并在机器翻译上取得了突破性结果。


更重要的是，这篇论文开创的注意力思想后来演化为：


- **Luong attention** (2015)：简化和推广注意力变体
- **Self-attention** (2016--2017)：让序列关注自身
- **Transformer** (Vaswani et al., 2017)：完全基于注意力的架构
- **BERT, GPT, and beyond** (2018--)：注意力机制成为所有现代大语言模型的核心


从 Bahdanau 的加性注意力到 GPT-4 的多头自注意力，核心的数学逻辑没有改变——都是"计算相似度 → 归一化 → 加权求和"的三步框架。Bahdanau 论文是这条演化链的起点。


### 论文的直接前辈


论文引言中明确引用了两篇直接前辈（我们在 Day 21-22 中已详细讨论）：


1. **Cho et al. (2014)**：提出了 RNN Encoder-Decoder 框架和 GRU
2. **Sutskever et al. (2014)**：用深层 LSTM 实现了端到端翻译


Bahdanau 等人明确指出了这两项工作的**共同弱点**：


> *"A potential issue with this encoder-decoder approach is that a neural network needs to be able to compress all the necessary information of a source sentence into a fixed-length vector."*


> （编码器-解码器方法的一个潜在问题是：神经网络需要将源句子的全部必要信息压缩到一个固定长度的向量中。）


这正是我们在 Day 21 中详细分析的信息瓶颈问题。Bahdanau 的论文就是对这个问题的直接回答。


---


## 25.2 核心创新：让解码器"回头看"


### 从固定向量到动态查阅


Bahdanau 等人的核心洞察可以用一句话概括：**不要把所有信息压缩到一个向量里；让解码器在每一步都能回头查阅编码器在每个位置的完整状态。**


在原始 Seq2Seq 中：


$\mathbf{c} = h_{T_x}^{\text{enc}} \quad \text{（固定的——所有解码步骤共享同一个上下文）}$

---

# Chapter 26: 自注意力 (Self-Attention) 完全解析


> **对应课程**：模块 3，Day 26–30
> **前置知识**：第六章（注意力机制）、第三章（深度学习技术，尤其是残差连接与归一化）
> **核心论文**：Vaswani et al. (2017), *Attention Is All You Need*


---


**写在前面**


如果整个 90 天课程有一个"重心"，那就是这一章。


Transformer 架构自 2017 年提出以来，彻底重塑了人工智能的面貌。GPT、BERT、Claude、Gemini、LLaMA——你听说过的每一个大语言模型 (Large Language Model, LLM) 都建立在 Transformer 之上。它的影响已经远远超出了自然语言处理 (Natural Language Processing, NLP)，延伸到计算机视觉 (Vision Transformer)、蛋白质结构预测 (AlphaFold 2)、时间序列预测、甚至数学证明。


作为经济学家，你可以把 Transformer 的地位类比为 Arrow-Debreu 一般均衡模型——它不只是一个具体的工具，而是一整套思维框架，后续几乎所有工作都在这个框架上展开。正如 Arrow-Debreu 模型将市场均衡问题统一为不动点的存在性证明，Transformer 将序列建模问题统一为注意力矩阵的计算。


本章将带你从零开始，完整、严谨地理解 Transformer 的每一个组件。我们不会跳过任何数学细节——这些细节值得你花整整五天来掌握。


---


**📺 推荐视频**


[3Blue1Brown: Attention in transformers, visually explained (26 min)](https://www.youtube.com/watch?v=eMlx5fFNoYc)


Grant用精美的可视化讲解自注意力机制，这是理解Transformer的最佳入门视频。强烈建议在学习本节之前或之后观看，能极大帮助你建立对自注意力的几何直觉和计算流程的理解。


> **本日目标**：从数学第一原理推导 Scaled Dot-Product Attention，完成完整的数值计算实例，深入理解 $\sqrt{d_k}$ 缩放因子的方差分析证明，并将自注意力与 RNN 进行系统比较。

---

# Chapter 27: Multi-Head Attention 与位置编码 (Positional Encoding)


**📺 推荐视频**


[Jay Alammar: The Illustrated Transformer (blog, 20 min read)](https://jalammar.github.io/illustrated-transformer/)


用图解方式讲解Transformer的multi-head attention和位置编码。Jay Alammar的可视化是理解多头注意力如何并行工作、以及位置编码如何注入序列信息的最佳补充材料。


> **本日目标**：理解 Multi-Head Attention 的完整数学公式与参数效率设计，通过 $h=2$


---


## 27.1 Multi-Head Attention：为什么需要多个头？


### 单头注意力的局限


考虑这样一个句子：


> "The central bank didn't raise the interest rate because **it** was concerned about recession."


"it" 这个词同时存在多种需要关注的关系：


- **指代关系 (coreference)**：它指代 "central bank"
- **语义关系 (semantic)**：它与 "concerned" 构成主语-谓语对应
- **因果关系 (causal)**：它通过 "because" 与前半句的"不加息"形成因果链
- **句法关系 (syntactic)**：它在从句中的主语位置


如果只有一个注意力头，它必须用一组 $W^Q, W^K, W^V$
> **经济学家的视角**：这就像用单一指标 (single index) 衡量经济状况。GDP 是一个重要指标，但它无法同时反映就业率、通胀率、基尼系数等多维信息。如果你只能看 GDP，你会错过很多关键信号。Multi-Head Attention 就像构建一个**多指标仪表盘**——每个"头"专注于一个维度。


### 核心思想


Multi-Head Attention 的解决方案优雅而直接：


**让多个独立的注意力头分别在不同的子空间 (subspace) 中学习不同类型的关系模式，然后将它们的输出合并。**


每个头拥有自己的投影矩阵 $W_i^Q, W_i^K, W_i^V$

---


## 27.2 Multi-Head Attention 的完整数学


Multi-Head Attention 是 Transformer 架构的核心创新之一。它通过在多个低维子空间中并行计算注意力，让模型能够同时关注不同类型的语义关系。下面我们从数学公式到维度分析，完整推导其计算流程。


### 完整的数学公式与推导


**输入设定**


给定输入矩阵：


在自注意力 (self-attention) 中，$Q = K = V = X$
**步骤 1：投影到多个子空间**


对于第 $i$


执行线性投影：


$Q_i = Q W_i^Q \in \mathbb{R}^{n \times d_k}$

---

# Chapter 28: Transformer 完整架构


**📺 推荐视频**


[Yannic Kilcher: Attention Is All You Need (35 min)](https://www.youtube.com/watch?v=iDulhoQ2pro)


详细讲解Transformer论文的每个细节。Yannic逐一分析了编码器-解码器架构、masked attention、cross-attention和FFN的设计选择，是深入理解完整架构的绝佳资源。


> **本日目标**：将 Day 26-27 学习的所有组件拼装为完整的 Transformer 架构。逐层追踪信息流和维度变化，深入理解 Masked Self-Attention（自回归掩码）、Cross-Attention（编码器-解码器桥梁）、Feed-Forward Network（知识存储模块）、残差连接 (Residual Connection) 的设计逻辑。


---


## 28.1 全局架构概览


原始 Transformer (Vaswani et al., 2017) 采用**编码器-解码器** (Encoder-Decoder) 结构，为序列到序列 (Seq2Seq) 任务设计（如机器翻译）。


完整架构的核心参数（base 模型）：


| 参数 | 符号 | 值 |
|---|---|---|
| 模型维度 | $d_{\text{model}}$
512 |
| 注意力头数 | $h$
8 |
| 每头维度 | $d_k = d_v$
64 |
| FFN 隐藏维度 | $d_{ff}$
2048 |
| 编码器层数 | $N_{\text{enc}}$
6 |
| 解码器层数 | $N_{\text{dec}}$
6 |
| 词汇表大小 | $\|V\|$
~37,000 (WMT) |
| Dropout 率 | $p_{\text{drop}}$
0.1 |


以下我们将逐层、逐组件地追踪一个完整的前向传播 (forward pass)。


---


## 28.2 ��码器 (Encoder)


### 输入处理


**第一步：Token Embedding**


输入序列（如 "I love economics"）经分词 (tokenization) 后得到 token ID 序列 $[t_1, t_2, \ldots, t_n]$
$E = \text{Embedding}([t_1, \ldots, t_n]) \in \mathbb{R}^{n \times d_{\text{model}}}$：

---

# Chapter 29: "Attention Is All You Need" 精读 (Vaswani et al., 2017) (Days 29–30)


> **本两日目标**：逐节精读现代 AI 最重要的单篇论文。对每个 Section 进行深入分析，特别关注 Table 1 的架构对比（为什么自注意力在三个维度上都有优势）、训练细节（Adam warmup schedule、label smoothing 的数学原理）、以及这篇论文为什么彻底改变了整个人工智能领域。


---


## 29.1 历史背景：2017 年之前的世界


### 序列建模的困境


2017 年之前，序列到序列 (Seq2Seq) 模型的标准架构是：


$\text{RNN/LSTM 编码器} + \text{RNN/LSTM 解码器} + \text{Attention (Bahdanau 或 Luong)}$

---

# 第七章总结


## 全章知识图谱


```
第七章：Transformer 架构
│
├── Day 26: 自注意力
│   ├── Self-Attention: Q,K,V 全部来自同一序列
│   ├── Scaled Dot-Product: softmax(QK^T/√d_k)V
│   ├── √d_k 证明: Var(q^Tk) = d_k → 缩放归一化为 1
│   ├── 数值实例: 4 tokens, d=3, 完整手算
│   ├── O(n²d) 复杂度: n² 是长序列瓶颈
│   └── 置换等变性: 不感知顺序 → 需要位置编码
│
├── Day 27: Multi-Head Attention 与位置编码
│   ├── 多头: h 个独立子空间, d_k = d_model/h
│   ├── 参数效率: 总参数 4d²_model, 几乎免费获得多模式
│   ├── 正弦 PE: sin/cos 多频率编码
│   ├── 线性变换证明: PE_{pos+k} = M_k · PE_{pos} (旋转矩阵)
│   ├── 后续: 可学习 PE → RoPE
│   └── LayerNorm vs BatchNorm: 独立于 batch 和序列长度
│
├── Day 28: 完整架构
│   ├── 编码器: Self-Attn → Add&#x26;Norm → FFN → Add&#x26;Norm × 6
│   ├── 解码器: Masked Self-Attn → Cross-Attn → FFN × 6
│   ├── Masked Attention: 上三角 -∞ 实现自回归
│   ├── Cross-Attention: Q(解码器) + K,V(编码器) 的桥梁
│   ├── FFN: 逐位置 512→2048→512, 知识存储模块
│   ├── 残差连接: 信息高速公路, 梯度直通路径
│   └── 参数量: base ≈ 63M
│
└── Days 29-30: "Attention Is All You Need" 精读
    ├── 历史: RNN 瓶颈 → 完全去除递归
    ├── Table 1: 三维架构对比 (计算/并行/路径)
    ├── 训练: Adam + warmup + dropout + label smoothing
    ├── 结果: EN-DE 28.4 BLEU, 8×P100 训练 3.5 天
    └── 影响: 通用性 + 规模化 + 预训练 → 现代 AI 基石
```


## 关键公式速查


$\text{Attention}(Q,K,V) = \text{softmax}\!\left(\frac{QK^{\!\top}}{\sqrt{d_k}}\right)\!V$

---

# Chapter 31: 预训练的思想革命


> **对应课程**：模块 4，Day 31–38
> **前置知识**：第七章（Transformer 架构）、第六章（注意力机制）、第五章（词向量）
> **核心论文**：Devlin et al. (2018) *BERT*; Radford et al. (2018) *GPT-1*


---


**写在前面**


如果说 Transformer 是一台通用引擎，那么预训练范式就是告诉我们如何"驾驶"这台引擎。2018 年是 NLP 历史上的分水岭：BERT 和 GPT-1 几乎同时发表，分别用 Transformer 的编码器和解码器走出了两条截然不同的技术路线。一条通向"深度理解"，一条通向"无限生成"。两条路线的竞争、分化、与最终融合，构成了过去六年 AI 领域最重要的叙事主线。


本章将用八天的时间（Day 31–38），带你完整、深入地理解预训练范式的思想基础、两篇奠基论文的技术细节、三种架构变体的比较、语言模型的数学基础、以及文本生成的采样策略。这些内容构成了理解后续一切（Scaling Laws、RLHF、推理能力）的基石。


---


> **本日目标**：理解 transfer learning 的核心动机；掌握三种预训练目标（MLM、自回归 LM、NSP）的设计哲学；理解预训练为什么有效；建立从 Word2Vec 到 BERT/GPT 的历史脉络。


> **推荐视频**：[3Blue1Brown: But what is a GPT? (27 min)](https://www.youtube.com/watch?v=wjZofJX0v4M) - Grant用可视化方式讲解GPT的工作原理，包括预训练和自回归生成


---


## 第1节：从"任务专用"到"先通识后专业" — Transfer Learning


### NLP 的"前预训练时代"


在 2018 年之前，NLP 领域的标准做法是：每遇到一个新任务，就从头训练一个模型。情感分析需要一个模型，命名实体识别需要另一个模型，问答系统又需要一个完全不同的模型。这些模型之间几乎不共享任何知识。


这种做法的低效显而易见。想象一下：如果每次写一篇新的经济学论文，你都要从学习微积分和统计学开始，那学术生产力将低到令人绝望。更糟糕的是，许多 NLP 任务的标注数据极其稀缺——比如法律文本分类、生物医学关系抽取——从头训练一个模型几乎不可能取得好的效果。


**Transfer learning（迁移学习）** 的核心思想打破了这种困境：


$\underbrace{\text{大规模无标注数据}}_{\text{Pre-training（预训练）}} \longrightarrow \underbrace{\text{小规模标注数据}}_{\text{Fine-tuning（微调）}}$

---

# Chapter 32: BERT 论文精读 (Days 32–33)


> **本日目标**：精读 Devlin et al. (2018) "BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding"；深入理解 MLM 的设计细节（15% mask、80/10/10 策略）；掌握 BERT 的架构、输入表示与微调范式；理解 BERT 为何被称为 NLP 的 "ImageNet moment"。


> **论文信息**：Devlin, Chang, Lee, Toutanova (2018). Google AI Language.


> **推荐视频**：[Yannic Kilcher: BERT explained (30 min)](https://www.youtube.com/watch?v=-9evrZnBorM) - 详细讲解BERT的masked language modeling和双向编码器架构


---


## 第1节：NLP 的 ImageNet Moment


### BERT 发布时的震撼


2018 年 10 月，BERT 论文在 arXiv 上发布，整个 NLP 社区为之震动。原因很简单：**一个模型，同时在 11 个不同的 NLP 基准任务上刷新了 state-of-the-art**。这 11 个任务涵盖了 NLP 的几乎所有核心方向：


- **GLUE benchmark**（General Language Understanding Evaluation）：8 个自然语言理解任务的综合评测
- **SQuAD v1.1 / v2.0**：阅读理解/问答
- **SWAG**：常识推理


BERT 不是在某一个任务上小幅提升——它是在**所有任务**上**大幅超越**所有先前方法。在 GLUE 上，BERT 将平均分从 71.0（此前最好的系统）提升到 80.5，一次性提升了 9.5 个百分点。在 SQuAD v1.1 上，BERT 的 F1 分数超过了人类表现。


这种"一个模型统治所有任务"的现象在 NLP 中前所未有。在 CV 领域，ImageNet 预训练的 CNN 在 2012 年后实现了类似的突破——一个预训练模型可以迁移到几乎所有视觉任务。因此，NLP 社区将 BERT 的发布称为 **"NLP's ImageNet moment"**。


### BERT 的全称与核心理念


BERT 的全称是 **Bidirectional Encoder Representations from Transformers**。这个名字的每一个词都很重要：


- **Bidirectional**：双向——这是 BERT 的核心创新，区别于 GPT 的单向
- **Encoder**：使用 Transformer 的编码器（而非解码器）
- **Representations**：学习通用的语言表示，而非直接解决某个具体任务
- **Transformers**：基于 Transformer 架构（而非 LSTM）


BERT 的核心理念可以用一句话概括：**通过在 Transformer 编码器上进行双向预训练，学习深度的、上下文相关的语言表示，然后通过简单的微调将这些表示迁移到各种下游任务。**


---


## 第2节：双向预训练的关键突破


### 为什么双向性如此重要？


在 BERT 之前，预训练语言模型面临一个根本性的两难困境：


**方案 A：从左到右的语言模型**（如 GPT-1）


模型只能看到左侧上下文。对于句子 "I went to the bank to deposit my ___"，模型在预测最后一个词时只能利用左侧信息。虽然在这个例子中左侧上下文已经足够（"deposit" 暗示了金融语境），但在很多情况下，右侧上下文是不可或缺的。


考虑："I accessed the bank ___"


- 如果右侧上下文是 "to withdraw cash"，那"bank"指银行
- 如果右侧上下文是 "to sit by the river"，那"bank"指河岸


单向模型在处理"bank"这个位置时完全无法利用右侧的消歧信息。


**方案 B：分别训练两个方向，然后拼接**（如 ELMo）


ELMo 的做法是独立训练一个从左到右和一个从右到左的 LSTM，然后将两个方向的隐藏状态拼接起来。但这种"拼接式双向"有严重缺陷：两个方向之间没有深层交互。在每一层中，前向 LSTM 的计算完全不知道后向 LSTM 在做什么，反之亦然。这不是真正的双向——它只是两个单向模型的简单叠加。


**方案 C：BERT 的 MLM——真正的双向**


BERT 通过 MLM 巧妙地实现了真正的双向预训练。关键洞察在于：如果你用的是标准语言模型（预测下一个词），那么在 Transformer 编码器中使用双向注意力会导致一个致命问题——**信息泄露（information leakage）**。模型可以通过注意力机制直接"看到"它需要预测的词，使得预测任务变得毫无意义。


MLM 通过"遮住"要预测的词来解决这个问题。被遮住的词在输入中被替换为 [MASK] 标记，模型必须根据周围的上下文——**同时包括左侧和右侧**——来预测被遮住的词。由于被遮住的词在输入中已经被替换，双向注意力不会导致信息泄露。


$\text{标准 LM：} \quad P(w_t \mid w_1, \ldots, w_{t-1}) \quad \text{（只看左边）}$

---

# Chapter 34: GPT-1 论文精读


> **本日目标**：精读 Radford et al. (2018) "Improving Language Understanding by Generative Pre-Training"；深入理解自回归预训练 + 微调的技术路线；掌握 GPT-1 的任务特定输入变换（task-specific input transformations）；全面对比 BERT 与 GPT-1 的设计哲学。


> **论文信息**：Radford, Narasimhan, Salimans, Sutskever (2018). OpenAI.


> **推荐视频**：[Jay Alammar: The Illustrated GPT-2 (blog, 25 min read)](https://jalammar.github.io/illustrated-gpt2/) - 用图解方式讲解GPT-2的架构和生成过程


---


## 第1节：GPT-1 的核心思想


### "生成式预训练"


GPT 的全称是 **Generative Pre-Training**，这个名字直接揭示了其核心理念：用**生成式**的方式（即自回归语言模型）来做预训练。


GPT-1 的出发点与 BERT 相同：如何利用大规模无标注文本来提升 NLP 任务的性能？但 GPT-1 选择了一条更"自然"的路线——直接训练一个语言模型。语言模型是 NLP 中最古老、最基础的任务之一，从 Shannon (1948) 的信息论工作开始就已存在。GPT-1 的创新不在于语言模型本身，而在于将其与 Transformer 架构和微调方法相结合，形成了一个完整的"预训练 + 微调"框架。


### 两阶段框架


GPT-1 的方法分为两个清晰的阶段：


**阶段一：无监督预训练**


在大规模无标注文本上训练一个自回归语言模型。给定一个 token 序列 $\{u_1, u_2, \ldots, u_n\}$
$\mathcal{L}_1(\mathcal{U}) = \sum_{i} \log P(u_i \mid u_{i-k}, \ldots, u_{i-1}; \Theta)$← PreviousBERT 论文精读 (Days 32–33)Next →Encoder vs Decoder vs Encoder-Decoder 与分词技术•*把 GPT-1 和 BERT 的设计哲学对照看完，你就能体会'为什么 Decoder-only 最终赢了'这件事在 2018 年其实已经埋下伏笔。

免费下载Socratopia · 不需要自己阅读 · 不需要懂书的语言

---

# Chapter 35: Encoder vs Decoder vs Encoder-Decoder 与分词技术


> **本日目标**：深入对比三种 Transformer 变体的架构、信息流与适用场景；理解 Decoder-only 为何成为主流；掌握 BPE 分词算法的完整过程（含手工推演示例）；了解 WordPiece 和 SentencePiece 的核心差异。


> **推荐视频**：[Andrej Karpathy: Let's build GPT from scratch (2 hr)](https://www.youtube.com/watch?v=kCc8FmEb1nY) - 从零开始手写GPT，深入理解每个组件的实现细节（可选，适合想动手实践的读者）


---


## 第1节：三种 Transformer 变体的深入分析


### Encoder-only（BERT 系列）


**架构特征**：使用完整的双向自注意力（bidirectional self-attention）。注意力矩阵中没有任何掩码——每个 token 都可以自由地关注序列中的所有其他 token（包括自己左边和右边的）。


**信息流**：


```
输入: [CLS] The cat sat on the mat [SEP]

注意力模式（每个位置可以看到所有位置）:
        [CLS] The  cat  sat  on   the  mat  [SEP]
[CLS]    ●    ●    ●    ●    ●    ●    ●    ●
The      ●    ●    ●    ●    ●    ●    ●    ●
cat      ●    ●    ●    ●    ●    ●    ●    ●
sat      ●    ●    ●    ●    ●    ●    ●    ●
on       ●    ●    ●    ●    ●    ●    ●    ●
the      ●    ●    ●    ●    ●    ●    ●    ●
mat      ●    ●    ●    ●    ●    ●    ●    ●
[SEP]    ●    ●    ●    ●    ●    ●    ●    ●

输出: 每个位置得到一个上下文相关的表示向量
```


**代表模型**：BERT、RoBERTa、ALBERT、ELECTRA、DeBERTa


**擅长任务**：自然语言理解 (NLU)——文本分类、命名实体识别 (NER)、语义相似度、阅读理解（抽取式）。这些任务的共同特征是：模型需要"理解"输入文本，然后输出一个分类标签或从输入中抽取一个片段。


**核心限制**：**无法自然地生成文本**。由于训练时使用的是 MLM（完形填空），模型没有学过"从左到右逐词生成"的能力。虽然可以通过迭代式填空来勉强生成文本（如 BERT 的 iterative decoding），但效果远不如自回归模型自然。


### Decoder-only（GPT 系列）


**架构特征**：使用带 causal mask（因果掩码）的自注意力。每个位置只能关注自己和左侧的位置，不能"看到"右侧的未来 token。注意力矩阵是一个下三角矩阵。


**信息流**：


```
输入: &#x3C;BOS> The cat sat on the mat

注意力模式（每个位置只能看到自己和左边）:
        &#x3C;BOS> The  cat  sat  on   the  mat
&#x3C;BOS>    ●
The      ●    ●
cat      ●    ●    ●
sat      ●    ●    ●    ●
on       ●    ●    ●    ●    ●
the      ●    ●    ●    ●    ●    ●
mat      ●    ●    ●    ●    ●    ●    ●

输出: 每个位置预测下一个 token
       → The  cat  sat  on   the  mat  &#x3C;EOS>
```


**代表模型**：GPT-1/2/3/4、LLaMA、Mistral、Claude、Gemini


**擅长任务**：文本生成 (NLG)——续写、对话、翻译、摘要、代码编写。更重要的是，通过"一切任务都是文本生成"的统一范式，Decoder-only 模型可以处理几乎所有 NLP 任务，包括传统上被认为是"理解"任务的分类和抽取。


**核心优势**：


1. 天然的生成能力——训练目标就是"预测下一个词"
2. 统一的任务接口——输入一段 prompt，输出一段文本
3. 可以直接进行 in-context learning（上下文学习），不需要微调


### Encoder-Decoder（T5、BART）


**架构特征**：完整保留了原始 Transformer 的编码器-解码器结构。编码器使用双向注意力处理输入，解码器使用因果注意力生成输出，两者之间通过 cross-attention 连接。


**信息流**：


```
编码器输入: "translate English to German: The house is wonderful"

编码器（双向注意力）:
  → 生成编码器表示 H

解码器输入: "&#x3C;BOS> Das Haus ist wunderbar"

解码器每一层:
  1. Masked Self-Attention（只看自己和左边的已生成 token）
  2. Cross-Attention（查阅编码器表示 H）
  3. FFN

解码器输出: "Das Haus ist wunderbar &#x3C;EOS>"
```


**代表模型**：T5 (Text-to-Text Transfer Transformer)、BART、mBART、mT5、Flan-T5


**T5 的核心思想**：T5 将所有 NLP 任务统一为 "text-to-text" 格式。无论是分类、翻译、摘要还是问答，都被表述为"给定一段输入文本，生成一段输出文本"：


```
分类:    "sst2 sentence: this movie is great"  →  "positive"
翻译:    "translate English to German: That is good"  →  "Das ist gut"
摘要:    "summarize: [长文本]"  →  "短摘要"
问答:    "question: What is the capital? context: France..."  →  "Paris"
```


T5 通过在输入前添加 task prefix（任务前缀）来区分不同任务。这种设计的优雅之处在于：**同一个模型结构、同一个训练目标、同一个解码过程，可以处理所有任务。**


### 三种变体的系统对比


| 维度 | Encoder-only | Decoder-only | Encoder-Decoder |
|---|---|---|---|
| 注意力方向 | 完全双向 | 因果（单向） | 编码器双向 + 解码器因果 |
| 预训练目标 | MLM | 自回归 LM | 多样：span corruption (T5)、denoising (BART) |
| 核心能力 | 理解 | 生成（通过 prompt 也可理解） | 理解 + 生成 |
| 参数效率 | 所有参数都用于编码 | 所有参数都用于生成 | 编码器和解码器各分一半参数 |
| 推理效率 | 一次前向传播 | 自回归生成（逐 token） | 编码器一次 + 解码器自回归 |
| 代表模型 | BERT, RoBERTa | GPT, LLaMA, Claude | T5, BART |


---


## 第2节：为什么 Decoder-only 最终胜出？


### 四个关键原因


在 2018-2019 年间，这三种架构各有拥趸。但到 2023 年，几乎所有最先进的大语言模型——GPT-4、Claude、Gemini、LLaMA——都是 Decoder-only 架构。这个收敛不是偶然的，而是有深层原因的。


**原因一：生成能力的统一性**


Decoder-only 模型的自回归生成能力可以覆盖几乎所有任务类型。分类任务可以通过生成类别标签来完成（"positive" 或 "negative"）；翻译可以通过生成目标语言来完成；问答可以通过生成答案来完成。这种统一性极大简化了系统设计。


相比之下，Encoder-only 模型需要为每个任务设计不同的输出头；Encoder-Decoder 模型虽然也能生成，但参数被分割给了编码器和解码器，效率较低。


**原因二：In-context learning 的涌现**


GPT-3 (2020) 发现了一个惊人的现象：当 Decoder-only 模型足够大时，它可以在不更新任何参数的情况下，仅通过 prompt 中的少量示例就学会新任务。这种 in-context learning 能力极大地提高了模型的通用性——不需要为每个任务微调一个模型。


这种能力似乎与 Decoder-only 架构的自回归特性紧密相关——模型在预训练时就在不断地从上下文中提取模式并做出预测，这天然地赋予了它"从示例中学习"的能力。


**原因三：计算效率与 KV Cache**


在推理时，Decoder-only 模型可以使用 **KV Cache**（键值缓存）来加速生成：每生成一个新 token 时，只需计算新 token 的 Q、K、V，而之前所有 token 的 K、V 可以直接从缓存中读取，避免重复计算。


Encoder-Decoder 模型也可以缓存编码器的输出，但解码器中的 cross-attention 层增加了额外的复杂性和内存开销。


**原因四：Scaling 的简洁性**


Decoder-only 架构只有一种注意力机制（masked self-attention），结构更简洁。当扩大模型规模时，只需统一增加层数、隐藏维度等参数，不需要在编码器和解码器之间权衡参数分配。实践表明，这种简洁性在极大规模下（100B+ 参数）带来了更好的训练稳定性。


### Encoder-Decoder 并未完全消亡


尽管 Decoder-only 成为了主流，Encoder-Decoder 架构在某些场景下仍有优势：


- **机器翻译**：编码器可以充分理解源语言，解码器专注于生成目标语言。Encoder-Decoder 在翻译质量上仍具竞争力。
- **语音识别**：Whisper 使用 Encoder-Decoder 架构，编码器处理音频特征，解码器生成文本。
- **中等规模模型**：Flan-T5 等模型在 10B 参数以下的规模上，仍然是性价比很高的选择。


> **经济学家的视角**


> 三种架构的竞争与最终收敛是一个经典的**产业标准化**案例。经济学中，Farrell &#x26; Saloner (1985) 分析了技术标准竞争中"安装基础"（installed base）和"网络外部性"（network externalities）的作用。Decoder-only 架构的胜出具有类似特征：


> 1. **正反馈循环**：Decoder-only 模型越成功 → 越多研究者和工程师学习使用 → 越多工具和优化技术被开发 → 模型越成功
2. **规模经济**：Decoder-only 架构在大规模下表现最好 → 头部公司（OpenAI, Google, Anthropic）都选择它 → 大量计算投入进一步证明了它的优势
3. **赢者通吃**：一旦 Decoder-only 成为"默认选择"，切换到其他架构的成本（重新训练、重新优化）就变得非常高


> 这是否意味着 Decoder-only 是"客观最优"的架构？不一定。正如 QWERTY 键盘不一定是最优的键盘布局，技术标准的收敛有时更多反映了路径依赖和网络效应，而非纯粹的技术优越性。


---


## 第3节：分词 (Tokenization) — 从文本到 Token


### 为什么分词如此重要？


语言模型不直接处理字符串——它们处理的是离散的 **token** 序列。如何将原始文本切分为 token，即分词（tokenization），是一个看似基础却影响深远的设计选择。


分词方案直接影响：


- **词汇表大小**：决定了 Embedding 层的参数量（词汇表 $\times$
**序列长度**：同样的文本，不同分词方案可能产生长度差异很大的 token 序列
- **OOV 问题**：能否处理训练时未见过的新词
- **模型的"认知粒度"**：模型在什么粒度上"思考"——字符、子词还是完整词


### 三种粒度的比较


**字符级 (Character-level)**


以单个字符为单位。英文词汇表极小（~100 个字符），无 OOV 问题，但序列过长（"understanding" 变成 13 个 token），学习效率极低。


**词级 (Word-level)**


以空格或标点分割的完整词为单位。直觉自然，但面临严重的 OOV 问题：任何新词、罕见词（如 "transformerization"）、拼写错误（如 "trnasformer"）都无法处理。且词汇表庞大（通常 >100K），Embedding 层参数量过大。


**子词级 (Subword-level)**


在字符和词之间取折中。核心思想是：**常见词保持完整，罕见词被切分为有意义的子单元**。例如：


```
"unhappiness"  →  "un" + "happi" + "ness"
"transformers" →  "transform" + "ers"
"COVID19"      →  "CO" + "VID" + "19"
```


子词分词是当前所有主流模型的选择。三种主要的子词算法是 BPE、WordPiece 和 SentencePiece。


### BPE (Byte-Pair Encoding) — 完整算法推演


BPE 最初是一种数据压缩算法（Gage, 1994），被 Sennrich et al. (2016) 引入 NLP。它是 GPT 系列使用的分词算法。


**算法思路**：从字符级别开始，反复合并最频繁出现的相邻字符对（bigram），直到达到目标词汇表大小。


**完整的手工推演示例**：


假设我们的训练语料库中有以下词频统计（每个词末尾加上特殊符号 `_` 表示词的结束）：


```
"low_"   : 出现 5 次
"lower_" : 出现 2 次
"newest_": 出现 6 次
"widest_": 出现 3 次
```


**初始词汇表**（所有单个字符）：


$V_0 = \{l, o, w, e, r, n, s, t, i, d, \_\}$

---

# Chapter 36: 语言模型的数学 (Days 36–37)


> **本日目标**：掌握自回归语言模型的概率基础（链式法则分解）；完整推导交叉熵损失与困惑度之间的关系；理解 temperature 参数对概率分布的影响并给出数值示例；掌握 Top-k、Top-p (nucleus) 采样和 Beam search 的完整算法。


> **推荐视频**：[Stanford CS224N: Language Models (1 hr)](https://www.youtube.com/watch?v=wzfWHP6SXxY) - 系统讲解语言模型的数学基础，包括perplexity和困惑度的计算


---


## 第1节：自回归分解 — 语言建模的概率基础


### 链式法则：精确的恒等式


语言模型的数学基础是概率论中的 **chain rule of probability（链式法则）**。一个文本序列 $w_1, w_2, \ldots, w_n$
$P(w_1, w_2, \ldots, w_n) = P(w_1) \cdot P(w_2 \mid w_1) \cdot P(w_3 \mid w_1, w_2) \cdots P(w_n \mid w_1, \ldots, w_{n-1})$

---

# Chapter 38: 复习与综合


> **本日目标**：回顾整章核心概念；建立从预训练思想到具体模型到数学基础的完整知识网络；通过综合练习巩固理解。


---


## 第1节：本章知识网络


### 三条主线


回顾整个第八章（Day 31–37），内容沿三条主线展开：


**主线一：预训练思想的建立与演化**


```
Day 31: 为什么需要预训练？ → Transfer learning → 预训练目标（MLM, LM, NSP）
        → 为什么有效（自监督学习 = MLE）→ 历史脉络 Word2Vec → ELMo → ULMFiT → BERT/GPT
```


核心洞察：**语言建模是一种极其高效的自监督学习方式，"预测下一个词"迫使模型学习语法、语义、世界知识和推理能力。**


**主线二：两篇奠基论文与架构选择**


```
Days 32-33: BERT 精读 → MLM 的设计细节（15%, 80/10/10）→ 输入表示 → 微调范式 → 11 个 SOTA
Day 34:     GPT-1 精读 → 自回归预训练 → 任务特定输入变换 → 辅助 LM 损失 → 零样本能力
Day 35:     三种架构变体对比 → Decoder-only 胜出的四个原因 → BPE/WordPiece/SentencePiece 分词
```


核心洞察：**BERT 和 GPT 代表了两种哲学——理解 vs. 生成。短期看 BERT 在基准上胜出，长期看 GPT 因生成统一性和 scaling 特性成为主流。**


**主线三：语言模型的数学基础**


```
Days 36-37: 自回归分解（链式法则）→ 交叉熵损失 = MLE = 最小化 KL 散度
            → 困惑度（交叉熵的指数变换）→ Temperature → Top-k / Top-p → Beam search
```


核心洞察：**语言模型的训练和推理都建立在严格的概率框架上。训练是密度估计（MLE），推理是从学到的分布中采样。**


### 概念间的关联


本章的概念不是孤立的，它们之间有深刻的内在联系：


| 联系 | 解释 |
|---|---|
| MLM ↔ 双向注意力 | MLM 通过遮蔽使双向注意力成为可能（避免信息泄露） |
| 自回归 LM ↔ 因果掩码 | 自回归目标要求因果掩码，确保模型只看左侧上下文 |
| 交叉熵 ↔ MLE | 最小化交叉熵 = 最大似然估计，两者数学上完全等价 |
| 困惑度 ↔ 交叉熵 | PPL = exp(CE)，提供了更直觉的度量 |
| Temperature ↔ softmax | Temperature 通过缩放 logits 控制 softmax 的尖锐度 |
| Top-p ↔ 上下文不确定性 | Top-p 的自适应性匹配了自然语言中不确定性的变化 |
| 预训练数据量 ↔ 迁移能力 | 更大更多样的预训练数据 → 更强的下游迁移能力 |
| Decoder-only ↔ Scaling | 简洁的架构在极大规模下更稳定，scaling 特性更好 |


---


## 第2节：本章关键公式速查


**预训练目标**


$\mathcal{L}_{\text{LM}} = -\sum_{t=1}^{T} \log P_\theta(w_t \mid w_1, \ldots, w_{t-1}) \quad \text{（自回归 LM / GPT）}$← Previous语言模型的数学 (Days 36–37)Next →Scaling Laws 精读（上）—— 核心发现与三维度框架•*把三条主线合成一张网以后，下一章的 Scaling Laws 才有意义——因为只有先知道'这些模型长什么样'，我们才能问'再放大会怎样'。

免费下载Socratopia · 不需要自己阅读 · 不需要懂书的语言

---

# Chapter 39: Scaling Laws 精读（上）—— 核心发现与三维度框架


> **课程定位**：Days 39-48（共 10 天）


> **前置知识**：第七章 Transformer 架构与自注意力机制 (self-attention)；第八章预训练范式 (pre-training paradigm)、BERT 与 GPT-1；交叉熵损失 (cross-entropy loss)；链式法则 (chain rule of probability)。


> **本章目标**：本章是从"理解 Transformer 如何工作"到"理解大语言模型为何如此强大"的关键转折点。我们将回答三个核心问题：(1) 模型性能与规模之间是否存在可预测的定量关系？ (2) 规模增长是否带来质的飞跃——即所谓的"涌现能力"？ (3) 模型如何在不更新参数的情况下"学习"新任务（In-Context Learning）？对经济学博士而言，本章本质上是 AI 的**生产函数理论**、**相变理论**和**理性预期理论**的统一叙事。


---


> **今日论文**：Kaplan, J., McCandlish, S., Henighan, T., Brown, T.B., Chess, B., Child, R., Gray, S., Radford, A., Wu, J., &#x26; Amodei, D. (2020). *Scaling Laws for Neural Language Models.* arXiv:2001.08361.


> **推荐视频**：[Yannic Kilcher: Scaling Laws for Neural Language Models (40 min)](https://www.youtube.com/watch?v=W1JJYZDVfvY) - 讲解Kaplan等人发现的神经语言模型规模定律


## 39.1 论文背景：为什么研究 Scaling Laws？


在 2020 年之前，深度学习领域有一种弥漫的"炼金术"气质——训练一个模型需要多大、多久、用多少数据，很大程度上依赖经验直觉和反复试错。Kaplan 等人的论文试图改变这一状况，将语言模型训练从"炼金术"推向"化学"——找到**可重复、可预测的定量规律**。


这篇论文的核心贡献可以用一句话概括：**语言模型的测试损失与模型规模之间存在简洁而精确的幂律关系 (power law)，这种关系在七个数量级以上的范围内成立。**


### 论文结构导览


论文的关键部分如下（建议精读顺序）：


| 章节 | 内容 | 重要性 |
|---|---|---|
| Section 1 | 核心发现总结（6 条要点） | 必读——整篇论文的精华浓缩 |
| Section 2 | 实验设置：数据集、架构、训练细节 | 快读——理解实验基础 |
| Section 3 | 三个维度的独立 scaling laws | 精读——幂律的实证证据 |
| Section 4 | 对架构超参数（depth vs. width 等）的不敏感性 | 精读——一个违反直觉的发现 |
| Section 5 | 计算最优 (compute-optimal) 配置 | 精读——实际应用价值最大 |
| Section 6 | 联合 scaling law：$L(N, D)$
精读——统一的理论框架 |
| Appendix | 详细的拟合过程和误差分析 | 选读——数学细节 |


### 六条核心发现


论文在 Section 1.1 列出了六条关键发现，我们逐条解读：


**发现一：性能与规模的平滑幂律关系 (Smooth power laws)**


$L(X) = \left(\frac{X_c}{X}\right)^{\alpha_X}$

---

# Chapter 40: Scaling Laws 精读（下）—— 计算最优配置与 Chinchilla 修正


> **今日论文**（补充）：Hoffmann, J., Borgeaud, S., Mensch, A., Bucknall, E., Cai, T., Rutherford, E., ... &#x26; Sifre, L. (2022). *Training Compute-Optimal Large Language Models.* arXiv:2203.15556.


> **推荐视频**：[Yannic Kilcher: Chinchilla Paper Explained (35 min)](https://www.youtube.com/watch?v=bmeF9XYm7yQ) - 讲解DeepMind的Chinchilla论文如何修正scaling laws


## 40.1 Kaplan 的计算最优方案回顾


Day 39 中我们介绍了 Kaplan 等人的发现六：给定固定计算预算 $C$
$N^*(C) \propto C^{0.73}, \qquad D^*(C) \propto C^{0.27}$
$D^*_{\text{Chinchilla}} = 20 N^* \approx 1.41 \times 10^{12} \approx 1.4\text{T tokens}$

---

# Chapter 41: GPT-2 精读 —— 标题即论点


> **今日论文**：Radford, A., Wu, J., Child, R., Luan, D., Amodei, D., &#x26; Sutskever, I. (2019). *Language Models are Unsupervised Multitask Learners.* OpenAI Blog.


> **推荐视频**：[Yannic Kilcher: GPT-2 Paper Explained (30 min)](https://www.youtube.com/watch?v=T0I88NhR_9M) - 讲解GPT-2的"Language Models are Unsupervised Multitask Learners"核心思想


## 41.1 论文标题的深意


GPT-2 论文的标题 "Language Models are Unsupervised Multitask Learners" 是一个精心构造的论点 (thesis statement)，每个词都值得咀嚼：


- **Language Models**：不是"分类器"、不是"翻译系统"，而是最朴素的语言模型——下一个 token 预测器
- **are**：不是 "can be" 或 "might become"，而是 "are"——这是一个**现在时的事实陈述**
- **Unsupervised**：不需要任何标注数据 (labeled data)，纯粹从原始文本中学习
- **Multitask**：不是单任务，而是多任务——同一个模型可以执行翻译、摘要、问答等多种任务
- **Learners**：它们已经"学会了"这些任务，而非需要被"教会"


这个标题直接挑战了当时的主流范式。2019 年，NLP 的标准做法是"预训练 + 微调" (pre-train + fine-tune)：先在大规模无标注数据上预训练（如 BERT），再在每个具体任务的标注数据上微调。GPT-2 的论点是：**如果模型足够大、数据足够好，甚至微调也不需要。**


## 41.2 核心思想：任务即条件概率


### 理论基础


GPT-2 的核心观察是：**任何有监督任务都可以被表述为条件语言模型的特例。**


一个翻译任务 $P(\text{French} | \text{English})$
形式化地写：


$P(y | x, \text{task}) = P(\text{output} | \text{prompt containing task description and input})$
**上下文长度扩展**：从 GPT-1 的 512 token 扩展到 1024 token。
**词表大小**：使用 BPE (Byte-Pair Encoding) 构建了 50,257 个 token 的词表（Day 47 将详细讨论 BPE）。

---