# Chapter 7: Classification — Logistic Regression and Softmax


Linear regression predicts a continuous number — house prices, temperature, stock returns. But many of the most important ML problems are not about predicting numbers. Is this email spam or legitimate? Will this loan default? Is this tumor malignant or benign? Is this movie review positive or negative?


These are **classification** problems: the output is a *category*, not a number.


In this chapter, we build two fundamental classification models — logistic regression for binary classification and softmax regression for multi-class problems — and apply them to the first appearance of our second running thread: sentiment analysis.


## 7.1 From Regression to Classification


At first, it seems like you could just use linear regression: predict $y \in \{0, 1\}$
Suppose you train a linear model to predict spam (1) or not-spam (0). The model produces outputs like $\hat{y} = 0.73$
What we want is a model that outputs a *probability* $\hat{p} = P(y=1 | \mathbf{x})$
The key design question is: how do we map a linear function $\mathbf{w}^\top \mathbf{x}$
## 7.2 The Logistic Function


### Definition: Logistic (Sigmoid) Function


$\sigma(z) = \frac{1}{1 + e^{-z}}$