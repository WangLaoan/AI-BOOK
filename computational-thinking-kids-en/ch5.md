# Chapter 5: What Is Information?


We say computers "process information." Your phone stores information. The internet transmits information. But what *is* information, exactly?


It's not the same as data. A hard drive full of random noise contains plenty of data but arguably no useful information. A single sentence — "School is cancelled tomorrow" — contains very little data but might be the most informative thing you hear all week.


So data and information aren't the same thing. What's the difference? And can we measure information precisely — not just "a lot" or "a little," but a specific number?


In 1948, a mathematician named Claude Shannon answered these questions in a way that changed the world.


## 5.1 Information Is the Reduction of Uncertainty


Imagine it's a sunny morning and someone tells you: "The sun is up." Is that informative? Not really — you already knew that. The message doesn't change your understanding of the world.


Now imagine it's a sunny morning and someone tells you: "School is cancelled." *That* is informative — you didn't expect it, and the message changes what you know.


Shannon's insight was this: **information is the reduction of uncertainty.** A message is informative to the extent that it tells you something you didn't already know — to the extent that it resolves uncertainty.


If you already know something, being told it again gives you zero information. If you had no idea what was coming, being told resolves maximum uncertainty — that's maximum information.


This isn't a vague philosophical observation. Shannon made it precise and mathematical.


### Definition: Information (Shannon's Definition)


Information is the measure of how much a message reduces the receiver's uncertainty. The more uncertain you were before the message, the more information the message carries.


In plain language, this means: surprise equals information. Expected messages carry little information. Unexpected messages carry a lot. And crucially, "information" is a property of the message *relative to what you already knew* — not a property of the message alone.


## 5.2 Measuring Information in Bits


How do you measure surprise mathematically? Shannon chose the simplest possible unit: the **bit** — the amount of information in a single yes/no answer when both outcomes are equally likely.


Think of it this way: if I flip a fair coin and tell you "heads," I've given you 1 bit of information. Before my message, you had two equally likely possibilities (heads or tails). After my message, you have one. Your uncertainty was halved — and halving uncertainty once is exactly 1 bit.


What about a die roll? Before I tell you the result, you have 6 equally likely possibilities. How many bits of information does the result carry?


The formula is: bits = $\log_2(\text{number of equally likely possibilities})$
For a coin: $\log_2 2 = 1$
Why $\log_2$
Does this sound familiar? It should — it's exactly the same mathematics behind binary search in Chapter 4! When binary search needs 20 comparisons to find one item among a million, it's gathering 20 bits of information — each comparison is one bit, one yes/no answer that halves the search space.


### A Practical Experiment: The Number Guessing Game


Here's a game that illustrates bits in action. A friend thinks of a number between 1 and 16. You can ask yes/no questions to find it. How many questions do you need?


Using information theory: $\log_2 16 = 4$
Try this strategy:


- **Question 1**: "Is it between 1 and 8?" (If yes, you've narrowed from 16 possibilities to 8 — one halving.)
- **Question 2**: "Is it between 1 and 4?" (One more halving: 8 → 4 possibilities.)
- **Question 3**: "Is it between 1 and 2?" (4 → 2 possibilities.)
- **Question 4**: "Is it 1?" (2 → 1 possibility. You've found it!)


Each question is 1 bit of information. Four questions = 4 bits = distinguishes among $2^4 = 16$
The next time someone says "I'm thinking of a number between 1 and a million," you can confidently say: "I can find it with at most 20 yes/no questions." And you can prove it using information theory.


### Common Misconception


**"More words = more information."** A 10,000-word essay about something you already know carries less information than a 3-word text that changes your plans. Information isn't about length — it's about how much your uncertainty decreases. A weather report that says "sun today" in a desert carries almost no information. The same report during monsoon season carries much more. The words are the same; the information content is completely different because the prior uncertainty is different.


## 5.3 When Information Is Zero


Shannon's definition has a surprising consequence: some messages carry *zero* information.


If I tell you "2 + 2 = 4," you already knew that. Zero uncertainty was resolved. Zero bits.


If a weather forecaster in the Sahara Desert says "it won't snow today," that carries essentially zero bits — you already knew that. The message confirms what was already certain.


If someone says "the next card I draw will be some card from this deck" — well, yes, obviously. Zero uncertainty resolved, zero information.


This isn't a flaw in the definition; it's a feature. It captures something genuinely true about communication: **telling people things they already know is literally uninformative.** The value of a message is precisely the surprise it delivers.


## 5.4 Information in Everyday Communication


Shannon's framework explains things we intuitively know about communication.


**Why headlines work**: A headline like "Mars Rover Discovers Water" is highly informative because it's unexpected. A headline like "Sun Rises in East" would be absurd — zero information content.


**Why gossip is compelling**: Gossip works precisely because it tells you things you didn't know about people you know. High surprise = high information content = high engagement.


**Why good teachers ask questions**: Recall from Chapter 1 that the Socratic method works by asking questions, not giving answers. Why? Because a question reveals your current uncertainty (what you don't know), and the answer that follows precisely targets that uncertainty. A lecture that tells you things you already understand has low information content for you; a well-targeted question identifies what you *don't* know and resolves exactly that.


**Why passwords need randomness**: A predictable password like "password123" carries low information content — an attacker can guess it easily because their uncertainty about your password is low (there are only a few common choices to check). A truly random 12-character password carries about 72 bits of information, meaning an attacker would need to try roughly $2^{72}$
## 5.5 The Connection to Binary Search


In Chapter 4, we discovered that binary search can find any item among a million possibilities with just 20 yes/no questions. Now we can understand *why*: each yes/no question provides exactly 1 bit of information, and $\log_2 1{,}000{,}000 \approx 20$
This reveals a deep connection between search and information: **searching is acquiring information.** Every comparison in binary search is an information-gathering step. When the search ends, you've gathered enough bits to pinpoint the answer.


And the formula $\log_2 n$
## 5.6 Exercises


### Concept Check


**Q1.** How many bits of information are in the outcome of:


- (a) A coin flip (2 possibilities)
- (b) Drawing one card from a 32-card deck
- (c) Choosing one student from a class of 30
- (d) Picking one day from a year of 365 days


**Answer:**


Notice that (b) works out to an exact whole number because 32 is a power of 2 ($2^5 = 32$
**Q2.** You already know today is a weekday (Monday through Friday). Someone tells you it's Wednesday. How many bits of information did they give you?


Hint
Your starting uncertainty isn't 7 days — you already know it's a weekday.


**Answer:** You started with 5 equally likely possibilities (Mon, Tue, Wed, Thu, Fri). Learning it's Wednesday resolves all uncertainty. Information: $\log_2 5 \approx 2.32$
**Q3.** A friend tells you: "I just rolled a standard die and got a number less than 7." How much information does this message carry? Why?


**Answer:** Zero bits. A standard die has faces 1–6, so *every* result is less than 7. You already knew this before the message. No uncertainty was resolved. The message is completely uninformative, even though it's a true statement about a random event.


**Q4.** Rank these messages from most to least informative, and explain your ranking:


- (a) "Tomorrow is Saturday" (you know today is Friday)
- (b) "You won the lottery" (odds: 1 in 10,000,000)
- (c) "It will rain tomorrow" (during a dry season with 5% chance of rain)
- (d) "It will rain tomorrow" (during monsoon season with 90% chance of rain)


**Answer:** From most to least informative:


1. **(b) "You won the lottery"**: $\log_2 10{,}000{,}000 \approx 23.3$
**(c) "Rain during dry season"**: High surprise — only 5% expected, so roughly $-\log_2 0.05 \approx 4.3$
**(d) "Rain during monsoon"**: Low surprise — 90% expected, so roughly $-\log_2 0.9 \approx 0.15$
**(a) "Tomorrow is Saturday"**: Zero bits. You already knew this with certainty.


### Application Problems


**Q1.** A true/false quiz has 10 questions. The answer key is a sequence of T's and F's — for example, TTFFTFTFFT. How many bits of information are in the answer key? Connect this to what you'd need to know to guess the answers perfectly.


Hint
Each question has 2 possibilities. How many total possible answer keys are there for 10 questions?


**Answer:** Each question has 2 possible answers, so 10 questions have $2^{10} = 1{,}024$
**Q2.** You're playing the number-guessing game from Chapter 4: someone picked a number between 1 and 128, and you need to find it. Using Shannon's framework, explain why 7 questions is both necessary and sufficient.


**Answer:** There are 128 equally likely possibilities. The information needed to identify one is $\log_2 128 = 7$
**Q3.** A classmate says: "I can compress any message down to 1 bit." Why is this claim impossible? What would it mean if it were true?


Hint
Think about how many different messages a single bit can represent.


**Answer:** A single bit can represent only 2 distinct values (0 or 1). If you could compress any message to 1 bit, that would mean every message maps to either 0 or 1. But there are far more than 2 possible messages in the world — so multiple different messages would have to map to the same bit value. When you try to decompress, you couldn't tell which original message the bit represents. Information would be irretrievably lost. A message carrying 100 bits of information *cannot* be losslessly compressed to fewer than 100 bits — that's Shannon's insight. We'll explore the precise limits of compression in Chapter 7.


### Think Deeper


**Q1.** Is a beautiful painting "information"? What about a poem that you read over and over? Shannon's definition seems to say that a message you've seen before carries zero information. Does that feel right?


**Discussion:** Shannon's definition is mathematically precise, but it captures only one sense of "information" — the technical, communication-theory sense. A painting seen for the hundredth time carries zero Shannon information (zero surprise), but it may carry aesthetic value, emotional resonance, and new interpretations that Shannon's framework doesn't measure. Shannon himself was careful to note that his theory applies to the *transmission* of messages, not their *meaning*. The meaning of a message and its information content (in the Shannon sense) are completely separate concepts. This is an important reminder: powerful mathematical definitions capture something real, but they don't capture everything. The word "information" means different things in everyday life and in information theory.


**Q2.** Two weather forecasters make predictions. Forecaster A says "Tomorrow will be sunny" in a city where it's sunny 300 days per year. Forecaster B says "Tomorrow will rain" in the same city. Who has given you more information? Who is more likely to be right? Is there a tension between informativeness and reliability?


**Discussion:** Forecaster B has given you more information — rain is unlikely (65/365 ≈ 18% chance), so the prediction carries more surprise, about $-\log_2 0.18 \approx 2.5$
> **Unplugged Challenge**: ⏱ 15–20 minutes | 📊 Difficulty: Easy | 👥 Pairs or small group
> Play the "Animal Guessing Game." One person thinks of an animal. The other asks yes/no questions to identify it. Before you start: how many animals can you name? (Most people can list 50–200.) If there are about 100 possible animals, you need roughly $\log_2 100 \approx 7$


## Chapter Summary


Information, in the precise sense Shannon defined, is the reduction of uncertainty — surprise made mathematical. We measure it in bits, where 1 bit is the information in a single fair coin flip: one yes/no answer when both outcomes are equally likely. The formula $\log_2 n$
This framework connects beautifully to binary search from Chapter 4: each step of binary search gathers exactly 1 bit of information, and $\log_2 n$
But we've been talking about information in the abstract. In the next chapter, we'll ask: how do computers actually *represent* information? Why do they use 0s and 1s? And what does it take to encode the full richness of the world — numbers, letters, colors, music — using only two symbols?


**Key Thought:** Information is the reduction of uncertainty — the fewer surprises remain, the less information you're gaining from each new bit.

© Socratopia — socratopia.app← PreviousBinary Search — The Art of Asking the Right QuestionNext →Why Binary? — The Language of Zeros and Ones•*We've been talking about information in the abstract — next chapter gets concrete: how do computers actually pack the whole world into 0s and 1s? And why on earth did they choose binary instead of the decimal we grew up with?

Download FreeSocratopia · No reading required · No language barrier