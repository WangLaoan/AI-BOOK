# Chapter 7: Confidence Intervals — The Most Misunderstood Concept in Statistics


In the spring of 2021, vaccine manufacturers around the world published efficacy numbers for their COVID-19 vaccines. One major report read: "Vaccine efficacy was 94.1% (95% CI: 89.3%–96.8%) against symptomatic COVID-19." Billions of people saw or heard numbers like this. Almost none of them understood what the "95% CI" part meant.


This is not a failure of the public — it is a failure of statistics education. Confidence intervals are routinely taught and reported but rarely explained correctly. Even trained scientists, doctors, and policy analysts commonly hold one or more of five distinct misconceptions about what confidence intervals actually say.


Getting confidence intervals right matters enormously. A drug approved based on a trial with a confidence interval that just barely excluded zero is very different from one approved with an interval far from zero and narrow. A climate model's temperature prediction with a 95% CI of 1.5°C to 4.5°C is a very different statement than one with a CI of 2.8°C to 3.2°C. The width of the interval is often the most important number in a study — and it is routinely ignored in favor of the point estimate.


## 7.1 What a Confidence Interval Actually Is


Let's build this carefully. Suppose you want to estimate the true mean height $\mu$
$\bar{X} \sim \mathcal{N}\left(\mu, \frac{\sigma^2}{n}\right)$ cm.