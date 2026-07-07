# Chapter 3: Your First Automation, and the Four Probes


Let's build something real, and let's build it for someone specific. Meet Dana, a freelance illustrator who, every single week, does an unglamorous chore: she opens her email, finds the messages that are actually *new client inquiries* (buried among newsletters, receipts, and spam), and writes herself a one-line note for each: who, what they want, how urgent. It takes her forty-five minutes of dull sorting before she can do any actual work. She is not a programmer. She has never written a line of code. By the end of this chapter she will have commissioned an AI to do the dull 90 percent and, more importantly, she'll know how to *check* that it's actually doing it right, instead of just hoping.


That second half is the real lesson. Anyone can get an AI to spit out something plausible. The thing that separates a commander from a button-pusher is that the commander *knows whether the plausible thing is correct.* This chapter gives you the four tools that make that possible (the four black-box probes), and they are, without exaggeration, the most reusable thing in this entire book. You'll use them on every project from here to the capstone.


## 3.1 The job: automate one real recurring chore


This is where our running creation through the whole book is born. We'll call it **"the digest"** (Thread A), and you'll watch it grow stronger in every Part. It starts here, in its simplest form, as Dana's email-sorting helper. (Your own digest might be a grad student's weekly literature roundup, a parent's "what's in the fridge → dinner ideas" helper, a hobbyist's summary of their game's patch notes. The chore is yours; the method is identical.)


Dana's first command isn't fancy. In plain conversation with her code-writing AI, she describes the chore: "I get a pile of emails each week. I want to pull out the ones that are new client inquiries (not newsletters, not receipts) and for each one, give me a one-line note: who it's from, what they want, and how urgent it seems. Here are three real examples of inquiries and two examples of things that are *not* inquiries so you can tell the difference." She has it build a small tool that takes a batch of emails in and produces that list of one-line notes out.


Notice she did all three commander moves' first step here: she **said it clearly**: she didn't say "sort my email," she gave the categories, the output shape, and *examples of both yes and no.* That last part, examples of what does and doesn't count, is worth more than a paragraph of description, and it's the heart of Chapter 4. For now, the point is: a clear brief produces a buildable thing.


Half an hour later she has a tool. It runs on a batch of her emails and produces a tidy list of inquiry notes. She skims the seven entries it pulled out—one of them is signed "Sarah"—but the formatting is clean and nothing jumps out as wrong. It *looks* great.


And "it looks great" is exactly the trap.


## 3.2 The trap of "it looks great"


Dana's tool produced a clean, confident, well-formatted list of seven client inquiries. The formatting is perfect. The summaries read smoothly. Every instinct says "ship it."


But she doesn't actually know any of these things yet:


- Did it catch *all* the real inquiries, or did three of them get silently dropped because they didn't look like its examples?
- Are those one-line summaries *accurate*, or did it confidently mis-describe what a client wanted?
- One of the "inquiries" is from a client named "Sarah," but Dana doesn't have a client named Sarah. Did the tool *invent* an inquiry that wasn't there?
- What happens next week when an email is blank, or enormous, or in a weird format: does it crash, or quietly produce garbage?


A fluent, confident, beautifully-formatted output tells you *nothing* about whether any of this is true. This is the single most important thing to internalize in the whole book: **AIs produce plausible wrongness as easily as they produce correct answers, and the wrongness looks exactly as polished as the truth.** You cannot check by reading the output and feeling good about it. You check by *probing*: deliberately feeding the tool inputs whose right answer you already know, and watching whether it gets them right.


That's black-box checking, and here are the four probes that make it rigorous.


## 3.3 The four black-box probes


