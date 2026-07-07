# Chapter 8: Hypothesis Testing — The Good, the Bad, and the Ugly


You are a scientist in 1955. You have designed a study to test whether a new drug reduces the duration of the common cold. You give the drug to 100 patients and a placebo to 100 others. The drug group recovers in an average of 6.8 days; the placebo group takes 7.3 days. The difference is 0.5 days. Is this real, or could it be random chance?


This is the question that hypothesis testing is designed to answer. The framework, developed by Jerzy Neyman and Egon Pearson in the early 20th century, became the dominant methodology of 20th-century science. It powers the approval of drugs, the publication of scientific findings, and the evaluation of AI systems. No statistical concept has had a greater impact on the world.


It has also been more catastrophically misused than any other statistical concept. Entire research literatures have been built on misinterpreted p-values. The replication crisis (Chapter 9) is largely a story of hypothesis testing gone wrong. Careers have been made and scientific credibility damaged through the abuse of this tool.


Understanding hypothesis testing properly — what it does, what it doesn't do, and why it's been so badly misused — is not optional for anyone who works with data.


## 8.1 The Neyman-Pearson Framework


The framework begins with a careful setup of what we are testing.


### The Null and Alternative Hypotheses


The **null hypothesis** $H_0$
$H_0: \mu_\text{drug} = \mu_\text{placebo}$0.08