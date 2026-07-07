# Chapter 9: What an Agent Is — the Plan–Act–Observe Loop


The word "agent" has had so much hype poured on it that it's become almost meaningless: a magic word that vendors sprinkle on everything to make it sound futuristic. So let's do the opposite of hype. By the end of this chapter you'll understand exactly what an agent is, at a level where it stops feeling magical and starts feeling almost obvious, and you'll see that you already met its beating heart back in Chapter 6, when an AI used a tool.


Here's the one-sentence version, and we'll spend the chapter earning it: **an agent is a goal, plus tools, plus a loop**, the AI repeatedly deciding what to do next, doing it, looking at the result, and deciding again, until the goal is met. That loop is called **plan–act–observe**, and it's the engine behind every "agent" you'll ever hear about, no matter how grand the marketing.


## 9.1 From one call to a loop


Think back to how far we've come. In Chapter 3 you made the AI do *one job* when called (sort these emails). In Chapter 6 you watched it use a tool in a single turn: think, call the tool, see the result, decide it's done, answer. That single turn already had a tiny version of the loop in it: it *observed* the tool's result and *decided* what to do next. An agent is what you get when you let that decide-and-continue happen *many times*, toward a goal that takes more than one step.


Here's the difference, concretely. Suppose the goal is "find out which of my three suppliers offers the best price on part X, and tell me." A single call can't do this: it requires several steps, and each step depends on what the last one found. An agent handles it like this:


- **Plan:** "To compare three suppliers, I need each one's current price for part X. Let me start by looking up supplier A's price."
- **Act:** It uses a lookup tool to get supplier A's price.
- **Observe:** "Supplier A is 40 per unit. I still need B and C."
- **Plan:** "Now look up supplier B."
- **Act:** Looks up B.
- **Observe:** "B is 35. Now C."
- ... and so on, until ...
- **Observe:** "I have all three: A=40, B=35, C=38. The goal is met. B is cheapest. I can answer now."


Notice there was no fixed script saying "do exactly these three lookups." The AI *figured out* what steps were needed, did them one at a time, looked at each result, and decided the next move based on what it found. If supplier B's lookup had failed, it would have noticed in the *observe* step and adapted ("B's lookup failed, let me try again or note it as unavailable"). That adaptiveness, deciding the next step based on what just happened, is the whole point of an agent, and it's what makes it more than a fixed automation.


### Definition: An agent


An **agent** is an AI given a *goal* and a set of *tools*, which then works toward the goal on its own by repeating a loop: **plan** the next step, **act** (use a tool or take an action), **observe** the result, and decide whether it's done or needs another step.


In plain language: a single call is "do this one thing." An agent is "here's what I want accomplished and here are the tools you can use; go figure out the steps and do them until it's done." You hand it the *destination* and the *means*, not the turn-by-turn directions.


## 9.2 The loop, beat by beat


Let's slow down and look at the three beats of the loop, because understanding each one is what makes the whole thing un-magical.


**Plan.** The AI looks at the goal and the situation so far, and decides what single next step would move things forward. Early on, the plan is "what's the first thing I need?"; later, it's "given what I've learned, what now?" This is just the model reasoning (the same intelligence you've been commanding all along) applied to the question "what should I do next?"


**Act.** The AI takes that next step by *using a tool* (Chapter 6): looking something up, reading a file, doing a calculation, or (carefully) taking an action in the world. This is where the agent actually touches reality. Without tools, an agent has nothing to *act* with; it can only think. Tools are the hands; the loop is how an agent puts those hands to work. (This is why Chapter 6 came first: the agent is built directly on top of the tool-call turn.)


**Observe.** The AI looks at the result of its action (what the tool returned, what changed) and takes it in. This is the beat people most often forget exists, and it's the most important one: it's where the agent *learns from what just happened* and where it can *notice failure*.  The observe beat is why an agent can adapt: it sees that B's price came back, or that B's lookup failed, and that observation shapes the next plan.


