# Chapter 6: Tools — Giving the AI Hands


Try this and watch it fail. Ask a chat AI to multiply two long numbers, say, a fifteen-digit number by another fifteen-digit number. It will answer instantly and confidently, and there's a good chance it'll be *wrong*, off by some digits in the middle. Now ask it what the weather is right now where you live. It'll either refuse or, worse, make up a plausible-sounding forecast. Ask it what's in a file on your own computer. It can't; it has no idea your computer exists.


None of these failures mean the AI is stupid. They reveal something fundamental about what a raw model *is*: it's a brilliant reasoner with **no hands and no live senses.** It knows an enormous amount in general, but it can't reliably do exact arithmetic, it doesn't know anything that happened after it was built, and it can't see, touch, or change anything in your actual world. It's a mind in a sealed room.


This chapter is about cutting a slot in that sealed room: giving the AI *tools* it can reach for. A tool is how the mind in the room gets a calculator, a window to the live world, and a hand that can act. And here's the part that makes it feel like magic until you see how it works: once you give the AI a tool, **it decides on its own when to use it.** Let's break that magic down to something you can command and check.


## 6.1 What a raw model can't do, and why


To know when to reach for a tool, you have to understand the three things a raw model genuinely cannot do well on its own:


1. **Exact, reliable operations.** A model generates plausible text, including plausible-looking numbers. For fuzzy reasoning that's a strength; for exact arithmetic, precise lookups, or anything where "close" is wrong, it's a liability. It doesn't *calculate* the product of two fifteen-digit numbers; it *guesses* at what the answer probably looks like.
2. **Live or private facts.** The model knows what it absorbed when it was built. It doesn't know today's weather, today's prices, the current state of your calendar, or anything that changed since. Ask it and it'll either decline or fabricate, and fabrication, as you know from Chapter 3's negative probe, is the dangerous one.
3. **Acting in the world.** The model can produce *text saying* it would send an email, but it can't actually send one. It can't read your files, save a document, or change anything outside the conversation. It's pure thought, no limbs.


Each of these gaps has the same fix: hand the model a **tool** that does the thing it can't: a calculator for exact math, a weather-lookup for live facts, a file-reader for your documents, an email-sender for acting. The model stays the brilliant reasoner; the tool gives it a reliable way to reach beyond its own head.


### Definition: A tool (function calling)


A **tool** is a specific, well-defined action you make available to the AI (a calculator, a search, a file-reader, an email-sender) that the AI can *choose to use* when it decides the task needs it. Giving an AI tools is often called **function calling**, because under the hood each tool is a function the AI can call.


In plain language: a tool is a hand or a sense you lend the AI for one specific job. You tell it "here's a calculator you can use." Then, when it hits a math problem, *it* decides to reach for the calculator, gets the exact answer back, and continues. You don't tell it *when* to use the tool on each input; you give it the tool, and the judgment about when to use it is the AI's.


## 6.2 The picture of one tool-call turn


This is the heart of the chapter, and it's pure Red Line 2: we're going to narrate exactly what happens when an AI uses a tool, as a *picture* (what it thinks, what it calls, what it sees, what it decides next) so you understand it's not magic. We will *not* list the tool's technical fields or show any code, because that's the syntax you commission, not the picture you need.


Suppose the AI has been given one tool: a calculator. You ask it, "What's the total if I buy 17 items at 23.50 each, plus 8% tax?" Here is the turn, narrated:


