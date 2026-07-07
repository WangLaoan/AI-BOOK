# Chapter 7: The Frequentist Confidence-Interval Frame — What "95% Confidence" Actually Says


A pollster reports: "60% of voters approve of the governor, with a margin of error of plus or minus 3 percentage points at 95% confidence." A news outlet translates this for readers: "We are 95% confident the true approval rate is between 57% and 63%." Both the pollster and the outlet have done their jobs reasonably; the language is conventional.


But the conventional language hides a problem. What does "95% confident" actually mean? Almost every student arrives at Layer II with the same answer: *there is a 95% probability that the true approval rate is between 57% and 63%*. This answer is wrong in the frequentist framework that the AP exam uses and that this book teaches. It is a Bayesian answer dressed in frequentist clothing, and the AP rubric specifically deducts points for it.


This chapter explains what "95% confidence" actually means, why the standard intuitive interpretation is wrong, and how to talk about confidence intervals in a way that the rubric accepts. The conceptual move is subtle enough that we will spend one chapter on the framework (this one) and a second chapter (Chapter 8) just on cataloging the misinterpretations and providing rubric-safe alternatives.


If you remember one thing from this chapter, remember this: in the frequentist framework, **the 95% is a property of the procedure, not a property of any particular interval**. Once you have computed your specific interval (57%, 63%), the true parameter either is or is not inside it; there is no probability about it. The 95% lives in the imagined long run of repeating the procedure on different random samples.


## 7.1 The Basic Construction of a Confidence Interval


A confidence interval has three pieces:


$\text{point estimate} \pm (\text{critical value}) \times (\text{standard error})$