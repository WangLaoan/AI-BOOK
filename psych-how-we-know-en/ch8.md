# Chapter 8: What a p-value Really Says (and the Lie Everyone Tells About It)


Imagine a man who claims he can tell, by taste alone, whether the milk or the tea was poured into the cup first. You are skeptical. So you set a trap. You prepare ten cups, in each one secretly deciding by coin flip whether milk or tea went first, and you ask him to judge each. He gets all ten right.


Now, here is the question that contains the whole of this chapter: what does "all ten right" actually tell you?


It does *not* prove he has the ability. It is possible, after all, that he has no special talent whatsoever and simply got lucky, the way you might flip ten heads in a row with a fair coin if you tried long enough. What the ten-out-of-ten result really tells you is something more roundabout, and far more useful once you grasp it: *if he were just guessing, it would be very unlikely to do this well by chance.* Getting all ten right by pure luck is about a one-in-a-thousand event. So either something very unlikely happened, or he is not, in fact, just guessing. The result doesn't prove his ability; it makes "he's just guessing" look like a poor explanation for what you saw.


That roundabout logic, "if there were nothing going on, how surprising would this result be?", is the single most important and most misunderstood idea in all of statistics. It is the engine inside the famous, dreaded, endlessly abused number called the p-value. And almost everyone, including many scientists, gets what it means exactly backwards. By the end of this chapter you will be in the minority who has it right, which is a genuinely valuable thing to be.


## 8.1 The Logic of "If Nothing Were Going On"


Every time a researcher runs a study, they face the tea-taster's problem. They observe some result, the meditation group was calmer, the two scores differed, and they must rule out the possibility that it was just luck, just the random jostling of the data. The tool for this is a particular, slightly contorted way of reasoning that you must understand from the inside, because the contortion is exactly where everyone trips.


You start by pretending, for the sake of argument, that there is *no real effect at all*. The meditation does nothing. The two groups are truly identical. This pretend scenario of "nothing going on" has a formal name, the **null hypothesis**, but you can just think of it as the "it's all just luck" scenario, the boring possibility you are trying to rule out.


### Definition: The Null Hypothesis


The **null hypothesis** is the assumption that there is no real effect, that any difference you observed in your data is due to nothing but chance.


In plain language: the null hypothesis is the "nothing is actually happening here" story, the possibility that the meditation, the drug, the power pose did precisely nothing and your result is just the random noise that any data wiggles around with. Science cannot easily prove an effect is real, but it can do something almost as good: it can show that the "nothing is happening" story is a poor fit for what was observed. The p-value is the number that measures how poor.


### Definition: The p-value


A **p-value** is the probability of getting a result at least as extreme as the one you observed, *if the null hypothesis were true*, that is, if there were really no effect and only chance at work.


Read that twice, slowly, because the order of the words is everything. In plain language, the p-value answers exactly one question: *if there were truly no effect, how often would chance alone hand me a result this striking?* For the tea-taster, the p-value is "if he were just guessing, how often would he get ten of ten?", about one in a thousand, a very small p-value, which means his result would be very surprising under the "just guessing" story. A small p-value says: *the "nothing going on" story struggles to explain what I saw.* A large p-value says: *the "nothing going on" story explains this just fine, so I've learned little.* That is the entire meaning of the number. Hold onto the exact phrasing, because the universal error is a tiny-looking rewording that reverses it.


## 8.2 The Lie Everyone Tells


Here is what almost everyone, in newsrooms, in conversations, and shamefully often in scientific papers themselves, believes a p-value means:


*"The p-value is the probability that the finding is due to chance,"* or equivalently, *"a p-value of 0.05 means there's only a 5% chance the result is a fluke / that the effect isn't real."*


This is wrong. Not subtly, technically wrong in a way only pedants care about, but wrong in a way that corrupts how people read all of science. And the reason it is wrong is worth feeling, not just memorizing, because the feeling is what protects you.


