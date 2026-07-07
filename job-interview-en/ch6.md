# Chapter 6: Technical Interviews — Coding and Problem-Solving


Maya had been a product manager for five years. She'd watched engineers work through technical problems hundreds of times. She'd sat in on sprint planning, read through code reviews, and argued about architecture tradeoffs at the whiteboard.


And yet, when she sat down for her first technical screen — a 45-minute problem-solving interview for a PM role at a tech company that wanted to see "engineering fluency" — she froze.


The problem wasn't that she didn't know how to code. The problem was that she didn't know what the interview was actually for. She thought it was a test of whether she could produce correct code. It wasn't.


---


## 6.1 What Technical Interviews Are Really Evaluating


Let's separate myths from reality before a single line of pseudocode is written.


**Myth:** Technical interviews test whether you know the right algorithms.
**Reality:** They test whether you can solve unfamiliar problems with structure and communicate your reasoning clearly.


**Myth:** If you get the wrong answer, you fail.
**Reality:** Getting to a good answer through a clear, collaborative process often scores higher than arriving at a perfect answer through a mysterious black box.


**Myth:** Technical interviews are only for engineers.
**Reality:** Many PM, data analyst, product operations, and strategy roles now include some form of structured problem-solving interview. The language may differ (pseudocode vs. SQL vs. verbal frameworks), but the underlying evaluation is the same: can you think rigorously, communicate clearly, and handle unknown problems with composure?


### What Technical Interviewers Are Actually Scoring


Most technical interviewers are evaluating you on four dimensions simultaneously:


1. **Problem comprehension:** Did you understand what's actually being asked before you started solving?
2. **Solution approach:** Is your approach reasonable? Does it reflect understanding of tradeoffs?
3. **Communication:** Can I follow your thinking? Would I want to work through problems with this person?
4. **Handling the edge cases:** When the problem gets harder (the interviewer adds constraints, reveals a hidden requirement), do you adapt or fall apart?


Notice that "getting the right answer" is only one component of dimension 2. The candidate who gets a nearly-optimal solution while communicating beautifully often scores higher than the candidate who silently produces a perfect solution with no explanation.


### Definition: The Think-Out-Loud Principle


**Thinking out loud means continuously narrating your reasoning process as you work through a technical problem, rather than solving silently and presenting a solution.**


In plain language, this means: say what you're noticing, what you're trying, why you're choosing this approach, and what concerns you have — as you work. Not after. The interviewer is evaluating your process, not just your product.


---


## 6.2 The Five-Step Problem-Solving Framework


Regardless of whether the technical interview involves coding, SQL, system design (Chapter 7), or verbal analytical problems, a consistent framework helps you navigate any problem under pressure.


### Step 1: Clarify Before You Start


The most common mistake in technical interviews is jumping to solving before fully understanding the problem.


Take 2–3 minutes at the start to ask clarifying questions:


- **Scope:** "Is this a batch process or does it need to handle real-time requests?"
- **Scale:** "Are we talking about thousands of records or billions?"
- **Constraints:** "Is memory or processing speed more important here?"
- **Edge cases:** "What should happen if the input is empty or malformed?"
- **Output format:** "What does the expected output look like?"


Most interviewers reward careful clarification because it mirrors real engineering practice. No real-world problem has perfectly specified requirements. Jumping to a solution without clarifying signals poor engineering judgment.


### Step 2: Think Out Loud About Approach


Before writing any code, talk through two or three possible approaches:


- "My first instinct is to use a hash map here, which would give O(1) lookup time..."
- "An alternative would be to sort first and use binary search, which is O(n log n) but might be simpler to implement..."
- "Given what you told me about scale, I'm going to start with the hash map approach because..."


This narration serves two purposes: it lets the interviewer steer you away from a dead end early (experienced interviewers will often give hints here), and it demonstrates that you're not just pattern-matching to the first algorithm you recognized.


### Step 3: Build the Solution Incrementally


Don't try to write the complete, optimal solution in one pass. Instead:


1. Start with a simple, working solution — even a brute force one
2. Verbalize its limitations ("This is O(n²) time and will be too slow at scale, but let me make sure my basic logic is right first")
3. Optimize from there, narrating each improvement


