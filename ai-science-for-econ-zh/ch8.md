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