Look again at what the p-value actually assumes. It is computed *by pretending the null hypothesis is true*, by pretending there is no effect. It is the answer to "*if* there's no effect, how surprising is my data?" So it cannot also be telling you the probability that there's no effect, because it already *assumed* an answer to that very question as its starting point. You cannot use a number that begins "assuming there is no effect..." to tell you "...the probability that there is no effect." That is circular. The p-value runs in one direction, from "no effect" to "how surprising is the data." The popular misreading runs it backwards, from "the data" to "the probability of no effect," and that backwards trip is not something the p-value can make.


An analogy makes the reversal vivid. The probability that someone is dead, *given* that a shark ate them, is essentially 100%. The probability that a shark ate them, *given* that they are dead, is almost zero, the vast majority of dead people were never anywhere near a shark. "Probability of A given B" and "probability of B given A" are wildly different numbers, and swapping them is a catastrophe. The p-value is "probability of data this extreme, *given* no effect." The misreading wants it to be "probability of no effect, *given* this data." Same two ingredients, reversed, and the reversal is exactly the shark mistake.


### Common Misconception


The misconception is so important it gets the box and the chapter both. People treat a small p-value (say, 0.01) as if it meant "there's only a 1% chance this finding is wrong / a fluke / not real." It means no such thing. It means: "if there were no real effect, data this striking would turn up only about 1% of the time by chance." Whether the effect is actually real depends on much more than the p-value, crucially, on how *plausible* the effect was to begin with. Recall the tea-taster: if instead someone claimed they could predict next week's lottery numbers and got a result with a p-value of 0.01, you would *not* conclude "99% chance they're psychic." You would conclude "unlikely things happen sometimes, and a wild claim needs far more than this." A small p-value is evidence against the "pure chance" story, but it cannot, on its own, tell you the probability that the effect is real, because that also depends on how likely the effect was in the first place, which the p-value never looks at. This is precisely why a top journal could publish a p-value-blessed result suggesting people can feel the future (Chapter 12) while still being completely wrong: the statistics were "significant," but the claim was wildly implausible, and significance alone cannot rescue an implausible claim. Keep the tea-taster and the lottery-predictor side by side; the same p-value means different things depending on how crazy the claim was to start.


## 8.3 The Magic Threshold That Isn't Magic


You have surely heard that a result is "statistically significant" if the p-value is below 0.05. Where does that number come from? Is 0.05 a deep truth of the universe, a natural boundary between real and unreal?


No. It is a *convention*, a line someone drew for convenience roughly a century ago, and it stuck. There is nothing sacred about it.


### Definition: Statistical Significance


A result is called **statistically significant** when its p-value falls below a pre-chosen threshold, conventionally 0.05, meaning the result would be fairly unlikely to occur by chance alone if there were no real effect.


In plain language: "statistically significant" is a label we slap on a result when the "it's just luck" story explains it poorly enough, by an arbitrary agreed-upon standard. The crucial thing to internalize is how flimsy and binary this label is. A result with a p-value of 0.049 gets crowned "significant" and makes the paper; a result with a p-value of 0.051, essentially identical, gets nothing and may never be published at all. Nature does not contain a cliff at 0.05; the cliff is in our publishing habits. Treating "significant versus not significant" as "real versus fake" turns a smooth dial of evidence into a false on-off switch, and that false switch, as we will see, did enormous damage. It tempted researchers to chase the magic threshold by any means necessary (Chapter 11), and it tempted everyone to forget the question that actually matters, which is not "did it cross the line?" but "how big is the effect, and how plausible was it?" (Chapter 9 takes up the first half of that).


The deepest thing to carry out of this section: "statistically significant" is a far weaker and more arbitrary phrase than it sounds. It does not mean important. It does not mean large. It does not mean true. It means only that the data would be somewhat surprising if there were no effect, judged against a line we drew for convenience. When a headline trumpets a "significant" finding, you now know to hear it not as "this is real and matters" but as "this cleared a low, arbitrary bar, and the interesting questions, how big, how plausible, did it replicate, all remain open."


## 8.4 Why This Number Broke a Science


It might seem strange that one widely misunderstood number could help throw an entire field into crisis. But it did, and understanding how is the bridge from Part 3 to Part 4.