This approach has a crucial benefit: if you run out of time, you have a working solution rather than an incomplete optimal one.


### Step 4: Test With Examples


After writing your initial solution, don't just declare it done. Walk through a test case manually:


- "Let me run this with input [example] and trace the execution..."
- "What happens if the input is empty? Let me check... ah, I see — I'd need to add a guard clause here."
- "What about a large input? The time complexity here is O(n), so..."


Testing your own code demonstrates rigor and catches bugs before the interviewer has to point them out.


### Step 5: Discuss Optimization


Even if you don't have time to implement improvements, discussing them demonstrates depth:


- "If I had more time, I'd optimize this by [approach], which would reduce time complexity from O(n²) to O(n log n)."
- "In a production context, I'd also add error handling for [edge cases] and add logging for debugging."
- "The tradeoff between this approach and [alternative] is [explanation]."


---


## 6.3 The Anatomy of a Coding Problem


For roles that genuinely require coding ability (software engineering, data science, data engineering), the coding interview typically follows a predictable structure:


**Problem statement:** Usually 2–5 sentences describing a function, transformation, or algorithm to implement.


**Examples:** One or two input/output pairs to clarify the expected behavior.


**Hidden constraints:** Often revealed after you've started — "what if the input can be very large?" or "now do it without using extra memory."


**Follow-up questions:** Variations or optimizations asked after you've solved the original problem.


### Reading the Problem Actively


Before doing anything, read the problem statement twice:


1. First read: understand the high-level task
2. Second read: look for specific constraints, edge cases, and unusual wording


Underline or note: the input format, the output format, any explicit constraints (size, time, memory), and any ambiguous terms that need clarification.


### Common Problem Categories


Most coding interview problems fall into a handful of categories. Recognizing the category often points you toward the right data structure or algorithm:


| Category | Signal Keywords | Common Approaches |
|---|---|---|
| Array/String manipulation | "given a list," "substring," "rotate" | Two pointers, sliding window, hash map |
| Tree/Graph traversal | "hierarchy," "connected," "shortest path" | DFS, BFS, recursion |
| Dynamic programming | "maximum/minimum," "number of ways," "optimal" | Memoization, bottom-up DP |
| Sorting/Searching | "find," "k-th largest," "sorted order" | Binary search, quicksort, heap |
| Design | "implement," "class," "data structure" | Object-oriented design patterns |


### Common Misconception


**Misconception: If you don't immediately recognize the optimal algorithm, you've failed.**


Wrong. Most experienced interviewers start with a brute-force approach themselves when solving new problems. Not recognizing the optimal approach immediately is normal and expected. What matters is: (1) Can you produce a correct solution of any efficiency? (2) Do you understand why it's not optimal? (3) Do you have the tools to reason about improving it? A candidate who produces a brute-force O(n²) solution while narrating why it's inefficient and describing what a better approach would look like often scores better than a candidate who produces an optimal solution silently.


---


## 6.4 Handling Unknown Problems With Composure


What separates the best technical interview performers isn't that they know more algorithms. It's how they behave when they genuinely don't know the answer.


### The Composure Framework


When you hit a wall:


**Step 1: Say it out loud.** "I'm not immediately seeing the right approach here — let me think for a moment." This is far better than silence. Silence looks like freezing; narrating your uncertainty looks like composure.


**Step 2: Return to first principles.** What do you know about the problem? What properties does the data have? What's the simplest possible version of this problem you could solve?


**Step 3: Ask a targeted question.** "I'm trying to decide between [approach A] and [approach B]. Is there a constraint I should factor in?" or "Am I on the right track thinking about this as a graph problem?" A good targeted question shows that you understand the problem well enough to ask the right question, even if you don't have the answer.


**Step 4: Propose a partial solution.** "I can solve the case where the input is sorted, but I'm not sure about the unsorted case. Should I start there?" Partial credit is always better than no answer.


---


## 6.5 Story Type: Challenge Overcome


This chapter introduces the Challenge Overcome story type for your story library — a story about a difficult problem you had to work through, demonstrating persistence, resourcefulness, and the ability to handle adversity.


For technical roles, a Challenge Overcome story often involves a technical problem you had to solve without clear guidance. But it doesn't have to be technical — any significant professional challenge works.


### What Makes a Great Challenge Overcome Story


