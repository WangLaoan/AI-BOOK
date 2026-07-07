# Chapter 6: Estimation — What Are We Even Estimating?


In the previous chapter, we proved that sample means converge to true means. But this raised a question we quietly glossed over: what is the "true mean" we are trying to estimate? Where does it come from? And why is the sample mean the right estimator to use — are there alternatives, and could they be better?


These are questions about **estimation**, and they are more subtle than they appear.


Consider this: you want to estimate the median household income in a city. You survey 200 households and compute the sample mean income. Is the sample mean the right estimator for the population median income? (No — the sample mean and sample median are both estimators of different population parameters.) What if you believe the distribution of incomes is skewed? What if you want an estimator that is robust to a few very high-income outliers?


Or consider this: you want to estimate the probability that a customer clicks on an advertisement, given their demographic profile. You observe 50 customers from a specific group and find that 3 clicked. Your estimate is 3/50 = 6%. But is 6% the best estimate? Could a Bayesian approach — incorporating prior knowledge about click-through rates in similar groups — give you a better answer?


This chapter develops the conceptual framework for thinking about estimation: what makes an estimator good, what alternatives exist, and how the Bootstrap gives us a radically general way to quantify uncertainty in any estimator.


## 6.1 Parameters and Estimators


The first distinction to get clear is between what we want to know and how we estimate it.


### Definition: Parameter


A **parameter** is a numerical characteristic of a population or data-generating process. It is the truth we want to learn about. Parameters are typically unknown and unobservable — they describe the whole population, which we can never fully observe.


Examples:


### Definition: Estimator


An **estimator** is a function of the sample data that we use to make a guess about a parameter. It is a recipe: "here is how to compute a number from your sample that we hope is close to the parameter."


The result of applying an estimator to a specific dataset is an **estimate** — a single number. The estimator (as a function) is a random variable, because its value changes across different samples drawn from the same population.


Notation convention: we often use "hat" notation for estimators. $\hat{\mu}$
Examples:


- The **sample mean** $\bar{X} = \frac{1}{n}\sum_{i=1}^n X_i$
The **sample proportion** $\hat{p} = k/n$
The **sample median** is an estimator of the population median


Different estimators of the same parameter can have different properties. This is the central question of estimation theory: which estimator should you use, and what makes one better than another?


## 6.2 Properties of Good Estimators


What does it mean for an estimator to be "good"? There are three classical properties.


### Bias


The **bias** of an estimator $\hat{\theta}$
$\text{Bias}(\hat{\theta}) = E[\hat{\theta}] - \theta$8.3±1.96×1.27=8.3±2.49≈(5.8,10.8)