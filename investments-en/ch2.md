# Chapter 2: Mean-Variance Optimization and Markowitz


A 25-year-old graduate student named Harry Markowitz spent the afternoon of an unremarkable day in 1950 in the University of Chicago library, looking for a dissertation topic. He had been reading John Burr Williams' *The Theory of Investment Value*, which argued that the value of a stock was the present value of its expected future dividends. Williams' argument was internally consistent and felt incomplete in a way Markowitz could not at first articulate.


Then he saw it. If the value of a stock is the present value of its expected dividends, then an investor who wanted to maximize value should simply put all of their money into the stock with the highest expected return. No one actually did this. Why not?


The obvious answer was that the future was uncertain. But Williams had no formal place for uncertainty in his framework. Markowitz needed to put it there. By the time he finished his dissertation, "Portfolio Selection" had become the founding document of modern portfolio theory, and the simple idea that risk and return must be traded off against each other had been formalized into a piece of mathematics that, three decades later, would earn its author a Nobel Prize.


This chapter derives that piece of mathematics rigorously, and then explains why no working portfolio manager uses Markowitz unmodified. The contradiction is not embarrassing for either side. The framework is foundational; the modifications are necessary; both are correct in their domain.


## 2.1 The setup, from first principles


Suppose an investor must choose how to allocate one dollar across $N$
Each asset $i$
The portfolio's expected return is:


$\mu_p = \mathbf{w}^\top \boldsymbol{\mu} = \sum_{i=1}^N w_i \mu_i$.