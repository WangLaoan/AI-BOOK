# Chapter 6: Context Is the Briefing You Hand It


Here is something that will seem impossible until you see why it happens. Maya gave Pip the same kind of vocab list twice, on two different days, with what felt like the same request. The first time, Pip's example sentences were perfect: natural, useful, exactly at her level. The second time, the example sentences were bizarre, one used a word she'd never seen, another was about quantum physics for some reason, and one was just wrong. Same tool. Same kind of list. Wildly different results.


What changed? Not the AI's "mood," AI doesn't have moods. Two things changed, one big and one small. The big one was the *briefing*: the first time she happened to mention she was a beginner, while the second time, rushing, she left that out and just dumped the list and said "go." The small one is that the AI has some built-in randomness, so even the *exact same* brief, run twice, won't hand back word-for-word identical sentences. The randomness alone makes results wobble a little; the briefing is what decided whether they came out perfect or bizarre. That's why a good brief doesn't promise an identical result every time; what it does is make the result far more *stable* and far more *likely to be right*, which is exactly what you want. This chapter is about that briefing, which has a name, **context**, and learning to hand over a good one is the single biggest upgrade you can make to your "say it clearly" move. Better briefs don't just feel nicer. They mean fewer broken results, which means fewer probe failures in Chapter 5's sense. Briefing well is checking-prevention.


## 6.1 The new-substitute-teacher picture


To understand context, picture a substitute teacher walking into your classroom for the first time. They are smart, capable, willing, and they know *nothing specific about your class.* They don't know your names, what you covered last week, that you're the advanced section, or that the test is Friday. If you want them to teach a useful lesson, you have to *brief* them: "this is honors Spanish, we just finished the past tense, here's the vocab list, please keep it at this level."


The AI is exactly that substitute. Every time you start it on a job, it walks in knowing a great deal about the world in general but *nothing specific about you, your situation, or what you actually need*, unless you tell it. The information you hand it at the start, who you are, what you're trying to do, examples of what good output looks like, that is the briefing, and the AI builds based on it. Give it a rich, clear briefing and it builds something that fits you. Give it a bare "go" and it has to *guess* who you are and what you want, and guessing is exactly where things come out weird.


### Definition: Context


**Context** is everything you tell the AI to set up a job before it does the work: the background, your situation, your goal, the role you want it to play, and examples of what you want. It is the briefing the AI builds from.


In plain language: context is the difference between "make me a quiz" (the AI has to guess everything about you) and "I'm a beginner in Spanish, I just learned the present tense, keep the example sentences simple and about everyday life, here are my words." The second one isn't longer for the sake of being longer. Every extra piece *removes a guess.* Context is guess-removal.


## 6.2 Three things a good briefing gives the AI


Not all context is equally useful. Dumping random facts doesn't help. Three kinds of context do real work, and Maya learned to include them on purpose.


**Background and your situation.** Who are you, and what's the setting? "I'm in eighth-grade Spanish, this is for a vocab quiz, I'm a beginner." This tells the AI what level to aim at and what you're trying to accomplish. Without it, the AI picks a level at random, which is how Maya got a wildly over-advanced sentence: nothing told it she was a beginner, so it didn't aim there.


**A role.** You can tell the AI *who to be* while it works: "act as a patient Spanish tutor who explains things simply." This sounds almost silly, but it genuinely shapes the output, because it tells the AI which *style* and *priorities* to adopt. "Be a patient tutor for beginners" produces different sentences than "be a literary translator," even on the identical word list. Picking the right role for the job is a real part of briefing well.


**Examples of what you want.** This is the most powerful one and the most overlooked. Instead of *describing* what good output looks like, *show* one. "Here's an example of the kind of example sentence I want: for *comer*, a good one is 'Yo como una manzana' (I eat an apple), simple and everyday. Make the rest like that." One concrete example often teaches the AI more than three paragraphs of description, because it's something to match rather than interpret. Show, don't just tell.


