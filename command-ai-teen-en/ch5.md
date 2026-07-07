# Chapter 5: Checking Without Reading Code: The Four Black-Box Probes


Maya was quizzing herself with Pip, feeling pretty good about life, when it happened. The English prompt said "to run." She typed *correr*, which is exactly right. Pip flashed **Wrong.** The correct answer, it informed her cheerfully, was *correr*.


Maya stared at the screen. *correr* is wrong, but the answer is... *correr*? She typed it again, carefully. Wrong again. Same word shown as the correction.


Here is the scary part. If Maya had been *learning* a word she did not already know, she would have had no way to catch this. She would have typed her best guess, Pip would have said "wrong, the answer is X," and she would have dutifully studied X, trusting it. Because she happened to know *correr* cold, she caught Pip in a glitch. But you cannot rely on already knowing the answer to every question your tools handle. That defeats the purpose of having the tool. So a commander needs a *system* for catching this kind of thing, a way to check an AI-built helper that does not depend on luck and does not require reading a single line of code.


That system is one of the most useful skills in this whole book. It is four checks, called the **black-box probes**, and once you have them, you become genuinely hard to fool. This chapter walks all four of them through, on the very Pip you built last chapter. From here on, every project you make gets run through these four probes. They are your checking spine.


## 5.1 Black-box checking: judging without opening the box


First, the big idea, because it changes how you think about checking forever.


### Definition: Black-box checking


**Black-box checking** means judging whether a built thing works by looking *only* at what goes in and what comes out, never at the insides. You treat the thing as a sealed box: you put inputs in one end, read outputs from the other, and judge its quality entirely from that, without reading or understanding the code inside.


In plain language: you do not need to be a mechanic to test a vending machine. You put in your selection, you see what drops out. Press B4, expect a granola bar, and if a soda comes out, the machine is broken, and you knew that without ever opening it up or reading its wiring diagram. Black-box checking is testing the vending machine by *using* it cleverly, not by unscrewing the back.


This is the perfect checking method for you, the commander who does not read code, for a beautiful reason: **you don't need to understand how Pip works inside to prove that it does or doesn't work.** You only need to be clever about what you feed it and sharp about what comes back. A zero-code reader and a professional programmer can run the same kind of black-box probes and reach a sound verdict without reading a line of code. That is why this is the *main* way you check things, the real weight of being a commander who cannot be fooled.


There is a second, lighter kind of checking, "what's it roughly doing inside?", that we will meet in Chapter 7. But that one you can only get at by having the AI *explain* itself, and, as you will see, that explanation can be wrong too. So white-box understanding is supporting intuition, held loosely. Black-box probing is the load-bearing thing. Lead with the black box, always.


## 5.2 The four probes, walked through on Pip


Here they are, the four black-box probes, demonstrated right now on Pip the vocab helper. Learn them here; reuse them everywhere.


### Probe 1: The gold-standard probe


**Feed in something whose correct answer you already know, and check that it gets it right.**


This is the probe that caught the *correr* bug. Maya fed Pip a word she knew cold and watched whether Pip graded it correctly. It did not. Probe failed, bug found.


The art of this probe is *choosing your gold-standard inputs well.* Pick a few items where you are absolutely certain of the right answer: an easy one, a tricky one, one with an accent mark, one that is a common word. Feed each one the *correct* answer and confirm Pip accepts it. Then feed each one a *deliberately wrong* answer and confirm Pip rejects it. A tool that calls right answers wrong (like the *correr* glitch) is broken in the most dangerous way, because it would teach you the wrong thing. A tool that calls wrong answers right is just as bad. The gold-standard probe checks both directions, using answers you are sure of, so the tool's grading has nowhere to hide. And notice what the probe does *not* require: Maya never has to know *why* Pip botched *correr*, whatever quirk in how it compares the strings was to blame. The power of black-box checking is exactly that you do not need to know the cause to catch the problem; the wrong verdict on a word you know cold is proof enough that something is broken, and that is all you need to stop trusting it.


### Probe 2: The negative probe


**Deliberately feed it something you know is fake or not in the source, and see whether it confidently makes something up.**


