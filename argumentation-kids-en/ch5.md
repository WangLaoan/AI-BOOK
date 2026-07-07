# Chapter 5: Validity — When the Structure Is Right


Here is a little argument. Read it and see what you think:


> All fish can fly.
> My pet goldfish Bubbles is a fish.
> Therefore, Bubbles can fly.


Is this a good argument?


You probably answered "no." But I want you to think about *why* you said no. Take a second.


Almost everyone, when asked why this argument is bad, says something like: "Because fish can't fly!" That is true — fish really can't fly. But listen carefully to what I'm about to ask you:


**Is the problem with this argument that it reasons badly, or that it starts from something false?**


Think. Suppose, just for a moment, that the first sentence were actually true. Suppose that somehow, in this universe or in a strange possible universe, all fish really could fly. Would Bubbles be able to fly?


Yes. She would absolutely be able to fly. If all fish could fly, and Bubbles is a fish, then Bubbles can fly. That part is iron-clad.


So the argument isn't broken because its **reasoning** is broken. Its reasoning is actually perfect. It's broken because its **first premise is false**.


This is a distinction — the distinction — that most people spend their whole lives confusing. The distinction between **"the logic is bad"** and **"a premise is false."** Those are two totally different problems. They're diagnosed differently, they're fixed differently, and they matter differently. Once you can see the difference, a whole lot of what looks like chaos in everyday argument suddenly looks organized.


This chapter is about the first kind of problem only — **the logic itself**. Whether the reasoning, considered on its own, actually works. Whether the conclusion really follows from the premises. This property has a name. It's called **validity**.


And learning to see validity — separately from whether anything the argument says is actually true — is the single most important skill in this whole book.


## 5.1 Validity: The Definition


### Definition: Validity


An argument is **valid** if and only if: IF all the premises were true, the conclusion would HAVE TO be true.


Or, said differently: an argument is valid if there is no way for the premises to be true while the conclusion is false.


In plain language: validity is about the *connection* between the premises and the conclusion, not about whether any of them is actually true. You're asking: does the shape of the reasoning work? Is there a gap the conclusion could escape through?


Notice the weird phrasing. "IF the premises were true." Validity asks a conditional, what-if question. It doesn't care whether the premises are actually true. It just asks: *assuming* they were, would the conclusion have to follow?


Let's watch this in action.


## 5.2 Four Little Examples That Break People's Brains


I'm going to show you four arguments. All of them are valid or invalid, and all of them have true or false premises and conclusions. I want you to see that these two properties — validity and truth — are genuinely independent. They can combine in every possible way.


### Example A: Valid, all true


> All dogs are mammals.
> My neighbor's pet Rosie is a dog.
> Therefore, Rosie is a mammal.


Premises: both true. Conclusion: true. Logical structure: If we grant that all dogs are mammals, and that Rosie is one of the dogs, then Rosie has to be a mammal. The conclusion follows.


Verdict: **valid**, all premises true, conclusion true. The argument is both logically correct AND right about the world. This is the gold standard.


### Example B: Valid, but a premise is false, and the conclusion is false


> All birds can fly.
> Penguins are birds.
> Therefore, penguins can fly.