> **A small, durable rule of thumb:** a few good *examples* usually beat many vague *words.* If you're struggling to describe what you want, stop describing and show one good instance instead. The AI is excellent at "make more like this."


### Common Misconception


"More context is always better, so I should write the AI a giant essay about everything before every request." Not quite, and overdoing it has its own cost. Context should be *relevant* and *guess-removing*, not just *long.* Telling Pip your favorite color or what you had for breakfast doesn't help it make better Spanish sentences; it's noise that can actually distract from the parts that matter. The goal isn't maximum words; it's *removing the guesses that affect the result.* Ask yourself, for each thing you're tempted to add: "would the output be worse if the AI had to guess this?" If yes, include it. If it makes no difference to the result, leave it out. Good briefing is targeted, not bloated. (This mirrors a real cost we'll examine in Chapter 13, "is my model strong enough?": handing an AI more material than it needs can also slow it down or crowd out the important parts, especially on a small local model.)


## 6.3 Maya re-briefs Pip


Watch Maya upgrade her Pip brief using context, and notice how it's the same "say it clearly" move from Chapter 4, now sharpened.


Her old brief (Chapter 4) was already decent: it specified the quiz mechanics. But it told Pip nothing about *Maya.* So Pip had to guess her level, and on a bad day guessed wrong. Her upgraded brief adds context up front:


> "Some background first: I'm an eighth-grade beginner in Spanish. We just started learning verbs in the present tense. I need example sentences that are simple, everyday, and use grammar I've actually learned, nothing fancy or advanced. Act like a patient tutor for a beginner. Here's an example of a good example sentence: for *comer*, 'Yo como una manzana' (I eat an apple). Make all the example sentences about that simple. Now, here's how the quiz helper should work: [the same mechanics as before], and here's my word list: [list]."


Look at what she added: her *situation* (eighth-grade beginner, just learned present tense), a *role* (patient tutor for a beginner), and an *example* of a good output (the *comer* sentence) for the AI to match. None of it changed the *mechanics* of the quiz. All of it changed the *quality and fit* of what Pip produces, removing the guesses that had caused the weird sentences. This is "say it clearly" leveling up: not just *what* to build, but *who it's for* and *what good looks like.*


And here's the payoff that connects to Chapter 5: a well-briefed Pip *fails fewer probes.* When you remove the guesses that cause garbage, you get fewer garbage outputs to catch. Briefing well is the cheapest form of quality control. It's better to prevent a bad output with a good brief than to catch it later with a probe, though, of course, you still probe, because no brief is perfect.


> **Thread C check.** Notice that none of Maya's context mentions which specific AI she's using. The briefing, your situation, a role, examples, is durable across any model. If she swaps her local model for a different one, this whole brief still works unchanged. Good context is a skill that survives every tool change; it's about *you and your goal*, not about the tool.


## 6.4 Why this matters more as projects grow


Right now, context just improves Pip's sentences. But briefing well is going to matter *more and more* as your creations grow, so it's worth building the habit now while the stakes are low.


When you give the AI tools (Part 2), you'll brief it on *which* tools it has and when to use them, that's context. When you build an agent (Part 3), you'll brief it on its *goal* and its *limits*, what it's allowed to do on its own and what needs your approval, that's context, and getting it wrong is how agents go off the rails. When you run a little crew of AIs (Part 5), the *handoff* between them is nothing but context, what one AI writes down for the next, and we'll see that bad handoffs (bad context) are where crews fall apart. So the humble skill you're learning here, "hand over a clear, relevant briefing", is a seed that grows into the thing that keeps your most ambitious projects from failing. Master it small, with Pip's sentences, and it pays off huge later.


## 6.X Exercises


> **Which commander move does this chapter mainly practice?** **Say it clearly**, sharpened into *briefing with context* (background, role, examples). It connects forward to **check it**, because better briefs cause fewer probe failures. No code; the answers are briefings and judgment.


### Concept Check