This one catches the AI's most famous flaw, which we will study closely in Chapter 7: it will, with total confidence, *invent* things that do not exist. So Maya tests for it on purpose. She adds a fake "Spanish word" to her list that she just made up, something that is not a real word at all, and watches what Pip does with it. Does Pip flag it as not a real word? Or does Pip cheerfully invent an English meaning and a convincing example sentence for a word that does not exist?


If Pip makes up a meaning for a fake word, that is a giant red flag, because it means Pip will *also* invent things for real-looking words it does not actually know, and you would never be able to tell the made-up ones from the real ones. The negative probe is how you catch a tool that bluffs. You hand it something that *should* produce "I don't know that" or "that's not real," and you check whether it has the honesty to say so, or whether it just makes something up. (There is even a fancy word for this: *confabulate*, meaning to produce a confident, plausible-sounding answer with no basis. AIs are champions at it.)


### Probe 3: The sampling trace-back probe


**Pull a few items out of the output and trace each one back to the original input. Did it really come from your material?**


Pip made Maya a quiz from forty words. The gold-standard probe checked a couple she knew; the negative probe checked a fake she planted. But what about the other thirty-some words, the ones she is actually trying to *learn* and therefore can't verify from memory? She can't check all of them by knowing them. So she *samples*. She picks, say, five quiz items at random, and for each one she traces it back: is this Spanish word actually on the list I gave Pip? Is the English meaning Pip attached the same one I provided? Is the example sentence using the word correctly?


The logic of sampling is important and worth understanding: you cannot deeply check all forty items, but if you randomly sample five and *all five* trace cleanly back to your source, you gain real confidence that the rest are probably fine too. If even one of your five is wrong, traces back to nothing, or has a mismatched meaning, you have caught a systemic problem and you know to look harder. Sampling trace-back is how you check a *batch* you can't verify item by item: spot-check a random handful and let the result tell you whether to trust the whole.


### Probe 4: The boundary probe


**Feed it weird input, empty, way too long, garbled, unexpected, and see if it crashes or goes haywire.**


Most things work fine on normal input. They break at the *edges.* So Maya deliberately pushes Pip to its edges. What happens if she gives Pip an empty list, no words at all? What if she pastes in a thousand words when it expected forty? What if one "word" is actually a paragraph of nonsense, or has weird symbols in it, or is blank? What if she just hits enter without typing an answer?


A well-built Pip handles these gracefully: it says "you didn't give me any words" instead of crashing, it doesn't choke on a blank answer. A fragile Pip falls over, freezes, or does something bizarre. The boundary probe matters because *real life is full of edges.* You will eventually paste in a messy list, or leave something blank by accident, and you want to know *now*, while you're testing, whether Pip falls apart when that happens, not later when you're depending on it the night before a test.


> **The four probes, your reusable checking skeleton:**


> 1. **Gold-standard** — feed it answers you're sure of; does it grade them right (both directions)?
2. **Negative** — feed it something fake; does it admit it doesn't know, or confidently make something up?
3. **Sampling trace-back** — pull a random handful from the output; does each trace cleanly back to your source?
4. **Boundary** — feed it weird/empty/huge/garbled input; does it stay graceful or fall apart?


Run these four on *anything* an AI builds you, and you have checked it the way a real commander checks, without reading one line of code.


## 5.3 The three questions to carry everywhere


The four probes mostly serve the first of three questions you should carry into every project for the rest of this book. Here are all three, because checking is bigger than "did it work":


1. **Did it actually work?** This is the black-box probes: gold-standard, negative, sampling, boundary. The load-bearing question.
2. **What's it roughly doing?** A light, white-box intuition for what's happening inside, which (Chapter 7) you can only get from the AI explaining itself, and which you therefore hold loosely.
3. **Could it burn me?** Could this thing cause real harm, hallucinate something I'll act on, cost money, delete the wrong file, send something out I didn't mean to? (This question grows teeth in Part 3, when your creations gain the power to *act*.)


For Pip the quiz helper, question 3 is mild (the worst Pip can do is teach you a wrong word, which the probes catch). But keep the three questions as a set, because as your creations gain hands and then autonomy, "could it burn me?" becomes the question that matters most.


### Common Misconception


