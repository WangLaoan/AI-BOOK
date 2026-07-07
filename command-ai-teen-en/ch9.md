# Chapter 9: Give Pip Hands: A Tool-Using Helper


Maya had a new problem, and it was Pip-shaped. Her math homework involved a lot of multi-step word problems, and the arithmetic at the end was where she kept slipping, a careless addition, a misplaced decimal. She wanted Pip to help her check the arithmetic in her work. But she'd just learned, the hard way, that Pip *itself* is terrible at exact arithmetic (Chapter 8). Asking Pip to "check my math" would be asking a bad-at-math thing to grade math. Useless.


Then it clicked. She didn't need a smarter Pip. She needed to *give Pip a calculator.* This chapter is where Pip grows its first real hand. By the end, Maya has commissioned a tool-using helper: Pip with a calculator it can reach for on its own. This is milestone 2 of Pip's journey (in Part 1 it was a bulk helper; now it gets tools), and it's your first hands-on with the idea that turned blind spots into superpowers last chapter. We'll keep it deliberately to a *single* tool, because that's the friendly tier, the version a small local model handles well.


## 9.1 What Maya is building


Precision first, as always. Maya is building a helper that:


- takes a math word problem and her attempt at solving it,
- walks through the reasoning to see if her *approach* makes sense (the AI is good at this kind of understanding),
- and, crucially, **uses a calculator tool to check the actual arithmetic** rather than estimating it (because Pip alone can't be trusted with the numbers),
- then tells her whether her answer is right, and if not, where the slip happened.


See how the design *follows the blind spot* from Chapter 8? Pip is good at understanding the problem and the approach. Pip is bad at the exact numbers. So the calculator handles exactly the part Pip is bad at, and Pip handles the part it's good at. That division of labor is the whole point, and getting it right is the commander's job.


And notice what Maya is still *not* doing: writing code. She's going to *describe* this helper, including the fact that it has a calculator and when to use it, and let her AI build it. The tool gets wired up by the AI; Maya commissions and checks.


## 9.2 Commissioning a tool-using helper: the new part of the brief


Maya's brief for tool-using Pip looks a lot like her earlier briefs, with one important new ingredient: she has to tell Pip *that it has a tool* and *when to use it.* This is briefing-with-context (Chapter 6) applied to tools.


> "I want a helper that checks my math homework. Here's how it works: I'll give you a word problem and my attempt at solving it. First, look at my approach and tell me if the *method* makes sense. Then, **here's the important part: you have a calculator tool. Use the calculator for every actual computation, the arithmetic, don't do the math in your head, because I need the numbers to be exactly right.** Use the calculator to check whether my final answer is correct. If I made a mistake, tell me whether it was a mistake in my *method* or just an *arithmetic slip*, and where it happened. Here's my first problem and my attempt: [problem]."


The new, essential sentence is the one about the calculator: *you have this tool, and here's when to use it.* Without it, Pip might not realize it's supposed to lean on the calculator and could fall back to estimating, exactly the failure from Chapter 8. With it, Pip knows to route the numbers to the tool. This is a general pattern for tool-using helpers: **part of saying it clearly is telling the AI which hands it has and when each one should be used.** A tool the AI doesn't know to reach for is no help at all.


> **Keeping it to the friendly tier.** Notice Maya gave Pip *one* tool, a calculator. She could imagine a fancier version (a calculator *plus* a tool that looks up formulas *plus* a tool that reads her whole textbook), but that's the advanced tier — more for the model to juggle, more chances to grab the wrong tool, harder for a small local model. Starting with a single tool is the right move: it works reliably on modest setups, and it's far easier to *check* (next chapter). One good hand beats five clumsy ones. Grow the toolset only when you have a real need and have checked that the simple version works.


### Common Misconception


"Once I give Pip a calculator, all its math answers are now trustworthy." Not automatically, and this is a subtle, important point. Giving the AI a tool doesn't *force* it to use the tool correctly, or even to use it at all. The AI still *decides* when to reach for the calculator (that's the whole nature of tool calling from Chapter 8), and it might decide wrong: it might skip the calculator on a step it thought was "easy" and estimate instead, or it might use the calculator but type the wrong numbers into it. So "has a calculator" is not the same as "now does math perfectly." It *enables* reliable math; it doesn't *guarantee* it. This is precisely why the next chapter exists: you have to *check* that the tool was actually used, and used correctly, rather than assume that handing over a tool solved the problem. A hand is only useful if it's actually used, and used right.


## 9.3 Why a single, well-checked tool is a big deal


It might feel like a small thing, "I gave Pip a calculator." It isn't. Watch what Maya can do now that she couldn't before.


