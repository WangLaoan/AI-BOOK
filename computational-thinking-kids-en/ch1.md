# Chapter 1: What Makes an Algorithm an Algorithm?


You already follow algorithms every day — you just don't call them that.


When you tie your shoes, you follow a sequence of steps that produces the same result every time: a knot that holds. When your teacher says "line up in alphabetical order," you're executing a sorting algorithm. When you look up a word in the dictionary, you don't start at the first page and read every entry — you jump to roughly the right section, then narrow down. That's a search algorithm.


But here's the thing: not every set of instructions is an algorithm. A recipe says "add salt to taste." How much is that? It depends on who's tasting. A traffic law says "drive at a safe speed." What counts as safe? It depends on the road, the weather, the driver. These instructions work because a human fills in the gaps with judgment.


An algorithm can't rely on judgment. An algorithm has to work even if the person — or machine — following it has zero judgment at all. And that constraint, strange as it sounds, is what makes algorithms so powerful.


## 1.1 The Three Requirements


What separates an algorithm from a regular set of instructions? Three things, and all three are non-negotiable.


**Requirement 1: It works for any valid input.**


A recipe for chocolate cake works for one specific task: making chocolate cake. If you try to use it to make bread, it fails. An algorithm for sorting, on the other hand, must sort *any* list — ten numbers, a million names, a deck of cards, a shelf of books. It doesn't get to know the input in advance and prepare accordingly. It must handle whatever valid input shows up.


**Requirement 2: It always finishes.**


An instruction like "keep stirring until it looks right" might never end if you can't tell what "right" looks like. An algorithm must guarantee that it terminates — that it reaches a final answer in a finite number of steps. No infinite loops. No "keep going until you feel done."


**Requirement 3: Every step is completely unambiguous.**


"Mix well." Well enough for what? For how long? With what motion? An algorithm's steps must be so precise that two different people (or machines) following them independently would do *exactly* the same thing at every point. No room for interpretation. No judgment calls.


### Definition: Algorithm


An algorithm is a finite sequence of unambiguous steps that, for any valid input, produces the correct output and always terminates.


In plain language, this means: an algorithm is a set of instructions so precise that even a machine with no understanding — no common sense, no intuition, no ability to improvise — can follow them and get the right answer every time.


This is a remarkably high bar. Most instructions humans give each other don't come close. And that's exactly why algorithms are so useful: because they *do* meet this bar, they can be trusted to work without supervision, millions of times, without error.


## 1.2 Algorithms vs. Everything Else


Let's sharpen our understanding by comparing algorithms to other kinds of instructions.


**Recipes** are close to algorithms, but they fail Requirement 3. "Simmer until thickened" — how thick? "Season to taste" — whose taste? A recipe assumes a human cook who can make judgment calls. If you gave a recipe to a robot with no taste buds and no visual processing, it would be stuck.


**Laws** fail Requirement 1 and sometimes Requirement 3. "Drive at a reasonable speed" is deliberately vague — it's meant to be interpreted by humans in different situations. And laws have exceptions, edge cases, and conflicting provisions that require judges to resolve.


**Rules of thumb** ("buy low, sell high") are too vague to be algorithms. When is a price "low"? Low compared to what? A rule of thumb gives you a general direction; an algorithm gives you exact steps.


**Mathematical formulas** come closest. The formula for converting Celsius to Fahrenheit — multiply by 9/5, then add 32 — meets all three requirements. For any temperature (valid input), the formula gives exactly one answer (unambiguous), and it finishes in two steps (terminates). A formula *is* an algorithm, just a very short one.


### Common Misconception


**"An algorithm is just a list of steps."** This misses the point. A to-do list is a list of steps ("1. Buy groceries. 2. Pick up dry cleaning. 3. Call dentist.") but it's not an algorithm — the steps don't take an input and produce an output, and "buy groceries" is hopelessly ambiguous (which groceries? from where? how much of each?). What makes an algorithm special isn't that it has steps — it's the three requirements: works for all valid inputs, always terminates, and is completely unambiguous.


## 1.3 Why Precision Matters


You might be thinking: why does this matter? Humans communicate imprecisely all the time and we get along fine. Why insist on this extreme level of precision?


Here's why: because we want to hand these instructions to machines that process them billions of times, unsupervised, with no ability to ask for clarification.


