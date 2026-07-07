# Chapter 2: Propositional Logic — The Grammar of Argument


In Chapter 1 we said that a proof is a chain of steps with no gaps. But what counts as a step? Before we can answer that, we need a precise language for the *things* that get connected step to step — mathematical statements themselves.


This chapter builds that language. It is called *propositional logic*, and it is the grammar of mathematical argument. By the end of this chapter you will be able to write, read, combine, and transform statements with the same care that a writer uses for sentences. The payoff is large: the techniques in Part 2 (direct proof, contrapositive, contradiction) are each a way of *exploiting the logical shape* of a statement, and you cannot exploit a shape you cannot see.


## 2.1 Propositions


Consider the following sentences.


- "Seven is prime."
- "Every integer greater than 2 is the sum of two primes."
- "$\pi > 3$
"Please close the door."
- "Is it raining?"


The first three are in the category we care about: each is a declarative statement that is either *true* or *false*. The fourth is a request, not a statement. The fifth is a question. The sixth is trickier — whether "$x &#x3C; 5$
### Definition: Proposition


A **proposition** is a declarative statement that is either true or false, but not both.


In plain language, a proposition is a sentence that stakes out a definite claim — one we could in principle investigate and determine the truth of. Propositions are the atoms of logical argument: the things we combine and reason about.


### Why We Insist on "True or False"


Mathematical argument proceeds by combining known truths to deduce new ones. This only works if every ingredient is unambiguously true or false. A sentence that is neither — or both — would poison the chain. (Philosophers have rich discussions about sentences like "this sentence is false"; we will not touch them here. Standard mathematics confines itself to propositions in the sense above, and all is well.)


**Before reading on:** Which of the following are propositions?
(a) "Goldbach's conjecture is true." (b) "The number $n^2 + n + 41$
(Discussion: (a) is a proposition — either Goldbach's conjecture is true or it is not, even though we don't yet know which. (b) is an open sentence, not a proposition, because it has a free variable $n$
## 2.2 Connectives: Building Compound Propositions


From simple propositions we build compound ones using **logical connectives**. There are five we care about.


### Definition: Connectives


Let $p$


Four of these are intuitive. Implication is the one that trips up almost every beginner, and we will spend several paragraphs on it.


### The Inclusive "Or"


When we say "it's raining or it's snowing" in ordinary English, we often mean one or the other but not both — the *exclusive* or. Mathematical "or" is the *inclusive* or: $p \lor q$
## 2.3 Truth Tables


The definitions above can be compactly summarized in tables.


**Negation:**


||
|---|
| T | F |
| F | T |


**Conjunction, Disjunction:**


||
|---|
| T | T | T | T |
| T | F | F | T |
| F | T | F | T |
| F | F | F | F |


**Implication and Biconditional:**


||
|---|
| T | T | T | T |
| T | F | F | F |
| F | T | T | F |
| F | F | T | T |


Study the implication column carefully. The only row where $p \to q$
**Before reading on:** Look at the third row: $p$
### Why Implication Works This Way


Students often protest: "If $p$
Here is the standard answer. The implication $p \to q$
Concrete example: "If it rains tomorrow, then I'll bring an umbrella." If it rains and I bring an umbrella, I kept my promise (row 1: T → T = T). If it rains and I don't bring one, I broke my promise (row 2: T → F = F). If it doesn't rain, then — whatever I do with my umbrella — I haven't broken the promise (rows 3 and 4: F → ? = T). This isn't a mathematician's trick; it is the only consistent way to assign a truth value to the conditional so that mathematical reasoning works.


### Definition: Vacuous Truth


An implication $p \to q$
In plain language, a vacuously true statement is one whose "if" part never kicks in. For example, "every unicorn on Earth has three horns" is vacuously true — there are no unicorns on Earth, so the claim about their horns is never tested, so it is not false. Mathematicians make such statements all the time. "Every positive integer less than 1 is prime" is vacuously true. It sounds strange, but the logic demands it.


### Common Misconception: "If the hypothesis is false, the implication is meaningless."


This is exactly wrong, and it matters. The implication $p \to q$
## 2.4 Logical Equivalence


Two propositions are **logically equivalent** if they have the same truth value in every row of their truth table — that is, if they are *the same proposition, wearing different clothes*.


### Definition: Logical Equivalence


Two propositions $P$
Why does this matter? Because if $P \equiv Q$
### Worked Example: The Contrapositive


Claim: $p \to q$
To prove this, we build a truth table covering all four possible combinations of truth values for $p$
||
|---|
| T | T | F | F | T | T |
| T | F | F | T | F | F |
| F | T | T | F | T | T |
| F | F | T | T | T | T |


The fifth and sixth columns agree in every row. Therefore $p \to q \equiv \neg q \to \neg p$
This equivalence is the foundation of **proof by contrapositive**, which we will formalize in Chapter 7. The intuition: instead of proving "if $p$
### Common Misconception: Converse and Inverse


There are three statements related to $p \to q$


Only the contrapositive is logically equivalent to the original. The converse and inverse are *not* generally equivalent to $p \to q$
Concrete illustration. Let $p$
The confusion between these four statements is one of the most persistent errors in beginner proof writing. We will return to it in Chapters 5 and 7.


### Worked Example: De Morgan's Laws


De Morgan's Laws tell us how negation distributes across `and` and `or`.


$\neg(p \land q) \equiv \neg p \lor \neg q$ being irrational (which we will see in Chapter 8) be affected?