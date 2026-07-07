# Chapter 9: Searching and Sorting as Worked Archetypes


> This chapter lives at Level 5 (Procedures) on the abstraction ladder, and the move it teaches operates at Level 4 (Data Structures) below it: how the *organization of data* changes what procedures can do. It rests on Chapter 8's procedural abstraction and sets up Chapter 10's complexity intuition.


If you walked into a library where the books were placed on shelves in the order they were donated, you would have to start at one end and check each spine in turn to find the book you wanted. With ten thousand books, you might check five thousand on average before finding the one you needed. The procedure is straightforward; it is also exhausting.


If instead the library shelved books by call number, you could walk straight to the section, and within the section, the books would be in order. You would find your book in seconds. The procedure for finding is much simpler. The cost was paid up front, by the librarian who organized the shelves.


The lesson of this chapter is this: **structure in the data lets the procedure that uses it become much cheaper**, and the move "first sort, then search" is one of the most powerful and general moves in computational thinking. We will see it through two worked archetypes, *linear search vs. binary search* and *insertion sort vs. merge sort*. These are not just examples; they are the canonical ways computational thinkers learn that *small changes in approach can produce enormous changes in cost*.


## 9.1 Linear Search: The Brute-Force Move


The simplest possible search procedure is **linear search**. You look at the first item; if it is the one you want, you stop. If not, you look at the second. Then the third. You continue until you find the item or run out.


```
function linear_search(items, target):
    for each i from 0 to length(items) - 1:
        if items[i] == target:
            return i
    return -1                    # signal "not found"
```


Linear search has the virtue that it works on any list. The list does not need to be sorted, indexed, or organized in any special way. It works on the donations-in-arrival-order library; it works on a stack of receipts in a drawer; it works on the messages in your inbox.


It also has the cost. In the worst case (the target is at the end of the list, or not present at all), you have to look at every item. If there are 1,000 items, you do up to 1,000 comparisons. If there are a million, up to a million. The cost grows in *proportion to the size of the list*. We will see in Chapter 10 that this is called *linear* growth, hence the name.


Linear search is fine when the list is small or when each search is rare. It becomes painful when the list is large and you search often.


## 9.2 Binary Search: The Sorted-List Move


Now suppose the list is *sorted*. (The librarian has done the work.) A radically different procedure becomes possible.


The procedure is called **binary search**. Look at the *middle* item. If it is the target, you are done. If the target is smaller, you know the answer (if it exists) is in the *first half*; otherwise it is in the *second half*. Either way, you have eliminated half the list with a single comparison. Now do the same to the remaining half: look at its middle, compare, halve again. Continue until the remaining range is empty (target not in the list) or you find it.


```
function binary_search(sorted_items, target):
    low = 0
    high = length(sorted_items) - 1
    while low &#x3C;= high:
        mid = (low + high) / 2          # integer division
        if sorted_items[mid] == target:
            return mid
        else if sorted_items[mid] &#x3C; target:
            low = mid + 1
        else:
            high = mid - 1
    return -1                            # signal "not found"
```


