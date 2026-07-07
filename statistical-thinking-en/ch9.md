# Chapter 9: The Replication Crisis


In 2011, psychologist Diederik Stapel fabricated data for dozens of published papers over the course of his career. His research was elegant, his findings were memorable, and they were widely cited. He had not been caught because his data was simply made up — there was nothing to find wrong in the methods. He was eventually exposed when his graduate students noticed that his datasets were suspiciously perfect.


This is a story about fraud. But the replication crisis is not primarily a story about fraud.


The replication crisis is a story about what happens when honest, well-meaning scientists use statistical tools in ways that systematically produce unreliable results — and when a scientific culture rewards publication of significant findings over publication of true ones.


In 2015, a consortium called the Open Science Collaboration republished 100 psychology studies from top journals. They found that only about 36–39% of the original findings replicated — a rate that should have been 95% or higher if the original studies were reliable. These were not fraudulent studies. They were ordinary papers by working scientists using standard statistical methods.


This is the earthquake. In this chapter, we examine what caused it and what it tells us about using statistics responsibly.


## 9.1 The Four Causes of the Replication Crisis


The crisis did not have a single cause. It had four, all interacting.


### Cause 1: P-Hacking


**P-hacking** (also called "data dredging" or "significance chasing") is the practice of trying many different analyses or variations until one produces p &#x3C; 0.05, then reporting only that analysis.


Here is an example. A researcher is testing whether power poses (expansive postures) reduce stress hormones. The study is small (n = 42). After collecting the data, she tries three different hormone measures (cortisol, testosterone, salivary alpha-amylase), two time points, with and without controlling for baseline, with and without controlling for gender, two different ways of coding the outcome. This gives roughly $3 \times 2 \times 2 \times 2 \times 2 = 48$
$P(\text{at least one false positive}) = 1 - (0.95)^{48} \approx 1 - 0.085 = 0.915$1.72