Then it loops: plan again (now better-informed), act, observe, around and around, until an observation tells it the goal is met (or that it's stuck, which is a crucial case we'll handle in Chapter 11). The loop is the agent. Everything else is detail.


### The loop *is* the tool-call turn, repeated


Here's the unification that should make this click. Look back at Chapter 6's single tool-call turn: think → call → see result → decide next. Now look at the agent loop: plan → act → observe → (decide: done or loop). **They're the same four beats.** An agent is just the tool-call turn from Chapter 6 *not stopping after one round*: instead of deciding "I'm done, answer," it often decides "not done, here's the next step," and goes around again. You didn't learn a new mechanism in this chapter. You learned that the mechanism you already knew, *repeated toward a goal*, is the thing everyone calls an agent. The hype evaporates; the picture remains.


## 9.3 When you need an agent (and when you don't)


A crucial judgment, and one that separates thoughtful commanders from people who slap "agent" on everything: *most tasks don't need an agent.* An agent is the right tool when a task has two properties:


1. **It takes multiple steps**, and
2. **The steps aren't fixed in advance**: what to do next depends on what you find along the way.


The supplier comparison qualifies: multiple lookups, and (if one fails or a price is surprising) the next step adapts. But many tasks *look* multi-step yet have *fixed* steps: "summarize this document, then translate the summary" is always those two steps in that order, every time. That doesn't need an agent's adaptive loop; it needs a simple fixed sequence (a *workflow*, Part 4), which is more predictable, cheaper, and easier to check. Reaching for an agent when a fixed sequence would do is a classic over-engineering mistake: you take on the agent's unpredictability and cost for no benefit.


The honest rule, which we'll sharpen in Chapter 17 into a whole ladder: *use the simplest thing that works.* A single call beats a workflow when one step suffices; a workflow beats an agent when the steps are fixed; an agent earns its keep only when the steps genuinely need to adapt. The more autonomy you give, the more can go wrong, so you climb to an agent only when the task truly requires it.


### Common Misconception


*"An agent is a fundamentally more advanced kind of AI, smarter or more capable than the model I've been using."*


An agent is not a smarter AI; it's the *same* model you've been calling, wrapped in a loop and given tools. The intelligence in each plan-and-observe step is exactly the model from Chapter 2, with no upgrade. What's different is the *structure around it*: instead of being called once, it's called repeatedly, each call deciding the next step, with tools to act and a goal to pursue. This matters because it sets your expectations correctly: an agent inherits *all* the model's limitations (it can still fabricate, still misjudge, still misuse a tool), and the loop can actually *amplify* those limitations, because a mistake in one step becomes the starting point for the next (error compounding, a major theme of Part 5). So an agent isn't "more trustworthy because it's advanced"; if anything it needs *more* checking, because there are more steps where things can go wrong and the steps feed each other. The loop adds capability *and* risk, not raw intelligence.


## 9.4 Where the loop can go wrong (a preview)


Because an agent runs many steps on its own, it has failure modes a single call doesn't, and it's worth seeing the shape of them now even though Chapter 11 is where we handle them:


