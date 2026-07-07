# Chapter 8: Model Evaluation — Are We Learning or Memorizing?


In Chapter 7, our sentiment classifier achieved 91% training accuracy and 85% test accuracy. In Chapter 6, our regularized house price model "explained 73% of variance" on the training data. But every number we've reported so far has been slightly informal — we haven't established a rigorous methodology for measuring whether our models actually generalize.


This chapter fills that gap. Proper model evaluation is not a detail — it is the foundation of trustworthy machine learning. Every major ML deployment failure can be traced to some form of evaluation error: testing on data that was somehow seen during training, using the wrong metric for the problem, or reporting optimistic numbers that fall apart in production.


## 8.1 The Fundamental Evaluation Principle


The goal of a supervised learning model is to perform well on **new, unseen data** from the same distribution as the training data. Crucially: this means you can never use data to both learn patterns *and* estimate how well you've learned.


This leads to the core principle:


> **The test set must be completely isolated from all model development decisions — including hyperparameter tuning, feature selection, and architecture choices.**


Any time you look at test set performance and adjust your model accordingly, you are effectively training on the test set. The test error estimate is then too optimistic — it no longer reflects true generalization performance.


In practice, this means:


- **Training set**: used to optimize model parameters (minimize the loss)
- **Validation set**: used to tune hyperparameters and make model selection decisions
- **Test set**: locked away until the final evaluation; used exactly once


Many ML papers and Kaggle competitions have been criticized for overfitting to the test set — reporting numbers that look great on the specific test examples used but wouldn't hold up on genuinely new data.


## 8.2 Train/Validation/Test Splits


### Definition: Train/Validation/Test Split


Given a labeled dataset of $m$
- **Training set** (~70%): Used to fit model parameters
- **Validation set** (~15%): Used for hyperparameter tuning and model selection
- **Test set** (~15%): Used once for final performance reporting


A typical split might be 70/15/15 or 60/20/20, depending on the total dataset size.


**For small datasets:** With $m &#x3C; 1000$
**For large datasets:** With $m > 100,000$
**Stratification:** For classification with imbalanced classes, use *stratified* splits: ensure each split has the same class proportions as the full dataset. A random split on a dataset with 95% class 0 and 5% class 1 might produce a test set with no class-1 examples.


**Temporal ordering:** For time series data (stock prices, user behavior), *never* randomly shuffle before splitting. Put the earliest data in training, middle in validation, last in test. A model that "learns" from future data to predict the past is useless in production.


## 8.3 Cross-Validation


When the dataset is small, a single train/validation split can give noisy estimates. **$k$ provides a more reliable estimate.


### Definition: k-Fold Cross-Validation


$\text{CV error} = \frac{1}{k}\sum_{i=1}^k \text{error}_i$ — same units as the target; most interpretable