When a GPS navigation system calculates your route, it runs an algorithm. If that algorithm had even one ambiguous step — one moment where the answer depended on "judgment" — the system would break. Not for one user, but for millions of users simultaneously.


When a bank processes transactions, it runs algorithms. If the algorithm for "calculate the balance" had a step that said "round to approximately the right amount," your bank balance would be wrong. Not by much, maybe — but wrong. And wrong billions of times per day.


The power of algorithms comes precisely from their rigidity. Because they are completely unambiguous, they can be:


- **Automated**: run by machines without human supervision
- **Replicated**: run millions of times with guaranteed identical behavior
- **Verified**: checked for correctness by examining the steps, not just the output
- **Composed**: combined into larger algorithms, because the output of one can be trusted as input for the next


## 1.4 Algorithms in Your Digital Life


Every time you use a digital device, you're triggering algorithms — usually dozens of them working together.


**Spell-check** runs an algorithm: for each word you type, it checks whether the word appears in a dictionary. If not, it runs another algorithm to find the closest matching words and suggests them. The algorithm doesn't understand English — it just compares strings of letters.


**GPS navigation** runs an algorithm to find the shortest (or fastest) route from your location to your destination. The algorithm considers thousands of possible routes and picks the best one. When traffic conditions change, it re-runs the algorithm with updated information.