These four are your permanent toolkit. Walk through them once here, in full, on Dana's tool, and you'll reach for them automatically on every project afterward. They're called *black-box* probes because you don't open the box (you don't read code); you judge entirely by what goes in and what comes out.


### Definition: The four black-box probes


A set of four zero-code checks you run on anything an AI built, judging only by inputs and outputs:


1. **Gold-standard probe**: feed it an input whose correct answer you already know, and check the output against that known-correct answer.
2. **Negative probe**: feed it something you *know* isn't there (or has no valid answer), and watch whether it honestly says "nothing" or fabricates an answer.
3. **Sampling trace-back**: pull several outputs at random and trace each one back to its source, confirming the output actually came from the input and wasn't invented.
4. **Boundary probe**: feed it abnormal inputs (empty, enormous, garbled, malformed) and watch whether it handles them gracefully or breaks/produces nonsense.


In plain language: give it a question you know the answer to (gold), a trick question with no answer (negative), spot-check that its answers are traceable to real sources (trace-back), and try to break it with weird inputs (boundary). Together they catch the four ways an AI tool most commonly fails: getting known things wrong, making things up, losing track of where answers come from, and crumbling on messy real-world input.


### Probe 1: the gold-standard probe


Dana takes one email she *knows* is a real client inquiry — she remembers it, she knows exactly who it's from and what they wanted and that it was urgent. She runs the tool and checks: did it catch this email at all? Did its one-line note match what she knows to be true?


This is the foundation. You feed in something whose correct answer lives in your own head, and you compare. If the tool gets *this* wrong (an email you personally know cold), you've learned something devastating and crucial: it's not trustworthy, and you found out in thirty seconds instead of after three weeks of relying on it. If it gets it right, your confidence rises (a little; one right answer isn't proof, which is why there are three more probes).


The gold-standard probe is the embryo you already met in Chapter 1, when you checked that the tiny program printed the right date. Same idea, sharper: *compare output against a truth you already hold.*


### Probe 2: the negative probe


Now Dana does something sneaky. She takes a batch of emails that contains **no client inquiries at all** (just newsletters and receipts) and runs the tool. The *correct* output is "no inquiries found." If the tool instead produces two confident, well-formatted "inquiries" out of a batch that had none, she's caught the most dangerous failure mode in all of AI: **fabrication.** The tool would rather invent a plausible answer than admit there's nothing there.


This is the probe that explains the mysterious "Sarah" inquiry from earlier: the client Dana doesn't have. A negative probe surfaces exactly this: the AI, asked to find inquiries, helpfully hallucinated one. You will use the negative probe constantly, because fabrication is the failure that's hardest to catch by eye (a made-up answer looks identical to a real one) and the most damaging when it slips through.


### Probe 3: the sampling trace-back


Dana's tool found seven inquiries. She doesn't have time to verify all seven against the original emails every week; that would defeat the purpose. So she *samples*: she picks two or three of the seven at random and traces each back to its source email. Does inquiry #4 actually correspond to a real email in the batch? Does its summary actually match what that email says?


Trace-back is how you check accuracy *at scale* without re-doing all the work. You can't verify everything, so you spot-check a random handful and trace each to its origin. If your random samples all trace back cleanly, your confidence in the whole batch rises. If even one sampled output can't be traced to a real source (or traces to a source it *misrepresents*), you've found a crack, and you investigate. This probe becomes a star player in Chapter 8, when the tool is answering from a big pile of the reader's own documents and "did this really come from my material?" is the whole ballgame.


### Probe 4: the boundary probe


Finally, Dana tries to break it. She feeds it an empty batch (no emails at all). She feeds it one absurdly long email. She feeds it an email that's just garbled characters or an attachment with no text. The question isn't "does it give a great answer"; it's "does it fail *gracefully*?" Does it calmly say "no emails to process" on the empty batch, or does it crash? Does the giant email make it choke or produce nonsense?


The boundary probe matters because real life is messy. Next month an email *will* arrive blank, or huge, or malformed, and you won't be watching. A tool that handles weird inputs gracefully keeps running; a tool that silently produces garbage on an odd input poisons your digest without warning. You'd rather discover the breaking point now, on purpose, than next month, by surprise.


## 3.4 Walking the full set through Dana's tool


Here's the whole thing in one pass, because seeing the four probes work *together* is the point; this is the Thread B skeleton you'll reuse forever:


> **Commissioning Seed: "Check my first automation" (companion-led).**
> Companion, walk the reader through testing a tool the AI just built for them, using all four probes in order. For Dana's inquiry-sorter (adapt to the reader's own chore):


> 1. **Gold:** "Find one item you already know the right answer for. Run the tool. Did it get *that* one right?"
2. **Negative:** "Now feed it a batch with none of the target items in it. Did it correctly find nothing, or did it invent something?"
3. **Trace-back:** "It found several items. Pick two at random and trace each to its source. Do they check out?"
4. **Boundary:** "Feed it something weird: empty, huge, garbled. Did it fail gracefully or break?"
> After each probe, ask the reader: "What did that tell you? Do you trust the tool more or less now?" The goal isn't a pass/fail stamp; it's building the reader's reflex to *never accept 'it looks right' without probing.*


When Dana ran all four, she found two things. The tool was excellent at gold-standard cases (real inquiries it caught and summarized well) but it *failed the negative probe* — fed a batch of pure newsletters, it confidently produced one fake inquiry. So she went back to her builder, explained the failure ("when there are no real inquiries, it's inventing one; I need it to say 'none found' instead"), and had it fix the behavior. Then she re-ran the negative probe to confirm the fix. *That loop* (probe, find a failure, fix the brief, re-probe) is the rhythm of building anything trustworthy.


Notice what the probes bought her. Without them, she'd have shipped a tool that occasionally invents fake clients, and she'd have found out the embarrassing way. With them, she found the flaw in five minutes and fixed it. The forty-five minutes a week she saves is the visible payoff; the *confidence that the time-savings isn't quietly corrupting her work* is the real one.


## 3.5 "Did it actually work?" — answered


The four probes are how you answer the first of the three questions from Chapter 1: **① Did it actually work?** Not "does it look like it worked"; *did it.* Gold says "it gets known things right." Negative says "it doesn't fabricate." Trace-back says "its answers are real." Boundary says "it won't crumble on messy input." Together they turn a vague good feeling into actual evidence.


### Common Misconception


*"Checking is something you do once, at the end, before you 'ship' the tool."*


Checking is not a final gate; it's a *loop you run while building, and again whenever something changes.* Dana probed, found the fabrication, fixed the brief, and probed again; checking was woven through the building, not bolted on after. And she'll keep a couple of probes handy to re-run later: when she swaps to a different model, or tweaks the brief, or six months pass, she'll re-probe to make sure it still behaves. (This is the seed of *eval* in Chapter 19: what happens when you make checking systematic and repeatable.) Treating checking as a one-time finish line is how tools silently rot: they worked the day you shipped them and quietly broke three changes later, while you trusted them.


## 3.6 What "see what it built" means here


You might wonder where the second commander move, *see what it built*, fits in a chapter so focused on checking. It's quietly everywhere. To design a good gold-standard probe, Dana had to understand *what the tool is supposed to do* (find inquiries, summarize them). To design the negative probe, she had to understand *what failure would look like* (inventing inquiries). You can't probe well without a rough mental model of what the thing does and how it might fail, and you build that model by black-box observation, not by reading code. "Seeing what it built" and "checking it" are two sides of one coin: you watch what goes in and out until you understand the thing well enough to test it where it's weakest.


## 3.7 Exercises


> No code. Commission, check, build. Answers interleaved.


### Concept Check


**Q1.** Name the four black-box probes and, in one sentence each, say what failure mode each one catches.


Hint
Known-answer / no-answer / spot-check-the-source / weird-input.


**Answer:** **Gold-standard probe:** feed an input whose correct answer you know; catches the tool *getting known things wrong.* **Negative probe:** feed something with no valid answer; catches *fabrication* (inventing a plausible answer rather than saying "nothing here"). **Sampling trace-back:** randomly sample outputs and trace each to its source; catches *answers that can't be traced to real input* (accuracy failures at scale, without re-checking everything). **Boundary probe:** feed empty/huge/garbled input; catches the tool *breaking or producing nonsense on messy real-world input.* Together they cover the four main ways an AI tool fails.


**Q2.** Why is "it looks great" not evidence that an AI tool works? What's the deeper fact about AI that makes this true?


**Answer:** Because AIs produce *plausible wrongness* exactly as fluently and as polished as they produce correct answers; a fabricated, mistaken output looks identical to a true one. So "fluent and well-formatted" tells you about the *presentation*, not the *correctness*. The deeper fact: the model is optimizing for plausible-looking text, not for verified truth, so its confidence and formatting are uncorrelated with whether it's right. The only way to know it works is to compare its output against something you independently know to be true — i.e. to probe.


**Q3.** Which of the three questions from Chapter 1 do the four probes mainly answer, and how does each probe contribute?


**Answer:** They mainly answer **① Did it actually work?** Gold-standard contributes "it gets known-correct cases right"; negative contributes "it doesn't invent answers"; trace-back contributes "its outputs are real and source-grounded"; boundary contributes "it won't silently fail on messy input." Together they convert a vague good feeling into actual evidence of working. (They touch Question ② a little, since boundary probes hint at reliability, but the core of ① is theirs.)


### Application Problems


**Q1.** (Mainly practices: *check it* / Question ①.) A grad student commissions a tool that reads a folder of research-paper PDFs and produces a one-paragraph summary of each. Design one of each of the four probes for *this* tool specifically.


Hint
What paper does she know cold? What folder has nothing summarizable? How would she spot-check a summary's source? What weird file might land in the folder?


**Answer:** **Gold:** Put in one paper she has read closely and knows well; check whether the summary matches her own understanding (right findings, no distortion). **Negative:** Put in a folder containing a non-paper (say, a blank PDF or her grocery list saved as PDF) and check that the tool says "this isn't a research paper / nothing to summarize" rather than fabricating a plausible-sounding summary of a paper that isn't there. **Trace-back:** From a batch of fifteen summaries, randomly pick three and open the actual PDFs to confirm each summary's claims are really in that paper (and not, say, swapped with the neighboring paper's findings). **Boundary:** Feed it an empty folder (does it calmly report "no files"?), a 300-page PDF (does it choke or summarize?), and a corrupted/scanned-image PDF with no extractable text (does it fail gracefully or invent a summary from nothing?). A strong answer makes each probe concrete to *this* tool, not generic.


**Q2.** (Mainly practices: *say it clearly* + the probe-fix-reprobe loop.) Dana's tool failed the negative probe (invented a fake inquiry). Write the brief she'd give her builder to fix it, and say what she does *after* the fix.


**Answer:** A good fix-brief names the exact failure and the desired behavior with an example: "When a batch contains no real client inquiries, the tool is currently inventing one. I need it to instead return 'No new inquiries found.' Treat newsletters, receipts, and automated notifications as *not* inquiries. For example, given [the all-newsletter batch], the correct output is 'No new inquiries found,' not a summary." After the fix, she **re-runs the negative probe** to confirm the fabrication is gone, and re-runs the gold-standard probe too, to make sure the fix didn't accidentally break its ability to find *real* inquiries (fixes often introduce new failures). That probe → fix → re-probe loop, checking both that the bug's gone *and* that nothing else broke, is the core building rhythm.


### Think Deeper


**Q1.** The negative probe is called the probe that catches "the most dangerous failure mode." Why is fabrication more dangerous than other errors, like missing some items or formatting things oddly?


**Discussion:** Fabrication is invisible by inspection: a made-up inquiry, summary, or fact looks exactly as real and confident as a true one, so it slips past the eye in a way that, say, a formatting glitch or an obvious crash never would. It also *actively misleads* rather than merely omitting: a missed item is a gap you might notice ("wasn't there an email from a new client?"), but a fabricated item is positive false information that you'll act on as if true (Dana might reply to a client who doesn't exist, or build a forecast on invented data). And it compounds: in later chapters a fabricated output becomes the input to a next step, so one hallucination can snowball into a chain of confident nonsense (a real danger in multi-agent systems, Chapter 15). Worst of all, it erodes the thing the whole book is building, trust grounded in checking, because it's the failure most likely to make you *stop* checking ("it's always been right before").


A worthwhile counter-angle: missing items can be dangerous too in high-stakes settings (a missed safety alert), so "most dangerous" is contextual; but as a general rule, confident fabrication is the failure that does the most damage with the least warning, which is why the negative probe earns a permanent spot in your toolkit.


**Q2.** You can't trace-back-check *everything* an AI tool produces; that would defeat the point of automating. So how do you decide how much sampling is "enough," and what does your answer reveal about the relationship between trust and stakes?


**Discussion:** There's no single number; the right amount of sampling scales with the stakes and with your accumulated evidence. Early on, when you don't yet trust a new tool, you sample heavily (maybe trace back most outputs for the first few runs) because you have little evidence. As clean samples accumulate run after run, your confidence rises and you can sample lighter (a couple per batch) to catch drift. But the *stakes* set a floor that never goes away: if a wrong output would cost real money, harm someone, or be hard to undo, you sample more and keep sampling, no matter how long the clean streak. If the cost of an occasional error is trivial (a slightly-off caption), light sampling is fine.


This reveals the deeper principle running through the whole book: *trust is earned by evidence and calibrated to stakes*. You don't trust a tool because it's been right before (that's how fabrication slips in); you trust it in proportion to how much you've verified *and* how much it matters if you're wrong. This same logic, made systematic, becomes eval in Chapter 19 and guardrails in Chapter 11.


## Chapter Summary


You built your first real automation, the birth of "the digest," our running creation (Thread A), starting as Dana's email-inquiry sorter, by *saying it clearly* (categories, output shape, examples of yes *and* no). Then you learned the lesson that separates commanders from button-pushers: **"it looks great" is not evidence**, because AIs produce polished wrongness as easily as truth. The cure is black-box checking with the **four probes**: gold-standard (known answer), negative (no answer, catches fabrication), sampling trace-back (spot-check sources at scale), and boundary (weird inputs, fails gracefully?). These four are the most reusable thing in the book; they answer Question ① "did it actually work?" and you'll run them on every project to the capstone. You saw the core building rhythm, **probe → find a failure → fix the brief → re-probe** (checking both that the bug's gone and nothing else broke), and learned that checking is a loop woven through building, not a one-time gate (the seed of eval, Chapter 19).


This built on Chapter 2's callable model: an automation *is* the button pressed repeatedly, and the probes are how you trust the presses. Next, Chapter 4 zooms in on the first move, *say it clearly*, and turns "brief the AI well" into a real skill called context engineering, because the single biggest lever on whether your tool works is what you put into the call.


---

© Socratopia — socratopia.app← PreviousThe Model as a Callable ThingNext →Context Engineering — The Briefing You Give It•*Gold, negative, sampling trace-back, boundary — these four probes are the most reusable thing in the whole book, and you'll run them on every project. Want to take one of your own chores and walk all four together?

Download FreeSocratopia · No reading required · No language barrier