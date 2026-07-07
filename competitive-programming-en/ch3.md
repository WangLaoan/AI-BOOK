# Chapter 3: Complexity Budget Discipline


In Chapter 2, we claimed that brute force for the Scheduling Problem — $O(2^n \cdot n \log n)$
This chapter turns that intuition into discipline. By the end, you will look at a problem statement, note the value of $n$
This is **complexity budget discipline**, and it is the difference between competitors who finish their rounds on time and competitors who always submit one problem too late.


## 3.1 The Budget Principle


Modern judges run your program on hardware that can do, very roughly, $10^8$
### Definition: Complexity Budget


A problem's **complexity budget** is the maximum number of elementary operations your program may perform before exceeding the time limit. Given a time limit $T$
In plain language, this means: if the time limit is 1 second, you get about 100 million operations. If it is 2 seconds, about 200 million. If it is 3 seconds, about 300 million.


These are rough rules of thumb. In practice, code written in C++ with inner loops doing integer arithmetic and array accesses gets closer to $10^9$
**When in doubt, aim for $10^8$ This is the competitive programming default.


## 3.2 From $n$
Here is the master table of the book. Memorize it.


| Constraint on $n$
Time limit 1s → ops budget | Target complexity |
|---|---|
||
||
||
||
||
||
||
||
||
||
||