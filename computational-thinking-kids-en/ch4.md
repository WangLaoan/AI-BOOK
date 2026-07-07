# Chapter 4: Binary Search — The Art of Asking the Right Question


I'm thinking of a number between 1 and 1,000,000. You can ask me yes/no questions to find it. What's the fewest questions that will *guarantee* you find my number — no matter what it is?


Before reading on, think about your strategy. What would your first question be?


If your first instinct is to ask "Is it 1? Is it 2? Is it 3?..." you might need up to a million questions. That's linear search — check every possibility one by one. It works, but it's painfully slow.


But what if your first question is: "Is it greater than 500,000?"


One question — and you've eliminated half the possibilities. Whatever my answer, you now have at most 500,000 numbers left instead of 1,000,000.


Your second question: "Is it greater than 250,000?" (or 750,000, depending on my first answer). Another half eliminated. Now at most 250,000 possibilities remain.


Each question cuts the remaining possibilities in half. After 20 questions: $\frac{1{,}000{,}000}{2^{20}} = \frac{1{,}000{,}000}{1{,}048{,}576} &#x3C; 1$
**Twenty questions. Out of a million.** That's the power of binary search.


## 4.1 The Algorithm


Binary search works on any sorted list. Here's the algorithm, stated precisely:


Given a sorted list and a target value T:


1. Set LOW to the first position and HIGH to the last position.
2. If LOW > HIGH, the target is not in the list. Stop.
3. Find the MIDDLE position: $\text{MIDDLE} = \lfloor(\text{LOW} + \text{HIGH}) / 2\rfloor$
Compare T with the element at MIDDLE:
- 23 > 21, so set LOW = 9.


**Step 2:** LOW = 9, HIGH = 16. MIDDLE = 12. Element at position 12 is 35.


- 23 &#x3C; 35, so set HIGH = 11.


**Step 3:** LOW = 9, HIGH = 11. MIDDLE = 10. Element at position 10 is 27.


- 23 &#x3C; 27, so set HIGH = 9.


**Step 4:** LOW = 9, HIGH = 9. MIDDLE = 9. Element at position 9 is 23.


- 23 = 23. Found it!


Four comparisons to find one number in a list of 16. With linear search (checking from the beginning), we would have needed 9 comparisons. The savings grow dramatically with list size.


## 4.3 The Power of Halving — Why 20 Questions Is Enough for a Million


The number of comparisons binary search needs is determined by how many times you can halve the list before reaching 1 element. This is $\log_2 n$
| List Size | Maximum Comparisons | Because... |
|---|---|---|
| 2 | 1 |
| 4 | 2 |
| 8 | 3 |
| 16 | 4 |
| 1,024 | 10 |
| 1,000,000 | 20 |
| 1,000,000,000 | 30 |


Look at that last row: a billion items, and binary search needs at most 30 comparisons. Linear search might need a billion. The ratio is staggering — binary search is over 33 million times more efficient.


This is **logarithmic growth**: as the input doubles, the number of steps increases by just 1. Compare this to:


- **Linear growth** (e.g., linear search): double the input → double the steps
- **Quadratic growth** (e.g., selection sort): double the input → quadruple the steps
- **Logarithmic growth** (binary search): double the input → one more step


Logarithmic growth is extraordinarily slow — and for a search algorithm, slow growth means fast search.


### Common Misconception


**"Binary search is just checking the middle."** This misses the crucial requirement: binary search only works on *sorted* data. Checking the middle of an unsorted list tells you nothing useful — the target could be anywhere. The power of binary search comes from the *combination* of sorted data and the halving strategy. Without sorting (from Chapters 2–3), binary search is impossible. This is why algorithms build on each other — sorting enables searching.


## 4.4 Linear Search vs. Binary Search


Let's make the comparison concrete. You're looking for a name in a phone book.


**Linear search**: Start at the first entry. Is this the one? No. Next entry. Is this the one? No. Next entry...


For a phone book of 1,000,000 entries, you might check all 1,000,000 before finding the name (or discovering it's not there).


**Binary search**: Open to the middle. Is the name before or after this point? Go to the middle of the correct half. Repeat.


At most 20 checks.


But binary search has a cost: the phone book must be alphabetically sorted. If it were in random order, you'd have no choice but to use linear search. The lesson: *pre-processing* (sorting) enables *faster querying* (searching). This trade-off — invest time upfront to save time later — is one of the most important patterns in computer science. We'll see it again in Chapter 14, where search engines build massive indexes *before* you ever type a query.


## 4.5 Binary Search in Everyday Life


You already use binary search without knowing it:


**Finding a word in a dictionary**: You don't start at "aardvark" and flip forward. You open to roughly the middle, check whether your word comes before or after, and narrow down. (We wrote this as an algorithm in Chapter 1, Exercise Q3 — now you can see that it was binary search all along.)


**Finding a page in a book**: Looking for page 237 in a 400-page book? You open near the middle, check the page number, and adjust. You'd never flip one page at a time from the front.


**Guessing a friend's birthday**: "Is it in the first half of the year?" → "Is it in the first quarter?" → "Is it January, February, or March?" → Each question halves the remaining possibilities.


**Troubleshooting**: "Does the bug happen in the first half of the code or the second half?" A technique called "bisection" works exactly like binary search — cut the search space in half with each test until you isolate the problem.


## 4.6 Coming Later: The Limits of Computation


We've seen algorithms that work beautifully: merge sort organizes a million items in 20 million comparisons, binary search finds any one of them in 20. These are impressive — but is there an algorithm for *everything*?


Could a computer always figure out the fastest possible algorithm for any problem? Could it look at any task and determine the optimal solution? This sounds like it should be possible. But in Part VII, we'll discover that some problems have hard mathematical limits that no computer can overcome — not because our computers aren't fast enough, but because the problems are provably beyond computation itself.


### The Deeper Question: Is There a Problem That's Fundamentally *Impossible* to Solve?


Throughout this book so far, we've asked: "How fast can we solve this?" We found that sorting can be done in $n \log n$
Or more provocatively: **is there a problem for which no algorithm exists at all** — not a slow one, but *no algorithm* whatsoever?


This question is not hypothetical. There are real, meaningful problems that we can state clearly, that seem like they should have solutions, but provably *don't*. No algorithm will ever solve them, no matter how clever the programmer or how fast the computer. Not because we haven't found the solution yet, but because mathematics guarantees that no solution exists.


### A Preview of What's Coming in Part VII


In Part VII: "The Limits of Computation," you'll encounter three profound boundaries:


**1. Optimization Limits (The Sorting Barrier)**
We've optimized sorting down to $n \log n$ or even $n$