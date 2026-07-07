# Chapter 2: Variability vs. Bias — Two Different Reasons Data Misleads


Picture two archers shooting at a target. The first archer's arrows scatter widely all around the bullseye; some high, some low, some left, some right. Average them and the average lands very close to the center. The second archer's arrows cluster tightly together, but a foot to the right of the bullseye. Average them and the average lands a foot to the right.


If you had to bet money on the next arrow being closer to the bullseye, which archer would you pick? Most people pick the second. The shots are *tight*. They're consistent. The first archer's shots are all over the place; that looks worse.


This intuition is exactly backwards if you happen to be a statistician. The first archer has the disease that more data can cure. The second archer has the disease that more data cannot touch. The first archer is *variable*. The second archer is *biased*. These two words name the two great ways a study can go wrong, and learning to tell them apart is what this chapter is for.


## 2.1 Two Different Kinds of Being Wrong


Suppose a researcher wants to estimate the average daily screen time of U.S. teenagers. He runs a small pilot survey and reports an average of 7 hours per day. The next month, he runs an independent pilot survey, drawn the same way, and reports 5 hours per day. The truth, let us suppose, is 6 hours per day.


There are two things you might say about this researcher's tools.


The first thing you might say is that they are *variable*: each survey gives a different number, and the spread of those numbers around the truth is wide. The two surveys don't agree with each other. Running another one might give 8 or 4 or 7.5. There's nothing systematically wrong here; the average of many such surveys would settle in around 6; but any one survey could land far from the truth just by random luck of who happened to be sampled.


The second thing you might say is that they are *biased*: every survey, no matter how many times you run it, tends to land on the wrong side of the truth in a particular direction. If the researcher's methodology consistently undersamples heavy users (perhaps because heavy users are too busy on their phones to respond), every estimate will be too low, every time. Averaging many such surveys doesn't help. The system has a tilt.


These two failure modes are not the same. They have different signatures, different cures, and different reasons to fear them. The hardest mistake students make is to talk about "the error" in a study as a single number. Error has structure. It splits into a *variability* component and a *bias* component, and treating those two components as one thing is the source of much bad reasoning.


### Definition: Random Variability (or "Variance")


**Random variability** is the part of a study's error that is unsystematic; it changes from one repetition of the study to the next, and across many repetitions it averages out to zero in any particular direction.


In plain language: variability is the kind of being-wrong that *doesn't have a direction*. It's noise. It's the difference between two surveys that, given a different roll of the dice, would have sampled different people and gotten different numbers.


### Definition: Systematic Bias (or just "Bias")


**Systematic bias** is the part of a study's error that has a direction; across many repetitions of the study, the estimates are consistently off in the same way.


In plain language: bias is the kind of being-wrong that *does have a direction*. It's a tilt. It's the difference between what your study reliably reports and what the truth actually is.


The combination of these two — random variability and systematic bias — is what statisticians call *the error* of an estimate. Splitting them apart, and asking which kind a study is suffering from, is the most important diagnostic question after Chapter 1's population / sample question.


## 2.2 The Archery Diagram, Written Out


We can't draw figures in this book, but the standard mental picture is worth setting down in words. Imagine a target with a bullseye in the middle. Now imagine drawing a tight little circle that contains all the arrows from one archer's session, and another tight little circle around the bullseye itself. There are four combinations:


- **Low variability, low bias**: the arrows are tightly clustered, and the cluster is centered on the bullseye. This is the ideal archer and the ideal statistical estimator. Estimates are consistent across repetitions and they're in the right place.
- **High variability, low bias**: the arrows are spread out, but they're spread evenly around the bullseye. The center of the cluster is the bullseye; the arrows just don't hit it on any individual shot. Any one arrow can land far off, but the average of many is right.
- **Low variability, high bias**: the arrows are tightly clustered, but the cluster is off to one side. Estimates are consistent; they reliably agree with each other; but they reliably agree on the *wrong answer*. This is the case that fools people. The estimates look reliable. They aren't.
- **High variability, high bias**: the arrows are spread out, and the spread is centered off to one side. Both diseases at once.


The reason the low-variability-high-bias case is uniquely dangerous is that the consistency of the estimates *looks* like reliability. Two different surveys agree with each other. A third agrees too. It feels like we've triangulated on the truth, when in fact all three are picking up the same systematic distortion.


The cure for each case is different:


- For high variability, you can collect more data. As your sample grows, the spread of estimates around their mean shrinks. The bullseye-centered cluster gets tighter. This is what people mean when they say "more data is better."
- For high bias, more data is useless. Collecting a thousand more arrows from the biased archer gives you a tighter cluster; still a foot off the bullseye. The bias is in the system, not in the sample size. To fix it, you have to change the system: the sampling frame, the measurement instrument, the experimental design. *Redesign, not more data.*


This is the single most important slogan to take from this chapter. *Variability is cured by more data; bias is cured by redesign.*


## 2.3 Why Sample Size Doesn't Save You From Bias


This deserves its own section because it's the most-violated principle in popular discussions of statistics, including by people who should know better.


Headlines and advertising copy lean very heavily on sample size. "200,000 ratings can't be wrong." "We surveyed 50,000 customers." "Our analysis is based on every transaction over five years; billions of data points." The implicit logic is: with that much data, the answer must be reliable.


This logic is correct for one specific question: *how much does an estimate jitter from sample to sample under the same sampling mechanism?* For that question, large n does help. The variability of a sample mean shrinks roughly as $1/\sqrt{n}$; quadruple the sample, halve the spread. This is genuine and useful.