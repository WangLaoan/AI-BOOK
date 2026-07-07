# Chapter 3: The Binomial Distribution — Counting Successes Under Independent Trials


A bakery's automatic icing machine sprays icing on cookies that pass under a nozzle on a conveyor belt. The factory's quality team estimates that, when the machine is calibrated correctly, about 4% of cookies come out under-iced (a defect customers complain about). They pull a sample of 25 cookies from one run of the machine. How many under-iced cookies would they expect to see? How surprising would it be to see 0? To see 4? To see 8?


That cluster of questions is what the binomial distribution exists to answer. The binomial is the single most-used discrete distribution in introductory statistics (it underlies every proportion inference procedure in Chapters 10 and 15) and it shows up because its generating process matches the structure of many real-world counting problems.


This chapter does three things. First, it states the four conditions that make a count binomial and shows how to recognize them in a real problem. Second, it builds the binomial PMF, mean, and variance from those conditions (we will sketch the derivation, not memorize it cold). Third, it shows where the binomial breaks: situations that look binomial-shaped but violate one of the conditions, so the binomial model would give wrong answers. The breaking cases matter as much as the matching ones, because the most common error with named distributions is applying them when the generating process does not actually fit.


## 3.1 The Four Conditions of the Binomial


A random variable $X$
That sentence packs in four conditions, and the binomial model fits only when all four hold:


| Condition | What it means | Common violation |
|---|---|---|
| Fixed $n$
The number of trials is fixed in advance, not data-dependent |
| Two outcomes per trial | Each trial is classifiable as success or failure (a Bernoulli trial) | A trial with three outcomes (heavily iced / well iced / under iced) collapsed to "defective?" only if the binarization makes sense |
| Constant $p$
The success probability is the same across all trials |
| Independent trials | Knowing the outcome of one trial gives no information about the others | Cookies pulled from the same row jam together (one jam causes neighbors to defect too) |


The four conditions are an integrated package. Each one is easy to state in isolation; recognizing all four in a real problem is the actual skill.


### Definition: Binomial Distribution


$X \sim \text{Binomial}(n, p)$
$P(X = k) = \binom{n}{k} p^k (1-p)^{n-k}, \qquad k = 0, 1, 2, \ldots, n$