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