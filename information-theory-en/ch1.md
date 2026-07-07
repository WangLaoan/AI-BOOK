# Chapter 1: The Shannon Idea: Measuring Information


In 1948, a 32-year-old engineer at Bell Telephone Laboratories published a paper that, in the space of about eighty pages, founded an entire branch of mathematics. The paper was titled *A Mathematical Theory of Communication*, and the engineer was Claude Elwood Shannon. The paper invented the bit, defined entropy as a measurable quantity attached to any probability distribution, and proved two theorems whose limits still bound every wireless network, every storage device, and every learning algorithm built today. It is among the most cited works in twentieth-century science, and unlike many such papers, it is also strikingly readable. A motivated undergraduate can sit down with the original and follow most of it in a weekend.


This book begins where Shannon began: with the question of what information *is*, mathematically. We will see that the answer is so general and so robust that it now describes not only telephone lines but lossless compressors, machine translation systems, deep neural networks, the channel capacity of optical fibers, and even the operation of the genome. The same definition that Shannon gave for measuring how many bits per second a noisy telephone wire can carry also tells us how surprising the next word in a sentence will be to a language model. Information, in Shannon's hands, became a quantity as definite as energy or mass.


Before any equations, hold one image in mind. Suppose a friend in another city is going to send you a single message about the outcome of an event. If the event was certain (the sun rose this morning), the message contains no information; you knew the answer already. If the event had two equally likely outcomes (a fair coin landed heads or tails), the message contains exactly one bit. If the event had a million equally likely outcomes (your friend chose one of a million names from a phone book at random), the message contains about twenty bits. The pattern is clear: the more uncertain you were before the message arrived, the more information the message carries when it does. Shannon's contribution was to make this pattern precise, to prove that there is essentially only one way to make it precise, and to derive deep consequences from the resulting definition.


## 1.1 Why "Information" Needs a Mathematical Definition


The English word *information* is one of the most abused words in technical writing. Engineers use it to mean signal; biologists use it to mean genetic message; philosophers use it to mean meaningful content. None of these usages is wrong, but none of them is precise enough to compute with. Shannon's first move was an act of disciplined narrowing. He set aside meaning entirely and proposed that the *amount* of information in a message could be measured by the *uncertainty* the message resolves.


This separation of meaning from quantity is the move that made the field possible. Two messages can carry the same amount of information by Shannon's definition while meaning entirely different things. The sentence "the patient has tuberculosis" and the sentence "the prime suspect was in Brussels" might both pin down a single answer chosen from a million possibilities, and so both contain about twenty bits, even though their semantic weight is incomparable. By refusing to talk about meaning, Shannon could talk about everything else: rate, capacity, error, redundancy, compression, channel limits.


There is a useful analogy with thermodynamics. Before Carnot, engineers spoke about heat in qualitative terms: hot, warm, fierce, gentle. Carnot did not deny the qualitative experience of heat, but he set it aside in favor of a quantity, the absolute temperature, which permitted a calculus of efficiency. Shannon did the same thing for information. He did not deny that meaning matters; he simply refused to let the lack of a meaning theory delay the construction of an information theory.


### A first guess at the right measure


If you knew nothing about the field and were asked to invent a measure of information, what might you try?


A first guess: count the number of possible messages. If there are $M$
To see why it is wrong, consider two independent events. A friend sends you the outcome of two independent coin flips. The first flip has $2$
The fix: take the logarithm. $\log(M_1 \cdot M_2) = \log M_1 + \log M_2$
This was the proposal Ralph Hartley made in 1928, two decades before Shannon. Hartley's measure works for the easy case (equally likely outcomes) but fails for the typical case, in which different outcomes have different probabilities. If a friend tells you "it rained today" in Seattle, you learn very little; rain in Seattle is common. If a friend tells you "it rained today" in the Atacama desert, you learn a great deal; rain in the Atacama is exceedingly rare. Both messages are the same string, "it rained today," but they resolve different amounts of uncertainty.


Hartley's measure cannot distinguish them. We need one that can. Shannon's was the next move.


## 1.2 Self-Information


The right generalization is to attach an information value not to a *message* but to an *outcome*. If outcome $x$
### Definition: Self-Information


For an outcome $x$
$I(x) = \log \frac{1}{p(x)} = -\log p(x).$← PreviousPrefaceNext →Joint, Conditional, and Mutual Information•*By the end of this chapter you can already say why MNIST classifiers are trained with cross-entropy loss; want to carry that thread into Chapter 2, where two variables start telling stories one variable never could?

Download FreeSocratopia · No reading required · No language barrier