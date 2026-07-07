# Chapter 5: Linear Regression — Learning a Line Through Data


Suppose you're a real estate agent and you need to estimate the price of a house before it goes on the market. You have data on 500 recent house sales: each sale recorded the house's square footage, number of bedrooms, age, and the actual sale price. How would you use this data to price a new house?


One approach: find the simplest relationship between the features and the price that fits the data well. Draw a line (or a plane in higher dimensions) through the data. That, in essence, is linear regression.


Linear regression is the foundation on which nearly all of machine learning is built. It is simple enough to understand completely — and complex enough that its three derivations (geometric, probabilistic, and optimization-based) each reveal something different about the structure of learning.


## 5.1 The House Price Dataset — Thread A Begins


*[Thread A: House Price Prediction — A1: Introducing the dataset and fitting linear regression]*


Throughout the rest of this book, we will track a running dataset: 500 houses in a mid-sized city, each described by:


| Feature | Variable | Units |
|---|---|---|
| Living area | $x_1$
square feet |
| Number of bedrooms | $x_2$
count |
| House age | $x_3$
years |
| Garage spaces | $x_4$
count |
| Sale price (label) | $y$
USD thousands |


A few rows from the dataset:


||
|---|
| 1,450 | 3 | 15 | 1 | 245 |
| 2,100 | 4 | 5 | 2 | 389 |
| 980 | 2 | 42 | 0 | 178 |
| 3,200 | 5 | 3 | 2 | 521 |
| 1,650 | 3 | 22 | 1 | 287 |


Before building any model, observe the data. Larger houses ($x_1$
In this chapter, we'll build a linear model for this data, find the optimal weights, and interpret what the model has learned.


## 5.2 The Linear Model


### Definition: Linear Regression Model


Given a feature vector $\mathbf{x} = (x_1, x_2, \ldots, x_n)$
$\hat{y} = w_0 + w_1 x_1 + w_2 x_2 + \cdots + w_n x_n = w_0 + \mathbf{w}_{1:n}^\top \mathbf{x}$, which has the same units as $y$