Premises: the first is false (penguins, ostriches, and kiwis can't fly). The second is true. Conclusion: false.


But watch what happens when we ask about validity: *IF* it were true that all birds could fly, *AND* penguins were birds, then would penguins have to fly? Yes. The logic works. The argument is a clean application of the form "all X are Y; Z is an X; therefore Z is Y."


Verdict: **valid**, but a premise is false, so the conclusion is false. The reasoning works perfectly; the starting point is wrong.


**This is the one that breaks people's brains.** An argument can have everything logically right about it and still be wrong — because validity is about logic, not truth.


### Example C: Valid, a premise is false, but the conclusion happens to be true


> All animals with four legs are dogs.
> A cat has four legs.
> Therefore, a cat is a dog.


Premises: the first is wildly false (horses, cows, tables — lots of things have four legs and aren't dogs). The second is true. Conclusion: false.


Hmm — but I said this example would have a true conclusion. Let me rewrite it:


> All animals with four legs are dogs.
> A cat has four legs.
> Therefore, a cat has four legs.


Wait, but that conclusion is just a copy of the premise. Let me try a better example.


> All creatures with hearts are elephants.
> A human has a heart.
> Therefore, a human is an elephant.


Humans are not elephants, so the conclusion is false. Let me try once more with a case where the premise is false but the conclusion is true by sheer coincidence:


> All fish live in the ocean.
> Tuna are fish.
> Therefore, tuna live in the ocean.


First premise is false (goldfish live in freshwater). Second premise is true. Conclusion happens to be true (tuna do live in the ocean, even though the reasoning to get there went through a false premise). Is the argument valid? *If* all fish lived in the ocean, and tuna were fish, they'd have to live in the ocean. Yes, valid.


Verdict: **valid**, a premise is false, but the conclusion happens to be true. The argument is still not a proof — you got the right answer for the wrong reason.


### Example D: Invalid, all premises true, conclusion true


> Dogs have fur.
> Cats have fur.
> Therefore, dogs are cats.


Premises: both true. Conclusion: false. So this one doesn't hit the weird case yet. Let me try again:


> Dogs have fur.
> Cats have fur.
> Therefore, cats have fur.


Premises: both true. Conclusion: true. But the reasoning is broken — the conclusion is just one of the premises, repeated. The argument adds nothing; it's circular. And even without circularity, notice: the conclusion "cats have fur" doesn't actually follow from "dogs have fur." The "dogs have fur" premise is irrelevant. This is invalid reasoning.


Verdict: **invalid**, all premises true, conclusion true. The premises are true, the conclusion is true, but the conclusion doesn't follow from the premises. It just happens to be true on its own. If you were to accept this argument as establishing the conclusion, you'd be fooling yourself.


A cleaner version:


> Everyone in my class likes pizza.
> My best friend likes pizza.
> Therefore, my best friend is in my class.


Premises: suppose both are true. Conclusion: might be true (your best friend might really be in your class) or might be false (your best friend might be in a different class and just happens to also like pizza). Even if the conclusion is true, it doesn't FOLLOW from the premises — lots of people who aren't in your class like pizza too. Invalid.


## 5.3 The Counter-Example Test


Here's a practical tool for checking validity. Ask:


**Can I imagine a situation where all the premises are true but the conclusion is false?**


If yes, the argument is **invalid**.
If no, the argument is **valid**.


Let's try the test on our last example:


> Everyone in my class likes pizza.
> My best friend likes pizza.
> Therefore, my best friend is in my class.


Can I imagine a situation where both premises are true and the conclusion is false? Sure — imagine my best friend is in a different class, but likes pizza (which lots of people do). Both premises are true, conclusion is false. The argument is invalid.


Now try the test on the fish-Bubbles argument:


> All fish can fly.
> Bubbles is a fish.
> Therefore, Bubbles can fly.


Can I imagine a situation where both premises are true and the conclusion is false? Let me try. Suppose all fish really can fly. Suppose Bubbles is a fish. Is there any way Bubbles is NOT in the category of fish, and therefore doesn't fly? No — by the second premise, she's a fish, and by the first, all fish fly. The conclusion is locked in. The argument is valid.


The counter-example test is simple, but it's powerful. Any time you're not sure whether an argument is valid, ask: "Could I imagine a world where the premises are true and the conclusion is false?" If you can imagine even one such world, it's invalid. If you genuinely can't imagine any, it's valid.


## 5.4 Form vs. Content


Here's an important lesson hiding in all of this. The validity of an argument depends on its **form**, not its **content**.


What does that mean?


Compare these two arguments:


> All dogs are mammals. Rosie is a dog. Therefore, Rosie is a mammal.
> All books are green. The Bible is a book. Therefore, the Bible is green.


They have the same form:


- All X are Y.
- Z is an X.
- Therefore, Z is Y.


Both are valid, because the form is valid. It doesn't matter that in the first, X is "dogs," and in the second, X is "books." The form is the same. If you plug in true things for X and Y, you get a true conclusion. If you plug in false things for X (like "all books are green"), the logic still works — you just won't end up with a true conclusion.


This is why logicians sometimes use letters like P and Q to talk about arguments — they're trying to focus on the form alone. We don't need to use letters in this book; but it's useful to know that whenever you see a pattern of reasoning, you can mentally replace the specific words with X, Y, Z to check whether the FORM is valid, separate from whether the CONTENT is true.


Some forms are valid — they always work, no matter what you plug in. Some forms are invalid — they don't work, no matter what you plug in. We'll meet a couple of the most famous valid forms in Chapter 7.


### Common Misconception


Many people think "valid" and "true" mean the same thing. They don't. In everyday life, "that's a valid point" usually means "that's a true or reasonable point." But in logic — the technical sense we're using in this book — **valid** is a property of the *structure* of an argument, and is completely separate from whether the premises are true. An argument can be valid and start from nonsense. An argument can be invalid even though its premises and conclusion happen to be true. Don't trust the everyday use of "valid" — use the technical meaning we're building here.


## 5.5 Why Validity Alone Is Not Enough


At this point you might reasonably wonder: "Okay, so an argument can be valid with false premises. Great. Why do I care about validity then?"


Good question. The answer is: validity alone is not enough — and the next chapter will add a second test (truth of premises) that completes the picture. But validity is the FIRST test, and it's the one most people skip.


Here's why it matters, even alone:


**Reason 1: If an argument isn't valid, it isn't doing anything at all.** An invalid argument, even with true premises and a true conclusion, doesn't actually *establish* anything — it's just words that happen to line up. To know whether an argument has any force, you have to check its structure first.


**Reason 2: Validity is universal and clean.** You can check validity without knowing whether the premises are true. That's often convenient — sometimes in an argument, we're not sure what's true, but we want to know whether IF everyone agreed on the premises, the reasoning would follow. That's a validity check.


**Reason 3: Invalidity is usually the most common problem.** When you examine everyday arguments carefully, you find that a lot of them are invalid — the conclusion just doesn't follow from the stated premises. Learning to catch invalidity is catching a whole class of reasoning errors that most people never notice.


## 5.6 Doing the Validity Check on Real Arguments


Let's practice on arguments we haven't preselected as textbook examples.


### Practice 1


> "Every time I've eaten peanuts, I've broken out in hives. Therefore, I'm allergic to peanuts."


Stated premises:


- Every time I've eaten peanuts, I've broken out in hives.


Hidden premise: "If eating a food always causes hives, I'm allergic to that food."


Conclusion: I'm allergic to peanuts.


Valid? Let's ask: could the premises (stated and hidden) be true while the conclusion is false? If it's true that every time I've eaten peanuts I break out in hives, and it's true that "always causing hives = allergic," then I'm allergic. Pretty tight.


But wait — "every time I've eaten peanuts" might be a very small sample. And "hives = allergy" is a reasonable shortcut, but strictly speaking there could be another cause. So is this deductively valid? Not quite. It's inductive — strong but not iron-clad. We'll introduce inductive reasoning in Chapter 8, where the question isn't "is it valid?" but "is it strong?"


### Practice 2


> "If it's raining, the sidewalk is wet. The sidewalk is wet. Therefore, it's raining."


Stated premises:


- If it's raining, the sidewalk is wet.
- The sidewalk is wet.


Conclusion: It's raining.


Valid? Apply the counter-example test. Can I imagine a situation where both premises are true and the conclusion is false? Yes — someone just watered the garden with a hose, making the sidewalk wet, but it isn't raining. Both premises are true; the conclusion is false. **Invalid.**


This is a classic invalid form called **affirming the consequent**. "If P then Q; Q is true; therefore P" does not work, because there could be many other reasons Q is true. We'll see the valid versions of conditional reasoning (modus ponens, modus tollens) in Chapter 7.


### Practice 3


> "Nobody I know has ever been bitten by a shark. So shark attacks must be extremely rare."


Stated premise: Nobody I know has ever been bitten by a shark.
Hidden premise: "If something doesn't happen to anyone I know, it must be extremely rare."
Conclusion: Shark attacks are extremely rare.


Valid? Can I imagine the premises being true and the conclusion false? Yes — "nobody I know" is a small, specific sample. Shark attacks could still be common (relative to some baseline) in populations that include swimmers or coastal residents, even if my personal circle happens not to include anyone who's been bitten. The hidden premise is also way too strong — lots of things happen frequently to other people and not to anyone you know. **Invalid.** (It happens to reach a true conclusion — shark attacks really are rare — but the reasoning doesn't actually establish that.)


## 5.7 The Argument Anatomy Diagram — Adding the Validity Check


At this point we can add a new check to our diagram:


**Validity Check:** Does the conclusion really follow from the premises? If all the stated AND hidden premises were true, would the conclusion have to be true?


If YES → the argument is **valid**. Move on to the next check (coming in Chapter 6: are the premises actually true?).


If NO → the argument is **invalid**. There is a gap between the premises and the conclusion, and no matter how true the premises might be, the argument isn't doing its work.


Note carefully: the validity check is "if all the premises were true, would the conclusion have to be true?" It is NOT "are the premises true?" That's a separate question — and it's the question we'll tackle in the next chapter.


Some people find the validity-as-conditional idea surprising at first. It takes a few rounds of practice before it clicks. If it feels strange to evaluate reasoning without caring whether the premises are true, that's normal. Keep practicing the counter-example test. It gets easier.


### Common Misconception


Some people, after learning about validity, start using it as a dismissive label. "That argument isn't valid!" — said in the everyday sense, meaning "I don't accept it." If you're going to use the word valid in the logical sense, use it strictly. Saying "invalid" technically means "the conclusion doesn't follow from the premises" — it does NOT mean "the premises are false," and it does NOT mean "I disagree with the conclusion." Precision here matters, because conflating validity with truth is the exact confusion this chapter is trying to eliminate.


## 5.8 Kay and Sam


Kay and Sam have been reading this chapter too. They meet after school.


> **Sam:** "Okay, I've been thinking about our argument. I want to apply the validity check."
> **Kay:** "Go."
> **Sam:** "My argument was something like: 'The goal of homework is to learn. AI can help you learn. Therefore, using AI on homework is fine.' Is that valid?"
> **Kay:** "Run the counter-example test. Could both premises be true and the conclusion still be false?"
> **Sam:** *(thinks)* "Hmm. The goal of homework is to learn. AI can help me learn. But… it could still be that using AI on THIS SPECIFIC homework doesn't help me learn this specific thing. So the leap from 'AI can help you learn' to 'using AI on THIS homework is fine' has a gap."
> **Kay:** "Yeah. You need a hidden premise like 'using AI on a given homework assignment is a way of learning THAT assignment's skill.' That's a stronger claim than 'AI can help you learn in general.'"
> **Sam:** "So my argument is kind of invalid. Or valid only with that extra hidden premise, which is what I'd actually have to defend."
> **Kay:** "Yeah. Mine has a similar problem. My argument was 'students should learn to write. Using AI means they don't write. Therefore they shouldn't use AI.' But that also has a hidden premise — 'if a tool does part of a task, you don't learn the task.' That's also a strong claim. A calculator does arithmetic; we still learn math. So maybe my structure isn't as tight as I thought either."
> **Sam:** "So we're both running arguments that are — at best — valid-with-a-debatable-hidden-premise. Neither of us has a clean valid argument yet."
> **Kay:** "Right. Which means we can't even GET to the soundness argument until we fix our structures."


Kay and Sam have just done something most adults never do when they argue: they've noticed that the real disagreement is about the HIDDEN premises, and that without those premises, their surface arguments aren't even valid. This is the payoff of separating structure from truth. The disagreement now lives where it can actually be addressed.


## 5.9 Claim in the Wild


> **Headline from a news site:** *"New Study: People Who Eat Breakfast Are More Successful."*


- **Question:** What would be the typical implied argument from this headline? Is it valid?
- **Worked answer:** The implied argument is something like:

Premise 1: People who eat breakfast are more successful.
- Hidden premise: "Eating breakfast *causes* greater success" (the jump from correlation to causation).
- Conclusion: You should eat breakfast (to be more successful).


Apply the counter-example test. Can the premises be true and the conclusion false? Sure — suppose successful people eat breakfast because they have more stable morning routines, and the cause of their success is actually the stable routines (or having enough money for breakfast in the first place), not the eating itself. In that world, the correlation in Premise 1 is true, but eating breakfast doesn't actually cause success. The conclusion doesn't follow.


The argument is **invalid** — specifically, it assumes "correlation = causation," which is a classic reasoning error we'll revisit in Chapter 11. Even if you love breakfast and even if the correlation is real, the REASONING from correlation to causation is broken. Headlines like this rely on the reader not checking validity.


## 5.10 Anatomy Update


**Argument Anatomy Diagram — added this chapter:**


- ✅ **Validity Check:** "If all premises (stated and hidden) were true, would the conclusion have to be true?"


Full diagram so far:


- 🚪 Gate 1: Is this an argument or a fight?
- 🚪 Gate 2: Is this an argument or just an assertion?
- 📦 Conclusion
- 📦 Premises (stated)
- ⟦ Hidden Premise ⟧
- ➡ The connection arrow
- ✅ **Validity Check** (this chapter)


Next chapter we add the other half: once you've verified the structure is valid, you still need to check whether the premises are actually true. Together, validity + true premises gives you **soundness** — which is what we really want from an argument.


## 5.11 Quick Reference Card — Validity


> A pocket card you can flip back to any time you need it.


**The core question of this chapter:**


> *"If ALL the premises were true, would the conclusion HAVE to be true?"*


**How to check (the counter-example test):**


1. Assume, just for a moment, that all the premises are true.
2. Try to imagine a situation in which the conclusion is still false.
3. If you can imagine it → the argument is **invalid**.
4. If you cannot → the argument is **valid**.


**What valid does NOT mean:**


- It does NOT mean the premises are actually true.
- It does NOT mean the conclusion is actually true.
- A valid argument can start from a false premise and reach a false conclusion — and still be valid.
- An invalid argument can happen to reach a true conclusion — and still be invalid.


**The four combinations:**


| Valid? | Premises true? | What you can say |
|---|---|---|
| ✓ | ✓ | The conclusion must be true. (This is what Chapter 6 will call **sound**.) |
| ✓ | ✗ | The argument is structurally fine, but at least one premise is false — the conclusion isn't established. |
| ✗ | ✓ | The premises are true but the conclusion doesn't follow — the argument is broken. |
| ✗ | ✗ | Broken twice over. |


**Common invalid patterns to recognize:**


- **Affirming the consequent:** If P then Q; Q is true; therefore P. ✗
- **Denying the antecedent:** If P then Q; not P; therefore not Q. ✗
- **Correlation-to-causation:** A and B happen together; therefore A causes B. ✗


The validity check is the **first** of the two big tests for an argument. The second — premise truth — is in Chapter 6.


---


## 5.12 Exercises


### Concept Check


**Q1.** In your own words, what does it mean for an argument to be **valid**?


Hint
The answer should focus on the conditional — "IF the premises were true" — not on whether they actually are.


**Answer:** An argument is valid if, supposing all the premises were true, the conclusion would have to be true. Validity is about the structure of the reasoning — whether the conclusion really follows from the premises — and it's independent of whether the premises are actually true in the real world. A valid argument might start from false premises and still have a perfectly working internal logic.


**Q2.** Can an argument be valid and have false premises? Give an example.


Hint
Example B in the chapter is an example.


**Answer:** Yes. Example:


> All birds can fly. Penguins are birds. Therefore, penguins can fly.


The first premise is false (penguins can't fly). But the argument is valid: IF all birds could fly, and penguins are birds, then penguins would fly. The structure works; the starting point is wrong.


**Q3.** Can an argument be invalid and still have a true conclusion? Give an example.


Hint
Think of a case where the premises don't actually support the conclusion, even though the conclusion happens to be true.


**Answer:** Yes. Example:


> Dogs have fur. Cats have fur. Therefore, cats have fur.


The conclusion is true. Both premises are true. But the reasoning is broken: "dogs have fur" has nothing to do with whether "cats have fur." The conclusion would be true whether or not the first premise were stated. The argument isn't *establishing* anything; it's just listing facts and then re-listing one of them. Invalid reasoning, true conclusion — the argument is worthless as a proof, even though the conclusion is correct on its own.


**Q4.** What is the **counter-example test** for validity?


Hint
It's a single question you ask of any argument.


**Answer:** Ask: "Can I imagine a situation where all the premises are true but the conclusion is false?" If yes, the argument is invalid. If no — no matter how hard you try, you can't imagine the premises being true and the conclusion false at the same time — the argument is valid. The test works because validity is defined as the impossibility of premises being true while the conclusion is false. Finding a counter-example is exactly finding such a situation.


### Application Problems


**Q5.** For each of the following, classify as valid or invalid. Use the counter-example test.


- (a) All oak trees have leaves. This plant has leaves. Therefore, this plant is an oak tree.
- (b) All oak trees have leaves. This is an oak tree. Therefore, this plant has leaves.
- (c) If I practice every day, I'll get better. I got better. Therefore, I practiced every day.
- (d) If I practice every day, I'll get better. I practiced every day. Therefore, I'll get better.
- (e) All prime numbers greater than 2 are odd. 13 is a prime number greater than 2. Therefore, 13 is odd.


Hint
For each one, actively try to imagine a situation where the premises are true and the conclusion is false.


**Answer:**


- (a) **Invalid.** Counter-example: a maple tree has leaves, but it's not an oak. Premises true (both), conclusion false.
- (b) **Valid.** If all oaks have leaves and this is an oak, then this must have leaves. The conclusion necessarily follows.
- (c) **Invalid.** Counter-example: I didn't practice every day, but I got better for another reason (better sleep, watching videos, a growth spurt). Premises can be true while the conclusion is false. This is the same invalid pattern as the "raining/sidewalk" example — it's called affirming the consequent.
- (d) **Valid.** Classic modus ponens (we'll meet this name in Chapter 7). If practicing implies improvement, and I practiced, then improvement follows.
- (e) **Valid.** If all primes greater than 2 are odd, and 13 is such a prime, then 13 is odd. The form is the same as "All X are Y; Z is an X; therefore Z is Y." (Content: all premises happen to be true, and the conclusion is true. Everything about this argument is good.)


**Q6.** Here's an argument:


> "All dinosaurs were reptiles. T. rex was a dinosaur. Therefore, T. rex was a reptile."


Is it valid? Does the truth or falsity of the premises matter for the validity question?


Hint
First check validity alone. Then set aside and consider whether the premises happen to be true.


**Answer:** The argument is **valid** — it has the form "All X are Y; Z is an X; therefore Z is Y," which is valid regardless of what X, Y, Z stand for. The validity question doesn't care whether the premises are true in the real world. (Interestingly, biologists now classify dinosaurs and birds together in ways that complicate "all dinosaurs were reptiles" — but that's a truth-of-premise question, not a validity question. The reasoning structure is fine either way.) This is a good example of why the two questions (valid? true premises?) are genuinely separate. The premise might be questioned, but the reasoning is clean.


**Q7.** Construct a valid argument with a false premise that leads to a false conclusion. Then construct an invalid argument with true premises and a true conclusion.


Hint
You've seen both kinds in this chapter — try to build your own versions.


**Answer:** Sample answers:


*Valid with a false premise and false conclusion:*


> All squares have five sides. A regular shape on a chessboard is a square. Therefore, a regular shape on a chessboard has five sides.


First premise is false (squares have four sides). Conclusion is false. But the reasoning: if all squares did have five sides, and this is a square, then it would have five sides. Valid.


*Invalid with true premises and true conclusion:*


> The Earth orbits the Sun. Water boils at 100°C at sea level. Therefore, the sky looks blue from the ground.


All three sentences are true. But the conclusion doesn't follow from the premises — the two premises have nothing to do with the conclusion. It's just three unrelated true sentences lined up. Invalid reasoning, true statements.


**Q8.** Somebody argues:


> "You haven't done your chores this week. If you had done them, the kitchen would be clean. Therefore, the kitchen is not clean."


Is this argument valid? Apply the counter-example test.


Hint
Rewrite the argument with clear premises before testing. Then ask: could everything the speaker said be true, while the conclusion is still false?


**Answer:**
Premises:


- If you had done your chores, the kitchen would be clean.
- You haven't done your chores this week.
Conclusion:
- The kitchen is not clean.


Apply the counter-example test: can I imagine both premises being true and the conclusion being false?


Try: I didn't do my chores, and the kitchen would have been clean if I had — but my roommate cleaned the kitchen yesterday. Now both premises are true (you didn't do chores, AND if you had, the kitchen would be clean), and yet the conclusion is false (the kitchen is clean, thanks to the roommate).


So the argument is **invalid**. This is another classic invalid pattern, sometimes called **denying the antecedent**: "If P then Q; not P; therefore not Q." The valid form (called modus tollens) is "If P then Q; not Q; therefore not P." We'll see both in Chapter 7.


### Think Deeper


**Q9.** Why do you think "valid" and "true" get confused so often in everyday speech?


Hint
Think about what "that's a valid point" means when someone says it in conversation.


**Discussion:** Everyday English uses "valid" to mean "reasonable" or "correct" — a broad compliment. In the technical sense of logic, "valid" means something much narrower and more specific: "the conclusion follows from the premises, regardless of whether the premises are true." The everyday sense conflates two things the technical sense separates: the quality of the reasoning and the truth of the content. Because the words are the same, they slide together in most people's minds.


Another reason: for most arguments we encounter in daily life, if the reasoning is good AND the premises are true, we call it a good argument and stop there. We don't usually separate the two questions. This book is training you to separate them — because the separation is what lets you diagnose exactly what's wrong with a bad argument. "The reasoning is broken" needs one kind of fix. "A premise is false" needs another. Confusing them produces confused responses.


**Q10.** Imagine someone says to you: "Your argument is valid, but I don't think the conclusion is true." Is this possible? What are they claiming?


Hint
Which of the two tests (validity, premise truth) could they be challenging?


**Discussion:** Absolutely possible. What the person is saying is: "I agree the reasoning works — IF your premises were true, your conclusion would follow. But I don't think your premises are all true. So the argument, while logically valid, doesn't actually establish its conclusion."


This is a very sophisticated response to an argument. It's exactly the kind of response that shows the person has learned the validity/truth distinction this chapter is teaching. If you find yourself in a disagreement and you realize "actually, I accept the structure of their argument, I just don't believe one of their premises" — that's a precise, mature, productive thing to say. You've located the disagreement exactly.


The opposite is also possible and important: "Your conclusion is actually true, but I don't think your argument establishes it." Meaning: the conclusion is right, but your reasoning doesn't prove it. That's a weirder but equally valid response. It's telling the arguer: if you want to actually prove this, find better premises or a better structure — the current argument isn't doing the work even though its conclusion happens to be correct.


---


## Chapter Summary


**Validity** is a property of an argument's structure: an argument is valid if and only if the conclusion MUST be true whenever all the premises are true. Validity does not care whether the premises are actually true — only whether the conclusion follows from them.


An argument can have every combination of valid/invalid and true/false premises. The two questions — "is it valid?" and "are the premises true?" — are genuinely separate. Confusing them is the single most common source of reasoning error in everyday life.


The **counter-example test** checks validity: "Can I imagine a situation where all the premises are true but the conclusion is false?" If yes, invalid. If no, valid.


Validity is about **form**, not **content**. The same form of reasoning is valid (or invalid) no matter what subject the argument is about. That's why we can recognize invalid patterns ("affirming the consequent," "denying the antecedent") wherever they appear — the broken structure is the same broken structure regardless of the topic.


Looking back: **Chapter 2** showed us the shape of an argument (conclusion, premises, connection). **Chapter 3** added the hidden premise. **Chapter 4** showed us how to tell an argument from an assertion. This chapter added the first of the two big tests: **is the structure valid?**


Looking ahead: **Chapter 6** adds the second big test: **are the premises actually true?** An argument that passes both tests is called **sound** — and a sound argument is what we really want. **Chapters 7, 8, and 9** then break down the three main styles of reasoning — deductive, inductive, and abductive — each of which uses validity and truth differently. By the end of Part II, you'll have the most powerful diagnostic toolkit in all of argument analysis, and you'll use it for the rest of the book.

© Socratopia — socratopia.app← PreviousAsserting vs. ArguingNext →Sound Arguments — When Valid Meets True•*Once you can see validity, you've got half the diagnostic toolkit. Next chapter adds the other half — are the premises actually true? An argument that passes both tests is called "sound," and that's what we're really after.

Download FreeSocratopia · No reading required · No language barrier