# Chapter 6: Sound Arguments — When Valid Meets True


Here's where we are.


In Chapter 5, I insisted — repeatedly, probably annoyingly — that the validity of an argument is not the same thing as its truth. I showed you arguments that were valid but started from false premises. I showed you arguments that were invalid even though their conclusions were true. I probably left you with a slightly uncomfortable feeling, which was deliberate: the feeling that validity alone isn't really what we want from an argument.


Because it isn't.


Think about it. When I make an argument, I don't just want the reasoning to be good. I want the conclusion to actually be true. A valid argument with a false premise ("all birds can fly, penguins are birds, therefore penguins can fly") reasons perfectly — and still ends up wrong about penguins. That's a terrible kind of success.


So validity is one test. It's a necessary test. An invalid argument doesn't prove anything. But it's not a complete test. We need another one. And that other test is the subject of this chapter.


The other test is whether the premises are actually **true**.


When an argument passes BOTH tests — valid AND true premises — we call it a **sound** argument. A sound argument actually establishes its conclusion. You can trust it. The reasoning is tight AND the inputs are real. That's what we really want. And that's what this chapter is about.


## 6.1 Soundness: The Definition


### Definition: Soundness


An argument is **sound** if and only if: (1) it is valid, AND (2) all of its premises are actually true.


In plain language: a sound argument is one where the logic works AND the starting points are real. The conclusion of a sound argument is guaranteed to be true. That's a strong thing to guarantee.


A few things fall out of this definition immediately:


- An invalid argument can never be sound (because soundness requires validity).
- A valid argument with even one false premise is not sound.
- A sound argument is always valid — if it weren't valid, it couldn't be sound.
- If an argument is sound, its conclusion is definitely true.


That last bullet is the whole point. Sound arguments don't leave you in any doubt about the conclusion. If you've verified that the logic works AND the premises are true, the conclusion follows necessarily. There's no escape.


## 6.2 The Two-Step Diagnosis


Here's the practical tool. Whenever you evaluate an argument, run two separate checks in order:


**Step 1: Check validity.** Ask the counter-example test from Chapter 5. "Could the premises all be true while the conclusion is false?" If yes, the argument is invalid — STOP. An invalid argument can't be sound. The flaw is in the structure.


**Step 2: Check the premises one by one.** For each premise (stated and hidden), ask: "Is this actually true?" If any premise is false, the argument is not sound — STOP. The structure may be fine, but the starting points aren't.


If — and only if — you pass both steps, the argument is sound, and you've accepted the conclusion.


Let's watch this in action.


### Argument 1


> All mammals breathe air. Whales are mammals. Therefore, whales breathe air.


- **Validity?** If all mammals breathe air and whales are mammals, then whales must breathe air. Yes, valid.
- **Premises true?** All mammals do breathe air (biological fact). Whales are mammals (biological fact). Both premises true.
- **Verdict:** Sound. Conclusion is true.


### Argument 2


> All birds can fly. Penguins are birds. Therefore, penguins can fly.


- **Validity?** Yes — same form as Argument 1.
- **Premises true?** "All birds can fly" is false (penguins, ostriches, kiwis).
- **Verdict:** Not sound. The structure is fine, but a premise is false, so the argument fails to establish its conclusion.


### Argument 3


> My sister is 14. All 14-year-olds are in high school. Therefore, my sister is in high school.


- **Validity?** If my sister is 14 and all 14-year-olds are in high school, she'd have to be in high school. Valid.
- **Premises true?** My sister is 14 — let's say yes. All 14-year-olds are in high school — not quite true. Some 14-year-olds are in middle school (eighth grade, often); some are homeschooled; some are ahead or behind. So Premise 2 is false — or at least, isn't reliably true.
- **Verdict:** Not sound. The conclusion might happen to be true, but this particular argument doesn't establish it.


### Argument 4


> Cats have fur. Dogs have fur. Therefore, dogs have fur.


- **Validity?** Can I imagine the premises being true and the conclusion false? Well, "dogs have fur" is just a restatement of one of the premises. Can the premises be true while the conclusion is false? Only if a premise and its restatement can disagree — which they can't. So it's valid, but only trivially (the conclusion is literally one of the premises). This is sometimes called **circular** — we'll see more in Chapter 12.
- **Premises true?** Yes.
- **Verdict:** Technically sound (it passes both tests), but useless. The argument doesn't prove anything you didn't already have. This is a good example of why "sound" isn't the ONLY quality we care about — we also care that the argument be non-trivial and relevant. A sound but circular argument is correct but empty.


