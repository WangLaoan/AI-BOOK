# Chapter 6: Regularization — Controlling Complexity


In Chapter 5, we fit a linear regression model to predict house prices and got $R^2 = 0.73$
Imagine adding more features to the model: school rating, proximity to park, number of windows, wall color, last renovation year, tax history... With enough features, a linear model can fit the 500 training houses perfectly ($R^2 = 1.0$
This is overfitting. And regularization is the set of techniques for preventing it.


## 6.1 The Overfitting Problem


Let's make overfitting concrete. Suppose we have 500 training houses but add 600 features — more features than examples. The data matrix $X \in \mathbb{R}^{500 \times 600}$
Even with fewer features than examples, if the features are too numerous or noisy, the model starts fitting random patterns. The model's weights grow large in magnitude, "compensating" for each other. For example, a weight of +50 on one feature and -49 on a highly correlated feature achieves a small *net* effect but introduces enormous variance.


The solution is **regularization**: add a penalty on the size of the weights to the loss function. Large weights cost extra. This forces the model to only use features that are genuinely predictive, with a penalty for complexity.


## 6.2 Ridge Regression (L2 Regularization)


### Definition: Ridge Regression


**Ridge regression** adds an $\ell_2$
$L_{\text{ridge}}(\mathbf{w}) = \frac{1}{m}\|X\mathbf{w} - \mathbf{y}\|^2 + \lambda \|\mathbf{w}\|^2 = \frac{1}{m}\sum_{i=1}^m (y_i - \mathbf{w}^\top \mathbf{x}_i)^2 + \lambda \sum_{j=1}^n w_j^2$← PreviousLinear Regression — Learning a Line Through DataNext →Classification — Logistic Regression and Softmax•*The diamond versus the circle — that single geometric image explains why lasso zeroes out features and ridge merely shrinks them. Keep it in mind; the same idea reappears whenever we control complexity later.

Download FreeSocratopia · No reading required · No language barrier