Before, Pip could only produce *plausible text*, useful for vocab sentences, useless for exact math. Now Pip can produce *plausible text plus exactly-correct numbers*, because it hands the numbers to a tool that actually computes. Maya has combined the AI's flexible understanding ("I see, this is a two-step rate problem, and your method is sound") with a tool's exact reliability ("but your final multiplication is off; the calculator says it's this"). Neither alone could do this. The AI alone gets the method but flubs the numbers. A calculator alone does the numbers but doesn't understand the problem. Together, they're a genuinely useful homework-checker.


This is the pattern that scales into everything ahead. A research helper is the AI plus a *lookup* tool. A scheduling helper is the AI plus a *calendar/date* tool. An agent (Part 3) is the AI plus *several* tools that it uses in a *loop.* Every one of them is built on what you're doing right now: AI for understanding, tools for the exact and the real, and the AI deciding which to use when. You're not learning a one-off trick. You're learning the basic move that all powerful AI creations are made of, and you're learning it at the friendly, checkable scale of one calculator.


> **Thread C reminder.** Maya's brief never names a specific calculator product or a specific AI. She describes the *capability* ("you have a calculator tool, use it for exact arithmetic") and lets her own AI set up the actual tool for her actual setup. If she switches models or setups later, the *design*, AI plus a calculator for the numbers, is unchanged; only the wiring is swapped. The picture is durable; the plumbing is perishable.


## 9.X Exercises


> **Which commander move does this chapter mainly practice?** **Say it clearly**, specifically the new skill of briefing a tool (telling the AI which hand it has and when to use it). The checking move is set up here and fully delivered in Chapter 10. No code; the answers are briefings and design reasoning.


### Concept Check


**Q1.** Why would it be pointless to ask Pip-without-a-tool to "check my math homework"? How does giving Pip a calculator fix the problem, and which part of the job does each (Pip vs the calculator) handle?


Hint
What is Pip good at, and what is it bad at? Match each part of the job to the right one.


**Answer:** It's pointless because checking math homework requires getting the *exact arithmetic* right, and Pip-alone is bad at exact arithmetic (it estimates plausible-looking numbers, Chapter 8), so you'd be asking a bad-at-math thing to grade math. Giving Pip a calculator fixes this by splitting the job along the blind spot: **Pip handles the understanding** (does the *method* make sense? is this a two-step problem? where conceptually did things go wrong?), which it's genuinely good at, and **the calculator handles the exact computation**, which it does perfectly. Together they can do what neither could alone: understand the problem *and* get the numbers exactly right. The commander's design skill is recognizing which part of a task needs the AI's flexible understanding and which part needs a tool's exactness, and routing each to the right one.


**Q2.** What is the *new* essential ingredient in a brief for a tool-using helper, compared to the briefs in Part 1? Why does leaving it out cause a problem?


Hint
The AI won't use a tool it doesn't know it has, or doesn't know when to use.


**Answer:** The new essential ingredient is **telling the AI that it has the tool and when to use it**, for example, "you have a calculator; use it for every actual computation, don't do the math in your head." Leaving it out causes a problem because the AI *decides* when to reach for a tool (tool calling, Chapter 8), and if it doesn't know it has the calculator, or doesn't know it's supposed to lean on it, it may fall back to estimating, the exact failure you were trying to fix. A tool the AI doesn't know to reach for is no help at all. So briefing a tool-using helper means adding, to your usual clear brief, an explicit statement of which hands the AI has and the situations in which each should be used. This is Chapter 6's "context" applied to tools.


### Commission It


**Q1.** Design a tool-using helper for a task in your own life. Pick the task, identify the one blind spot that needs a tool, choose the tool, and write the brief, making sure to include the "you have this tool, use it for X" instruction.


Hint
Keep it to a single tool (friendly tier). The tool should fix a thing the AI can't do reliably on its own: exact math, the current date, a live lookup, reading a file.


**Answer:** Answers vary; a strong one keeps to one tool and briefs it explicitly. Example, a "days-until" planner: *Task:* "tell me how many days until each of my upcoming deadlines." *Blind spot:* the AI has no clock, it doesn't truly know today's date (Chapter 8). *Tool:* a date/clock tool. *Brief:* "I'll give you a list of my deadlines. You have a tool that gives the current date, **use it to get today's actual date, don't guess what today is**, then count the days from today to each deadline and list them soonest-first. Here are my deadlines: [list]." The graded points: a single, appropriate tool matched to a real blind spot; and the explicit "you have this tool, use it for X, don't guess" instruction. If the design uses the AI for the part it's good at (understanding the list, sorting) and routes the exact/live part (today's date) to the tool, it's got the core idea. Bonus if it stays friendly-tier (one tool) rather than piling on several.


### Check It


**Q1.** Maya gives Pip a calculator and asks it to check a homework problem. Pip says her answer is correct. Name two reasons Pip might say "correct" even if her answer is actually *wrong*, both connected to ideas from Chapters 7-9.


Hint
Did Pip definitely *use* the calculator? If it did, did it type the right numbers in? And can you trust Pip's own claim about what it did?


