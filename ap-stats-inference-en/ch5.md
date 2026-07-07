# Chapter 5: Sampling Distributions — The Bridge From Data to Inference


We have reached the conceptual fulcrum of Layer I. Random variables (Chapter 2), the binomial (Chapter 3), and the normal (Chapter 4) are all building blocks. The sampling distribution is what we build with them. It is the single object that turns "I have some data" into "I can say something defensible about the population the data came from."


It is also, by a wide margin, the most-confused concept in introductory statistics. Students routinely mix up the population distribution, the sample distribution, and the sampling distribution: three distinct objects with similar names. This chapter takes those three apart explicitly, then builds the sampling distributions of $\bar{X}$
If you only read one Layer I chapter carefully, this is the one.


## 5.1 Three Distributions With Almost the Same Name


Picture a population of one million adults whose heights are approximately normal with mean 170 cm and standard deviation 8 cm. We are going to think about three different distributions that arise from this setup.


**The population distribution.** This is the distribution of heights across the one million adults. It is what you would see if you measured every adult and drew a histogram. In our example, it is approximately $N(170, 8^2)$
**The sample distribution.** Suppose we draw a random sample of $n = 25$
**The sampling distribution of $\bar{X}$ This is the distribution of the *sample mean* $\bar{X}$
Three different distributions. The names are confusingly similar; "population distribution," "sample distribution," and "sampling distribution" all sound like variations on a theme. Internalize the distinctions now and the rest of inference becomes easier.


| Distribution | Of what? | What is varying? |
|---|---|---|
| Population | Individual heights in the whole population | Nothing (fixed property of the population) |
| Sample | Individual heights in *this* sample | Nothing (fixed property of the sample we collected) |
||


The fundamental object for inference is the third one. Confidence intervals come from properties of the sampling distribution. p-values come from properties of the sampling distribution. The data sit beneath everything but the procedures speak in terms of statistics' distributions, not individuals' distributions.


A schematic to keep the three apart. Each row is a different histogram of a different thing:


```
height (cm) →
Population (1,000,000)       ___
                          _.-'   '-._         centered at μ=170,
                       _.'  approx     '._    SD = σ = 8
                     .'    normal         '.
                  __.'                      '.__
                ___________________________________

Sample distribution (one n=25)
                          *  *  ** *
                       *  ** ****** **  *      one sample's histogram,
                    *  * ********* ******  *   shape resembles population
                ___________________________________

Sampling distribution of X̄ (across all samples of n=25)
                              _._
                          _.'     '._         centered at μ=170,
                        .'   much    '.       SD = σ/√n = 8/5 = 1.6
                       '     narrower  '      (much narrower)
                 _____.'_______________.__
                ___________________________________
                       162   170   178
```


Three different objects, three different histograms. Population is what the world looks like; sample is what one collection of 25 looks like (and roughly resembles the population); sampling distribution of $\bar{X}$
### Definition: Sampling Distribution


The **sampling distribution** of a statistic is the distribution of the statistic's value across all possible random samples of size $n$
In plain language: pick a statistic (the sample mean, the sample proportion, the sample standard deviation). Now ask: *if I drew a random sample of size n, computed the statistic, then redid the whole thing many times, what distribution of statistic-values would I see?* That is the sampling distribution.


### Received vs. Meant


**Received**: The sampling distribution is the histogram of the sample I collected.


**Meant**: The sampling distribution is the distribution of the *statistic* (e.g., the sample mean) across all possible samples, specifically the distribution that *would result* from many repeated samplings, only one of which we actually performed.


The Received view leads students to treat their one sample's histogram as the sampling distribution and reach wrong conclusions about inference. The Meant view is mind-bending at first because the sampling distribution is "hypothetical": we never actually see it directly; we only see *one* sample. But the procedures of Layers II through IV rely on the *properties* of the sampling distribution, which we can deduce theoretically (mean = population mean, SD = $\sigma/\sqrt{n}$, shape approximately normal for large $n$