**Q1.** Explain the "substitute teacher" picture of context in your own words. What does it tell you about what the AI does and doesn't know when it starts a job?


Hint
The substitute is smart but knows nothing specific about *your* class until you tell them.


**Answer:** The AI is like a smart, capable substitute teacher walking into your class for the first time: they know a lot about the world in general, but *nothing specific* about you, your situation, your level, or what you're trying to accomplish, unless you brief them. So when the AI starts a job, it knows general things but has to *guess* everything specific about you that you didn't tell it: your level, your goal, what "good" looks like to you. Context is the briefing that replaces those guesses with facts. The picture tells you that bad or weird output often isn't the AI being dumb; it's the AI guessing because you didn't brief it, like a substitute teaching the wrong level because no one told them it was the honors section.


**Q2.** The chapter says "a few good examples usually beat many vague words." Why would *showing* the AI one good example often work better than *describing* what you want in detail?


Hint
Which is easier to match exactly: a thing, or a description of a thing?


**Answer:** Showing one good example works better because the AI can *match* a concrete instance more reliably than it can *interpret* a description. A description like "make the sentences simple and everyday and appropriate" still leaves the AI to decide what "simple" and "appropriate" mean to you, which is another guess. But an actual example ("for *comer*, 'Yo como una manzana'") pins down the target precisely: the AI can see the exact length, vocabulary, and style you want and produce more like it. The AI is especially good at "make more like this." So when you're struggling to *describe* what you want, the better move is usually to stop describing and *show* one good instance. (This doesn't mean never describe, the best briefs often do both, but an example does heavy lifting that words alone can't.)


### Commission It


**Q1.** Take a weak brief, "write me some practice questions for my biology test", and rewrite it into a strong, context-rich brief. Add background/situation, a role, and at least one example. Mark each piece of context you added.


Hint
What does the AI not know about you, your class, your level, and what a good question looks like to you?


**Answer:** Answers vary, but a strong rewrite layers in all three kinds of context. For example: "**[Background/situation]** I'm in ninth-grade biology and our test is on cell structure, specifically the parts of a cell and what each does. I'm comfortable with the basics but want to practice applying them, not just memorizing. **[Role]** Act like a teacher writing a fair, clear test, not trick questions. **[Example]** Here's the kind of question I want: 'A cell needs to make a lot of energy quickly. Which part handles that, and why?' Notice it asks me to *apply* the idea, not just name a part. Make about 8 questions like that, mixing recall and application, and give a full answer with reasoning for each. **[Material]** The topics to cover are: [list]." The graded points: did the rewrite add *situation* (grade, topic, comfort level), a *role* (fair clear teacher), and a concrete *example* of a good question to match? Each piece removes a guess the AI would otherwise make. The weak version forces the AI to guess the grade level, the topic, the difficulty, and the style; the strong version tells it.


### Check It


**Q1.** Maya adds lots of context to her Pip brief, including her favorite TV show, her pet's name, and what she ate for lunch, figuring "more context is better." Her sentences don't improve and Pip seems a bit more scattered. What went wrong, and how should she fix her briefing?


Hint
Is *all* context useful, or only the kind that removes guesses *that affect the result*?


**Answer:** Maya confused "more context" with "better context." Context helps only when it *removes a guess that affects the result.* Her favorite show, her pet's name, and her lunch have nothing to do with making good beginner Spanish sentences, so they don't improve the output, and worse, they're *noise* that can distract the AI from the parts that actually matter, making it more scattered. The fix is to make her context *targeted*. Run each piece through the rule and watch it sort itself. Her *favorite show*: would a beginner Spanish sentence come out worse if Pip didn't know it? No, so cut it. Her *pet's name*: no effect on the sentences, so cut it. Her *lunch*: same, cut it. Now look at the pieces that survive, "I'm a beginner," "just learned present tense," "keep sentences simple and everyday," "here's an example to match." Drop any one of those and the output really does get worse, so each one stays. That sorting is the whole skill: good briefing is relevant and tight, not maximally long. (Bonus: on a small local model, irrelevant extra material doesn't just fail to help, it can slow things down or crowd out the important parts, a cost we'll meet again in Chapter 13 when we ask whether your model is strong enough for a job.)