The trouble compounds from the pieces above. Because "significant" became the ticket to publication, and because the threshold was an arbitrary, gameable line, and because everyone, including scientists, half-believed the false "5% chance it's a fluke" reading, the literature filled up with "significant" results that people trusted far more than they should have. A p-value of 0.05 was treated as if it meant "95% sure this is real," when it meant nothing of the kind. Implausible findings cleared the bar and got published with the same "significant" stamp as solid ones. And, as we will see in the next chapters, when the true logic of the p-value is combined with small samples (Chapter 10) and with the freedom to massage data toward the magic threshold (Chapter 11), you get a near-perfect machine for manufacturing impressive-looking findings that are not real. The p-value did not break psychology by itself. But the worship of "significance," resting on a backwards understanding of what the number means, was the soil in which the crisis grew. You cannot understand why so many findings failed to replicate without first understanding, as you now do, what their "significance" did and did not actually establish.


## 8.5 Exercises


### Concept Check


**Q1.** A study finds that a new teaching method improved test scores with "p = 0.03." A news article translates this as: "There is only a 3% chance the teaching method doesn't really work." Restate what p = 0.03 actually means, and explain what's wrong with the article's version.


Hint
Which direction does the p-value run? What did it *assume* in order to be calculated at all?


**Answer:** What p = 0.03 actually means: *if the teaching method truly had no effect (the null hypothesis), then a result at least this striking would occur by chance alone only about 3% of the time.* The article's version, "3% chance the method doesn't really work," reverses this and is wrong. The p-value was computed *by assuming* the method has no effect, so it cannot turn around and tell you the probability that the method has no effect, that would be using a number to answer the very question it assumed as its starting point. It is the shark reversal: "probability of data this extreme given no effect" is not "probability of no effect given this data." The actual probability that the method works depends also on how plausible the method was to begin with, which the p-value never considers. The honest reading is "the 'it does nothing' story fits this data poorly", which is evidence in the method's favor, but is not "97% sure it works."


**Q2.** Why is it that the same p-value of 0.01 should leave you fairly convinced about the tea-taster's ability but almost entirely unconvinced about someone claiming to predict lottery numbers?


Hint
The p-value ignores one thing entirely: how believable the claim was before you saw any data.


**Answer:** Because the p-value measures only how surprising the data would be under "pure chance", it completely ignores how plausible the claim was to begin with, and plausibility is decisive. Tasting milk-first versus tea-first is a borderline-believable ability; tongues really can detect subtle differences, so a p = 0.01 result reasonably tips you toward "he can do it." Predicting random lottery numbers would require something like genuine precognition, which contradicts an enormous body of established knowledge, so even a p = 0.01 result should leave you thinking "unlikely flukes do happen, and an extraordinary claim needs extraordinary evidence, far more than one small p-value." Same number, opposite conclusions, because a small p-value is only *one input* to belief; the other input is prior plausibility, which the p-value never touches. This is exactly why "statistically significant" cannot mean "true," and it foreshadows how a perfectly significant result suggesting people feel the future (Chapter 12) could still be almost certainly wrong: the claim was implausible enough that significance alone couldn't carry it.


### Spot the Trap


**Q1.** A supplement company advertises: "In a clinical study, our memory pill produced statistically significant improvement (p &#x3C; 0.05)." List everything this statement does *not* tell you, even taking the p-value at face value.


Hint
"Significant" cleared a low bar. It says nothing about size, plausibility, repetition, or what was measured. Run down the toolkit.


**Answer:** Even granting the p-value entirely, the statement is nearly empty, and here's the long list of what it omits. It does not tell you *how big* the improvement was, "significant" can attach to an improvement far too small to notice in real life (Chapter 9). It does not tell you the result was *real* rather than a fluke that cleared an arbitrary 0.05 line, especially since we'll see that small samples and data-massaging can manufacture significance (Chapters 10 and 11). It does not tell you the finding *replicated*, this could be a single study, and a single study is a rumor (Chapter 1). It does not tell you what "memory improvement" was *operationalized* as, it might be a trivial lab task unrelated to real-life memory (Chapter 5). It does not tell you *who was studied* or whether they resemble you (Chapter 7). And it does not tell you who *benefits* from your believing it, here, obviously, the company selling the pill. "Statistically significant (p &#x3C; 0.05)" sounds like a guarantee and is really just "this cleared a low, arbitrary, gameable bar once", which leaves every question that actually matters wide open. The phrase is marketing wearing the costume of proof.


