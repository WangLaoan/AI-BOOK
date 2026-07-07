# Chapter 4: Sources of Error — A Taxonomy


So far we have three foundational distinctions. Chapter 1 set up population vs. sample. Chapter 2 set up variability vs. bias. Chapter 3 set up parameter vs. statistic. Now we need a single map that organizes the kinds of error a study can suffer from, so that the chapters that follow can each occupy a clearly named region of the map.


The map this chapter draws has two layers. At the first split, error decomposes into *sampling error* and *non-sampling error*. At the second split, non-sampling error decomposes into four types: *coverage error*, *response error*, *nonresponse error*, and *processing error*. Each type has its own mechanism, its own diagnostic question, and its own remedy. The chapters of Layers II through V will visit them one by one.


By the end of this chapter you should be able to read a study description and assign each worry you have about it to a labeled box on the map. That ability is the entry credential for everything that follows.


## 4.1 The First Split: Sampling vs. Non-sampling Error


Imagine a study that uses an unbiased random sample (every member of the target population has the same chance of being included) and a perfect measurement instrument (no error in the recorded numbers, no missing responses, no processing mistakes). Even this idealized study would not give the exact population parameter. The reason is that *which* random sample you drew is itself a random outcome. A different toss of the dice would have produced a different sample, and thus a different statistic. The variability of the statistic across hypothetical re-runs of the sampling is what statisticians call *sampling error*.


### Definition: Sampling Error


**Sampling error** is the difference between a sample statistic and the population parameter it estimates, when the sampling mechanism is unbiased — that is, the error attributable purely to *which* random sample happened to be drawn.


In plain language: sampling error is the error that even a perfect study would have, just because it only looked at some of the population and not all of it.


Sampling error has two important features. First, it has a known statistical structure: under random sampling, the distribution of the statistic around the parameter has a predictable shape that we can use to construct margins of error and confidence intervals (Book 2 does this in detail). Second, sampling error shrinks with larger $n$. This is the variability disease of Chapter 2: more data cures it.