**Answer:** Two reasons Pip might wrongly say "correct": (1) **It didn't actually use the calculator.** Tool calling means the AI *decides* when to use a tool (Chapter 8), and it might have decided this step was "easy" and *estimated* instead, producing a plausible-but-wrong judgment, the classic Chapter 8 failure. (2) **It used the calculator but fed it the wrong numbers.** Having a calculator doesn't guarantee correct *input*; Pip might have misread Maya's work and computed the wrong thing correctly, getting a confident-but-irrelevant result. And underlying both: from Chapter 7, you *can't* settle this by asking Pip "did you really use the calculator?", its account of itself can be a hallucination too. So the only trustworthy move is to check against reality: independently verify the arithmetic (a gold-standard probe with a problem whose answer you know for sure). This is exactly what Chapter 10 is about, checking that a tool was really and correctly used, instead of trusting that handing over a tool fixed everything.


### Think Deeper


**Q1.** The chapter says to start with a single tool, not many. But clearly powerful AI creations eventually use *many* tools. How would you, as a commander, decide *when* it's time to add a second or third tool to a helper? What would you want to be true first?


**Discussion:** This is a real design-judgment question, and the strong answer balances ambition against checkability. The case for starting with one tool: it's reliable on a modest setup, and it's *checkable*, you can fully verify that the single tool was used correctly. The case for adding more: some genuinely useful tasks need more than one kind of hand (a research helper might need both a lookup *and* a calculator). A good rule for *when* to add a tool: add one only when (a) there's a *real, current need* the existing tools can't meet (not "it might be cool to have"), and (b) you've already *checked* that the simpler version works reliably, so you're building on solid ground rather than stacking unverified pieces. You'd also want to add tools *one at a time* and re-check after each, because every new tool is a new chance for the AI to grab the wrong one or use it wrong, and adding several at once makes it hard to tell which addition caused a problem. The deeper principle, which carries straight into building agents (Part 3): *capability you can't check isn't an asset, it's a liability.* A helper with three tools you've verified beats one with eight you haven't, because the unverified ones might be quietly failing in ways you'd trust. Match your reach to your ability to check, and grow both together.


### Conversation Seeds


*For the companion. The move this chapter mainly practices: **say it clearly** (briefing a tool: which hand, and when to use it).*


- "Let's give your Pip its first hand. What's a task where Pip needs a tool, math, dates, looking something up? We'll write a brief that tells it which tool it has and when to use it." (Companion: co-author the brief, especially the explicit 'use the tool for X, don't guess' line; have the reader run it.)
- "Here's a subtle one: having a calculator doesn't mean Pip *will* use it, or use it right. Why not? What does that mean for what we'll need to check next?" (Companion: surface the misconception; tee up Chapter 10.)
- "Why start with just *one* tool? Let's talk about 'one good hand beats five clumsy ones' and when you'd actually add a second." (Companion: build the match-reach-to-checkability instinct.)


## Chapter Summary


Maya wanted Pip to check her math homework, but Pip-alone is bad at exact arithmetic, so she did the Chapter 8 move: she *gave Pip a hand*, a calculator tool. This is **milestone 2** of Pip's journey, and your first hands-on with tools. The design follows the blind spot: **Pip handles the understanding** (is the method sound? where did it go wrong?), which it's good at, and **the calculator handles the exact computation**, which it does perfectly — a division of labor that lets the pair do what neither could alone.


The new skill in commissioning a tool-using helper is the brief itself: you must **tell the AI which tool it has and when to use it** ("you have a calculator, use it for every computation, don't estimate"), because the AI won't reliably reach for a hand it doesn't know it has. We kept Pip to a *single* tool, the friendly tier, because one tool is reliable on a small local model and far easier to check, keep it to one tool until a real need forces otherwise. A crucial caution: giving the AI a tool *enables* but doesn't *guarantee* correct use. The AI still decides whether and how to use it, and it can skip the tool or feed it wrong inputs. That's why the next chapter is essential.


This single-tool helper is a big deal because it's the basic move all powerful creations are built from: AI for understanding, tools for the exact and the real, and the AI deciding which to use when. A research helper, a scheduler, and an agent are all richer versions of this same pattern. In Chapter 10, we close Part 2 by learning to *check* tool use: did Pip really call the calculator, and can you trust the result, rather than just hoping a tool fixed everything.

© Socratopia — socratopia.app← PreviousThe AI Can't Do Arithmetic, and That's the Door to EverythingNext →Did It Really Use the Tool? Checking Tool Use•*A crucial caution: giving the AI a tool enables but doesn't guarantee correct use, it can still skip the calculator or feed it wrong numbers. That's why the next chapter is essential: did Pip really call the calculator, and can you trust the result? Let's also talk about why one good hand beats five clumsy ones, and when you'd actually add a second.

Download FreeSocratopia · No reading required · No language barrier