- **It can loop forever.** If no observation ever convinces it the goal is met, it just keeps going, planning, acting, observing, planning, burning time and money. (Agents need a *stop condition* and a *cap*.)
- **It can compound errors.** A mistake in step 2 becomes the foundation for step 3, which builds on the wrong thing, and the error snowballs. (Each step's observation is a chance to catch this, and a place a human checkpoint can help.)
- **It can take a bad action.** Because the *act* beat can touch the real world (send, delete, spend), a wrong plan can do real damage, fast, before you notice. (This is why read-only-first and guardrails matter so much: see Chapter 11, and the lethal trifecta in Chapter 18.)


None of these mean agents are bad; they mean agents need *reliability engineering*, which is the entire next chapter-and-a-half. For now, the preview does its job: an agent is powerful precisely because it acts on its own over many steps, and that same autonomy is exactly what makes it risky. Hold both.


> **Commissioning Seed — "Spot the loop" (companion-led).**
> Companion, help the reader build the agent intuition before they build an agent:


> - **Decide if it's even an agent task:** "Does your task take multiple steps *and* do the steps depend on what you find along the way? If the steps are always the same in the same order, you want a fixed sequence, not an agent."
- **Narrate the loop:** For a genuine agent task the reader has, walk through it as plan → act → observe → (done? loop again), out loud, step by step, like the supplier example.  "What's the first step? What would it observe? What would it do next?"
- **Find the danger:** "Where could this loop run forever? Where could one step's mistake poison the next? Where could an action cause real harm?" (Sets up Chapter 11.)
- **Resist over-reaching:** "Is the simplest thing that works actually a single call or a fixed sequence? Don't reach for an agent's power until the task needs it."


## 9.5 The loop and Thread A (a glimpse)


Dana's digest is about to graduate. So far it's been a helper that does fixed jobs when called: sort inquiries, look up the rate sheet, ground its claims. In Chapter 10 she'll turn it into a genuine agent: give it the *goal* "process this week's inbox into a complete, ready-to-act digest" and the *tools* (read email, check client list, look up rates, draft replies), and let it run the loop: plan ("first, find the inquiries"), act, observe ("found three; now check if each is an existing client"), act, observe, and on through drafting, until the whole digest is assembled. The steps will *adapt*: an unusual inquiry triggers a rate lookup a routine one wouldn't; a borderline case gets flagged for Dana instead of auto-handled. That adaptiveness is exactly why it's now an agent and not a fixed sequence. But first, in this chapter, she just needs to *see the loop clearly*, because you can't command or check what you don't understand. Next chapter she commands it; the chapter after, she makes it reliable.


> **Thread B — which moves this chapter practices.** Mostly *see what it built*: understanding the loop deeply enough to command and check it. The "when do you even need an agent?" judgment is a *say it clearly* skill (choosing the right structure), and the failure-mode preview opens Question ② "is it reliable?" wide for the rest of Part 3.


## 9.6 Exercises


> No code. Commission, check, build. Answers interleaved.


### Concept Check


**Q1.** State what an agent is in one sentence, then name the three beats of its loop and what happens in each.


Hint
Goal + tools + a repeating loop.


**Answer:** An agent is an AI given a *goal* and a set of *tools* that works toward the goal on its own by repeating a loop until done. The three beats: **plan** (the AI decides the single next step that moves toward the goal, based on the situation so far), **act** (it takes that step by using a tool: looking up, reading, calculating, or acting in the world), and **observe** (it looks at the result of the action, takes it in, and decides whether the goal is met or another step is needed). It loops plan → act → observe until an observation says the goal is met (or it's stuck).


**Q2.** This chapter claims you "already met the agent's beating heart in Chapter 6." Explain how the agent loop is really the tool-call turn repeated.


**Answer:** Chapter 6's single tool-call turn had four beats: think → call the tool → see the result → decide what's next. The agent loop has the same four: plan (think) → act (call a tool) → observe (see the result) → decide done-or-loop. They're identical mechanisms. The only difference is that in Chapter 6 the "decide next" step usually concluded "I'm done, answer," whereas an agent often concludes "not done; here's the next step" and goes around again. So an agent isn't a new mechanism; it's the tool-call turn you already understood, *not stopping after one round* but repeating toward a goal. This is why the hype is overblown: the engine is something you already knew.


**Q3.** When does a task actually need an agent, and when is a simpler structure better? Give an example of each.


**Answer:** A task needs an agent when it (1) takes *multiple steps* AND (2) the steps *aren't fixed in advance*: the next step depends on what you find. Example: "find which of my suppliers has the best price on part X" needs multiple lookups, and the path adapts if one fails or a price is surprising. A simpler structure is better when the steps are *fixed*: "summarize this document, then translate the summary" is always those two steps in that order, which makes it a fixed sequence (a workflow), more predictable, cheaper, and easier to check than an agent. The rule: use the simplest thing that works; reach for an agent's adaptive loop only when the task genuinely needs to adapt, because more autonomy means more that can go wrong.


### Application Problems


**Q1.** (Mainly practices: *see what it built* + agent-or-not judgment.) For each of these, say whether it genuinely needs an *agent* (adaptive loop) or just a *fixed sequence*, and why: (a) every morning, take yesterday's fitness-tracker data and produce a one-line summary; (b) plan a weekend hiking trip: find a trail matching the weather and your fitness level, check if it's open, find a backup if it's closed, and estimate drive time. Keep it relatable, not office.


Hint
Are the steps always the same, or do later steps depend on what earlier ones find?


**Answer:** **(a) Fixed sequence, not an agent.** Every morning it's always the same steps in the same order: take yesterday's data → summarize it → output one line. Nothing about step two depends on what step one *found* (it summarizes whatever's there). There's no branching, no adapting, no "if this then look up that." A simple fixed sequence is more predictable, cheaper, and easier to check; reaching for an agent here would be over-engineering. **(b) Genuinely an agent.** The steps *adapt to what's found*: you find a trail based on weather and fitness, then *check if it's open*, and *if it's closed you need a backup* (a step that only happens conditionally), then estimate drive time for whichever trail you landed on. What to do next depends on observations at each step (is it open? was the first choice viable?). That conditional, adaptive branching is exactly what an agent's plan-act-observe loop is for. The grader's eye: did the answer correctly hinge on whether later steps *depend on earlier findings*, not just on the number of steps?


**Q2.** (Mainly practices: opening Question ②.) Take the hiking-trip agent from Q1(b). Walk through one possible run as plan → act → observe, and point out one place where the loop could *go wrong* in each of the three preview failure modes (loop forever, compound an error, take a bad action; adapt the last one to this low-stakes case).


**Answer:** A run: *Plan* "find a trail matching this weekend's weather and my moderate fitness" → *Act* look up trails and weather → *Observe* "found Trail X, moderate, good weather." *Plan* "check if Trail X is open" → *Act* look up trail status → *Observe* "Trail X is closed for maintenance." *Plan* "find a backup" → *Act* look up alternatives → *Observe* "found Trail Y, similar, open." *Plan* "estimate drive time to Trail Y" → *Act* look up drive time → *Observe* "90 minutes, goal met, report." **Where it could go wrong:** *Loop forever*: if every trail it finds turns out to be closed and it keeps searching for one more backup endlessly, it never stops (needs a cap: "try at most 3 backups, then report none found"). *Compound an error*: if early on it misreads your fitness level as "expert," every subsequent step builds on that wrong premise, recommending a dangerous trail and confidently estimating it's fine; the bad premise poisons the whole chain (a checkpoint confirming the inputs would catch it). *Take a bad action* (low-stakes adaptation): if you'd given it the power to actually *book* a campsite or *pay* a parking reservation, a wrong observation could make a real booking you didn't want; even here, read-only-first (it *recommends*, you book) keeps a wrong loop from costing real money. The grader's eye: did the answer narrate a real adaptive loop *and* locate a concrete instance of each failure mode in it?


### Think Deeper


**Q1.** The "observe" beat is called "the one people most often forget exists" and "the most important one." Why might people overlook it, and why is it actually what makes an agent more than a fancy automation?


**Discussion:** People overlook the observe beat because, from the outside, an agent looks like it's just *doing things*: planning and acting are visible, energetic, the parts that "make progress." Observing is quiet; it's the agent *taking in* a result rather than producing one, so it's easy to mentally skip from "it did step two" straight to "it did step three" without registering that *in between, it looked at what step two produced and let that shape step three.* But that in-between is the entire difference between an agent and a fixed automation. A fixed automation does step three regardless of what step two found; it can't adapt, can't notice failure, can't change course. An agent observes, and that observation is where adaptiveness lives: it's where the agent notices "B's lookup failed" and decides to retry, where it notices "I now have all three prices" and decides it's done, where it could notice "this result looks wrong" and reconsider. Without the observe beat, plan and act would just be a blind script; *with* it, they become responsive behavior.


There's a deeper point too: the observe beat is also where *checking* could happen, since a well-built agent (or a human checkpoint) can examine each observation for errors before building on it, which is the antidote to error compounding. So the beat people forget is simultaneously the source of the agent's power (adaptiveness) and the natural home of its safety (catching errors mid-loop). Recognizing it is what lets you both *use* agents well and *make them reliable*.


**Q2.** The chapter says giving more autonomy means "more can go wrong," and recommends climbing to an agent only when needed. Yet agents are the most powerful pattern in the book. How do you reconcile "powerful" with "use it as little as possible," and what general principle about powerful tools does this reveal?


**Discussion:** The reconciliation is that *power and risk are the same property viewed from two sides*, and maturity is holding both at once. An agent's power comes entirely from its autonomy: it decides and acts on its own over many steps, which is exactly why it can handle adaptive, multi-step goals a fixed script never could. But that *same* autonomy is the risk: every step it decides on its own is a step you didn't approve, a place it could err, loop, or act badly, and the steps feed each other so errors compound. You can't keep the power while removing the risk, because they're the same thing. So "use it as little as possible" doesn't mean "agents are bad"; it means *don't take on autonomy's risk where you don't need autonomy's power.* If a fixed sequence solves your task, an agent would add risk for zero benefit, pure downside. If your task genuinely needs adaptiveness, the agent's risk is the *price* of a capability you actually require, and then you pay it deliberately and manage it (guardrails, caps, checkpoints).


The general principle about powerful tools: *match the power of the tool to the demands of the task, and no higher*, because excess power is never free; it always comes bundled with excess risk, complexity, and cost. This is true of agents, of sharp knives, of strong medicine, of fast cars. The wise operator doesn't reach for the most powerful tool available; they reach for the *least* powerful tool that actually does the job, and only escalate when the job demands it. Chapter 17's ladder (single call → workflow → agent → multi-agent) is this principle turned into a concrete practice, and the whole reliability discipline of Chapter 11 is how you pay the risk-price responsibly when you *do* need the power.


## Chapter Summary


Stripped of hype, an **agent** is simple: a *goal*, plus *tools*, plus a *loop*, the AI repeatedly **planning** the next step, **acting** (using a tool), and **observing** the result, until an observation says the goal is met. That loop *is* Chapter 6's tool-call turn (think → call → see → decide) repeated instead of stopped; you learned no new mechanism, only that the familiar one, repeated toward a goal, is what everyone calls an agent. The **observe** beat is the quiet, crucial one: it's where the agent adapts to what it finds (the thing a fixed automation can't do) and where errors can be caught. An agent is *not* a smarter AI; it's the same model in a loop, so it inherits every limitation and the loop can *amplify* them, which means agents need *more* checking, not less. Reach for an agent only when a task is *both* multi-step *and* adaptive (steps depend on findings); when steps are fixed, a simpler, cheaper, more checkable sequence wins, because autonomy's power and autonomy's risk are the same property, and you pay the risk only for power you need.


This built directly on Part 2's tools and the verification spine. Next, Chapter 10 puts it into practice: you *command* the AI to build a real multi-step agent (Dana's digest graduates to an agent), the capability bar rises (which is the once-only place we flag the under-floor reader's guardian-cloud path for the heavy back half), and you check a multi-step result with the probes. Then Chapter 11 confronts the failure modes head-on with **reliability engineering**: guardrails, caps, and a human in the loop, so the agent's autonomy stays a power and doesn't become a hazard.


---

© Socratopia — socratopia.app← PreviousChecking Tools and Data — the Sampling Trace-Back ProbeNext →Commanding a Multi-Step Agent•*Stripped of hype, an agent is simple: the same model in a loop, planning, acting, observing until the goal is met. It's not a smarter AI, so it inherits every limitation and needs more checking, not less. Next chapter we command a real one — Dana's digest graduates. Want to talk through which of your tasks is genuinely both multi-step and adaptive enough to deserve an agent?

Download FreeSocratopia · No reading required · No language barrier