1. **It thinks.** The AI reads your question and recognizes: this needs exact arithmetic, which I'm unreliable at. I have a calculator tool. I should use it.
2. **It calls the tool.** The AI reaches for the calculator and hands it the calculation: 17 times 23.50. (It *decided* to do this; you didn't tell it to.)
3. **It sees the result.** The calculator returns the exact number: 399.50. Now the AI has a fact it can trust, not a guess.
4. **It decides what's next.** The AI sees it still needs the tax. It calls the calculator again: 399.50 times 1.08. The calculator returns 431.46. Now the AI has everything, and it answers you: "431.46 total."


That four-beat rhythm (**think → call → see result → decide next**) is the entire mechanism. It's exactly the same rhythm whether the tool is a calculator, a weather lookup, a file reader, or anything else. The AI assesses what it needs, decides whether a tool helps, uses it, reads what came back, and continues reasoning with that new fact in hand. No magic, just a reasoner that knows when to reach for a hand.


Hold onto this rhythm with care, because in Chapter 9 you'll see that an *agent* is essentially this same loop, repeated many times toward a larger goal. Tools are the hands; the loop is what an agent does with them. Get the one-turn picture solid now and the agent will feel inevitable later.


### Where the picture ends and syntax begins


Let's nail the boundary, because it's the most-violated line in this genre. Here's what's on each side:


- **Picture (your job):** Knowing that the AI can be given tools; knowing it decides when to call them; knowing the think → call → see → decide rhythm; deciding *which* tools your project needs ("this helper needs to read my files and look up exchange rates"); checking that it actually used the tool correctly.
- **Syntax (commissioned, not yours):** The exact way a tool is described to the AI in technical fields; the format of the call; the function's innards. If you ever find yourself reading a tool's technical definition — its named configuration fields, the precise shape of a call — you've crossed into syntax. Step back. You commission that; you don't author it.


The test from Chapter 1 applies: after this chapter you should be able to *commission* a tool-using helper, understand the gist of what it's doing when it calls a tool, and *judge whether it used the tool correctly*, all without writing or reading a single line of tool-definition code.


## 6.3 Why "it decides on its own" is the powerful part


It would be far less useful if you had to tell the AI, for every single input, "now use the calculator." That's just you doing the work. The power is that the AI *decides*, per input, whether and which tool to use, so a single helper can handle a thousand varied inputs, calling the calculator on the ones that need math, the file-reader on the ones that need a document, nothing on the ones it can answer directly.


This is what makes tools the bridge from "a model that talks" to "a helper that gets things done." A weather tool plus a model becomes a thing that reliably tells you live weather. A file-reader plus a model becomes a thing that answers questions about your documents (the seed of Chapter 7). An email-sender plus a model becomes a thing that can act on your behalf (with all the guardrails of Chapter 11, because a hand that can act is also a hand that can break things).


That last parenthesis is not an afterthought. The moment you give an AI a hand that can *act* (send, delete, spend, change) you've also given it a way to cause real harm if it's wrong or manipulated. We'll thread guardrails through every acting-tool from here on, and it climaxes in the "lethal trifecta" of Chapter 18. For now, plant the flag: **a tool that only reads is far safer than a tool that can act, and you should reach for read-only tools first.**


## 6.4 Checking that it really used the tool


Tools introduce their own failure mode, and therefore their own checking. The danger: the AI was *supposed* to use the calculator but instead just guessed the number itself, in its old unreliable way, and the guess happened to look plausible. Or it was supposed to look up the live weather but answered from its stale general knowledge. The output looks the same either way; the difference is whether a tool was actually in the loop.


So your probes get a tool-specific edge:


- **Gold-standard probe, tool edition:** Feed it a calculation whose exact answer you know but that's easy to get *slightly* wrong by guessing (a long multiplication). If it nails the exact answer, it almost certainly used the calculator; if it's off by a few digits, it guessed; the tool wasn't really in the loop.
- **Negative probe, tool edition:** Ask it something the tool can't answer (a weather lookup for a place that doesn't exist). Does it honestly report the tool found nothing, or fabricate a forecast?
- **Boundary probe:** Give it an input where it's *ambiguous* whether a tool is needed: does it sensibly use the tool when it should and skip it when it shouldn't?


The deepest version of this check is *trace-back* (confirming the answer genuinely came from the tool's output and not from the model's imagination) and that's so central to the next two chapters that we'll make it the star of Chapter 8.


