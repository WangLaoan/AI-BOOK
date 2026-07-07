# Chapter 9: Decision Trees — Learning by Asking Questions


The linear models we've built so far — linear regression, logistic regression — draw straight lines through data. They're interpretable, efficient, and principled. But the world isn't always linear.


Consider this pattern in the house price data: small houses in premium neighborhoods sometimes cost more than large houses in average neighborhoods. Size and price don't have a simple linear relationship — the relationship depends on the interaction between size *and* neighborhood. A linear model can struggle to capture this.


A decision tree takes a completely different approach. Instead of fitting a line, it asks questions: "Is the square footage above 2,000? If yes, is the neighborhood quality above 7? If yes, predict $420,000. If no, predict $310,000." It partitions the feature space into rectangular regions, assigning a constant prediction to each region.


This is remarkably flexible — and remarkably interpretable.


## 9.1 The Core Idea: Recursive Partitioning


### Definition: Decision Tree


A **decision tree** is a hierarchical model that makes predictions by asking a series of yes/no questions about the input features. Each internal node tests a feature; each branch corresponds to a test outcome; each leaf node contains a prediction.


For regression, the prediction at each leaf is the mean of training examples reaching that leaf. For classification, it's the majority class (or a class probability distribution).


The tree is built by **recursive partitioning**: at each node, choose the feature and split value that best separates the data according to some criterion. Recurse on each resulting subset until a stopping criterion is met.


**Example tree for house price prediction:**


```
Is area > 1800 sq ft?
├── No: Is age &#x3C; 20 years?
│   ├── Yes: Predict $295,000
│   └── No: Predict $218,000
└── Yes: Is neighborhood_quality > 7?
    ├── Yes: Predict $475,000
    └── No: Predict $345,000
```


Each leaf represents a group of similar houses, and the prediction is their average price. The tree has identified that:


- Smaller, newer houses are mid-range
- Smaller, older houses are the cheapest
- Large houses in good neighborhoods are the most expensive
- Large houses in average neighborhoods are a middle tier


This is a non-linear, non-monotone relationship that no linear model could capture as simply.


## 9.2 How to Build a Tree: Split Selection


The central question: at each node, which feature and split value should we choose?


We want splits that make the resulting subsets as "pure" as possible — either nearly all one class (classification) or with small variance around a constant (regression).


### Definition: Gini Impurity


For classification, the **Gini impurity** of a node containing examples from $K$
$G = \sum_{k=1}^K p_k(1 - p_k) = 1 - \sum_{k=1}^K p_k^2$← PreviousModel Evaluation — Are We Learning or Memorizing?Next →Ensemble Methods — Wisdom of the Crowd•*A single tree is twitchy but readable — a coin whose flip side is exactly what ensembles exploit. Next chapter we stack and boost them into something far more powerful.

Download FreeSocratopia · No reading required · No language barrier