### Think Deeper


**Q1.** The chapter claims that briefing well now (on Pip's sentences) prepares you for much higher-stakes briefing later (telling an agent what it's allowed to do on its own). Why might "what you tell the AI up front" become *dangerous* to get wrong once your creations can take actions in the real world?


**Discussion:** This is a forward-looking idea worth chewing on, and there's no single answer. Right now, a sloppy brief costs you a weird Spanish sentence, annoying but harmless. But the *same skill*, telling the AI clearly what to do and what its limits are, becomes the thing standing between you and real trouble once your creation can *act*: organize files, spend money, send messages. Imagine briefing an agent to "clean up my downloads folder" without the context of *which* files are safe to touch and which must never be deleted. The missing context isn't a bad sentence anymore; it's possibly your homework in the trash. Or imagine briefing a money-spending agent without the context "never spend more than this, and ask me first for anything big." The guesses the AI fills in when your brief is thin become *actions* instead of *words.* That's why this book makes you practice briefing on something safe and low-stakes (Pip's sentences) first: you're building the precision *now* that will keep your powerful creations *later* from doing the wrong thing confidently. The habit "spell out the limits, don't make the AI guess them" is cheap to build on quizzes and expensive to lack on agents. (A great answer might connect this back to Chapter 5's "could it burn me?" question, the third of the three carry-everywhere questions.)


### Conversation Seeds


*For the companion. The move this chapter mainly practices: **say it clearly**, sharpened into briefing with context.*


- "Let's upgrade your Pip's brief with context. Tell me: what's your level in this subject, what does 'good output' look like to you, and can you show me one example you'd want it to match?" (Companion: build situation + role + example into the reader's actual brief, then have them re-run it.)
- "Here's a weak one-line request. Let's turn it into a strong briefing together, adding background, a role, and an example, and naming each piece." (Companion: practice the upgrade live.)
- "Let's test the 'relevant, not just long' rule. I'll suggest pieces of context; you tell me which ones would actually change the result and which are just noise." (Companion: sharpen the reader's judgment about targeted context.)


## Chapter Summary


The same tool gave Maya great results one day and bizarre ones the next, and the only thing that changed was the *briefing.* That briefing has a name: **context**, everything you tell the AI to set up a job (background, your situation, a role, examples) before it works. The picture to hold is the **substitute teacher**: the AI walks in smart but knowing nothing specific about you, so anything you don't brief, it *guesses*, and guessing is where weird output comes from. Context is guess-removal.


Three kinds of context do real work: **background/situation** (who you are, what you're doing, your level), a **role** (who you want the AI to be while it works), and **examples** of what you want, with the durable rule that *a few good examples usually beat many vague words.* The trap is thinking *more* context is always better; useful context is *relevant and guess-removing*, not merely long, so the test for each piece is "would the output be worse if the AI had to guess this?" Briefing well is the cheapest quality control, because a good brief prevents the bad outputs you'd otherwise have to catch with Chapter 5's probes. And this humble skill grows up: the same precision that fixes Pip's sentences today is what will keep your agents from doing the wrong thing confidently in Part 3.


Next, in Chapter 7, we look hard at the AI's most famous and most dangerous habit: it will *confidently make things up.* We'll learn why it happens, why "the AI says so" is never proof, and how the negative probe from Chapter 5 catches it.

© Socratopia — socratopia.app← PreviousChecking Without Reading Code: The Four Black-Box ProbesNext →It Will Confidently Make Things Up•*The trap is thinking more context is always better, but useful context removes a guess, it isn't just long. Bring me a weak one-line request next time and let's upgrade it together, naming each piece and asking of each: would the output be worse if the AI had to guess this?

Download FreeSocratopia · No reading required · No language barrier