### Think Deeper


**Q1.** If the p-value is so widely misunderstood and so easily abused, and if "statistical significance" is just an arbitrary convention, why do scientists keep using them at all? Should the whole apparatus be thrown out, or is there something it does well that we'd miss if it were gone?


**Discussion:** This is a live and somewhat heated debate within statistics and psychology themselves, so reasonable experts genuinely disagree, and it is worth seeing why neither extreme wins. The case against is strong: the p-value is chronically misinterpreted even by professionals, the 0.05 threshold is arbitrary and creates a false real-or-fake switch, and the worship of "significance" demonstrably fueled the replication crisis by rewarding threshold-chasing over truth. Some serious researchers argue for abandoning significance testing entirely, or at least for dethroning it, and there have been real movements to redefine or drop the 0.05 line. But the case for keeping *something* like it is also serious. The p-value, correctly understood, does one valuable thing: it gives a disciplined, public way to ask "could this just be noise?", which is a question that genuinely needs asking, since our pattern-hungry minds see signals in random data constantly (a problem Chapter 10 makes vivid). Without *some* guard against being fooled by chance, we would be even more credulous, not less. The mature view, held by many reformers, is not "throw out the p-value" but "stop treating it as a verdict and start treating it as one modest piece of evidence." Report the actual p-value rather than just "significant or not." Pair it always with the effect size (Chapter 9). Remember that it ignores prior plausibility. And above all, never let a single significant result substitute for replication. The deepest answer is that the tool is not the problem; the *worship* of the tool is the problem. A thermometer is useful; treating one thermometer reading as infallible truth is foolish. The reforms of Chapter 16, many of which keep p-values while stripping them of their false authority, embody exactly this middle path: not abolishing the number, but cutting it down to its honest size. Learning to do that cutting-down yourself, hearing "significant" as "cleared a low bar once" rather than "proven true," is one of the most powerful reading habits this entire book can give you.


## Chapter Summary


A tea-taster getting ten cups right taught the strange, essential logic at the heart of statistics: a result doesn't *prove* an effect, it shows that the "it's all just luck" story, the null hypothesis, explains the data poorly. The *p-value* measures how poorly: it is the probability of getting a result at least this extreme *if there were truly no effect*. Read in that exact order, it answers "if nothing were going on, how surprising would this be?", and nothing else.


The universal lie reverses it: people hear "p = 0.05" as "5% chance the finding is a fluke / isn't real." It cannot mean that, because the p-value was calculated *by assuming* there's no effect, so it can't also report the probability that there's no effect, that's the shark reversal, confusing "probability of the data given no effect" with "probability of no effect given the data." Whether an effect is real depends also on how *plausible* it was to begin with, which the p-value never considers, which is why the same p-value should convince you about the tea-taster but not the lottery-predictor. And "statistical significance" is just a label for clearing an arbitrary 0.05 line, not a stamp of truth, size, or importance; nature has no cliff at 0.05, only our publishing habits do.


This matters because the worship of "significance," resting on a backwards understanding, was the soil the replication crisis grew in: an arbitrary, gameable, misunderstood threshold became the ticket to publication. But significance is only half the story of being fooled. Imagine two headlines side by side, each stamped with the same triumphant "significant," one reporting an effect you could live inside and one reporting a difference no human would ever notice; the word on the label tells you nothing about which is which. Chapter 9 takes up that distinction, significant versus *big*, the most important one in reading psychology, and Chapter 10 shows how small samples and our pattern-hungry minds conspire to manufacture impressive nonsense.


---

© Socratopia — socratopia.app← PreviousThe WEIRD ProblemNext →Significant, Sure, but How Big?•*Almost everyone reads it backwards, hearing "p equals 0.05" as "5 percent chance the finding isn't real," which it can never mean. The same p-value should convince you about the tea-taster but not the lottery-predictor. Want to trace how the worship of significance became the soil the replication crisis grew in?

Download FreeSocratopia · No reading required · No language barrier