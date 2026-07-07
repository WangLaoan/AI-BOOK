# Chapter 5: 反向传播：深度学习的引擎


**📺 推荐视频**


[3Blue1Brown: What is backpropagation really doing? (13 min)](https://www.youtube.com/watch?v=Ilg3gGewQ5U)


用可视化方式讲解反向传播的本质——如何通过链式法则高效计算梯度。这个视频比纯数学推导更容易理解，能帮助你建立对反向传播工作原理的直觉。如果需要更深入的数学细节，可以继续看他的 [Backpropagation calculus (10 min)](https://www.youtube.com/watch?v=tIeHLnjs5U8)。


## 第6节：链式法则复习 (Chain Rule Review)


### 一元链式法则


反向传播 (backpropagation) 的全部数学基础就是微积分中的**链式法则** (chain rule)。在深入网络的反向传播之前，让我们彻底复习这个工具。


**一元链式法则**：如果 $y = f(u)$
$\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} = f'(g(x)) \cdot g'(x)$0.1−0.20.3