- **The challenge is genuine** — not routine difficulty, but something that tested you
- **The difficulty is clearly communicated** — the listener needs to feel the weight of the problem
- **Your specific approach is described** — not just "I worked hard" but what specifically you did
- **There is resolution** — the challenge was overcome, even if imperfectly, and something was learned
- **The learning applies forward** — what does this story say about how you handle hard things?


### Maya's Challenge Overcome Story


*"When I joined Luminos, our analytics infrastructure was held together with what I can only describe as duct tape and prayer. As the PM for the data products team, I was responsible for shipping features but had no real visibility into how users were behaving in the product — our tracking was unreliable and our analyst was working with 6-week-old batch data. I needed to make prioritization decisions, and I essentially couldn't trust the data I had.*


*I didn't have budget to rebuild the infrastructure, and our engineering team was fully allocated. So I did something unconventional: I spent two weeks personally learning our current data pipeline — what tables existed, what was being tracked, what wasn't, and where the specific gaps were. I got to the point where I could write basic SQL queries myself and identify which data was clean and which was corrupted.*


*I then wrote a two-page brief for our CTO showing three specific examples where data I'd been using for decisions was systematically biased, and the business impact of those decisions. He approved a 6-week engineering sprint to rebuild the core tracking within a week of reading it.*


*What I learned is that data problems don't get fixed by asking the data team to fix data problems. They get fixed by someone with decision-making authority understanding specifically what's broken and specifically what it costs. I've applied that lesson in every product role since — if I can't get traction on a technical problem through normal channels, I build the business case myself."*


---


## 6.6 Mock Interview: Technical Problem-Solving


**Interview Question:** "Write a function that takes a list of integers and returns the two numbers that add up to a specific target. You can assume there's exactly one solution, and you can't use the same element twice."


**Sample Response:** "Before I write anything, let me clarify a few things. You said there's exactly one solution — does that mean I should raise an error if no solution exists, or is that an assumption I can hold? And is the list sorted, or should I assume arbitrary order?


[Interviewer confirms: assume unsorted, no error handling needed]


Okay, thank you. Let me think through approaches. The brute-force approach would be two nested loops: for each number, check all other numbers and see if they add up to the target. That works, but it's O(n²) time. For a large list, that's going to be slow.


A better approach: I can use a hash set. As I iterate through the list, for each number x, I check whether (target − x) is already in the set. If it is, I've found my pair. If not, I add x to the set and continue. This gives me O(n) time and O(n) space.


Let me write the hash set version:


```
def two_sum(nums, target):
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []
```


Let me trace through this with an example: nums = [2, 7, 11, 15], target = 9.


- i=0, num=2, complement=7. 7 not in seen. seen = {2: 0}
- i=1, num=7, complement=2. 2 is in seen at index 0! Return [0, 1].


That looks correct. Edge case: what if there are duplicate values? For example, nums = [3, 3], target = 6.


- i=0, num=3, complement=3. 3 not in seen yet. seen = {3: 0}
- i=1, num=3, complement=3. 3 is in seen at index 0, which is different from i=1. Return [0, 1].


That works correctly because I'm storing indices.


If you want me to optimize further or handle additional edge cases, I can do that."


**Feedback Framework:** A strong answer should: (1) Begin with clarifying questions before touching the problem; (2) Explicitly discuss multiple approaches and explain the tradeoff before choosing one; (3) Narrate the logic as code is being written, not after; (4) Test with at least one example including an edge case. Common mistakes: jumping straight to code without clarifying; writing a working solution silently then explaining it afterward (reverses the process the interviewer is evaluating); stopping after writing code without testing it.


---


**Interview Question:** (For a technical PM or analyst role) "Given a table of user sessions with columns `user_id`, `session_date`, and `session_duration_minutes`, write a SQL query to find the top 10 users by average session duration in the past 30 days, excluding users who had fewer than 5 sessions in that period."


**Sample Response:** "Let me clarify a couple of things before I write anything. When you say 'past 30 days,' do you mean the last 30 calendar days from today, or a fixed date range? And is `session_date` a date type, or a datetime? I want to make sure my date arithmetic is correct.


[Interviewer: last 30 days from today, session_date is a DATE type.]


