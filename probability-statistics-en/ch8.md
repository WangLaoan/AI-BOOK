# Chapter 8: The Normal Distribution and the Bell Curve


A survey of 10,000 adult Americans measures height, SAT scores, blood pressure, stock returns, and measurement errors in laboratory experiments. In virtually every case, the histogram of the data forms a familiar shape: tall in the middle, tapering symmetrically on both sides. The bell curve.


Why does this shape appear everywhere? We'll understand the deep reason in Chapter 11. For now, let's learn the mathematical structure of this crucial distribution — the tools that will power confidence intervals, t-tests, and regression in the chapters ahead.


## 8.1 The Normal Distribution


### Definition: Normal Distribution


A random variable $X$
$f(x) = \frac{1}{\sigma\sqrt{2\pi}} \exp\left(-\frac{(x-\mu)^2}{2\sigma^2}\right), \quad x \in \mathbb{R}$