# Chapter 3: Bayes' Theorem — Updating Beliefs with Evidence


In the previous chapter, we built the machinery of conditional probability. We learned that $P(A | B)$
Here is how the confusion plays out in a real setting. Imagine a forensic expert testifies in court: "The probability of finding this DNA match if the defendant is innocent is 1 in a million." The jury hears: "The probability the defendant is innocent is 1 in a million." These are completely different statements. The first is $P(\text{DNA match} | \text{innocent})$
In this chapter, we derive Bayes' theorem, learn to use it, and — more importantly — train our intuitions to work with it. The surprises it reveals about medical testing, legal evidence, and rational belief revision are among the most important insights in this entire book.


## 3.1 Deriving Bayes' Theorem


Start with the definition of conditional probability from Chapter 2:


$P(A | B) = \frac{P(A \cap B)}{P(B)}$