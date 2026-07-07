# Chapter 3: How to Read a Brain Scan (Before It Fools You)


In 2009, a researcher named Craig Bennett, working with colleagues, put a subject into a functional MRI scanner and showed it a series of photographs of human beings in social situations, asking it to judge what emotion each person was feeling. He ran the standard analysis. And he found a small cluster of activity, a patch of the brain apparently responding to the emotional content of the photographs, lighting up just as it should when a mind contemplates the feelings of others.


The subject was a dead Atlantic salmon, bought at a market that morning. It was, the methods section noted dryly, not alive at the time of scanning.


Bennett and his colleagues had not discovered fish telepathy. They had built a demonstration, and a brilliant one, of how easily a brain scanner can show you something that is not there. He and his colleagues had to fight to get it published, and it eventually won an Ig Nobel Prize, the award for research that makes you laugh and then makes you think. The dead salmon has become a teaching landmark, and it is where this chapter begins, because before you can responsibly look at a single colorful brain image in the chapters ahead, you need to understand what those images actually are, and the specific, well-documented ways they can lie.


This is the second half of your skeptic's toolkit. Chapter 2 taught you to reason about *loss.* This chapter teaches you to reason about *pictures,* because the modern era of neuroscience runs on pictures, and the public's whole impression of "what the brain does" has been shaped by glowing blobs on dark backgrounds. By the end you will be able to read a "brain scan shows…" headline the way a card player reads a too-confident smile.


## 3.1 What a Brain Scan Actually Measures


Begin with a fact that dissolves half of all neuro-hype the moment you absorb it: a functional MRI scanner cannot see thoughts, and it cannot, in fact, see neurons firing at all.


What it measures is blood. When a patch of brain tissue becomes more active, it consumes more oxygen, and the body responds by sending a surplus of oxygen-rich blood to that area a few seconds later. Oxygen-rich and oxygen-poor blood have slightly different magnetic properties, and the scanner detects that difference. The famous signal, known by the acronym BOLD, for blood-oxygen-level-dependent, is a measure of *changes in blood oxygenation,* which is an indirect, sluggish, several-second-delayed proxy for the activity of large populations of neurons in a chunk of tissue.


Let that settle, because every limitation that follows grows from it. The scanner does not show thought; it shows a blurry, delayed hemodynamic shadow of the metabolic cost of populations of cells doing something. Each smallest unit of the image, called a voxel, is a little cube of brain containing on the order of a million neurons, averaged together. The "lighting up" you see in a published figure is not a region switching from off to on. The brain is *always* active everywhere, the way a city is always using electricity. What the image shows is a *difference,* usually a small one: this region used slightly more oxygen in condition A than in condition B. And as you will see, that word "difference" hides a statistical swamp.


### Definition: Reverse Inference


**Reverse inference** is the move from "brain region R was active during task T" to "therefore the subject was experiencing the mental state R is known for." For example: "the amygdala was active, so the subject felt fear."


In plain language: it runs the logic backward. The legitimate, hard-won knowledge is *forward*. When people feel afraid, the amygdala tends to be active. Reverse inference flips this into "the amygdala is active, so the person feels afraid," and that flip is usually invalid. Here is why. The amygdala is not the fear region; it is active during fear, yes, but also during arousal, novelty, salience, certain kinds of positive excitement, and a long list of other states. A region that participates in many functions cannot be used as a fingerprint for any one of them. Seeing it active no more proves the subject felt fear than finding the kitchen light on proves someone is cooking; they might be getting a glass of water, or feeding the cat, or just passing through. Reverse inference is the engine behind a thousand breathless headlines ("brain scans reveal we love our iPhones like family") and you should treat it, by default, as a logical error wearing a lab coat.


## 3.2 The First Statistical Sin: The Problem of Too Many Chances


Now, the dead salmon. Its lesson is precise, and it is worth getting exactly right, because it is one of two distinct statistical sins that people constantly confuse.


A brain image is divided into tens of thousands of voxels. To make the colorful map, the analysis asks, of *each* voxel separately, a yes-or-no question: did this little cube show a statistically significant difference between the conditions? The trouble is what "statistically significant" conventionally means. By long convention, a result is called significant if there was less than a five percent chance it would have arisen from pure noise. A one-in-twenty fluke is allowed to count as a signal.