Good, thank you. My approach: I need to (1) filter to sessions in the past 30 days, (2) group by user_id to compute average duration and count sessions, (3) filter out users with fewer than 5 sessions, and (4) sort by average duration descending and take the top 10.


```
SELECT
  user_id,
  COUNT(*) AS session_count,
  AVG(session_duration_minutes) AS avg_duration_minutes
FROM user_sessions
WHERE session_date >= CURRENT_DATE - INTERVAL '30 days'
GROUP BY user_id
HAVING COUNT(*) >= 5
ORDER BY avg_duration_minutes DESC
LIMIT 10;
```


Let me trace through this: the WHERE clause filters to the past 30 days. GROUP BY user_id computes per-user aggregates. HAVING filters to users with at least 5 sessions — this is important: WHERE filters rows before grouping, HAVING filters groups after grouping. ORDER BY sorts by average duration descending, and LIMIT 10 takes the top 10.


One thing to check: if a user has a NULL session_duration_minutes, AVG will ignore those NULLs in the average, which may or may not be the intended behavior. If NULLs should be treated as zero or excluded entirely, I'd add a WHERE session_duration_minutes IS NOT NULL or use COALESCE.


Is there anything about the data model I should know — for example, are there duplicate rows, or is each row one session?"


**Feedback Framework:** A strong answer should: (1) Clarify date arithmetic and data types before writing — these are real sources of bugs; (2) Articulate the logical structure of the query before writing it, showing the plan; (3) Correctly distinguish WHERE (pre-aggregation filter) from HAVING (post-aggregation filter) — this is a common test; (4) Proactively identify potential edge cases (NULLs, duplicates). Common mistakes: writing COUNT(*) as the session filter without flagging what happens to NULL rows; forgetting HAVING and using a subquery when HAVING is cleaner; not explaining the WHERE/HAVING distinction.


---


## 6.7 Exercises


### Concept Check


**Q1.** (Connects to Chapter 5) How does the Think-Out-Loud Principle in technical interviews relate to what you learned about behavioral interviews? What underlying quality are both approaches testing?


**Answer:** Both approaches are testing the quality of your thinking process, not just your outputs. In behavioral interviews, the STAR method is a framework for communicating your reasoning about past situations — showing *how* you approached a problem, not just what happened. In technical interviews, thinking out loud is a framework for making your real-time problem-solving process visible to the interviewer. Both approaches test the same underlying quality: self-awareness combined with structured thinking. The interviewer in both contexts is asking: "Can I trust this person's judgment? Can I follow their reasoning? Would I want to work through hard problems with them?" A candidate who produces a correct behavioral or technical answer while hiding their thought process denies the interviewer the evidence they need to answer those questions.


---


**Q2.** Why should you start with a brute-force solution in a coding interview, even if you know a more optimal approach exists?


**Answer:** Starting with brute-force has three advantages: (1) **Guarantees a working solution:** If you run out of time, you have something correct rather than an incomplete optimal solution. A working O(n²) solution is worth more than an unfinished O(n log n) one. (2) **Demonstrates logical soundness before optimization:** Showing you can correctly solve the simple version before optimizing proves your fundamental understanding of the problem. Many candidates who jump to optimization get the logic wrong because they're managing complexity they haven't earned yet. (3) **Creates a natural communication structure:** "Here's my brute force approach, and here's why it's not optimal, and here's the direction I'd go to improve it" is a clear narrative arc that is easy to follow and score positively.


---


**Q3.** What should you do when you hit a complete wall in a technical interview and genuinely can't see a path forward?


**Answer:** Follow the Composure Framework: (1) Say it out loud rather than sitting in silence — "I'm not immediately seeing the path here, let me think through this." Narrating your pause is categorically better than silent freezing. (2) Return to first principles — restate what you know about the problem, what the data properties are, what you'd need to be true for any solution to work. (3) Ask a targeted question that demonstrates problem understanding — not "can you give me a hint?" but "I'm trying to decide between a graph-based approach and a dynamic programming approach — can you tell me if there's a constraint I should factor in?" (4) Propose a partial solution — "I can solve the case where the input is sorted. Let me start there, and then we can discuss how to handle unsorted input." Partial progress is always better than no progress.


---