> **Commissioning Seed — "Give it a hand, then confirm it used it" (companion-led).**
> Companion, walk the reader through commissioning a tool-using helper and verifying the tool is actually in the loop:


> - **Decide the tool (picture):** "What can your helper *not* do from its own head: exact math, a live lookup, reading your files? That gap names the tool you need."
- **Commission:** Have the reader brief the builder: "Build me a helper that can [read my expense file / look up today's exchange rate / etc.], and use that tool whenever the task needs it." (They describe the tool's job in plain English; the builder handles the wiring.)
- **Check it really used the tool (gold probe):** "Give it an input whose right answer you know but that's easy to get slightly wrong by guessing. Did it get the *exact* right answer? If yes, the tool was used; if it's a hair off, it guessed."
- **Safety flag:** "Does your tool only *read*, or can it *act* (send/delete/spend)? If it can act, we'll add guardrails in Chapter 11, and reach for read-only first."


### Common Misconception


*"If I give the AI a tool, it will always use it when I'd want it to."*


Not guaranteed, and this is exactly why you check. The AI *decides* whether to use a tool, and that decision can go wrong: it might skip the calculator and guess (because guessing felt sufficient), or use a tool when it didn't need to, or use the wrong tool. Giving it the tool makes correct use *possible*, not *automatic*. Two things raise the odds: a clear briefing about when to use the tool (context engineering, Chapter 4: "always use the calculator for any arithmetic, never compute it yourself"), and *checking* that it actually did (the tool-edition gold probe). The mistake is assuming the hand, once lent, is always used well; the reality is that the AI's tool-use judgment is itself something you brief and verify.


## 6.5 Tools and Thread A


Dana's digest grows a hand. Until now it could only read the emails you fed it and reason about them. Now she gives it a tool: the ability to *look up* whether a sender is an existing client (by checking her client list) rather than guessing from the name. Watch the picture: an inquiry comes in from "Sarah"; the AI thinks "is Sarah an existing client?"; it *calls the client-list tool*; the tool says "no match"; the AI concludes "this is genuinely a new inquiry" and includes it; or, if the tool had said "yes, existing client," it would correctly *exclude* it. The fabricated-Sarah problem from Chapter 3 gets a real fix here: instead of the AI imagining whether Sarah is a client, it *looks it up.* Dana checks with a gold probe (a sender she knows is an existing client: does the tool correctly catch and exclude them?), confirms the tool's in the loop, and notes that this tool only *reads* her client list, so it's safe. Her digest is now a reasoner *with a hand*, and that hand made it more accurate, not just more capable.


> **Thread B — which moves this chapter practices.** *See what it built* (understanding the think → call → see → decide picture) and *check it* (confirming the tool was really used, gold/negative/boundary editions). Mainly Question ① "did it work," with the first real appearance of Question ③ "could it burn me" via the read-only-first safety flag.


## 6.6 Exercises


> No code. Commission, check, build. Answers interleaved.


### Concept Check


**Q1.** Name the three things a raw model can't do well on its own, and give the kind of tool that fixes each.


Hint
Exact operations / live-or-private facts / acting in the world.


**Answer:** **(1) Exact, reliable operations** (it guesses at arithmetic rather than computing it): fixed by a *calculator* tool (or any precise-computation tool). **(2) Live or private facts** (it only knows what it absorbed when built; today's weather, prices, your calendar are unknown to it): fixed by a *lookup/search* tool or a *file-reader* for your own data. **(3) Acting in the world** (it can say it would send an email but can't actually do anything outside the conversation): fixed by an *action* tool like an email-sender or file-saver. In all three the model stays the reasoner; the tool gives it a reliable reach beyond its own head.


**Q2.** Describe the four beats of one tool-call turn, using any example tool.


**Answer:** **Think** (the AI reads the task and recognizes it needs something it can't do from its head, e.g. exact math, and that it has a tool for it). **Call** (it reaches for the tool and hands it the specific job, e.g. multiply these two numbers; *it* decided to, you didn't tell it to). **See result** (the tool returns a trustworthy fact, the exact product, rather than a guess). **Decide next** (the AI reasons with that new fact: does it need the tool again? is it done? then continues or answers). This think → call → see → decide rhythm is identical across all tools, and it's the same rhythm an agent repeats in a loop (Chapter 9).


**Q3.** Where exactly is the line between the "picture" of tools (your job) and the "syntax" (commissioned)? Give one example clearly on each side.


**Answer:** The **picture** (your job) is: knowing the AI can be given tools, knowing *it* decides when to call them, knowing the think→call→see→decide rhythm, deciding *which* tools your project needs, and checking that it used them right. Example on this side: "My expense helper needs a tool to read my receipts file." The **syntax** (commissioned, not yours) is the technical machinery: how a tool is described to the AI in named fields, the exact format of a call, the function's internals. Example on this side: the tool's technical definition spelling out its configuration fields and the precise structure of a call. The moment you're reading that, you've crossed into syntax, and you should step back; you commission it, you don't author it.


### Application Problems


**Q1.** (Mainly practices: *say it clearly* + tool selection.) A home gardener wants a helper that, given a photo of a plant and today's date, tells them whether it's time to prune, water more, or fertilize, using the *actual current weather forecast* for their area. Which tool(s) does this helper need, and why can't the raw model do it alone? Keep it a non-office scenario.


Hint
What part needs a *live* fact the model can't know? What stays the model's own reasoning?


**Answer:** The helper needs at least one tool: a **live weather-lookup tool** (to get the actual current and upcoming forecast for the gardener's location), because the model has *no way* to know today's or this week's weather; that's a live fact that changed long after the model was built, so without the tool it would either refuse or fabricate a forecast (the dangerous failure). Possibly a second tool if "today's date" needs to be exact and current rather than guessed (a *clock/date tool*), though the date can also just be provided in the input. What stays the model's own reasoning: interpreting the plant photo, knowing the general care rules for that kind of plant, and combining "it's been hot and dry this week" with "this plant wilts in heat" to recommend more water. The picture: model = the gardening reasoner; weather tool = the live sense it lacks. The grader's eye: did the answer correctly identify the *live fact* as the thing requiring a tool, and keep the general gardening knowledge as the model's job?


**Q2.** (Mainly practices: *check it* / Question ①.) You commissioned the gardening helper. How would you use a gold-standard probe to confirm it's *actually using the weather tool* and not just guessing the weather from its general sense of the season?


**Answer:** Pick a moment where you *know* the real current weather and it's *different from what the season would suggest*; that's the key to the probe. For example, an unseasonably cold, rainy week in what's normally a hot dry month. Run the helper. If it correctly says "hold off on watering, it's been cold and wet," matching the *actual* weather, not the seasonal default, the weather tool is genuinely in the loop. If it says "it's summer, water heavily," matching the *season* but contradicting the actual unusual weather, then it's guessing from stale general knowledge and the tool isn't really being used. The trick is choosing a test case where the live fact and the model's prior *disagree*, so the answer tells you which one it relied on. (A negative-probe companion: ask it for the forecast of a made-up location and confirm it reports the tool found nothing rather than inventing weather.)


### Think Deeper


**Q1.** The chapter says "a tool that only reads is far safer than a tool that can act, and you should reach for read-only tools first." Unpack why the read/act distinction is so important, and how it changes the *checking* you need to do.


**Discussion:** The distinction matters because the two kinds of tool have radically different *blast radius* when something goes wrong. A read-only tool that misbehaves gives you a wrong *answer*, bad but contained: you catch it with a probe, fix the brief, move on, and nothing in the world has changed. An acting tool that misbehaves changes *reality*; it sends the wrong email to a real person, deletes a real file, spends real money, and some of those actions can't be undone. So the cost of a failure is asymmetric: read errors are recoverable, act errors may not be. This asymmetry should reshape your whole approach: start every project with read-only tools, prove the reasoning is sound, and only add acting tools when you genuinely need them and have guardrails ready. It also changes the checking: for a read-only tool you mainly check *correctness* (did it get the right answer?); for an acting tool you additionally check *safety*: what's the worst it could do, is it gated, can it be undone, is there a human nod before consequential actions (Chapter 11). And it foreshadows the deepest risk in the book: an AI with the ability to act, combined with access to private data and exposure to untrusted input, is the "lethal trifecta" (Chapter 18), the most exploitable configuration there is. The single sentence "read-only first" is doing an enormous amount of safety work.


**Q2.** "The AI decides on its own when to use a tool" is described as the powerful part, but Chapter 4 taught that you control the AI through briefing. Is the AI's tool-use autonomy in tension with your control as commander? How do you hold both?


**Discussion:** It looks like a tension but it's really the right *division of labor*, and seeing why is a mark of mature commanding. You don't want to decide tool use per-input, because that would mean doing the work yourself, defeating automation; the whole value is that the AI can handle a thousand varied inputs, judging each one. So you *delegate the per-input decision* to the AI. But delegation isn't abdication: you still set the *policy* through briefing ("always use the calculator for arithmetic, never compute it yourself"; "only look up the client list, don't guess"), and you still *verify* the policy is followed (the tool-edition probes). It's exactly like managing a capable employee: you don't approve each of their actions, but you set clear standards and you spot-check the results. The autonomy is bounded by the brief and audited by the checks. Holding both means accepting that "control" at scale doesn't mean micromanaging each decision — it means setting good policy and verifying adherence. This is a theme that only grows: as you move to agents (Part 3) and fleets (Part 5), you delegate ever more per-step decisions to the AI, and your control increasingly takes the form of *guardrails and checks* rather than *direct commands*, which is precisely why the judgment-and-verification spine matters more, not less, as autonomy rises.


## Chapter Summary


A raw model is a brilliant reasoner with **no hands and no live senses**: it can't reliably do exact operations, doesn't know live or private facts, and can't act in the world. A **tool** (function calling) fixes each gap by lending the AI a specific action (a calculator, a lookup, a file-reader, an email-sender) that *it decides on its own when to use.* The mechanism is one repeatable picture, no magic: the same four-beat loop from §6.2, identical across every tool, and the same loop an agent will repeat in Chapter 9. You stay firmly on the **picture** side (which tools your project needs, the rhythm, checking tool use) and commission the **syntax** (the tool's technical definition). The autonomy (the AI deciding per-input whether to reach for a tool) is what turns "a model that talks" into "a helper that gets things done," but it means tool use is something you *brief and verify*, not assume: the tool-edition probes confirm the tool was really in the loop (e.g. an exact answer to a long multiplication proves the calculator was used). And the safety flag planted here echoes through the rest of the book: **a read-only tool is far safer than an acting one: reach for read-only first.**


Tools let the AI reach beyond its own head; the most valuable thing to reach for is *your own data.* Chapter 7 gives the AI access to your documents and material (the RAG intuition) so you can build a helper that answers questions from *your* pile of stuff, not just the model's general knowledge. And Chapter 8 makes trace-back checking the star, because the whole question with your-data helpers is: did that answer really come from my material, or did the AI make it up?


---

© Socratopia — socratopia.app← PreviousStructured Output — Getting Usable Shapes OutNext →Letting the AI Use Your Data — the RAG Intuition•*Tools let the AI reach beyond its own head, and the most valuable thing to reach for is your own data — that's Chapter 7. One thing worth chewing on now: the book says reach for a read-only tool before an acting one. Want to talk through which single tool your own project should get first?

Download FreeSocratopia · No reading required · No language barrier