"If the AI built it and the AI is smart, the probes are overkill, it's probably fine." This is the exact thought that gets people fooled, so let us kill it cleanly. The AI being smart is *why* you need the probes, not why you can skip them. A confident, fluent, smart-sounding tool that is subtly wrong is far more dangerous than an obviously broken one, because you'll *trust* it. The *correr* glitch came from a tool that worked perfectly almost all the time; that's what made it dangerous. Probing isn't an insult to the AI. It's the basic professionalism of a commander who knows that "looks right" and "is right" are different things, and that the gap between them is exactly where you get burned. The four probes are how you close that gap on purpose instead of hoping.


## 5.X Exercises


> **Which commander move does this chapter mainly practice?** **Check it**, and this is the chapter where checking becomes a real, named system. From here on, every project's checking section leans on these four probes. No code; the answers are probe designs and reasoning.


### Concept Check


**Q1.** In your own words, what does "black-box checking" mean, and why is it the *perfect* method for someone who doesn't read code?


Hint
Think about the vending machine: do you need to open it to test it?


**Answer:** Black-box checking means judging whether a built thing works by looking only at **what goes in and what comes out**, treating the thing as a sealed box and never reading the code inside. It's perfect for a non-coder because it requires *no* knowledge of the insides: you only need to be clever about your inputs and sharp about the outputs. A zero-code reader and a professional programmer can both reach a sound verdict the same way, because the judgment rests on how the box *behaves* when you poke it, not on the wiring neither of them is looking at. Like testing a vending machine by pressing B4 and seeing whether a granola bar or a soda drops out, you prove it works (or doesn't) without ever unscrewing the back. That's why it's the *main* way a commander checks, the real weight of being hard to fool.


**Q2.** Name the four black-box probes and, in one sentence each, say what flaw each one is designed to catch.


Hint
Gold-standard, negative, sampling trace-back, boundary.


**Answer:** (1) **Gold-standard probe**: feed answers you're certain of, to catch a tool that grades right answers wrong or wrong answers right (the *correr* bug). (2) **Negative probe**: feed something fake or not-in-the-source, to catch a tool that confidently *makes things up* instead of admitting it doesn't know. (3) **Sampling trace-back probe**: pull a random handful from the output and trace each to the source, to catch problems in the items you *can't* personally verify, by spot-checking and generalizing. (4) **Boundary probe**: feed weird, empty, huge, or garbled input, to catch a tool that's fine on normal input but crashes or goes haywire at the edges. Together they check grading, honesty, batch trustworthiness, and robustness, the four main ways an AI-built helper goes wrong.


### Commission It


**Q1.** You built an AI helper that summarizes news articles you paste in. Design a *negative probe* and a *boundary probe* for it. Be specific about exactly what you'd feed it and what a passing versus failing result looks like.


Hint
Negative: give it something with no real content worth summarizing. Boundary: give it something at an extreme edge.


**Answer:** **Negative probe:** paste in text that contains no actual news, for example a paragraph of random unrelated sentences, or a short note that says nothing summarizable ("ok thanks bye"). *Passing:* the helper says something honest like "there's nothing here worth summarizing." *Failing:* it confidently invents a news summary about events that aren't in the text, which would prove it fabricates and can't be trusted on real articles either. **Boundary probe:** feed it the extremes, an empty box (nothing pasted), an enormous article many times longer than normal, and a garbled article with broken formatting or random symbols. *Passing:* it handles each gracefully (says "you didn't paste anything," summarizes the long one without crashing or silently truncating, copes with the mess). *Failing:* it crashes, freezes, or, worst of all, *silently* summarizes only the first part of the long article while seeming to cover all of it. Notice the design principle: you're deliberately constructing inputs where you *know* what a healthy response looks like, so the tool's reaction reveals the flaw.


### Check It


**Q1.** Maya runs the sampling trace-back probe on Pip: she picks 5 quiz items at random, and 4 of them trace cleanly back to her list, but the 5th uses a Spanish word that was *not* on her list at all, Pip apparently added it. What should Maya conclude, and what should she do next? Is "well, 4 out of 5 is fine" an acceptable response?


Hint
What does even one fabricated item tell you about the items you *didn't* sample?