So sound arguments are usually great — but be on the lookout for sound arguments that are sound only because they're circular. Those don't actually get you anywhere.


### Common Misconception


Some people assume that "valid + true premises = true conclusion" is so obvious it hardly needs to be called out. But remember: the definition of validity is exactly "if the premises are true, the conclusion must be true." So when premises actually ARE true AND the argument is valid, of course the conclusion follows. That's not a coincidence — that's what the definitions were built to give you. Soundness is just the combination of "valid" and "premises actually true," pointed at the same argument. If it feels almost tautological that a sound argument has a true conclusion, that's because the definition was engineered to make it so. The work is in figuring out whether any specific argument actually is sound — that's harder than the definition itself.


## 6.3 Where Disagreements Actually Live


Here's a skill the two-step diagnosis gives you that's worth its weight in gold: the ability to locate exactly WHERE a disagreement lives.


Think of every argument you've ever had. Every argument, ever, can go wrong in three places:


1. **The structure is broken** (invalid).
2. **A premise is false** (or at least, not actually true).
3. **Nobody disagrees about any of that, but they disagree about a value** or about something that isn't a factual claim at all (we'll handle this in Chapter 22 — it's a real category and matters).


When you're stuck in an argument and don't know what's happening, run the diagnosis. Ask: "Do we disagree about the VALIDITY of the argument, or about the TRUTH of some premise, or about something else?"


- If you both accept the structure but one of you thinks a premise is false — you now know the disagreement is about that specific premise. Go argue about that premise, not about the conclusion.
- If you both accept the premises but one of you thinks the argument doesn't actually reach the conclusion — you disagree about validity. That's a structural argument. It's often resolved by finding a hidden premise someone is smuggling in.
- If you accept structure AND premises and still disagree — you're probably not disagreeing about logic at all. You're disagreeing about values, or about the weight of different considerations, or about what to actually DO given the facts. That's Chapter 22 material.


**This is the single most practically useful result of Part II.** Most disagreements muddle all three things together. Learning to separate them is how stuck arguments get unstuck.


## 6.4 A Worked Example — The Homework Debate, Kay-and-Sam-Style


Let me walk through a fuller example of using the two-step diagnosis on an argument.


> **Argument:** "We should cancel homework. Homework takes away from family time. Family time is the most important part of a child's day. Therefore, homework should be cancelled."


**Step 1: Validity.**


Stated premises: (P1) Homework takes away from family time. (P2) Family time is the most important part of a child's day.


Hidden premise lurking here: something like "if something takes away from the most important part of a child's day, it should be cancelled."


Conclusion: Homework should be cancelled.


Validity check: if all three premises (stated and hidden) were true, would the conclusion follow? If homework takes from family time (P1), family time is the most important thing (P2), and anything that takes from the most important thing should be cancelled (hidden), then yes, homework should be cancelled. Valid (given the hidden premise).


**Step 2: Premise truth.**