One in twenty sounds strict until you remember how many voxels there are. If you ask a one-in-twenty question of forty thousand independent voxels, then *by chance alone* you expect about two thousand of them to come up "significant," even if absolutely nothing is happening, even in a dead fish. Bennett ran the ordinary analysis without the correction that guards against this, and the noise obligingly produced a cluster in the salmon's brain that passed the threshold. The fish was not feeling anything. The statistics were feeling something, and the statistics were wrong.


### Definition: The Multiple-Comparisons Problem


The **multiple-comparisons problem** is the inflation of false positives that occurs when you run a great many statistical tests at once. If each test has a small chance of a fluke, performing thousands of them all but guarantees that some will produce "significant" results from noise alone. Correcting for it (demanding a much stricter threshold the more tests you run) is mandatory in brain imaging; the dead salmon is what happens when you skip the correction.


In plain language: take enough chances and rare flukes become routine. Buy forty thousand lottery tickets and you will probably win a small prize, but that does not make you skilled at lottery. The fix is well known and now standard, and the salmon's real target was the minority of studies that, at the time, were skipping it. The lasting lesson for you as a reader: a glowing blob is the *end* of a long chain of statistical choices, and one wrong choice manufactures signal out of nothing.


## 3.3 The Second Statistical Sin: Measuring the Same Thing Twice


The dead salmon is about *too many chances.* The second sin, which people endlessly mix up with the first, is entirely different and arguably more insidious, because it produces not random noise but seductively beautiful, *wrong* numbers.


