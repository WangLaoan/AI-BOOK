# Chapter 3: Parameters vs. Statistics — What the Sample Estimates and What It Doesn't


In Chapter 1 we drew a sharp line between the *target population* (whom the study is supposed to be about) and the *sample* (whom the study actually measured). In Chapter 2 we drew another line, between the *variability* of an estimate (how it jitters from sample to sample) and the *bias* of an estimate (how its average across many samples differs from the truth).


Now we are going to set up a vocabulary that lets us name numerical features of these two groups precisely. A feature of the population gets one name. A feature of the sample, the corresponding name. Once these two names are kept apart, an enormous amount of statistical confusion evaporates.


## 3.1 Two Kinds of Numbers


Suppose someone tells you that "the average household income in this city is 54,200 USD per year." That is a single number. But it is one of two very different things, depending on where it came from.


If the number was computed from a complete census of every household in the city, it is a fact about *the city*. There is no sampling involved. The number is the answer.


If the number was computed from a survey of, say, 800 households drawn from a list of 230,000 in the city, it is a fact about *the 800 households*. The number is an estimate. The truth about the city is some other number, almost certainly close to 54,200 but not identical, and we don't get to see it directly.


These two interpretations of the same number get two different names.


### Definition: Parameter


A **parameter** is a numerical summary of a population. It is a fixed but usually unknown quantity that describes some feature of the whole target population.


In plain language: a parameter is *the true number* about *the whole group you care about*. It exists. It has a specific value. You usually don't know it.


### Definition: Statistic


A **statistic** is a numerical summary of a sample. It is computed from the data you actually have.


In plain language: a statistic is *the number you got* from *the people you measured*.


A statistic is observable; you can compute it. A parameter is generally not observable; you can only estimate it. The whole job of inference is to use the observable statistic to argue about the unobservable parameter.


This sentence, simple as it sounds, is the entire intellectual architecture of statistics. Read it twice.


## 3.2 Notation: Why Statisticians Use Different Letters


To keep the two kinds of numbers visually apart, the discipline uses different symbols.


Population parameters are usually written with Greek letters. The population mean is $\mu$
Sample statistics are usually written with Latin letters or with hats over the parameter's symbol. The sample mean is $\bar{x}$
The reason for this notational care is exactly the conceptual care it enforces. When you write the equation


$\bar{x} = 54.2$ immediately tells you that the center is observed and the spread is computed from observation; in the contrasting formula $p \pm 1.96 \sqrt{p(1-p)/n}$