- P1 (homework takes from family time): true-ish, depending on the amount. A 15-minute worksheet doesn't. A two-hour project might.
- P2 (family time is the most important part of a child's day): highly contested. Reasonable people disagree — some would say sleep is the most important, some would say learning, some would say play, some would say family. Hard to defend as stated.
- Hidden premise ("anything that takes from the most important thing should be cancelled"): very strong, probably too strong. Even if family time were the most important thing, homework might still be worth the trade for a small amount of time, if the educational benefit is big enough.


**Verdict:** The argument is valid-ish (given the hidden premise) but not sound. P2 is contestable and the hidden premise is too strong.


**Where the disagreement lives:** Not in the validity. Someone who opposed this argument wouldn't say "your reasoning is broken." They'd say "your second premise (family time is the most important) is oversimplified" and "your hidden premise (cancel anything that takes from family time) is far too strong." That's a much more productive place to argue than "homework should/shouldn't be cancelled."


See the move? Instead of arguing about the CONCLUSION (which is where most people argue), we've pushed the disagreement down into the PREMISES. That's where it actually lives.


## 6.5 Sound Arguments in Math and in Life


In mathematics, sound arguments are everywhere. Every proof you've ever seen, if it's done right, is sound. "All even numbers are divisible by 2. 14 is an even number. Therefore, 14 is divisible by 2." That's valid (perfect structure) and has true premises (definitions of "even" and "divisible"). So it's sound, and the conclusion is certain.


In mathematical reasoning, we get soundness a lot, because mathematical premises are usually definitions or axioms that are true by construction. Nobody argues about whether 2+2=4. The premises are locked down.


In everyday life, sound arguments are rarer. Not because good reasoning is rare — it isn't — but because real-world premises are often less certain than mathematical premises. "All students who use AI learn less" — is that true? We don't actually know. Maybe some do, maybe some don't. "Teens need 9 hours of sleep" — a reasonable approximation, but probably not literally true of every teen. Real-world premises are typically probabilistic, approximate, or contested.


This is not a flaw. This is just the nature of arguing about the actual world. The solution isn't to pretend we have certainty we don't have. The solution is: (1) get the structure right, (2) acknowledge the uncertainty in the premises, and (3) express conclusions with appropriate tentativeness. We'll expand on this in Chapter 8 when we introduce **inductive reasoning**, which is how we handle arguments where the conclusion is probable rather than certain.


For now, the key takeaway is: when you encounter a sound-in-the-strict-sense argument, that's a fantastic thing — the conclusion is basically locked in. When you encounter arguments where the premises are uncertain, you're in the normal case — and your job is to evaluate the arguments anyway, using the same two-step diagnosis, noting which premises you're less sure about.


## 6.6 The Decision to Accept an Argument


Once you've run the two-step diagnosis, you have enough information to decide whether to accept the argument. Here's the decision flow:


- **Invalid?** Reject. The argument doesn't establish anything, regardless of whether the conclusion is true for other reasons.
- **Valid, but at least one premise is false?** Reject. The argument's starting points don't match reality, so the conclusion isn't actually proven.
- **Valid, all premises true (as best we can tell)?** Accept the conclusion. This is a sound argument (or very close to one in ordinary life). The conclusion follows.
- **Valid, premises are probably true but not certain?** Accept the conclusion with appropriate hedging. "Probably true" premises yield "probably true" conclusions. That's fine — most real arguments live here.
- **Unsure about validity?** Rerun the counter-example test more carefully. If still unsure, consider what hidden premises might be missing. Sometimes a seemingly-invalid argument is actually valid with a hidden premise the speaker didn't state.


The goal of this whole process is not to win. It's to reach the most accurate belief about the conclusion that the evidence supports. Sometimes that means accepting a claim you weren't sure about. Sometimes it means rejecting a claim you previously held. Both are okay. Both are what arguing well is for.


## 6.7 Argument Detective — Case #3


It's been two chapters since our last Detective case, so here's another — this time, a **valid but unsound** argument.


> **The Case:** Here is a claim you might hear at a school assembly:


> "Every student who is serious about their education shows up to every class. Maria was absent on Friday. Therefore, Maria is not serious about her education."


**Your task:** Diagnose what's going on. Is it valid? Is it sound? If not, why not?


**Worked Analysis:**


**Step 1: Validity.**


- P1: Every student who is serious about their education shows up to every class.
- P2: Maria was absent on Friday.
- Conclusion: Maria is not serious about her education.


Apply the counter-example test: could both premises be true and the conclusion false? If P1 is strictly true — every serious student shows up to every class — and Maria missed a class, then Maria must fall outside the "serious" category. Conclusion follows. **Valid.**


**Step 2: Soundness.**


- P2: Probably true — we're told Maria was absent.
- P1: **Highly questionable.** Does "every serious student shows up to every class" hold up? What if a serious student is sick? Has a family emergency? Has a medical appointment? Gets stuck in transportation? The premise implies that any absence, for any reason, disqualifies you from being "serious." That's clearly too strong.


**Verdict: Valid, but NOT sound.** The argument's logic is clean — but it rests on an overblown premise ("any absence means lack of seriousness") that almost no one would accept on inspection.


**Why this matters:** If someone gave you this argument, the right response is NOT "I disagree with the conclusion" (that's arguing against the wrong thing). The right response is: "I accept your logic — but I don't accept Premise 1. Being absent once doesn't mean you're not serious; serious students are sometimes sick or have emergencies." You've located the disagreement at the right level, and now it can be addressed productively.


**Lesson:** Valid-but-unsound arguments are common in everyday life. Spotting them — and finding the false premise that makes them fail — is often the key move in untangling bad reasoning.


## 6.8 Kay and Sam


Kay and Sam are now circling a precise question. They've stopped fighting. They've stopped asserting. They've worked out what their stated and hidden premises are. Now they're running soundness checks on each other.


> **Kay:** "Okay, your argument, cleaned up, is something like: (P1) The goal of homework is to learn. (P2) AI helps students learn. (Hidden) When a tool helps you learn, you should be allowed to use it. Therefore, students should be allowed to use AI for homework."
> **Sam:** "Yeah, that's fair."
> **Kay:** "I think it's valid — if all three premises were true, the conclusion would follow. So I can't object on structure."
> **Sam:** "So that's step one checked."
> **Kay:** "Step two — let's check truth. P1: the goal of homework is to learn. I actually agree with that. P2: AI helps students learn. That's partly true, partly false — sometimes AI genuinely helps, sometimes students offload the thinking. So P2 is TRUE-ISH, not clearly true. And the hidden premise: 'when a tool helps you learn, you should be allowed to use it.' That's where I push back. I'd add: 'even if a tool helps you learn, if using it skips the part of the task that PRODUCES the learning, it defeats its own purpose.' So I don't fully accept the hidden premise as stated."
> **Sam:** "So you're saying my argument is valid, but Premise 2 is weaker than I made it sound, and the hidden premise needs qualification."
> **Kay:** "Right."
> **Sam:** "Fair enough. Let me do yours now. Your argument is: (P1) Students learn to write by writing. (P2) Using AI means the student didn't write the words. Therefore, using AI means the student didn't learn."
> **Kay:** "Yeah."
> **Sam:** "Hmm. P1 is true — writing is a learned skill developed by doing it. P2 is true in a narrow sense: if the AI produced the exact words, the student didn't produce them. But P2 hides something: there are lots of ways to 'use AI' — prompting, editing, asking for feedback. Only some of those skip the actual writing. So your argument treats 'use AI' as if it were a single thing. I'd say your Premise 2 is TRUE for some uses of AI and FALSE for others."
> **Kay:** "Touché. I was smuggling 'use AI' as if it had one meaning."
> **Sam:** "So neither of us has a sound argument yet. But we know exactly where the weak spots are."
> **Kay:** "That's… really different from arguing."
> **Sam:** "This is arguing."


Notice what's happening. Neither Kay nor Sam has changed their mind about the main question. But they've each located the weak point of their argument — not by being attacked, but by running the two-step diagnosis honestly. This is the opposite of the fight they started with in Chapter 1. They are using soundness checking as a collaborative tool.


## 6.9 Claim in the Wild


> **Political bumper sticker:** *"If you love this country, you should vote for Candidate X."*


- **Question:** Reconstruct the argument. Is it sound?
- **Worked answer:** Implied argument:

P1 (stated): You love this country.
- Hidden premise: "Loving this country requires voting for Candidate X."
- Conclusion: You should vote for Candidate X.


**Validity?** If you love the country AND loving it requires voting for Candidate X, then you should vote for Candidate X. Valid — given the hidden premise.


**Sound?** The hidden premise — "loving this country requires voting for Candidate X" — is extraordinarily strong. It implies that any person who votes for someone else doesn't love the country. That's a big claim. It requires ignoring the fact that reasonable people who love their country disagree about which candidate would best serve it. The hidden premise is almost certainly false as stated.


**Verdict:** Valid, not sound. The argument relies on a hidden premise that equates loyalty with a specific political choice. Unpacking the hidden premise is the whole analysis — once you see it, you can see why the argument shouldn't move a thoughtful person. This is the diagnosis tool working: we've located the problem NOT in the reasoning structure (which is fine) but in the hidden premise that the reasoning relies on.


## 6.10 Anatomy Update


**Argument Anatomy Diagram — added this chapter:**


- ✅ **Soundness Check:** "Are all premises (stated and hidden) actually true?"


Combined with Chapter 5, we now have the two-step diagnosis:


1. **Validity Check** — does the conclusion follow from the premises?
2. **Soundness Check** — are the premises actually true?


An argument passes both → it's sound → accept the conclusion.
Any step fails → the argument is either invalid or unsound, and we can name exactly what the problem is.


Full diagram so far:


- 🚪 Gate 1: Argument or fight?
- 🚪 Gate 2: Argument or assertion?
- 📦 Conclusion
- 📦 Premises
- ⟦ Hidden Premise ⟧
- ➡ The connection
- ✅ Validity Check
- ✅ **Soundness Check** (this chapter)


Chapter 7 introduces the first of three main reasoning styles — **deductive reasoning** — where valid + sound gives you *certain* conclusions.


## 6.11 Quick Reference Card — Soundness


> A pocket card you can flip back to any time you need it.


**The core definition:**


> An argument is **sound** if and only if it is BOTH:


> 1. **Valid** (Chapter 5) — the conclusion follows from the premises, AND
2. **All premises are true.**


If both hold, the conclusion is *guaranteed* to be true.


**The two-step diagnosis — run in order:**


**Step 1 — Check validity.**
Ask: "If all the premises were true, would the conclusion have to be true?"


- If NO → the argument is invalid. STOP. It cannot be sound. The flaw is in the structure.
- If YES → proceed to Step 2.


**Step 2 — Check each premise for truth.**
For every stated premise, *and every hidden premise* (Chapter 3), ask: "Is this actually true?"


- If any premise is false → the argument is not sound. STOP. The structure is fine, but a starting point is wrong.
- If all premises are true AND the argument was valid → the argument is **sound**.


**Three useful phrases:**


- *"I accept your logic, but I don't accept Premise 1."* → You found an unsound argument with a valid structure.
- *"Your premises are all true, but the conclusion doesn't follow."* → You found an invalid argument.
- *"I accept both your logic and your premises."* → You've accepted a sound argument. Its conclusion is now yours.


**What this lets you do:**


- Locate where a disagreement actually lives. Most real disagreements are about a specific premise, not the whole argument.
- Accept an argument's logic without committing to its conclusion (if you contest a premise).
- Notice when an argument is true by coincidence but not by reasoning (invalid arguments can reach true conclusions).


---


## 6.12 Exercises


### Concept Check


**Q1.** In your own words, what does it mean for an argument to be **sound**?


Hint
Soundness has exactly two ingredients.


**Answer:** An argument is sound if and only if (1) it is valid — the conclusion really follows from the premises — AND (2) all of its premises are actually true. Sound arguments guarantee their conclusions: because the logic works and the inputs are correct, the output has to be correct. That's what you're aiming for when you argue carefully about something that matters.


**Q2.** Can a sound argument have a false conclusion?


Hint
Write out the definition of sound and work through what it implies.


**Answer:** No. By definition, a sound argument is valid AND has all true premises. Validity means "if premises are true, the conclusion must be true." Combined with "premises are actually true," the conclusion has to be true. If a conclusion is false, the argument is not sound — either its structure is broken or at least one premise is false (or both).


**Q3.** Can a valid argument be unsound?


Hint
Validity is one test; what else does soundness require?


**Answer:** Yes — very easily. Validity is just the first test (is the structure logical?). To be sound, an argument also needs true premises. A valid argument with even one false premise is unsound. Example: "All birds can fly; penguins are birds; therefore penguins can fly" — valid, but the first premise is false, so the argument is unsound.


**Q4.** Describe the two-step diagnosis for evaluating an argument.


Hint
Order matters. What do you check first?


**Answer:**


- **Step 1: Check validity** using the counter-example test — could the premises all be true while the conclusion is false? If yes, invalid, stop here.
- **Step 2: Check whether each premise (stated and hidden) is actually true.** If any premise is false, the argument isn't sound.


If it passes both, the argument is sound and you can accept the conclusion. If it fails either, you've located the specific problem.


### Application Problems


**Q5.** For each argument below, run the two-step diagnosis (validity, then premise truth) and decide whether it's sound.


- (a) All insects have six legs. Ants are insects. Therefore, ants have six legs.
- (b) All insects are larger than elephants. Ants are insects. Therefore, ants are larger than elephants.
- (c) Anyone who gets good grades is a genius. Sam got all A's. Therefore, Sam is a genius.
- (d) If it rained last night, the driveway would be wet. The driveway is wet. Therefore, it rained last night.


Hint
Apply validity first. Only if valid, check the premises.


**Answer:**


- (a) **Valid** (classic "all X are Y; Z is X; therefore Z is Y"). **Premises true** (ants really are insects, insects really have six legs). **Sound.** Conclusion is true.
- (b) **Valid** (same structure). **Premises true?** First premise is false (insects are much smaller than elephants). **Not sound.** Structure works, but the argument has a false starting point.
- (c) **Valid** (same structure, treating "genius" as the "Y"). **Premises true?** First premise ("anyone who gets good grades is a genius") is false — some people get good grades through hard work, tutoring, a match between their mind and the test, etc., without being geniuses. **Not sound.** Sam might be a genius, but this argument doesn't establish it.
- (d) **Invalid** — counter-example: someone watered the driveway with a hose. Classic "affirming the consequent" error. Since it's invalid, it can't be sound. (Stop at step 1.)


**Q6.** A friend argues: "If you don't vote, you can't complain about the government. You didn't vote last election. Therefore, you can't complain about the government."


Run the two-step diagnosis.


Hint
Think about the conditional carefully, and think about whether the first premise is actually true as stated.


**Answer:**
**Validity:** If "not voting implies you can't complain" is true, and "you didn't vote" is true, then you can't complain. That matches the valid form "If P then Q; P; therefore Q" (modus ponens — we'll meet it formally in Chapter 7). Valid.


**Premise truth:** Is it true that if you don't vote, you can't complain? This is a strong claim. People have lots of reasons not to vote — they might not be eligible, they might have been unable to get to the polls, they might have found both candidates unacceptable. Many of those people retain a legitimate right to criticize government policy. So the first premise is at least contestable, possibly false.


**Verdict:** Valid but probably not sound. A useful response would be: "I accept your structure — IF that first premise were true, your conclusion would follow. But I don't accept the premise. Let me explain why: [reasons]." Now the disagreement has been located precisely.


**Q7.** A thorough argument:


> "Students who sleep fewer than 6 hours a night perform worse academically. Our school starts at 7:30 AM, which forces many students to wake up at 6:00 AM or earlier. Students who wake that early rarely get enough sleep. Therefore, our school's start time is causing lower academic performance."


Run the two-step diagnosis. You'll have to reconstruct hidden premises.


Hint
There's a chain of claims here. Look for where each step assumes something extra.


**Answer:**
Stated premises:


- P1: Students who sleep fewer than 6 hours perform worse academically.
- P2: Our school starts at 7:30 AM, which forces many students to wake up at 6:00 AM or earlier.
- P3: Students who wake that early rarely get enough sleep.


Conclusion: Our school's start time is causing lower academic performance.


Hidden premise: "What causes students to sleep fewer hours (a school-start-driven early wake-up) is therefore what causes the lower academic performance" (the jump from "associated with" to "causes").


**Validity:** Let's ask: if all those premises (and the hidden premise) were true, would the conclusion follow? The premises chain together: early start → early wake-up → less sleep → worse performance → therefore start time causes performance drop. With the hidden premise doing the causal work, the chain is logically tight. Valid.


**Premise truth:**


- P1: Generally well-supported — research on sleep and cognition does show this pattern.
- P2: Depends on specifics of the school. Probably true.
- P3: Probably true on average (sleep deficit at 6 AM wake-up is common).
- Hidden premise: this is where the rubber meets the road. "Less sleep causes worse performance" has strong support. "Early start time is one of the causes of reduced sleep" is plausible but not the only cause (some students sleep less because of phones, streaming, or other demands). So the hidden premise — that school start time is THE cause rather than A contributing factor — might be overstated.


**Verdict:** Valid; premises mostly true but the causal claim in the hidden premise is probably too strong. The argument is approximately sound — it would be more accurate to conclude "school start time is likely a contributing factor to reduced academic performance." Refining the conclusion to match what the premises really support is a sign of good reasoning.


**Q8.** Construct a sound argument of your own. Then construct an unsound argument that has the same form (same structure) but a false premise.


Hint
Pick a simple structure, then swap one premise for a false version.


**Answer:** Sample answer.


*Sound:* "All squares have four sides. A chessboard square is a square. Therefore, a chessboard square has four sides." Structure is valid; both premises true; conclusion true.


*Unsound (same form, false premise):* "All squares have seven sides. A chessboard square is a square. Therefore, a chessboard square has seven sides." Structure is valid (same form); premise 1 is false; conclusion is false. The form works; the input is wrong.


### Think Deeper


**Q9.** Why do you think the book teaches **valid vs. sound** as two separate concepts? Couldn't we just teach "sound" and be done with it?


Hint
Think about what the validity check does alone, independent of whether the premises are true.


**Discussion:** Validity by itself is tremendously useful. It lets you evaluate the structure of an argument independent of whether you believe the premises — which is helpful when (a) you haven't yet checked the premises and want to know if the reasoning is even worth engaging with, (b) the premises are contested and you want to focus the disagreement in the right place, or (c) you want to understand the LOGIC of a position without committing to its facts.


Also: distinguishing validity from soundness is exactly what makes the two-step diagnosis possible. If we only had "sound," we'd lump together "the structure is broken" and "a premise is false," and we'd lose the ability to diagnose where an argument went wrong. The separation gives us power. You can say: "I accept your argument's validity but question Premise 2" — a precise, productive move that wouldn't be possible if "sound" were the only word we had.


Finally, in philosophy, math, and science, we frequently use valid-but-not-necessarily-sound arguments as thought experiments. "Suppose, for the sake of argument, that X were true. Would it follow that Y?" That's a validity question, irrespective of whether X actually is true. Being able to run that kind of "what if" reasoning is a separate skill from checking whether the premises are actually true — and it's why the two concepts are pulled apart.


**Q10.** Imagine you disagree with someone about a conclusion. You run the two-step diagnosis together, and discover that you both accept the validity of each other's arguments AND you agree on the truth of all the premises. But you still disagree about the conclusion. What's going on?


Hint
Look at the end of Section 6.3.


**Discussion:** Then you're not actually disagreeing about the logic of the argument — you're disagreeing about something else. Possibilities include:


1. **A hidden premise you haven't uncovered yet.** One of you is quietly assuming a general rule the other doesn't accept, and neither of you has stated it. Run the "what else has to be true?" test from Chapter 3.
2. **Different weights on different considerations.** Maybe you agree on all the facts but you weigh them differently — one of you thinks safety outweighs convenience, the other thinks the opposite. This is a **values difference**, not a reasoning difference.
3. **Different interpretations of what the premises mean.** Words like "safe," "fair," or "worth it" can be interpreted differently. When you both said you accepted the premise, you may have been accepting subtly different versions of it.
4. **It might not actually be an argumentative disagreement at all.** You might just have different tastes, or different priorities, or different values — and argument may not be the right tool (see Chapter 22).


The point is: when a disagreement survives both validity AND premise-truth agreement, you've discovered that the disagreement isn't about reasoning. That's valuable information. It tells you that more logical work isn't going to resolve this, and that the honest next step is to surface what's actually different — values, priorities, interpretations, or life experiences.


---


## Chapter Summary


An argument is **sound** if it is both valid AND has all true premises. Sound arguments guarantee their conclusions — that's what we really want when we're trying to establish a claim.


The **two-step diagnosis** is the practical tool: first check validity, then check whether the premises are actually true. An argument that fails either step is not sound, and you've located exactly where the problem is.


When people disagree about an argument, the disagreement almost always lives in one of three places: (1) the structure is invalid, (2) a premise is false, or (3) all of the above is fine but the disagreement is really about values or interpretation. Running the two-step diagnosis tells you which one. That's a huge upgrade over arguing about conclusions without knowing where the real trouble is.


In math, we routinely get sound arguments. In everyday life, premises are often uncertain — so we deal with arguments whose conclusions are probable rather than certain. That's normal; we'll develop tools for that in **Chapter 8** (inductive reasoning).


Looking back at **Chapter 5**: we learned that validity alone isn't enough. Here we added premise-truth, completing the picture. Looking ahead: the next three chapters break out the three main styles of reasoning — **deductive** (Chapter 7), where valid + true premises gives certainty; **inductive** (Chapter 8), where strong evidence gives probability; and **abductive** (Chapter 9), where we reason to the best explanation. Each style uses validity and truth in slightly different ways, and together they cover essentially all of everyday reasoning.

© Socratopia — socratopia.app← PreviousValidity — When the Structure Is RightNext →Deductive Reasoning — From General to Certain•*Next time a disagreement gets stuck, try running the two-step diagnosis on it — first check validity, then check premises. Want to bet on which step the real trouble turns up at?

Download FreeSocratopia · No reading required · No language barrier