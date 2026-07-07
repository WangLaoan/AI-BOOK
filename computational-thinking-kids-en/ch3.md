# Chapter 3: Divide and Conquer — The Power of Splitting Problems


At the end of the last chapter, we were stuck. Both selection sort and bubble sort take roughly $\frac{n^2}{2}$
So let's try something radically different. Instead of sorting the entire pile at once, what if we split it in half?


## 3.1 The Key Insight


Imagine you have 1,000 shuffled cards. Here's a strategy that sounds too simple to work:


1. Split the pile into two halves: 500 cards each.
2. Sort each half separately.
3. Merge the two sorted halves into one sorted pile.


Wait — doesn't step 2 just push the problem down? Now we have to sort two piles of 500 instead of one pile of 1,000. How does that help?


Here's the key: sorting two piles of 500 is *cheaper* than sorting one pile of 1,000.


With selection sort, sorting 1,000 cards costs about $\frac{1000^2}{2} = 500{,}000$
But the real magic is that we can apply the same trick *recursively*. Each pile of 500 can be split into two piles of 250. Each pile of 250 into two piles of 125. Keep splitting until you reach piles of 1 card — and a pile of 1 card is already sorted!


Then merge your way back up: merge pairs of 1-card piles into sorted 2-card piles. Merge pairs of 2-card piles into sorted 4-card piles. Keep merging until you have one fully sorted pile of 1,000.


This is **merge sort**, and it's one of the most elegant algorithms ever devised.


## 3.2 How Merging Works


The merging step is where the magic happens, and it's surprisingly simple.


Suppose you have two sorted piles:


- Pile A: [2, 5, 8, 12]
- Pile B: [1, 3, 7, 10]


To merge them into one sorted pile:


1. Compare the top cards of both piles: 2 and 1. The smaller is 1. Take it. → Result: [1]
2. Compare the top cards: 2 and 3. The smaller is 2. Take it. → Result: [1, 2]
3. Compare the top cards: 5 and 3. The smaller is 3. Take it. → Result: [1, 2, 3]
4. Compare the top cards: 5 and 7. The smaller is 5. Take it. → Result: [1, 2, 3, 5]
5. Compare the top cards: 8 and 7. The smaller is 7. Take it. → Result: [1, 2, 3, 5, 7]
6. Compare the top cards: 8 and 10. The smaller is 8. Take it. → Result: [1, 2, 3, 5, 7, 8]
7. Compare the top cards: 12 and 10. The smaller is 10. Take it. → Result: [1, 2, 3, 5, 7, 8, 10]
8. Only 12 remains. Take it. → Result: [1, 2, 3, 5, 7, 8, 10, 12]


Done! We merged 8 cards using just 7 comparisons — one comparison per card (minus one). In general, merging two sorted piles of total size $n$
### Definition: Merge Sort


Merge sort works in three steps: (1) divide the list into two halves, (2) sort each half using merge sort itself (this is the recursive part), (3) merge the two sorted halves into one sorted list.


In plain language, this means: keep splitting until you can't split anymore (piles of 1), then combine sorted pieces together, building up to the full sorted list. The splitting is trivial; the merging is where the comparisons happen.


## 3.3 Tracing Merge Sort Step by Step


Let's trace merge sort on 8 cards: [6, 3, 8, 1, 5, 2, 7, 4]


**Splitting phase:**


- Split [6, 3, 8, 1, 5, 2, 7, 4] into [6, 3, 8, 1] and [5, 2, 7, 4]
- Split [6, 3, 8, 1] into [6, 3] and [8, 1]
- Split [5, 2, 7, 4] into [5, 2] and [7, 4]
- Split [6, 3] into [6] and [3]
- Split [8, 1] into [8] and [1]
- Split [5, 2] into [5] and [2]
- Split [7, 4] into [7] and [4]


Now every pile has 1 card — and a pile of 1 card is already sorted!


**Merging phase:**


- Merge [6] and [3]: compare 6 and 3 → [3, 6]. (1 comparison)
- Merge [8] and [1]: compare 8 and 1 → [1, 8]. (1 comparison)
- Merge [5] and [2]: compare 5 and 2 → [2, 5]. (1 comparison)
- Merge [7] and [4]: compare 7 and 4 → [4, 7]. (1 comparison)
- Merge [3, 6] and [1, 8]: compare 3,1 → take 1; compare 3,8 → take 3; compare 6,8 → take 6; take 8 → [1, 3, 6, 8]. (3 comparisons)
- Merge [2, 5] and [4, 7]: compare 2,4 → take 2; compare 5,4 → take 4; compare 5,7 → take 5; take 7 → [2, 4, 5, 7]. (3 comparisons)
- Merge [1, 3, 6, 8] and [2, 4, 5, 7]: compare 1,2 → take 1; compare 3,2 → take 2; compare 3,4 → take 3; compare 6,4 → take 4; compare 6,5 → take 5; compare 6,7 → take 6; compare 8,7 → take 7; take 8 → [1, 2, 3, 4, 5, 6, 7, 8]. (7 comparisons)


**Total comparisons: $4 + 6 + 7 = 17$


How does this compare to selection sort on the same 8 cards? Selection sort would need $\frac{8 \times 7}{2} = 28$
## 3.4 Why Merge Sort Is Fundamentally Faster


Here's where the arithmetic gets exciting.


At each "level" of the merge process, the total merging work across all pairs is at most $n$
So the total work is approximately:


$n \times \log_2 n$← PreviousSorting — Finding Order in ChaosNext →Binary Search — The Art of Asking the Right Question•*Merge sort drops the work for a million cards from 500 billion comparisons to 20 million — a leap of a whole order of magnitude. Next chapter we steal the same trick for search: finding one item in a million using just 20 yes/no questions.

Download FreeSocratopia · No reading required · No language barrier