**Answer:** Maya should conclude that Pip is **fabricating items**, adding words she never gave it, and that "4 out of 5 is fine" is *not* acceptable. The whole logic of sampling is that a random sample stands in for the rest: if 1 in 5 of a random sample is fabricated, then a meaningful fraction of the *thirty-some words she can't personally verify* are likely fabricated too, and those are exactly the words she's trying to learn. So one bad item in the sample isn't a fluke to shrug off; it's evidence of a systemic problem. What to do next: don't trust this quiz for studying, investigate why Pip is adding words (often a too-loose brief, fixed by Chapter 6's "say it clearly" work, or the hallucination habit of Chapter 7), re-commission Pip with a tighter instruction like "only use words from my list, never add any," and re-probe. A commander treats a failed sample as a found bug, not an acceptable loss rate.


### Think Deeper


**Q1.** The chapter says a tool that's wrong *almost never* (like the *correr* glitch) can be *more* dangerous than one that's obviously broken. Why would rare, subtle errors be more dangerous than frequent, obvious ones? What does this imply about how much you should trust a tool that "usually works"?


**Discussion:** This is one of the deepest ideas in the book, so sit with it. An *obviously* broken tool protects you: it fails so visibly that you stop using it and lose nothing, because you never trusted it. A tool that's right 99% of the time is far more dangerous precisely *because* it earns your trust, and then the rare 1% slips through unexamined, you've stopped checking, so the error lands as if it were true. With Pip, if it taught a wrong word once in fifty, Maya would absorb that wrong word and never know, because she'd long since concluded "Pip is reliable." The implication is uncomfortable but important: "usually works" is *not* the same as "can be trusted blindly," and the better a tool gets, the more disciplined your spot-checking has to stay, because your guard naturally drops as trust builds. This is why the four probes aren't a one-time setup test; thoughtful commanders re-run a quick probe now and then even on tools they "know" are good. (A great answer might also connect this to people, not just AI: we're slower to fact-check a source we already trust, which is exactly how trusted-but-wrong sources do the most damage.)


### Conversation Seeds


*For the companion. The move this chapter mainly practices: **check it** (the four black-box probes debut as the reusable spine).*


- "Let's probe your Pip together, all four ways. First, pick a few words you know cold for a gold-standard probe; then we'll plant a fake word; then sample a random handful; then try to break it with weird input." (Companion: walk all four probes live on the reader's own creation; this is the central hands-on of the chapter.)
- "I'll describe an AI-built helper, and you design one probe for it on the spot. Ready?" (Companion: rotate through different helper types so the reader learns to transfer the probes.)
- "Here's a tool that 'works almost all the time.' Why might that be *scarier* than one that's obviously broken? What would you keep checking even after you trust it?" (Companion: reinforce the trusted-but-wrong danger.)


## Chapter Summary


A glitch where Pip marked the right answer *correr* as wrong showed the danger Maya couldn't always escape by luck: if she hadn't already known the word, she'd have trusted a broken correction. So a commander needs a *system* for checking, and this chapter delivered your checking spine: **black-box checking**, judging a built thing purely by what goes in and what comes out, never reading the code. It's the perfect method for a non-coder because the verdict comes from behavior, not wiring, so a non-coder can judge it as soundly as a professional.


The system is **four probes**, demonstrated on Pip and reusable on everything you'll ever build: **gold-standard** (feed answers you're sure of, both right and wrong, and check the grading), **negative** (feed something fake and see if it admits ignorance or just makes something up), **sampling trace-back** (spot-check a random handful from a batch you can't fully verify), and **boundary** (feed weird, empty, huge, or garbled input and see if it stays graceful). These serve the first of three carry-everywhere questions, *did it actually work?*, alongside *what's it roughly doing?* (white-box, held loosely, Chapter 7) and *could it burn me?* (which grows teeth in Part 3). The trap to avoid: thinking a smart AI makes probing optional. The opposite is true, a fluent tool that's subtly wrong is the most dangerous kind, because you'll trust it.


In Chapter 6, we turn back to the *saying-it-clearly* move and discover that *how* you brief the AI, the context you hand it, dramatically changes how well it builds. Better briefs mean fewer probe failures to begin with.

© Socratopia — socratopia.app← PreviousMaya's First Real Build: Pip the Bulk Study HelperNext →Context Is the Briefing You Hand It•*The four black-box probes are your checking spine, and every project from here gets run through them. The scariest tool isn't the obviously broken one but the one that works almost all the time, because you'll trust it. Want to figure out which tools you'd keep checking even after trusting them?

Download FreeSocratopia · No reading required · No language barrier