Around the same time, a separate group led by Edward Vul published a paper with a title polite journals made them soften, but which everyone remembers by its original, devastating word: *voodoo correlations.* The authors examined a fashionable kind of study that reported astonishingly tight links between brain activity and complex feelings, correlations so strong (a person's neural response "predicting" their self-reported social anxiety almost perfectly) that they should have been impossible given how noisy both brain data and personality questionnaires are. The numbers were too good. And the authors found out why.


The flawed procedure went like this. First, scan the whole brain and *search* for the voxels that correlate most strongly with the trait of interest. Then take just those hand-picked voxels and compute the correlation between *their* activity and the trait, and report that number. But of course it is enormous: you selected those voxels *precisely because* they showed a strong correlation in this very data set. You are measuring the same thing twice and acting surprised it agrees with itself. It is like firing a shotgun at a barn, drawing a target around the tightest cluster of holes, and announcing you are a marksman. The correlation is real in the sample and largely illusory in the world; run a fresh batch of subjects and it shrinks toward nothing.


### Definition: Non-Independence Error (Double Dipping)


The **non-independence error,** also called **double dipping,** is using the same data twice: once to *select* which voxels or regions to analyze, and again to *measure* the effect in exactly those selected voxels. Because the selection guarantees the measurement, the reported effect is inflated, sometimes wildly. The fix is to select on one data set and measure on a fresh, independent one.


In plain language: do not let the data pick its own winners and then crown them with the same data. The two sins are now distinct in your mind, and keeping them distinct is itself a mark of literacy: the **dead salmon** is the multiple-comparisons problem, too many chances producing random false positives; the **voodoo correlations** are the non-independence problem, circular analysis producing inflated but non-random numbers. A great many people lump both under "the brain-scan replication mess," and they are not the same mess. One floods you with noise; the other hands you a gorgeous lie.


## 3.4 Small Numbers, Big Claims


There is a quieter problem underneath both sins, and it is the dull, unglamorous one that probably does the most damage in aggregate: many brain-imaging studies have been built on very few subjects.


Scanner time is expensive, and for years a study with twelve or sixteen participants was unremarkable. But a small sample is a fragile sample. With few subjects, a couple of unusual individuals can swing the whole result, real effects can be missed entirely, and, perversely, the effects that *do* clear the significance bar tend to be overestimates, because only the larger, luckier wobbles make it past the threshold when noise is high. This is not fraud and not even a "sin" in the sense of the previous two; it is the ordinary fragility of small numbers, the same fragility Volume I warned about for psychology generally. The field has been correcting it, with larger samples and pre-registered analyses and replication, but a great deal of the older, most-cited, most-headlined imaging literature rests on numbers too small to bear the weight that was put on them. When you read that "a study found" some delicate link between brain and behavior, *how many people* is always a fair and often a deflating question.


### Common Misconception


*"A brain scan is an objective photograph of the mind at work."*


A brain image *feels* like a photograph, which is exactly what makes it dangerous. A photograph is a fairly direct record of light. A brain image is the output of a long pipeline of choices: which baseline to subtract, how to align dozens of differently shaped brains, how to smooth the data, where to set the threshold, which statistical correction to apply, which slice and color scale to publish. Change those choices and the blobs move, shrink, or vanish. The picture is a *model* of the data, heavily processed and full of human decisions, not a snapshot of a thought. Studies have even shown that handing the same raw brain data to dozens of independent expert teams yields meaningfully different results, because each team makes defensible choices differently. None of this means brain imaging is worthless; it is one of the most important tools we have. It means the image is an *argument,* assembled through many steps, and like any argument it can be made well or badly. Treat the glow with the same scrutiny you would give any other claim, not the automatic credence you would give a photograph.


## 3.5 Blobology, and the Tools Beyond the Scanner


Put the pieces together and you can name the syndrome these errors feed, a syndrome this whole book is partly a corrective to. Call it **blobology:** the picture of the brain as a collection of discrete spots, each "for" a particular mental function, such that finding the spot explains the function. A region lights up during love, so here is "the love spot." Another during moral judgment, so here is "the morality center." Reverse inference supplies the interpretation, weak statistics supply the spots, and the irresistible photograph-feeling of the image supplies the false certainty. Blobology is neuroscience flattened into phrenology with better equipment, and you will meet it, and dismantle it, in nearly every chapter ahead.


A brief, honest balance, because skepticism that curdles into dismissal is its own failure. The scanner is not the only modern tool, and the others have complementary strengths. Electrical recordings from the scalp, known as EEG, trade the scanner's blurry location for exquisite *timing,* catching the brain's responses millisecond by millisecond, which is why we can study things like the readiness potential you will meet in Chapter 14. And a technique called transcranial magnetic stimulation, or TMS, can briefly and harmlessly disrupt a small patch of cortex from outside the skull, creating a *temporary, reversible* lesion in a healthy volunteer. That last one matters enormously for the logic of Chapter 2: where natural lesions are sloppy and permanent and rare, TMS lets researchers ask "is this region *necessary* for this task?" with some control, and undo it minutes later. Used well, these tools have produced genuine, durable knowledge, and this book celebrates it. The point of this chapter is not that brain science is a fraud. It is that the *images* are far more treacherous than they look, and that the distance between a real finding and a "brain region for X" headline is usually paved with exactly the errors you have now learned to spot.


You are calibrated. You can read a loss (Chapter 2) and you can read a scan (Chapter 3). Now we can walk into the wonders, and the debunks, with our eyes open. We begin with the case that is as solid as anything in this book, the man whose lost memory proved that memory was never one thing at all.


## 3.X Exercises


### Concept Check


**Q1.** What does an fMRI scanner actually measure, and why does the answer matter for every "brain lights up" claim you will ever read?


Hint
It is not neurons, and it is not thoughts. It is several seconds delayed, and it is a difference, not an on-switch.


**Answer:** An fMRI scanner measures the BOLD signal: changes in blood oxygenation, which is an indirect, several-second-delayed proxy for the metabolic activity of large populations of neurons (around a million per voxel). It does not detect thoughts, and it does not detect individual neurons firing. This matters because the brain is always active everywhere, so "lighting up" never means a region switched on; it means a *small statistical difference* in blood oxygenation between two conditions, filtered through many processing choices. Every claim that a scan "shows" love or fear or morality is really a claim about a tiny, delayed, indirect, heavily-processed blood-flow difference, which is a far weaker and more interpretable thing than the headline implies.


**Q2.** State, in one sentence each, the difference between the "dead salmon" problem and the "voodoo correlations" problem. Why does the chapter insist they are not the same mistake?


Hint
One is about the *number* of tests you run. The other is about using the same data to both *choose* and *measure*.


**Answer:** The **dead salmon** is the multiple-comparisons problem: running thousands of statistical tests at once guarantees some false positives from pure noise unless you correct for the number of tests. The **voodoo correlations** problem is non-independence (double dipping): selecting the voxels that correlate best with a trait and then reporting *their* correlation with that same trait, which is circular and inflates the number. They are different because one produces *random* false signals (noise passing a too-lax threshold) while the other produces *non-random but illusory* numbers (real-in-this-sample correlations that vanish on fresh data). Conflating them hides the fact that they require different fixes (stricter thresholds for the first, independent selection-and-measurement sets for the second), and that a study can commit one without the other.


### Application Problems


**Q1.** A news article reads: "Scientists scanned people looking at their smartphones and found activity in the insula, a region also active when people see loved ones. Conclusion: we love our phones like family." Identify every reasoning error from this chapter packed into that sentence.


Hint
Start with the direction of the inference. Then ask what else the insula does.


**Answer:** The sentence is a near-perfect specimen. **(1) Reverse inference,** the central error: it argues "insula active → therefore the love-state is present," running the forward fact (love involves the insula) backward. **(2) The region is not specific:** the insula is active during a huge range of states, disgust, pain, bodily awareness, craving, arousal, attention. So its activity cannot serve as a fingerprint for "love." Shared activity between phones and loved ones could reflect any of these common ingredients (attention, arousal, familiarity), not love. **(3) Blobology:** it treats the insula as "the love region," a discrete spot whose activation explains the feeling, which is exactly the cartoon Chapter 3 dismantles. A careful reader might add that the article gives no sample size, no statistical correction, and no independent replication, so even the underlying activation could be a small-sample or multiple-comparisons artifact. The "conclusion" is essentially manufactured by the errors, not by the data.


**Q2.** A researcher wants to know whether a particular brain region's activity predicts how generous people are. Design, in outline, a procedure that *avoids* the double-dipping (non-independence) error. Then explain what the dead-salmon lesson additionally requires of them.


Hint
The cure for double dipping is to separate the data you use to *choose* a region from the data you use to *measure* its effect. The salmon adds a requirement about thresholds.


**Answer:** To avoid double dipping, the researcher must never select a region and measure its effect in the *same* data. A clean outline: **(a)** Split the subjects into two independent sets, or pre-register the region of interest in advance based on prior independent studies. **(b)** Use the first ("selection") set, or the prior literature, to decide *which* region to examine, without looking at the second set. **(c)** Then compute the activity-generosity correlation *only* in the second ("test") set, which had no hand in choosing the region. Because the test data did not pick the winner, its correlation is an honest estimate that will not be inflated by circularity. The **dead-salmon** lesson adds a separate requirement: whenever they scan the whole brain to *find* candidate regions, they must apply a proper multiple-comparisons correction (a stricter threshold reflecting the thousands of voxels tested), or random noise will hand them false "significant" clusters. The two fixes are independent and both are needed: independent selection/testing for the first sin, corrected thresholds for the second.


### Think Deeper


**Q1.** A brain image and a photograph can look almost identical on a page, yet the chapter insists one is a record and the other an argument. Why do you think brain images are so much more *persuasive* to the public than the underlying numbers would justify? And does that persuasiveness create any responsibility for the scientists who publish them?


**Discussion:** Several forces converge to make brain images over-persuasive, and naming them is part of inoculating yourself. First, the images borrow the credibility of *photographs* and *medicine*: they look like an objective picture taken by an impressive machine, so we extend them the automatic trust we give a chest X-ray, even though they are heavily modeled. Second, they offer *physical-seeming* explanations, and there is good evidence that people find any explanation more convincing when it is dressed in neuroscience, even when the brain detail adds nothing logically. A glowing region *feels* like it grounds a claim in hard matter. Third, color and location exploit our visual intuition that "there is the thing, right there," collapsing the function-versus-location distinction Chapter 2 worked to keep open. On responsibility: a strong case says yes, scientists and especially science communicators bear real responsibility for how an image will be read, not only for whether it is technically defensible. Choosing to publish a vivid blob with a sweeping caption, knowing the public will over-read it, is a choice with consequences for public understanding, courtroom arguments, and policy. A counter-consideration worth weighing: scientists cannot control every downstream distortion, and over-policing imagery could chill legitimate communication. The honest middle is probably that the duty is one of *framing*, stating uncertainty, sample size, and the function/location gap as prominently as the picture, rather than hiding the tool. This is, notice, the same ethic of honest framing that Chapter 1 asked of *this book.*


**Q2.** Chapters 2 and 3 together have given you a method for *doubting.* But pure skepticism, applied without limit, can dissolve into "nothing can be known," which is its own failure. As you head into the rest of the book, how should you decide *when* a brain claim has earned your belief? What would a finding need to show you to move you from "interesting blob" to "I trust this"?


**Discussion:** This is the question that keeps skepticism honest, and the book wants you holding it the whole way. A workable answer assembles the safeguards from both chapters into a checklist of *converging* evidence. A brain claim earns growing trust as it accumulates: replication across independent labs and fresh subjects (not one study, not one sample); convergence across *methods* (lesion evidence, imaging, and temporary disruption like TMS all pointing the same way, since each method's weaknesses are different); adequate sample sizes and pre-registered or independent analyses (defusing the small-n and double-dipping problems); and a forward-and-backward fit (the region is not only active during the state but *necessary* for it, and not equally active during everything else). The deepest single principle: trust tracks *necessity and convergence,* not vividness. A finding that merely shows a region "lights up" has cleared the lowest bar; a finding where damaging the region reliably abolishes the function, across many patients, confirmed by reversible disruption in healthy volunteers, and consistent with imaging, has cleared a high one. Notice that the memory architecture of the next chapter sits near the top of that scale, while the consciousness claims of Chapter 16 sit near the bottom, and that knowing *where on the scale* a claim sits is exactly the literacy these two chapters exist to give you. Skepticism is not the refusal to believe; it is the discipline of believing in proportion to the evidence.


## Chapter Summary


We armed the second half of your toolkit: how to read the *pictures* modern neuroscience runs on. A brain scanner measures not thoughts or neurons but the **BOLD signal,** a delayed, indirect, heavily-processed blood-oxygenation difference averaged over a million neurons per voxel. So "lighting up" is always a small statistical *difference,* never an on-switch. From that root grow the dangers. **Reverse inference** illegitimately runs "region active, therefore mental state present" backward, ignoring that busy regions like the amygdala participate in many states and fingerprint none. Two *distinct* statistical sins, which careful readers keep apart: the **dead salmon** (the multiple-comparisons problem: too many tests breed false positives from noise) and the **voodoo correlations** (non-independence, or double dipping: selecting and measuring on the same data inflates the number). Underneath both sits the quiet fragility of **small samples,** and over all of it hangs the photograph illusion: a brain image only *looks* like an objective snapshot, while being a long chain of human analytic choices.


The syndrome these errors feed is **blobology,** the false picture of the brain as labeled spots each "for" a function, which the rest of the book repeatedly dismantles. But we kept skepticism from curdling into dismissal: EEG offers superb *timing,* and TMS can create a temporary, reversible lesion to test *necessity* in healthy people, so used well these tools yield durable truth. The decision rule we carry forward is to believe in proportion to *convergence and necessity,* not vividness.


With Chapters 2 and 3, you are calibrated for everything ahead: you can interrogate a loss and a scan alike, and you know that famous claims sit at very different points on a scale from bedrock to speculation. Now we cross into the wonders. Chapter 4 opens that scale at its most solid end, with a man whose single, devastating loss split the very idea of memory in two, and whose story we will tell, at last, as the story of a person.


---

© Socratopia — socratopia.app← PreviousThe Logic of LossNext →The Man Who Could Not Make Tomorrow•*Now you can read a brain-scan-shows headline the way a card player reads a too-confident smile: keep the dead salmon (too many comparisons) and voodoo correlations (double dipping) apart, and see through blobology. The rule we carry forward: believe in proportion to convergence and necessity, never to vividness.

Download FreeSocratopia · No reading required · No language barrier