**Q4.** Name the four dimensions that most technical interviewers are scoring simultaneously. Rank them in order of how much weight you think candidates mistakenly place on them vs. how much weight interviewers actually give them.


**Answer:** The four dimensions: (1) Problem comprehension, (2) Solution approach, (3) Communication, (4) Handling edge cases. Candidates mistakenly over-weight (2) Solution approach — specifically whether they arrive at the optimal solution. They typically under-weight (3) Communication — which many experienced technical interviewers prioritize highly, especially for collaborative roles. A candidate who communicates beautifully but misses the optimal solution often scores higher than a candidate who finds the optimal solution silently. Candidates also under-weight (1) Problem comprehension — skipping clarifying questions is viewed as poor engineering judgment, not efficiency. Candidates often don't realize (4) Handling edge cases is being scored separately — some interviewers specifically add complications mid-problem to see how candidates adapt.


---


### Application Problems


**Q1.** You're in a coding interview and the interviewer gives you this problem: "Given a string, find the length of the longest substring without repeating characters." Walk through the Five-Step Framework applied to this problem. You don't need to write production code — describe what you would say and do at each step.


Hint
Think about what clarifying questions are relevant, what data structures are helpful for tracking "seen" characters, and what edge cases exist (empty string, all unique, all same character).


**Answer:**


*Step 1 — Clarify:* "A few quick questions: is the input guaranteed to be ASCII characters, or should I handle Unicode? Is an empty string a valid input, and if so, what should I return — 0? And just to confirm the output: I return the length, not the actual substring?"


*Step 2 — Think out loud about approach:* "My first instinct is brute-force: check all substrings, track which have all unique characters. That's O(n³) — definitely too slow. A better approach is a sliding window with a hash set: maintain a window from index left to right, expand right, and when I find a repeat, shrink from the left until the duplicate is removed. This gives O(n) time because each character is added and removed from the window at most once."


*Step 3 — Build incrementally:* "Let me code the sliding window approach, starting simple: `left = 0, max_len = 0, char_set = set()`. For each right pointer position, if the character is not in the set, add it and update max_len. If it is in the set, remove the leftmost character and advance left. Repeat."


*Step 4 — Test with examples:* "With 'abcabcbb': a,b,c added (set={a,b,c}, max=3); second a found, remove a from left, advance left. Add new a (set={b,c,a}, max=3). Continue... final answer: 3. Let me also check 'bbbbb': b added, max=1; second b is duplicate, remove first b, advance left. Add b again, max stays 1. Correct answer: 1."


*Step 5 — Discuss optimization:* "I could further optimize with a hash map that stores indices instead of just a set, so when we find a duplicate, we can jump left directly to max(left, last_seen_index + 1) rather than incrementing one by one. That's still O(n) but with fewer iterations in practice."


---


**Q2.** You're interviewing for a data analyst role and the interviewer asks you to write a SQL query. You're given two tables: `orders` (order_id, customer_id, order_date, amount) and `customers` (customer_id, name, signup_date). The question: "Find the customers who placed their first order within 30 days of signing up."


Walk through your approach using the Five-Step Framework.


Hint
Think about what "first order" means in SQL — you'll need to aggregate per customer. Think about which database functions handle date differences.


**Answer:**


*Step 1 — Clarify:* "A couple of clarifications: when you say 'first order,' should I find the minimum order date per customer, or is there a first-order flag I should use? And which database are we targeting — I want to use the correct date arithmetic function (DATEDIFF in MySQL, date subtraction in PostgreSQL, etc.)?"


*Step 2 — Approach:* "I'll need to (1) find each customer's first order date using MIN(order_date) grouped by customer_id, (2) join that result with the customers table, and (3) filter where first_order_date - signup_date &#x3C;= 30."


*Step 3 — Build the query:*


```
WITH first_orders AS (
  SELECT customer_id, MIN(order_date) AS first_order_date
  FROM orders
  GROUP BY customer_id
)
SELECT c.customer_id, c.name, c.signup_date, fo.first_order_date
FROM customers c
JOIN first_orders fo ON c.customer_id = fo.customer_id
WHERE fo.first_order_date - c.signup_date &#x3C;= 30;
```