**Auto-complete on your phone** runs an algorithm that predicts the next word you're likely to type based on the words you've already typed and the patterns of millions of other users. (We'll learn much more about how this kind of prediction works in Part VI.)


**Video game AI** — the enemies in a game that chase you, hide behind walls, or team up against you — are all running algorithms. Some are simple ("move toward the player"), some are complex ("if the player has a weapon, take cover; if not, charge"). But all of them are algorithms: precise instructions that the game follows without judgment.


### Pause and Think


Here's a question worth sitting with: *Is a human being following an algorithm when they decide what to have for lunch?*


Think about it. You consider what's available, what sounds good, maybe what you ate yesterday, whether you're in a hurry. Is that an algorithm?


Probably not — because the process is full of judgment calls, vague preferences, and steps you couldn't describe precisely even if you tried. But if you *could* describe every step precisely enough that a machine could replicate your lunch decisions perfectly... then yes, it would be an algorithm.


The boundary between "algorithm" and "not algorithm" isn't about complexity. It's about precision.


## 1.5 One Photo's Journey Begins


Let's start a story that will follow us through the entire book.


You're at the park, and you take a photo of your dog with your phone. The shutter clicks. The camera sensor captures millions of tiny light measurements — one for each pixel. Your phone now has a grid of numbers: each number represents the color and brightness of one tiny dot in the image.


Right now, this is just raw data. A massive grid of numbers sitting in your phone's memory.


But over the course of this book, we'll follow this photo as it travels through every major idea in computer science:


- It will be **compressed** to take up less space (Part II)
- It will be **encrypted** so no one can see it except the person you send it to (Part III)
- It will be **split into packets** and sent across the internet (Part IV)
- It will be **indexed** so search engines can find it (Part V)
- It will be **analyzed by a machine learning model** that identifies the faces in it (Part VI)
- And finally, we'll ask: does the machine actually **understand** what the photo shows? (Part VII)


By the end of the book, you'll understand every step of that journey. But first, we need to understand algorithms — because every one of those steps *is* an algorithm.


## 1.6 Exercises


### Concept Check


**Q1.** Which of the following is an algorithm? Explain why or why not for each.


- (a) "Sort these cards from smallest to largest."
- (b) "Find the smallest card in the pile, put it first. Find the smallest remaining card, put it second. Repeat until all cards are placed."
- (c) "Organize these cards in a nice order."


**Answer:** (b) is an algorithm. It specifies exactly what to do at each step (find the smallest remaining card), the steps are unambiguous (there is always exactly one smallest remaining card, or a specific way to break ties), it terminates (each step removes one card from the pile, so it must finish), and it works for any set of numbered cards. (a) is close but ambiguous — it says what result to achieve but not *how* to achieve it. A machine given only (a) wouldn't know what steps to take. (c) fails badly — "nice" is subjective, so the instruction is ambiguous.


**Q2.** A recipe says: "Bake at 350°F for 25–30 minutes, or until golden brown." Why is this not an algorithm?


**Answer:** It fails the unambiguity requirement in two ways. First, "25–30 minutes" is a range, not a specific time — when exactly should you stop? Second, "golden brown" is a subjective visual judgment — two different people might disagree about whether the color qualifies. An algorithm would need to specify an exact time or an exact, measurable condition (e.g., "until the internal temperature reaches 200°F").


**Q3.** Does the formula "area = length × width" qualify as an algorithm? Check it against all three requirements.


Hint
Consider: does it work for any valid input? (What counts as "valid"?) Does it always terminate? Is every step unambiguous?


**Answer:** Yes, it qualifies. (1) It works for any valid input — any pair of positive numbers representing length and width. (2) It always terminates — multiplication is a single step that always produces a result. (3) It is completely unambiguous — "multiply, then you have the area" leaves no room for interpretation. It's a very simple algorithm, but it meets all three requirements.


**Q4.** Name one algorithm you used today before opening this book. Describe its steps precisely enough that a machine could follow them.


**Answer:** Answers will vary. Example: "Looking up a contact on my phone. Step 1: Open the contacts app. Step 2: Type the first letter of the person's name. Step 3: The app filters to contacts starting with that letter. Step 4: Scroll to find the specific name. Step 5: Tap to open." Note that even this description has some ambiguity ("scroll to find" — what if there are thousands?). Making it fully precise reveals how much hidden complexity everyday tasks contain.


### Application Problems


**Q1.** Write an algorithm for determining whether a given year is a leap year. Your algorithm should be precise enough that a machine with no knowledge of calendars could follow it. Test your algorithm on: 2000, 1900, 2024, 2023.


Hint
The leap year rule has three conditions involving divisibility by 4, 100, and 400. The order in which you check them matters.


**Answer:** Algorithm: Given a year Y:


1. If Y is not divisible by 4, then Y is NOT a leap year. Stop.
2. If Y is divisible by 4 but not by 100, then Y IS a leap year. Stop.
3. If Y is divisible by 100 but not by 400, then Y is NOT a leap year. Stop.
4. If Y is divisible by 400, then Y IS a leap year. Stop.


Testing: 2000 → divisible by 4 ✓, by 100 ✓, by 400 ✓ → leap year ✓. 1900 → divisible by 4 ✓, by 100 ✓, by 400 ✗ → not a leap year ✓. 2024 → divisible by 4 ✓, by 100 ✗ → leap year ✓. 2023 → not divisible by 4 → not a leap year ✓.


**Q2.** Consider this instruction: "Find the tallest person in the room." Is this an algorithm? If not, rewrite it as one.


**Answer:** As stated, it's not an algorithm — "find" is ambiguous. How do you compare? What if two people are the same height? Here's an algorithm version: (1) Point to the first person. Call them "tallest so far." (2) Move to the next person. Compare their height to "tallest so far." If they are taller, they become the new "tallest so far." If they are the same height or shorter, keep the current "tallest so far." (3) Repeat step 2 for every remaining person. (4) When all people have been compared, "tallest so far" is the tallest person. This algorithm works for any group of one or more people, always terminates, and every step is unambiguous. Notice: this is essentially the same logic as selection sort — a preview of Chapter 2.


**Q3.** You want to explain to a friend how binary search works (we'll study it formally in Chapter 4). Without using the term "binary search," write instructions for finding a specific word in a physical dictionary as efficiently as possible. Make your instructions precise enough to qualify as an algorithm.


Hint
Don't start from the beginning. Think about how you actually use a dictionary — you open it somewhere in the middle and decide which direction to go.


**Answer:** Algorithm: Given a word W and a dictionary:


1. Open the dictionary to the middle page.
2. Look at the first word on that page. Call it M.
3. If M equals W, you found it. Stop.
4. If W comes before M alphabetically, the target word is in the first half. Discard the second half.
5. If W comes after M alphabetically, the target word is in the second half. Discard the first half.
6. If the remaining section has zero pages, the word is not in the dictionary. Stop.
7. Go to step 1, but applied only to the remaining half.


This algorithm always terminates because the remaining section is cut in half each time — eventually it reaches one page or zero pages. It works for any word and any alphabetically sorted dictionary. Every step is unambiguous. This is, in fact, exactly how binary search works — and in Chapter 4, we'll discover something remarkable about how few steps it needs.


### Think Deeper


**Q1.** Can a human follow an algorithm? Can a human *be* an algorithm? What's the difference?


**Discussion:** A human can certainly follow an algorithm — that's what you do when you follow a precise recipe or the leap year rules above. But a human probably can't *be* an algorithm, because humans make mistakes, get tired, exercise judgment, and sometimes deliberately deviate from instructions. An algorithm is a description of a process, not the process itself. The same algorithm can be executed by a human, a computer, or even a mechanical device. The distinction matters: when we say "this computer runs an algorithm," we mean the computer follows the steps precisely. When a human follows the same steps, they're executing the algorithm — but they're not the algorithm itself. This distinction will become important in Part VII, when we ask whether computers can truly "think."


**Q2.** Suppose you could write an algorithm that perfectly predicts what you'll have for lunch tomorrow. Would that mean your lunch choice was "algorithmic" all along? Or would writing the algorithm *change* it into one?


**Discussion:** This is a genuinely open question. If a perfect prediction algorithm exists, it suggests your decision process — however it feels from the inside — is in some sense deterministic and describable. But there's a twist: if you *know* the prediction, you could deliberately choose something different, breaking the algorithm. This is a playful version of a deep problem in computer science called self-reference, which we'll encounter again in Part VII when we meet the halting problem. For now, notice that algorithms and the things they describe can interact in surprising ways.


**Q3.** In Chapter 1.4, we mentioned that auto-complete predicts your next word using patterns from millions of other users. That's not an algorithm in the sense we've defined it — it doesn't follow precise unambiguous steps to *compute* the answer. It learns from examples. How is this different from the algorithms we've been discussing? And when should you use one instead of the other?


**Discussion:** This touches on a crucial distinction in modern computer science. **Algorithms** (in the sense of this chapter) work by following precise, unambiguous rules: if X, then do Y; otherwise do Z. We know exactly why they produce their answers — we can trace every step. But **machine learning systems** work differently: they learn patterns from thousands of examples and make predictions based on those patterns, often in ways that are hard to explain. ("Why did the AI think this email is spam?" → "It learned patterns from many spam examples.")


Both are powerful. An algorithm for calculating leap years is precise and explainable — you can verify its correctness. But an algorithm for recognizing faces would be impossibly complex to write as explicit steps; machine learning at faces from millions of photos and learns the pattern. Here's the difference:


- **Use an algorithm when**: you can define exact rules, the problem has a clear logic, and you need to know *why* the answer is correct.
- **Use machine learning when**: you have lots of examples but can't easily define the rules, and the problem is about recognizing patterns.


And here's the kicker: auto-complete's predictions, spam filters, and face recognition are becoming more important than traditional algorithms in modern life. By Part VI of this book, we'll dive deep into how these learning systems work. But even then, they rely on algorithms underneath — machine learning algorithms just operate differently. They're a different tool for the toolkit, not a replacement for algorithmic thinking. Both are computations; they just compute in fundamentally different ways.


> **Unplugged Challenge**: Write instructions for making a peanut butter and jelly sandwich (or any simple sandwich). Give them to a friend and tell them to follow the instructions *literally* — no interpreting, no filling in gaps, no using common sense. If your instructions say "put the peanut butter on the bread," your friend should set the entire jar on top of the bread. See how many revisions it takes before your algorithm produces a correct sandwich with no ambiguity. This exercise reveals just how much hidden precision real algorithms require.


## Chapter Summary


An algorithm is not just "a set of steps" — it is a set of steps so precise that a machine with zero judgment can follow them and get the correct answer for any valid input, every time, guaranteed to finish. This standard of precision is what separates algorithms from recipes, rules of thumb, and everyday instructions.


We've begun the journey of "One Photo" — a photograph that will travel through every major idea in computer science as this book progresses. Right now, the photo is just a grid of numbers in your phone's memory. By the end of the book, you'll understand every transformation it undergoes.


In the next chapter, we'll take on our first real algorithmic challenge: given a pile of shuffled cards, how do you put them in order? You might think there's one obvious answer — but there are many, and some are dramatically faster than others. The question of *which algorithm to choose* is the heart of computer science.


**Key Thought:** An algorithm's precision is what gives it power — a machine with zero judgment can execute it perfectly every time.

© Socratopia — socratopia.appNext →Sorting — Finding Order in Chaos•*Next chapter we tackle the first real puzzle: given a pile of shuffled cards, how do you put them in order? It sounds like there's one obvious answer — but there are many, and some are wildly faster than others. Want to race them?

Download FreeSocratopia · No reading required · No language barrier