The cost of binary search is breathtakingly small. Each step halves the remaining range, so the total number of steps is roughly the number of times you can halve the list before reaching 1. For 1,000 items, that is about 10 steps (since $2^{10} = 1024$
Where linear search would need a million comparisons on a million-item list, binary search needs only twenty. The difference is enormous, and it is purchased entirely by the *prior structure*: the sortedness of the list.


This is the great pivot of computational thinking. *Cheap searching requires expensive sorting*, but if you search often, the sorting pays for itself many times over. The general move is: invest in structure that makes the operations you do most often dramatically cheaper.


## 9.3 What Goes Wrong When You Forget Sortedness


Binary search has a hard requirement: the list must be sorted. If you apply it to an unsorted list, the procedure runs without complaint and gives a wrong answer.


A worked example. Apply binary search to the list $[5, 2, 8, 1, 9, 3, 7, 4, 6]$
This is one of the most common bugs in introductory programming. The fix is not "fix binary search"; the algorithm is correct. The fix is to *enforce the precondition*: either sort the list before searching, or use linear search instead. The mental move: *check your assumptions explicitly; never apply a procedure to a data structure that does not honor what the procedure assumed.* This is the same precondition-awareness from Chapter 6, applied at the data-structure level.


## 9.4 Insertion Sort: The Intuitive Sort


Now turn to sorting itself. We saw the value of sorted data. How do you get there from unsorted data?


**Insertion sort** is the procedure many people invent if asked to sort a hand of playing cards. Start with the first card. Pick up the second; insert it in the correct position relative to the first. Pick up the third; insert it in the correct position relative to the first two. Continue. After processing the last card, the hand is sorted.


```
function insertion_sort(items):
    for each i from 1 to length(items) - 1:
        current = items[i]
        j = i - 1
        while j >= 0 and items[j] > current:
            items[j + 1] = items[j]      # shift right
            j = j - 1
        items[j + 1] = current           # insert here
    return items
```


A trace on $[3, 1, 4, 1, 5]$


Result: sorted.


Insertion sort works in place (it does not need extra storage proportional to the list size). It is fast on small lists and on lists that are already nearly sorted. On a fully sorted list of $n$
Its cost on a randomly-ordered list is, in the worst case, proportional to $n^2$
## 9.5 Merge Sort: The Divide-and-Conquer Move


**Merge sort** uses a different idea. To sort a list, split it in half, recursively sort each half, then *merge* the two sorted halves into one sorted whole.


This is the place to name the move we flagged briefly back in Chapter 6: *recursion* — a procedure that calls itself on smaller pieces of its input. Iteration ("do this again, for each thing in a collection") and recursion ("do this again, on a smaller version of the same problem") are two ways to express repetition; for problems that decompose into pieces of the same shape, recursion often reads more naturally than iteration. Merge sort is the standard worked example, because the move "sort by sorting each half and merging" *is* the algorithm, and recursion is what lets you say it once and have it apply at every level of the split.


The merging step is the interesting part. Given two sorted lists, you can produce a sorted combined list by repeatedly comparing the front items of each, taking the smaller, and moving on:


```
function merge(left, right):
    result = empty list
    while left is non-empty and right is non-empty:
        if left[0] &#x3C;= right[0]:
            move left[0] to end of result
        else:
            move right[0] to end of result
    append any remaining items in left or right to result
    return result
```


Merge is itself a tidy procedure: it takes two sorted inputs and produces one sorted output in time proportional to the total size.


Now the recursive step:


```
function merge_sort(items):
    if length(items) &#x3C;= 1:
        return items                       # base case
    mid = length(items) / 2
    left_sorted = merge_sort(items[0..mid])
    right_sorted = merge_sort(items[mid..end])
    return merge(left_sorted, right_sorted)
```


The procedure calls itself on each half, all the way down to lists of one element (which are already sorted), then merges back up.


The cost of merge sort is proportional to $n \log n$
For this lesson, you do not need to memorize the cost formulas. The lesson is conceptual: *a structural choice (divide-and-conquer with merging) makes a huge difference compared to the intuitive item-by-item approach*. Insertion sort and merge sort solve the same problem; they have very different costs because they take very different structural moves.


## 9.6 When Each Sort Shines


Insertion sort and merge sort are not in a "which is better" contest; they each shine in different situations.


**Insertion sort is excellent when:**


- The list is small (say, fewer than a few dozen items). The overhead of merge sort's recursion is not worth it.
- The list is already nearly sorted. Insertion sort breezes through in time close to $n$
You are sorting in place and cannot afford extra storage.


**Merge sort is excellent when:**


- The list is large and arbitrary. $n \log n$
You can afford extra storage proportional to the list size (the merging step uses temporary space).
- You need a *stable* sort (one where items with equal keys keep their original order); merge sort can be implemented stably.


In practice, the sorting routines built into modern languages (Python's `sorted`, JavaScript's `sort`, C++'s `std::sort`) are usually hybrids: a clever combination of several sorts that switches strategies based on the input's size and patterns. The library author has done the analysis you would do; the call site benefits.


This is procedural abstraction (Chapter 8) at the library level. As a user of `sorted(my_list)`, you do not need to know whether it is merge sort, quicksort, Timsort, or any other algorithm. You trust the name and the contract. The library author worked out the right algorithm, and you reap the cost benefits.


## 9.7 Seen vs. Built


When you search a website's results in milliseconds, the **Seen** layer is a fast response. The **Built** layer is some combination of: a precomputed sorted index (so binary search on it is fast); a hash-based lookup (an even faster move we have not introduced yet); a distributed index across many machines (so each machine can search a slice); caching of recent queries.


The structural investments at the Built layer are why the Seen layer feels fast. A naive linear search through every webpage in the world would take far longer than your patience. The fact that searching feels instantaneous is the cumulative result of many structural moves made by many engineers over decades, each of them an instance of "trade upfront work for ongoing speed."


This is the engineer's habit: when something will be done many times, invest in making it fast. The sortedness of the librarian's shelves is the same move as the precomputation of a search index, just at very different scales.


## 9.8 The Ethics of Order


Sorting and searching are presented as neutral, mechanical procedures, but the *order* in which results are returned has consequences.


When a job-listing site sorts results by "best match," it is choosing a definition of "best." If "best match" weights employer-supplied salary range very heavily, applicants who do not see lower-paying listings at the top may miss jobs they would have wanted. If "best match" weights past clicks of similar users, the listing that gets ranked first for any user is shaped by what previous users have clicked, which is itself shaped by which listings appeared first historically. This is a feedback loop, and it can entrench whatever happened to be at the top originally.


When a search engine ranks pages, the procedure that decides "top result" is shaping the world's attention. The procedure has technical aspects (relevance, freshness, popularity) and value aspects (what counts as relevant; what counts as a good source). The procedure can be tuned. The tuning is a choice, and the choice has consequences.


The general principle: *order is a strong signal*. People look at the top results and ignore most of the rest. Whoever controls the sort controls what gets seen. This is one of the most consequential design choices in modern computing, and it lives at the same Level 5 as `find_largest` and `binary_search`. The procedures are mechanical; the deployments shape the experience and opportunities of millions of people. Thread 3 reappears here, applied to one of the most ordinary computational operations.


### Common Misconception


A common misconception is that "computers are fast, so any reasonable algorithm will be fast enough." This collapses several things. Computers are very fast at individual operations, but operations *accumulate* with the size of the data, and for large data, the accumulation is what matters. A linear-search procedure on a billion items takes a billion operations. At a billion operations per second (a fast modern processor), that is one second. Repeat that search a thousand times and you are at fifteen minutes. The same task with binary search would take thirty operations, less than a microsecond per call. The mistake is to think "fast computer" and stop. The right question is *how the cost scales with the data*, which is exactly the question of Chapter 10 (complexity intuition). Modern systems handle web-scale data not because the computers are infinitely fast but because the algorithms have been chosen to scale well.


## 9.9 Exercises


### Concept Check


**Q1.** Explain in two sentences why binary search requires the list to be sorted.


Hint
The procedure assumes that comparing the middle item tells you which half the target is in.


**Answer:** Binary search works by comparing the target to the middle item and concluding that the target, if present, lies in the half on the side indicated by the comparison; this conclusion is correct only if the list is sorted, because in an unsorted list smaller values can be in the right half and larger values in the left. Applied to an unsorted list, binary search will sometimes give wrong answers without any error message, because the algorithm is mechanically valid; its precondition has been violated.


**Q2.** Trace insertion sort on the list $[4, 1, 3, 2]$

Hint
Insert one element at a time. Shift larger elements right as needed.


**Answer:** Start with $[4, 1, 3, 2]$
### Application Problems


**Q3.** *(Connects to Chapter 1, ladder; Chapter 7, decomposition.)* You are designing a contacts app. Users will frequently search for a contact by name and occasionally add a new contact. Suppose the app currently uses linear search through an unordered list of contacts. Propose a structural change to make searches faster, and discuss the tradeoff with respect to adding new contacts.


Hint
Sorting enables binary search but costs something to maintain.


**Answer:** Keep the contacts list sorted by name, so each search can be a binary search (about $\log n$
**Q4.** *(Connects to Chapter 8, naming.)* Suppose you write a function called `find_record(records, id)` that does a linear search through a list of records. Later, the list grows large and you replace the implementation with a binary search (and add a precondition that the list is sorted by id). Discuss whether the function name should change, what the function's contract now demands of the caller, and how you might communicate this to other programmers using the library.


Hint
Think about the function's *promise* and how it has changed.


**Answer:** The function name `find_record` is still accurate; it finds a record. But the function's *contract with the caller* has changed: it now requires that the list be sorted by id. If the caller passes an unsorted list, the function will silently return wrong answers, which is a worse failure than the old linear search version (which worked correctly on any input). Options to communicate this:


1. **Document the precondition prominently** in whatever documentation accompanies the function: "The list must be sorted by `id` in ascending order. Behavior on unsorted lists is undefined."
2. **Add a runtime check** at the start of the function that the first few entries are in order; if not, log a warning. This catches casual misuse without paying the full cost of validation.
3. **Rename the function** to `find_record_in_sorted_list(records, id)`, signaling the precondition in the name itself. This is the most aggressive option and the most informative.
4. **Provide both versions** as separate functions: `find_record_linear` and `find_record_sorted`, and let the caller choose explicitly.


The right choice depends on how easy it is for callers to violate the precondition by accident and how serious the wrong answers would be. The general principle: *when a function's contract changes, the name or the documentation or both should change to alert callers*. Silent behavior shifts are a frequent source of bugs in libraries that have evolved over time, and Thread 3 (honest naming) demands attention here.


**Q5.** *(Connects to Chapter 5, lossy choices; Chapter 6, mechanical core vs. value-laden deployment.)* A news app sorts its front-page articles by an algorithm called `relevance_score(article, user)`. Discuss how the choice of what `relevance_score` computes shapes user experience, even though the sort procedure itself is mechanical. Give two concrete examples of value choices that could be hidden inside `relevance_score`.


Hint
The mechanics of sort are neutral. What goes into the score is not.


**Answer:** The sort procedure (probably a fast $n \log n$
(a) **Engagement vs. importance.** A `relevance_score` that weighs likely-click-rate heavily will surface emotionally provocative articles to the top. A score that weighs editorial importance will surface civically valuable articles, even if fewer users would click them. These two choices produce visibly different front pages from the same article pool; the difference is the score's design, not the sort's mechanics.


(b) **Personalization horizon.** A score that personalizes heavily based on the user's recent reading will tend to show more of what they already liked. A score that includes a "diversity" term will sometimes surface articles outside the user's recent pattern. The first choice is more comfortable; the second is more informative. Neither is wrong, but the choice has consequences for what users learn about the world over time.


The general lesson: *when an algorithm has a mechanical core and a tunable scoring function, the value choices live almost entirely in the scoring function*. Analysts who want to critique the system productively should focus their questions there, not on the sorting mechanics. This is also why "we just sort by relevance" is, on inspection, never a neutral claim.


### Think Deeper


**Q6.** *Design a system.* You are designing a library catalog system that supports several kinds of queries: find a book by exact title, find books containing a keyword in the title, find books by author, find recently-added books. Propose a data-structure strategy for each kind of query that balances query speed and storage cost. Discuss why one might use different structures for different queries on the same underlying data.


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "If the library could only optimize for ONE query type, which would you pick — and which patrons would be unhappy?"


Different queries naturally suit different structures:


- **Exact title lookup.** Build a sorted index by title (or, better, a hash-based index for constant-time lookup). Binary search on a sorted index, or one hash computation, gives the book directly.
- **Title-keyword search.** Build an *inverted index*: for each significant word, store the list of book IDs whose titles contain that word. Looking up a keyword becomes a fast lookup, then intersection with other keywords if multiple are queried.
- **Author search.** Build a sorted index by author name. Binary search to find the author's position, then take all books listed under that author.
- **Recently-added books.** Maintain books in time-stamped order; the most recent is at the end of a chronological list. Returning the last K items is fast.


The general principle: *the same underlying data can support many fast queries if you build the right ancillary structures*. The storage cost is the sum of the indexes (each book may be referenced from several indexes), and the maintenance cost is keeping all the indexes consistent as books are added or removed. This is what real databases do under the hood. The library, as a system, becomes much faster *because* it pays the storage and maintenance cost of multiple indexes. The mental move from Chapter 8 reappears: the right interface for each query is a different procedure name (`find_by_title`, `search_by_keyword`, `find_by_author`, `most_recent`), and behind each name is a structural investment matched to that query's pattern.


**Q7.** Discuss the claim, "If your search is slow, the right answer is almost always to find a better data structure, not to find a faster algorithm." When is this claim a useful heuristic, and when does it mislead?


**Discussion:** *Open with this Socratic question; walk through the rest below only if the student gets stuck or finishes too quickly:* "Think of a time you sped something up. Did you change the data, or change the procedure? Which felt more powerful?"


A careful reading sees that the claim is mostly true in practice but has interesting exceptions. *Mostly true*: the difference between linear and binary search (this chapter's central lesson) is a difference of *data structure* (unsorted vs. sorted), not of algorithm cleverness, and the cost difference is enormous. The same pattern recurs across computing: the right hash table can replace a complicated search algorithm; the right tree structure can replace a complicated traversal; the right precomputed index can replace a complicated runtime calculation. So *first ask whether the data is in the right shape* is a powerful heuristic. *Exceptions*: sometimes the data structure is already fixed (you cannot re-shape someone else's data without a major engineering effort), in which case algorithm choice is your only lever. Sometimes the operation is intrinsically expensive (a computation that genuinely requires looking at every item, like summing them all). Sometimes the data structure that would make one operation cheap would make another operation impossibly expensive, and the tradeoff is unavoidable. Engineers who have learned to look at the data structure first are more effective than those who try to invent clever procedures around an awkward structure.


## Chapter Summary


Searching and sorting are the canonical worked archetypes of computational thinking. Linear search works on any list but costs time proportional to the list's length. Binary search exploits the structure of a sorted list to find an item in time proportional to the logarithm of the length, a vastly smaller cost; the structure has to be paid for by sorting, but the sorting pays itself off across many searches.


Insertion sort builds a sorted list one item at a time, performing well on small or nearly-sorted lists but scaling quadratically on large random ones. Merge sort uses a divide-and-conquer move: split, recursively sort each half, merge. Its cost grows as $n \log n$
The deeper lesson of this chapter is that *structure in the data lets the procedures using it become much cheaper*. Investing in sortedness, indexes, or other structural moves is one of the most generally productive ways to make a system fast. The same mental move scales up to databases, search engines, and modern data infrastructure.


The ethical dimension surfaces in how *order* shapes attention. When a system sorts results by a score, the design of the score is where the value choices live; the sort procedure is mechanical and innocent, but the deployment is not. This is the same Thread-3 framing we will use in Chapter 24 (Algorithmic Bias as Engineering Choice Made Upstream) and Chapter 26 (Reading Tech News Like an Engineer).


Chapter 10 will give the cost intuitions seen here their proper name: *complexity*. Why linear and exponential growth feel so different even when the procedures look similar will become a thinking move you can apply to any procedure you encounter.

© Socratopia — socratopia.app← PreviousProcedural Abstraction: Functions as Named Ideas (and Why Naming Is the Whole Game)Next →Complexity Intuition: Linear vs. Exponential, Why "Fast Enough" Is a Real Question•*The chapter lifts order to an ethical level: when a system sorts results by a score, the score's design is where the value choices live — a thread that returns in Chapters 24 and 26. Next chapter gives the cost intuitions you just saw their proper name: complexity.

Download FreeSocratopia · No reading required · No language barrier