*Step 4 — Test:* "Let me check edge cases: a customer who never ordered won't appear in first_orders, so they'll be filtered out by the INNER JOIN — which seems correct, they don't meet the condition. A customer who signed up and ordered on the same day would have a difference of 0, which is ≤ 30, so they'd be included — seems right."


*Step 5 — Optimize:* "If this table has millions of rows, I'd want an index on orders(customer_id, order_date) and customers(customer_id). I'd also consider whether the business wants customers who placed exactly their first order within 30 days, or customers who placed any order within 30 days — those are different queries."


---


**Q3.** (Connects to Chapter 4) Write a Challenge Overcome story for your story library. The challenge should involve a technical or analytical problem you faced where you had to be resourceful. Use the three-layer structure and ensure it includes: what made it genuinely hard, the specific steps you took, and what you would do similarly or differently today.


**Answer (example/template):**
*Situation:* "In my second year as a product manager, I inherited ownership of a feature that had been in development for 8 months but had never shipped. The codebase had three contributors, no documentation, and the original PM had left the company. My job was to understand what it did, why it wasn't done, and whether to finish it or kill it — in two weeks."


*What I Did:* "I started by reading every GitHub commit comment and every Jira ticket associated with the feature — about 4 hours of archaeology. I then scheduled individual 30-minute sessions with each of the three engineers who'd contributed, asking each person to walk me through their understanding of the feature's intent. I found that all three had different understandings of what it was supposed to do, which was likely why it was stuck. I then found two email threads between the original PM and a key customer that clarified the original intent. I wrote a one-page document summarizing what the feature was supposed to do, what had been built, and the gap between them. The gap was actually small — about 2 weeks of engineering work, but it required a clear decision about which customer use case to optimize for."


*Result:* "My document became the basis for a 90-minute product decision meeting that had been avoided for months because nobody had the full picture. We shipped the feature 3 weeks later. Two of the three engineers told me it was the first time they felt like a PM had really understood their work before making a decision. I now start any inherited project with an archaeology session — I read everything before I ask anyone anything, so that my conversations are informed, not exploratory."


---


### Think Deeper


**Q1.** Some technology companies have moved away from algorithm-based coding interviews (whiteboard coding, LeetCode problems) toward work-sample assessments (take-home projects, pair programming on real code). Which approach do you think is more effective at predicting real-world job performance, and what does each approach miss?


**Discussion:** Algorithm-based interviews favor candidates who have specifically prepared for algorithm interview questions — which is a learnable skill that doesn't necessarily correlate with day-to-day engineering capability. A brilliant software engineer who hasn't practiced LeetCode recently may bomb a LeetCode interview, while someone who has spent 200 hours on LeetCode but has limited real-world design experience may pass. Work-sample assessments have better face validity (they look more like real work) and tend to reveal how candidates handle ambiguity, documentation, testing, and practical tradeoffs. Their weakness: they favor candidates with uninterrupted time (those without caregiving responsibilities, second jobs, or other constraints may be disadvantaged by take-home projects), and they can reveal coding style and patterns that inadvertently expose demographic signals. Neither approach is neutral. The best hiring processes combine both: a short problem-solving component to assess analytical thinking, and a collaborative work-sample to assess practical engineering judgment.


---


## Chapter Summary


Technical interviews are not just about whether you can write correct code. They're about whether you can think rigorously, communicate clearly, and maintain composure when problems are hard and paths forward are unclear.


You learned the Five-Step Framework: clarify first, think out loud about approaches, build incrementally, test your own work, and discuss optimization. You saw how this framework applies to coding, SQL, and other analytical problem-solving contexts.


You added the Challenge Overcome story to your story library — a story about a difficult problem you navigated with resourcefulness and persistence.


In Chapter 7, we move to one of the most feared but most learnable interview formats: the system design interview, where you're asked to design an entire distributed system from scratch. It's less about knowing every technical detail and more about demonstrating the engineering judgment that great senior engineers show every day.

© Socratopia — socratopia.app← PreviousBehavioral Interviews — The Art of StorytellingNext →Technical Interviews — System Design•*Before the next coding screen, practice the first 90 seconds out loud: clarify inputs, state constraints, name your approach. If you can't narrate those three things cleanly, the rest of the interview won't save you.

Download FreeSocratopia · No reading required · No language barrier