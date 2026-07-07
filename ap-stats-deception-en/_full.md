# Chapter 1: What Data Is For — The Population / Sample Distinction


A nutritionist posts a graphic on her clinic's wall: "Adults who eat breakfast weigh 8 pounds less on average than adults who skip it." The number sits there with the calm authority of arithmetic, and it is, in a narrow sense, correct. She really did measure the people who walked into her clinic over six months. She really did compute the difference. The number on the wall is a fact about her clipboard.


The trouble is that no one reading the graphic thinks she means her clipboard. They think she means *people*; that if a stranger started eating breakfast tomorrow, they would lose 8 pounds. That is a much larger claim than the one her clipboard can support, and the gap between the two claims is the gap this entire book teaches you to see.


That gap has a name. Statisticians call it the gap between a *sample* and a *population*. Almost every way that data lies — every chapter of this book, every Diagnostic Card question we will assemble — starts from a failure to keep these two ideas clearly apart.


## 1.1 The Two Things a Study Is Talking About


When someone reports a number from a study, they are always talking about two different things at once. The first is a group of specific people, animals, schools, transactions, or tweets that the researchers actually measured. The second is a much larger group that the researchers wish their conclusions to apply to.


The first group is concrete. You can list them. You can, in principle, count them. The nutritionist could read off the names from her clipboard.


The second group is conceptual. You usually can't list them, because most of them are imaginary or in the future or far away. The nutritionist's second group is something like "all adults like the ones who might want to lose weight"; and that phrase doesn't pick out a definite list of people at all.


These two groups are the *sample* and the *target population*. The whole job of statistical inference is to use what the sample shows about itself to argue about what the population must be like. When this argument goes through cleanly, the study has earned its conclusion. When the argument has a leak somewhere; when something about how the sample was collected makes it a poor stand-in for the population; the study is what we will call *biased*, and the number on the wall is misleading no matter how carefully the arithmetic was done.


### Definition: Target Population


The **target population** is the complete collection of individuals, items, events, or units that a study is trying to learn about. Stating the target population means stating, with enough precision that someone else could check membership, exactly which units the conclusion is supposed to cover.


In plain language: the target population is *who the answer is supposed to be about*. Not who was measured. Who the conclusion is supposed to generalize to.


The reason precision matters here is that a vaguely stated target population is a hiding place for bad reasoning. "Adults" is too vague. Adults where? Adults of what age? Adults at any income level? Adults with what health status? Each of these unstated specifiers changes who counts as in or out; and therefore changes which sample would be a fair stand-in.


A precisely stated target population for our nutritionist's claim might be: *adults aged 25–65 in the United States who do not currently have a diagnosed eating disorder or metabolic condition and who would consider changing their breakfast habits if convinced of a benefit.* That is still a large group, but now you can imagine asking, "Is this person in the target population, yes or no?" and getting an answer.


### Definition: Sample


A **sample** is the subset of the target population that was actually observed, measured, or interviewed in the study.


In plain language: the sample is *who you really got data from*. The clipboard. The hard drive. The respondents who clicked Submit.


The sample is concrete. It is also almost always smaller than the population (sometimes by an enormous factor; a national poll might sample 1,200 people from a population of 250 million adults). And it is almost always different from the population in some way, because the process that brought certain people into the sample and not others is rarely perfectly neutral.


### Why the Distinction Is the Hardest Habit to Form


Students who are new to statistics tend to slide between the two ideas without noticing. They will say "the average is 60" when they really mean "the average in the sample is 60." They will say "67% of people prefer X" when they mean "67% of people *we asked* prefer X." This sliding is everywhere; in news articles, in advertisements, in social-media graphics, and, as you will see, in many published research papers.


The hardest part of becoming statistically literate isn't memorizing formulas. It's training your ear to hear the slide. Every claim you read can be re-asked as: *what is the conclusion really about, and what is the data really about, and are those two things the same?*


That habit, more than any technique in this book, is what you will rely on.


## 1.2 The Sampling Frame: The Bridge That Sometimes Collapses


The target population is an idea. The sample is the data you have. Between them sits a third object that students often miss entirely, and missing it is the source of a great many real-world disasters. That object is the *sampling frame*.


### Definition: Sampling Frame


The **sampling frame** is the operational list of units from which the sample is actually drawn. It is the researchers' best attempt at a list of the target population.


In plain language: the frame is *the list you start picking from*. A voter file. A directory of phone numbers. A database of registered users. A list of medical records.


The frame matters because the researchers don't have access to the target population directly. They have access to a list, and they sample from that list. If the list misses some people who belong in the target population, those missing people have zero chance of being sampled, no matter how careful the rest of the procedure is. Their absence is baked in before any sampling happens.


The chain of reasoning, then, runs like this. The researchers care about a target population. They build a frame, hoping it matches the population. They draw a sample from the frame. They measure the sample. They report a number. They want the number to be a good estimate of what the target population looks like; but the number can only be as good as the frame allowed.


### Where the Frame Tends to Drift Away From the Population


In the nutritionist's case, the frame is "people who walked into her clinic for nutrition counseling." That's not random adults. It's adults who had decided — for some reason — to seek nutrition advice. They may already have been on the verge of changing their breakfast habits anyway. The very fact that they showed up at all is correlated with the thing the study is measuring. The frame and the target population are pulling apart, and we haven't even started talking about who in the frame actually completed the six months.


We will return to this idea in Chapters 6 through 8 under the names *selection bias*, *voluntary response bias*, and *undercoverage*. For now, what you need is the picture: target population, sampling frame, sample. Each is a smaller and more specific thing than the one before, and bias enters at every step.


### Common Misconception


A common student mistake is to believe that having a "big sample" makes the frame question irrelevant. The reasoning goes something like: "Sure, the people who came to the clinic might be a bit different, but there were 4,000 of them, so the average must be reliable."


This is wrong, and recognizing why it's wrong is one of the most important reflexes you can build. Sample size only fixes one kind of error; the random kind, where individual measurements bounce around the true population value. Sample size does *nothing* to fix the kind of error where the frame systematically excludes a chunk of the population. A million people from a biased frame still tell you about that biased frame, not about the population. We will give this distinction (random error vs. systematic error) its own chapter (Chapter 2) and a precise name (variability vs. bias). For now: *bigger sample doesn't fix a wrong list.*


## 1.3 The Unit of Analysis


There is one more piece of vocabulary worth fixing before we move on, because it disambiguates a question that surprisingly often gets muddled: *what counts as one observation in the dataset?* This question, which sounds trivial, can change the answer to "what does the data show?" by a wide margin.


### Definition: Unit of Analysis


The **unit of analysis** is the entity for which one row of data is recorded. It is what counts as one observation.


In plain language: *what is the data a list of?* People? Households? Schools? Visits? Tweets? Transactions?


The unit of analysis matters because the same population can be measured at different levels, and the level you pick changes what's varying. If you are studying healthy eating, you can collect data at the level of individuals (each person is one row, with their own breakfast habit and their own weight), at the level of households (each row is a household, averaging across the people in it), or at the level of states (each row is a state, with state-wide averages). Each of these gives a different picture. Each is a different study, with a different target population (people vs. households vs. states) and a different way of failing.


A famous category of confusion called the *ecological fallacy* arises when someone draws conclusions about individuals from data collected at the group level. If states where more people eat breakfast also have lower average obesity rates, it does not follow that an individual who starts eating breakfast will lose weight. The states might differ in dozens of other ways. The unit at which the data was collected was the *state*, not the *person*; the inference is only licensed at the level the data was collected. We will return to a richer version of this issue in Chapter 14, when we look at Simpson's paradox.


For our purposes here, the unit of analysis is part of stating the target population precisely. Without it, "we studied adults" is ambiguous; did we measure adults one at a time, or did we measure households and assume each household stood for its members?


## 1.4 Received Reading vs. Diagnosed Reading


Throughout this book, we are going to practice a particular contrast. When we encounter a claim from a study, we will first write down the *received reading*; how the claim would land on someone reading it credulously, the version that would go in a headline. Then we will write down the *diagnosed reading*; what the study actually licenses someone to conclude after applying our diagnostic tools.


The gap between received and diagnosed is the territory where AP Stats free-response questions, especially the Q1 and Q4 design-judgment items, live. Building the habit of doing both readings, every time, is one of the highest-leverage things this book teaches.


Let's apply it to our nutritionist.


**Received reading**: Eating breakfast causes adults to weigh 8 pounds less.


**Diagnosed reading**: Among adults aged roughly 25–65 in this clinic's catchment area who chose to seek nutrition counseling and who returned for follow-up six months later, those who reported eating breakfast were on average 8 pounds lighter than those who reported skipping it. Whether breakfast caused the weight difference, or whether the kinds of adults who eat breakfast are systematically different from the kinds who skip it in ways that the clinic didn't measure, is not addressed by the data.


The diagnosed reading is much longer. That's not because we're being pedantic; it's because we are forced to name the population we actually have evidence about, the sample we actually drew it from, the way they were chosen, and the things the study can't tell us. The received reading erases all of this. The diagnosed reading is the honest version. Most of the work in this book is teaching you to write the diagnosed reading reliably.


## 1.5 Where This Bias Showed Up Recently


In the spring of 2022, several mid-sized cities published data they said showed their downtowns "recovering" from pandemic-era disruption. The graphic that circulated most widely showed average per-customer spending at downtown businesses rising back to pre-2020 levels by mid-2022.


The received reading: downtown commerce has recovered.


The diagnosed reading required asking what the sampling frame actually was. The number came from card-transaction data sold by a payments processor; that is, the *sample* was "transactions that went through this processor's terminals at businesses that were still open in 2022 and chose to report." The target population, in the public's mind, was "downtown commerce." But businesses that had closed during 2020–2021 had no transactions to report; their absence was completely invisible to the dataset. The per-customer average could rise either because surviving customers were spending more or because the data only included transactions at the businesses that survived. The frame had silently shifted out from under the conclusion.


We will name this mechanism more carefully in Chapter 18, under the heading *survivorship bias*. For this chapter, what matters is the structure of the problem: the conclusion was framed in terms of the target population (downtown commerce), but the data only had access to a frame (surviving businesses' reported transactions), and the gap between them was load-bearing.


## 1.6 The First Diagnostic Card Question


We are going to build, across this book, a Diagnostic Card: a growing list of questions you ask of any study description before you decide what its number means. Each chapter adds one new question. By Chapter 22 the Card will have twenty-two entries that, together, cover the major ways data can lead you astray. (If you want to see the destination from the start, all 22 cards are listed in summary form in Appendix A of the syllabus.)


Here is the first.


> **Card #1 (Ch 1).** What population is the study trying to learn about, and what sample did it actually use? State each precisely enough that someone could decide whether a given person belongs.


That is the entry move. Any time a number is reported to you; any percentage, any average, any "X causes Y"; you re-ask the question that way. You will be surprised how often you cannot answer it from what's been written, and how often answering it carefully changes what you make of the number.


## 1.7 Exercises


These exercises ask you to practice the population / sample / frame distinction on short scenarios. The three-tier ladder; Concept Check (CC), Application Problems (AP), Think Deeper (TD); appears in every chapter of this book. CC items check that you can use the vocabulary. AP items ask you to do what an AP Statistics Q4 free-response question asks. TD items are open-ended and invite the kind of reasoning that no autograder can score but that statistical literacy depends on.


### Concept Check


**Q1.** A study reports that "students who use a particular study-skills app scored 12 points higher on the SAT than students who didn't." What is the target population, what is the sample, and which is the 12-point number a fact about?


Hint
Ask yourself who the conclusion is supposed to generalize to (target population) and who was actually measured (sample). The 12-point number is computed from the measurements.


**Answer:** The target population, as the study evidently wants you to read it, is something like "students preparing for the SAT." The sample is the specific students whose scores were actually compared; presumably students who used the app and students who didn't, drawn from some database of test-takers. The 12-point number is a fact about the sample: it is the difference between two sample averages. The study is trying to use this sample-level fact to claim something about the population-level relationship between app usage and SAT performance. Whether that claim is licensed depends on how the sample was drawn; which is precisely the question Chapter 6 will give us tools to ask.


**Q2.** A nutritionist measures the cholesterol of patients who visit her clinic and reports the average. She says this is "the average cholesterol level for adults." What is wrong with how she has stated her conclusion?


Hint
She is talking about two different groups as if they were one.


**Answer:** She has conflated her sample (patients who visited the clinic) with her target population (adults). These are different groups. Adults who visit a nutritionist's clinic are not a random cross-section of adults; they are people who, for some reason, sought out nutrition advice. Their average cholesterol is a fact about her clipboard. To make a claim about all adults, she would need either a sample drawn in a way that fairly represents all adults, or an explicit argument for why her clinic's patients happen to look like adults in general on the variable being measured (cholesterol). She has supplied neither. Her conclusion has slid from sample to population without earning the slide.


**Q3.** A school district claims that "graduation rates rose 4 percentage points last year." The unit of analysis here is a student (each student either graduated or didn't). Suppose, separately, the district announces that "schools in our district improved their graduation rates by an average of 4 percentage points." Why are these two claims not equivalent, even if both numbers are 4?


Hint
The unit of analysis is different in each claim. What is each claim averaging over?


**Answer:** The first claim averages over students: it is the difference between this year's overall graduation rate and last year's overall graduation rate. The second claim averages over schools: each school gets its own rate, and then the per-school rates are averaged. These are different operations and can give different numbers when schools differ in size. If small schools improved a lot and large schools didn't, the per-school average rises a lot while the per-student rate barely moves. The two claims describe different things, and the district presenting both with the same headline 4 conflates them. The clean fix is to state, in both cases, what the unit of analysis is and to compute accordingly. This is a foretaste of the issues Chapter 14 will treat under Simpson's paradox.


### Application Problems


**Q1.** A startup advertises that "people who use our productivity software work 22% more efficiently." The data behind the claim comes from time-tracking software the startup itself sells. Users opt in to share their data anonymously. Approximately 8% of the customer base shared their data.


(a) State the target population the advertisement is implicitly claiming about.
(b) State the sampling frame.
(c) State the sample.
(d) Write a one-sentence Received reading and a one-sentence Diagnosed reading.


Hint
The target population is the audience the advertisement is trying to convince. The frame is the operational list the data could possibly have come from. The sample is the rows in the dataset they actually computed on.


**Answer:**


(a) Target population: roughly, "knowledge workers in general," or perhaps "people considering productivity software"; that is, the audience the ad is selling to. The ad wants the reader to apply the 22% to themselves.


(b) Sampling frame: customers of this particular startup's productivity software; already a much narrower group than the target population, since they self-selected into being customers of this product.


(c) Sample: the approximately 8% of customers who opted in to share their data. This is narrower still, because opting in is its own selection mechanism.


(d) Received reading: "Their productivity software boosts efficiency by 22%."


Diagnosed reading: "Among the 8% of this startup's existing customers who opted in to share their time-tracking data, average measured 'efficiency' (as the software defines it) was 22% higher than some comparison; possibly higher than the same users' pre-software baseline, possibly higher than a hand-picked non-user comparison group. Whether this difference generalizes from customers-who-opted-in to the general 'knowledge worker' audience the ad is targeted at is not established by the data presented."


Notice how much the diagnosed reading has to add. The size of the addition is the size of the inference the received reading was quietly trying to make.


**Q2.** A medical researcher wants to learn about the prevalence of long-COVID symptoms in the U.S. population. She uses the membership list of a national long-COVID patient advocacy organization as her sampling frame. She reports that "67% of long-COVID patients still have fatigue six months after initial infection."


(a) Identify the gap between the target population and the frame.
(b) Predict the direction of the bias this gap likely introduces in the 67% figure: is it likely too high, too low, or unpredictable, and why?
(c) Apply Diagnostic Card Question #1 in writing; state the target population and the sample with enough precision that a reader could check membership.


Hint
Ask who is likely to be in the advocacy organization's membership and how that group differs from the target population on the very variable being measured (symptom prevalence).


**Answer:**


(a) The target population is "people in the U.S. who had COVID and have lasting symptoms (or are at risk of having lasting symptoms); perhaps people with COVID generally, if she wants to estimate prevalence." The frame is "members of a national patient-advocacy organization for long COVID." These differ in a load-bearing way: members of an advocacy organization for a specific illness are people who already identify as having that illness severely enough to seek out the organization. People with mild or transient symptoms; who recovered after a month and never thought to join; are largely absent from the frame.


(b) The 67% figure is likely *too high* as an estimate of post-infection fatigue prevalence in the general population of COVID patients. The mechanism is direct: people for whom symptoms have been severe and persistent are dramatically over-represented in the frame, because severity correlates with motivation to join the advocacy group. The frame and the outcome being measured are correlated, which is the signature of a biased frame.


(c) Target population (one precise version): "U.S. adults who tested positive for COVID-19 between 2020 and 2023 and who are at least six months past their initial infection." The sample: "Members of the long-COVID advocacy organization X who responded to her survey." A reader could, in principle, check whether a specific person belongs to each.


### Think Deeper


**Q1.** Throughout the COVID-19 pandemic, public-health officials needed to estimate how many people had been infected with the virus, including those who never tested positive. Why is this question structurally difficult in terms of the target population / sample / frame distinction? Sketch what a frame would have to look like to give a clean estimate, and explain why no practically available frame actually has that property.


**Discussion:** This question gets at the core difficulty of estimating *unobserved* prevalence; the target population includes a subgroup (the never-tested infected) that is, by definition, invisible to the obvious frames.


The target population is "people who were ever infected with SARS-CoV-2," including asymptomatic and untested cases.


The naturally available frames are all incomplete in specific, biased ways:


- *Test-positive registries* miss everyone who never tested, including most mild and asymptomatic cases. These are massively biased toward the symptomatic, the symptomatic *and* tested, and the demographic groups with high testing access.
- *Hospital-admission data* miss everyone who wasn't sick enough to be hospitalized; the great majority of cases.
- *Death-certificate data* miss everyone who survived; almost all cases.
- *Convenience health-system records* miss anyone outside that health system.


A "clean" frame would need to be either (a) a population register paired with universal testing, which existed in only a handful of countries during specific windows, or (b) a probability-sample serosurvey; that is, a random sample of the population that is then tested for antibodies. Serosurveys, when done well, were the gold-standard estimate during the pandemic, exactly because they sidestep the frames-tied-to-symptoms problem.


The deeper point: when the target population includes a subgroup that is, by the nature of the outcome, hidden from naturally available data sources, *no operational frame is automatically adequate*. You have to design one. This is a structural feature of every "what fraction of people have / are / did X without telling anyone?" question; from undetected infections to undetected fraud to undetected belief change. We will return to these in Chapters 8 and 17.


**Q2.** Consider this claim, which you might see in advertising copy: "Our app has a 4.8 average star rating from over 200,000 users." Walk through what the target population, frame, and sample are here, and explain why the 4.8 number; even though it averages over a very large sample; may say much less than it appears about what a new user should expect.


**Discussion:** This problem rehearses the lesson that *large n does not fix a biased frame*, which Chapter 2 will name explicitly.


The target population for what a prospective new user wants to know is "people like me who might use this app." The frame the 4.8 comes from is "users of the app who chose to leave a star rating." The sample is the 200,000+ ratings actually left.


The frame-to-population gap is doubly biased. First, only people who downloaded the app are in the frame at all; anyone who looked at the app store page and didn't download is invisible. Second, only people who decided to leave a rating are in the sample, and the propensity to leave a rating is famously bimodal: people who loved the app and people who hated it. Lukewarm users mostly don't bother. The average, 4.8, can be high either because the app really is good or because the people who hated it deleted the app and never came back to rate it. The 200,000 sample size says nothing about whether the rating-leaving mechanism is balanced.


The lesson: a sample of 200,000 from a biased frame is still a sample from a biased frame. We will treat this directly in Chapter 7 (voluntary response bias) and Chapter 18 (survivorship bias). The diagnostic question is always the same: *what mechanism brought a user into the sample, and is that mechanism independent of the outcome the study reports?*


## Chapter Summary


This chapter set up the spine of the book: every claim from data lives or dies in the gap between a *sample* (who was measured) and a *target population* (who the claim is supposed to be about), with a *sampling frame* (the operational list used) sitting in between. We named the unit of analysis as a part of stating the target population precisely. We contrasted a *received reading* of a claim (how it lands on a credulous reader) with a *diagnosed reading* (what the data actually licenses), and we wrote down the first entry in our Diagnostic Card: state the population and the sample precisely.


We will use this vocabulary in every chapter ahead. In Chapter 2 we add the second foundational distinction; variability vs. bias; which lets us name what kind of error a study is suffering from. In Chapter 3 we make the vocabulary precise enough to give it symbols (parameter vs. statistic). In Chapter 4 we extend the taxonomy of where error can enter.


By the time we reach the sampling-failure chapters (5–9), you will have all four pieces of foundation in place: what the data is supposed to be about, what the data is, the gap between them, and the way errors decompose.


If you have one habit to start practicing now, before reading further, it is this. Whenever you see a number from a study; in a paper, in an ad, on a wall; ask yourself two questions before you ask anything else. *What population is this number trying to be about? What sample did it actually come from?* You will be surprised how often answering those two questions tells you most of what you need to know.


---

© Socratopia — socratopia.appNext →Variability vs. Bias — Two Different Reasons Data Misleads•*Next time a study number lands in front of you, want to pause with me and ask the two questions this chapter ends on — which population is this trying to be about, and which sample did it actually come from? Bring any headline and we will try it together.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 2: Variability vs. Bias — Two Different Reasons Data Misleads


Picture two archers shooting at a target. The first archer's arrows scatter widely all around the bullseye; some high, some low, some left, some right. Average them and the average lands very close to the center. The second archer's arrows cluster tightly together, but a foot to the right of the bullseye. Average them and the average lands a foot to the right.


If you had to bet money on the next arrow being closer to the bullseye, which archer would you pick? Most people pick the second. The shots are *tight*. They're consistent. The first archer's shots are all over the place; that looks worse.


This intuition is exactly backwards if you happen to be a statistician. The first archer has the disease that more data can cure. The second archer has the disease that more data cannot touch. The first archer is *variable*. The second archer is *biased*. These two words name the two great ways a study can go wrong, and learning to tell them apart is what this chapter is for.


## 2.1 Two Different Kinds of Being Wrong


Suppose a researcher wants to estimate the average daily screen time of U.S. teenagers. He runs a small pilot survey and reports an average of 7 hours per day. The next month, he runs an independent pilot survey, drawn the same way, and reports 5 hours per day. The truth, let us suppose, is 6 hours per day.


There are two things you might say about this researcher's tools.


The first thing you might say is that they are *variable*: each survey gives a different number, and the spread of those numbers around the truth is wide. The two surveys don't agree with each other. Running another one might give 8 or 4 or 7.5. There's nothing systematically wrong here; the average of many such surveys would settle in around 6; but any one survey could land far from the truth just by random luck of who happened to be sampled.


The second thing you might say is that they are *biased*: every survey, no matter how many times you run it, tends to land on the wrong side of the truth in a particular direction. If the researcher's methodology consistently undersamples heavy users (perhaps because heavy users are too busy on their phones to respond), every estimate will be too low, every time. Averaging many such surveys doesn't help. The system has a tilt.


These two failure modes are not the same. They have different signatures, different cures, and different reasons to fear them. The hardest mistake students make is to talk about "the error" in a study as a single number. Error has structure. It splits into a *variability* component and a *bias* component, and treating those two components as one thing is the source of much bad reasoning.


### Definition: Random Variability (or "Variance")


**Random variability** is the part of a study's error that is unsystematic; it changes from one repetition of the study to the next, and across many repetitions it averages out to zero in any particular direction.


In plain language: variability is the kind of being-wrong that *doesn't have a direction*. It's noise. It's the difference between two surveys that, given a different roll of the dice, would have sampled different people and gotten different numbers.


### Definition: Systematic Bias (or just "Bias")


**Systematic bias** is the part of a study's error that has a direction; across many repetitions of the study, the estimates are consistently off in the same way.


In plain language: bias is the kind of being-wrong that *does have a direction*. It's a tilt. It's the difference between what your study reliably reports and what the truth actually is.


The combination of these two — random variability and systematic bias — is what statisticians call *the error* of an estimate. Splitting them apart, and asking which kind a study is suffering from, is the most important diagnostic question after Chapter 1's population / sample question.


## 2.2 The Archery Diagram, Written Out


We can't draw figures in this book, but the standard mental picture is worth setting down in words. Imagine a target with a bullseye in the middle. Now imagine drawing a tight little circle that contains all the arrows from one archer's session, and another tight little circle around the bullseye itself. There are four combinations:


- **Low variability, low bias**: the arrows are tightly clustered, and the cluster is centered on the bullseye. This is the ideal archer and the ideal statistical estimator. Estimates are consistent across repetitions and they're in the right place.
- **High variability, low bias**: the arrows are spread out, but they're spread evenly around the bullseye. The center of the cluster is the bullseye; the arrows just don't hit it on any individual shot. Any one arrow can land far off, but the average of many is right.
- **Low variability, high bias**: the arrows are tightly clustered, but the cluster is off to one side. Estimates are consistent; they reliably agree with each other; but they reliably agree on the *wrong answer*. This is the case that fools people. The estimates look reliable. They aren't.
- **High variability, high bias**: the arrows are spread out, and the spread is centered off to one side. Both diseases at once.


The reason the low-variability-high-bias case is uniquely dangerous is that the consistency of the estimates *looks* like reliability. Two different surveys agree with each other. A third agrees too. It feels like we've triangulated on the truth, when in fact all three are picking up the same systematic distortion.


The cure for each case is different:


- For high variability, you can collect more data. As your sample grows, the spread of estimates around their mean shrinks. The bullseye-centered cluster gets tighter. This is what people mean when they say "more data is better."
- For high bias, more data is useless. Collecting a thousand more arrows from the biased archer gives you a tighter cluster; still a foot off the bullseye. The bias is in the system, not in the sample size. To fix it, you have to change the system: the sampling frame, the measurement instrument, the experimental design. *Redesign, not more data.*


This is the single most important slogan to take from this chapter. *Variability is cured by more data; bias is cured by redesign.*


## 2.3 Why Sample Size Doesn't Save You From Bias


This deserves its own section because it's the most-violated principle in popular discussions of statistics, including by people who should know better.


Headlines and advertising copy lean very heavily on sample size. "200,000 ratings can't be wrong." "We surveyed 50,000 customers." "Our analysis is based on every transaction over five years; billions of data points." The implicit logic is: with that much data, the answer must be reliable.


This logic is correct for one specific question: *how much does an estimate jitter from sample to sample under the same sampling mechanism?* For that question, large n does help. The variability of a sample mean shrinks roughly as $1/\sqrt{n}$; quadruple the sample, halve the spread. This is genuine and useful.

---

# Chapter 3: Parameters vs. Statistics — What the Sample Estimates and What It Doesn't


In Chapter 1 we drew a sharp line between the *target population* (whom the study is supposed to be about) and the *sample* (whom the study actually measured). In Chapter 2 we drew another line, between the *variability* of an estimate (how it jitters from sample to sample) and the *bias* of an estimate (how its average across many samples differs from the truth).


Now we are going to set up a vocabulary that lets us name numerical features of these two groups precisely. A feature of the population gets one name. A feature of the sample, the corresponding name. Once these two names are kept apart, an enormous amount of statistical confusion evaporates.


## 3.1 Two Kinds of Numbers


Suppose someone tells you that "the average household income in this city is 54,200 USD per year." That is a single number. But it is one of two very different things, depending on where it came from.


If the number was computed from a complete census of every household in the city, it is a fact about *the city*. There is no sampling involved. The number is the answer.


If the number was computed from a survey of, say, 800 households drawn from a list of 230,000 in the city, it is a fact about *the 800 households*. The number is an estimate. The truth about the city is some other number, almost certainly close to 54,200 but not identical, and we don't get to see it directly.


These two interpretations of the same number get two different names.


### Definition: Parameter


A **parameter** is a numerical summary of a population. It is a fixed but usually unknown quantity that describes some feature of the whole target population.


In plain language: a parameter is *the true number* about *the whole group you care about*. It exists. It has a specific value. You usually don't know it.


### Definition: Statistic


A **statistic** is a numerical summary of a sample. It is computed from the data you actually have.


In plain language: a statistic is *the number you got* from *the people you measured*.


A statistic is observable; you can compute it. A parameter is generally not observable; you can only estimate it. The whole job of inference is to use the observable statistic to argue about the unobservable parameter.


This sentence, simple as it sounds, is the entire intellectual architecture of statistics. Read it twice.


## 3.2 Notation: Why Statisticians Use Different Letters


To keep the two kinds of numbers visually apart, the discipline uses different symbols.


Population parameters are usually written with Greek letters. The population mean is $\mu$
Sample statistics are usually written with Latin letters or with hats over the parameter's symbol. The sample mean is $\bar{x}$
The reason for this notational care is exactly the conceptual care it enforces. When you write the equation


$\bar{x} = 54.2$ immediately tells you that the center is observed and the spread is computed from observation; in the contrasting formula $p \pm 1.96 \sqrt{p(1-p)/n}$

---

# Chapter 4: Sources of Error — A Taxonomy


So far we have three foundational distinctions. Chapter 1 set up population vs. sample. Chapter 2 set up variability vs. bias. Chapter 3 set up parameter vs. statistic. Now we need a single map that organizes the kinds of error a study can suffer from, so that the chapters that follow can each occupy a clearly named region of the map.


The map this chapter draws has two layers. At the first split, error decomposes into *sampling error* and *non-sampling error*. At the second split, non-sampling error decomposes into four types: *coverage error*, *response error*, *nonresponse error*, and *processing error*. Each type has its own mechanism, its own diagnostic question, and its own remedy. The chapters of Layers II through V will visit them one by one.


By the end of this chapter you should be able to read a study description and assign each worry you have about it to a labeled box on the map. That ability is the entry credential for everything that follows.


## 4.1 The First Split: Sampling vs. Non-sampling Error


Imagine a study that uses an unbiased random sample (every member of the target population has the same chance of being included) and a perfect measurement instrument (no error in the recorded numbers, no missing responses, no processing mistakes). Even this idealized study would not give the exact population parameter. The reason is that *which* random sample you drew is itself a random outcome. A different toss of the dice would have produced a different sample, and thus a different statistic. The variability of the statistic across hypothetical re-runs of the sampling is what statisticians call *sampling error*.


### Definition: Sampling Error


**Sampling error** is the difference between a sample statistic and the population parameter it estimates, when the sampling mechanism is unbiased — that is, the error attributable purely to *which* random sample happened to be drawn.


In plain language: sampling error is the error that even a perfect study would have, just because it only looked at some of the population and not all of it.


Sampling error has two important features. First, it has a known statistical structure: under random sampling, the distribution of the statistic around the parameter has a predictable shape that we can use to construct margins of error and confidence intervals (Book 2 does this in detail). Second, sampling error shrinks with larger $n$. This is the variability disease of Chapter 2: more data cures it.

---

# Chapter 5: Random Sampling as the Foundation of Inference


We now enter Layer II of the book, which catalogs the ways sampling can go wrong. To diagnose what's wrong, we first need a sharp picture of what *right* looks like. This chapter draws that picture. A reader who can articulate it precisely already knows half of what AP Statistics rewards on study-design questions.


The picture is *random sampling*, and the most common student error is to think of it as something less specific than it is. Random sampling is not "asking whoever happens to be around." It is not "trying to get a mix of people." It is a particular mechanism with a particular mathematical property, and that property is what licenses every inferential claim in classical statistics.


## 5.1 What "Random" Really Means


The word "random" in everyday English suggests arbitrary, haphazard, unplanned. In statistics it means something far more disciplined.


### Definition: Random Sample (Probability Sample)


A **random sample** (more precisely, a *probability sample*) is a sample drawn from the population by a mechanism that gives every element of the sampling frame a known, nonzero probability of being selected.


In plain language: a random sample is one where, before the sampling started, you could have written down for each person on the frame the chance that they would end up in the sample. Not "they had some chance"; a specific, computable chance.


This is a stronger condition than students usually appreciate. Three sub-conditions are buried in it:


1. **The probabilities are known.** Not estimated after the fact. Not assumed. Specified by the design.


2. **The probabilities are nonzero.** No element of the frame is, by design, ineligible for selection. (Elements not on the frame at all have zero probability, but that is a coverage problem from Chapter 4, not a sampling-mechanism problem.)


3. **The probabilities are determined by an explicit randomizing device.** A random-number generator. A physical lottery. A reproducible computer procedure with a stated random seed.


The simplest probability sample is the *simple random sample* (SRS), in which every element of the frame has the same probability of selection, and (in the without-replacement version) every possible sample of the same size is equally likely.


### Definition: Simple Random Sample (SRS)


A **simple random sample** of size $n$
In plain language: every possible sample of size $n$
This formal definition is equivalent to the operational procedure: list the frame, assign each member a number, use a random-number generator to pick $n$
Many other probability sampling designs exist (stratified, cluster, multistage, systematic with random start), and Chapter 9 treats them. For now, the SRS is the conceptual baseline. Every claim about what random sampling does is fundamentally about it.


## 5.2 Why the Mechanism Matters


The reason we are pedantic about the definition is that statistical inference is built on top of it. Every confidence interval, every hypothesis test, every margin of error has, somewhere in its derivation, the assumption that the sample was drawn by a probability mechanism. Without that assumption, the standard errors are wrong. The confidence intervals don't cover at the advertised rate. The hypothesis tests have the wrong false-positive rate.


This is not a small caveat. It is the whole edifice. When you read a study that reports "95% confidence interval" or "p &#x3C; 0.05," you are reading a number that was computed assuming random sampling. If the sampling was not random, the number is wrong, often badly.


The mathematical fact behind this is roughly: under random sampling, the distribution of the sample statistic across hypothetical re-runs of the sampling has a known shape. For sample means, that shape is approximately normal (under the central limit theorem). For sample proportions, the same. The known shape lets us put confidence bounds on the statistic and translate them into bounds on the parameter.


Under non-random sampling, the distribution of the statistic across re-runs is unknown. It might still be roughly normal, or it might be skewed, or it might have a systematic offset (bias). Without the random-sampling assumption, we cannot say. Book 2 (`ap-stats-inference-en`) makes this precise.


So when you see a study saying "we surveyed 500 people from our online panel," and then reporting a 95% confidence interval, you should pause. The panel was not drawn from the general population by a known probability mechanism. The confidence interval is computed *as if* it had been. The number is precise; whether it covers what it claims to cover is a separate question, depending on how the panel was recruited.


## 5.3 Random Sampling vs. Representative Sampling


A frequent point of confusion: students conflate "random" with "representative." These are different, and the difference is one of the most important fine distinctions in sampling theory.


A *random sample* is one drawn by a probability mechanism. A *representative sample* is one whose distribution on the variables of interest matches the population's distribution. Random sampling does not guarantee representativeness for any single sample. It guarantees representativeness on average across many hypothetical samples.


Concretely: if you draw an SRS of size 30 from a population that is 50% male, you will probably get something close to 15 males. But you could easily get 12 or 18. The single SRS is not exactly representative on sex; it is only representative in expectation, averaging across many hypothetical SRSes.


Why does this distinction matter? Because it tells you what to expect from a random sample, and what you cannot expect.


You *can* expect: that the sampling mechanism does not systematically tilt in any direction. Across many studies, the estimates would cluster (on average) around the parameter. The variability around the parameter is predictable from sample size.


You *cannot* expect: that your one realized sample looks exactly like the population. It generally doesn't. Especially in small samples, the realized distribution on any one variable can be quite different from the population's. This is variability, not bias.


A consequence: if you draw an SRS and find that your sample has 12 males instead of the expected 15 in 30, you should not "fix" it by deleting some women and adding some men. That would destroy the random-sampling property. The 12 vs. 15 difference is part of the sampling variability that the inference machinery already accounts for. Trying to enforce per-sample representativeness on top of random sampling actually breaks the math.


The right way to enforce per-sample representativeness on specific known variables is *stratified random sampling*, which Chapter 9 covers. Within strata, the sampling is still random; across strata, the proportions are set by the design rather than by chance.


## 5.4 The Mechanics of an SRS in Practice


How do you actually draw an SRS? The conceptual answer ("number the frame, pick random numbers, sample correspondingly") is easy; the practical implementation has subtleties.


A reproducible recipe:


1. **Specify the frame.** Make an explicit list of every element. If the frame is a database, save a snapshot. If it's a phone directory, freeze it.


2. **Number the frame.** Assign each element an integer from 1 to $N$
3. **Choose a random seed.** Document it. The seed should come from a high-quality source (a hardware random-number generator, or a well-vetted pseudo-random algorithm initialized with an unpredictable seed).


4. **Generate $n$ Use the seed.


5. **Sample the corresponding frame elements.**


Many statistical packages provide commands that do all of this in one step, given the frame and the seed. The point of writing it out is to make clear what each step is doing. The integrity of the SRS depends on every step being implemented correctly.


The deepest practical issue is *the frame*. If the frame doesn't accurately represent the target population, no amount of randomness applied to the frame fixes the coverage problem. Frame quality is upstream of sampling-mechanism quality. Many sampling failures we'll meet in Chapters 6 through 9 are at root frame failures, not randomness failures.


## 5.5 Random Sampling vs. Random Assignment


A second crucial distinction, often confused with the first: *random sampling* is a sampling-mechanism property (how the units got into the study), and *random assignment* is an experimental-design property (how the units were assigned to treatment groups within the study).


These are independent. A study can have random sampling and random assignment, random sampling but not random assignment, random assignment but not random sampling, or neither.


The implications:


- **Random sampling alone** lets you generalize from the sample to the target population (with appropriate inference machinery), but not necessarily make causal claims about treatment effects.
- **Random assignment alone** lets you make causal claims about treatment effects within the sample, but not necessarily generalize them to the target population.
- **Both** is the gold standard for causal-inference-with-generalizability.
- **Neither** is the most fragile case; both generalization and causal claims are at risk.


A typical lab experiment in psychology has random assignment (subjects flipped a coin to determine treatment vs. control) but does not have random sampling (subjects were undergraduates who volunteered for the course-credit study). The experiment's findings are evidence about treatment effects, but the generalizability to "people" is uncertain.


A typical opinion poll has random sampling (probability sample of likely voters) but no random assignment (the poll observes existing political preferences, doesn't manipulate them). The poll's findings generalize to likely voters, but they support only descriptive claims, not causal ones ("voters prefer X" but not "X causes voters to prefer Y").


Chapter 10 will return to this distinction in full, since it is the load-bearing AP Statistics distinction for the Layer III material on confounding.


### Common Misconception


A common student error is to say "the sample was random" when they mean "the sample wasn't deliberately biased." This is a much weaker condition than actually being a probability sample.


For instance: a researcher interviews "the next 100 people who walked into the library." She is not deliberately picking any specific people; the next-100 rule does have a "random" feel. But the sample is not a probability sample of library visitors, much less of the general population. The probability that any particular person is included depends on what time they happened to visit, on whether they were among the first 100 of the day or arrived later, and on the day of the week and time of year. There is no known, nonzero probability assignable to each person in advance. The mechanism is not specified, just unintentional.


The cost: the inference machinery (confidence intervals, hypothesis tests) cannot validly be applied to this sample, even though it "felt random." Calling such samples "random" loses the distinction that makes the word useful.


## 5.6 The Two Things Random Sampling Buys You


To sum up what the foundation actually delivers:


1. **Unbiasedness in expectation.** Across hypothetical re-runs of the sampling, the sample statistic is centered on the population parameter (subject to no coverage error or measurement error). The variability is purely sampling variability, not directional bias.


2. **Computable variability.** The distribution of the sample statistic across re-runs has a known shape (often approximately normal for large $n$


These two properties together let us go from sample to inference. They are absent under non-probability sampling. That is why so many tools of statistical inference simply cannot be applied to non-probability samples without strong additional assumptions.


A growing area of modern statistics is *quasi-randomization* or *model-based inference for non-probability samples*: techniques that try to recover some of these properties by modeling the selection mechanism, weighting respondents to match population characteristics, or imputing the unobserved. These techniques are powerful but rely on assumptions about the selection mechanism that are hard to verify. The cleanest position remains: a probability sample is the foundation; non-probability samples require additional assumptions and yield weaker claims.


## 5.7 Received Reading vs. Diagnosed Reading


A research firm publishes a report: "Based on a survey of 1,200 Americans, 64% support policy X. Margin of error ±2.8 percentage points at 95% confidence."


Received reading: 64% of Americans support policy X, plus or minus about 3%.


Diagnosed reading (using Card #5):


1. *Was the sample drawn by a probability mechanism?* The report should describe the sampling design. If it says "an online opt-in panel of self-selected respondents was used, with quotas to match Census demographics," then the answer is no, despite the quota structure. The margin of error is computed under a probability-sample assumption that doesn't hold.


2. *If it was a probability sample, what was the frame?* A frame of "Americans who could be reached by an address-based survey" is much closer to the implied population than a frame of "Americans on our research panel," and yields a different diagnostic.


3. *The 64% is a statistic.* The population parameter is some other value, plausibly nearby but not necessarily exactly 64%. The ±2.8% captures variability under the probability-sample assumption, not bias.


4. *Sample size of 1,200 with margin ±2.8% is consistent with a properly-designed probability sample with random sampling assumed.* The arithmetic is plausible. But the arithmetic depends on the assumption.


If the methodology section says "we conducted a probability sample of U.S. households using address-based sampling, with a 24% response rate weighted to Census benchmarks," that's a defensible probability sample. If it says "we ran the survey through our online panel, with quotas," that's a non-probability sample dressed up with probability-sample inference. The same headline number means very different things in the two cases.


## 5.8 Where This Issue Showed Up Recently


In the 2020 to 2024 period, polling-industry methodologists openly debated the move from probability-sample telephone polls to non-probability online-panel polls. The transition was driven by cost (online panels are far cheaper) and by the collapse of response rates on telephone surveys (often below 5%).


Online panels are not probability samples in the strict sense: panelists were recruited through various means (online ads, partnerships with reward sites, organic signup), and the probability that any given individual is in the panel cannot be computed in advance. The traditional inference machinery does not directly apply.


The industry developed *calibration weighting* to compensate. Respondents are weighted to match Census-known demographic distributions (age, sex, race, education, region). After weighting, the sample looks like the U.S. population on those known variables. The implicit assumption is that, conditional on those variables, the panelists are representative on the outcome of interest (vote intention).


This assumption is sometimes right and sometimes wrong. The 2020 polling miss appears to have been partly an instance of this assumption failing: even after weighting on demographics, the panelists were systematically different from non-panelists on political dimensions. The methodology has improved since then but still cannot exactly replicate what random sampling delivers.


The diagnostic lesson is not that online panels are useless. They are valuable and increasingly the only practical option for some kinds of survey work. The lesson is that the inference machinery developed for probability samples does not apply automatically to non-probability samples, and reports that use the machinery on non-probability data are making assumptions that should be stated and questioned.


## 5.9 Adding to the Diagnostic Card


> **Card #5 (Ch 5).** Was the sample drawn by a random (probability) mechanism whose probabilities can be stated explicitly? If not, what mechanism was used, and what assumptions are being made when the analyst computes margins of error and confidence intervals?


With Cards #1 through #5, you have a structured opening sequence: population/sample, variability/bias, parameter/statistic, error-source taxonomy, and now the randomness-of-sampling foundation. The rest of Layer II (Chapters 6 through 9) catalogs the ways the foundation gets violated.


## 5.10 Exercises


### Concept Check


**Q1.** For each sampling procedure, decide whether it produces a simple random sample, a different kind of probability sample, or a non-probability sample. Explain briefly.


(a) A researcher numbers all 4,000 students at a high school and uses a random-number generator to pick 200 of them.


(b) A market-research firm sets up a kiosk at a mall and invites passers-by to participate.


(c) A nationwide poll uses random-digit dialing of landline and cell-phone numbers, then weights responses to match Census demographics.


(d) A teacher selects the 5 students sitting closest to her desk.


(e) A clinical trial randomly assigns volunteers (who responded to recruitment ads) to treatment or placebo.


Hint
Ask: is there a known probability of selection for each element of the target population's frame?


**Answer:**


(a) SRS. The frame (4,000 students) is explicit, each has a known probability $200/4000 = 1/20$
(b) Non-probability sample. The probability of any specific person being at the mall at that time and being invited is not specified and depends on unobserved factors (mall traffic, demographics of mall-goers, the researcher's invitation choices).


(c) Probability sample, but not an SRS. The sampling involves random-digit dialing (a probability mechanism for phone numbers), but the resulting respondents are not equally likely (people with multiple phones are more likely, and weighting compensates for differential probabilities and nonresponse). It's a probability sample with a more elaborate design than SRS.


(d) Non-probability sample (convenience sample). The probability of selection depends on seating position, which is not known in advance for analytic purposes.


(e) The volunteers are a non-probability sample (they self-selected by responding to ads), but the assignment to treatment vs. placebo is random. The trial has random assignment but not random sampling. Causal claims about treatment effects within the sample are licensed; generalization to the population requires additional argument.


**Q2.** Why is a probability sample with known probabilities better than a "convenience sample that happens to look representative on age, sex, and race"?


Hint
Think about what makes a sample representative on the *outcome* variable, not just the demographic variables.


**Answer:** A probability sample is unbiased in expectation on every variable, including ones the analyst did not measure or did not think to check. A convenience sample matched to known demographics might be unbiased on age, sex, and race but biased on the outcome of interest in some way that's correlated with how the sample was recruited (e.g., people who use the recruiting channel may have particular political views, lifestyles, or behaviors that aren't captured by demographic weighting). The probability sample's unbiasedness extends to all variables; the convenience-sample's matched representativeness only extends to the variables the analyst chose to match on.


In practice this means: a convenience sample is only as good as the analyst's model of which variables matter. A probability sample is good even when the analyst's model is wrong, because the randomness itself does the work.


**Q3.** A pollster surveys 800 Americans. The margin of error is reported as ±3.5 percentage points. What assumption is the ±3.5 making? What would invalidate it?


Hint
Where does the ±3.5 come from mathematically?


**Answer:** The ±3.5 is computed under the assumption that the 800 are a simple random sample (or equivalent probability sample) from the target population, that there is no non-sampling error, and that the underlying proportion is somewhere in the range that gives standard-error roughly $\sqrt{p(1-p)/n} \approx \sqrt{0.25/800} \approx 0.0177$≈0.0177

---

# Chapter 6: Selection Bias — When the Sample Isn't Random


A consulting firm surveys its clients about how they found the firm. About 88 percent say "by personal recommendation," and the firm uses this number in its marketing as evidence that personal referrals drive their business.


The number is true about the people who answered the survey. It is almost worthless as a guide to marketing strategy. The reason is that the firm only surveyed the clients they had. The people who *didn't* hire the firm, for whatever reason, are not in the sample. Personal recommendations may drive client acquisition; they may not; the survey is incapable of telling them apart, because the very fact that someone is a client is correlated with whatever mechanism brought them to the firm.


This is *selection bias*. It is the most general and most common failure of sampling, and the rest of the failures we'll meet in this layer are special cases of it. By the end of this chapter you should be able to identify the mechanism in any study description that suffers from it.


## 6.1 The General Mechanism


### Definition: Selection Bias


**Selection bias** arises when the procedure for including units in the sample is correlated with the outcome being studied, so that the sample's distribution on that outcome systematically differs from the population's.


In plain language: selection bias is what happens when *being in the sample* depends, even partly, on the thing you're trying to measure.


The defining feature is the correlation between the selection mechanism and the outcome. If the mechanism is independent of the outcome (the case of random sampling from a complete frame), no selection bias. If the mechanism nudges sample inclusion in any direction that correlates with the outcome, selection bias is operative.


The mechanism can be subtle. The consulting firm's clients self-selected by hiring the firm. Once hired, they had a reason to engage with the post-engagement survey. People who almost hired the firm but didn't are not in the sample. People who never heard of the firm are not in the sample. Each of these absences is structured by the same forces that connect potential clients to the firm.


A useful diagnostic phrasing: *what mechanism brought a unit into the sample, and is that mechanism independent of the outcome being studied?* This question, asked rigorously, surfaces selection bias in almost every case where it's present.


## 6.2 Three Common Patterns


Three patterns of selection bias appear frequently enough that they deserve their own names. Recognizing them by name shortens the diagnostic time.


### 6.2.1 Convenience Sampling


The researcher samples whoever is easiest to reach.


Examples: a journalist interviewing tourists in a downtown plaza about urban life; a student researcher polling friends from her social network about study habits; a business surveying customers who walked into the store last Tuesday.


The bias mechanism: who is easiest to reach is correlated with characteristics that often matter for the outcome. Tourists are different from residents on what they think about urban life. The student's friends are similar to her on demographics, interests, and likely study habits. Tuesday customers may differ from weekend customers.


Convenience samples are not useless for all purposes. They can be valuable for exploratory work (generating hypotheses), for testing instruments (does the survey work logistically?), or for cases where the population is so homogeneous that any small subset is roughly representative. The danger is when convenience samples are presented as evidence for population claims.


### 6.2.2 Sampling on the Dependent Variable


The researcher samples units based on the very outcome being studied, then computes the rate of that outcome within the sampled units.


This is structurally circular and almost always wrong, but it is surprisingly common in popular discourse. Examples: studying successful companies (sampling on success) to figure out what causes success; interviewing surviving entrepreneurs (sampling on survival) to determine why most entrepreneurs succeed; profiling people who won the lottery (sampling on winning) to figure out how to win the lottery.


The bias mechanism is total. If you sample on the outcome, the outcome's prevalence in the sample is 100 percent, and any feature shared by sample members will appear to be associated with the outcome. The "lessons from successful companies" framing falls into this trap relentlessly. The features of successful companies are not the features that *caused* their success unless you compare them to features of unsuccessful companies. Chapter 18 will treat the special case of this pattern that arises through *survivorship*.


### 6.2.3 Self-Selection into Observable Data


The researcher uses data that exists because someone chose to generate or share it. Examples: app users (chose to download); social-media posters (chose to post); customers who left reviews (chose to review); patients who sought medical care (chose to come in); respondents to surveys (chose to respond).


The bias mechanism: the choice to enter the data correlates with characteristics of the chooser. App users are different from non-users on whatever drove the choice. Posters differ from non-posters on whatever drove posting. The correlation is usually quite large for outcome variables that the choice itself sorted on.


Chapter 7 will treat *voluntary response bias* as the named special case where the choice is specifically "to respond to a survey." Chapter 8 will treat *undercoverage* as the structurally related case where the choice is "to use a particular technology" that the frame depends on. Both are instances of self-selection.


## 6.3 The Signature of Selection Bias


A useful test: when selection bias is operative, the *sample's group-mean differs from the population's group-mean on the variable being measured*. This is a tautology, but it points to a diagnostic strategy: if you can estimate the population's group-mean by some other means, you can detect the bias by comparing.


Example: the consulting firm could compare its client sample to a probability-sample survey of businesses asking how they choose consultants. If the client sample shows 88 percent referrals and the probability-sample shows 35 percent, the difference is informative. The client sample is over-representing referral-driven clients (perhaps because referral clients are stickier and more likely to fill out post-engagement surveys, or perhaps because of the firm's actual reliance on referrals). Either way, the gap is the bias.


In practice you rarely have a parallel probability-sample to validate against. The diagnostic question then becomes hypothetical: *if you could draw a probability-sample, how much would the result differ from your selection-biased sample?* The answer is "you don't know," and that's the point. The bias is unknown in magnitude when you can't measure it. The honest stance is to report the bias's mechanism and refuse to treat the selected sample's number as a population estimate.


## 6.4 Selection Bias vs. Confounding


A vocabulary distinction important for Layer III: selection bias and confounding are different. Selection bias is a *sample-level* problem: who is in the sample versus who is not. Confounding is a *comparison-level* problem: within the sample, what other variables explain the apparent association?


A study can have selection bias without confounding: a non-random sample of business owners is measured on profit margin, and the average is reported. There's no comparison being made; just an estimate. The estimate is biased by sample selection but there's no confounder of an association.


A study can have confounding without selection bias: a probability sample of adults is asked about exercise and diabetes; an association is reported; the association may be confounded by socioeconomic status. The sample is fine; the causal interpretation of the association is the problem.


A study can have both, of course, and most observational studies do. Chapter 11 takes up confounding in detail.


The point of separating them here: when you're diagnosing a study, classifying the problem precisely lets you bring the right tool. "This study is biased" is too vague; "this study has selection bias from voluntary response, and any causal claim it makes about its association is additionally subject to confounding" is precise enough to suggest remedies.


## 6.5 The Recovery Question


When selection bias is present, can it ever be partially corrected?


Sometimes. Three categories of remediation exist.


1. **Reweighting.** If you can identify the variables on which the sample differs from the population (using external benchmarks), you can give heavier weight to under-represented subgroups in the sample. This works if the variables you re-weight on capture the selection mechanism. If they don't, weighting helps only on the matched dimensions and the residual bias remains.


2. **Modeling the selection mechanism.** If you can describe the probability of selection as a function of observed variables (and unobserved variables you're willing to assume something about), you can adjust the analysis. *Heckman selection models* and *propensity-score weighting* are examples. They make strong assumptions.


3. **Better sampling.** If feasible, replace the biased mechanism with a probability sample. This is the cleanest fix but often the most expensive.


In the AP Stats vocabulary, you should be ready to say which of these is being attempted and what assumptions it requires. The free-response questions sometimes ask whether a suggested remediation will fix the bias, and the answer depends on whether the remediation actually targets the mechanism.


### Common Misconception


A common student error: assuming that a "biased sample" automatically over-estimates the outcome of interest. The direction of bias depends on the mechanism, not on a generic rule.


A consulting-firm sample over-represents referral-driven clients if referral clients are more likely to engage with post-engagement surveys. But if the firm's marketing-driven clients are angrier and more likely to fill out feedback, the same sample could over-represent marketing-driven clients. Whether the 88 percent referral figure is too high or too low compared to the population proportion depends on these mechanism details, which are usually not knowable from inside the study.


A more careful framing: the sample's number is *systematically off* in some direction, and characterizing that direction requires modeling the selection mechanism. The number is not "probably high" or "probably low" by default.


## 6.6 Received Reading vs. Diagnosed Reading


A productivity blog post: "Founders who get up before 5 a.m. are 3.4 times more likely to grow their company to over 1 million USD in revenue."


Received reading: Early rising causes startup success.


Diagnosed reading: The data underlying the 3.4-fold claim was collected by surveying founders who had publicly self-identified as early risers (perhaps through industry interviews, podcast appearances, or social-media posts). These founders were then categorized by whether their companies passed 1 million USD in revenue. The 3.4-fold figure is the ratio of revenue-passing rates within the early-rising sample to revenue-passing rates among "all founders" (probably from a separate national-statistics source).


The selection bias is severe. Founders who publicly identify as early risers are not a random sample of founders. They are founders who (i) are visible enough to be surveyed (already self-selected on success), (ii) chose to make their schedule public (chose to associate themselves with a productivity narrative), and (iii) had something to say about it (more likely if they believe early rising helped them). Each step selects on success. The 3.4-fold figure may reflect the actual effect of early rising, or it may reflect that successful founders are more likely to attribute their success to a habit they perform and to publicize the attribution.


A causally clean comparison would require a probability sample of founders (regardless of whether they publicized their schedule), comparison of early-rising vs. late-rising founders, and adjustment for confounders like industry, prior funding, and team size. The blog post's claim does not support the causal interpretation it invites.


## 6.7 A Pattern That Recurs in Reporting


In the years after the pandemic, multiple news pieces reported on "remote-work success" by surveying companies that had publicly committed to remote-first work. The companies were typically tech firms that had been profitable through the pandemic and had announced their remote policies in industry press.


A typical claim: "Companies that went remote saw productivity increase by 19 percent."


The selection mechanism: the sample frame was "companies that publicly announced remote-first commitments and were willing to share productivity data." This frame selects on two correlated outcomes: surviving the pandemic (still being a company in 2022) and being confident enough about their remote-work productivity that they wanted to share it.


Companies that went remote and then went out of business or quietly reversed the policy are not in the sample. Companies that went remote and saw productivity drop but kept the policy for non-productivity reasons (employee retention, cost savings) are likely not in the sample. The 19 percent figure is essentially the productivity gain among the subset of companies for whom the remote experiment worked well enough to publicize.


A diagnosed reading would note that the comparison group ("non-remote companies" or "the company itself, pre-remote") is also selected. Without a counterfactual that accounts for what would have happened to these companies without the policy, the 19 percent is a within-selected-sample figure and cannot be generalized to "if your company went remote, productivity would increase by 19 percent."


This is the same logical structure as the early-rising founders example: sampling on success while interpreting the result as the cause of success. The pattern is so common in the popular productivity literature that it is worth recognizing as a category, not just as one mistake.


## 6.8 Adding to the Diagnostic Card


> **Card #6 (Ch 6).** What mechanism connects being in the sample to the outcome being studied? Is the mechanism independent of the outcome (random sampling from a complete frame), or does the outcome itself influence selection?


This is the core selection-bias question. It applies to every study using a non-probability sample, and to many studies using probability samples with non-trivial nonresponse. With Card #6 in hand, you can name the upstream mechanism behind most of the failures Chapters 7, 8, and 18 will treat in detail.


## 6.9 Exercises


### Concept Check


**Q1.** For each scenario, identify the selection mechanism and predict the likely direction of the bias.


(a) A reporter interviews customers leaving a hot restaurant about local dining trends.


(b) A music streaming service analyzes the listening habits of users who have not yet canceled their subscription, to predict overall user satisfaction.


(c) A nonprofit surveys volunteers (people who chose to volunteer) about civic engagement in their community.


(d) An online forum hosts a debate about whether parents should homeschool their children. The site analyzes the comments and concludes that "60% of parents support homeschooling."


Hint
Each scenario has a clear selection mechanism. Identify what that mechanism is correlated with.


**Answer:**


(a) Mechanism: customers at this particular restaurant on this day. Correlation: they chose this restaurant, which probably means they like trendy dining venues or were enticed by this restaurant's marketing. Direction: their reports about "local dining trends" likely over-represent the kind of dining the chosen restaurant exemplifies and under-represent more conventional dining.


(b) Mechanism: only non-cancelers are in the sample. By definition, the most dissatisfied users (the ones who canceled) are entirely missing. Direction: satisfaction estimates are biased upward, possibly by a lot.


(c) Mechanism: people who volunteer are people who are already engaged in their community. The sample under-represents disengaged people. Direction: civic-engagement estimates are biased upward.


(d) Mechanism: only forum visitors who chose to comment are in the sample. People who feel strongly are more likely to comment; people who don't visit homeschool-related forums are entirely absent. Direction: probably overestimates pro-homeschool sentiment (since the forum likely has a pro-homeschool tilt by self-selection of participants).


**Q2.** A friend says: "We don't have selection bias in our study; we used 4,000 customers and got a precise number." How do you respond?


Hint
This re-uses the lesson from Chapter 2 in the selection-bias context.


**Answer:** Sample size doesn't fix selection bias. The 4,000 are customers, which means they self-selected by becoming customers. Their characteristics (and their responses to whatever you measured) reflect the customer-selection mechanism. Increasing to 40,000 customers would just produce a tighter estimate of the same biased quantity. To address selection bias, you'd need to compare customers to non-customers, or to draw a sample from a frame broader than the customer base.


**Q3.** Explain the difference between selection bias and confounding in one sentence each.


Hint
Selection is at the level of sample inclusion; confounding is at the level of comparison within the sample.


**Answer:** Selection bias is a sample-level problem in which the inclusion of units in the sample is correlated with the outcome being measured, so the sample's average on that outcome differs systematically from the population's. Confounding is a comparison-level problem in which a third variable is associated with both the exposure of interest and the outcome, so the observed association in the sample mixes the genuine effect of the exposure with the effect of the confounder.


### Application Problems


**Q1.** A management consulting firm publishes a study titled "Habits of Highly Effective Leaders." The study surveyed 800 executives at companies in the Fortune 1000 about their morning routines, daily schedules, and management practices. The study concludes that "leaders who maintain a structured 6-step morning routine are 47% more likely to be promoted to C-suite within five years."


(a) Identify the selection mechanism that produced the 800-executive sample. Why is it not a probability sample of "leaders"?


(b) Decompose the 47% claim into the parts that selection bias and that confounding contribute to. Which is the larger worry?


(c) Sketch a study design that would more credibly test whether morning routines causally affect promotion.


Hint
The frame ("executives at Fortune 1000 companies") is already a selection on success. Add to this the selection of who agreed to participate in the survey.


**Answer:**


(a) The frame is "executives at Fortune 1000 companies who agreed to participate in this survey." Compared to a hypothetical target population of "all current and aspiring leaders," this frame selects on (i) corporate success large enough to be Fortune 1000, (ii) being in an executive role at such a company, (iii) willingness to participate in a consulting-firm survey. Each step over-represents people who have already succeeded. It is not a probability sample of leaders; it is a sample of already-successful leaders.


(b) Selection bias: the 800 are all leaders who reached an executive role at a Fortune 1000 company, so the sample's distribution on "promoted to C-suite within five years" already conditions on a prior selection step. We don't see leaders who tried a structured 6-step morning routine and didn't make it to the executive ranks at all. We don't see leaders who tried it and quit their companies. The sample is selected on success twice over.


Confounding: even within the selected sample, leaders who maintain a 6-step morning routine likely differ from those who don't on traits that also predict promotion (conscientiousness, self-discipline, ambition, hours worked). The 47% may reflect these confounders rather than the routine itself.


The selection bias is the more fundamental problem; without it, we could at least make causal inferences about the role of the routine within the selected population. With it, even the within-sample association is computed on a population whose distribution doesn't match the target.


(c) A more credible test: take a probability sample of mid-level managers in a wide range of companies (not selected on Fortune 1000 status) and follow them prospectively for several years. Randomly assign half of them to a structured 6-step morning routine (with active support), and half to a control. After five years, measure promotion rates in each arm. This combines random sampling (generalizable) with random assignment (causal). It is much more expensive than the consulting-firm survey and would not produce a headline-friendly result quickly, but it's the only design that supports the causal claim.


A weaker but feasible alternative: a probability sample of mid-level managers, observed (not randomly assigned), with measurement of morning-routine habits and follow-up on promotion, plus adjustment for measured confounders. This would still leave residual confounding but at least addresses the selection bias.


**Q2.** A health magazine reports: "People who attend yoga classes weekly report 35% less stress than the general population."


(a) Identify the two upstream selection mechanisms in this comparison. What is each correlated with?


(b) Suppose you wanted to know whether yoga *causes* lower stress. What selection-free comparison would you want? What's the cleanest study you could imagine running?


(c) Reword the claim into a form that the data actually licenses.


Hint
The "yoga-class attendees" are one selected sample. The "general population" is the comparison. Both have selection mechanisms operating.


**Answer:**


(a) The yoga-class attendees are people who chose to start and continue attending yoga. This selection is correlated with health-consciousness, free time, ability to afford classes, openness to mind-body practices, prior stress levels (low-stress people may be more likely to start yoga; high-stress people may be more motivated to start; either correlation matters). The "general population" measurement, depending on how it was collected, has its own selection mechanism, but is likely closer to a probability sample.


The 35% stress gap between these two groups confounds the actual stress-reducing effect of yoga with the pre-existing stress level of people who choose to attend yoga.


(b) A selection-free comparison: randomly assign a probability sample of adults to either attend yoga weekly or to a control activity (or no intervention) for some period, and measure stress at the start and end. The cleanest study would also blind participants if possible (impossible for yoga, but a "wait-list control" or "alternative meditation control" can work).


(c) A licensed restatement: "Among people who chose to attend weekly yoga classes (a non-random sample), self-reported stress is 35% lower than a general-population benchmark. The 35% combines the effect of yoga, the effects of correlated lifestyle choices, and the pre-existing characteristics of people who choose to attend yoga; the share attributable to yoga itself cannot be inferred from this comparison."


### Think Deeper


**Q1.** Many popular books on success take the form "the 7 habits of highly successful people," derived from interviews with successful people. Why is this format almost always selection-biased, and what would an analogously rigorous comparison look like?


**Discussion:** This is the most-purchased selection-biased category of nonfiction.


The structural problem: the interviews are conducted with people who are already successful. Their habits are then identified as "what successful people do." But the same habits are likely shared by many unsuccessful people too (unsuccessful early risers exist; unsuccessful goal-setters exist; unsuccessful note-takers exist). Without a comparison to unsuccessful people, the "habits of the successful" framing is just "things successful people happen to do," which is not evidence that those things caused or even contributed to the success.


A rigorous comparison would require: a probability sample of people in the relevant population (entrepreneurs, scientists, athletes), measurement of habits, and follow-up on outcomes. The result would be expressed as "habits associated with higher rates of success, controlling for other variables." It would be much less compelling rhetorically. The habits would often not be the ones popular books emphasize. The habits with the largest associations would often be uninteresting (family wealth, prior education, networks of connections), which is why these books don't focus on them.


The deeper lesson: the format itself implies selection bias. Any time a book uses a sample defined by success to identify the causes of success, it has built in the bias. Replacing the format requires a comparison sample, which is rarely as marketable.


**Q2.** Suppose you encounter a research paper that uses a probability sample but has a 13% response rate. Is the resulting sample still a probability sample for the purposes of inference? Why or why not? What additional analysis would the paper need to do to defend the inference?


**Discussion:** The 13% response rate makes the "probability sample" inference questionable, but the problem is recoverable in some cases.


Strictly speaking, the realized sample is not a probability sample. The 13% who responded are a self-selected subset of the chosen sample, and the probability of any individual being in the realized sample is the joint probability of being chosen *and* responding. The "responding" half is not under the researcher's control and not random in the relevant sense.


What the paper would need to do to defend the inference: (i) compare respondents to non-respondents on observable variables (using administrative records of the chosen sample, if available); (ii) weight respondents to match population characteristics on those variables; (iii) discuss what unmeasured variables might still differ between respondents and non-respondents and what the residual bias could look like. The defense is necessarily partial because the weighting only adjusts on observed variables, and the bias from unobserved variables remains.


A subtler analysis: compare *early respondents* to *late respondents* (those who needed multiple contacts). If they differ on the outcome, that's evidence that nonresponse-related selection is operative. If they're similar, that's evidence (not proof) that the bias is smaller.


The cleanest position: a 13% response rate is concerning enough that the paper should frame its result as "the relationship in respondents was X" rather than "the population relationship is X." The reader should treat the inference as suggestive but not authoritative, and the paper should be transparent about which it is. Many published papers fail to do this and present their results as authoritative.


This is the same diagnostic move we'll see in Chapter 17 (under the broader missing-data framing). For now: response rate is a critical quality metric, and 13% should trigger heavy diagnostic skepticism even when the original sampling design was a probability sample.


## Chapter Summary


This chapter introduced selection bias as the general failure of sampling: when the mechanism that includes units in the sample is correlated with the outcome being studied. We saw three named patterns (convenience sampling, sampling on the dependent variable, and self-selection into observable data), each with its own diagnostic signature.


We distinguished selection bias (a sample-level problem) from confounding (a comparison-level problem, which Chapter 11 will treat). We sketched the remediation options (reweighting, modeling, better sampling) and noted that each has assumptions that should be stated explicitly.


We added Card #6 to the Diagnostic Card: name the mechanism that connects sample inclusion to the outcome, and ask whether the mechanism is independent of the outcome.


Chapters 7, 8, and 18 will treat three named special cases of selection bias in detail. Chapter 7 takes voluntary response as the explicit-choice case. Chapter 8 takes undercoverage (frame failure) and nonresponse (response failure) as the upstream/downstream framing. Chapter 18 takes survivorship as the case where the missing units are missing because they didn't survive.


Underneath all of these, the diagnostic question remains the same one we named in §6.8. Asking it carefully, every time, is much of what AP Statistics rewards on study-design free-response items, and much of what statistical literacy in the world demands.


---

© Socratopia — socratopia.app← PreviousRandom Sampling as the Foundation of InferenceNext →Voluntary Response Bias — Why Opt-In Polls Are Worthless•*Card #6 is now in your pocket — name the mechanism that ties sample inclusion to the outcome. Want to grab a recent news headline and practice using the card together on a real claim?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 7: Voluntary Response Bias — Why Opt-In Polls Are Worthless


A local news station runs an evening segment about a controversial city ordinance. At the end, the anchor reads the camera: "Text YES to 12345 if you support the ordinance, NO if you oppose it. We'll share results at 11 o'clock." Two hours later, the anchor reports: "62% of you said NO. The voice of the people has spoken."


The 62% is computed correctly from the texts received. Approximately none of what the anchor said about it is true. The "voice of the people" was not asked. A subset of viewers who happened to be watching the segment, who had strong enough feelings to text, and whose feelings happened to be negative enough to motivate texting, was asked. The 62% describes that subset. It is not an estimate of any larger group's opinion.


The mechanism is *voluntary response bias*, the most common form of selection bias in popular contexts. This chapter takes it up in detail. Like all chapters in this layer, it is partly an exercise in naming a specific failure mode so you can recognize it on sight.


## 7.1 The Defining Mechanism


### Definition: Voluntary Response Bias


**Voluntary response bias** arises when sample inclusion depends on the unit deciding to participate, and the decision is correlated with the outcome being measured.


In plain language: voluntary response bias is what happens when *people pick themselves* to be in your sample, and the picking is influenced by the very thing you're asking about.


It is a special case of selection bias (Chapter 6), where the selection mechanism is explicitly "the unit chose to be in." The decision is correlated with the outcome whenever the outcome itself affects the decision to participate. Two engines are usually at work.


**Engine 1: Intensity of opinion.** People with strong opinions are more likely to participate than people with mild opinions. A 5-minute survey about a city ordinance feels worth doing if you feel strongly about it. If you don't, the survey is just an interruption. Across many participants, this produces a sample dominated by people at the extremes of the opinion distribution. The middle of the distribution is missing.


**Engine 2: Issue-specific motivation.** People with one particular kind of opinion are more likely to participate than people with the other kind. If a survey is framed as "tell the city government how you feel about this ordinance," the people most likely to respond are those who want to influence the government. Whether that direction is for or against depends on the framing and on which side feels more politically activated. Either way, the sample's distribution is shifted away from the population's distribution.


Both engines operate in most voluntary-response settings. The combined effect is often very large: the sample's mean on the outcome can differ from the population's by 20 to 40 percentage points or more, in unpredictable directions.


## 7.2 The Most Common Manifestations


Voluntary response bias takes several common forms, each worth recognizing by sight.


### 7.2.1 Opt-In Online Polls


A website asks visitors to vote on a question. Only people who are on the website that day, and who choose to vote, are in the sample. The "online poll" results headline on the website may be reported as if it were a survey of "Americans" or "voters" or "consumers."


These results are essentially worthless as estimates of population opinion. They are valid only as descriptions of the small subset of website visitors who voted. The subset is not random and is almost always skewed by both intensity and issue-specific motivation.


A particular pathology: organized campaigns sometimes flood opt-in polls with coordinated voters from one side. The "60% YES" result then reflects the coordination, not even the website-visitor subset's views.


### 7.2.2 Call-In Radio Polls


A radio host invites listeners to call in with their views. Only listeners who are tuned in, who have a working phone, who don't mind waiting on hold, and who feel motivated to speak publicly are in the sample. The mechanism layers intensity, demographic selection (who listens to this particular show at this hour), and willingness-to-engage. The resulting "75% of callers agreed" should not be interpreted as anything about populations larger than callers.


### 7.2.3 Mail-In Surveys With No Outreach


Some surveys send out questionnaires by mail (or email) and rely on respondents to complete and return them, with no follow-up to nonrespondents. Response rates can be very low (5 to 10 percent), and the respondents are self-selected by motivation to respond.


This is the design pattern that caused the 1936 *Literary Digest* polling disaster discussed in Chapter 2. It also describes a substantial fraction of contemporary "customer satisfaction" surveys, where a low response rate produces a self-selected sample whose composition cannot be inferred without external data.


### 7.2.4 Social Media "I Asked My Followers"


A social-media user posts a poll to their followers. Only followers who saw the post (a fraction depending on platform algorithms) and chose to vote are in the sample. The user's follower base is already a non-random subset of any larger population. The result is doubly selected.


This pattern is increasingly common in research-adjacent writing and in market-research contexts. The reported "78% of my followers prefer X" can be a reasonable description of the responding-follower subset, but it is not a population estimate, and presenting it as one (which articles sometimes do) is misleading.


### 7.2.5 Online Product Reviews


Customers who purchased a product can choose to leave a review. The average rating is computed from reviews left. The mechanism: customers who loved or hated the product are far more likely to leave a review than customers who were indifferent. The average rating reflects the rating-leaving subset.


Chapter 18 will return to this case in the context of survivorship; for now, the relevant point is that the mechanism is voluntary response, the average is precise (often computed from thousands of reviews), and the average can be quite far from what a probability sample of buyers would produce.


## 7.3 The "n = 200,000" Fallacy


A defining feature of voluntary-response polls is that they often have large $n$
The large numbers create an aura of authority. "200,000 people can't be wrong." The marketing logic is straightforward: precision scales with $\sqrt{n}$, and 200,000 is a very precise number.

---

# Chapter 8: Undercoverage and Nonresponse Bias


A state department of labor produces monthly unemployment statistics. The official rate is built from a probability sample of about 60,000 households selected from a frame based on Census records. The methodology is exemplary by every standard of survey practice. And yet, in the spring of 2020, the official unemployment rate undercounted actual joblessness by several percentage points.


Two mechanisms produced the gap. The frame, although excellent for residential households, did not adequately capture people who had lost housing, were couch-surfing, or had moved in with relatives. They were in the target population (people who could be employed and were not) but not on the frame (they had no clear household address to be sampled at). This is *undercoverage*. Separately, of the households on the frame who were chosen for the sample, response rates fell during the pandemic, and non-responding households differed systematically from responding ones on labor-market outcomes. This is *nonresponse bias*.


These are two of the four non-sampling errors from Chapter 4's taxonomy. They are closely related (both about people missing from the realized sample) but distinct (the missingness happens at different stages of the sampling process). This chapter takes them up in detail.


## 8.1 The Two Stages of Sample Realization


A useful way to organize the discussion: a sample's path from target population to data table has at least four stages.


```
Target population
    │
    ↓  (frame construction)
Sampling frame
    │
    ↓  (sample selection)
Chosen sample
    │
    ↓  (response process)
Realized sample
    │
    ↓  (analysis)
Final dataset
```


Coverage error (Chapter 4) arises at the first arrow: the frame fails to match the target population. Undercoverage is the specific case where the frame is missing some target-population members. Overcoverage is the case where the frame includes non-members; less common.


Nonresponse error (Chapter 4) arises at the third arrow: the chosen sample does not all respond. Some chosen units provide no data, or only partial data, and the realized sample is a subset.


This decomposition is essential for thinking about remediation. To fix undercoverage, you have to fix the frame, which is upstream. To fix nonresponse, you have to fix the response process, which is downstream. The remedies don't substitute for each other.


## 8.2 Undercoverage


### Definition: Undercoverage


**Undercoverage** is a coverage error in which the sampling frame fails to include some members of the target population, so they have zero probability of being selected into any sample.


In plain language: undercoverage is the people you can't reach because they're not on your list.


The signature of undercoverage: it operates *before* any randomization. No matter how perfectly you sample from the frame, the missing population members are absent. They contribute nothing to the sample's average. If they differ from the on-frame population on the outcome variable, the sample's average is biased.


A typical undercoverage example: a phone survey uses random digit dialing of landline phones in 2024. The frame is landline-phone owners. The target population is, say, "U.S. adults." Adults who own only cell phones are systematically absent. They tend to be younger and more politically progressive than landline owners. The frame's coverage gap pushes the survey's estimates toward older, more conservative respondents.


The pandemic-unemployment example at the start of this chapter is a less obvious case. The frame (Census-based household records) is normally a very good match to the target population. During the pandemic, however, housing instability moved many people off the frame in ways that correlated with unemployment risk. The frame was no longer matching the target population on the variable of interest, and the gap had grown to non-trivial size.


### 8.2.1 Frame Quality Is the Bottleneck


Undercoverage is the case Chapter 2 §2.3 already named: a bias mechanism, not a variability mechanism, so more data drawn from the same frame doesn't help. The remediation is upstream — a better frame.


Building a better frame is often expensive. For a national household survey, it means moving from random digit dialing to address-based sampling (more expensive, slower) or to in-person enumeration (much more expensive, slower still). Each frame improvement closes some coverage gap but typically doesn't close all of them. The Census itself, which is the gold-standard frame, has known coverage gaps (specific subpopulations are systematically undercounted in each decennial census).


The honest acknowledgment: every frame has some undercoverage. The diagnostic question is not "is there undercoverage" (almost certainly yes) but "is the undercoverage large enough to matter for the inference being made, and is it on a dimension correlated with the outcome."


### 8.2.2 Diagnosing Undercoverage


A useful diagnostic move: identify the frame explicitly and ask what's missing from it.


A frame of "registered voters" misses people who are eligible but not registered. They differ from registered voters on most political and demographic dimensions.


A frame of "social security numbers" misses non-citizens, recent immigrants, undocumented residents, and some homeless adults. They differ from on-frame people on labor-market and social-services outcomes.


A frame of "patients seen at this hospital network" misses people in the catchment area who get care elsewhere, who can't afford care, or who don't seek care. They differ from on-frame patients on healthcare-utilization outcomes and on health outcomes.


A frame of "U.S. residents with home internet access" misses households without home internet (rural, low-income, elderly disproportionately). They differ from on-frame households on technology use, education, and many other dimensions.


Each of these undercoverage gaps may or may not matter for a specific question. The diagnostic discipline is to identify the gap and then ask whether it matters.


## 8.3 Nonresponse Bias


### Definition: Nonresponse Bias


**Nonresponse bias** is the bias that arises when some chosen sample members do not provide data, and the missing data are systematically related to the outcome being measured.


In plain language: nonresponse bias is what happens when the people you couldn't get to answer are different from the people who did.


Note the qualifier "systematically related to the outcome." If non-responders are similar to responders on the outcome, the absence is benign (the realized sample's average is approximately the same as the chosen sample's average would have been). If they differ on the outcome, the absence is biased.


The diagnostic question: *what's plausibly different between people who responded and people who didn't, with respect to the variable being measured?*


### 8.3.1 Response Rates and Their Decline


Response rates on U.S. surveys have declined sharply over the past two decades. Phone-survey response rates have fallen from above 30% in the early 2000s to often below 5% by the 2020s. Mail-survey rates have similarly declined. Even high-budget academic surveys often see rates well below 50%.


The decline has multiple causes: caller-ID making it easier to ignore unknown numbers, smartphone screening apps, robocall fatigue making people suspicious of polite-sounding voices, declining civic trust in research and government, and an explosion in the number of marketing-disguised-as-survey contacts.


A consequence: the realized samples from modern surveys are increasingly selected on willingness to respond, and the people who are willing differ from the people who aren't on dimensions that often matter for inference. Older respondents have higher response rates; certain political profiles have higher response rates; people working from home or otherwise schedule-flexible have higher response rates.


### 8.3.2 Two Kinds of Nonresponse


It is useful to distinguish *unit nonresponse* (the chosen unit provides no data at all) from *item nonresponse* (the chosen unit answers some questions but not others).


Unit nonresponse is the bigger structural problem. The unit is entirely absent. Adjustments depend on weighting respondents to match observable characteristics of the chosen sample.


Item nonresponse is the partial-answer problem. The unit is in the sample, but specific answers are missing. Standard practice involves imputation (filling in missing values using a model based on observed values). Imputation makes assumptions that can fail, and Chapter 17 will discuss the framing for which kinds of missingness imputation can validly handle and which kinds it cannot.


### 8.3.3 The Two Most Common Adjustments


When nonresponse is present, two adjustments are commonly used.


**Weighting.** Respondents are reweighted to match the chosen sample (or the population) on observable characteristics. If young respondents are under-represented, they are given more weight. The weighting is principled if the response mechanism depends only on observed characteristics (a condition called *missing-at-random*, which Chapter 17 will treat in detail).


**Imputation.** Missing values are filled in with model-based predictions. Like weighting, imputation is principled if the missingness depends only on observed variables. If it depends on unobserved variables (including the missing value itself), imputation introduces its own bias.


Both adjustments work better when the response rate is higher (less of the data needs to be adjusted), when the response process is well-understood (the model is reasonably accurate), and when the variables that matter for response are observed (no large unobserved confounders of response).


When response rates are very low, neither adjustment can fully repair the bias. The honest stance is to acknowledge the residual uncertainty. Many published papers do not.


### 8.3.4 The Late-Respondent Diagnostic


A practical trick for diagnosing nonresponse bias: compare *early respondents* (who answered after one or two contacts) to *late respondents* (who answered only after many contacts or aggressive follow-up). Late respondents are closer in profile to non-respondents than early respondents are. If early and late respondents give similar answers, that's evidence that non-respondents would too, and the bias is probably small. If they differ, the bias is probably substantial.


This trick was used in pandemic-era surveys with some success. A survey would report results stratified by contact-effort level, and the within-strata differences would inform how much weighting was needed to correct for nonresponse. It is far from perfect (non-respondents who never responded at all may differ from even the latest respondents), but it gives more information than a single overall response rate.


## 8.4 Undercoverage vs. Nonresponse: Why the Distinction Matters


Both undercoverage and nonresponse produce a realized sample that's a subset of the chosen-frame intersection with the target population. From the analyst's perspective, the missing units look similar: they're not in the data. Why distinguish?


Three reasons.


**Reason 1: The remediation is different.** Undercoverage requires a better frame; nonresponse requires a better response process. A survey that has high coverage but low response is fixed differently than one that has low coverage but high response.


**Reason 2: The diagnosis is different.** Undercoverage is diagnosed by examining the frame; nonresponse is diagnosed by examining the response rate and the response process. Different upstream questions, different downstream answers.


**Reason 3: The honest reporting language is different.** A survey with low coverage should disclose what fraction of the target population was missing from the frame. A survey with low response should disclose response rates and effort levels. Conflating them makes both disclosures cloudy.


In practice, many real surveys suffer from both, and the diagnostician should identify each. A survey with 60% frame coverage and a 30% response rate (within frame) has 60% × 30% = 18% of the target population in the realized sample. Whether that 18% can support credible inference depends on how the 82% who are absent differ from them. Often, badly.


## 8.5 Two Worked Examples


### 8.5.1 Mid-2020 Unemployment Statistics


The U.S. Current Population Survey (CPS), the source of monthly unemployment statistics, normally has a sampling frame based on residential addresses and an in-person/phone hybrid response process. Pre-pandemic, the response rate was around 80%.


In 2020, in-person interviewing was largely halted due to the pandemic. Response rates dropped (in some months, below 70%). The frame itself developed coverage gaps as housing instability moved people off Census-record addresses.


The Bureau of Labor Statistics published the unemployment statistics on schedule but accompanied them with unusually detailed methodological notes. These noted that the lower response rates likely produced larger nonresponse bias than usual, that coverage gaps for unstably-housed populations may have widened, and that point estimates should be interpreted with these factors in mind. Some analysts suggested that the official unemployment rate underestimated true joblessness by 1 to 3 percentage points during the worst of the disruption.


The diagnostic lesson: even a well-designed probability sample with experienced survey methodologists can produce biased estimates during periods of unusual frame or response disruption. The bias is not always knowable in real time. The honest practice is to disclose what is known and to widen uncertainty intervals accordingly.


### 8.5.2 Customer Satisfaction at a Large Retailer


A national retailer measures customer satisfaction through post-purchase email surveys. The email is sent to all customers who provided an email at checkout. Response rate: about 12%.


Frame-level issues: customers who don't provide email (cash customers, customers who skip the question) are not on the frame at all. They may differ from email-providers on satisfaction.


Nonresponse-level issues: of customers on the frame, only 12% respond. The 88% who don't are a self-selected subset.


The reported satisfaction score is computed from the 12% × $p$
When the retailer says "our customer satisfaction is 4.6 out of 5," that's the score for the 12% × $p$
This is a general lesson: biased measurements can be useful for tracking change even when they are unreliable for absolute levels. A consistently biased measure may track real changes accurately, as long as the bias itself doesn't change.


## 8.6 Received Reading vs. Diagnosed Reading


A national survey reports: "Adults aged 18 to 34 are 25% more likely to support a wealth tax than adults aged 55+."


Received reading: Younger adults support wealth tax more than older adults.


Diagnosed reading: The 25% gap is computed from a survey with some frame and some response rate. Both should be examined.


If the frame is residential-phone-based, it under-includes young adults (who are cell-only). The undercoverage may bias the estimate of young-adult opinion (toward whatever the cell-only subset of young adults thinks vs. the average young adult).


If the response rate is low and varies by age (older adults have higher response rates), then within-age-group response biases differ. Younger respondents may not represent young adults well; older respondents may represent older adults better.


Both biases together produce a measured gap that may be larger or smaller than the true gap. The reported 25% is a sample statistic with multiple non-sampling biases, and the direction of the residual bias depends on the specific frame and response patterns.


The defensible inference: "Among the survey respondents, the 18-to-34 group is more supportive of a wealth tax than the 55+ group. The methodological appendix discloses [frame] and [response rate], which suggest the true gap [could be larger / could be smaller / is consistent with the observed estimate] depending on assumptions."


## 8.7 Where This Issue Showed Up Recently


In the 2024 U.S. polling cycle, multiple post-election analyses found that polls had systematically over-estimated Democratic vote share in several swing states. The miss in 2024 was smaller than in 2020 but still substantial.


Methodological postmortems identified two contributors. First, frame-level undercoverage: some voter populations were difficult to reach in any frame (rural voters with no phone, voters with non-traditional housing, voters with limited engagement with conventional contact methods). These voters skewed Republican in many states. Second, response-level bias: even after frame-coverage improvements, response rates were systematically lower among Republican-leaning voters, possibly due to lower trust in polling institutions. Weighting on observable variables (demographics, past vote) could not fully recover the missing signal.


The pollsters' response, drawing on lessons from 2020 and 2022, included expanded use of address-based sampling (better frame) and aggressive follow-up to non-respondents (better response process). These improvements reduced the bias but did not eliminate it. The 2024 miss was smaller than 2020's but still operative.


The diagnostic lesson is the structural one we've returned to throughout this chapter: undercoverage and nonresponse are different mechanisms, and both can operate simultaneously. Addressing one without the other leaves a residual. Fully addressing both is expensive and operationally difficult; in practice, most surveys must accept some residual bias and disclose it.


## 8.8 Adding to the Diagnostic Card


> **Card #8 (Ch 8).** Is any well-defined subgroup of the target population systematically absent from the realized sample? Identify which absences are due to undercoverage (the frame doesn't include them) and which are due to nonresponse (the frame includes them but they didn't respond), and ask whether the absent subgroup differs from the responding subgroup on the outcome.


This is the diagnostic question that lets you decompose Card #6 into the upstream and downstream contributions to selection bias.


## 8.9 Exercises


### Concept Check


**Q1.** Classify each absence as primarily undercoverage or primarily nonresponse.


(a) A national household survey is conducted by landline phone in 2024; people who use only cell phones are not contacted.


(b) A health survey successfully reaches 5,000 households out of 8,000 it tried to contact.


(c) An email survey is sent to all donors of a nonprofit; people who never donated are not surveyed.


(d) Among households on the frame, 30% never answered the door after three attempts.


(e) A polling firm uses address-based sampling but excludes the homeless from its frame.


Hint
The question to ask: was the unit on the frame? If not, it's undercoverage. If yes but absent from the data, it's nonresponse.


**Answer:**


(a) Undercoverage. Cell-only users are not on the landline-phone frame.


(b) Nonresponse. The 3,000 households were on the frame but didn't provide data.


(c) Undercoverage. Non-donors are not on the donor-list frame.


(d) Nonresponse. They were on the frame and on the contact list but didn't respond.


(e) Undercoverage. The homeless are not on the address-based frame.


**Q2.** Why is "improving the response rate" a different remediation than "fixing the frame"? Give an example where doing one without the other still leaves a substantial bias.


Hint
Walk through the four-stage path: target → frame → chosen → realized.


**Answer:** A response rate is the fraction of chosen units that provided data. Improving it (more follow-up, larger incentives, mixed-mode contact) reduces the size of the nonresponse subset within the frame. It does nothing about the frame itself.


Example: a national health survey uses a landline-only frame and improves its response rate from 30% to 60%. The realized sample is now larger and more representative of landline-phone owners. But cell-only adults (especially young adults) are still entirely absent. The estimates of "health in U.S. adults" are still biased toward landline-phone owners, an older subgroup. The improved response rate hasn't helped this gap.


To fix it, the survey needs to add cell-phone sampling to the frame, which is a different (and additional) cost.


**Q3.** A survey has frame coverage of 70% (the frame includes 70% of the target population) and a response rate of 50%. What fraction of the target population ends up in the realized sample? Why does the size of this fraction matter for inference?


Hint
Multiply the two probabilities. Then think about who is absent.


**Answer:** 70% × 50% = 35% of the target population in the realized sample. The other 65% is absent.


For inference, this matters in two ways. First, the realized sample's average can be a biased estimator of the population's average if the missing 65% differ systematically on the outcome. Second, the conventional inference machinery (margins of error, confidence intervals) assumes the realized sample is a probability sample from the target population; when 65% is missing in non-random ways, the inference is on the realized-sample's population, not on the target population. The size of the missing fraction is roughly the size of the inference gap.


The honest reporting includes both the frame coverage and the response rate, and characterizes (where possible) how the missing subgroup differs from the responding one.


### Application Problems


**Q1.** A city's transportation authority surveys riders by handing out paper cards on subway platforms at peak hours. The frame is "riders on the chosen platforms at the chosen hours." The chosen platforms are five major hubs. The chosen hours are weekday 7 AM to 9 AM. The response rate (returned cards) is 40%. The result: "65% of riders favor longer trains."


(a) Identify the frame and the gap between the frame and the target population (all riders of the system).


(b) Identify the response-process issues. Why is 40% perhaps the most easily-fixed dimension?


(c) Sketch a redesign that addresses both undercoverage and nonresponse. What would the cost be relative to the current design?


Hint
The frame omits multiple subgroups; the response rate is somewhat low but the response-process is the more easily redesigned dimension.


**Answer:**


(a) Frame: weekday-morning-peak riders at five hubs. Target population: all riders of the system. Gaps: evening commuters, weekend riders, off-peak riders, riders at smaller stations, riders who use other modes (bus connections) within the system, riders with disabilities who may avoid peak hours. The frame likely under-represents lower-income shift workers (who don't commute 7-9 AM) and over-represents office workers.


(b) The 40% response rate means 60% of riders given a card didn't return it. Why? Possibly: too busy at peak hour, the card was lost, the return process (QR code, drop-off) was inconvenient, the rider didn't speak the survey's language, or the rider was disengaged with the agency. The response rate is fixable by easier-return mechanisms, multiple contact attempts, and possibly small incentives.


(c) Redesign: rotate the survey across different times of day, different days of the week, and a wider range of stations (probability-sample of stations stratified by ridership volume). Use multiple modes (in-station cards, post-ride email if the rider used a registered fare card, periodic phone or address-based panel). Push the response rate up by easier returns and follow-up. Cost: substantially more than the current design (more staff time, more diverse fielding, longer fielding period). The result would be a defensible estimate of rider opinion.


A middle-ground design that's cheaper: the same paper-card approach but rotated systematically across times, days, and stations. Even without the multi-mode upgrade, the rotation would address the frame-coverage issue at modest cost.


**Q2.** A national poll conducted in early 2024 uses a probability sample with an address-based frame (good frame coverage, around 95% of U.S. adults reachable by mail) and a 15% response rate. The poll reports approval rates for several public figures with margins of error of ±3 percentage points.


(a) Is the ±3% margin of error trustworthy as the total uncertainty? Why or why not?


(b) Sketch what a defensible methodological appendix for this poll should disclose about response patterns and weighting.


(c) Suppose the poll's reported number is far from a separate gold-standard benchmark (e.g., a state-level certified opinion measurement that costs much more). What does the gap most likely indicate?


Hint
The ±3% captures variability under a sampling-mechanism assumption. With 85% nonresponse, the assumption is shaky.


**Answer:**


(a) Not as the total uncertainty. The ±3% captures variability assuming the realized sample is essentially a probability sample (or that weighting recovers the equivalent). With 85% of the chosen sample missing due to nonresponse, the weighting depends on observed variables matching the missing-pattern. If the response mechanism depends on unobserved variables (engagement, trust in pollsters, political mobilization), the weighting can't fully recover, and the residual bias is not bounded by ±3%. The total uncertainty is larger than ±3%, and the size of the residual is not directly knowable from the data.


(b) The appendix should disclose: the chosen-sample size and how it was drawn; the response rate; the weighting variables and weights applied; comparison of respondents to non-respondents on observed variables (if possible from frame data); a sensitivity analysis showing how the estimate would change under different assumptions about the missing-at-random condition; references to comparable benchmarks. Without these, the ±3% is misleadingly precise.


(c) The most likely indication is that the assumption underlying the weighting (missing-at-random on weighted variables) is wrong. The 85% nonresponders differ on the outcome in ways the weighting cannot capture. The benchmark, being measured by a gold-standard method, has different (typically smaller) biases.


The diagnostic lesson: when low-response polls diverge from gold-standard measurements, the cheap poll's number should be questioned, not the gold-standard's. Yet the cheap poll's number is what makes the headlines, because gold-standard measurements are rare and expensive.


### Think Deeper


**Q1.** Imagine you are a health-policy researcher in 2030 trying to estimate the prevalence of a chronic condition in the U.S. adult population. You have access to (a) electronic health records from a large integrated health system that covers about 40% of U.S. adults; (b) a probability-sample household survey with a 20% response rate. Discuss the trade-offs in undercoverage and nonresponse between the two sources. How would you combine them to produce a more reliable estimate?


**Discussion:** Both sources have advantages and disadvantages on the two dimensions.


The electronic health records have low undercoverage *within* the health system's population (essentially all enrollees are in the records) but substantial undercoverage *of the U.S. adult population* (60% are outside this system, and they differ from enrollees on income, employment status, and access to care). The records are also subject to measurement biases (only conditions diagnosed at this health system show up; conditions that go undiagnosed or are diagnosed elsewhere are missing).


The household survey has low undercoverage in the frame sense (an address-based frame can reach essentially all U.S. addresses) but high nonresponse (80% of chosen households didn't respond). The nonresponse is non-random and may correlate with health conditions in subtle ways.


A combined estimate: use the survey to estimate the population-wide prevalence, with the health-records to validate the survey's estimates within the health-system population. If the survey's estimate of prevalence within the health-system population matches the records, that's evidence the survey's broader estimate is reliable. If they don't match, that's evidence of bias in the survey on the matched dimension, which can be quantified.


A subtler combination: use the records to model condition prevalence as a function of demographic and clinical variables, then apply that model to the survey's broader sample. The model can extrapolate from the health-system population (where prevalence is well-measured) to the broader population (where survey-based estimates are noisy). This is a form of multilevel regression and post-stratification (MRP), a technique that's increasingly common in modern survey statistics.


The cleanest position: neither source is a probability sample of the target population, and any inference requires assumptions. The combination of sources, with explicit assumptions and sensitivity analyses, is more defensible than either alone. This is the methodological landscape of modern epidemiology: multi-source, model-based, with substantial methodological care.


**Q2.** Some critics of modern polling argue that survey-based public-opinion research has become so methodologically compromised by low response rates that it should be replaced by big-data-based methods (analyzing social-media data, search-query patterns, transaction data). Evaluate this argument using the framework of this chapter.


**Discussion:** The argument has both merits and flaws.


Merits: low response rates do produce substantial nonresponse bias, often not fully addressed by weighting. Big-data sources have their own issues but at least don't require human respondents to opt in.


Flaws: big-data sources have severe frame and response problems of their own. Social-media data is from people who use the platform and choose to post (massive voluntary-response bias, Chapter 7). Search-query patterns are from people who use the search engine (frame undercoverage). Transaction data is from purchases that go through the captured channel (more undercoverage). The biases are different from survey biases but not smaller, just different.


Moreover, big-data sources often can't measure what surveys can measure. A survey asks people what they think; big data infers from behavior. The two are not the same. Big data can tell you a lot about what people search, post, and buy; it tells you little directly about what they think.


A balanced position: surveys have weakened but remain the gold standard for opinion measurement, with appropriate methodological care. Big data is a valuable supplement for understanding behavior and for triangulation. The best modern public-opinion research combines both, with explicit assumptions about how to relate them.


The deeper point: the dichotomy "surveys vs. big data" misframes the issue. Both are data sources with biases. The methodological discipline is the same in both cases: identify the frame, identify the response/inclusion mechanism, and characterize how the realized data relates to the target population. The lesson of this chapter applies to both.


## Chapter Summary


This chapter took up undercoverage and nonresponse as two distinct mechanisms by which sample realization can produce biased data. Undercoverage operates at the frame stage (the frame fails to include some target-population members). Nonresponse operates at the response stage (chosen units don't provide data). Both are first cousins of selection bias and voluntary response, but they have different remediations.


We walked through the four-stage model of sample realization (target → frame → chosen → realized) and located each error type. We discussed weighting and imputation as the two main adjustments and noted that both work better with higher response rates and well-understood selection processes.


We added Card #8 to the Diagnostic Card: identify which subgroups of the target population are absent from the realized sample, classify the absences as undercoverage or nonresponse, and ask whether the absent subgroup differs from the responding one on the outcome.


Chapter 9 closes Layer II by treating stratified and cluster sampling, two more sophisticated probability designs that, done right, can deliver better inference than SRS, and done wrong introduce their own biases. The chapter completes our toolkit for thinking about sampling, after which Layer III takes up the next class of failures: those arising in causal inference.


---

© Socratopia — socratopia.app← PreviousVoluntary Response Bias — Why Opt-In Polls Are WorthlessNext →Stratified and Cluster Sampling Done Right (and Wrong)•*Card #8 in hand: classify each missing subgroup as undercoverage or nonresponse — the two failures need different fixes. Want to revisit a recent poll together and practice splitting them apart?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 9: Stratified and Cluster Sampling Done Right (and Wrong)


A municipal water utility wants to estimate the average household water consumption in its service area. The area covers about 60,000 households spread across three zones: an older urban core with small lots, a mid-density suburban ring, and a newer outer suburb with larger lots and irrigation systems. The three zones are very different on water consumption. The utility's research team is considering two designs.


Design A: a simple random sample of 600 households drawn from the full service area.


Design B: a stratified random sample with 200 households drawn from each zone.


Design B is, for this question, the better design. The reasoning involves a small but important piece of theory: when a population has identifiable subgroups that differ on the variable of interest, sampling each subgroup separately can deliver a more precise estimate than sampling the whole. This chapter explains why, and also explains the symmetric story for cluster sampling, where the units within a cluster are similar to each other and the design intentionally samples whole clusters.


These two designs, plus their pathologies, complete our tour of probability sampling. After this chapter, Layer II is closed, and we can turn to causal inference.


## 9.1 Stratified Random Sampling


### Definition: Stratified Random Sampling


**Stratified random sampling** is a probability-sampling design in which the population is first divided into mutually exclusive subgroups called *strata*, and a random sample is drawn independently within each stratum.


In plain language: split the population into chunks where each chunk is internally similar, sample randomly from each chunk, and combine the results.


The combined estimate is constructed by weighting each stratum's sample mean by the stratum's known share of the population. For example, if stratum A is 50% of the population, stratum B is 30%, and stratum C is 20%, the stratified estimate is $0.5 \bar{x}_A + 0.3 \bar{x}_B + 0.2 \bar{x}_C$
### 9.1.1 Why Stratification Helps


The mathematical fact: when the strata are *internally homogeneous* (units within a stratum are similar to each other on the variable of interest) and *between-stratum heterogeneous* (different strata are different on the variable), stratified sampling has lower variance than SRS at the same total sample size.


The intuition: in an SRS of 600 from the water-utility population, the realized sample might happen to over-represent the high-consumption outer suburb (just by luck of the draw), and the resulting estimate would be pulled high. With stratified sampling, the design *guarantees* that 200 are from each zone (by construction), so the by-zone proportions are fixed and not subject to sampling luck.


The variance reduction depends on how different the strata are on the outcome. If the strata are very different (large between-stratum variability) and units within each stratum are similar (small within-stratum variability), stratified sampling is much better than SRS. If the strata are barely different from each other, stratified sampling is barely better than SRS.


A useful slogan for the design principle: *strata should be internally homogeneous and externally heterogeneous*. The opposite arrangement (heterogeneous within, similar across) gives you no benefit from stratification.


### 9.1.2 How Many Per Stratum: Two Allocation Rules


Once you've chosen strata, how do you divide your total sample size across them?


**Proportional allocation.** Each stratum's sample size is proportional to its share of the population. If a stratum is 30% of the population, it gets 30% of the sample. This produces a sample whose realized stratum proportions exactly match the population's, and the combined estimate is straightforward.


**Optimal (Neyman) allocation.** Each stratum's sample size is proportional to its share of the population *times* the standard deviation of the outcome within the stratum. Strata with more internal variability get more sample. This produces lower variance than proportional allocation when strata differ in internal variability.


In practice, proportional allocation is common because it's simpler. Optimal allocation requires estimates of within-stratum standard deviations, which are often not known in advance. The choice between them is a trade-off between simplicity and efficiency.


### 9.1.3 When Stratification Goes Wrong


Several pathologies can creep into a stratified design.


**Strata defined post hoc.** The design is supposed to define the strata *before* sampling, so the stratum probabilities are known and the sampling within each stratum is genuinely random. Analysts who define strata after looking at the data can inadvertently inject their own biases. The stratification then becomes a kind of model fitting rather than a design choice.


**Wrong strata.** If the strata you chose don't correspond to the dimensions on which the population varies on the outcome, stratification gains little. For the water-utility example, if you stratified by alphabetical order of last name (clearly unrelated to consumption), the stratified estimate would have variance no better than an SRS.


**Heterogeneous strata.** If the strata are internally heterogeneous (units within a stratum are not similar on the outcome), stratification doesn't reduce variance much. The mathematical condition for benefit is internal homogeneity; without it, the design's promise doesn't materialize.


**Incorrect weighting at aggregation.** When combining stratum estimates, each stratum's mean must be weighted by its known share of the population, not by its share of the sample. Using sample-share weights produces the SRS-like result (and worse, can be a biased version of it if the strata are unequal in size). This is a processing error of the kind we named in Chapter 4.


A subtle one: if stratum proportions in the population are not exactly known, the weighting introduces a small error. For well-defined strata (e.g., U.S. Census geographic divisions), the weighting is precise. For fuzzy strata (e.g., "young adults" vs. "older adults" defined at age 35), the weighting can be sensitive to where the boundary is drawn.


### 9.1.4 A Worked Example


A national education survey is interested in college enrollment rates among 18-to-24-year-olds. Past data suggests big regional differences. The survey designers decide to stratify by region (Northeast, Midwest, South, West) and to sample 600 from each region, for a total $n = 2400$
Suppose the regional population proportions are: Northeast 17%, Midwest 21%, South 38%, West 24%.


The within-region sample sizes (600 each) are not proportional to population. With proportional allocation, the South would get 0.38 × 2400 = 912 and the Northeast 408. The designers chose equal allocation instead, which is fine for getting precise estimates *within each region* (each region has 600), but the combined national estimate has to use the population weights, not the sample weights.


If each region's sample enrollment rate is $\hat{p}_{NE}, \hat{p}_{MW}, \hat{p}_S, \hat{p}_W$
$\hat{p}_{nat} = 0.17 \hat{p}_{NE} + 0.21 \hat{p}_{MW} + 0.38 \hat{p}_S + 0.24 \hat{p}_W$ and reports a 95% confidence interval. Is this trustworthy? What should be done differently?

---

# Chapter 10: Observational vs. Experimental Studies — The Foundational AP Stats Distinction


We now leave Layer II behind and turn to a different family of failures. Up to this point, we have asked whether the *sample* matched the *population* well enough to support a numerical estimate of some parameter. We now ask a different question: given any sample (perfect or not), what kind of *claim* can the study support? In particular, can it support a *causal* claim, or only a *descriptive* one?


The dividing line is simple to state and surprisingly hard to apply consistently. A study is *experimental* if the researchers assigned the exposure to participants. A study is *observational* if the participants came into the study with their exposure already chosen (by themselves, by their doctors, by their employers, by their circumstances). Almost everything about what the study can and can't conclude follows from which side of this line it falls on.


This is the foundational distinction AP Statistics tests on more often than almost any other. It is also the distinction popular writing erases most readily. Bringing it back is the work of this chapter.


## 10.1 What Each Kind of Study Looks Like


### Definition: Observational Study


An **observational study** is one in which researchers measure characteristics of participants but do not assign or control the exposures of interest. Participants come to the study having already been exposed (or not exposed) by their own choices, circumstances, or social conditions.


In plain language: an observational study watches and records. It does not manipulate.


### Definition: Experimental Study


An **experimental study** is one in which researchers assign the exposures to participants (typically through randomization) and then measure the outcomes.


In plain language: an experimental study acts. It assigns who gets what.


The two definitions hinge on the verb. Observational studies *measure*; experimental studies *assign*. The grammatical difference encodes the inferential difference: an experimental study can support causal claims because the researchers (not the participants and not the world) decided who was exposed. An observational study can support descriptive claims, but causal claims require additional, often heroic, assumptions.


## 10.2 Why the Assignment Mechanism Matters


The intuition for why assignment licenses causal claims is the following.


Suppose two groups of patients are compared on an outcome. One group has been taking a particular medication; the other has not. The medicated group's outcome is better. Is the medication the cause?


In an observational study, the patients chose (or their doctors chose) which group they were in. Patients who chose to take the medication might be different from those who didn't on many other variables: they might be more likely to follow medical advice in general, more health-conscious, wealthier, more or less sick at baseline, more or less worried about their condition. Any of these other variables could be the cause of the outcome difference. The medication might be the cause; one of the others might be the cause; some combination might be the cause. The data alone can't tell them apart.


In an experimental study, the researchers assigned the patients to medication or no-medication by some mechanism (ideally, random assignment). Patients didn't choose; circumstances didn't choose; the researchers chose, in a way independent of any baseline characteristic. The two groups are, by construction, balanced (on average) on all baseline characteristics, including the unmeasured ones. The only systematic difference between them is the assignment itself. So if the outcome differs, the difference is attributable to the assignment, which means to the medication.


The mechanism that makes this work is randomization, which we will return to in Chapter 12. The point here is that the *researcher acted*; the assignment was not made by participants. That action is what makes the inference clean.


## 10.3 The Two Kinds of Claims


Studies (and the popular writing about them) come in two flavors of claim, and the kind of study limits the kind of claim.


**Associational claim**: "X and Y are correlated." (Or: "people with high X tend to have high Y.")


**Causal claim**: "Changing X causes Y to change." (Or: "if you start doing X, your Y will change.")


Observational studies primarily support associational claims. They can establish that exercise frequency and BMI are correlated, that vegetable consumption and longevity are correlated, that years of education and income are correlated. They do not, by themselves, establish whether the correlation is causal in either direction or whether some third variable is producing both.


Experimental studies, when well-designed, support causal claims. They can establish that taking a particular drug *causes* (in expectation) a particular health outcome, that a particular teaching method *causes* particular learning gains, that a particular advertising treatment *causes* particular purchase patterns.


The asymmetry is structural. Causal inference requires either the assignment-controlling intervention of an experiment, or a *very* strong argument from observational data about why all the alternative explanations (other variables, reverse causation, selection effects) are ruled out. The strong argument is rarely fully convincing, which is why experimental studies are the gold standard.


## 10.4 The "Natural Experiment" Halfway House


In some contexts, an event in the world acts like a random assignment, even though no researcher set it up. The minimum wage changes in one city but not in a neighboring one. A lottery randomly assigns military service. A flood randomly displaces households. These are called *natural experiments*, and they can sometimes support causal claims if the as-if-randomness assumption holds.


The structure of natural-experiment reasoning: identify an event that affected some units but not others, where the affected-vs-unaffected distinction is (approximately) random with respect to baseline characteristics. Then compare outcomes for affected and unaffected units. If the as-if-randomness assumption is right, the comparison estimates a causal effect.


The trick is that the assumption is often debatable, though the strength of the as-if-random argument varies considerably across cases. Minimum-wage changes are not random across cities; they correlate with political and economic features of the city, and the comparable-neighbor strategy (e.g., Card &#x26; Krueger's New Jersey vs. eastern Pennsylvania study) rests on the assumption that those features were stable. Lotteries that assign military service — the Vietnam-era U.S. draft lottery is the canonical clean example — are genuinely random *within the eligible population*; the inference is then about effects on the eligible population, and additional argument is needed if generalization beyond eligibility is wanted. Floods and other natural disasters affect some neighborhoods more than others, and the affected neighborhoods often differ from unaffected ones on housing quality, income, and resilience; the as-if-random assumption is weakest here.


Natural experiments are a powerful technique in modern social-science research, but they are not as clean as randomized experiments. They live somewhere on the spectrum between observational studies (selection by participants) and experimental studies (assignment by researchers). The strength of their causal claim depends on how convincingly the as-if-randomness assumption can be defended.


For AP Statistics purposes, you should know that natural experiments exist as a category but recognize that they are not exactly the same as randomized experiments. Their causal claims are stronger than pure observational claims and weaker than randomized-experimental claims.


## 10.5 The Subtle Cases: Quasi-Experimental Designs


A growing area of methodology lies between observational and experimental: *quasi-experimental designs* that use statistical adjustment to try to recover causal claims from observational data. The most common include:


- **Propensity-score matching**: each treated unit is matched to an untreated unit with similar baseline characteristics, and outcomes are compared within matches. The hope is that the matching balances the groups on observed variables; the assumption is that unobserved variables are also balanced (which is hopeful, not guaranteed).


- **Difference-in-differences**: when one group experiences a change and a comparable group doesn't, comparing the change in each group can isolate the effect of the change. The assumption is that without the change, the two groups would have moved in parallel.


- **Regression discontinuity**: when an exposure is assigned by a threshold (people just above a test-score cutoff get the program, people just below don't), comparing units near the threshold can estimate a causal effect. The assumption is that the threshold creates an essentially random separation in the immediate neighborhood.


- **Instrumental variables**: when a variable affects the exposure but not the outcome directly (an "instrument"), the relationship between the instrument and the outcome can be used to estimate the exposure's causal effect. The assumption is that the instrument is truly independent of unobserved confounders.


All of these techniques require additional assumptions beyond what an experiment requires. The assumptions can be examined, debated, and partially tested, but they are not eliminated by the technique. A careful analyst always says: "given the assumptions of this design, the estimated causal effect is X."


For AP Statistics purposes, you don't need to memorize these methods. You should know that they exist and that they sit between observational and experimental on the causal-inference spectrum. They are observational studies that, with careful work, can sometimes support causal claims.


### Common Misconception


A common student error: thinking that if the sample size is large enough or the correlation is strong enough, an observational study can establish causation.


Neither sample size nor correlation strength solves the causal-inference problem. A million observations can show a strong correlation between two variables without telling you which causes which, or whether a third variable causes both. The mechanism producing causation is the *assignment mechanism* (who decided the exposure), not the *statistical mechanism* (how many data points or how strong the association).


A useful test: ask whether the assignment mechanism is something the researchers controlled or something the participants/world controlled. If the latter, the study is observational, and causal claims require further argument.


## 10.6 The AP Stats Vocabulary


AP Statistics rewards precise use of the terms in this layer. When you're describing a study in a free-response question, the right vocabulary includes:


- **Observational** vs. **experimental** (the kind of study).
- **Exposure** or **treatment** (the variable whose effect is being studied).
- **Response** or **outcome** (the variable being measured).
- **Confounding** (the topic of Chapter 11; a third variable that obscures the causal interpretation).
- **Random assignment** (the experimental-design property).
- **Random sampling** (the survey-design property, separate from random assignment).


A typical AP free-response question might describe a study and ask: "Is this observational or experimental? Why?" Followed by: "What conclusions can be drawn?" The right answer to the first question is the assignment-mechanism question. The right answer to the second question is the associational-vs.-causal distinction.


Students who confuse "random sampling" with "random assignment" lose points consistently. The two are different and serve different purposes. Random sampling is about who is in the study; random assignment is about who gets the exposure within the study.


## 10.7 The "When the Authors Call an Observational Study an 'Experiment'" Trap


A frequent rhetorical issue: study authors and journalists sometimes use "experiment" loosely. A reader has to apply the assignment-mechanism test rather than trusting the word.


A "natural experiment in living conditions" is not necessarily an experiment in the technical sense. Researchers who say they "experimentally tested the effects of remote work" by surveying remote and non-remote workers are using "experiment" colloquially, not technically. The technical sense requires assignment by the researcher; the colloquial sense just means "we collected data and looked at differences."


Reading carefully, the technical sense and the colloquial sense often diverge. A statistician's job is to apply the test, not to take the language at face value.


For AP Stats purposes: when in doubt, ask whether someone (the researcher, the world, the participants) decided who got the exposure. If the researcher decided by a specified mechanism, it's an experiment. If anyone else decided, it's observational, no matter what the authors call it.


## 10.8 Received Reading vs. Diagnosed Reading


A news article: "A new study finds that people who walk 8000 steps a day have a 51% lower risk of premature death."


Received reading: Walking 8000 steps a day reduces your risk of premature death by 51%.


Diagnosed reading: The 51% gap is between people who walked 8000+ steps a day and people who walked fewer. This is an observational comparison: the participants chose their own walking habits, and the study merely measured them. The 51% is an associational claim, not a causal one.


The associational claim is real: walkers have lower mortality. The causal claim ("walking causes the lower mortality") is one of several possible explanations:


1. *Walking causes lower mortality.* (The popular reading; the headline's implicit claim.)
2. *Better baseline health causes both walking and lower mortality.* People who are healthy at baseline can walk more and also live longer for reasons unrelated to walking.
3. *A third variable causes both.* Income, education, social engagement, conscientiousness, and many other variables correlate with both walking and longevity. The observed association may be largely due to these.
4. *Reverse causation.* People with sub-clinical illness walk less (they don't feel up to it); the illness causes both reduced walking and increased mortality. The association looks like "less walking causes earlier death," but the actual causal arrow runs from illness to both.


The data, as described, cannot distinguish among these explanations. Each is consistent with the 51% gap. Only an experimental design (randomly assigning walking targets) could distinguish them, but the study is observational. A careful diagnostic note: "the 51% is consistent with walking being protective, with other variables explaining the association, or with reverse causation; the data alone cannot rank these."


Headlines that say "walking 8000 steps cuts your death risk in half" are reading causation into an association. The careful walker isn't wrong to keep walking, but the rhetoric overstates what the study showed.


## 10.9 Where This Issue Showed Up Recently


In recent years, multiple observational studies have reported associations between particular dietary patterns (Mediterranean diet, plant-based diet, time-restricted eating) and outcomes like cardiovascular events, cognitive decline, or weight loss. Reports were often summarized as "X diet cuts heart-disease risk by 30%."


The studies were observational. Participants chose their diets (or already had them). The 30% gap is associational. Causal interpretation requires the same alternative-explanation argument as the walking example.


Some of these studies are accompanied by randomized trials of the diet, with smaller and shorter follow-up. The randomized trials often show smaller effects than the observational studies, or no effect at all. The difference is informative: the observational gap likely includes confounding (people who follow Mediterranean diets differ on many lifestyle variables from those who don't), and the randomized trial isolates the diet's contribution.


When a randomized trial and an observational study give different answers on the same intervention, the randomized trial is usually closer to the causal truth. The observational study is closer to a description of the population's correlated lifestyle pattern. Both can be useful, but they tell different stories.


The diagnostic lesson is the one we have been building: observational studies measure correlated phenomena, and the correlated phenomena include the exposure of interest plus all the other variables that correlate with it. Disentangling the exposure's causal effect from the others requires experimental assignment (or carefully-defended quasi-experimental techniques).


## 10.10 Adding to the Diagnostic Card


> **Card #10 (Ch 10).** Did the researchers assign the exposure to participants (experimental design), or did participants come into the study with their exposure already chosen (observational design)? Causal claims require the former; observational designs support associational claims and require further argument for causation.


This is the load-bearing causal-inference question, and it is the one most AP Stats free-response items test on. With Card #10, we open Layer III.


## 10.11 Exercises


### Concept Check


**Q1.** Classify each study as observational or experimental, and explain in one sentence why.


(a) Researchers recruit 200 patients with high blood pressure and randomly assign 100 to a new drug and 100 to a placebo, then measure blood pressure after 12 weeks.


(b) Researchers obtain medical records of 5,000 adults and compare the cardiovascular outcomes of those who report regular exercise vs. those who don't.


(c) A school randomly assigns half its 10th-graders to a new math curriculum and half to the existing curriculum, then compares end-of-year test scores.


(d) A health insurer analyzes claims data and finds that people who attended an annual wellness exam had 18% lower medical costs than those who didn't.


(e) A state minimum-wage law goes into effect in 2024 in one state but not in a neighboring state. Researchers compare employment outcomes in the two states before and after the law.


Hint
Ask: who chose the exposure? If the researcher, it's experimental. If participants or circumstances, it's observational.


**Answer:**


(a) Experimental. Researchers assigned drug vs. placebo by randomization.


(b) Observational. Participants chose their exercise habits; researchers measured.


(c) Experimental. The school (acting as researcher) assigned curriculum.


(d) Observational. Members chose whether to attend a wellness exam.


(e) Natural experiment (a quasi-experimental design). No researcher assigned the law; the state legislature did. The comparison can support a causal claim if the two states are comparable and the only systematic difference is the law.


**Q2.** Why does random *assignment* support causal claims while random *sampling* doesn't (by itself)?


Hint
Each kind of randomization solves a different problem.


**Answer:** Random sampling addresses the generalization problem: how to take a sample's findings and apply them to a population. The sample is unbiased (in expectation) relative to the population on every variable. But within the sample, if the exposure was chosen by participants, the exposure is correlated with whatever drove the choice.


Random assignment addresses the causal-inference problem: how to attribute outcome differences to the exposure rather than to other variables. Within the assigned sample, exposure is balanced on average (in expectation) on every baseline variable, so any outcome difference must be due to the exposure (or to chance, which the inference machinery quantifies).


A study can have both (gold standard), one or the other, or neither. They serve different purposes and don't substitute for each other.


**Q3.** A researcher concludes: "Smokers have higher rates of lung cancer than non-smokers (observational data, large sample). Therefore, smoking causes lung cancer." How would you assess the strength of this causal claim?


Hint
The data is observational, but the conclusion's strength depends on more than just the design.


**Answer:** The associational claim is well-supported by the data: smokers do have higher lung-cancer rates. The causal claim ("smoking causes lung cancer") is supported by a much broader body of evidence than just the observational study, but not from the observational study alone.


What strengthens the causal interpretation in this specific case:


1. *A plausible biological mechanism* (carcinogens in tobacco smoke).
2. *Dose-response relationships* (more smoking → higher risk in a graded way).
3. *Reversibility* (quitting smoking reduces risk over time, in observable patterns).
4. *Temporal sequence* (smoking precedes cancer by decades).
5. *Specificity* (lung cancer especially elevated in smokers, vs. other cancers less so).
6. *Coherence with experiments in animals and cell biology*.


These together form a strong causal argument. The single observational comparison is not by itself sufficient, but combined with biological knowledge and corroborating evidence, the causal claim is well-established. The lung-cancer-smoking case is famously discussed in the philosophy of causal inference as an example of how observational evidence can, with sufficient weight and multiple lines of support, establish causation even without randomized trials (which would be unethical).


The lesson: the strength of a causal claim from observational data depends on the totality of evidence, not on the size of the single comparison. A large observational study with no biological rationale and no corroboration supports causation weakly; a small observational study with strong biological grounding, multiple confirmatory lines, and elimination of major alternative explanations supports causation strongly.


### Application Problems


**Q1.** A national health survey reports: "Adults who own at least one pet have a 12% lower rate of depression than adults who don't own pets." The article concludes that pet ownership reduces depression.


(a) Identify the study type. What kind of claim does the data support?


(b) Give three alternative explanations for the 12% gap that don't involve pet ownership causing lower depression.


(c) Sketch what a randomized trial of pet ownership for depression would look like. What practical or ethical issues would it raise?


Hint
The alternatives should be specific: name the third variables or reverse-causation mechanisms.


**Answer:**


(a) Observational. The data is associational. The claim "pet ownership reduces depression" is not supported by the observational data alone.


(b) Alternative explanations:


1. *Reverse causation*: People with lower depression are more likely to keep pets (they have more energy, more capacity to care for an animal). The arrow runs from low depression to pet ownership, not the other way.


2. *Income or housing confounding*: Pet ownership requires resources (space, money for food and veterinary care) that also correlate with lower depression for non-pet-related reasons (financial security, stable housing).


3. *Social engagement confounding*: People who own pets tend to be more socially connected (pet walking groups, vet appointments, social interactions around pets), and social connection separately correlates with lower depression.


(c) A randomized trial of pet ownership: recruit a sample of adults who don't currently own pets but are open to owning one. Randomly assign half to receive a pet (provided to them) and half to not. Follow up at intervals to measure depression scores.


Practical issues: Adults who agree to receive a pet may not be a representative sample of "adults"; some adults wouldn't agree no matter what, and the trial only has data on the willing. Generalizability is limited.


Ethical issues: Assigning a pet to someone who doesn't want one is problematic for animal welfare. Conversely, withholding pet ownership from a control group raises questions about depriving people of something they might benefit from. Compromises (e.g., assigning pet ownership delayed by a year, with the control group eventually getting pets) can partly address this.


The deeper point: many lifestyle exposures (pets, exercise, marriage, religion, friendship) are difficult to randomize for practical or ethical reasons. The causal inference for these is necessarily based on observational data plus strong arguments about alternative explanations.


**Q2.** A study comparing two surgical techniques reports: "Patients who received Technique A had 15% lower 30-day mortality than patients who received Technique B." The comparison is based on hospital records.


(a) Identify the study type.


(b) Discuss the most plausible alternative explanations.


(c) Suggest a study design that would more credibly compare the two techniques. What would the comparison's strength and weakness be?


Hint
Surgical-technique selection is highly non-random; surgeons and patients make complex decisions about which technique to use.


**Answer:**


(a) Observational. The technique was selected based on patient characteristics, surgeon preferences, and clinical judgment. Researchers did not assign.


(b) Most plausible alternatives:


1. *Patient-selection confounding*: Patients selected for Technique A may have been healthier at baseline (better candidates for the technique) than patients selected for Technique B. The 15% gap may reflect this baseline difference, not the technique's superiority.


2. *Surgeon-selection confounding*: Surgeons who use Technique A may be more experienced (it's the newer or older technique that more skilled surgeons prefer) than surgeons who use Technique B. The 15% gap may reflect surgeon skill, not technique.


3. *Hospital-selection confounding*: Hospitals where Technique A is used may have better staffing, equipment, and post-operative care than hospitals where Technique B is used.


(c) A randomized clinical trial would assign patients to Technique A or Technique B at random (within the population of patients who are eligible for either). The strength: it would isolate the technique's effect from selection. The weakness: it would not include patients for whom one technique is clearly preferred (patient eligibility for randomization is itself a selection), so generalization to all patients is limited.


A second design: a quasi-experimental design using propensity-score matching, where each Technique-A patient is matched to a similar Technique-B patient on observed characteristics, and outcomes are compared within matches. The strength: closer to "all patients" generalizability. The weakness: requires the assumption that unobserved characteristics don't drive the technique selection, which is hard to verify.


The clean position: randomized trial is the gold standard for the causal claim about the technique; propensity-score matching is a defensible second-best for broader-population generalizability; the original observational comparison is associational only.


### Think Deeper


**Q1.** Why is randomized assignment such a powerful tool for causal inference? What does it accomplish that no observational analysis can match?


**Discussion:** Randomization accomplishes one thing that observational analysis cannot: it balances the two groups on *all* baseline characteristics, including the unobserved ones.


In an observational study, you can adjust for confounders you observe (using regression, matching, weighting). You cannot adjust for confounders you don't observe. If the confounders that matter most are unobserved, your adjustment is incomplete and the causal estimate is biased. The size of the bias depends on the strength of the unobserved confounders.


Randomization, by contrast, makes the two groups equivalent on average across all baseline variables — observed and unobserved. The variables you didn't think to measure, the variables you couldn't measure, the variables you don't even know exist — randomization handles them all by the same mechanism. Across many hypothetical re-runs of the randomization, the difference between groups on any baseline variable is zero in expectation.


This is the property that makes the causal claim go through. Outcome differences in the realized sample reflect (i) the treatment effect, plus (ii) random sampling variability (which the inference machinery quantifies). The systematic component is the treatment.


What randomization doesn't accomplish: it doesn't address external validity (the sample may differ from the target population), measurement error (the outcomes may be measured imperfectly), attrition (some randomized subjects may drop out), or post-randomization confounding (events after randomization may affect the comparison). Each of these requires additional design care, which Chapter 12 will treat.


The deeper point: randomization is so powerful precisely because it doesn't require knowing the confounders. Observational analysis requires you to model them; you can model only what you measure; you measure imperfectly. Randomization bypasses the modeling problem by ensuring balance regardless of which variables matter.


This is why the highest-evidence health and medical research relies on randomized trials. The methodological advantage is not subtle. It is structural.


**Q2.** Are there cases where observational studies should be trusted more than randomized experiments for a particular causal question? Discuss when this can happen.


**Discussion:** Yes, in specific circumstances, observational studies can be more informative than randomized experiments. Three scenarios:


1. *When the experimental population is not representative of the target population.* A randomized trial uses subjects who consent to be randomized; these subjects may differ from the target population in important ways. An observational study of the target population may give a more relevant estimate, even if it's confounded by selection effects, when the selection effects are smaller than the experimental-sample bias.


2. *When the experimental conditions are artificial.* A randomized trial of a drug in a controlled setting may not predict the drug's real-world effects in a less controlled setting (the "efficacy vs. effectiveness" gap). An observational study of real-world use may better capture real-world effects.


3. *When randomization is unethical or impractical.* For some exposures (cigarette smoking, parental abuse, severe trauma, lifestyle choices), randomization is impossible. The only data is observational. Causal inferences must come from carefully-designed observational analyses, supported by mechanism, dose-response, temporal sequence, and corroborating evidence.


A subtler scenario: large-scale observational data with strong adjustment can sometimes detect *small* effects that are difficult to detect in randomized trials with smaller samples. The trial may have higher internal validity but lower statistical power. The observational study may detect what the trial missed, even with weaker causal inference.


The clean position: design choice depends on the question. For testing a specific causal effect under specific conditions, randomization is usually best. For estimating real-world effects in real-world populations, observation may be more relevant. The methodological discipline is to choose the design that best matches the question being asked, while being honest about the design's limitations.


In modern medical research, the highest-quality evidence often combines both. A randomized trial establishes the causal effect under controlled conditions; large observational studies estimate the same effect in real-world conditions; the two together give a fuller picture than either alone.


## Chapter Summary


This chapter introduced the foundational AP Statistics distinction: observational study (participants come with exposures already chosen) vs. experimental study (researchers assign exposures). The distinction hinges on the assignment mechanism, and the assignment mechanism determines whether the data supports causal claims or only associational ones.


We surveyed the main quasi-experimental designs (natural experiments, propensity-score matching, difference-in-differences, regression discontinuity, instrumental variables) as middle-ground techniques between observational and experimental, each requiring additional assumptions to support causal inference.


We added Card #10 to the Diagnostic Card: identify whether the design is observational or experimental, and assess the kind of claim it supports.


Chapter 11 takes up the central challenge of observational data: *lurking variables*. When participants choose their exposures, what other variables come with the choice, and how do they obscure the causal interpretation? Lurking variables are the engine of confounding, the topic that Layer III circles around. Chapters 12 (randomization) and 13 (confounding by indication) extend the framework. Chapter 14 closes the layer with Simpson's paradox, the case where aggregating subgroup data can produce a misleading whole.


The cumulative lesson of Layer II + III to this point: clean inference requires both a sample that fairly represents the target population (Layer II) and a design that licenses the causal claim being made (Layer III). Most published findings are weak on at least one of these dimensions, and good statistical literacy is the practice of noticing which dimension is weak in any particular case.


---

© Socratopia — socratopia.app← PreviousStratified and Cluster Sampling Done Right (and Wrong)Next →Lurking Variables — How to Identify Them•*Card #10 opens Layer III for us: observational designs license association, never causation by themselves alone. Next time you spot an X-cuts-Y-risk-by-51-percent headline in the news, want to test it together with this card and see what it really earns?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 11: Lurking Variables — How to Identify Them


In a coastal city, a public-health analyst notices that monthly rates of swimming-pool drownings and monthly rates of violent crime move together over a year. When pool drownings peak in July, so does violent crime; when both fall in January, they fall together. The correlation is strong.


A naive read: maybe people who drown were doing something dangerous that's also associated with crime; maybe swimming and crime share a personality type; maybe there's a deeper sociological story. A diagnostic read: maybe a third variable, *temperature*, drives both. Hot summer weather increases swimming (and thus pool drownings) and also increases outdoor activity and irritability (associated with crime). The pool-drowning rate and the crime rate are correlated not because either causes the other, but because both are caused by the season.


That third variable is what statisticians call a *lurking variable*. When two variables are correlated but the correlation is generated by a third variable that we hadn't been thinking about, the third variable is doing the work. Identifying lurking variables is the central skill of reading observational data, and it is what AP Statistics free-response questions reward most often when they ask "what other explanation could account for the relationship?"


This chapter teaches you how to find them.


## 11.1 Defining the Vocabulary


### Definition: Lurking Variable


A **lurking variable** is a third variable, not included in the analysis, that is associated with both the explanatory variable and the response variable and that, if controlled for, would change the apparent relationship between them.


In plain language: a lurking variable is the third actor in a story that has been told as if it had only two.


### Definition: Confounder


A **confounder** is a lurking variable in a specific analysis: one that is associated with both the exposure of interest and the outcome of interest, distorting the estimated relationship between them.


The two terms are nearly synonymous in practice. "Lurking variable" emphasizes the conceptual idea of an unobserved third actor; "confounder" emphasizes its operative role in a specific causal inference. AP Statistics uses both; we'll use them interchangeably.


A useful distinction sometimes drawn: a lurking variable is *plausible* (could exist; could matter), and a confounder is *demonstrated* (is associated with both exposure and outcome in the data). The diagnostic question moves from "what lurking variables might matter" to "are any of them actually doing work in this dataset."


## 11.2 The Five-Step Search


When you read a study or a claim, how do you find the lurking variables? A useful heuristic: walk through five categories of "where the third variable might come from."


### Step 1: Who Chose the Exposure?


In an observational study, the participants (or their environment) chose the exposure. Whatever the chooser had in mind when choosing, that's a candidate lurker.


Example: a study compares heart-disease rates in marathon runners vs. non-runners. Marathon runners chose to run marathons. The choice correlates with discipline, time, physical fitness, dietary attention, social class, and dozens of other things. Each is a candidate lurker.


The diagnostic question: *what kind of person makes the exposure choice in this domain?*


### Step 2: What Else Comes With the Exposure?


Many exposures are bundles. Choosing one thing means doing many others.


Example: a study compares health outcomes for people who drink red wine vs. people who don't. Red-wine drinking is bundled with social class (wine is more prevalent in higher-income groups), with Mediterranean dietary patterns (often includes wine), with leisure time (wine is typically consumed at meals, on weekends, with company), and with cultural background. Each is a candidate lurker.


The diagnostic question: *what other behaviors or characteristics travel together with this exposure in typical lifestyles?*


### Step 3: What Behaviors Track the Exposure?


Some exposures are difficult to make without simultaneously doing other things.


Example: a study compares longevity for adults who own pets vs. those who don't. Pet ownership requires (i) being able to afford pet costs, (ii) having stable housing, (iii) being mobile enough to walk a dog or care for a cat, (iv) having sufficient time. Each is a candidate lurker.


The diagnostic question: *what does this exposure functionally require, and what does the requirement correlate with?*


### Step 4: What Selection Happens Between Exposure and Outcome?


Even if the exposure itself is uncorrelated with the lurker, the path from exposure to outcome may go through other selection events.


Example: a study compares 10-year survival rates for patients who received Therapy A vs. patients who received Therapy B for a particular cancer. After receiving the therapy, the patients are followed. If patients who received Therapy A are more likely to be referred to a comprehensive cancer center for follow-up care (and Therapy B is more often used in general practice), the post-therapy environment differs systematically. The 10-year survival reflects therapy *plus* post-therapy care.


The diagnostic question: *what selection or sorting happens in the time between exposure and outcome that may itself differ by exposure?*


### Step 5: What Timing Artifact Could Mimic Causation?


Some apparent causal relationships are really about timing. If two things happen in sequence often enough, the earlier looks like it caused the later, but the apparent causation may be timing-related.


Example: an analyst notices that babies who learn to walk earlier in their first year have larger vocabularies at age 3 than those who walk later. A causal reading: walking-related neurological development contributes to language. A timing reading: the analyst is measuring age-3 vocabulary at age 3 for all children; the early-walking children spent more time being old-enough-to-have-vocabulary than the late-walking children. The timing artifact mimics a causal relationship.


The diagnostic question: *is the observed relationship driven by the timing of events relative to measurement, rather than by causation?*


## 11.3 "Plausible" vs. "Demonstrated"


Once you've identified candidate lurking variables, you have to ask whether they're actually doing work.


A candidate is *plausible* if it's logically possible: it could be associated with both exposure and outcome, in directions that could produce the observed association. The walking-vocabulary timing artifact is plausible because timing is logically associated with both walking and vocabulary measurement.


A candidate is *demonstrated* if you can show it's actually associated with both in the data. The temperature lurker for pool-drownings-and-crime is demonstrated when you compute the season-stratified correlation and find that within a given month (say July), pool drownings and crime are no longer correlated — the cross-season correlation was driven entirely by temperature.


The discipline: identify plausible lurkers first, then test them when possible. When the data doesn't allow direct testing, the analyst's job is to articulate which lurkers would explain the relationship, and to recommend the studies that would test them.


## 11.4 "Controlled For" — What Does It Mean?


Researchers often say a study "controlled for" specific lurkers. The phrase has a precise meaning that matters.


To "control for" a variable means to remove its association with the exposure (and thus its potential confounding effect on the outcome) by some statistical technique. Common techniques:


- **Stratification**: divide the data into strata defined by the lurker and compute the exposure-outcome relationship within each. If the relationship persists within strata, the lurker isn't fully explaining it.


- **Regression adjustment**: include the lurker as a covariate in a regression model. The coefficient on the exposure then represents its effect adjusting for the lurker.


- **Matching**: pair each exposed unit with an unexposed unit having similar lurker values, and compare within pairs.


- **Propensity scoring**: model the probability of exposure as a function of observed variables, then match or weight on this score.


Each technique can address confounding by an *observed* lurker. None addresses confounding by an *unobserved* lurker. The phrase "controlled for income, education, age, and sex" tells the reader what the researchers thought of and what they observed. It doesn't address whatever they didn't observe.


The diagnostic question becomes: *what variables are still uncontrolled, and which of those is plausibly doing the most work?*


This is the limitation that makes observational causal inference fundamentally harder than experimental: you can only control what you observe, and you don't know what you don't observe. Randomization controls for everything, observed and not.


## 11.5 The Picture: Causal Diagrams


The five-step search of §11.2 is verbal. A complementary tool, increasingly standard in modern causal-inference teaching, is a visual one: the *causal diagram*, or *DAG* (directed acyclic graph). A diagram makes the structural question — *which arrows connect which variables* — explicit, and that explicitness often makes a lurker easier to spot than a verbal walkthrough does.


Three basic shapes carry most of the diagnostic load. Each is a three-variable picture, with X as the exposure of interest, Y as the outcome, and Z as a third variable.


### 11.5.1 The Chain (Mediator)


```
X  →  Z  →  Y
```


Z is on the causal pathway from X to Y; X affects Y *through* Z. Example: regular exercise (X) raises insulin sensitivity (Z), which lowers diabetes risk (Y). Z is a *mediator*, not a confounder. The X → Y association is real and causal; controlling for Z would partly block the effect we're trying to measure, not clean it up. This is one reason "controlled for as many variables as we could" is not automatically a virtue — controlling for a mediator hides the effect.


### 11.5.2 The Fork (Confounder)


```
X  ←  Z  →  Y
```


Z is a common cause of both X and Y; there is no arrow from X to Y. Example: socioeconomic status (Z) causes both gym membership (X) and lower cardiovascular mortality (Y) through paths that don't run through gym membership itself. Any observed X–Y association in the data is spurious — it's generated by Z, not by X causing Y. This is the classical *confounder* structure. Controlling for Z removes the spurious association and reveals the true (here, possibly null) X → Y effect.


### 11.5.3 The Collider


```
X  →  Z  ←  Y
```


Both X and Y cause Z. Crucially, X and Y are *not* associated in the population — there is no arrow between them. Yet if you condition on Z (restrict the analysis to units with a particular Z value, or include Z in a regression), an artificial X–Y association appears in the conditioned data. Z is a *collider*, and conditioning on a collider creates bias rather than removing it.


A classical example: hospitalized patients (Z) are people sick enough on dimension X or dimension Y (or both). Among hospitalized patients, X and Y appear negatively correlated even when they're independent in the general population, because a patient hospitalized despite a low X value usually has a high Y value (otherwise they wouldn't be there). This is sometimes called *Berkson's bias* and is a frequent source of confusion in hospital-based studies. We will meet a close cousin of this pattern in Chapter 18 under the heading of survivorship.


### 11.5.4 The Diagnostic Discipline


The three shapes give a compact rule:


- **Control for confounders** (Z in a fork). This is what "adjusting for" is supposed to do.
- **Do NOT control for mediators** (Z in a chain), at least not when you want the total causal effect of X on Y. Conditioning on Z partly blocks the path you're trying to measure.
- **Do NOT control for colliders** (Z in an X → Z ← Y), ever. Conditioning on a collider opens a spurious path between previously independent variables.


Knowing which structure you have requires the substantive judgment we built in §11.2. The DAG doesn't replace that judgment; it makes the judgment visible.


### 11.5.5 Mapping the Five-Step Search onto DAGs


The five-step search of §11.2 is asking, for each candidate lurker, *is the picture a fork?* Each step proposes a candidate Z and a story for why arrows would run from Z to both X and Y:


- **Step 1 (chooser characteristics)**: Z is the trait that drove the exposure choice; the arrow Z → X is the choice mechanism, and Z → Y is the chooser-characteristic-to-outcome path. Classic fork.
- **Step 2 (bundled behaviors)**: Z is a behavior that travels with X; the underlying cause of the bundle arrows out to both, again a fork.
- **Step 3 (requirements)**: Z is a resource the exposure requires; Z → X (you need Z to do X) and Z → Y (Z affects the outcome directly).
- **Step 4 (between-exposure-and-outcome selection)**: subtler. There may be an intermediate variable that acts as a collider; conditioning on study completion, on hospitalization, or on continued enrollment can open spurious paths.
- **Step 5 (timing artifact)**: not always a clean DAG case — sometimes the apparent X → Y is an artifact of when variables are measured rather than a causal arrow at all.


The DAG isn't a magic wand. It encodes assumptions, and the assumptions can be wrong. But drawing the picture forces the analyst to commit to a structural story, and the commitment makes the story easier to debate and correct. Modern causal-inference textbooks (Pearl, Hernán &#x26; Robins, Morgan &#x26; Winship) treat DAGs as the canonical representation of confounding. AP Statistics does not require DAG fluency, but a reader who can draw the three basic shapes will spot lurkers faster and argue about them more clearly than one who relies on verbal heuristics alone.


## 11.6 The Special Cases That Get Their Own Chapters


This chapter takes lurking variables in their general form. Two special cases are important enough to warrant their own treatments.


**Confounding by indication** (Chapter 13). When a treatment is given to people based on their condition (a doctor prescribes the drug because the patient is sick), the indication itself is a confounder. The sicker patients get the drug; the drug's apparent effect is confounded with the baseline severity. This is a special and very common kind of lurker in medical research.


**Simpson's paradox** (Chapter 14). When an aggregated comparison reverses direction once a lurker is included as a stratifier, the case is called Simpson's paradox. A relationship that holds in every subgroup can disappear or reverse in the aggregate. This is the most striking demonstration of the importance of lurkers, and we will work through a numerical example.


For both, this chapter's general framework applies: identify the lurker, ask how it's associated with both exposure and outcome, and consider how to control for it.


### Common Misconception


A common student error: assuming that controlling for one or two variables eliminates all confounding.


Researchers control for what they observe. The variables they didn't observe (or didn't think to measure) remain as unobserved confounders. The bias from unobserved confounders can be large, even after extensive observed-variable adjustment.


A useful self-check: when you read "the result holds after controlling for age, sex, income, and education," ask what's NOT on the list. Often the most important confounders are personality traits, environmental factors, or social-network characteristics that weren't measured. Their absence from the adjustment is a load-bearing limitation.


A formal version: in observational research with strong confounding, the magnitude of residual bias depends on (i) how strongly the unobserved confounder is associated with the exposure, (ii) how strongly it's associated with the outcome, and (iii) how much of (i) and (ii) is mediated through observed variables vs. through the unobserved confounder directly. Sensitivity analyses (which estimate the residual bias under various assumptions about unobserved confounders) are increasingly used to characterize this uncertainty.


## 11.7 Received Reading vs. Diagnosed Reading


A study reports: "Children who attend music classes regularly score 8 IQ points higher than children who don't."


Received reading: Music classes raise children's IQs by 8 points.


Diagnosed reading: The 8-point gap is associational. Music-class attendance is correlated with: parental income (private music classes cost money), parental investment (engaged parents are more likely to enroll their children in classes), school quality (better schools tend to have more music offerings), early-childhood enrichment (families who enroll in music probably also enroll in other enrichment), and possibly genetic factors (parents who attended music classes may have certain cognitive or motivational profiles passed on to children).


Each is a plausible lurker. The 8-point gap may reflect the effect of music itself, the effect of family environment (with music being a marker for it), the effect of innate cognitive potential, or some combination.


A controlled analysis adjusting for family income, parental education, and school quality might reduce the 8-point gap to, say, 3 points. The remaining 3 points could reflect (i) the causal effect of music, or (ii) the effect of unobserved family-investment factors not captured by the controlled variables.


Only an experimental design (randomly assigning music classes to interested-but-not-yet-enrolled children) would isolate the music-class causal effect. Such an experiment might give a 0-point effect, a 3-point effect, or any other number; the data alone cannot tell us.


The diagnosed reading lists the lurkers and refuses to commit to a causal estimate without further evidence. The diagnostic discipline lets the reader engage with the science without being misled by the headline.


## 11.8 Where This Issue Showed Up Recently


In 2020 and 2021, multiple observational studies of COVID-19 outcomes reported that patients who received early treatment with hydroxychloroquine had lower mortality than untreated patients. The studies were published in major journals, debated in policy circles, and used to inform clinical decisions. (The ivermectin literature of the same period had additional, distinct methodological problems beyond confounding by indication — including the Surgisphere data-fraud incident and a number of small or unblinded trials whose results did not survive scrutiny — and is best treated as a separate case study, not a parallel illustration of the mechanism this chapter is about.)


When randomized trials were conducted on hydroxychloroquine, they showed no causal effect on mortality. The observational gap was largely the result of lurking variables.


Specifically: patients who received hydroxychloroquine in observational data were often patients who had access to medical care (income, insurance, geography, healthcare engagement), who had milder underlying disease (selection by indication; sicker patients sometimes get hospitalized before they get the outpatient drug), or who were younger (treatments were sometimes preferentially given to younger patients believed to benefit more). All of these confounders predict lower mortality.


The observational comparison thus mixed (i) the actual drug effect, (ii) selection by patient characteristics, and (iii) selection by access to care. Disentangling them was impossible from the observational data alone. The randomized trials showed that the actual hydroxychloroquine effect was approximately zero; the observational gap was almost entirely lurking-variable confounding.


This sequence happened multiple times during the pandemic and is a defining example of why observational drug studies should be interpreted with caution. The diagnostic lesson: when reading any observational comparison of treated vs. untreated patients in a clinical setting, the most likely lurker is the selection mechanism by which patients ended up in one group vs. the other. The selection mechanism almost always correlates with the outcome.


## 11.9 Adding to the Diagnostic Card


> **Card #11 (Ch 11).** What other variable could plausibly be associated with both the exposure and the outcome? Walk through the five-step search (chooser, bundle, behaviors-tracking, between-exposure-and-outcome selection, timing) to surface candidate lurkers. Are any plausible enough to be doing the work the analysis attributes to the exposure?


With Card #11 we have the central analytic question for any observational study. It will reappear in Chapters 13, 14, 19, and 20.


## 11.10 Exercises


### Concept Check


**Q1.** Identify a plausible lurking variable for each association.


(a) Adults who own dogs walk 30% more than adults who don't.


(b) Cities with more libraries have higher literacy rates.


(c) Students who take SAT prep courses score higher on the SAT.


(d) Countries with more McDonald's restaurants per capita have higher life expectancy.


Hint
For each, ask: what third variable could cause both?


**Answer:**


(a) Mobility / physical capacity. Adults who are mobile enough to walk a dog walk more in general; mobility is correlated with both dog ownership and walking.


(b) City wealth or population size. Wealthier or larger cities have both more libraries and higher literacy through education spending and infrastructure.


(c) Family income or parental investment. Families that pay for SAT prep also invest in other educational supports that boost SAT scores directly.


(d) National wealth. McDonald's per capita correlates with country development; country development correlates with longer life expectancy through healthcare, sanitation, and nutrition.


**Q2.** A study finds that adults who eat breakfast have lower BMI than adults who don't. The author concludes that breakfast causes lower BMI.


(a) Identify two lurking variables.


(b) Suppose the author "controlled for income, age, and sex." Is the causal conclusion now justified?


Hint
Income, age, sex are obvious controls. What else might be operating?


**Answer:**


(a) Two lurkers: (i) overall dietary discipline. Adults who eat breakfast may be more consistent eaters generally, choosing healthier portions throughout the day. (ii) Sleep quality / schedule. Adults who sleep regular hours have time for breakfast; those who don't sleep enough may skip it. Sleep quality correlates with BMI for separate metabolic reasons.


(b) The conclusion is not justified. Controlling for income, age, sex addresses three confounders but not the two above (overall dietary discipline, sleep quality) or others not measured (cultural background, personality, work schedule). The residual bias from these uncontrolled lurkers may still account for much or all of the breakfast-BMI association. Only an experimental design would isolate the breakfast effect.


**Q3.** When researchers say a study "controlled for" specific variables, what does this accomplish, and what does it not accomplish?


Hint
Observed vs. unobserved.


**Answer:** Controlling for a variable removes (in expectation) its association with the exposure, so the estimated effect of the exposure no longer reflects confounding through that variable. This is a real and important correction.


It does not accomplish: (i) removing confounding from variables not controlled (including variables not observed or not measured); (ii) addressing reverse causation; (iii) ensuring that the variables used for control are themselves measured well (measurement error in the controls leaves residual confounding); (iv) addressing model misspecification (regression with a linear control variable doesn't capture nonlinear confounding).


A useful phrasing: "controlled for" means "the analysis attempts to remove confounding by these variables, conditional on them being measured well and the model being right." It does not mean "all confounding has been removed."


### Application Problems


**Q1.** A workplace study finds that employees who attend optional wellness seminars take 23% fewer sick days than employees who don't attend. The HR department concludes that wellness seminars improve employee health and recommends expanding the program.


(a) Identify the most plausible lurking variables.


(b) Sketch what a randomized trial of the wellness program would look like.


(c) Suppose the HR department, instead of running a trial, statistically controls for age, sex, tenure, and salary. Does this resolve the lurking-variable problem?


Hint
"Optional" is doing important work here. Who attends optional seminars?


**Answer:**


(a) Most plausible lurkers: (i) baseline health and wellness orientation. Employees who attend optional wellness seminars are likely already health-conscious; their lower sick-day usage reflects this baseline orientation, not the seminars' effect. (ii) Job engagement / work flexibility. Employees with schedules that allow seminar attendance may have more flexibility generally, including the flexibility to come to work on borderline sick days. (iii) Hidden treatment: employees who attend seminars may also engage with other employer-sponsored wellness programs (gym, EAP), so the seminars are a marker, not a cause.


(b) A randomized trial: randomly select half of interested employees and assign them to attend the seminar series (perhaps with paid time and active follow-up to ensure attendance), and assign the other half to a control (no seminars during the study period, with seminars offered later). Track sick days for both groups over an appropriate follow-up window.


Practical issues: the trial assumes employees are willing to be randomized, which limits to volunteers. The control group may seek out wellness resources elsewhere (contamination). The trial requires longer follow-up to capture meaningful health changes.


(c) Statistical control of age, sex, tenure, salary addresses some confounders but not the most plausible ones (baseline health orientation, work-style differences, parallel engagement with other wellness resources). The 23% gap might shrink with these controls, but residual confounding from the unmeasured lurkers will likely remain large. The "controlled" estimate is more credible than the raw one but is not a causal estimate; it's a confounder-attenuated association.


A useful response to the HR department: the wellness seminars may be valuable for many reasons, but the 23% reduction in sick days as evidence of the seminars' causal effect is weak. To learn the causal effect, run a small randomized pilot. Without that, the program's expansion is justified on grounds other than the 23% figure.


**Q2.** A research team reports: "Universities that offer mental-health peer-support programs have 30% lower rates of student suicide than universities without such programs."


(a) Identify lurking variables that could explain the 30% gap without the peer-support programs being causal.


(b) Suppose someone asks, "If we control for institutional size, wealth, and student demographics, can we make a causal claim?" Address this.


(c) Sketch a study design that would more credibly estimate the causal effect of peer-support programs.


Hint
Universities choose whether to offer programs; what does the choice correlate with?


**Answer:**


(a) Lurkers: (i) institutional commitment to student mental health. Universities that offer peer-support programs are likely the same ones that offer counseling resources, psychiatric services, academic accommodations, and the broader infrastructure of mental-health care. The peer programs are a marker for institutional commitment, not its cause. (ii) Student-body characteristics. Universities with strong mental-health programs may attract or retain different student bodies (e.g., students seeking such programs choose those universities). (iii) Reporting and identification practices. Universities with more mental-health infrastructure may identify and report suicide more accurately or less stigmatically; reported rates can differ from actual rates by university culture.


(b) Controlling for institutional size, wealth, and demographics addresses some confounding but not institutional commitment, which is the most plausible major lurker. The 30% gap might shrink to, say, 15%, but the residual is still likely driven by overall institutional commitment to mental health. The causal claim is not justified.


(c) A more credible design: a cluster-randomized trial in which universities (clustered units) are randomly assigned to receive a standardized peer-support program (treatment) or not (control). After several years, suicide rates are compared. Strengths: randomization handles the selection of which universities adopt programs; standardization isolates the program effect from broader institutional commitment.


Weaknesses: universities are large units and randomization is expensive; the number of universities that could be randomized is limited; spillover effects (treatment universities sharing their program with control universities) may attenuate the comparison; ethical issues with not offering mental-health programs at control universities.


A second design: a difference-in-differences study comparing universities that adopted programs in a particular year to those that didn't, using before-and-after data. The assumption: the universities that adopted at that time would have moved in parallel with non-adopting universities absent the program.


The clean position: the 30% gap is associational; a causal claim requires either a randomized trial or strong defenses against the lurking-variable argument. The latter is hard for an outcome as confounded as student mental health.


### Think Deeper


**Q1.** A famous example of confounding in observational studies is the relationship between hormone replacement therapy (HRT) and heart disease. Observational studies in the 1990s found that women on HRT had 35-50% lower rates of heart disease than women not on HRT. Subsequent randomized trials in the early 2000s found that HRT had no protective effect, and in fact slightly increased heart-disease risk. Discuss what likely happened.


**Discussion:** The HRT case is the canonical illustration of how observational confounding can produce strong-looking effects that disappear or reverse under randomization.


In the 1990s, HRT was preferentially prescribed to and chosen by women who were generally healthier, more health-conscious, and more engaged with their medical care — better access to care, higher education and income, more exercise and healthier diets, and lower baseline cardiovascular risk independent of HRT. The observed 35–50% gap thus mixed (i) the actual HRT effect (slightly negative, as the trial later showed) with (ii) the substantial baseline-health differences between women who chose HRT and those who didn't. The randomized trial removed the second component by construction (women were assigned regardless of baseline characteristics), and the residual effect was different from — even opposite in sign to — the observational signal.


Two lessons carry forward. First, observational and randomized evidence can disagree systematically on the same treatment, and when they do, the trial usually wins. Second, confounding can reverse direction, not just attenuate: a large observed association is not, by itself, protection against being entirely confounded. See also §11.4 (what "controlled for" does and doesn't accomplish) and §11.5.2 (the fork structure that this case instantiates).


**Q2.** Some statisticians have argued that, given the cost and difficulty of randomized trials, we should rely more on careful causal-inference methods (propensity scoring, instrumental variables, sensitivity analyses) applied to observational data. Others argue that observational methods can never reach the level of confidence that randomization provides. Discuss the trade-off.


**Discussion:** The trade-off is real and the question is open in the methodological literature.


The argument for relying more on observational methods: randomized trials are expensive, slow, often impractical (for many lifestyle exposures), often not generalizable (volunteers may differ from the target population), and often statistically underpowered. Modern observational methods can adjust for many measured confounders, can quantify the sensitivity of the result to unmeasured confounders, and can produce estimates from much larger and more representative populations than trials. For some questions, observational evidence with strong design and careful analysis is the only realistic source of evidence.


The argument for prioritizing randomized trials: the assumption underlying observational methods (no unobserved confounding) is unverifiable and often wrong. Sensitivity analyses can quantify possible bias, but they require specifying the strength of unobserved confounders, which is itself an assumption. Historical examples (HRT, hydroxychloroquine for COVID, vitamin D for many outcomes) show that observational estimates can be substantially wrong even when applied carefully. The methodological discipline of insisting on randomization is what keeps causal claims honest.


A middle position (probably the most-held view in current practice): both have a role. Randomized trials are gold standard for testing specific causal effects under controlled conditions. Observational methods are essential for estimating real-world effects, generating hypotheses, and answering questions where randomization is impossible. The two should be combined: a trial establishes the causal direction; observational data estimates the effect's magnitude in real-world populations.


The deeper point: the choice of evidence-evaluation standard is a value judgment as well as a methodological one. Insisting on randomization produces fewer causal claims but higher confidence in those that are made. Accepting more observational evidence produces more causal claims but higher false-positive rates. Different fields make different trade-offs; modern medicine leans toward the strict standard; social science often must rely on observational evidence for practical reasons.


For an AP Statistics reader: the takeaway is that lurking variables are not just a theoretical concern; they have driven major reversals in mainstream scientific conclusions. Diagnostic skepticism toward observational causal claims is not contrarian; it is good practice.


## Chapter Summary


This chapter introduced lurking variables (and the closely related notion of confounders) as the central challenge of observational causal inference. We walked through a five-step heuristic search: who chose the exposure; what's bundled with it; what behaviors track it; what selection happens between exposure and outcome; what timing artifacts could mimic causation. We distinguished plausible from demonstrated lurkers, and we discussed what "controlled for" does and doesn't accomplish. We then introduced causal diagrams (DAGs) as a visual complement to the verbal search — three basic shapes (chain, fork, collider) that encode the structural assumptions behind any causal inference and that tell you exactly which variables to control for (forks) and which to leave alone (mediators, colliders).


We added Card #11 to the Diagnostic Card: walk the five-step search and identify candidate lurkers; assess whether they're plausible enough to be doing the work the analysis attributes to the exposure.


Chapter 12 takes up randomized assignment as the unique tool that addresses unobserved confounding by construction. The chapter explains why randomization works mathematically and what it doesn't fix.


Chapter 13 takes up confounding by indication as a specific high-frequency case in medical and educational research. Chapter 14 takes up Simpson's paradox as the most dramatic demonstration of lurking variables in aggregated data. Together, Chapters 11 through 14 give you the toolkit for diagnosing causal claims from observational data.


The cumulative lesson of Layer III to this point: causal claims from observational data require argument, not just data. The argument is about ruling out lurking variables, and the rigor of the argument is what separates strong observational causal evidence from weak. AP Statistics free-response questions reward this argument-building skill explicitly.


---

© Socratopia — socratopia.app← PreviousObservational vs. Experimental Studies — The Foundational AP Stats DistinctionNext →Randomized Controlled Experiments — Why Randomization Solves Confounding•*Card #11 is in your pocket now. Chapter 12 explains why randomization is the one tool that handles unobserved lurkers by construction — and the four problems it still doesn't fix. Want to walk into it together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 12: Randomized Controlled Experiments — Why Randomization Solves Confounding


The previous chapter ended with a worry: in observational data, we can only adjust for the lurking variables we observe, and the most important lurkers are often the ones we don't observe. The worry is real and unfixable as long as we're stuck with observational data.


The experimental design solves the worry, and the tool that solves it is randomization. The math behind why is simple. The practical implementation is not always simple, and the limits of what randomization solves are themselves important to understand. This chapter takes up randomized controlled experiments in detail: what they are, why they work, how they work, and what they don't fix.


## 12.1 What Randomization Buys You


Randomization is the assignment of units to treatment groups by a known random mechanism that is independent of unit characteristics. In the simplest case (an SRS-style randomization), each unit has the same probability of being assigned to each treatment.


The property it buys: across many hypothetical re-runs of the randomization, the two (or more) treatment groups are balanced on every baseline characteristic, observed and unobserved. This is the crucial fact.


To see why, suppose we randomly assign 200 patients to drug or placebo. By chance, the drug group might have a slightly higher average age. By chance, the placebo group might have slightly more women. By chance, one group might have more patients with prior heart disease. But across many hypothetical replications of the randomization, the average difference on each variable is zero. There's no systematic tilt.


If, in the realized trial, the drug group's outcomes differ from the placebo group's, the difference is due to (i) the drug's effect, plus (ii) the chance imbalances that happened in this particular randomization. The chance imbalances are characterizable by statistical inference: they produce a margin of error around the estimated effect. The systematic component is the drug.


This contrasts with observational data, where the two groups differ systematically on baseline variables (because patients chose their group based on baseline characteristics), and there is no way to characterize the systematic component without strong assumptions about which variables matter.


The advantage of randomization is precisely that it doesn't require those assumptions. It handles unmeasured confounders by the same mechanism as measured ones: by balancing them across groups, on average.


## 12.2 The Anatomy of a Randomized Controlled Trial


A randomized controlled trial (RCT) is the standard format for testing causal effects of treatments. Its components:


**Eligibility criteria.** The population from which subjects are drawn. These constraints (e.g., adults age 18-65 with mild-moderate hypertension and no contraindications) define the trial's intended generalization.


**Recruitment.** Eligible individuals are invited; those who agree (and meet eligibility) are enrolled.


**Baseline measurements.** Before randomization, key characteristics are measured (age, sex, baseline outcome value, etc.). These serve two purposes: to check the randomization balance and to allow stratification or adjustment in analysis.


**Randomization.** Each enrolled subject is assigned to treatment or control by the random mechanism.


**Blinding (if possible).** Subjects don't know which arm they're in (single-blind). Researchers measuring outcomes don't know either (double-blind). Blinding prevents bias in subjective measurements and in how subjects respond.


**Treatment administration.** Subjects receive their assigned treatment. The control group receives placebo (or active control, depending on the design).


**Follow-up.** Outcomes are measured at predetermined time points.


**Analysis.** The primary analysis compares outcomes between treatment groups by intention-to-treat (described below).


Each component has its own care. The success of the trial depends on each working as planned.


### Definition: Placebo


A **placebo** is an inert intervention (typically a pill identical in appearance to the active drug but containing no active ingredient) given to the control group so that the experience of receiving treatment is identical between groups except for the active component.


The placebo controls for the *placebo effect*: the response that subjects show simply because they believe they are receiving treatment. Without a placebo, an observed improvement in the treatment group could be due to the placebo effect rather than the drug. With a placebo, both groups experience the placebo effect, and the difference between groups isolates the drug effect.


### Definition: Blinding


**Blinding** is the procedure of keeping participants (and often researchers) unaware of which treatment a subject received.


The reason: people who know they received the active treatment (or who know they received placebo) may report outcomes differently. Researchers who know which arm a subject is in may measure outcomes differently. Blinding prevents this differential reporting/measurement.


Some interventions cannot be blinded (surgery, lifestyle interventions). For these, the trial design has to accept that blinding-related bias may be present.


### Definition: Intention-to-Treat (ITT) Analysis


**Intention-to-treat analysis** compares outcomes by the group to which subjects were randomized, regardless of whether they actually received or completed the assigned treatment.


The reason: subjects who drop out, switch arms, or don't comply with the assigned treatment are often non-random. Excluding them would re-introduce selection bias. ITT preserves the randomization by analyzing as randomized, even when adherence was imperfect.


The cost: ITT estimates a slightly different quantity (the effect of being assigned to treatment, including imperfect compliance) than per-protocol analysis (the effect of completing treatment). Both estimates can be useful, but ITT is the gold standard for clinical effectiveness.


## 12.3 Three Levels of Randomization


Not all randomizations are at the individual level. The unit of randomization matters.


### 12.3.1 Individual Randomization


Each individual subject is randomly assigned to a treatment arm. This is the standard for most clinical trials and is the cleanest level for inference.


### 12.3.2 Cluster Randomization


Groups of individuals (clusters) are randomly assigned to treatment arms; all individuals within a cluster receive the same treatment.


Cluster randomization is used when individual-level randomization is infeasible or contaminated. Example: testing a school-wide curriculum reform requires assigning curricula at the school level, not the student level (you can't teach two curricula in the same classroom).


The trade-off: cluster randomization has higher variance than individual randomization at the same total $n$
A typical cluster RCT might randomize 40 schools to one of two curricula, with 200 students per school. The 8,000 students cannot be analyzed as if they were independent; the analysis must account for the school-level clustering.


### 12.3.3 Stepped-Wedge Designs


In a stepped-wedge design, all clusters eventually receive the treatment, but they cross over from control to treatment at different randomly-assigned times.


This is useful when you can't deny the treatment to any cluster (perhaps because it's known to be beneficial, or because all clusters want it), but you want to study its effect. Each cluster serves as its own control (pre-crossover) and as a treated unit (post-crossover).


Stepped-wedge designs have become increasingly common in implementation research and public-health interventions. They preserve much of the inferential strength of randomization while being more politically and practically feasible.


## 12.4 What Randomization Doesn't Fix


Randomization, powerful as it is, doesn't solve every problem. Four named issues are important to understand.


### 12.4.1 External Validity


Randomization addresses *internal validity*: the inference within the sample is causally valid. It does not, by itself, address *external validity*: whether the causal effect generalizes to populations outside the trial.


A trial conducted on 500 volunteer adults at one medical center, all between ages 40 and 65, all with mild hypertension, can support a causal claim about *those volunteers*. Whether the effect would be the same in different populations (older adults, more severe hypertension, different ethnic groups, real-world clinical settings) requires additional argument. The argument depends on whether the trial population is similar to the target population on the variables that moderate the treatment effect.


External validity is often weak for trials. Subjects who consent to randomization may differ from the general population on motivation, health literacy, and access to care. The trial's environment (controlled, monitored, well-supplied) differs from real-world settings. Adherence in the trial may be higher than in real-world use.


The discipline: a randomized trial supports a causal claim about its trial population. Generalization to other populations is an additional inferential step that depends on additional information.


### 12.4.2 Attrition


Subjects randomly assigned to a trial sometimes leave before the end. They withdraw, are lost to follow-up, miss visits, or die before the outcome is measured. If attrition is balanced across arms and unrelated to outcomes, it just reduces statistical power. If attrition differs across arms or is related to outcomes, it introduces bias.


ITT analysis partially addresses attrition by analyzing all randomized subjects, often imputing missing outcomes under various assumptions. The success depends on whether the imputation assumptions are reasonable.


A trial with high attrition (e.g., 30% of subjects lost to follow-up) cannot fully recover from the loss, even with careful analysis. The published estimate has substantial residual uncertainty about what happened to the missing subjects.


### 12.4.3 Post-Randomization Contamination


After randomization, events can occur that disturb the comparison. Control subjects may learn about the treatment and seek it on their own (especially for behavioral interventions). Treatment subjects may not adhere or may switch arms. Other treatments may be administered concurrently. The realized comparison may then differ from the planned comparison.


The intent-to-treat principle handles non-adherence within the planned comparison. But it doesn't address what happens when the control group is no longer "no treatment." If 30% of control subjects start the active drug on their own, the comparison estimate is attenuated; the true treatment effect is larger than the observed difference.


Various techniques attempt to recover from contamination (instrumental-variable estimation of compliance-adjusted effects, sensitivity analyses). All require additional assumptions.


### 12.4.4 Measurement Error in the Outcome


Randomization handles confounding in the assignment but does nothing about measurement error in the outcome. If the outcome is measured noisily, the trial has less statistical power and may produce non-significant results even when the treatment is effective. If the outcome is measured in a biased way (different in the treatment vs. control group), randomization doesn't fix the bias.


Blinding helps with one form of biased measurement (subjective outcomes assessed by knowing-the-arm researchers). It doesn't help with objective measurement errors (instrument drift, recording mistakes).


The discipline: randomization is a structural tool for addressing confounding. It is not a substitute for careful outcome measurement. A well-randomized trial with a badly-measured outcome can give a wrong answer.


### Common Misconception


A common student error: thinking randomization addresses every methodological problem in a study.


It doesn't. It addresses one problem (confounding by baseline characteristics) by construction. Other problems (external validity, attrition, contamination, measurement error) require separate design choices and are not solved by randomization alone.


A well-designed randomized trial pays attention to all of these. A randomization without care for the others can still produce biased estimates. The randomization is necessary, not sufficient, for causal inference.


## 12.5 The Role of Placebo and Blinding in More Detail


The placebo and blinding components of an RCT serve specific functions. A few subtleties are worth noting.


**The placebo effect is real and measurable.** Subjects who receive an inert intervention can show genuine clinical improvement, especially on subjective outcomes (pain, mood, fatigue). The effect is a combination of expectation, attention, natural recovery, and regression to the mean. It is not "fake" improvement; the subjects feel better.


**Placebo-controlled trials estimate the *drug effect above placebo*.** This is usually what we want to know. We don't want to know "does the drug + the placebo effect improve outcomes" (it usually does); we want to know "does the drug itself add something to what the placebo effect already provides." The placebo control isolates the drug effect.


**Blinding is most important for subjective outcomes.** When the outcome is "pain rating" or "quality of life," the subject's expectation of being in the active arm can affect the reported outcome. Blinding minimizes this. For objective outcomes (mortality, lab values), blinding is less critical, though still helpful for preventing differential measurement by researchers.


**Some interventions can't be blinded.** Surgery, lifestyle interventions, and complex psychotherapies are difficult to blind. For these, comparison arms are sometimes "active control" (a sham surgery, an attention-control intervention, a different therapy) to provide a controlled comparison without a placebo proper.


## 12.6 When Randomization Isn't Possible


For many causal questions, randomization is impossible. Smoking cannot be ethically randomly assigned. Long-term lifestyle changes can't be randomly assigned in a way that's sustainable. Parental income can't be randomized. Many interventions in education, policy, and social science can't be randomized at scale.


For these questions, the causal inference must come from observational data plus the strongest possible adjustment for confounding. Modern methods (propensity scores, instrumental variables, regression discontinuity, difference-in-differences) all attempt to recover causal estimates from observational data. They make assumptions; the strength of the inference depends on the assumptions holding.


A useful position: when randomization is possible and feasible, use it. When it isn't, use the strongest observational method available, transparent about assumptions and limitations. Refuse to make strong causal claims when the assumptions are particularly fragile.


## 12.7 Received Reading vs. Diagnosed Reading


A press release: "A new drug for major depression reduced symptom severity by 35% in a clinical trial."


Received reading: The drug reduces depression severity by 35%.


Diagnosed reading: The 35% reduction is the difference between the drug arm's outcome and the control arm's outcome in the trial. The diagnosis requires several questions.


1. *Was the trial randomized?* If yes, the comparison addresses confounding by baseline characteristics. If no, all the lurking-variable concerns of Chapter 11 apply.


2. *Was the control arm placebo-controlled?* If yes, the 35% is the drug effect above placebo. If the control was "no treatment," the 35% includes both the drug effect and the placebo effect.


3. *Was the trial blinded?* If yes, expectations are matched across arms. If no, subjects in the drug arm may have reported greater improvement due to expectation.


4. *What was the population?* If the trial was in adults with severe major depression at a specialty clinic, the 35% applies to that population. Generalization to mild depression, to other clinical settings, to other age groups, requires assumption.


5. *What was the attrition rate?* If high, the realized comparison may understate or overstate the effect.


6. *What was the outcome measure?* Symptom severity measured how? By the subject's self-report? By a clinician's structured interview? By a behavioral measure? The interpretation depends on the instrument.


The popular reading assumes all of these are fine; the diagnosis examines them one by one.


## 12.8 A Pattern That Recurs in Reporting


In recent years, the FDA has approved several new treatments for major depression on the basis of randomized trials. The trials varied substantially in their methodology and produced effect sizes ranging from modest to large.


A pattern in the field: subsequent real-world studies of the same drugs often show smaller effects than the original trials. The "efficacy-effectiveness gap" is well-known in clinical research. Several mechanisms contribute:


1. Trial subjects are typically more adherent than real-world patients (they were selected and supported).
2. Trial subjects have fewer comorbid conditions than typical patients.
3. Trial subjects receive the drug as monotherapy (real patients often take multiple drugs).
4. Trial outcomes are measured carefully and frequently (real-world outcomes are measured by clinical judgment, with more noise).
5. Placebo response in trials of depression has been rising over decades, narrowing the trial-detected drug effect even when the drug works.


The randomized trial's internal validity is high; external validity is more questionable. The diagnostic discipline is to read the trial result as a causal effect in the trial population and to estimate the real-world effect separately using observational data and clinical experience.


This is a general lesson: even with randomization, the trial answers a specific question for a specific population. Extrapolation to real-world outcomes requires additional reasoning.


## 12.9 Adding to the Diagnostic Card


> **Card #12 (Ch 12).** If the design is experimental, was randomization used (and at what scale: individual, cluster, stepped-wedge)? If so, also check: external validity (population), attrition, post-randomization contamination, and outcome measurement. Randomization solves confounding by construction but not these other problems.


With Card #12, our diagnostic vocabulary now distinguishes both whether a study is experimental (Card #10) and how well-designed the experiment is (Card #12).


## 12.10 Exercises


### Concept Check


**Q1.** For each randomized trial design, identify the level of randomization.


(a) 500 adults with insomnia are randomly assigned individually to either a new sleep medication or placebo.


(b) 40 schools are randomly assigned to either a new health-education curriculum or the existing curriculum; all students in each school receive their school's assigned curriculum.


(c) 20 hospitals are randomly assigned to begin a new infection-control protocol at one of 5 different start dates over a 2-year period; all hospitals eventually implement the protocol.


Hint
What's the unit at which randomization happens?


**Answer:**


(a) Individual randomization.


(b) Cluster randomization (schools as clusters).


(c) Stepped-wedge cluster design (clusters cross over from control to treatment at randomly assigned times).


**Q2.** A randomized trial of a behavioral intervention for smoking cessation has 40% attrition by the 6-month follow-up. The treatment arm has 35% attrition; the control arm has 45%. ITT analysis is used.


(a) Why is the attrition rate concerning?


(b) Why is the difference in attrition between arms concerning?


(c) What can ITT analysis recover, and what can it not?


Hint
Differential attrition may be related to the outcome.


**Answer:**


(a) High attrition means the realized sample is smaller than the planned sample, with reduced statistical power. More importantly, the subjects who left may differ from those who stayed in ways related to the outcome.


(b) Differential attrition (treatment arm 35%, control arm 45%) is concerning because the missingness mechanism may differ between arms. Possibilities: control subjects may have dropped out because they couldn't quit and felt embarrassed; treatment subjects may have stayed because they were engaged with the intervention. The realized comparison is no longer a clean comparison of treatment vs. control on the original population.


(c) ITT analysis preserves the randomization-as-assignment but doesn't fill in missing data. It can produce an effect estimate for the assigned-to-treatment population, but the estimate is biased by the differential attrition. Sensitivity analyses (assuming various rates of smoking cessation in the missing subjects) can bound the bias under different assumptions. The clean interpretation: the trial produced an estimate with high uncertainty due to attrition, and this uncertainty should be reflected in the reporting.


**Q3.** Why is it important to blind not just the subjects but also the researchers measuring the outcomes?


Hint
Researchers can introduce bias too.


**Answer:** Researchers who know which arm a subject is in can introduce measurement bias even unconsciously. They may interpret ambiguous responses more favorably for the treatment arm, or count borderline cases as treatment successes more readily. The effect is sometimes called *experimenter bias* and is well-documented.


For objective outcomes (a blood pressure reading from a digital monitor) the bias is small. For subjective outcomes (a quality-of-life assessment based on conversation, a depression severity rating, a pain rating), the bias can be substantial. Blinding the outcome assessors removes this source of bias.


This is why high-quality trials are *double-blind*: subjects don't know, and researchers don't know. Triple-blinding (extending to the analyst) is increasingly common to prevent analytic bias in interpretation.


### Application Problems


**Q1.** A pharmaceutical company conducts a 12-week randomized trial of a new drug for arthritis pain. 800 adults with moderate-severe knee arthritis are randomly assigned to drug or placebo. The primary outcome is self-reported pain on a 0-10 scale.


(a) Identify the steps needed for the trial to be considered high-quality.


(b) Suppose the trial finds a 1.2-point reduction in pain on the drug arm and a 0.8-point reduction on the placebo arm. What is the estimated drug effect? Is the difference clinically meaningful?


(c) Discuss the trial's external validity. To which population does the 0.4-point effect apply?


Hint
A 0.4-point difference on a 10-point scale is statistically detectable but not necessarily meaningful.


**Answer:**


(a) Steps: enrollment of subjects meeting eligibility (moderate-severe knee arthritis, no contraindications, willing to be randomized); random assignment to drug or placebo with the placebo identical in appearance to the drug; double-blinding (subjects and outcome assessors); 12-week follow-up with measurements at baseline and at intervals; intention-to-treat analysis; sensitivity analyses for missing data; pre-registration of the protocol and analysis plan; publication of the result regardless of significance.


(b) Estimated drug effect: 1.2 − 0.8 = 0.4 points on a 0-10 scale. The placebo effect (0.8 points) is the change observed in the control arm, due to placebo response, natural fluctuation, and regression to the mean. The drug effect *above placebo* is 0.4 points.


Is 0.4 points clinically meaningful? It depends. On a 0-10 pain scale, a 1-point change is often considered the minimum clinically important difference (MCID) for arthritis pain in the clinical literature. A 0.4-point effect is below this threshold. The drug is statistically detectable but not necessarily clinically meaningful. Whether the company can market it depends on regulatory standards (the FDA requires both statistical significance and clinical importance for approval).


(c) The 0.4-point effect applies to adults with moderate-severe knee arthritis who met the trial's eligibility criteria and agreed to be randomized. Generalization to other arthritis populations (mild arthritis, other joints, more severe disease) requires assumption. Generalization to other age groups (older adults with multiple comorbidities, who are often excluded from trials) requires assumption. The trial answers the question "what's the drug's effect in trial-eligible adults"; the real-world question "what's the drug's effect in typical clinical practice" requires post-marketing observational data to answer.


**Q2.** A school district is considering adopting a new math curriculum. Two design proposals are under consideration.


Design A: Randomly assign each 9th-grader (within the same school) to the new curriculum or the old.


Design B: Randomly assign each school to either the new curriculum (all 9th-graders use it) or the old (all 9th-graders use it).


(a) Discuss the strengths and weaknesses of each design.


(b) Suppose contamination is a concern (students in the same school comparing notes or accessing each other's curricula). How does this affect the choice?


(c) Suppose the goal is to estimate the effect that would be observed if the district adopted the curriculum district-wide. Which design more closely matches this goal?


Hint
Design A has lower variance but more contamination risk; Design B has higher variance but cleaner separation.


**Answer:**


(a) Design A (individual randomization): strengths: higher statistical power for a given total sample size; cleaner inference. Weaknesses: contamination between students in the same school (informal sharing of materials, peer effects on learning); practical difficulty of running two curricula in the same school (teachers may have to teach both, scheduling conflicts).


Design B (cluster randomization): strengths: clean separation of curricula (no contamination within a school); realistic implementation (matches how the district would actually adopt the curriculum). Weaknesses: lower statistical power for a given total sample size due to between-school clustering; requires more schools to reach a given power; the trial captures the school-level adoption, including school-level adjustments that wouldn't happen if individual students received the curriculum.


(b) If contamination is significant, Design A's effective comparison is attenuated (the difference between arms understates the curriculum effect because of cross-arm sharing). Design B avoids this. The choice tilts toward Design B.


(c) Design B more closely matches the district-wide adoption scenario. Design A's comparison estimates the effect when the curriculum is used by a subset of students in a school that's also teaching the old curriculum; this is not the real-world scenario. Design B's comparison estimates the effect when entire schools adopt the curriculum, which is closer to district-wide adoption. The trial answers a more relevant question.


The clean position: cluster randomization at the school level is the appropriate design for evaluating curricula intended for school-wide adoption. The methodological cost (lower power per sample) is real but manageable with enough schools.


### Think Deeper


**Q1.** Some critics of randomized trials argue that the trial's controlled conditions are so different from real-world clinical practice that the trial's results don't predict real-world effectiveness. Discuss the trade-off between internal and external validity in randomized trials.


**Discussion:** The trade-off is real and well-recognized in modern methodology.


Internal validity is what randomization buys: within the trial, the causal effect is well-estimated. External validity is what randomization doesn't buy directly: whether the effect generalizes outside the trial depends on whether the trial population and conditions resemble the real-world target.


In practice, trials are often designed to maximize internal validity at some cost to external validity. The trial enrolls selected subjects (volunteers, eligible by stringent criteria), provides extensive support (frequent visits, adherence monitoring, side-effect management), and measures outcomes carefully. The result: high-quality estimates of efficacy in a controlled setting. The trade-off is that the real-world setting differs.


The clean methodological response: complement trials with real-world evidence. Trials establish that an intervention works under controlled conditions; observational studies in real-world settings estimate effects in typical use. The two are combined for a fuller picture.


A specific design: *pragmatic trials* that minimize the differences from real-world practice (broader eligibility, less intensive monitoring, real-world outcome measures). These sacrifice some internal validity for higher external validity. They are increasingly common in implementation research.


A second design: *adaptive trials* that allow for design changes during the trial based on accumulating data (response-adaptive randomization, sample-size re-estimation). These can be more efficient but require careful pre-specification of the adaptation rules.


The deeper point: there's no single "best" trial design. The right design depends on the question. For regulatory approval of a new drug, internal validity is paramount; for real-world implementation, external validity matters more. The methodological discipline is to match the design to the question.


**Q2.** Why are randomized trials so much more common in medicine than in social science? What does this asymmetry tell us about the methodological landscape?


**Discussion:** The asymmetry has several causes, and reflects deep differences in what each field can and cannot do.


In medicine, randomization is feasible for many interventions: drugs can be randomly assigned (the drug is given or not, and the assignment is the only systematic difference); surgical procedures can be compared in trials; preventive interventions can be tested. The cost of trials is high but justifiable for the regulatory and clinical decisions they support.


In social science, many key exposures can't be randomized: parental income, education level, neighborhood quality, family structure, employment, schooling. Some can be randomized in small trials (educational interventions in schools; job-training programs; nudges in laboratory experiments) but not at the scale where the underlying social variables operate.


What this tells us about methodology: social science has had to develop more sophisticated observational and quasi-experimental methods because randomization is often unavailable. Propensity scoring, difference-in-differences, regression discontinuity, instrumental variables, and others were developed largely in the social-science literature for exactly this reason. The methodological sophistication of observational causal inference in economics, sociology, and political science exceeds that in much of clinical medicine.


The asymmetry has costs: causal claims in social science are often less confident than in medicine, even after extensive methodological care. Replicability has been a concern in social science (the "replication crisis" of the 2010s and 2020s). The reasons include the methodological difficulty plus underpowered studies plus pressure to publish surprising findings.


The deeper lesson: the methodological standard a field can reach depends on what's feasible. Medicine can demand randomized trials and get them; social science often can't. Each field's evidence should be evaluated by its own standards, with awareness of what those standards permit and what they don't.


For an AP Statistics reader: the takeaway is that randomization is the gold standard, but it's not always available. Where it's not, observational evidence with careful design is the next best. The causal claims that result are necessarily weaker, and the reading discipline is to recognize the difference.


## Chapter Summary


This chapter took up randomized controlled experiments as the methodological solution to the unobserved-confounding problem of observational studies. Randomization balances all baseline variables (observed and unobserved) across treatment arms in expectation, making the comparison between arms a clean causal comparison.


We surveyed the anatomy of a randomized controlled trial (eligibility, recruitment, randomization, blinding, placebo, follow-up, intention-to-treat analysis) and the three levels of randomization (individual, cluster, stepped-wedge). We named four things randomization doesn't fix (external validity, attrition, post-randomization contamination, measurement error).


We added Card #12 to the Diagnostic Card: confirm that randomization was used (and at what scale), and check the other issues (external validity, attrition, contamination, outcome measurement) that randomization doesn't solve.


Chapter 13 takes up *confounding by indication* as a particular high-frequency confounding mechanism in medical and educational research: when the reason a participant received a treatment is itself the dominant predictor of their outcome. Chapter 14 closes Layer III with Simpson's paradox.


By the end of Layer III, you'll have the full causal-inference toolkit: how to read a study to identify whether it supports an associational or causal claim, what confounders to consider, what randomization buys, what it doesn't, and how to spot the most subtle confounding patterns. Combined with the Layer II toolkit on sampling, you'll be prepared to read any observational or experimental study with appropriate diagnostic skill.


---

© Socratopia — socratopia.app← PreviousLurking Variables — How to Identify ThemNext →Confounding by Indication•*Knowing randomization is the gold standard is only half the story. Chapter 13 walks into the trickiest confounder in clinical and educational research — confounding by indication. Ready to take it on together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 13: Confounding by Indication


A primary-care doctor is reviewing two years of her practice's outcomes. She notices that patients she put on a particular blood-pressure medication had a 22 percent higher rate of heart attacks than patients she did not put on it. The number is striking. It seems to suggest the medication is harmful, possibly worse than no medication at all.


The number is real about her practice. The conclusion is almost certainly wrong. The reason: she put patients on the medication when their blood pressure was high enough to warrant it. The patients who got the medication were sicker at baseline than the patients who didn't, on the very dimension that predicts heart attacks. The 22 percent higher rate is partly the medication's effect (which research suggests is to lower heart-attack risk) and largely the baseline-risk difference (which dominates the comparison).


This is *confounding by indication*. It is a particularly stubborn form of lurking-variable confounding, and it is everywhere in observational medical and educational data. This chapter takes it up in detail.


## 13.1 The Defining Mechanism


### Definition: Confounding by Indication


**Confounding by indication** is a form of confounding in which the reason a participant received a particular treatment is itself associated with the outcome being measured. The indication for treatment (the reason for treating) becomes the confounder.


In plain language: confounding by indication is what happens when patients who got the treatment got it *because* they had characteristics that predict the outcome anyway.


It's a special case of the lurking-variable framework of Chapter 11. The lurker is the indication (the condition that prompted treatment, or the underlying severity, or the patient's risk profile). The exposure is the treatment. The outcome is whatever endpoint is being measured.


What makes this case special is that the lurker is *baked into the assignment process itself*. The exposure and the lurker arrive together by design: doctors prescribe based on patient characteristics, and those characteristics predict outcomes. You can't separate them by ordinary statistical adjustment unless you have very good measures of the indication, and often you don't.


## 13.2 Two Worked Domains


### 13.2.1 Medical Research


The medical case is the standard one. A treatment is given to patients who are sicker (or who are at higher risk) than the comparison group. Examples:


- *Heart medications.* Patients prescribed beta-blockers, ACE inhibitors, or statins are typically those with cardiovascular risk factors. Their baseline risk for cardiac events is higher than the unprescribed comparison. Observational comparisons of these drugs vs. no-drug can show null or even harmful associations, when randomized trials of the same drugs show clear benefit.


- *Antibiotics.* Patients prescribed antibiotics in primary care are typically those with apparent bacterial infection or significant illness. Comparing antibiotic vs. no-antibiotic outcomes in observational data shows the antibiotic group has worse outcomes (they were sicker). The clean causal effect of antibiotics requires randomization.


- *Surgical procedures.* Patients who undergo a procedure are selected by clinical judgment: severity warrants intervention, patient is a good surgical candidate. Outcomes after surgery, compared to patients who didn't have surgery, mix the procedure's effect with the patient-selection effect.


In each case, the indication (the reason for treatment) is what predicts outcomes, and the treatment itself is correlated with the indication. The causal effect is confounded by the very mechanism that produced the treatment.


### 13.2.2 Educational Research


The educational case has the same structure. Students enter interventions because they need them. Their pre-intervention condition predicts their post-intervention outcomes.


Examples:


- *Tutoring programs.* Students enrolled in tutoring are typically struggling academically. Their post-tutoring grades, compared to non-tutored students' grades, mix the tutoring effect with the baseline grade difference. Tutored students may have better post-intervention grades than they would have had without tutoring, while still having lower grades than non-tutored students.


- *Remedial classes.* Students placed in remedial classes are those whose prior academic performance was low. Their outcomes look worse than non-remedial students' outcomes; the comparison is confounded by the placement criterion.


- *Special-education services.* Students receiving services are selected on need; their outcomes appear worse than non-service-receiving students; the comparison can't disentangle the service's effect from the need that prompted it.


In each case, the educational intervention is selected for students who need it, and the need predicts the outcome.


## 13.3 The Direction of the Bias


A useful diagnostic: confounding by indication usually biases observational treatment-effect estimates *toward the null* or *in the wrong direction*.


If treatment is given to higher-risk patients, the higher baseline risk produces worse outcomes in the treatment arm. The observed comparison thus shows a smaller treatment benefit than the true effect (toward null), or even a worse outcome in the treatment arm (wrong direction), even when the treatment is genuinely beneficial.


The doctor in the opening vignette saw exactly this: a 22 percent higher heart-attack rate in the medicated group, when the medication actually lowers heart-attack risk in randomized trials. The observational comparison mixed two effects: the medication's protective effect (negative) and the baseline-risk difference (much larger and positive). The net result was wrongly signed.


This is the most dangerous feature of confounding by indication. A naive observational comparison can suggest a treatment is harmful when it is actually beneficial. Or a treatment is neutral when it is actually harmful. The bias can be large enough to reverse the apparent direction of the effect.


A useful slogan: in observational medical data with confounding by indication, the *worst-looking* treatments are often the ones given to the sickest patients, not the ones causing the worst outcomes. Diagnosis-by-association without accounting for indication leads to wildly wrong conclusions.


## 13.4 Partial Remedies


Several techniques attempt to address confounding by indication in observational data. None fully succeeds when the indication is unobserved or imperfectly measured. The major techniques:


### 13.4.1 Stratification on Baseline Severity


Divide the data into strata based on the indication (baseline severity, prior risk, etc.) and compare the treatment effect within each stratum. If you have good measures of severity, this addresses much of the confounding.


The limitation: the strata are defined by the variables you can measure. Unmeasured aspects of severity remain as confounders within each stratum.


### 13.4.2 Regression Adjustment


Include the indication as a covariate in a regression model of the outcome. The treatment-effect coefficient then represents the effect adjusting for the indication.


The limitation: like stratification, this works only for the variables you observe and only insofar as the model captures the relationships. Nonlinear effects, interactions, or unobserved confounders leave residual bias.


### 13.4.3 Propensity-Score Methods


Estimate the probability of receiving treatment as a function of observed baseline variables (the propensity score). Then either match treated to untreated patients with similar propensity scores, or weight observations by the inverse propensity, or include the score as a covariate. The aim is to balance the comparison groups on all the observed variables that predict treatment.


The limitation: propensity scoring requires that all relevant confounders be measured (the "no unobserved confounders" assumption). When the most important confounders are unobserved (clinical gestalt, patient anxiety, social factors), the residual bias can remain large.


### 13.4.4 Instrumental Variables


Find a variable that affects treatment assignment but does not directly affect the outcome except through the treatment. Use this "instrument" to estimate the causal effect, isolating it from confounding.


Example: in studies of intensive vs. standard medical management, the patient's distance from a specialty center might serve as an instrument (close patients more likely to get intensive management, but distance shouldn't directly affect health outcomes). The instrument's variability lets you estimate the causal effect.


The limitation: valid instruments are rare. The assumption "the instrument doesn't directly affect the outcome" is often debatable. When the assumption fails, the estimate is biased.


### 13.4.5 Randomization (When Possible)


The cleanest remedy is randomization, which we discussed at length in Chapter 12. By assigning treatment randomly, the indication is balanced across arms in expectation, and the causal effect can be cleanly estimated.


For many of the cases that motivate confounding-by-indication concerns (existing clinical practice, established treatments), randomization is feasible (and many randomized trials of established treatments have been conducted, revising clinical understanding). For others (lifestyle, behaviors, social conditions), randomization is not feasible, and observational methods must suffice with their limitations.


### Common Misconception


A common student error: assuming that "adjusting for baseline severity" fully addresses confounding by indication.


Adjustment helps but doesn't fully address it. The adjustment is on observed variables, and the residual confounding from unobserved aspects of severity (clinical judgment, patient features that doctors register without quantifying) often remains substantial.


A study that reports "we adjusted for age, sex, BMI, smoking, and comorbidities, and the treatment effect remained" has done good methodological work, but the result is not a clean causal estimate. It's an adjusted observational estimate that may still be biased by unobserved indication.


Sensitivity analyses are increasingly used to bound the residual bias. They typically ask: how strong would an unobserved confounder have to be to fully explain the observed effect? The result is an upper bound on plausibility, not a definitive answer.


## 13.5 The Diagnostic Discipline


When reading a study that compares outcomes for treated vs. untreated patients in observational data, a useful checklist:


1. *What was the indication for treatment in this population?* What clinical or contextual factor distinguished patients who got the treatment from those who didn't?


2. *Is the indication itself correlated with the outcome being measured?* If yes (almost always for clinical interventions), confounding by indication is operative.


3. *Was the indication measured well in the data?* The quality of adjustment depends on the quality of measurement.


4. *What methods were used to address confounding by indication?* Stratification, propensity scoring, instrumental variables, regression adjustment, sensitivity analyses?


5. *What residual bias might remain?* Even after the methods applied, what's the most plausible direction and magnitude of remaining bias?


This checklist applies in clinical-research reading and in any setting where treatments are selected based on the units' characteristics.


## 13.6 The Connection to Layer II


Confounding by indication is, structurally, a form of selection bias (Chapter 6), but at the level of treatment assignment rather than sample inclusion. The selection mechanism is: "doctors gave this treatment to patients with these characteristics." If those characteristics correlate with the outcome, the treated group is non-randomly selected on the outcome.


The cure for sample-level selection bias is a better sampling mechanism (probability sample, Chapter 5). The cure for treatment-level selection bias (confounding by indication) is a better assignment mechanism (randomization, Chapter 12). The structural analog is exact.


Both are special cases of the general lesson: when units in the data are non-randomly selected (whether into the sample or into the treatment), the resulting comparison reflects the selection mechanism, not the causal mechanism. Random selection (sampling) or random assignment (experimentation) breaks the link by construction.


## 13.7 Received Reading vs. Diagnosed Reading


A research article: "An observational study of 12,000 patients found that those who received early dialysis for kidney injury had 35 percent higher mortality than those who did not."


Received reading: Early dialysis is harmful and may be worse than no dialysis.


Diagnosed reading: Patients who received early dialysis were patients deemed to need it. Why? Likely because they had more severe kidney injury, more complicated clinical pictures, or higher overall illness severity. The decision to give dialysis is itself a marker of severity.


The 35 percent higher mortality reflects (i) the actual mortality risk of dialysis (which might be positive, negative, or null), plus (ii) the higher baseline mortality risk of patients who needed dialysis. The two are nearly inseparable in observational data.


Strict causal interpretation: the 35 percent figure is uninformative about whether early dialysis is harmful. The figure may reflect the severity gradient, not the dialysis effect. To estimate the causal effect, a randomized trial is needed, in which patients eligible for early dialysis are randomly assigned to early vs. delayed.


A useful one-line response: when an observational study suggests a treatment is harmful, ask first whether the treatment was given to sicker patients. The answer is almost always yes, and the apparent harm is at least partly the severity gradient.


## 13.8 Where This Issue Showed Up Recently


During the early phase of the COVID-19 pandemic in 2020 and 2021, multiple observational analyses of treatments showed striking patterns:


- *Hydroxychloroquine* was associated in some observational data with higher mortality. The drug was being given to sicker patients (those with more severe disease who hadn't responded to other care). The randomized trials that followed showed no effect of the drug; the observational signal was confounding by indication.


- *Anti-IL-6 agents* (tocilizumab and others) were initially observed to have heterogeneous effects in observational data. Patients given these drugs were typically the sickest with cytokine-storm-like presentations. The randomized trials showed clearer benefit in certain subgroups (severe disease) and no clear benefit in others. The observational data was confounding by indication; the randomized data isolated the effect.


- *Steroids (dexamethasone)* in early observational data sometimes appeared neutral or harmful. They were given to the sickest patients with respiratory failure. The RECOVERY randomized trial found clear benefit in patients requiring oxygen or mechanical ventilation; the observational signal had been confounded by indication.


The pattern across drugs is consistent: in observational COVID treatment data, treatment-effect signals are systematically biased by indication, and the bias often makes treatments look worse than they are. Randomized trials regularly find different (and usually more positive) effects.


The diagnostic lesson is structural and not specific to COVID: in any observational comparison of treated vs. untreated patients in a clinical setting, the treatment is selected for sicker patients, and the unbiased causal effect requires randomization or a very strong observational design. The popular pattern of citing observational data to argue that a treatment "doesn't work" or "is harmful" is methodologically weak.


## 13.9 Adding to the Diagnostic Card


> **Card #13 (Ch 13).** Is treatment assignment in this study correlated with baseline severity or other characteristics that predict the outcome? If so, confounding by indication is operative, and the observed treatment effect may be biased (often toward null or wrong direction). What adjustment was used, and what residual confounding likely remains?


This adds a specific lens for clinical and educational research where confounding by indication is the dominant concern.


## 13.10 Exercises


### Concept Check


**Q1.** For each scenario, identify whether confounding by indication is likely operative and predict the direction of the bias.


(a) An observational study compares 5-year mortality for cancer patients who received chemotherapy vs. those who did not.


(b) An observational study compares high-school graduation rates for students who were placed in honors classes vs. those who weren't.


(c) An observational study compares yearly hospital admissions for adults who chose to get a flu shot vs. those who didn't.


(d) An observational study compares post-surgery infection rates for patients who received prophylactic antibiotics vs. those who didn't.


Hint
Ask: who chose the treatment, and what was their baseline state?


**Answer:**


(a) Confounding by indication is operative and severe. Chemotherapy is offered to patients with worse prognosis (more advanced or aggressive cancer). Untreated patients may be patients with very early-stage disease or with conditions where chemo isn't appropriate. The observational comparison would likely show higher 5-year mortality in the chemo arm, but this is the disease, not the treatment. Direction of bias: the chemo effect would look worse (or less beneficial) than it really is.


(b) Likely operative. Students placed in honors classes are typically higher-achieving (selected on prior performance). The comparison group includes students for whom honors wasn't recommended. The observational comparison would show higher graduation rates in the honors group, but this is the prior achievement, not the honors program. Direction of bias: the honors effect would look better than it really is.


(c) Yes, but in a more complex way. People who choose flu shots are typically more health-conscious, have better healthcare access, and may have higher baseline health (or sometimes lower, if they're getting shots due to chronic conditions). The mix is unclear; in many studies, vaccinated populations look healthier overall due to "healthy vaccine effect," so the comparison overstates flu shot's apparent benefit. Direction of bias: the flu shot effect appears more beneficial than it really is.


(d) Operative. Patients given prophylactic antibiotics are typically those with higher risk of infection (longer or more invasive surgery, immune compromise, etc.). The comparison group is lower-risk. The observational comparison may show higher infection rates in the antibiotic group, when in fact the antibiotics are reducing infection from a higher baseline. Direction of bias: antibiotic effect appears worse than it really is.


**Q2.** Why does "adjusting for age, sex, and comorbidities" not necessarily eliminate confounding by indication?


Hint
What clinical considerations go into a treatment decision that aren't captured by those three variables?


**Answer:** Treatment decisions in clinical practice depend on many factors not captured by age, sex, and comorbidities. Specifically:


- *Disease severity within a comorbidity*. A patient with "diabetes" might have well-controlled diabetes or severe complications; the disease state at the time of treatment decision matters but isn't captured by a simple "yes/no" comorbidity flag.


- *Clinical gestalt*. Doctors assess patient appearance, mood, family support, frailty, and overall trajectory in ways that influence treatment decisions but don't enter administrative databases.


- *Patient preferences*. Some patients refuse certain treatments; some seek them out. The choices correlate with patient characteristics that may predict outcomes.


- *Symptom severity vs. test results*. Two patients with similar blood-pressure readings might have very different symptom presentations that influence treatment.


- *Recent events*. A patient who recently had a cardiac event vs. one who didn't are different even if their long-term characteristics look similar.


These unobserved variables jointly comprise the residual confounding by indication. Adjusting for age, sex, and comorbidities addresses some of the variability but leaves the more clinically meaningful selection variables uncontrolled.


**Q3.** Why is confounding by indication particularly likely to produce "wrongly signed" treatment effects in observational data?


Hint
The treatment is given to high-risk patients, so the treated group has worse expected outcomes for non-treatment reasons.


**Answer:** The treatment is selected for patients with higher baseline risk. These patients have worse expected outcomes for reasons unrelated to the treatment (their underlying condition is worse). The treated group's outcomes thus reflect (i) the treatment's effect, plus (ii) the worse baseline.


If the treatment's effect is moderately positive (a 20 percent reduction in mortality), but the baseline difference is large (the treated patients have 40 percent higher baseline mortality), the observed comparison can show the treated group having higher mortality. The treatment is helping (reducing mortality from 40 percent higher to 20 percent higher above the comparison), but the visible signal looks like harm.


For the observed direction to match the true direction, the treatment effect has to be larger than the baseline difference between the groups, which is often not the case. Confounding by indication therefore systematically tends to make beneficial treatments look ineffective or harmful in observational data.


### Application Problems


**Q1.** An observational study finds that elementary-school students enrolled in after-school tutoring have 1.5 grade-level points lower reading scores than students not enrolled in tutoring (12-month follow-up).


(a) Identify the confounding by indication. What variables predict who gets tutoring, and how do they relate to reading scores?


(b) Suppose the study adjusts for prior reading scores. Does this address confounding by indication?


(c) Sketch a study design that would more credibly estimate the causal effect of tutoring.


Hint
Students entered tutoring because of an indication; what's the indication, and does it predict the outcome?


**Answer:**


(a) Tutoring is offered to students whose prior reading skills are below grade level. The indication is "below-grade-level reading skills." This very strongly predicts the outcome (12-month reading scores). The 1.5-grade-level gap reflects (i) the tutoring's effect, plus (ii) the baseline gap between tutored and non-tutored students. The observed gap may reflect a tutoring benefit (the gap would have been 2 levels without tutoring) or a tutoring harm (the gap would have been 1 level without tutoring), but the observational comparison alone can't tell.


(b) Adjusting for prior reading scores helps a lot, since prior scores are a strong predictor of subsequent scores. The adjusted estimate is closer to the causal effect of tutoring. But residual confounding may remain if (i) the indication for tutoring depends on factors beyond just prior scores (parental concern, teacher judgment, behavior); (ii) the relationship between prior and subsequent scores is non-linear; (iii) tutored students have additional support beyond the tutoring that's also correlated with reading. The adjusted estimate is more credible than the raw one but is not a clean causal estimate.


(c) A randomized trial: among students recommended for tutoring (those with the indication), randomly assign half to receive tutoring and half to a wait-list control. After the intervention, compare reading scores at follow-up. This isolates the tutoring effect from the indication. Strengths: clean causal inference. Weaknesses: ethical concerns about withholding tutoring from students who need it; cost of running the trial; the trial's population is "students recommended for tutoring," not "all students," so external validity is limited.


A second design: regression discontinuity, using a test-score cutoff for tutoring eligibility. Students just above and just below the cutoff are very similar except in their assignment. Comparing them estimates the causal effect near the cutoff. This is a partial solution.


**Q2.** An observational study of opioid prescribing in primary-care practices finds that patients who received opioids for chronic back pain had higher rates of disability six months later than patients who received non-opioid pain management. The author concludes that opioids cause disability.


(a) Identify the confounding by indication.


(b) Discuss why "adjusting for baseline severity" is unlikely to fully address it.


(c) What kind of study would be needed to credibly estimate the causal effect of opioids on disability?


Hint
Who got opioids vs. non-opioid management, and what predicts disability?


**Answer:**


(a) Opioids are typically given to patients with more severe pain or whose pain hasn't responded to non-opioid options. The indication (severity of pain, refractoriness to other treatments) predicts disability six months later. The observed gap mixes the opioid's effect with the baseline difference in pain severity. Patients given opioids would likely have higher disability rates even without opioids, just because they had more severe pain to start with.


(b) Adjusting for baseline severity (e.g., baseline pain score) addresses some of the confounding but typically not all. Reasons: pain scores are noisy and don't capture all relevant dimensions of disease severity (psychosocial factors, occupational demands, family support); the decision to prescribe opioids reflects clinical judgment beyond just pain scores; the patients who refused or were not offered opioids may differ in motivation, coping, and other psychological factors that predict disability.


The result: an adjusted observational estimate is closer to the causal effect than the raw comparison, but it's not the clean causal effect. The author's claim that "opioids cause disability" is not strongly supported by the observational data, even with adjustment.


(c) A randomized trial of opioids vs. non-opioid management in patients with similar baseline pain severity would be most credible. Ethical issues are significant (opioids have known risks; withholding them from patients in significant pain is problematic). A practical alternative: instrumental variable analyses using regional variation in opioid prescribing rates (the assumption: the region in which a patient is treated is essentially random for any given patient and shouldn't affect outcomes directly).


A clean position: the observational comparison is too confounded to support the causal claim. Better evidence requires either a randomized trial (ethically difficult) or a strong instrumental variable design. The associational claim ("opioid-treated patients have worse outcomes") is supported; the causal claim ("opioids cause worse outcomes") is not.


### Think Deeper


**Q1.** Why is confounding by indication particularly difficult to detect just by looking at the data, compared to other forms of confounding?


**Discussion:** The difficulty arises from the structural relationship between treatment assignment and outcome.


In a typical confounding setup (Chapter 11), the lurking variable affects both the exposure and the outcome from separate paths. You can sometimes detect the lurker by examining the exposure side and the outcome side separately and noticing a third variable in both. With careful measurement of the lurker, you can adjust for it.


In confounding by indication, the lurker (the indication for treatment) IS the treatment assignment criterion. There's no separate path; the treatment is given because of the lurker. This means:


1. The lurker is, by construction, strongly associated with treatment. It's not a coincidence; it's the design of the clinical process.


2. The lurker is, by construction, strongly associated with the outcome. The whole reason for the clinical process is that the lurker predicts what the treatment is trying to prevent.


3. The lurker is often subtle and multidimensional. Doctors integrate many factors when deciding to treat; they don't apply a single observable criterion. The lurker is the doctor's clinical judgment, which is hard to fully measure.


4. The lurker often varies in ways the data doesn't capture. A patient's appearance, mood, family situation, and history all enter the decision but rarely the database.


These features together make confounding by indication particularly resistant to adjustment. The cure is randomization, which is the only way to break the link between the indication and the treatment.


A related point: confounding by indication is more difficult to detect than confounding by, say, age or income, because the lurker is not a single variable but a constellation of clinical considerations. Statistical adjustment can address some dimensions but rarely captures the constellation. This is why randomized trials are particularly important in clinical research.


**Q2.** Modern observational-research methods (propensity scoring, instrumental variables, sensitivity analyses) have improved the rigor with which confounding by indication can be addressed. Discuss the limits of these methods and what they ultimately can and cannot achieve.


**Discussion:** These methods have substantially improved observational research, but they don't fully replace randomization.


What they can achieve:


- *Propensity scoring* balances the comparison groups on observed variables, addressing confounding by observed indication. When the observed variables capture most of the relevant indication, this is a substantial improvement over raw comparison.


- *Instrumental variables* can isolate the causal effect when a valid instrument exists, addressing both observed and unobserved confounding (but only for the "complier" subgroup whose treatment status is affected by the instrument).


- *Sensitivity analyses* quantify how strong an unobserved confounder would have to be to fully explain the observed effect. They can rule out the possibility that confounding alone explains a strong association.


What they can't achieve:


- *Propensity scoring* doesn't address unobserved confounding. If the indication includes important unobserved dimensions (clinical gestalt, patient personality), the propensity-adjusted estimate is still biased.


- *Instrumental variables* require valid instruments, which are rare. Most "instruments" can be challenged on the assumption that they don't directly affect the outcome. Sensitivity to instrument violations can be substantial.


- *Sensitivity analyses* set bounds, not point estimates. They can rule out "no effect from confounding alone" but don't tell you what the true effect actually is.


A clean position: modern methods make observational causal inference more credible than it used to be, but they don't replace randomization. For high-stakes causal claims (drug approval, policy effects), randomized trials remain the gold standard. For lower-stakes claims or for questions where randomization is impossible, observational methods with their assumptions are the next best option.


The deeper point: methodology has improved, but the underlying causal-inference problem remains. Observational data + careful methods + transparent assumptions can produce defensible estimates; randomized data eliminates the need for the most critical assumptions. The choice between them is a trade-off between feasibility and assumption strength, not a simple ranking.


For an AP Statistics reader: the takeaway is that observational treatment-effect comparisons in clinical and educational research are systematically confounded by indication, and the causal claims they support are weak without randomization or sophisticated methodological adjustment. When such comparisons make headlines as "treatment X causes outcome Y," the diagnostic discipline is to ask about the indication and the residual confounding.


## Chapter Summary


This chapter introduced confounding by indication as a particular high-frequency confounding mechanism in clinical and educational research: when the reason a participant received a treatment is itself associated with the outcome. The indication acts as a confounder, and the observational treatment-effect estimate is biased.


We worked through two domains (medical, educational) where this mechanism is dominant. We saw that the bias usually pushes estimates toward null or in the wrong direction, with the consequence that beneficial treatments can appear ineffective or harmful in observational data.


We surveyed the partial remedies (stratification, regression adjustment, propensity scoring, instrumental variables, sensitivity analyses) and noted that none fully eliminates the bias when the indication is unobserved or imperfectly measured. The cleanest remedy is randomization, which breaks the link between indication and treatment by construction.


We added Card #13 to the Diagnostic Card: identify whether treatment assignment in the study is correlated with baseline severity or other variables that predict the outcome. If so, confounding by indication is operative.


Chapter 14 closes Layer III with Simpson's paradox: the most striking demonstration of confounding, in which an aggregated comparison reverses direction once a lurker is included as a stratifier. The paradox is a special case of the lurking-variable framework, and the worked numerical example will make the mechanism vivid.


---

© Socratopia — socratopia.app← PreviousRandomized Controlled Experiments — Why Randomization Solves ConfoundingNext →Simpson's Paradox — When Aggregating Honest Subgroup Data Misleads•*Bias from confounding by indication usually pushes toward null or in the wrong direction — hold that fact. Chapter 14 closes Layer III with Simpson's paradox, where confounding flips the sign entirely. Ready?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 14: Simpson's Paradox — When Aggregating Honest Subgroup Data Misleads


A regional health department analyzes outcomes from two hospitals, A and B, both treating COVID-19 patients during a 2022 wave. Aggregated over all patients, Hospital A had a 3.1 percent mortality rate; Hospital B had 12.2 percent. Hospital B appears far worse.


A department analyst suggests breaking the data down by patient severity at admission: mild, moderate, severe. Within mild-severity patients, Hospital A had 1 percent mortality, Hospital B had 0.8 percent. Within moderate patients, A had 8 percent, B had 6 percent. Within severe patients, A had 22 percent, B had 18 percent.


In every severity stratum, Hospital B does better than Hospital A. Yet in the aggregate, Hospital B looks worse. What's going on?


This is *Simpson's paradox*: a relationship that runs one direction within every subgroup can reverse direction in the aggregated data. The paradox is not really paradoxical once you see the mechanism, but its first appearance is startling, and the policy implications can be substantial. This chapter works through the mechanism with the explicit numbers, so you can see exactly how the reversal happens.


## 14.1 What Just Happened in the Hospital Example


The two hospitals treated different mixes of patients. Hospital B is a regional referral center; it received more severe cases. Hospital A is a community hospital; it received more mild cases.


The numbers:


**Hospital A** (community hospital, more mild patients):


- 800 mild patients (1% mortality = 8 deaths)
- 150 moderate patients (8% mortality = 12 deaths)
- 50 severe patients (22% mortality = 11 deaths)
- Total: 1000 patients, 31 deaths, overall 3.1% mortality.


**Hospital B** (referral center, more severe patients):


- 200 mild patients (0.8% mortality ≈ 2 deaths)
- 200 moderate patients (6% mortality = 12 deaths)
- 600 severe patients (18% mortality = 108 deaths)
- Total: 1000 patients, 122 deaths, overall 12.2% mortality.


Hospital A's overall rate is 3.1% and Hospital B's is 12.2%, with A looking far better in aggregate. Yet within each severity stratum, B's rate is lower.


The mechanism: Hospital B's overall rate is dominated by the severe-patient stratum (60% of B's patients are severe, with 18% mortality). Hospital A's overall rate is dominated by the mild-patient stratum (80% of A's patients are mild, with 1% mortality). The aggregate rates differ because the severity mixes differ, not because the hospital quality differs.


Within each severity stratum, B is actually performing better than A, with lower mortality at each level. But the aggregate is dominated by the severity composition. A naive comparison of overall rates misranks the hospitals.


## 14.2 The General Mechanism


Simpson's paradox arises when:


1. A relationship exists between an exposure and an outcome.
2. A third variable (the confounder, the lurker, the stratifying variable) is associated with both.
3. The way the third variable distributes across exposure levels in the aggregated data differs from how it distributes within strata.
4. The relationship's direction in the aggregate is therefore different from the within-stratum relationship.


In the hospital example: the exposure is "Hospital A vs. B," the outcome is mortality, the confounder is severity at admission. The relationship within each severity stratum is "B has lower mortality." The aggregate relationship is "B has higher mortality." The reversal happens because B treats more severe patients, who have higher mortality regardless of hospital, and this baseline difference dominates the aggregate.


The phrase "Simpson's paradox" is sometimes applied loosely to any case where a comparison changes after adjusting for a confounder. The strict definition involves a *reversal* of direction. A merely attenuated relationship (the effect gets smaller but doesn't flip sign) is "confounding"; a reversal is "Simpson's."


## 14.3 The Decision Question: Which Comparison Is Right?


The natural question: which comparison should the health department use? The aggregate (where A looks better) or the stratum-specific (where B looks better)?


The answer depends on what you're trying to learn.


If the question is *"if a randomly chosen patient walked into Hospital A vs. Hospital B, which is more likely to survive?"* The aggregate rate is more relevant. The random patient comes from the actual mix of patients each hospital sees. The aggregate captures this mix.


If the question is *"adjusting for case mix, which hospital provides better care?"* The stratum-specific rate is more relevant. The within-severity comparison removes the case-mix difference, and we see B's actually-better mortality at each level.


These are different questions, and they have different answers. Neither is "right" in the abstract; the right one is the one that matches the question being asked.


For most policy purposes, the second question is the more interesting one. A hospital that takes sicker patients should not be penalized for having higher aggregate mortality if its within-severity performance is actually better. The case-mix adjustment is methodologically essential for comparing healthcare quality.


For an individual patient asking "where should I go?" the answer is more complex. If I'm a mild patient, I should go to wherever has the lowest mild-patient mortality (Hospital B in this example). If I'm a severe patient, I should go to wherever has the lowest severe-patient mortality (also B). The within-stratum comparison is the right answer for the individual choice too, because I belong to one of the strata, not to the aggregate.


The aggregate is right for the question "what's the population-wide rate" but is misleading for the question "what's the quality of care at each hospital."


## 14.4 Working Through a Second Example


A second worked example, drawn from the educational domain, to consolidate the mechanism.


A university analyzes admission rates for two departments, Engineering and English. Across the university overall, men have a higher admission rate than women. The university wants to know if there's gender bias in admissions.


When the data is broken down by department:


**Engineering**:


- Men: 1000 applicants, 700 admitted. Admission rate: 70%.
- Women: 100 applicants, 75 admitted. Admission rate: 75%.


**English**:


- Men: 100 applicants, 40 admitted. Admission rate: 40%.
- Women: 1000 applicants, 450 admitted. Admission rate: 45%.


In Engineering, women's admission rate (75%) is higher than men's (70%). In English, women's (45%) is higher than men's (40%). In both departments, women are admitted at higher rates than men.


But the aggregate:


**Both departments combined**:


- Men: 1100 applicants, 740 admitted. Admission rate: 67.3%.
- Women: 1100 applicants, 525 admitted. Admission rate: 47.7%.


In aggregate, men's admission rate (67.3%) is much higher than women's (47.7%). The 20-point gap suggests gender bias against women.


Yet within each department, women are admitted at higher rates than men. The aggregate gap is the reverse of the within-department pattern.


The mechanism: applicants self-sort by department. Most engineering applicants are men; most English applicants are women. Engineering has a higher admission rate overall (across genders); English has a lower admission rate overall. Men's higher aggregate admission rate reflects men's preference for the more-selective-on-them department where they get in often; women's lower aggregate admission rate reflects women's preference for the less-admitting department.


Whether to call this "gender bias" depends on what you mean. The university could be:


1. *Biased against women within departments*: false (within each department, women do better).


2. *Biased against women in aggregate*: the aggregate gap is real, but it's driven by the gendered choice of department, not by department-level admission decisions.


3. *Encoding upstream gender patterns*: the differential department selection itself may reflect societal factors (advising patterns, perceived welcomingness of departments, etc.) that the university could influence.


The analysis can't tell us which of these matters most without further information. But it does tell us that the aggregate comparison is misleading as evidence of *admission-level* bias. The within-department comparison is the right one for that question.


This example is closely related to a famous case in the philosophy of statistics, often discussed but with different specific numbers. The original case became known as a parable for Simpson's-paradox-style misinference.


A note on the numbers used above: the 10× imbalance between departments (Engineering 1000 men vs. 100 women; English the reverse) is much more extreme than the historical case, where the cross-department gender split was milder and the aggregate reversal was on the order of a few percentage points rather than 20. The numbers here are constructed for didactic clarity, not realism. Simpson's paradox does not require this much imbalance — it only requires that the confounding be strong enough to overpower the within-subgroup pattern when the data is pooled. Real reversals are usually subtler, which is exactly why they're hard to spot without stratification.


The lesson generalizes: when aggregating across categories that themselves have different baseline rates and different exposure compositions, the aggregate can mislead.


## 14.5 The Computational Anatomy


Simpson's paradox can be derived from arithmetic. The aggregate rate is a weighted average of the stratum-specific rates, weighted by the exposure-level-specific stratum proportions. Different weights produce different aggregates.


Let's work through this for the hospital example. Hospital A has:


- 80% mild patients with 1% mortality, contributing 0.80 × 0.01 = 0.008 to overall mortality.
- 15% moderate patients with 8% mortality, contributing 0.15 × 0.08 = 0.012.
- 5% severe patients with 22% mortality, contributing 0.05 × 0.22 = 0.011.
- Total: 0.008 + 0.012 + 0.011 = 0.031, or 3.1%.


Hospital B has:


- 20% mild with 0.8% mortality, contributing 0.20 × 0.008 = 0.0016.
- 20% moderate with 6% mortality, contributing 0.20 × 0.06 = 0.012.
- 60% severe with 18% mortality, contributing 0.60 × 0.18 = 0.108.
- Total: 0.0016 + 0.012 + 0.108 = 0.122, or 12.2%.


The difference between A (3.1%) and B (12.2%) is driven by the difference in severity composition, not by within-stratum mortality. Specifically, B has 60% severe patients (with high mortality) while A has only 5%; this difference dominates the aggregate.


To fairly compare hospital quality, we'd compute mortality assuming the same severity distribution for both. Pick the average of A's and B's actual mixes: A is 80/15/5 and B is 20/20/60, so the average is 50% mild, 17.5% moderate, 32.5% severe (the three weights sum cleanly to 1). Standardize both hospitals to this mix:


Hospital A standardized: 0.50 × 0.01 + 0.175 × 0.08 + 0.325 × 0.22 = 0.005 + 0.014 + 0.0715 = 0.0905, or 9.1%.


Hospital B standardized: 0.50 × 0.008 + 0.175 × 0.06 + 0.325 × 0.18 = 0.004 + 0.0105 + 0.0585 = 0.0730, or 7.3%.


Standardized, B is better than A by about 1.8 percentage points. The standardization (also called *case-mix adjustment*) recovers the within-stratum signal in a single summary number.


For AP Stats purposes, the standardization technique is a good thing to know about, even if you don't compute it routinely. The key conceptual point: aggregating raw rates can be misleading; standardizing by a common population structure removes the mix effect.


## 14.6 The Underlying Lesson


Simpson's paradox is the most striking demonstration of confounding's effect on aggregated data. Beneath the paradox is a more general lesson: *aggregated statistics about populations can mislead about the underlying mechanism if the populations are heterogeneous in ways correlated with both exposure and outcome.*


This lesson has applications well beyond the textbook examples:


- *Hospital quality comparisons*: case-mix adjustment is now standard in CMS quality reporting and similar contexts.
- *School quality comparisons*: aggregate test scores are misleading without adjustment for student-body composition.
- *Crime statistics across regions*: aggregate rates conflate regional differences in population composition with policing/crime mechanisms.
- *Salary gap analyses*: aggregate gaps conflate occupational composition with within-occupation differences.


In each case, the unweighted aggregate is informative for some questions and misleading for others. The methodological discipline is to ask which question the aggregate answers and to use stratified or standardized estimates when the aggregate's answer is the wrong one.


### Common Misconception


A common student error: thinking that Simpson's paradox is a trick, a special case that doesn't occur in practice, or that it's somehow incoherent.


It's none of these. Simpson's paradox occurs regularly in real data; the hospital case-mix example is a structural feature of healthcare data; the admissions example reflects real selection patterns; standardization is routine practice in epidemiology and policy analysis.


The reason students find it confusing is that intuition mistakenly aggregates the within-stratum relationship to the aggregate. The intuition assumes "if B is better in every stratum, B must be better overall." This is only true if the stratum compositions are the same for both. When they differ, the aggregate is a different question than the within-stratum, and the answers can differ.


A useful test: when you see an aggregate comparison that surprises you, check whether the populations being aggregated differ on plausible confounders. If they do, the aggregate may be the wrong question.


## 14.7 Received Reading vs. Diagnosed Reading


A news article: "Region A has a 23% lower violent-crime rate than Region B."


Received reading: Region A is safer than Region B.


Diagnosed reading: The 23% gap is computed across the entire regional populations. The regions almost certainly differ in demographic and socioeconomic composition. Within demographic strata (age, race, income, urban vs. rural), the crime rates may run in the same direction across regions or may run in different directions.


The aggregate comparison answers the question: "If I move from Region B to Region A, what's the change in average violent-crime rate I encounter?" The within-stratum comparison answers: "If I'm a 25-year-old man in a low-income urban area, am I safer in A or B?" These can have different answers if the regional differences are driven by composition rather than by per-stratum crime rates.


For most policy questions, the within-stratum comparison is more informative. Aggregate regional crime rates are often misleading evidence about regional policing effectiveness, because the regional populations differ systematically. The standardization (computing each region's rate as if it had a common demographic distribution) is the appropriate methodology.


The popular press almost never standardizes. The careful reader has to do it mentally.


## 14.8 Where This Issue Showed Up Recently


In 2021 and 2022, multiple analyses of COVID-19 vaccine efficacy by age group illustrated Simpson's-paradox-like patterns in vaccination effectiveness data.


A typical pattern: aggregate vaccination rates and aggregate COVID mortality across a population were sometimes correlated in ways that suggested counterintuitive vaccine effects. For example, in some periods, regions with higher vaccination rates appeared to have similar or even higher COVID mortality than regions with lower vaccination rates.


The mechanism: regions with higher vaccination rates often had older populations (older people vaccinate at higher rates), and older people have higher baseline COVID mortality independent of vaccine status. The aggregate comparison conflated the protective effect of vaccination with the higher baseline mortality of vaccinated populations.


When the data was stratified by age, the within-age-group pattern showed clear vaccine benefit at every age. Vaccinated 70-year-olds had lower mortality than unvaccinated 70-year-olds; vaccinated 40-year-olds had lower mortality than unvaccinated 40-year-olds. The aggregate confounding by age made the relationship look weaker (or in some specific subsets, reversed).


This kind of analysis was used in some quarters to argue that vaccines didn't work or were harmful. The argument was methodologically wrong: it relied on aggregate comparisons that confounded vaccine status with age. Within-age-stratified analyses, which are standard in epidemiology, showed clear vaccine effectiveness.


The diagnostic lesson is what we've been saying throughout this chapter: aggregate comparisons of exposure and outcome across heterogeneous populations are misleading when the populations differ on factors that affect the outcome. Always check whether the aggregate can be decomposed into stratum-specific comparisons; if the stratum-specific patterns differ from the aggregate, the aggregate is misleading.


## 14.9 Adding to the Diagnostic Card


> **Card #14 (Ch 14).** If the result aggregates over subgroups, does the within-subgroup pattern run the same direction as the aggregate? If not, the aggregate is Simpson's-paradoxical and may be misleading. Which comparison answers the actual question being asked?


This card extends Card #11 (lurking variables) to the specific case where aggregation reverses the apparent direction of the relationship.


## 14.10 Exercises


### Concept Check


**Q1.** In the hospital case-mix example, suppose Hospital A's overall rate is 5% and Hospital B's is 9%, while within each severity stratum B has lower rates than A. Explain in one sentence what this pattern indicates.


Hint
The aggregate and stratum-specific comparisons disagree because of composition.


**Answer:** Hospital B has lower mortality within each severity stratum but treats a sicker patient mix overall; the aggregate rate is dominated by the severity composition rather than by hospital quality, so Hospital B looks worse in aggregate while actually performing better at every severity level.


**Q2.** In the admissions example with engineering and English, women's overall admission rate is lower than men's, but within each department, women's admission rate is higher. Is the university biased against women?


(a) For admission decisions.
(b) For some other reason.


Hint
The within-department comparison and the aggregate comparison answer different questions.


**Answer:**


(a) Not for admission decisions per se. Within each department, women's rate is equal to or higher than men's. The admissions are not, on average, biased against women.


(b) Possibly yes for other reasons. The aggregate gap reflects departmental sorting: women applied disproportionately to English (the lower-admitting department); men applied disproportionately to Engineering (the higher-admitting department). This departmental sorting could reflect societal factors (advising, perceived welcomingness, role models) that the university could influence. The aggregate gap is real evidence of a problem; the problem is just not "admissions discrimination" specifically.


The methodological lesson: the aggregate comparison surfaces a real pattern but mislocates its source. The within-department analysis reveals where the real intervention point is (the departmental sorting), not where the headline suggests.


**Q3.** When would the aggregate comparison be the appropriate one to use, and when would the stratum-specific be appropriate?


Hint
Different questions warrant different summaries.


**Answer:**


The aggregate is appropriate for population-wide questions: "What's the average outcome in this population?" "What's the average rate across all patients combined?"


The stratum-specific (or standardized) is appropriate for comparison questions: "Is the exposure associated with the outcome, controlling for baseline differences?" "Which option is better for an individual in a particular stratum?" "What's the causal effect of the exposure?"


A practical rule: when comparing two populations or two groups, the stratum-specific (or standardized) comparison is usually the right one, because the aggregates can be confounded by composition. When describing a single population's overall state, the aggregate is right.


### Application Problems


**Q1.** A school district reports test-score data for two schools. School A has an aggregate average of 510; School B has 530. The district concludes that B is better.


Suppose the by-grade-level breakdown shows:


| Grade | School A | School B |
|---|---|---|
| 3 | 520 | 510 |
| 4 | 510 | 500 |
| 5 | 500 | 495 |


(a) Within each grade level, which school's students score higher?


(b) Why does the aggregate comparison show the opposite of the grade-level comparison?


(c) Which comparison should the district use to decide which school provides better instruction? Justify.


Hint
The aggregate's reversal must come from composition.


**Answer:**


(a) Within each grade level, School A's students score higher than School B's. Grade 3: 520 vs. 510. Grade 4: 510 vs. 500. Grade 5: 500 vs. 495. A is better at every grade.


(b) The aggregate is dominated by School B having more students in higher-scoring grades, or by School A having more students in lower-scoring grades. The exact composition needs to be known to verify, but the typical case: School A has many more 5th-graders (the lowest-scoring grade), while School B has many more 3rd-graders. The aggregate then reflects the composition, not the instruction quality.


(c) The grade-level comparison should be used. School A's instruction appears better at every grade level, so the question of "which school provides better instruction" is answered by the within-grade comparison: School A. The aggregate is misleading because of the grade-composition difference. If the district has access to the individual student data, computing a standardized average (using a common grade-level mix for both schools) would give a single summary number that captures instruction quality.


The methodological lesson: aggregate test-score comparisons across schools with different grade compositions are systematically biased. The within-grade comparison is the right summary.


**Q2.** An auto insurance company reports that drivers in City A have 22% fewer crashes per insured driver than drivers in City B. The company concludes that City A drivers are safer.


Suppose, by age group, the per-driver crash rates are:


| Age | City A | City B |
|---|---|---|
| 16-25 | 0.40 | 0.35 |
| 26-50 | 0.10 | 0.08 |
| 51-75 | 0.06 | 0.05 |
| 76+ | 0.18 | 0.15 |


(a) Within each age group, which city has fewer crashes per driver?


(b) How is it possible that the aggregate shows City A has fewer overall, despite higher per-driver rates at every age?


(c) What's the appropriate way to compare safety across the two cities?


Hint
For the aggregate, City A must have a younger or older population mix compared to B that's pulling its average down.


**Answer:**


(a) Within each age group, City B has fewer crashes per driver (0.35 vs. 0.40 in 16-25, etc.). At every age, B is safer.


(b) The aggregate must reflect a city composition difference. The 22% lower aggregate rate in City A means City A must have many more drivers in the lower-crashing age groups (26-50, 51-75) than City B has. If City A is, say, 70% middle-aged adults and 10% young/elderly, while City B is 40% middle-aged and 30% young/elderly, the aggregate rate in A is dominated by the low-crash middle group. The aggregate looks better even though within every age group B is safer.


(c) Age-standardize the rates: compute each city's rate as if it had a common age distribution. Or, more directly, report the within-age-group rates: at every age, B has fewer crashes. The within-age comparison is the right summary for "which city is safer."


A consumer choosing between living in A and B should look at their own age group's rate, not the aggregate. A young driver should consider that B has lower 16-25 crash rates; a middle-aged driver should consider that B has lower 26-50 rates. The aggregate is misleading evidence about either choice.


### Think Deeper


**Q1.** When can you have a Simpson's paradox without confounding? Or is confounding always present?


**Discussion:** Simpson's paradox always involves a third variable that explains the reversal. That third variable is operating as a confounder in the strict sense: it's associated with both the exposure (group) and the outcome, and its differential distribution across groups produces the aggregate misranking.


So Simpson's paradox is structurally a special case of confounding (Chapters 11 and 13). The third variable is the confounder. The paradox is the observable signal that confounding has flipped the direction of the apparent relationship.


A subtler point: confounding doesn't always produce reversal. It usually attenuates the relationship or leaves it in the same direction. The reversal of Simpson's paradox happens when the confounding is strong enough and the within-stratum effect is small enough that the aggregate net flips sign. This requires specific arithmetic conditions on the stratum proportions and the stratum-specific rates.


In practice: most confounding doesn't reverse direction; Simpson's paradox is the extreme case. But the underlying mechanism is the same: a third variable correlated with both exposure and outcome, distorting the apparent relationship.


For diagnostic purposes: when you see a counterintuitive aggregate result, ask whether the populations differ in composition. If they do, decompose by the most plausible confounder. If the decomposition gives a different answer than the aggregate, you've identified the confounder, and you can choose which summary to report based on which question you want to answer.


**Q2.** Some observers argue that Simpson's paradox shows that statistics can be manipulated to "prove" whatever you want. Critique this position.


**Discussion:** This is a misreading of the paradox.


The paradox does show that aggregating data in different ways gives different answers, and that someone with a particular agenda could pick the aggregation that supports their narrative. The hospital case-mix example: a critic of Hospital B could point to its higher aggregate mortality; a defender could point to its better within-severity mortality. Both numbers are real; the choice of which to feature is a rhetorical choice.


But the paradox doesn't show that "statistics is whatever you want." It shows that statistical analysis requires asking the right question and using the appropriate summary. The hospital question is properly answered by within-severity adjustment, because the question is about quality of care, and quality of care requires conditioning on case mix. The aggregate is the wrong answer to this question; the adjustment is the right one.


The methodological discipline: identify what question you're asking, choose the summary that answers it, and be transparent about the choice. If the aggregate and the within-stratum give different answers, this is informative (it tells you that confounding is operative), not a sign that statistics is broken. The reader can then engage with the question.


A stronger position: the paradox shows that *raw aggregation* without thinking about confounders is bad practice. The cure is *not* to abandon statistics but to use methodologically appropriate methods (standardization, stratification, regression adjustment). Modern statistical practice routinely handles Simpson's paradox by applying these methods. The reader who insists on raw aggregates is the one being manipulated, often by their own intuition.


For an AP Statistics reader: the takeaway is that statistical literacy includes the ability to spot the paradox and to ask whether the headline aggregate is the right summary for the question. When in doubt, ask for the within-stratum breakdown. The right summary depends on the question, and most questions about exposure-outcome relationships are best answered by the within-stratum or standardized comparison.


## Chapter Summary


This chapter closed Layer III by presenting Simpson's paradox: the case where a relationship runs one direction within every subgroup but reverses in the aggregate. We worked through a hospital case-mix example and a university admissions example with specific numbers, so the mechanism is concrete. We did the computational anatomy showing how stratum compositions drive the reversal.


We saw that the aggregate and the within-stratum comparisons answer different questions, and that the right summary depends on what question is being asked. For comparing quality, treatment effects, or causal mechanisms, the within-stratum (or standardized) comparison is usually right. For describing a population's overall state, the aggregate is right.


We added Card #14 to the Diagnostic Card: when results aggregate across subgroups, check whether the within-subgroup pattern matches the aggregate. If not, Simpson's paradox is operative, and the aggregate is likely misleading.


With Card #14, Layer III closes. Our Diagnostic Card now has 14 entries spanning the foundational distinctions (Layer I), the sampling failures (Layer II), and the causal-inference challenges (Layer III). We've built the vocabulary to read any observational or experimental study with diagnostic skill.


Layer IV (Chapters 15 through 18) takes up measurement and survivorship: the closely related family of failures where the data itself is biased by how it was measured or by what was missing. Chapter 15 starts with measurement error. Chapter 16 takes up response bias in survey wording. Chapter 17 examines missing-not-at-random as the most dangerous missing-data pattern. Chapter 18 treats survivorship bias with worked examples from multiple modern domains.


The cumulative lesson from Chapters 1 through 14: clean inference requires both a sample that fairly represents the target population and a comparison that licenses the causal claim. Most studies are weak on at least one of these dimensions, and the diagnostic discipline is to read both layers carefully every time.


---

© Socratopia — socratopia.app← PreviousConfounding by IndicationNext →Measurement Error and Reliability•*Layer III closes here — fourteen diagnostic cards in your pocket. Layer IV shifts the battleground to measurement itself: what if the recording is biased? Ready to open Chapter 15 together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 15: Measurement Error and Reliability


In a national health survey in 2022, adult respondents were asked to report their height and weight. Self-reported height averaged 0.5 inches greater than measured height; self-reported weight averaged 8 pounds less than measured weight. Computed from self-reports, the average BMI of U.S. adults appeared more than a full BMI point below what direct measurement would give. The shift was enough to move some respondents from "overweight" to "normal" and others from "obese" to "overweight."


The survey's sample was a probability sample with respectable response rates. The frame was excellent. The respondents weren't lying in any deliberate sense. The numbers were just systematically off because of how the data was collected: people slightly inflate their height and substantially understate their weight on self-report instruments, with statistically predictable offsets.


This is *measurement error*: the gap between what the data records and what we wanted to measure. We've talked around it in earlier chapters as one of the four non-sampling error types (Chapter 4). This chapter takes it up in detail. Measurement error is the family of bias that operates not at the sampling stage but at the recording stage, and it can be as large and as consequential as anything sampling can produce.


## 15.1 Construct, Measurement, and Their Gap


### Definition: Construct


A **construct** is the underlying conceptual thing the study is trying to measure: the idea, condition, or phenomenon being studied.


### Definition: Measurement


A **measurement** is the operational record actually obtained from a unit: a number, a category, a recorded response.


The construct is what we care about; the measurement is what we got. The two can diverge.


A study of "depression" wants to measure the construct of clinical depression. The measurement is typically a self-reported questionnaire score, a clinician's interview rating, or an administrative diagnosis code. None of these is the same as the construct itself. Each is an operational proxy for the construct, and the proxy can be a good or bad match.


A study of "household income" wants to measure economic resources available to a family. The measurement is typically self-reported pre-tax income from a survey question, perhaps cross-referenced to administrative records. The measurement may miss in-kind transfers, unreported income, household resource-sharing arrangements, or the value of leisure. The construct is broader than the measurement.


A study of "academic ability" wants to measure cognitive and skill capacities. The measurement is typically test scores. The test measures some dimensions of ability but not others. The match between construct and measurement depends on the test and on what "ability" is meant to mean.


The first diagnostic question for measurement: *what is the gap between construct and measurement here, and is it large enough to matter?*


## 15.2 Two Quality Dimensions: Reliability and Validity


Measurement quality is two-dimensional. The two dimensions are often confused but are conceptually distinct.


### Definition: Reliability


**Reliability** is the consistency of a measurement: the degree to which repeated measurements of the same unit, under similar conditions, give the same value.


In plain language: reliability is *how much the measurement bounces around* when you measure the same thing twice.


A reliable measurement gives consistent results: a height measurement that gives the same number to the nearest 0.1 inch when re-measured; a blood-pressure cuff that gives readings within 2 mmHg when re-applied; a survey question that gives the same answer when re-asked the next day.


An unreliable measurement varies substantially across re-measurements: a stress-self-rating that varies by 20% from morning to evening; a clinician's diagnostic rating that differs from another clinician's by a full category; a survey question that gets different answers depending on how it's worded.


Reliability is conventionally summarized as a correlation coefficient or as inter-rater agreement statistics. The numbers run between 0 (no reliability) and 1 (perfect reliability). Well-validated psychological measures typically have reliabilities above 0.8; medical instruments often have reliabilities above 0.95.


### Definition: Validity


**Validity** is the accuracy of a measurement: the degree to which the measurement captures the construct it's intended to capture.


In plain language: validity is *whether the measurement is measuring the right thing*.


A valid measurement captures the underlying construct. A blood pressure cuff is valid for measuring blood pressure. A vocabulary test is valid for measuring vocabulary (but not necessarily for measuring intelligence or general cognitive ability).


An invalid measurement may be reliable but is measuring the wrong thing. Self-reported exercise is highly reliable (people give similar answers when asked again) but only moderately valid (people systematically over-report exercise compared to objective measurement like actigraphy). A reliable but invalid measurement gives consistent answers about the wrong question.


### 15.2.1 Reliability and Validity Are Independent


A common confusion: thinking reliability and validity are the same thing. They aren't.


A reliable but invalid measurement: a precision instrument that consistently measures the wrong quantity. A bathroom scale that's miscalibrated by 5 pounds gives reliable but biased weight readings.


A valid but unreliable measurement: an estimate that captures the right thing but with high noise. A single observation of a patient's blood pressure is a valid measure of blood pressure but is unreliable (multiple readings would vary because of natural physiological fluctuation).


A measurement can be:


- *Reliable and valid*: the gold standard. Both consistent and accurate.
- *Reliable but invalid*: consistent but biased. Common.
- *Valid but unreliable*: accurate on average but noisy per-measurement. Cured by averaging multiple measurements.
- *Neither*: useless. Should not be used.


For diagnostic purposes, ask both questions of any measurement: how consistent is it, and is it capturing the right construct?


## 15.3 Common Sources of Measurement Error


Several sources of measurement error appear so often they deserve their own names.


### 15.3.1 Instrument Drift


Physical instruments and procedures gradually go out of calibration. A scale used many times may drift by a few pounds. A laboratory assay's chemistry may slowly change. A spectrophotometer's lens may degrade.


The signature: measurements taken later in time differ systematically from measurements taken earlier, even when the underlying truth hasn't changed. The cure: regular re-calibration to a known standard.


In longitudinal studies, instrument drift can mimic temporal change in the population. Apparent trends in average weight over a decade may partly reflect scale drift; apparent changes in lab values may partly reflect assay updates.


### 15.3.2 Rater Inconsistency (Inter-Rater Variability)


Subjective measurements depend on the rater. A clinical assessment by Doctor A may give a different score than the same assessment by Doctor B. A grading rubric applied by Teacher A may yield different grades than the same rubric applied by Teacher B.


The signature: measurements vary more when different raters are used than when the same rater is used. The cure: train raters to a common standard, use multiple raters per measurement (and average), or use objective measurement instruments when possible.


Inter-rater reliability is often summarized as Cohen's kappa or intraclass correlation. Values above 0.6 are considered substantial agreement; above 0.8, almost perfect.


### 15.3.3 Self-Report Bias


When humans are the measurement instrument (in surveys, in self-reported outcomes), they bring their own biases.


- *Recall bias*: people misremember past events, often in directions correlated with their current state (depressed people recall negative past events more accurately than positive ones; healthy people may forget past health problems).


- *Social-desirability bias*: people answer in ways that make them look better. Self-reported exercise is inflated; self-reported alcohol consumption is understated; self-reported volunteer hours are exaggerated.


- *Question-interpretation variability*: respondents interpret the same question differently, giving different answers because they understood it differently. "How many alcoholic drinks per week" may be interpreted as drinks-now vs. drinks-on-a-typical-week, with the second eliciting higher numbers.


### 15.3.4 Proxy Mismatch


Sometimes the desired construct can't be measured directly, so a proxy is used. The proxy is correlated with the construct but isn't the construct itself.


Examples: ZIP code as a proxy for neighborhood quality; mother's education as a proxy for child's environment; aggregate test scores as a proxy for educational achievement; voting district as a proxy for political affiliation. The proxy is often imperfect; the gap between proxy and construct is measurement error.


A famous failure: using "criminal-record presence" as a proxy for "risk of future criminal behavior." The proxy is correlated with future risk but reflects upstream selection mechanisms (who was previously arrested) that include their own biases.


## 15.4 The Effect on Inference


Measurement error has predictable effects on statistical inference, depending on whether the error is in the exposure, the outcome, or both.


### 15.4.1 Random Measurement Error in the Outcome


Random noise in the outcome (no systematic bias, just variability) reduces statistical power. The estimated effect is unbiased (in expectation, it's correct), but the standard error is larger, the confidence interval is wider, and significance is harder to detect.


This is the variability problem from Chapter 2. More data (or better measurement) reduces the issue.


### 15.4.2 Random Measurement Error in the Exposure


Random error in the exposure (so-called classical measurement error) tends to *attenuate* the estimated effect of the exposure on the outcome. The relationship looks weaker than it really is.


The intuition: when the exposure is measured with noise, you don't know the true exposure level for any unit. Some "high exposure" units are actually low (mismeasured); some "low exposure" units are actually high. The two groups overlap on the underlying truth, so the apparent outcome difference between them is muted.


This bias has a specific mathematical structure (the regression-toward-zero attenuation). It's the "regression dilution" effect, and it explains why noisy exposures often show small or null associations even when the underlying relationship is real.


### 15.4.3 Systematic Measurement Error


Systematic measurement error (bias in one direction) introduces bias in the estimated relationship. The direction depends on the specific error mechanism.


- If exposure is systematically over-measured in one group but not another (differential measurement), the comparison is biased.
- If outcome is systematically over-measured in one group but not another (information bias), the comparison is biased.
- If both have systematic errors that cancel, the comparison may look right by accident; if both have systematic errors that compound, the comparison is severely biased.


The diagnostic discipline is to check whether measurement is consistent across groups (e.g., across treatment arms in an experiment, across exposure levels in observational data). If not, the measurement is differential and the inference is at risk.


## 15.5 Common Misconception


A common student error: assuming that a "validated" instrument is therefore valid for any use.


Validation is context-specific. An instrument is validated against a specific construct in a specific population in a specific setting. The same instrument may be valid in a different setting, but the validation has to be re-done. A depression scale validated in clinical practice may have different properties in a community sample; a stress measure validated in adults may not work in children; a survey question validated in English may not translate to other languages cleanly.


The phrase "validated instrument" should not be taken at face value as guarantee of validity in the current use. The current use's validity needs its own consideration.


A second common error: assuming that high inter-rater reliability implies validity. It implies consistency among raters; if all raters are systematically biased the same way, they agree (high reliability) on the wrong measurement (low validity).


## 15.6 Received Reading vs. Diagnosed Reading


A news article: "A new study finds that 35 percent of adults have anxiety symptoms — a substantial increase from 10 years ago."


Received reading: Anxiety has risen sharply.


Diagnosed reading: The 35 percent figure depends on how anxiety was measured. If it's based on the same screening instrument as 10 years ago, with the same threshold, in a similar population, the increase may be real. If the instrument has changed (a newer screening tool with a lower threshold) or the population has changed (more samples of younger respondents who score higher on anxiety scales), or the threshold has changed (cutoff lowered to capture milder anxiety), the apparent increase may be measurement-related, not actual prevalence-related.


A diagnostic question: was the same instrument, the same threshold, and a comparable population used in both time points? The article often doesn't tell you. The figure is otherwise uninterpretable as a time-trend.


A clean reporting standard: when claiming a temporal change in prevalence, specify the instrument used at each time point and confirm comparability. Many published reports fail this standard, presenting time series of prevalence based on inconsistent measurement.


## 15.7 Where This Issue Showed Up Recently


In recent years, multiple reports have highlighted apparent increases in youth mental-health disorders, with reported prevalence of anxiety and depression among adolescents rising significantly over the previous decade.


A methodological postmortem (well-discussed in the methodological literature on these reports) raised questions about whether the apparent rise was real prevalence change, measurement change, or both.


Specific concerns:


1. *Screening thresholds had changed*. Several major surveys lowered their thresholds for clinical concern over the period, expanding the count of "anxiety" or "depression" cases.


2. *Instrument validity changed across populations*. Instruments validated in earlier samples may not have the same psychometric properties in current ones. Items may have come to be interpreted differently as social context changed.


3. *Reporting norms changed*. Increased social acceptance of discussing mental-health concerns may have raised self-reported prevalence even when underlying clinical status was stable.


4. *Sampling differences*. Some surveys shifted to online panels, which may differentially recruit anxious respondents.


These changes operate independently. The apparent prevalence rise could reflect any combination of them, plus a real increase. Disentangling them requires careful methodological work, and many published reports don't do this work explicitly.


A clean diagnostic position: the data show real changes in measured outcomes, but the change in measured outcomes is not the same as the change in actual prevalence. The methodological literature is debating this question carefully; popular reports often oversimplify it.


The lesson: measurement-instrument changes can produce apparent trends that don't reflect true changes. When reading reports of changes over time, the diagnostic question is whether the measurement was the same throughout. Often it wasn't, and the apparent trend is partly measurement artifact.


## 15.8 Adding to the Diagnostic Card


> **Card #15 (Ch 15).** What instrument or protocol produced the recorded numbers? How reliable is the measurement (consistency across re-measurement, across raters)? How valid is it for the construct of interest? Is the measurement consistent across the groups being compared?


This is the central measurement-quality question. It applies to every study and is often the most overlooked of our diagnostic cards.


## 15.9 Exercises


### Concept Check


**Q1.** For each measurement, identify whether the most likely concern is primarily reliability, primarily validity, or both.


(a) A self-reported "hours of sleep last night" question in a survey.


(b) A patient's height measured by a digital scale at a routine visit.


(c) A clinician's rating of "patient improvement" on a 7-point scale.


(d) Whether a person is "regularly active" defined as walking more than 5,000 steps per day, measured by a smartphone pedometer.


Hint
Reliability = consistency. Validity = measures the right thing.


**Answer:**


(a) Both. Reliability: self-reports of past behavior vary across days and recall conditions. Validity: self-reports systematically deviate from objective measurement (people inflate exercise, but with sleep the direction depends — some overstate, some understate).


(b) Mostly validity not concerning if the scale is calibrated; reliability is high (small re-measurement variability). The construct is height, which the scale directly measures.


(c) Reliability is the main concern. Subjective ratings by clinicians often have moderate inter-rater agreement; the same clinician may rate differently across patients or moods. Validity depends on what "patient improvement" is supposed to mean (functional, symptomatic, both?).


(d) Validity is the main concern. The pedometer reliably counts steps (high reliability), but step count is a proxy for "physical activity" which is a proxy for "fitness" or "health." Whether the threshold of 5,000 steps captures the underlying construct of "regularly active" depends on the construct's definition.


**Q2.** Why does random measurement error in the exposure attenuate the estimated relationship?


Hint
The exposure groups overlap on the underlying truth due to measurement error.


**Answer:** When exposure is measured with random error, units with measured "high exposure" include a mix of truly high-exposure and truly low-exposure units (the truly low were mismeasured as high). Similarly, units with measured "low exposure" include both truly low and truly high units. The two measured groups overlap on the underlying exposure level.


When you compare outcomes between the two measured groups, the outcome difference is muted because each measured group is partly composed of units from the other underlying group. The estimated effect is therefore smaller than the true effect.


The mathematical structure of this attenuation has been worked out; the bias factor depends on the reliability of the exposure measurement. Higher reliability → less attenuation.


The practical consequence: noisy exposures produce conservative estimates of true relationships. A small or null observed effect in noisy data is consistent with a moderate or large true effect.


**Q3.** Is a "validated instrument" automatically valid for the use you have in mind?


Hint
Validation is context-specific.


**Answer:** No. Validation establishes that the instrument captures its intended construct in a specific population, in a specific setting, for specific use. The same instrument may not validly serve a different use without re-validation.


Examples: a depression scale validated in adult primary-care patients may not capture the construct in adolescent populations or in elderly populations. A blood-pressure measurement protocol validated in clinical settings may not apply to ambulatory home monitoring without re-validation. A survey instrument validated in English may translate poorly to other languages and require new validation.


The phrase "we used a validated instrument" should be a starting point for examining the validation, not a conclusion that no further examination is needed.


### Application Problems


**Q1.** A research team uses self-reported exercise (a single question: "How many days per week do you exercise vigorously?") to study the relationship between exercise and cardiovascular outcomes.


(a) Identify the construct and the measurement. What is the gap?


(b) What are the likely measurement-error problems?


(c) How might these errors affect the estimated relationship between exercise and cardiovascular outcomes?


Hint
Self-reported exercise tends to be inflated; the inflation may be larger in some subgroups than others.


**Answer:**


(a) Construct: physical activity (cardiovascularly beneficial activity, in some metabolically meaningful sense). Measurement: self-reported number of days with vigorous exercise per week. Gap: the self-report doesn't capture intensity, duration, or quality of exercise; doesn't distinguish vigorous from moderate; relies on the respondent's interpretation of "vigorous."


(b) Likely problems: (i) systematic inflation (social desirability — people report more exercise than they do); (ii) interpretation variability (different respondents interpret "vigorous" differently, with potentially substantial variance); (iii) recall noise (respondents don't remember exact days; they guess or use heuristics); (iv) the single question doesn't capture the duration, frequency variation, or seasonal pattern of exercise.


(c) Effects: the systematic inflation may shift the exposure variable upward but not necessarily distort the relationship (if it's similar across cardiovascular-outcome levels). The interpretation variability adds random noise that attenuates the estimated exposure-outcome relationship. The result: the true protective effect of exercise on cardiovascular outcomes is likely larger than the observational estimate suggests.


Several large meta-analyses comparing self-reported exercise to objectively measured (actigraphy) exercise have found that the relationship between exercise and outcomes is stronger when exercise is objectively measured. The self-report attenuation is real and important.


**Q2.** A community health center records depression diagnoses in its medical records. The records show 12 percent of adult patients have a depression diagnosis.


(a) The center reports this as "the depression prevalence in our community." Is this a valid claim?


(b) What measurement-error issues affect this claim?


(c) Suppose the center wants to estimate the actual depression prevalence in the community. Sketch a more credible measurement strategy.


Hint
The 12 percent is based on diagnoses, not symptoms. What's the gap?


**Answer:**


(a) Not directly. The 12 percent is the prevalence of *diagnosed* depression in the *patient population* of the center. It's not the prevalence of depression in the community.


(b) Measurement-error issues:


- *Validity gap*: the construct is "depression" (whether someone has the clinical condition), but the measurement is "diagnosis recorded in the medical record." Many depressed people are never diagnosed (didn't seek care, were not screened, were misdiagnosed); some non-depressed people are diagnosed (false positives, transient diagnoses). The gap is large.


- *Frame gap*: the center's patients are not a representative sample of the community. They are people who use this center for care, which depends on factors (insurance, geography, demographics) that correlate with depression.


- *Inter-clinician variability*: different clinicians at the center may diagnose depression at different rates, even given similar patient presentations.


- *Coding inconsistency*: diagnoses can be coded as "major depression," "depressive disorder NOS," "adjustment disorder with depressed mood," etc., with the choice depending on the clinician and the billing context.


(c) A more credible strategy: a probability-sample survey of community adults (not center patients), using a validated depression screening instrument with a structured clinical interview to confirm diagnoses among screen-positives. The construct is then captured by a measurement that (i) reaches the community, not just the patient base, and (ii) uses an instrument designed to capture the construct rather than relying on administrative diagnosis codes.


The result would likely show a depression prevalence different from 12 percent — possibly higher (because many depressed people in the community aren't diagnosed) or possibly different in distribution across demographic subgroups.


### Think Deeper


**Q1.** Why is measurement error often the most-overlooked source of bias in popular reports, compared to sampling bias or confounding?


**Discussion:** Several reasons combine to make measurement error particularly easy to overlook.


First, measurement is less salient. When reading a study, the sampling and analysis are described in the methodology; measurement details are often relegated to appendices or assumed. The reader who isn't methodologically trained may not notice.


Second, measurement is technically complex. Distinguishing reliability from validity, recognizing the role of instrument calibration, understanding when proxies are inadequate — these require domain expertise that journalists and casual readers often don't have.


Third, measurement bias is harder to demonstrate than sampling bias. Sampling bias can sometimes be diagnosed from the data itself (response rates, demographic comparisons). Measurement bias usually requires external validation or comparison to a gold standard, which may not be available.


Fourth, measurement is often treated as a solved problem in popular discussions. "We measured depression with a validated scale" sounds like measurement is done. The detail of how the scale captures the construct, whether the validation extends to the current use, what the residual error is — these are not usually featured.


Fifth, measurement errors are often invisible to the respondents themselves. Someone who self-reports their weight may not realize their bathroom scale is off by 5 pounds; someone who self-reports their drinking may not realize their drinking pattern is systematically forgotten. The respondent's own confidence doesn't reflect the measurement's accuracy.


The methodological discipline: when reading any study, ask the measurement question explicitly. What was measured? With what instrument? With what reliability? With what evidence for validity? Even careful readers often skip this question, and it's where many biases hide.


**Q2.** Some critics of large-scale longitudinal studies argue that subtle changes in measurement instruments over time make decade-spanning comparisons unreliable. Discuss whether this critique is well-founded and what methodological responses are available.


**Discussion:** The critique has substantial merit, and the methodological literature has developed several responses.


The critique: measurement instruments often change over time. Survey questions are reworded; screening thresholds are revised; lab assays are updated; classification systems are revised (DSM-IV to DSM-5, ICD-9 to ICD-10). Each change can produce apparent temporal change in measured outcomes that doesn't reflect actual change in the underlying construct.


Examples are easy to find. Apparent increases in autism diagnoses partly reflect broadened diagnostic criteria. Apparent changes in mental-health prevalence partly reflect changed screening practices. Apparent changes in cancer-incidence patterns partly reflect new screening technologies. Apparent inflation rate changes can partly reflect changes in how inflation is computed.


The methodological responses:


- *Bridge studies*: when an instrument changes, comparing the new and old instruments on a sample that took both. The bridge allows estimating the relationship between the two and adjusting for it.


- *Maintaining the old instrument alongside the new*: continuing to use the old instrument on a sub-sample to verify continuity.


- *Multiple-instrument designs*: using instruments redundantly to triangulate.


- *Transparent reporting*: clearly stating when an instrument changed and how, and reporting both the raw trend and the instrument-adjusted trend.


In practice, these methods are applied inconsistently. Some major national surveys have maintained instrumentation continuity over decades; others have changed instruments without adequate bridge studies, leaving temporal comparisons of questionable validity.


The diagnostic discipline: when reading time-trend data, ask whether the measurement instrument was the same throughout. If not, the apparent trend may be partly instrument change.


A subtler version: even when the instrument is nominally the same, social context may have changed how it's interpreted. A question about drinking habits in 1980 may elicit different responses than the same question in 2024, because cultural norms about drinking have changed. The measurement is the same, but the construct it captures has shifted. This is harder to detect and harder to correct for.


For an AP Statistics reader: temporal trends in measured outcomes are easier to report than to interpret. The clean interpretation requires instrument continuity, population continuity, and contextual continuity. Without these, the trend is partly methodological artifact, and the diagnostic discipline is to ask which.


## Chapter Summary


This chapter introduced measurement error as the family of bias arising at the recording stage of data collection. We distinguished construct (what we want to measure) from measurement (what we actually got), and we named the two quality dimensions: reliability (consistency) and validity (correctness). Reliability and validity are independent — a measurement can be reliable but invalid, valid but unreliable, both, or neither.


We surveyed common sources of measurement error: instrument drift, rater inconsistency, self-report bias, and proxy mismatch. We saw how each affects statistical inference: random error in exposure attenuates relationships; systematic error introduces bias whose direction depends on the mechanism; measurement inconsistency across groups can distort comparisons.


We added Card #15 to the Diagnostic Card: identify the measurement instrument, assess reliability and validity, and check consistency across compared groups.


Chapter 16 takes up *response bias in survey wording* as a specific high-frequency case of measurement error: how question design shapes answers in ways that introduce systematic bias. Chapter 17 takes up *missing-not-at-random* as the most dangerous missing-data pattern. Chapter 18 closes Layer IV with *survivorship bias*.


The cumulative lesson: even when the sample is good and the comparison is causally licensed, the data itself may be biased by how it was measured. The Diagnostic Card now has 15 entries, covering most of the major bias mechanisms that operational survey and observational research can suffer from.


---

© Socratopia — socratopia.app← PreviousSimpson's Paradox — When Aggregating Honest Subgroup Data MisleadsNext →Response Bias in Survey Wording•*Fifteen diagnostic cards now sit in your pocket. Chapter 16 zooms into one especially slippery sub-case of measurement error: how survey wording silently shapes the very answers respondents give back. Want to walk into response bias together?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 16: Response Bias in Survey Wording


A research firm runs two parallel surveys in 2023, both asking about Americans' views on a particular tax proposal. Survey 1 phrases the question as: "Would you support a small tax increase to fund essential public services?" Survey 2 phrases it as: "Would you support a tax hike to expand government spending?"


The proposals being asked about are identical in fiscal substance. The two surveys are conducted on similar populations at the same time. Survey 1 finds 61 percent support. Survey 2 finds 38 percent support. The 23-point gap is entirely attributable to how the question was worded.


This is *response bias in survey wording*: a particular high-frequency form of measurement error in which the question's phrasing influences the answer in a direction unrelated to the respondent's underlying view. The bias is often large; it is often invisible (each survey looks methodologically defensible in isolation); and it is consequential when surveys are used to inform policy, marketing, or research conclusions.


This chapter teaches you the major mechanisms of wording bias and how to spot them.


## 16.1 The Defining Mechanism


### Definition: Response Bias


**Response bias** is a systematic distortion in survey responses that depends on how the question was asked, who asked it, or in what context, rather than on the respondent's underlying attitude or behavior.


In plain language: response bias is what happens when *the question itself* nudges the answer in a particular direction.


It's a measurement-error problem (Chapter 15): the recorded response doesn't accurately reflect the respondent's underlying state. But the source of the error isn't instrument drift or rater inconsistency. The source is the wording or context of the question.


Several mechanisms produce wording bias. We'll take up four of the most common.


## 16.2 Four Mechanisms


### 16.2.1 Social Desirability


Respondents answer in ways that present themselves favorably. They overstate socially approved behaviors and understate socially disapproved ones.


Examples:


- Self-reported voting: more people say they voted than actually did. The over-reporting is consistent across studies and substantial (often 5 to 15 percentage points).
- Self-reported charitable giving: respondents report higher giving than tax-record data suggests.
- Self-reported alcohol consumption: respondents consistently understate, often by 30 to 50 percent compared to sales data.
- Self-reported smoking: respondents understate compared to biochemical verification (saliva cotinine).


The mechanism: the respondent imagines (consciously or not) the interviewer's likely reaction to the answer and tilts the answer to look better.


Mitigation: anonymous self-administered modes (online, mail) reduce social-desirability bias compared to in-person interviews. Indirect questioning techniques (asking about "people you know" rather than "yourself") sometimes help. Validation against external data is the cleanest approach.


### 16.2.2 Acquiescence Bias


The tendency to agree with statements regardless of content. Respondents answer "yes" to "yes/no" or "agree" to "agree/disagree" more than they would in balanced ratings.


The mechanism: agreement is the path of least cognitive resistance. Saying "yes" requires less thought than saying "no" or "neither." Some respondents acquiesce systematically; others do so when they're tired, uninterested, or unsure.


Mitigation: avoid "yes/no" framings when possible. Use bipolar scales ("strongly disagree to strongly agree") with neutral midpoints. Include reverse-keyed items (questions where agreement signals the opposite attitude) to detect and correct acquiescence.


A specific bad pattern: a survey asks "Do you support increased school funding?" and reports the percentage saying yes. The percentage will be inflated by acquiescence. The same survey could ask "How important is increased school funding to you, on a 1 to 7 scale?" and get a more interpretable response.


### 16.2.3 Order Effects (Priming)


The order in which questions are asked influences answers. Earlier questions can prime particular framings, attitudes, or thoughts that affect later answers.


Examples:


- Asking about racial discrimination in employment before asking about general opinions on race tends to increase the salience of race-related concerns in subsequent answers.
- Asking detailed questions about personal financial hardship before asking about happiness tends to lower reported happiness, even controlling for objective hardship.
- Asking about specific government programs before asking about general approval of government tends to shift the approval rating.


The mechanism: the earlier questions bring particular considerations to mind, making them more accessible when answering subsequent questions.


Mitigation: randomize question order across respondents and report results that are insensitive to order. Pretest sequences to detect order effects. Avoid systematic ordering that primes toward one direction.


### 16.2.4 Loaded Language


Words and phrases used in the question carry connotations that nudge respondents toward particular answers. The substantive content is the same, but the rhetoric differs.


Examples:


- "Tax cut" vs. "tax giveaway to the wealthy" — same proposal, different rhetorical framing, different polling results.
- "Welfare" vs. "assistance for low-income families" — same program, different terminology, different support.
- "Pro-life" vs. "against abortion rights" — same policy position, different framing, different perceived prevalence.
- "Universal background checks" vs. "government registry of gun owners" — same proposal, different framing, different polling.


The mechanism: each phrasing activates different associated concepts (compassion, fiscal responsibility, freedom, safety), which then influence how the respondent evaluates the proposal.


Mitigation: use neutral or balanced phrasing. Pretest questions for connotative effects. Cross-check by asking the same substantive question with multiple framings and noting how the answer changes.


## 16.3 The Cumulative Effect


Wording bias usually compounds across mechanisms. A single survey may have moderate social-desirability bias, mild acquiescence, some order effects from the question sequence, and loaded language. Each contributes a few percentage points to the total bias. The cumulative effect can easily reach 10 to 20 percentage points.


This is why two surveys on the same topic can give such different answers (our chapter-opening example, with a 23-point gap). Each survey's methodology might pass casual inspection. The cumulative effect of accumulated wording choices produces the gap.


For research design: every wording choice is a decision that affects the answer. The decisions should be made deliberately, with awareness of which biases they minimize and which they introduce. Survey methodology has well-developed practices (cognitive interviewing, split-sample experiments, item-by-item validation) for testing wording. Many real surveys, especially quick-turnaround opinion polls, don't fully apply these practices.


For research reading: when a poll reports a result, ask how the question was worded. Many polls don't disclose the exact wording in their public reports; the methodology may include it in an appendix. The exact wording is often more important than the methodology in determining what the result means.


## 16.4 Distinguishing Response Bias from Voluntary Response


Response bias (this chapter) operates within the sample: among the people who responded, their answers are systematically biased by how the question was asked. Voluntary response bias (Chapter 7) operates at the sample-selection stage: the people who responded are systematically different from those who didn't.


The two can compound. A poll on a controversial topic might have both: people who chose to respond are more politically active (voluntary response bias) AND the question's wording primes a particular direction (response bias).


The diagnostic question is different for each. For voluntary response: who chose to participate, and what does the choosing correlate with? For response bias: how was the question worded, and what would different wordings have given?


Both are real. Both need separate consideration.


### Common Misconception


A common student error: thinking that one survey's "honest" wording captures the truth. There is no neutral wording; every choice of words has connotations. The best practice is to use multiple wordings and report the range of results. A single survey's number is one snapshot, dependent on its wording choices.


(The other common error in this chapter's territory — "a large sample size protects against response bias" — is just the Chapter 2 §2.3 slogan applied to wording: wording bias is per-respondent, so larger n produces a more precise estimate of the biased quantity, not a less biased one. The fix is better wording, not more responses.)


## 16.5 Received Reading vs. Diagnosed Reading


A news article: "A new poll finds that 62 percent of Americans support a proposed climate-action bill."


Received reading: A majority of Americans support the bill.


Diagnosed reading: The 62 percent is one survey's estimate based on one set of wording choices. The diagnosis requires asking:


1. *Was the question worded with neutral, loaded, or framing-specific language?* "Support" of a "climate-action bill" sounds neutral, but specific words ("climate emergency," "Green New Deal," "carbon tax," "regulation") carry connotations.


2. *What was the response option set?* "Strongly support / support / neither / oppose / strongly oppose" tends to produce different results than "yes / no."


3. *What was the question order?* If the question came after questions about climate-related disasters, support is primed upward. If it came after questions about energy prices, support may be primed downward.


4. *Were respondents informed about the bill's specifics?* If so, what was the wording of the explanation? Different summaries of the bill's contents produce different support levels.


5. *What's the response rate?* Voluntary response bias may compound.


A defensible inference would require multiple polls with different wordings, all converging on a similar number. A single poll's 62 percent could be 45 percent or 75 percent under different defensible wording choices.


The popular press almost never reports the range across wordings. The single number is what gets the headline, and the reader has to do the diagnostic work mentally.


## 16.6 Where This Issue Showed Up Recently


In 2024 election polling, multiple polls on the same issues produced strikingly different results, largely traceable to wording differences. Examples:


- Polls on immigration policy showed support ranging from 30 percent to 60 percent for the "same" policy, depending on whether the policy was described as "border security," "immigration enforcement," "deportation of undocumented immigrants," or "humane immigration policy."


- Polls on healthcare policy varied based on whether the policy was described as "Medicare for All," "universal healthcare," "single-payer system," or "government-run healthcare." Each framing produced different support levels.


- Polls on tax policy varied based on whether the focus was the rate, the revenue raised, or the named beneficiaries.


The diagnostic lesson is the structural one: in any politically-charged issue, the framing matters enormously. Polls are not measurements of underlying public opinion; they are measurements of opinion as elicited by a specific framing. Different framings elicit different responses, all of which are "real" in the sense that respondents gave them, but none of which captures a single "true" public opinion that exists independent of framing.


The diagnostic discipline: when reading any poll on a politically-charged issue, ask what wording was used and what other wordings might produce different results. The range across wordings is usually the most informative summary, not the point estimate from any single poll.


## 16.7 Adding to the Diagnostic Card


> **Card #16 (Ch 16).** How was the question worded, and what does the wording invite the respondent to do? Are there social-desirability, acquiescence, order-effect, or loaded-language mechanisms operating? If multiple polls on the same topic disagree, the wording is usually the explanation.


This is the question-design specific version of the broader measurement-error question from Chapter 15.


## 16.8 Exercises


### Concept Check


**Q1.** Identify the wording-bias mechanism in each question.


(a) "Don't you agree that the government should do more to help working families?"


(b) A survey first asks about specific cases of police misconduct, then asks the respondent's general approval of police.


(c) "Have you used recreational drugs in the past year?" (asked in person).


(d) "Do you favor or oppose the proposed property-tax-relief act?"


Hint
Each question demonstrates one of the four named mechanisms.


**Answer:**


(a) Loaded language combined with acquiescence pressure. "Don't you agree" frames disagreement as awkward; "help working families" loads the proposal favorably. Both push toward yes.


(b) Order effect / priming. The earlier questions activate misconduct as a salient consideration, lowering subsequent approval ratings.


(c) Social-desirability bias. Drug use is socially stigmatized; respondents understate to look better. The in-person mode amplifies the bias (respondents won't want to admit it to the interviewer).


(d) Loaded language. The label "property-tax-relief act" frames the proposal positively. A more neutral framing ("the 2024 property tax change," "the property tax adjustment") would produce different results.


**Q2.** Why is sample size unable to fix response bias?


Hint
Wording bias is per-respondent. What does larger n change?


**Answer:** Wording bias affects every response in the sample. A larger sample produces a more precise estimate of the wording-biased distribution. The bias is unchanged.


For comparison: if a survey has 1,000 respondents and wording bias inflates support by 5 percentage points, the survey reports a biased estimate. With 10,000 respondents, the survey reports the same biased estimate with a tighter confidence interval. The 5-point bias is unchanged.


The only way to reduce wording bias is better wording. Multiple parallel surveys with different wordings can characterize the bias's magnitude (the range of estimates) but not eliminate it from any single survey.


**Q3.** Why is it impossible to find a "neutral wording" for politically-charged issues?


Hint
Every word has connotations.


**Answer:** Every word carries connotations. "Tax" is loaded; "fee" is loaded; "investment" is loaded; "revenue" is loaded. The same proposal can be described as a "tax increase," a "user fee adjustment," or a "needed investment in public goods," and each evokes different mental associations.


There is no neutral way to describe a policy proposal that doesn't activate some framing. The best a survey can do is use multiple framings and compare results, or use language as bland as possible (e.g., "the bill HR 1234 proposes to do X; do you favor or oppose?") while acknowledging that even "favor" and "oppose" have connotations.


The deeper point: public opinion polls measure attitudes as evoked by particular wordings. They don't measure "true public opinion" because there's no such pre-existing, framing-independent attitude on most policy questions. Most respondents form an opinion when they hear the question; the opinion depends on the framing they hear.


This is a methodological feature, not a bug. The clean position: report wording explicitly, use multiple wordings, and report the range. Treat single-poll results as suggestive, not definitive.


### Application Problems


**Q1.** A consumer-products company designs a survey to measure customer interest in a new product. Two draft questions are under consideration.


Question A: "On a scale from 1 to 7, how likely are you to consider purchasing the new ProductX, which offers innovative features and excellent value?"


Question B: "On a scale from 1 to 7, how likely are you to consider purchasing the new ProductX?"


(a) Identify which mechanisms make Question A biased.


(b) Predict the direction of the bias in Question A's responses.


(c) Suggest a question that minimizes wording bias for this purpose.


Hint
"Innovative" and "excellent value" are loaded.


**Answer:**


(a) Question A uses loaded language ("innovative features and excellent value"). This biases responses upward by priming positive associations with the product. It may also induce a small social-desirability bias (respondents may want to appear discerning by recognizing innovation and value).


(b) Question A's responses will be inflated relative to Question B's. The company will overestimate market interest if it uses Question A.


(c) A more neutral question: "On a scale from 1 to 7, how likely are you to consider purchasing the new ProductX?" (already Question B's wording). To further reduce bias, randomize the order of products mentioned, use balanced response options, and pretest the question for any unintended connotations.


A practical implementation: use Question B for the primary estimate; supplement with a follow-up that asks specifically what features are appealing and what concerns exist. The combination produces a more nuanced picture than the rating alone.


**Q2.** A nonprofit advocacy organization commissions polling on a policy issue. Polls conducted over several months show consistent support around 70 percent. The organization concludes that there is a national majority for the policy. A competing organization commissions polling with slightly different wording. Those polls show support around 45 percent.


(a) Explain how both polls can be "correct" and yet give different answers.


(b) What should the policy debate make of the gap?


(c) How would you design a methodologically credible study to assess the actual public opinion?


Hint
Each poll measures opinion as elicited by its specific wording.


**Answer:**


(a) Both polls accurately report what their respondents said, but the responses are responses to different framings of the issue. Wording differences (loaded vs. neutral, priming vs. not, framing of the policy in different terms) produce different responses. Neither poll captures "true public opinion" because such a single number doesn't exist independent of framing.


(b) The 25-point gap (45 percent vs. 70 percent) is informative. It tells us that public opinion is sensitive to framing — that the policy's support depends on how it's described. A robust policy claim would need to acknowledge this range. Citing only the favorable poll (70 percent) overclaims; citing only the unfavorable (45 percent) underclaims.


A clean position: "Public opinion on this policy is variable across framings, with support ranging from approximately 45 percent to 70 percent depending on how the policy is described. The wording sensitivity itself suggests that policy advocates should expect significant variation in apparent public support based on rhetorical context."


(c) A methodologically credible study would use multiple wordings systematically. Run a probability-sample survey of, say, 4,000 respondents. Randomly assign each respondent to one of 4 to 8 different wordings of the question (each wording presented to 500 respondents). Report results by wording and the overall distribution. This characterizes the wording sensitivity and gives the best estimate of how public opinion responds to different framings.


For the policy debate, the more interesting result is the wording sensitivity itself: it tells us that the policy isn't well-formed in public consciousness, and the apparent "majority" or "minority" depends on rhetorical choices.


### Think Deeper


**Q1.** Why is response bias particularly difficult to address in polling on controversial issues?


**Discussion:** Several mechanisms compound on controversial issues.


First, controversial issues have multiple legitimate framings. Each framing reflects a different ideological perspective, and each has merit within its own perspective. No single "neutral" framing exists that all parties would accept.


Second, polling organizations themselves often have implicit ideological orientations. Polls commissioned by left-leaning organizations may use different framings than polls commissioned by right-leaning organizations, even when each tries to be methodologically careful. The framings reflect the organization's understanding of the issue.


Third, polling on controversial issues feeds back into the debate. Each side cites polls that support their position. The polls become evidence in a political contest, with each side selectively citing the most favorable.


Fourth, respondents' answers on controversial issues are themselves often unstable. Many people don't have firm views; their answers depend on what they were last reading, who's around them, and the question's framing.


Methodological responses: report multiple wordings; show the distribution of responses across framings; treat single-poll headline numbers as one snapshot, not the truth. The methodology community has well-developed practices for this; political consumers of polls often ignore them.


A subtler response: focus less on "what do people think" and more on "what specific aspects of the policy matter to whom." A poll that asks about specific provisions can capture more information than a poll that asks "do you support X." Specific-provision polls are less wording-sensitive because they measure something more concrete.


For political communication: be careful citing single polls as definitive. The diagnostic discipline applied to polls is to treat them as informative inputs to debate, not as final answers.


**Q2.** Some critics argue that public-opinion polling is so plagued by wording effects that it should be abandoned as a research tool. Discuss whether this position is defensible.


**Discussion:** The position is overstated but contains some merit.


The merit: polling on controversial issues is heavily affected by wording. Citing single-poll results as definitive is methodologically poor, and polling has often been used to mislead political audiences.


But abandoning polling entirely would leave a major gap. Polling, when carefully designed and reported, provides useful evidence about public attitudes. The methodological response is not to abandon it but to apply it with appropriate rigor.


Specific practices that make polling more credible:


- Multiple wordings, with results reported by wording.
- Pretest cognitive interviewing to understand how respondents interpret questions.
- Randomization of question order to detect order effects.
- Comparison across polls and over time to identify the convergent signal.
- Transparency about methodology, response rates, and weighting.
- Honest disclosure when results are uncertain or wording-sensitive.


Many real-world polls fall short of these standards. Reform of polling practices, not abandonment, is the methodological response.


A deeper question: what are we trying to measure with polls? If we're measuring "what people will say when asked a specific question in a specific way," polls do this well. If we're measuring "the underlying public opinion that exists independent of framing," there often isn't such a thing to measure, and polls of various wordings illustrate the range of attitudes that exist.


For democratic decision-making, this matters: if public opinion is wording-sensitive, then policy decisions claimed to "follow public opinion" are partly determined by who controlled the framing. The methodological literature on polling is increasingly clear about this; the political use of polls often is not.


For an AP Statistics reader: polls are useful evidence about attitudes, but they are not direct measurements of objective public opinion. Wording matters, and the diagnostic discipline is to read polls with explicit attention to wording choices and to their political and methodological consequences.


## Chapter Summary


This chapter took up response bias in survey wording as a specific high-frequency form of measurement error. We named four mechanisms (social-desirability, acquiescence, order effects, loaded language) and saw how each can produce systematic bias of substantial magnitude.


We distinguished response bias (within the sample, due to how questions are asked) from voluntary response bias (sample selection, due to who chose to participate). Both can be present in the same poll and require separate diagnosis.


We added Card #16 to the Diagnostic Card: ask how the question was worded and what the wording invites the respondent to do. When multiple polls on the same topic disagree, wording is usually the explanation.


Chapter 17 takes up missing-not-at-random as the most dangerous missing-data pattern. Chapter 18 closes Layer IV with survivorship bias and three worked modern examples. By the end of Layer IV, the Diagnostic Card will have 18 entries, covering most of the major ways data can mislead through measurement, missingness, and survivorship-related biases.


---

© Socratopia — socratopia.app← PreviousMeasurement Error and ReliabilityNext →Missing-Not-at-Random — The Most Dangerous Missing Data Pattern•*Next time a headline tells you sixty-two percent of Americans support something, want to dig into the actual wording together? Card #16 is now in your diagnostic deck — let's put it to work.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 17: Missing-Not-at-Random — The Most Dangerous Missing Data Pattern


A clinical study of a new pain medication enrolls 800 patients. At the 12-week endpoint, 720 have provided final pain ratings; 80 have not. The 80 are missing because they dropped out of the trial. The trial's investigators perform their planned analysis on the 720 with complete data.


The result: the medication shows a modest pain reduction compared to placebo.


A diagnostic question often left unasked: why did the 80 drop out? If they dropped randomly (some moved, some lost interest), the analysis is fine. If they dropped because the medication wasn't working for them (and they sought other care), the analysis is biased toward showing the medication works. If they dropped because the medication caused side effects (and they couldn't tolerate it), the analysis hides the side-effect rate.


The 80 drop-outs are *missing data*. Their missingness is information. Whether the analysis can be trusted depends on why the data is missing, and the *why* falls into three distinct categories that produce three very different analytic situations. This chapter takes up these categories and explains why one of them, *missing-not-at-random*, is particularly dangerous.


## 17.1 Three Regimes of Missingness


Statisticians distinguish three regimes by the relationship between *why* data is missing and the *value* that would have been observed.


### Definition: Missing Completely at Random (MCAR)


Data are **missing completely at random** (MCAR) if the probability of missingness does not depend on any variable in the dataset, including the missing value itself.


In plain language: MCAR is what happens when data is missing for reasons unrelated to anything we care about.


Examples: a survey form is lost in the mail. A respondent skipped a question by mistake. A measurement instrument failed for an unrelated reason. In these cases, the missing observations are like a random subsample of the data, and their absence doesn't bias the analysis.


MCAR is the kindest pattern. Under MCAR, complete-case analysis (just using the units with no missing data) is unbiased, though less powerful than analyses that use the partial information from incomplete units.


MCAR is also rare in practice. Most real missing data depends on something.


### Definition: Missing at Random (MAR)


Data are **missing at random** (MAR) if the probability of missingness depends on observed variables in the dataset but does not, conditional on those observed variables, depend on the missing value itself.


In plain language: MAR is what happens when missingness depends on things we measured, but not on the actual missing value.


Examples: older respondents have higher item-nonresponse rates on income questions; under MAR, the missingness depends on age (which we observe), but not on the actual income (which we don't observe for those respondents). Boys are more likely to skip the "favorite reading genre" question than girls; under MAR, the missingness depends on sex (which we observe), but not on the genre they would have chosen.


Under MAR, the bias from missingness can in principle be corrected by analyses that use the observed predictors of missingness. Multiple imputation, inverse-probability weighting, and full-information maximum likelihood are common techniques for MAR data. They make assumptions but are formally justified under MAR.


MAR is more common in practice than MCAR but is still an assumption that may not hold.


### Definition: Missing Not at Random (MNAR)


Data are **missing not at random** (MNAR) if the probability of missingness depends on the missing value itself, even conditional on the observed variables.


In plain language: MNAR is what happens when missingness depends on what we didn't observe.


Examples: respondents skip the income question when their income is very high or very low (the missingness depends on the actual income, which we don't observe for those respondents). Patients drop out of a trial when their pain is severe and the drug isn't helping (the missingness depends on the actual pain level, which we don't observe for those patients). Survey respondents decline to answer a sensitive question because of their actual answer (people whose answer is "yes" to the stigmatized behavior are less likely to answer).


Under MNAR, the bias from missingness cannot be corrected from the observed data alone, because the variable determining missingness is the unobserved value itself. Any complete-case analysis is biased; imputation models that don't include the missingness mechanism are biased; even sophisticated MAR-based methods give biased answers under MNAR.


This is what makes MNAR uniquely dangerous. The bias is not just present; it's not directly correctable from the data.


## 17.2 Why MNAR Resists Correction


The fundamental difficulty of MNAR: we don't know the missing values. Methods that adjust for missingness depend on modeling either (i) the missingness mechanism (the probability of missing given observed variables) or (ii) the missing value itself (imputed from observed variables). Both approaches require that the missingness be predictable from what's observed.


Under MAR, the prediction is statistically justified: missingness depends only on observed variables. Modeling those variables captures the relevant information.


Under MNAR, the missingness depends on something not observed. No model based on observed variables can capture the missing-value dependence. Any analysis that tries to use only observed data leaves residual bias.


Some techniques attempt to address MNAR by making additional assumptions:


- *Selection models*: explicitly model the missingness mechanism alongside the outcome model. Require strong assumptions about the form of the missingness model.
- *Pattern-mixture models*: model the outcome separately for observed and missing subgroups, with assumptions about how the unobserved subgroup differs.
- *Sensitivity analyses*: vary the assumptions about missingness and report how the conclusion changes.


None of these methods can fully recover the unbiased answer; they can only bound the bias under specific assumptions. The honest stance is to report the bias's plausible range and to acknowledge the residual uncertainty.


## 17.3 Identifying the Regime in Practice


Given that MAR-based methods work for MCAR and MAR but not MNAR, the critical practical question is: *which regime is operative in this dataset?*


The answer is partly empirical and partly conceptual.


**Empirically**: compare the units with missing data to the units with observed data on observed variables. If they differ on the observed variables, that's evidence for MAR (or possibly MNAR). If they look the same on observed variables, that's evidence for MCAR.


**Conceptually**: reason about what mechanisms could plausibly explain the missingness. If the mechanisms depend on observed variables, MAR is plausible. If they depend on the unobserved value (people skip questions because of their answer), MNAR is plausible.


Most often, the conceptual argument tilts toward MNAR, and the empirical comparison can't fully verify either MCAR or MAR. Honest reporting acknowledges this uncertainty.


A useful diagnostic: pretest the missingness assumption. If the dataset has a sub-sample that completed everything (perhaps with intensive follow-up), compare that sub-sample's missingness rate to the overall pattern. Differences are evidence of the missingness mechanism.


A more aggressive diagnostic: send researchers to follow up with non-respondents and ask them what they would have answered. The follow-up responses can be compared to the original responses (where both are available) and used to characterize the bias. This is expensive but reliable.


## 17.4 The "Complete-Case Analysis" Trap


The simplest approach to missing data is to drop all units with any missing values and analyze only the complete cases. This is called *complete-case analysis* or *listwise deletion*.


Under MCAR, complete-case analysis is unbiased but loses statistical power.


Under MAR or MNAR, complete-case analysis is biased. The complete-case units are non-randomly different from the full sample on the missing variables.


The trap: complete-case analysis is the default in many software packages, and researchers often run it without thinking about the missingness mechanism. The result is often a biased analysis presented as if it were unbiased.


Modern statistical practice strongly encourages explicit consideration of missingness, choice of an appropriate method given the assumed mechanism, and sensitivity analysis to test the robustness of the conclusion. Many published papers still default to complete-case analysis.


When reading a study, a useful question: *what fraction of the data was missing, and how was missingness handled?* Even better: *what assumption about the missingness mechanism is being made?*


### Common Misconception


A common student error: thinking that "imputation" automatically fixes missing data.


Imputation makes assumptions. If the missingness is MCAR, even simple mean imputation is reasonable (though it underestimates variance). If the missingness is MAR, multiple imputation with appropriate models works well. If the missingness is MNAR, no imputation based on observed variables can fully address the bias.


The phrase "we performed multiple imputation" sounds methodologically reassuring. It is reassuring under MAR. It is partial-reassurance under MNAR. The reader has to ask whether the missingness mechanism is plausibly MAR.


A second common error: thinking that "small amounts of missing data" don't matter. The size of the bias from MNAR depends on the distribution of the missing values, not the fraction missing. A small fraction missing in a load-bearing way can produce substantial bias. A large fraction missing under MCAR may not produce much bias.


The honest position: assess the missingness fraction *and* the plausible mechanism. Small-fraction MNAR can still be a problem; large-fraction MCAR may not be.


## 17.5 Received Reading vs. Diagnosed Reading


A press release: "A new study finds that participants in a workplace wellness program reported 28% lower stress at 12 months."


Received reading: The wellness program reduced stress.


Diagnosed reading: The 28% gap is computed from participants who completed the program and provided 12-month stress ratings. The diagnosis requires asking:


1. *What fraction of enrolled participants completed the program?* If 70% completed, the 28% applies to that subset.


2. *What about the 30% who didn't complete?* Why did they drop out?


3. *Is the dropout mechanism plausibly MNAR?* Participants who quit may have done so because the program wasn't helping them — that is, their stress wasn't decreasing or was even rising. If so, the 28% reduction is calculated only on participants for whom the program seemed to work, and the true effect across all enrolled participants is smaller (or possibly zero).


4. *What does the analysis assume about the missing participants?* If the analysis treats the dropouts' stress as "continuing as before," it captures some of the MNAR effect. If it ignores them (complete-case analysis), it overestimates the effect.


A clean diagnostic: the 28% is the program's effect among completers. The effect among all enrollees (the ITT estimate, in trial terms) is plausibly smaller due to MNAR-style dropout. The press release's framing erases this nuance.


## 17.6 A Pattern That Recurs in Reporting


In recent years, multiple studies of digital health interventions (smartphone apps for depression, telemedicine programs for chronic disease, online therapy platforms) have shown strong effects on completers. Some of these studies had high dropout rates: 40 to 60 percent of enrolled participants didn't complete the intervention or provide final data.


The reported effects (sometimes very large, 30 to 50 percent improvement) applied to completers. The effects among the broader enrolled population were much smaller and sometimes null.


The mechanism: digital health interventions, like all interventions, work for some people and not others. The participants for whom the intervention isn't working are more likely to drop out. The completers, by selection, are participants for whom the intervention seemed to be working. The completer-only analysis amplifies the apparent effect.


Real-world adoption of digital health depends on the effect across all who might use the intervention, not just on those who stick with it. A successful clinical trial that shows 50% improvement among completers but 0% in the ITT analysis is a different story from one that shows 30% improvement in both. The former is a niche success; the latter is a population-level success.


The diagnostic lesson: when studies report effects from completers without addressing dropout, the effects are likely overstated for population-relevant decisions. The diagnostic discipline is to ask about dropout rates and dropout mechanisms.


## 17.7 Adding to the Diagnostic Card


> **Card #17 (Ch 17).** What fraction of the data is missing, and what mechanism explains the missingness? Is the missingness plausibly MCAR, MAR, or MNAR? How was missingness handled in the analysis? For MNAR, what residual bias likely remains?


This is a central diagnostic question for any study with incomplete data, which is most studies.


## 17.8 Exercises


### Concept Check


**Q1.** Classify the missingness regime in each scenario as MCAR, MAR, or MNAR.


(a) A weight-measurement was missed for 5% of patients because the digital scale's battery died on a particular day.


(b) Income data is missing for 15% of survey respondents; respondents over age 65 are more likely to skip the question.


(c) Income data is missing for 15% of respondents; people with very high or very low incomes are more likely to skip.


(d) Pain ratings are missing for 30% of trial participants at 12 weeks; participants who experienced no pain relief were more likely to drop out.


Hint
Ask whether the missingness depends on (a) nothing, (b) observed variables only, or (c) the unobserved value itself.


**Answer:**


(a) MCAR. The battery died for reasons unrelated to anything we care about.


(b) MAR. Missingness depends on age (observed). It doesn't directly depend on income; older respondents skip more across the board.


(c) MNAR. Missingness depends on the actual income (which we don't observe for those respondents). High- and low-income people are skipping more; the missingness depends on the missing value.


(d) MNAR. Missingness depends on the actual pain rating (which we don't observe for dropouts). Participants whose pain didn't improve dropped out; their pain ratings would have been higher than completers'.


**Q2.** Why does multiple imputation work for MAR but not for MNAR?


Hint
Multiple imputation models missing values from observed variables.


**Answer:** Multiple imputation creates several "filled-in" datasets by drawing imputed values from a model that uses the observed variables to predict the missing ones. The analysis is then averaged across the filled-in datasets.


Under MAR, the missingness depends only on observed variables. A model using those variables to predict missing values captures the relevant information. Multiple imputation is justified.


Under MNAR, the missingness depends on the missing value itself. A model using observed variables cannot predict the missing values as well as the missing-value-itself would, because the missing values are systematically different in ways the observed variables don't capture. Imputation gives systematically wrong values for the missing units; the analysis is biased.


The intuition: under MAR, you can guess the missing values from observed variables. Under MNAR, the very reason the values are missing is that they're different from what observed variables would predict.


**Q3.** Why is "complete-case analysis" the wrong default for most studies?


Hint
Complete-case analysis assumes the missingness regime.


**Answer:** Complete-case analysis is the right method only under MCAR — when the missing observations are truly random. Under MAR or MNAR, the complete cases are a non-random subset of the full sample, and their statistics are biased estimators of the full-sample statistics.


Most real-world missingness is not MCAR. People skip questions for reasons. Patients drop out for reasons. Surveys fail to capture certain units for reasons. The reasons usually connect to either observed variables (MAR) or the missing values themselves (MNAR).


Complete-case analysis is the default because it's the easiest: software ignores missing values automatically. But the default is rarely the appropriate choice. A more methodological default would be: assume MAR until shown otherwise, use multiple imputation or weighting, and do sensitivity analyses to test the MAR assumption.


The honest position: when reading a study that reports complete-case analysis, ask what fraction of the data was missing, what the dropout mechanism plausibly was, and whether the reported estimate is likely biased.


### Application Problems


**Q1.** A workplace satisfaction survey sent to 5,000 employees gets 2,800 responses. The survey reports an average satisfaction score of 4.3 out of 5.


(a) Identify the missingness pattern. What's the response rate and how does it relate to MNAR vs. MAR?


(b) Discuss whether MAR-based methods (weighting on observed characteristics) can address the bias.


(c) What additional information would let you assess the missingness regime?


Hint
44% missingness is a lot. Why might it be missing?


**Answer:**


(a) The response rate is 56%; 44% are missing. The reasons employees don't respond could include: workplace dissatisfaction (didn't bother to respond because they don't care), workplace satisfaction (didn't bother because they had nothing to complain about), workload (no time), seniority (high-level executives have more important things to do), and many others. Multiple mechanisms operate.


If satisfaction itself drives response (dissatisfied employees less likely to respond), the missingness is MNAR. The 4.3 satisfaction average among responders overestimates the population average because the dissatisfied are missing.


If response depends only on observable characteristics (department, seniority, age), and within strata the satisfaction distribution is the same for responders and non-responders, the missingness is MAR. The 4.3 is biased if not weighted; weighting can address.


In practice, both mechanisms often operate together. The 4.3 is likely biased, and the magnitude depends on how strong the MNAR component is.


(b) MAR-based weighting can address bias from observable characteristics (e.g., re-weight to match the overall employee population on age and tenure). It cannot address bias from MNAR — the part where satisfaction itself drives response. If satisfaction is the main driver, weighting helps only modestly.


(c) Additional information: follow up with non-respondents (sample 200 of them and use intensive outreach to get their satisfaction scores). Compare the follow-up sample's average to the original responders' average. If the averages differ substantially, the missingness mechanism includes a substantial MNAR component, and the original 4.3 is biased. The size of the gap quantifies the bias.


Without this follow-up, the 4.3 is informative but uncertain. The honest reporting: "Among the 2,800 employees who responded, average satisfaction was 4.3 out of 5. The response rate of 56% suggests potential nonresponse bias; the actual population satisfaction is plausibly lower if dissatisfied employees disproportionately did not respond."


**Q2.** A randomized clinical trial of a new drug for depression has 30% attrition by the 12-week endpoint. Attrition rates differ by arm: the drug arm has 20% attrition; the placebo arm has 40%. The trial reports a clinically meaningful effect using complete-case analysis.


(a) Why is the differential attrition concerning?


(b) Discuss the plausibility of MCAR, MAR, and MNAR mechanisms for this attrition.


(c) Sketch how an intent-to-treat analysis would differ from the complete-case analysis. What residual concerns remain?


Hint
Different arms have different attrition; the missingness mechanism may differ across arms.


**Answer:**


(a) Differential attrition means the dropout mechanism differs across arms. Reasons: placebo subjects were more frustrated (they weren't getting better), or drug-arm subjects were more compliant due to perceived efficacy, or drug-arm subjects experienced side effects causing dropout. The realized comparison may differ from a clean drug-vs-placebo comparison.


In particular: if placebo dropouts are people whose mood worsened (and they sought other care), the placebo arm's complete-case average represents the better-performing placebo subjects. The drug-arm completers represent a subset more representative of the assigned group. Comparing the two completer groups understates the placebo's natural improvement and overstates the drug's effect.


(b) MCAR is implausible: attrition almost certainly depends on something. MAR is plausible if dropout depends only on observed baseline variables (e.g., age, sex, baseline severity), but in most trials, dropout also depends on the response to treatment (mood improvement or worsening), which is the very outcome being measured. This makes MNAR plausible.


(c) Intent-to-treat (ITT) analysis would include all randomized participants in the analysis, with missing outcomes imputed under various assumptions. Typically, the worst-case ITT analysis imputes missing values as "no improvement" for dropouts, which gives a lower bound for the treatment effect.


If the complete-case analysis showed a 5-point difference and the worst-case ITT showed a 2-point difference, the actual effect is somewhere in this range. The narrowness depends on the assumptions made about missing values.


Residual concerns: even ITT analysis assumes that the missing-value pattern is well-characterized by the analyst's model. If the dropout mechanism is more nuanced than the model assumes (e.g., dropouts in the placebo arm vs. drug arm have different rates of seeking other treatment, which the model doesn't capture), the bias remains.


The clean position: a trial with 30% overall attrition and 20-percentage-point differential between arms should be interpreted cautiously. The published effect is likely overstated; the true effect is somewhere between the complete-case estimate and a worst-case sensitivity analysis. The reader should look for both numbers.


### Think Deeper


**Q1.** Why is MNAR particularly common in studies of stigmatized behaviors (drug use, mental illness, sexual behavior)?


**Discussion:** Stigmatized behaviors create a structural relationship between the behavior and its disclosure.


People who engage in a stigmatized behavior have stronger reasons to decline to disclose it. They may decline to answer the question entirely (item nonresponse) or decline to participate in the survey (unit nonresponse). In either case, the missingness depends on the actual value of the variable (whether they engage in the behavior).


This is exactly the MNAR pattern. The missingness mechanism is the actual answer; the actual answer is what we don't observe for those who don't answer.


The consequence: surveys of stigmatized behaviors systematically understate their prevalence. A survey reports that 8% of adults use a particular illicit drug; the actual prevalence may be 10-15% because users are more likely to decline.


Methods to address this:


- *Anonymous self-administered modes* reduce social-desirability pressure (Chapter 16). They help with reporting but don't address the unit-nonresponse issue.


- *Indirect questioning techniques* (asking respondents to flip a coin and answer one of two questions depending on the outcome; only the respondent knows which question they answered) can recover population prevalence without identifying individuals. They are useful for very sensitive topics.


- *Validation against external data* (biochemical measures for drug use, mortality records for suicide) can characterize the gap.


- *Bayesian methods with informative priors about plausible prevalence* can bound the bias.


None of these fully solves the problem, but they make the bias's magnitude more characterizable. For stigmatized behaviors, surveyed prevalence should be treated as a lower bound on actual prevalence.


A deeper point: the stigma itself is part of what makes the behavior consequential. A survey that says "8% of adults use this drug" may understate prevalence, but the 8% is still informative as a comparison across surveys, across time, or across regions. The bias may be roughly constant, so trends can be more reliable than levels. Levels are systematically understated; comparisons of levels are more interpretable.


**Q2.** Critics of methods for handling missing data argue that no method can fully recover from MNAR, and that the most honest practice is to report results conditional on the observed sample without claiming generalization. Discuss whether this position is methodologically sound.


**Discussion:** The critic's position has real merit but is incomplete.


The merit: under MNAR, no purely data-driven method recovers the unbiased population estimate. Imputation, weighting, and selection models all rest on assumptions about the missingness mechanism that can fail. Reporting results as conditional on the observed sample is more honest than claiming generalization.


The incompleteness: "conditional on the observed sample" leaves the reader without guidance on what to expect in the broader population. A useful middle position is to report (i) the complete-case or completer result, clearly labeled; (ii) an ITT or sensitivity analysis that bounds the population effect under stated assumptions (a typical pair is MAR-based estimate plus a worst-case imputation); and (iii) a brief discussion of what missingness mechanism is most plausible. The combination characterizes the uncertainty and lets the reader form their own judgment.


The takeaway for an AP Statistics reader: missing data is rarely small and rarely fully solved. Studies that address missingness transparently deserve more weight than studies that ignore it, even when the transparent conclusions are less certain. See also §17.4 (the complete-case-analysis trap).


## Chapter Summary


This chapter introduced the three missingness regimes (MCAR, MAR, MNAR) and explained why MNAR is uniquely difficult. Under MCAR, missing data is benign; complete-case analysis works. Under MAR, missingness depends on observed variables; MAR-based methods (multiple imputation, weighting) work with appropriate assumptions. Under MNAR, missingness depends on the missing value itself; no method based on observed data fully recovers the unbiased answer.


We discussed methods for MNAR (selection models, pattern-mixture models, sensitivity analyses), each requiring strong assumptions, and concluded that the most honest practice is to bound the bias under different assumptions rather than to claim a single unbiased estimate.


We added Card #17 to the Diagnostic Card: identify the missingness rate, assess the missingness mechanism, and ask how missingness was handled in the analysis.


Chapter 18 closes Layer IV with survivorship bias, the case where the missing units are systematically missing because they didn't survive some selection process. The mechanism is closely related to MNAR (survival depends on the unobserved outcome) but has distinct features worth treating separately.


The cumulative lesson of Layer IV so far: even when sampling and causal-inference are clean, the data itself may be biased by how it was measured (Chapter 15), how questions were worded (Chapter 16), or what's missing from the dataset (Chapter 17). Each of these mechanisms operates at a different stage and requires different diagnostic care. The Diagnostic Card now has 17 entries.


---

© Socratopia — socratopia.app← PreviousResponse Bias in Survey WordingNext →Survivorship Bias — When the Dataset Is Only the Survivors•*Next time you see a press release saying completers reported 28 percent less stress, want to track down where the other thirty percent quietly went together? Card #17 gives you the language to ask.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 18: Survivorship Bias — When the Dataset Is Only the Survivors


In 2022, a business publication ran a feature on startups that pivoted to remote-first work during the pandemic and reported much higher profitability after the pivot. The publication interviewed leaders at twelve such startups and presented their experiences as evidence that the remote pivot was a successful strategy.


The feature was true about the twelve startups interviewed. It was misleading evidence about the strategy more generally. The twelve startups had pivoted in 2020, survived the pandemic-era disruptions of 2020 and 2021, and were still around in 2022 to be interviewed. The startups that had pivoted and gone out of business, that had pivoted and quietly reversed course, that had pivoted and merged with other firms — all of these were missing. The remaining twelve were not a sample of "startups that pivoted to remote." They were a sample of "startups that pivoted to remote and survived to 2022 in a publicly visible form."


This is *survivorship bias*: a particular kind of selection bias in which the missing units are systematically missing because they didn't survive some selection process. The mechanism is everywhere in popular analysis, and it produces persistently misleading conclusions about success strategies, investment returns, organizational behaviors, educational interventions, and many other topics. This chapter teaches you to recognize it.


## 18.1 The Defining Structure


### Definition: Survivorship Bias


**Survivorship bias** is a form of selection bias in which the sample includes only units that survived (or persisted through, or remained visible after) some selection process, and the missing units (those that didn't survive) are systematically different from the surviving units on the outcome of interest.


In plain language: survivorship bias is what happens when you only see the success stories, because the failure stories went away.


It's structurally a form of selection bias (Chapter 6) and shares features with MNAR missingness (Chapter 17). What distinguishes it: the missing units are missing through a specific mechanism (failure to survive some test) that itself correlates with the outcome being analyzed.


The mechanism typically operates as follows. A population is exposed to some condition or chooses some strategy. Over time, some units fail (close, exit, drop out, die, leave). The remaining units are the "survivors." Analysis of the survivors gives a biased picture of the original population: it under-represents failures and over-represents successes.


## 18.2 Three Worked Modern Examples


To make survivorship concrete, here are three modern examples in different domains. Each illustrates the structure with different specifics.


### 18.2.1 Post-2020 Startup Survival Rates


A venture-capital firm publishes data on startups in its portfolio: "Our portfolio companies have grown revenue 47% on average over the past three years." The firm uses the figure to attract new investors.


The 47% growth applies to the firm's current portfolio. Companies that the firm invested in three years ago and that subsequently failed or were written off are no longer in the portfolio. They're not counted in the "current portfolio" average. The 47% growth describes the survivors only.


A more honest summary: of the firms invested in three years ago, X% are still operating, and those operating ones grew Y% on average. The first number (X%) captures the survivor rate; the second (Y%) is the conditional growth among survivors. The product (X × Y) is more informative about the firm's overall return than Y alone.


In typical venture-capital portfolios, X is moderate (maybe 40-60% of early-stage investments survive to three years), and the survivor-only growth rate looks impressive while the overall portfolio return is much smaller or even negative. The 47% figure is real but selectively chosen.


This kind of selective reporting was widespread in venture-capital marketing materials during the 2020-2022 startup boom. Critics of the practice noted that any "current portfolio" performance figure is implicitly survivor-only.


### 18.2.2 Education-Program Completion Data


A workforce-development nonprofit reports that 78% of program participants placed in jobs within 12 months. The nonprofit uses the figure to demonstrate program effectiveness and to support continued funding.


The 78% applies to participants who completed the program. The participants who started but didn't complete (perhaps because they encountered difficulties, lost motivation, or had life circumstances change) are not counted. They didn't get to the placement metric.


A more honest summary: of all participants who started, X% completed the program, and of completers, 78% placed. The overall placement rate is then X × 0.78, which may be considerably lower than 78%.


If the program has 60% completion, the overall placement rate is 60% × 78% = 47%. Still respectable, but much less impressive than 78%.


The nonprofit's framing isn't lying. It's a true statement about completers. But the relevant question for funders is: of the people we serve, what fraction successfully placed? That's the overall rate, not the completer rate.


This issue is common in education and workforce-development reporting. Programs are typically incentivized to highlight completer success rates because they're impressive. Funding agencies are increasingly requiring overall (start-to-placement) reporting as well.


### 18.2.3 Pandemic-Era Longitudinal Cohorts


In 2020 and 2021, several research teams launched longitudinal cohort studies tracking participants' health outcomes through the pandemic. By 2023, the studies had substantial dropout — typically 25-40% of original enrollees.


The published findings sometimes characterized the dropouts. The dropouts were often older, had more pre-existing conditions, and had worse baseline health than the participants who stayed in the study. Some had died.


Analyses of "long COVID prevalence among study participants at 2 years" therefore reflect (i) the prevalence among those who remained in the study, and (ii) the differential dropout pattern. If participants with severe long COVID dropped out disproportionately (because their symptoms made participation harder), the published prevalence underestimates the true prevalence. If asymptomatic participants dropped out disproportionately (because they had no symptoms to track), the published prevalence overestimates. The direction depends on the specific mechanism.


Methodologically sophisticated analyses do sensitivity analyses to bound the bias. Most popular reports of long-COVID prevalence don't do this. The headline numbers are likely biased; the direction and magnitude depend on the dropout pattern.


The diagnostic lesson generalizes: any long-running cohort study has survivorship issues, and the magnitude grows with study duration and dropout rate.


## 18.3 Why Survivorship Bias Is Particularly Common in Popular Writing


Survivorship bias is everywhere in popular writing about success, because the very nature of writing tends to focus on visible cases.


Books about "the habits of highly successful people" interview only successful people (Chapter 6 introduced this category). The unsuccessful people who had the same habits are invisible.


Articles about "what disrupted industries did right" interview surviving disruptors. The disruptors who failed are forgotten.


Analyses of "investment strategies that worked" study strategies that produced visible returns. Strategies that lost money are absent.


The pattern is so pervasive that it's worth recognizing as a category. When you read a "lessons from X" article, ask first: would the article have looked the same if X had failed? If the answer is no, the article is doing survivorship-biased reasoning. The lessons may or may not be valid, but the evidence base for them is structurally biased.


A particularly common version: "We studied 50 successful CEOs and found that 92% of them have a morning routine." This sentence does not say that morning routines cause CEO success. It says that successful CEOs (selected on success) tend to have morning routines. Unsuccessful people with morning routines aren't in the sample. Without a comparison to unsuccessful people, no causal inference is possible. The "92% of successful CEOs" framing isn't false, but it's not evidence of the causal claim it invites.


## 18.4 The Hidden Comparison


A useful diagnostic: when reading any survivorship-prone analysis, ask what the hidden comparison group looks like.


If the article describes "what successful startups did," the hidden comparison is "what failed startups did." If failed startups did most of the same things as successful startups, the success-only patterns are not informative about success.


If the article describes "what works in our wellness program for completers," the hidden comparison is "what about non-completers" — do they show the same outcome rates with different lifestyle patterns?


If the article describes "happiness levels at 2 years among study participants," the hidden comparison is the original enrollees, including those who dropped out. The drop-outs' counterfactual happiness levels matter for the population claim.


In each case, the survivorship-biased analysis can be made more informative by gathering data on the missing units, even partially. Surveys of failed startups (when possible), follow-ups with non-completers, and tracking of cohort drop-outs are all methodologically more demanding but produce evidence that supports stronger claims.


### Common Misconception


A common student error: thinking that survivorship bias only matters for "obvious" cases like investment funds.


It matters everywhere. Survivorship bias operates in:


- Educational interventions (only studying completers)
- Workplace research (only studying current employees, not those who left)
- Health studies (only studying patients who returned for follow-up)
- Customer-satisfaction surveys (only studying current customers)
- Product reviews (only studying users who didn't return the product)
- Real-estate analyses (only studying homes that sold, not those that didn't)
- Music/entertainment industries (only studying hits, not failures)


In each case, the missing units are systematically different from the surviving ones, and analyses of survivors give biased pictures.


The reason for the bias's invisibility: the missing units are, by definition, not in the dataset. The analyst doesn't see them. They have to be inferred or hypothesized. This requires the diagnostic discipline of asking "what's missing" before "what's there."


A useful corrective: when you read an analysis, ask "who's not in this dataset, and why?" The answer often reveals survivorship bias that wasn't otherwise visible.


## 18.5 Received Reading vs. Diagnosed Reading


A business article: "Companies that adopt agile project-management methodologies report 35% faster delivery times."


Received reading: Agile methodologies cause faster delivery.


Diagnosed reading: The 35% gap is based on companies that adopted agile AND reported their experience. The diagnosis requires asking:


1. *Which companies adopted agile?* They're a self-selected subset of all companies.


2. *Which of those reported?* Likely those who feel their adoption was successful. Companies that adopted, didn't succeed, and quietly returned to other methodologies are not in the reported data.


3. *Which of those that reported still use agile?* Companies that adopted, succeeded initially, and then abandoned the methodology are also not in the "currently agile" reporting.


4. *What's the survival rate?* If 30% of companies that adopted agile abandoned it within 18 months, the 35% delivery improvement applies to the 70% that stayed.


5. *What about the 30% that abandoned?* Their delivery times probably weren't faster (otherwise they'd have stayed). Including them would lower the overall figure considerably.


A defensible recasting: "Among companies that adopted agile and are still using it, delivery times are reportedly 35% faster than before adoption. The 30% of companies that adopted but subsequently abandoned agile presumably experienced different outcomes; their delivery times are not included in this estimate. The agile methodology's overall effect across all adopting companies is plausibly smaller than the 35% figure."


The diagnostic discipline makes the claim more honest by surfacing the survivor-only nature of the reporting.


## 18.6 A Pattern That Recurs in Reporting


In the years after the pandemic, multiple think-pieces and reports examined its long-term effects on workforce productivity. Many studies showed strong correlations between remote-work adoption and various outcomes — productivity gains, employee satisfaction, retention, cost savings.


A methodological postmortem (well-documented in the workforce-research literature) raised questions about survivorship bias in these reports. Specifically:


1. *Surveys of companies that adopted remote work* covered companies that survived the pandemic and remained as identifiable employers. Companies that adopted remote work and went out of business were absent.


2. *Surveys of remote employees* covered employees who remained employed. Employees who lost jobs (perhaps because their remote-work arrangements didn't work for their roles) were absent.


3. *Analyses of "remote work productivity"* drew on data from employees who were still in their original roles and companies. Employees who left, were laid off, or changed roles were absent.


The cumulative effect: reports of "remote work works" reflected the survivorship of the arrangements that worked. The arrangements that didn't work are systematically under-represented.


This doesn't necessarily mean remote work didn't work in aggregate. It means the published findings overstate the effect. The actual effect across all who tried remote work is plausibly smaller, with some adoptions producing failures that the data doesn't capture.


The diagnostic lesson generalizes: in any analysis of an organizational practice's effects, ask who's missing because the practice failed for them. The missing tail is often the most informative part of the story.


## 18.7 Adding to the Diagnostic Card


> **Card #18 (Ch 18).** Whose data didn't make it into this dataset, and why? Are the missing units missing because of failure to survive some selection process? If so, the dataset is survivor-biased, and conclusions about the original population are biased toward survival.


This closes Layer IV at 18 entries. Layer V (chapters 19–22) adds four more, bringing the Card to its final count of 22.


## 18.8 Exercises


### Concept Check


**Q1.** Identify the survivorship bias in each scenario.


(a) A book titled "What the Top 100 Investors Do Differently" interviews 100 currently-billionaire investors about their strategies.


(b) A workplace satisfaction survey is sent to current employees of a company.


(c) An analysis of mutual-fund performance averages the returns of all funds currently listed on an investment website.


(d) A study of long COVID at 18 months follows up with participants who responded to a 6-month survey.


Hint
For each, ask: which units are absent because they didn't "survive" the relevant selection?


**Answer:**


(a) Investors who tried similar strategies and lost their money are absent (they're no longer billionaires; they're no longer in the sample). The "what the top 100 do differently" framing studies survivor strategies, not strategies that work in general.


(b) Former employees who quit or were fired are absent. Their dissatisfaction (if it caused them to leave) is not in the data. The survey overestimates satisfaction.


(c) Funds that closed or were discontinued are absent from "currently listed" funds. The averages are computed from survivors. Failed funds (with poor returns that caused their closure) are systematically excluded.


(d) Participants who didn't respond to the 6-month survey are absent at 18 months. If long COVID severity affected response rates (severely affected participants dropped out), the 18-month prevalence is biased.


**Q2.** Why is "survivorship bias" particularly common in popular books about success?


Hint
The market wants stories about success, not failure.


**Answer:** Books about success are commercially successful when they tell readers what successful people did. Readers want to emulate success, not failure. So the natural format is "what successful people do."


This format inherently selects on success. The sample is "people who succeeded" (winners of some selection process), and the analysis identifies features common among them.


The fundamental problem: the same features may be common among failures too. A book that interviewed both successful and failed people would find that many features (work hard, focus, network, take risks) are common among both groups. The features that genuinely distinguish success from failure are often subtler, more variable, or partly attributable to luck.


A book that honestly reports "most things we identify as causes of success are equally common in failures" would not sell as well. So the market pressure pushes books toward survivor-only analyses, and the implicit causal claims are unsupported.


For a careful reader: the diagnostic discipline is to ask, when reading such a book, "did this book interview anyone who failed at this?" If not, the lessons are survivor-only.


**Q3.** When does sample size protect against survivorship bias, and when doesn't it?


Hint
Survivorship is a bias mechanism, not a variability mechanism.


**Answer:** Sample size doesn't protect against survivorship bias. Survivorship is a structural bias mechanism (Chapter 2): the missing units are systematically different from the surviving ones on the outcome.


A larger sample of survivors is just a more precise picture of the survivor population. Failed units remain absent, and their absence biases the estimate.


The cure for survivorship is not more data of the same kind but data on the failed units. Surveys of former employees, follow-ups with study drop-outs, analyses including failed firms — these are the methodological responses.


### Application Problems


**Q1.** A nonprofit publishes data showing that 87% of program graduates report successful job placement within 12 months. The nonprofit has been operating for 8 years with a steady graduation rate of around 200 participants per year.


(a) Identify the survivorship bias in this reporting.


(b) What's the most plausible direction of the bias?


(c) Sketch a more honest reporting standard.


Hint
The 87% is among graduates. What about non-graduates?


**Answer:**


(a) The 87% applies to graduates. The reporting omits two groups: (i) participants who started the program but did not graduate (perhaps because they encountered difficulties, the program wasn't a fit, or life circumstances intervened); (ii) participants who graduated but did not engage with follow-up surveys (perhaps because they hadn't placed and felt ashamed).


(b) The bias is upward: the 87% likely overstates the true placement rate among all who started the program. Non-graduates have presumably lower placement rates (they didn't complete a program that's supposed to help them place). Non-respondents to follow-up may be disproportionately those who didn't place. Both adjustments push the overall figure down.


(c) A more honest reporting standard:


- Among all who started the program in year X, percentage who completed within 12 months.
- Among those who completed, percentage who placed within 6 months of completion.
- Overall: among all who started, percentage who placed within 18 months.


The overall figure captures the program's effect on the population that engaged with it. The completer-only and graduate-only figures characterize the success conditional on success at the earlier stage, but they don't substitute for the overall measure.


A typical comparison: the nonprofit might report 87% placement among graduates; the more honest figure might be 87% × 65% (completion rate) = 57% placement among all who started. The 57% is still meaningful (and is real evidence of value), but the 87% framing oversells.


**Q2.** An investment-research firm publishes 10-year average returns for "actively managed equity mutual funds": 8.4%. The figure is computed from funds currently available in the market.


(a) Identify the survivorship bias.


(b) Estimate the direction and rough magnitude of the bias.


(c) How would a more honest analysis estimate the actual 10-year returns of all actively-managed funds, including those that no longer exist?


Hint
Funds with very poor returns tend to close. Funds with very good returns persist.


**Answer:**


(a) The 8.4% is computed from funds currently available. Funds that performed very poorly over the 10-year period have been discontinued, merged into other funds, or closed entirely. They are not in the "currently available" set, so their (presumably poor) returns are not in the average.


(b) The bias is upward. Failed funds had worse returns than surviving funds (they failed for a reason). Excluding them inflates the average.


Magnitude: industry estimates from research firms that have tracked fund closures over time suggest survivorship bias adds about 1-2 percentage points per year to active-fund return averages. So the 8.4% figure may overstate the true average across all funds (including discontinued ones) by 1-2 percentage points; the true average across all funds may be 6.4 to 7.4%.


Over a 10-year compounding period, the difference is substantial: 8.4% compounded for 10 years gives 124% return; 6.5% compounded for 10 years gives 88% return. The investor expecting 124% return based on the survivor-biased figure would be disappointed.


(c) A more honest analysis: identify all funds that existed at the start of the 10-year period, including ones that no longer exist. Reconstruct their returns. Include them in the average. This requires databases that track fund closures, which exist (CRSP, Morningstar's complete-fund-history dataset) but are less commonly used in marketing materials.


The result is a less favorable average, which is one reason it's less commonly publicized. But it's more useful for an investor making decisions about future allocations.


### Think Deeper


**Q1.** Why is survivorship bias particularly difficult to detect in business analytics?


**Discussion:** Several mechanisms make it hard to spot.


First, business databases primarily track current entities. Customers who churned, employees who left, products that were discontinued, suppliers that went out of business — these are often pruned from current databases. The analyst working with the current database doesn't see them.


Second, business analyses typically focus on "what works" rather than "what failed." A market analysis might examine "successful product launches" rather than "all product launches." The framing inherently selects on success.


Third, business reporting is incentivized toward favorable framing. Internal reports favor showing the business in a good light; marketing reports favor attracting customers or investors. Survivor-only analyses fit these incentives.


Fourth, the "missing failures" are often deliberately suppressed. Companies don't publicize their failed initiatives. Suppliers that went bankrupt are removed from preferred-vendor lists. Failed products are end-of-life'd. The structural pattern is to remove failures from current view.


Methodological responses: include historical data on failures, track entities through their lifecycles (not just at current points), benchmark analyses against industry-wide data including failed entities. These practices are increasingly applied in serious financial and strategic analysis but are uncommon in popular business writing.


For a reader: when reading any business analysis, ask "what about the failures? what happened to entities that didn't succeed at this?" The answer is usually "they're not in this dataset," which surfaces the survivor-only bias.


A useful default: be skeptical of "what works" articles in business publications. The structural pressure toward survivor-only analyses is strong, and the lessons drawn from successful cases may not apply because they ignore the failures.


**Q2.** Some critics argue that all observational data has implicit survivorship issues, making clean inference impossible. Discuss the merit of this position.


**Discussion:** The position has substantial merit but is sometimes overstated.


The merit: most observational datasets do have some survivorship issues. People die before being measured. Firms go out of business. Studies have dropout. Records are lost. The "complete" dataset rarely captures everyone or everything we'd ideally want to measure.


The overstatement: not all observational data is equally affected. Some datasets are designed to minimize survivorship (administrative records like Census, tax data, social security records cover essentially everyone in the relevant population). Others are heavily affected (volunteer cohorts, survey panels, customer databases). The methodological discipline is to assess the survivorship risk for each dataset, not to dismiss observational data wholesale.


A reasonable position: observational data has more survivorship issues than randomized experiments (which can recruit and follow participants more comprehensively). The bias is often correctable through extra effort (tracking down dropouts, modeling missingness, using sensitivity analyses). The bias is not always large; for many questions, the survivor data is informative even if not perfectly representative.


The cleanest stance: use observational data with awareness of its limitations. For high-stakes causal claims, supplement with randomized data. For descriptive estimates of populations, use the data while acknowledging survivorship uncertainty. Refuse to make claims that aren't supported by the data after honest survivorship adjustment.


The diagnostic discipline is to ask, for each analysis: "what's the survivorship pattern, how large is it, and what residual bias does it introduce in this estimate?" Often the bias is modest and the analysis is still useful. Sometimes the bias is large and the analysis is misleading. The discipline is to know which case applies.


For an AP Statistics reader: survivorship is one of many bias mechanisms. It's particularly common in observational data and in popular analyses. The diagnostic discipline applied throughout this book — Identify what's missing, assess why, characterize the bias — applies directly to survivorship and is the most useful response.


## Chapter Summary


This chapter closed Layer IV by treating survivorship bias as a specific high-frequency form of selection bias. We worked through three modern domains (startup performance, education-program completion, longitudinal cohort attrition) where the mechanism produces systematic bias. We saw that the bias usually inflates apparent effects on positive outcomes (and deflates negative effects), because the missing units are missing through failure to survive.


We added Card #18 to the Diagnostic Card: ask whose data didn't make it into the dataset, and assess whether the missing units are missing because of failure to survive a selection process.


With Card #18, the Diagnostic Card now has 18 entries. Chapters 19 through 22 will add four more entries and apply the growing Card to specific modern domains where biases compound.


The cumulative lesson of Layer IV: the data itself is often biased by how it was measured (Chapter 15), worded (Chapter 16), or what's absent from it (Chapter 17 and 18). These biases operate independently of sampling bias and confounding, and each requires its own diagnostic care.


Layer V (Chapters 19 through 22) takes up the modern deceptions. Chapter 19 frames algorithmic bias as upstream data choices. Chapter 20 takes up p-hacking and publication bias. Chapter 21 examines social-media and big-data studies where multiple mechanisms compound. Chapter 22 closes the book with AI training data as a sampling problem, applying the Diagnostic Card vocabulary (with full treatment of the cards most AI-distinctive and explicit callback to Ch 21 §21.6 for the rest).


---

© Socratopia — socratopia.app← PreviousMissing-Not-at-Random — The Most Dangerous Missing Data PatternNext →Algorithmic Bias as Upstream Data Choice•*Next time you read that agile companies deliver thirty-five percent faster than peers, want to ask together where exactly the non-reporting companies went? Card #18 closes Layer IV at eighteen entries now.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 19: Algorithmic Bias as Upstream Data Choice


A large hiring platform deploys a resume-screening algorithm in 2022 to help its corporate clients efficiently identify promising candidates. The algorithm is trained on data from past hiring decisions: which candidates were eventually hired and succeeded in their roles. The model learns to predict hireability from features in the resume.


After deployment, an audit reveals that the algorithm rates resumes from female candidates lower than equivalent resumes from male candidates. The disparity is substantial: a roughly 15% lower predicted hireability for women, holding observed qualifications fixed.


Public discussion frames the finding as "the AI is biased." Some commentators argue the algorithm should be patched to correct the disparity. Others argue the algorithm is correctly learning from the data and the disparity reflects underlying social patterns. The framing of the debate often misses the structural issue: the algorithm is faithfully reproducing the patterns in the data it was trained on, and the data reflects past hiring decisions that themselves embedded systematic disparities.


The algorithm is not "biased" in the sense of having added something to the data. It is faithfully transmitting bias that was already there. The intervention point is upstream of the algorithm: in how the data was created, what variables were measured, and which outcomes the algorithm is being trained to predict.


This chapter takes algorithmic bias seriously as a statistics problem. The framing is: algorithmic outputs reflect their training data. The training data was collected and labeled by human and institutional processes. Those processes have their own sampling, measurement, and selection biases. The algorithm's "bias" is downstream of the data's bias. The diagnostic frame is sampling and selection — exactly the frame we've been building throughout the book.


## 19.1 The Statistics Frame


When an algorithm makes predictions, decisions, or classifications, it's doing a particular statistical task: estimating a relationship between features (inputs) and outcomes (labels), then applying the estimated relationship to new data. The performance and the fairness of the algorithm depend on three upstream choices.


### 19.1.1 Who Is in the Training Data?


The training data is a sample. Which units are included determines the population to which the algorithm's learned patterns apply.


Examples:


- A medical-imaging algorithm trained on data from one hospital's patient population may not generalize to other hospitals. The training population may differ from the deployment population on demographics, disease severity, or imaging-equipment characteristics.


- A facial-recognition algorithm trained on a dataset of mostly white-male faces may have higher error rates on female and non-white faces. The training data's composition determines what the algorithm learned to recognize.


- A loan-approval algorithm trained on historical loan applicants may miss patterns characteristic of populations who were systematically excluded from past lending.


The diagnostic question: what's the training data's frame, and how does it compare to the deployment population? This is exactly the sampling-frame question of Chapter 1 and Chapter 8.


### 19.1.2 How Were the Outcomes Labeled?


The training data includes outcome labels (whether each loan was repaid, whether each patient was readmitted, whether each candidate was hired). The labels come from a labeling process — usually historical human decisions or recorded outcomes.


The labels can carry biases:


- *Selection on the outcome*: training data may only include cases where the outcome was recorded. Loans only have repayment outcomes if the loan was made. Hiring only has performance outcomes if the candidate was hired. These selection effects bias what the algorithm can learn.


- *Subjective labeling*: when labels reflect human judgment (was this employee a high performer?), they embed the labeler's biases. The algorithm learns to predict the biased labels, not the underlying construct.


- *Proxy labels*: when the true outcome is hard to measure, proxies are used. Arrest as a proxy for crime; readmission as a proxy for poor outcome; click as a proxy for interest. The proxy reflects the upstream measurement (Chapter 15) and its biases.


The diagnostic question: how were the labels generated, and what biases are in the labeling process?


### 19.1.3 What Variables (Features) Were Used?


The algorithm uses input variables (features) to make predictions. The feature set is chosen by the designer. Features that are missing from the training data cannot be learned; features that are present (but proxies for sensitive attributes) can encode bias.


Examples:


- A salary-recommendation algorithm that uses past salary as a feature will perpetuate gender and racial pay gaps embedded in historical salaries, even if "gender" and "race" are not features.


- A hiring algorithm that uses zip code as a feature will encode racial residential segregation, even if "race" is excluded.


- A risk-prediction algorithm that omits health-related features can miss disparities driven by health (and vice versa).


The diagnostic question: what features were used, and which of them are proxies for sensitive attributes that the algorithm shouldn't be using?


## 19.2 The Three Upstream Entry Points for Bias


The above three considerations (representation, labels, features) define the three upstream entry points for bias. Each can be evaluated separately.


### 19.2.1 Representation Bias


If the training data under-represents a subgroup, the algorithm has less information to learn that subgroup's patterns. Predictions on that subgroup will typically be less accurate.


The mechanism is direct: the algorithm's training procedure typically aims to minimize prediction error on the training data. If a subgroup is 5% of the training data but 30% of the deployment population, the optimization weights the dominant subgroup's patterns more heavily. The algorithm fits the dominant pattern better; the under-represented pattern's predictions are noisier or systematically wrong.


A canonical example: facial-recognition algorithms trained on disproportionately white-male faces show higher error rates on female and non-white faces. The training-set composition produces the disparity.


Remediation: balance the training set, or use re-weighting at training time to compensate for representation imbalances.


### 19.2.2 Label Bias


If the labels in the training data reflect biased decisions or biased measurement, the algorithm learns the biases.


A historical hiring algorithm trained on past hires faithfully learns the bias patterns of past hiring committees. The algorithm doesn't add bias; it transmits it.


A health-risk algorithm trained on hospital records may use "patient cost" as a proxy for "patient health need." Cost reflects both health and access to care; populations with worse access to care have lower observed costs even when their health needs are similar. The algorithm trained on cost-as-proxy-for-need systematically under-predicts need in low-access populations.


The mechanism: the algorithm is learning to predict what the data says; the data says something biased; the algorithm faithfully transmits the bias.


Remediation: re-label with less biased outcomes; use multiple labels and adjust for biased components; use synthetic counterfactual labels for evaluation. None fully eliminates the bias.


### 19.2.3 Feature Bias


Even with balanced representation and unbiased labels, the choice of features can encode bias through proxies. A model that includes "zip code" as a feature in a hiring algorithm in the U.S. context will pick up residential racial segregation, even without an explicit "race" feature.


A model that includes "years of employment" as a feature may disadvantage candidates whose careers were interrupted (for caretaking, illness, or other reasons). The interruption is correlated with demographic patterns.


The mechanism: features serve as proxies for sensitive attributes when those attributes correlate with the feature in the population.


Remediation: examine each feature for its proxy relationships; remove or transform features that primarily serve as proxies. This is genuinely difficult because almost any feature can be a proxy for something; the question is how strongly.


## 19.3 Why "Just Removing the Sensitive Attribute" Doesn't Work


A naive approach to algorithmic bias: remove "gender" and "race" from the feature set, train on what's left. The algorithm then doesn't know about gender or race, so it can't discriminate, right?


Wrong. The remaining features often serve as proxies for the removed attributes. Zip code proxies for race in the U.S. Career length proxies for gender (women have more career interruptions on average for caretaking). Educational institution proxies for socioeconomic background, which proxies for race. The algorithm uses the proxies; the disparate outcomes appear despite the explicit removal.


This was the finding of much algorithmic-fairness research throughout the 2010s and into the 2020s. Removing sensitive attributes is a necessary but not sufficient step. Auditing the algorithm's outputs across groups, evaluating proxy variables, and adjusting the training procedure are also needed.


For diagnostic purposes: when an organization claims its algorithm "doesn't use sensitive attributes," the appropriate response is to ask about proxies and about output-level audits. The absence of the attribute doesn't ensure the absence of the bias.


## 19.4 The Sampling Frame for Algorithm Training


Throughout this book we've emphasized that data is a sample. The same applies to algorithm-training data. The training data is sampled from some universe of possible data, by some mechanism, and the mechanism determines what the algorithm can learn.


Common sampling-frame issues for training data:


- *Convenience sampling*: data from one hospital, one platform, one period, one geography. The algorithm's learned patterns may not generalize.


- *Selection on the outcome*: data only includes cases where the outcome was recorded. Loans only have repayment data if the loan was made; the loan-approval algorithm's training data is conditional on past loan-approval decisions.


- *Self-selection by users*: data from app users or platform users reflects who chose to use the platform; users differ from non-users.


- *Survivorship*: data is from entities that survived; failed entities are absent.


Each issue maps directly onto a chapter of this book. Algorithm-training data has all the same sampling-frame issues as any other dataset, and the diagnostic vocabulary is the one we built in Layer II.


### Common Misconception


A common student error: thinking "algorithmic bias" is a separate problem from "data bias."


It's the same problem at a different stage. The algorithm faithfully transmits the data's biases. The intervention point for fixing algorithmic bias is the data — specifically, the upstream choices about whose data, how labeled, with which features.


A useful slogan: there is no such thing as a biased algorithm. There are only algorithms that have learned the bias in their training data. The framing of "biased AI" can obscure the structural source.


This framing has implications for remediation. If "the algorithm is biased," the fix might be to constrain the algorithm's outputs. If "the data is biased," the fix is upstream: change the data, or change what the algorithm is being trained to predict.


A second misconception: thinking that more data automatically reduces algorithmic bias. This is the Chapter 2 §2.3 slogan applied to algorithmic training — more data drawn by the same selection mechanism, with the same labeling process, just gives the model a tighter estimate of the biased patterns. The cure is better data: more representative samples, less biased labels, fewer proxy features.


## 19.5 Received Reading vs. Diagnosed Reading


A press release: "We launched our AI hiring tool that achieves 92% prediction accuracy for which candidates will be high performers."


Received reading: The AI accurately picks the best candidates.


Diagnosed reading: The 92% applies to predicting "high performer" labels in the training data. The diagnosis requires:


1. *Whose data was the AI trained on?* Past employees of the company. This is a non-random sample of candidates (only past hires) and may not represent future candidates.


2. *How was "high performer" labeled?* By past performance evaluations, which are subjective ratings by past managers. These ratings have their own biases (women rated lower than men on the same performance; underrepresented minorities receiving harsher reviews).


3. *Is the 92% accuracy a real measure of the AI's ability to identify good candidates?* It's a measure of the AI's ability to predict the (biased) labels. If the labels are biased, the AI is biased.


4. *What does deployment look like?* The AI is applied to new candidates from a (presumably broader) population. Performance may differ in deployment.


A defensible recasting: "Our AI tool predicts 92% of the historical performance ratings of past hires from their pre-hire information. Whether this generalizes to identifying good candidates from new applicants depends on whether past performance ratings were unbiased and whether the candidate pool is similar to past hires. We acknowledge that historical hiring and performance evaluation may have embedded biases, and we have audited the tool's outputs across demographic groups to monitor for disparate impact."


The diagnostic discipline makes the algorithm's claims more honest by surfacing the training-data dependencies.


## 19.6 Where This Issue Showed Up Recently


In recent years, multiple algorithmic decision systems have become the subject of public debate around their fairness:


1. *AI-powered recruitment tools* were audited in several large corporate contexts and found to systematically disadvantage women, racial minorities, and older candidates. In each case, the disparate outcomes traced to upstream biases in the training data — past hiring decisions, past performance evaluations, or features that correlated with sensitive attributes.


2. *Healthcare cost-prediction algorithms* used by health systems to prioritize patient outreach were found to under-prioritize Black patients. The algorithms used "patient cost" as a proxy for "patient need." Cost reflects both need and access to care; Black patients with similar needs had lower observed costs because of lower healthcare access. The algorithm faithfully transmitted this disparity. (The canonical published analysis of this pattern is Obermeyer, Powers, Vogeli, and Mullainathan, "Dissecting racial bias in an algorithm used to manage the health of populations," *Science* 366:447–453, 2019. The paper is often cited as the cleanest demonstration that "the algorithm is biased" is, structurally, "the label-generating process is biased.")


3. *Predictive policing algorithms* used arrest history to predict future crime risk. Arrest history reflects past policing patterns, which themselves reflect demographic and geographic biases. Algorithms trained on arrest data systematically under-served some communities and over-served others.


4. *Credit-scoring algorithms* used by financial institutions for loan decisions were found to systematically disadvantage applicants from certain demographic groups, with the disparity traceable to features that correlated with historical lending discrimination.


In each case, the algorithmic disparity could be traced to upstream choices in how the training data was sampled, labeled, or featurized. Patching the algorithm's outputs at the deployment stage often missed the structural source.


The methodological response, increasingly common in the algorithmic-fairness literature, is to audit each stage: representation in training data, label quality, feature relationships, and output-level disparities. Each stage requires its own diagnostic and remediation. No single fix is sufficient.


For an AP Statistics reader: the takeaway is that algorithmic bias is a particular high-stakes case of the upstream-data-quality issues we've been discussing throughout the book. The diagnostic vocabulary applies directly.


## 19.7 Adding to the Diagnostic Card


> **Card #19 (Ch 19).** Where did the training or input data come from? What selection mechanism produced the training sample, how were the labels generated, and which features serve as proxies for sensitive attributes? Algorithmic outputs reflect upstream data choices; the diagnostic intervention is at the data stage.


This is the algorithmic-decision-specific version of Card #1 (population and sample). It's also the central question for evaluating any deployed predictive or decision-making system.


## 19.8 Exercises


### Concept Check


**Q1.** For each algorithmic system, identify the most likely upstream entry point for bias (representation, labels, features, or multiple).


(a) A facial-recognition system that performs worse on women than men.


(b) A salary-recommendation tool that uses past salaries as a feature.


(c) A medical-image diagnosis algorithm trained on data from one teaching hospital.


(d) A college-admission algorithm that uses high-school GPA, SAT score, and zip code.


Hint
Each system has a different upstream source of bias.


**Answer:**


(a) Representation bias. The training set likely underrepresents women (or specific demographic subgroups of women).


(b) Label bias and feature bias. Past salaries embed historical pay disparities; using them as features perpetuates the disparities.


(c) Representation bias. The single hospital's patient population may differ from the deployment population.


(d) Feature bias. Zip code is a proxy for race and socioeconomic background in the U.S. context. Even without explicit "race" or "income" features, the algorithm picks up correlations.


**Q2.** Why doesn't removing sensitive attributes from an algorithm's features automatically eliminate bias?


Hint
Other features serve as proxies.


**Answer:** Because other features serve as proxies for the removed attributes. Zip code proxies for race. Career length proxies for gender. Educational institution proxies for socioeconomic background. Even without explicit "race" or "gender" features, the algorithm uses the proxies and produces disparate outcomes for the corresponding groups.


Removing sensitive attributes is necessary but not sufficient. Additionally needed: auditing for proxy variables, evaluating output-level disparities, and possibly using techniques (e.g., adversarial training, fairness constraints) that explicitly aim to avoid disparate impacts.


**Q3.** Why is "more data" generally not the right remediation for algorithmic bias?


Hint
What matters is the kind of data, not the amount.


**Answer:** More data of the same kind has the same biases. If the training data underrepresents a subgroup, doubling the dataset (with the same sampling process) still underrepresents the subgroup. If the labels are biased, more labels with the same biases just give the algorithm more biased examples. If features serve as proxies for sensitive attributes, more data with the same features still encodes the same proxies.


The cure for algorithmic bias is not more data but better data: more representative samples, less biased labels, fewer proxy variables, and possibly additional techniques to ensure the algorithm's outputs are not disparate across protected groups.


This is the same point as Chapter 2 (size doesn't fix bias) applied to a new setting.


### Application Problems


**Q1.** A health system deploys an AI tool to predict patient readmission risk. The tool is trained on five years of hospital data: which patients were readmitted within 30 days of discharge. The tool predicts a 35% lower readmission risk for patients from certain demographic groups.


(a) Identify three plausible sources of upstream bias in the training data.


(b) Why might the tool under-predict readmission for certain demographic groups?


(c) Sketch what a more responsible deployment process would look like, including audits and adjustments.


Hint
Think about how patients got into the data and how outcomes were recorded.


**Answer:**


(a) Three plausible sources:


- *Representation bias*: the hospital's patient population may underrepresent certain demographic groups, so the algorithm has less data on patterns specific to them.
- *Label bias*: "readmission" reflects hospital follow-up; patients who went to other hospitals after discharge may not be captured. If certain demographic groups had different post-discharge healthcare patterns, the labels are biased.
- *Feature bias*: features like "zip code" or "prior healthcare utilization" may be proxies for socioeconomic factors that correlate with readmission patterns.


(b) The 35% lower readmission prediction may reflect:


- Lower historical readmission *at this hospital* for certain groups, because they were readmitted to other facilities instead.
- Lower historical readmission because of less hospital access (and earlier death or different care patterns).
- Lower historical readmission because of less likely admission in the first place (selection on entry).


The 35% lower prediction is not necessarily evidence of better health in the predicted group; it may reflect biased data about their health.


(c) A more responsible deployment: audit the tool's predictions across demographic groups for disparities; compare predicted vs. actual readmissions in deployment to check calibration; investigate whether disparities reflect true risk differences or measurement biases; involve clinicians in determining how predictions should be used; consider whether the tool should be retrained on adjusted labels or de-prioritize features that encode biased proxies; monitor outcomes after deployment to detect emergent disparities.


The clean position: the AI tool is informative but not authoritative. Its predictions should be combined with clinical judgment, with awareness that the predictions may reflect upstream data biases as much as actual risk.


**Q2.** A large municipality wants to use predictive analytics to allocate police patrols. The system is to be trained on five years of crime-report data and to predict crime risk by neighborhood and time period.


(a) Identify the upstream biases in arrest-and-crime-report data.


(b) Discuss how those biases could affect the algorithm's predictions.


(c) What audits and adjustments would a responsible deployment require?


Hint
What's the difference between actual crime and recorded crime?


**Answer:**


(a) Upstream biases:


- *Reporting differential*: crimes occur but are not all reported. Different demographics, neighborhoods, and crime types have different reporting rates.
- *Detection differential*: crimes that are detected reflect policing patterns. Heavily-patrolled neighborhoods have more detected crime; less-patrolled neighborhoods have less detected crime. The detection reflects deployment, not crime.
- *Arrest differential*: arrests reflect not just commission of crime but interaction with police. Bias in policing produces bias in arrest data.
- *Selection on the outcome*: the data only includes incidents recorded by police. Unrecorded incidents are invisible.


The combination: "crime data" in police records reflects (i) some actual crime, (ii) reporting patterns, (iii) policing patterns, (iv) arrest decisions. It is not a clean measurement of crime; it is a measurement of police-system outputs.


(b) An algorithm trained on this data will predict where police-system outputs are likely. If the system has historically over-policed certain neighborhoods, the algorithm predicts more crime there. This becomes self-reinforcing: more predicted crime leads to more deployment, leads to more recorded incidents, leads to more predicted crime.


The algorithm is faithfully learning the patterns in the data. The data reflects policing patterns, not just crime patterns. The algorithm's predictions are therefore predictions of where the police-system will record incidents, not predictions of where crime will occur.


(c) Responsible deployment: explicit acknowledgment that the predictions reflect police-system patterns; evaluation against alternative measures of crime (victimization surveys, hospital records of injuries, household surveys); community input on whether predictions reflect community experience of crime; output-level audits for disparate impact; consideration of whether the algorithm should be used at all, or whether the underlying data is too biased to support its intended use.


A clean position: predictive policing based on arrest and incident data has structural biases that may be too large to remediate. Some methodological literature concludes that the tool should not be deployed for resource allocation decisions until the underlying data is improved. Others suggest deployment with safeguards. The methodological debate is unsettled, but the structural source of the bias is clear.


### Think Deeper


**Q1.** Some advocates argue that algorithmic decision-making is more objective than human decision-making, even when the algorithm exhibits disparate outcomes. Critique this position.


**Discussion:** The position has surface appeal but is structurally misleading.


The surface appeal: algorithms apply the same procedure to every input. They don't have fatigue, mood swings, or conscious prejudice. They follow rules consistently.


The structural problem: algorithms are trained on data that reflects past human decisions. If human decisions were biased, the algorithm's training data is biased, and the algorithm faithfully transmits the bias. Replacing a biased human with an algorithm trained on biased human decisions doesn't reduce bias; it makes it more consistent and harder to challenge.


A subtler point: algorithms encode their training-data biases at scale. A biased human decision-maker affects the small set of decisions they make. A biased algorithm affects every decision the system processes. The scale of impact is larger.


A counterargument: algorithms are at least transparent about their criteria (the features they use). Biased human decisions are opaque. So algorithmic decisions might be easier to audit.


This is partly true: algorithmic decisions can be audited systematically (e.g., comparing predictions across demographic groups). Human decisions can also be audited but with more methodological difficulty.


A clean position: algorithms are not inherently more or less objective than humans. They make different kinds of decisions, with different patterns of bias and different remediation possibilities. The question is not "algorithm or human" but "what decision-making process produces the best outcomes" — and the answer depends on the specific context, the data available, and the goals of the decision.


A practical middle position: combine algorithm-assisted decision-making with human oversight. The algorithm provides a baseline prediction; the human can review and override when context warrants. This combines the algorithm's consistency with the human's judgment. The combination requires that both the algorithm and the human be trained to recognize the biases each contributes.


**Q2.** A common defense of algorithmic systems is that they "merely report the data." Critique this defense.


**Discussion:** The defense has a kernel of truth but is misleading as a complete answer.


The truth: algorithms don't have agendas or motivations. They estimate statistical relationships from data and apply them. In this sense, they are "merely reporting the data."


The misleading part: the data itself is a product of decisions about whose data to collect, how to label it, and which features to use. Each decision has implications for what the algorithm can learn and what biases it transmits. The data is not a neutral starting point; it's the result of upstream choices that determine the algorithm's behavior.


Saying "the algorithm just reports the data" is like saying "the survey just reports what people said" — true but evasive. The survey's question wording, sampling, and response process determined what people said. The algorithm's training data composition, labeling process, and feature set determined what relationships it learned.


A clean position: algorithmic decision-makers are responsible for the choices about training data, labels, and features, just as researchers are responsible for the choices about survey design. The choice "to deploy an algorithm trained on biased historical data" is a choice, with its own ethical weight.


A practical implication: algorithmic-decision systems should be evaluated on their outputs, not just on their internal logic. If the system produces disparate outcomes, the question is not "did the algorithm follow its training" but "are the disparate outcomes acceptable, given the system's purpose and context, and what can be done to mitigate them?"


For an AP Statistics reader: the takeaway is that algorithmic bias is a downstream consequence of upstream data choices, and the diagnostic vocabulary we've been building (sample, frame, bias, missing data) applies directly. Algorithmic systems are statistical systems; their evaluation requires statistical thinking.


## Chapter Summary


This chapter framed algorithmic bias as a downstream consequence of upstream data choices. We identified three entry points for bias (representation in training data, labels, features) and saw that removing sensitive attributes alone doesn't eliminate bias because proxies remain.


We connected algorithmic bias directly to the sampling-frame issues of Layer II and the measurement issues of Layer IV. The training data is a sample, with all the same sampling-frame considerations as any survey. The labels are measurements, with all the same reliability and validity considerations. The features can be proxies for sensitive attributes, which is a kind of measurement-error issue.


We added Card #19 to the Diagnostic Card: identify the training data's source, the labeling process, and the feature set; ask whether each is biased and how the bias affects predictions.


Chapter 20 takes up p-hacking and publication bias as the systematic biases in published research literature itself: the analyses get selected on significance, and the published literature over-represents significant findings, producing a biased picture of the underlying evidence.


The cumulative lesson of Layer V so far: modern data-driven systems (algorithms in this chapter, published research in the next, social-media data in chapter 21, AI training data in chapter 22) compound the same biases we've been studying throughout the book. The diagnostic vocabulary applies directly. The Diagnostic Card with its 19 questions covers the upstream sources of these biases.


---

© Socratopia — socratopia.app← PreviousSurvivorship Bias — When the Dataset Is Only the SurvivorsNext →P-Hacking and Publication Bias•*Next time you hear our hiring AI is ninety-two percent accurate, want to trace the three upstream entry points — training data, labels, features — together? Card #19 is ready.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 20: P-Hacking and Publication Bias


A research team studies whether a new dietary supplement affects cognitive performance in older adults. They enroll 200 participants, randomize them to supplement or placebo, and measure cognitive performance with a battery of 15 different tests at 6 months. The pre-registered primary outcome is a composite cognitive score, with significance defined as p &#x3C; 0.05.


The trial completes. The composite score shows no significant effect of the supplement (p = 0.42).


The team has options. They could report the negative finding and move on. They could examine the 15 individual tests; with 15 tests and a 5% significance threshold, the expected number of "significant" results by chance alone is 0.75. They could subgroup the analysis: by age, by sex, by baseline cognition. They could redefine the outcome: maybe the supplement affects memory specifically, or processing speed, or one particular sub-test. They could examine subgroup effects within subgroups.


Each additional analysis is a new chance to find a p-value below 0.05. With enough analyses, finding one is essentially guaranteed. The team can then write up the "significant" finding as if it were the planned analysis, citing the others as "exploratory." A reader of the published paper might not know how many other analyses were tried.


This is the *garden of forking paths*, the cumulative pattern by which the analytic flexibility available to researchers produces statistically significant findings that are mostly chance artifacts. Combined with *publication bias* (the tendency for significant findings to be published and non-significant ones to be filed away), this produces a published literature whose summary effect estimates are systematically inflated.


This chapter takes up both mechanisms and their joint effect on the published evidence base.


## 20.1 What P-Hacking Is


### Definition: P-Hacking


**P-hacking** is the practice of running multiple analyses on the same data and reporting only those that yield statistically significant results, while presenting the report as if the significant finding was the planned analysis from the start.


In plain language: p-hacking is trying lots of things and reporting the one that worked.


The mechanism is statistical. Each analysis has some probability of yielding p &#x3C; 0.05 by chance alone. With one analysis, that probability is 5%. With 15 analyses, the probability of at least one false positive rises substantially. With many analyses (different outcomes, subgroups, model specifications, data exclusions, transformations), the probability of finding at least one "significant" result by chance approaches 1.


Reporting only the significant result, with no correction for the multiplicity, inflates the apparent strength of evidence. The p-value reported looks meaningful, but it doesn't account for the analytic choices made along the way.


The "garden of forking paths" terminology captures the structure: the researcher walks through many possible analyses, choosing one path. The path chosen is the one with a significant result. Other paths (other analyses) are not reported. From the published paper, the reader doesn't know which paths were considered.


## 20.2 Common P-Hacking Patterns


Several specific patterns appear repeatedly in p-hacked analyses.


### 20.2.1 Multiple Outcomes


Studies that measure many outcomes can choose which to report. A trial of a depression intervention might measure mood, sleep, appetite, anxiety, social engagement, and cognitive performance. With 6 outcomes and 5% significance threshold, the probability of at least one false positive is about 26%. Reporting the one significant outcome as the main finding ignores the multiplicity.


The clean practice: pre-register the primary outcome, treat others as exploratory, and adjust for multiplicity.


### 20.2.2 Multiple Subgroups


A null overall result can become significant in a specific subgroup. With many subgroups (men, women; old, young; high, low baseline; etc.), the multiplicity is large. With 4 demographic subgroups × 3 levels each = 12 subgroup comparisons, the expected false positive count is 0.6.


The clean practice: pre-register subgroup analyses; report all subgroups; treat subgroup-significant findings as hypothesis-generating, not as confirmation.


### 20.2.3 Multiple Model Specifications


A researcher can analyze the data with different statistical models: with and without covariates, with different functional forms, with different variable transformations. Each specification has its own p-value. The one with the smallest p-value is the "best" by the researcher's discretion.


The clean practice: pre-register the analysis plan, including the model specification. Treat alternative specifications as sensitivity analyses, not as primary findings.


### 20.2.4 Optional Stopping


A researcher who runs a study and looks at the p-value after each new observation has the option to stop when the p-value first dips below 0.05. This optional stopping inflates the false-positive rate. With unlimited optional stopping, the long-run false-positive rate approaches 1.


The clean practice: pre-specify the sample size; if interim analyses are used, apply appropriate corrections (sequential analysis methods).


### 20.2.5 Selective Data Exclusion


Excluding "outliers" or "non-compliant participants" can change the result. If the exclusion is based on examining the data and choosing to exclude what gives the "cleanest" result, the analysis is p-hacked.


The clean practice: pre-specify the exclusion criteria; report results both with and without the proposed exclusions; treat post-hoc exclusion choices as exploratory.


## 20.3 What Publication Bias Is


### Definition: Publication Bias


**Publication bias** is the systematic tendency for studies with statistically significant or otherwise newsworthy results to be published, while studies with null or non-newsworthy results are not published.


In plain language: publication bias is the file-drawer problem — null results sit in researchers' file drawers while significant results get published.


The mechanism operates at multiple levels:


- *Researchers* are more likely to write up significant findings (significant findings are more publishable, more reward-worthy, more interesting).
- *Reviewers* favor significant findings (they tell a clearer story).
- *Editors* prefer significant findings (they get more citations).
- *Funders* preferentially fund follow-up of significant findings.


The cumulative effect: the published literature over-represents significant findings. If the underlying effect is small or zero, the published literature still shows a substantial proportion of significant findings (from chance variation).


A meta-analysis that synthesizes published studies will overestimate the underlying effect because the non-significant studies were not published and don't enter the synthesis.


## 20.4 P-Hacking and Publication Bias Compound


The two mechanisms operate at different stages but have similar downstream effects: both inflate the published literature's apparent effect sizes.


A study that achieves significance through p-hacking is more likely to be published than one that doesn't. The publication bias mechanism amplifies the p-hacking mechanism. The combined effect:


- Researchers run many analyses, finding "significant" results.
- They publish the significant findings (publication bias favoring significance).
- The published literature thus contains: real positive findings + false positives from p-hacking + false positives from chance multiplicity that survived the file drawer.


The meta-analytic estimate (averaging across published studies) overestimates the true effect, sometimes substantially.


## 20.5 The Replication Crisis


In the 2010s and 2020s, researchers in psychology, medicine, economics, and other fields conducted large-scale replication studies of published findings. The results were sobering: a substantial fraction of published findings did not replicate when re-tested.


The Open Science Collaboration's "Reproducibility Project" in psychology (published as Open Science Collaboration, "Estimating the reproducibility of psychological science," *Science* 349, aac4716, 2015) found that only about 39% of attempted replications of high-profile psychology findings produced significant results in the same direction; the average replicated effect size was roughly half the original. Similar replication-failure rates have been documented in subsequent projects covering experimental economics, cancer biology, and educational interventions.


The reasons for failure are multiple but include:


1. *P-hacking in the original studies*: the original finding was a false positive that didn't replicate when tested with a clean pre-registered analysis.


2. *Publication bias*: the original effect was inflated by selection-on-significance; the true effect was smaller, and replication studies with adequate power didn't detect it.


3. *Specific procedural differences*: the original study had specific features that the replication didn't capture exactly.


4. *Real underlying variability*: effects vary across contexts, populations, and time periods; the original study may have caught a transient pattern.


The cumulative recognition: published research is a biased sample of the underlying evidence, with p-hacking and publication bias as the major mechanisms. The methodological response has been growing: pre-registration, registered reports, data and code sharing, multi-lab replication, meta-analytic methods that adjust for publication bias.


## 20.6 The Solutions and Their Limits


Several methodological practices reduce p-hacking and publication bias:


- *Pre-registration*: researchers post their analysis plan before collecting (or analyzing) data. The plan specifies the primary outcome, analysis methods, and exclusion criteria. Deviations are flagged. This limits the garden of forking paths.


- *Registered reports*: journals review the methods before the data is collected and commit to publication regardless of results. This removes the publication-bias incentive.


- *Open data and code*: sharing data and code allows others to verify or critique the analysis.


- *Replication*: independent re-testing of findings on new data, with the same analysis plan.


- *Adjusting for multiplicity*: when many analyses are performed, statistical methods (Bonferroni correction, false-discovery rate adjustment) reduce the false-positive rate.


- *Meta-analytic adjustments*: methods like trim-and-fill, PET-PEESE, and selection models attempt to estimate the bias in the published literature and correct for it.


Each method has limitations. Pre-registration only works if researchers actually pre-register. Registered reports are still rare. Open data and code is uncommon in many fields. Replication is expensive and slow. Multiplicity adjustments can be too aggressive (treating exploratory findings as confirmatory). Meta-analytic adjustments require strong assumptions.


The cumulative direction is positive: research practice is moving toward more pre-registration, more open data, and more transparency about analytic flexibility. But the existing literature, accumulated under earlier (less rigorous) practices, remains as a body of evidence with substantial bias.


### Common Misconception


A common student error: thinking that a single significant finding is strong evidence of an effect.


A single significant finding (p &#x3C; 0.05) is evidence of an effect, but not strong evidence. The probability of false positives from chance alone, multiplicity, p-hacking, and publication bias means that any given significant finding has a non-trivial chance of not replicating.


The clean position: a single significant finding is preliminary; replication is required for confirmation. The methodological framework that treats single-study p-values as definitive evidence is part of what produces the replication crisis.


A second misconception: thinking that meta-analyses solve the problem by combining studies.


Meta-analyses synthesize across published studies. If the published studies are a biased sample (by publication bias and p-hacking), the meta-analysis inherits the bias. Combining 10 biased studies doesn't produce an unbiased result; it produces a more confident biased result.


Modern meta-analytic methods include adjustments for publication bias, but the adjustments depend on assumptions. The cleanest meta-analyses include pre-registered or replicated studies, where the publication-bias mechanism is mitigated.


## 20.7 Received Reading vs. Diagnosed Reading


A press release: "A new study finds that a specific dietary pattern reduces dementia risk by 32%."


Received reading: This dietary pattern is dementia-protective.


Diagnosed reading: The 32% figure comes from one published study. The diagnosis requires asking:


1. *Was the study pre-registered?* If yes, the chosen outcome and analysis was specified in advance; p-hacking is unlikely. If no, p-hacking is possible.


2. *How many outcomes did the study measure?* If many (dementia, mild cognitive impairment, specific cognitive domains), the "significant" finding may be one of many tested.


3. *How many sub-analyses are reported?* If the 32% applies to one specific subgroup, the multiplicity should be considered.


4. *Has this finding been replicated?* If yes, the effect is more credible. If no, single-study findings have higher replication risk.


5. *What does meta-analysis say?* If recent meta-analyses of dietary patterns and dementia risk show smaller or null effects, the new study's 32% may be an inflated outlier.


A defensible recasting: "A new study suggests that this dietary pattern may reduce dementia risk by about 32%. The finding has not yet been replicated, and the magnitude may be inflated by analytic choices common in nutritional epidemiology. The result should be considered preliminary; further research and replication are needed before drawing strong conclusions."


Most press releases don't include this caveat.


## 20.8 Where This Issue Showed Up Recently


Across the past few years, the methodological literature has continued discussing the replication crisis and its sources. Several specific patterns are well-documented:


1. *Single-paper findings* about lifestyle interventions, behavioral nudges, and other social-science topics continue to fail replication. Original effect sizes are typically 2-3 times larger than replication effect sizes, consistent with significant p-hacking and publication-bias inflation.


2. *Pre-registration* has become more common. The Open Science Framework and similar platforms now host hundreds of thousands of pre-registrations. Adoption is uneven across fields and is slower in some social-science domains.


3. *Registered reports* are still rare but growing. A few journals (e.g., Cortex, Nature Human Behaviour) accept registered reports as a primary publishing format.


4. *Meta-analytic corrections* have become more sophisticated. Methods like p-curve analysis, PET-PEESE, and selection models attempt to detect and adjust for publication bias and p-hacking. The methodological debate continues about which methods are most reliable.


5. *Multi-lab replication projects* (Many Labs, Many Analysts, Many Smiles) have replicated specific findings across multiple labs with pre-registered protocols, producing more reliable effect estimates than single-lab studies.


The diagnostic lesson: when reading any published study, the framework is "this is one piece of evidence, with possible inflation from analytic choices." Strong claims require replication. The methodological literature is increasingly clear on this; popular reports are slower to adopt the framing.


## 20.9 Adding to the Diagnostic Card


> **Card #20 (Ch 20).** Was the analysis pre-registered, and was the analytic plan followed? How many other analyses were available (outcomes, subgroups, model specifications, exclusions) that could have produced different results? Has the finding been replicated?


This is the publication-bias / p-hacking diagnostic question. It applies to single studies and to meta-analyses of published literature.


## 20.10 Exercises


### Concept Check


**Q1.** Identify the p-hacking mechanism in each scenario.


(a) A trial measures 12 different outcomes and reports the one with p = 0.04.


(b) A study finds no main effect but reports a significant subgroup effect for "men over 50 with prior history of X."


(c) A researcher tries 5 different statistical models and reports the one with the lowest p-value.


(d) A study reports the p-value after looking at the data; the p-value was 0.06 originally but dropped to 0.04 after excluding two "outliers."


Hint
Each is a specific form of analytic flexibility leading to inflated significance.


**Answer:**


(a) Multiple outcomes / multiplicity. With 12 outcomes and 5% threshold, the expected false-positive count is 0.6. Without correction, the apparent significance is overstated.


(b) Multiple subgroups. The combination "men over 50 with prior history" implies multiple subgroup comparisons. The probability of a chance significant result is elevated.


(c) Multiple model specifications. Trying multiple models and choosing the best one inflates the apparent significance.


(d) Selective data exclusion. The decision to exclude "outliers" was made after looking at the data, in a way that improved the p-value. This is post-hoc exclusion and inflates significance.


**Q2.** Why does pre-registration help reduce p-hacking?


Hint
Pre-registration constrains the researcher's flexibility.


**Answer:** Pre-registration requires the researcher to specify in advance what analysis they'll do. The pre-registered plan includes: the primary outcome, the analysis method, the inclusion/exclusion criteria, and the hypothesis being tested. Deviations from the plan are visible.


Once pre-registered, the researcher can't choose, after looking at the data, which outcome to feature or which subgroup to highlight. The garden of forking paths is collapsed to a single path (the pre-registered one). Alternative paths can still be explored (and labeled as exploratory), but the primary analysis is fixed.


The result: pre-registered analyses are less subject to multiplicity-induced false positives. The reported p-value more closely reflects the true uncertainty under the null hypothesis.


Pre-registration doesn't eliminate all sources of bias (researcher choices in design, measurement, analysis of data after pre-registration are all still possible), but it substantially reduces the garden-of-forking-paths form of p-hacking.


**Q3.** Why does publication bias inflate effect-size estimates in the published literature?


Hint
What kinds of studies get published?


**Answer:** Publication bias means that studies with significant results are more likely to be published than studies with null results. Among studies of a true effect, the distribution of observed effect sizes is centered on the true effect, but with substantial spread (variability).


Studies that happen to observe an inflated effect (larger than the true effect) are more likely to reach statistical significance. They're more likely to be published.


Studies that happen to observe an attenuated effect (smaller than the true effect, perhaps even zero) are less likely to reach significance. They're less likely to be published.


The published sample is therefore biased: it overrepresents studies that observed inflated effects. The meta-analytic average across published studies is centered higher than the true effect.


The size of the inflation depends on the strength of publication bias and on the variability of effect estimates across studies. In areas with strong publication bias and modest sample sizes (typical psychology), the inflation can be substantial — sometimes by a factor of 2 or more.


This is what we mean when we say "published effect sizes are inflated by publication bias." The mechanism is selection-on-significance, exactly the kind of selection bias we've been studying throughout the book.


### Application Problems


**Q1.** A media report covers a new study claiming that a specific morning routine improves productivity by 23%. The study involves 200 participants in a workplace research project.


(a) Identify the likely p-hacking and publication-bias issues.


(b) What additional information from the publication would let you assess these issues?


(c) Estimate, based on knowledge of the literature, how much the 23% might be inflated.


Hint
Think about how productivity could be measured and how subgroups could be defined.


**Answer:**


(a) Likely issues:


P-hacking: "productivity" is a multifaceted construct. There are many possible measurements (output volume, output quality, time-to-task, self-reported productivity, manager ratings, etc.). With 4-5 outcome measures and various subgroups (by industry, by job type, by tenure), the multiplicity is substantial. The reported 23% may be one of many comparisons tried.


Publication bias: studies showing significant productivity effects are more likely to be published than studies showing no effect. The published literature on workplace productivity interventions is known to be inflated by publication bias.


(b) Helpful information from the publication:


- Whether the study was pre-registered with a specified primary outcome.
- The full list of outcomes measured and analyzed, including non-significant ones.
- The pre-specified subgroup analyses vs. post-hoc subgroup analyses.
- Whether the finding has been replicated.
- The effect sizes from previous similar studies.


Without this information, the 23% should be treated as preliminary.


(c) Based on the typical pattern in social-science research, single-study effects on workplace productivity interventions are often inflated by 30-50% relative to replication studies. The true effect might be in the range of 10-15% rather than 23%. Without replication, the 23% should not be trusted as a population-level estimate.


A clean recommendation: don't make business decisions based on a single study's 23% claim. Wait for replication, or evaluate the intervention internally with a pre-registered analysis on your own data.


**Q2.** A meta-analysis of 24 published studies finds that a particular intervention has an average effect of d = 0.42 (a moderate-to-large effect by social-science conventions).


(a) Discuss why this meta-analytic estimate may still be biased.


(b) What adjustments could address the bias, and what assumptions do they require?


(c) Suppose a subsequent multi-lab pre-registered replication of the intervention finds an effect of d = 0.18. What does this tell you?


Hint
Meta-analysis of biased studies inherits the bias.


**Answer:**


(a) The meta-analytic estimate may be biased because:


- *Publication bias*: the 24 studies are likely a biased sample of all studies actually conducted. Studies with smaller effects or null effects may have gone unpublished. The 24 published studies overrepresent significant findings.


- *P-hacking within studies*: each individual study may have undergone p-hacking, inflating its effect estimate.


- *Replication failures*: studies that succeeded in detecting the effect (and were published) may be a subset of the true distribution of effects; replication studies often find smaller effects.


The 0.42 is an average across published studies. The average across all studies (including unpublished and would-have-been-replicated studies) is plausibly smaller.


(b) Adjustments:


- *Trim-and-fill*: identifies asymmetry in the funnel plot of studies (effect size vs. precision) that suggests missing small-effect studies; imputes the missing studies; gives an adjusted estimate.


- *PET-PEESE*: regresses effect size on standard error; the intercept estimates the effect at infinite precision, where publication bias is hypothesized to be smallest.


- *Selection models*: explicitly model the publication-bias mechanism (e.g., assume p &#x3C; 0.05 studies are more likely to be published than p > 0.05 studies); estimate parameters jointly with the effect.


Each method requires assumptions about the publication-bias mechanism. Different methods give different adjusted estimates; the methodology is not fully settled.


(c) The replication d = 0.18 tells you that the published literature's d = 0.42 was likely inflated. The replication used pre-registered methods, multi-lab design, and standard reporting — features that reduce the inflation mechanisms. The replication is closer to the true effect, suggesting that the meta-analysis was inflated by approximately a factor of 2.3 (0.42 / 0.18).


A typical inflation factor of 2-3x is consistent with the published replication-crisis literature. For this and similar interventions, the published effects in older studies should be discounted accordingly.


### Think Deeper


**Q1.** Why is the replication crisis particularly severe in psychology and social science compared to medicine?


**Discussion:** Several factors compound.


First, sample sizes are typically smaller in psychology and social science. Smaller samples produce more variable effect estimates, and the variability interacts with publication bias to inflate published findings.


Second, the analytical flexibility (garden of forking paths) is often larger. Psychological outcomes can be measured in many ways; subgroups can be defined in many ways; statistical models can be fit in many ways. The number of analytic decisions is larger than in many medical contexts.


Third, pre-registration adoption has been slower in psychology than in medicine. Many psychology studies are still not pre-registered.


Fourth, the publication-bias mechanism is strong in psychology: the literature rewards novel, surprising findings.


Fifth, replication is less institutionalized in psychology than in medicine. Medical research, particularly clinical trials, is often required to register and to report null results. Psychology has no equivalent requirement until recently.


The combined effect: psychology's published literature is more biased than medicine's. The replication-failure rate in psychology (around 60%) exceeds that in medicine (typically 30-40% for non-trivial findings).


The methodological response has been clearer adoption of pre-registration, multi-lab replication projects, and registered reports in psychology over the past decade. Progress has been real but slow.


For social-science readers: the implication is that published findings should be discounted, especially for surprising or novel claims. Replicated findings and pre-registered studies should be weighted more heavily. The "evidence base" of social science is partly a literature of false positives and inflated effects.


**Q2.** Some critics argue that p-hacking is a feature of human research, not a bug, and that requiring pre-registration is too restrictive. Discuss.


**Discussion:** The position has some merit but is largely outweighed by the methodological costs of p-hacking.


The merit: research often involves discovery. A researcher who finds an unexpected pattern in the data might want to follow it. Constraining all analysis to a pre-registered plan can be too rigid; some flexibility allows for new insights.


The methodological response: distinguish exploratory from confirmatory analysis. Pre-register the confirmatory analysis (with its planned outcome, methods, and tests). Allow exploratory analysis afterward but label it as such. Treat exploratory findings as hypothesis-generating, not as confirmatory.


This middle position preserves discovery while constraining the garden of forking paths. The exploratory finding is reported transparently; it requires replication to be considered confirmatory.


A second response: the costs of p-hacking are larger than the benefits. P-hacked findings often don't replicate. The replication failures waste resources, mislead practitioners, and erode trust in research. The methodological cost of constraining analytic flexibility is outweighed by the methodological cost of generating non-replicable claims.


A third response: pre-registration doesn't eliminate exploratory work. Researchers can do both: a pre-registered confirmatory analysis and a separate, labeled-as-exploratory analysis. The two have different evidentiary weights, and both can contribute to the field.


A clean position: pre-registration is a methodological norm that, applied consistently, would improve research credibility. The norm is not perfect, but the alternative (unconstrained analytic flexibility) is worse. Modern research culture is increasingly converging on pre-registration as a standard for confirmatory work, with exploratory analysis as a distinct and clearly-labeled mode.


For an AP Statistics reader: the takeaway is that the published literature has structural biases from p-hacking and publication bias, and the diagnostic discipline is to read published findings as preliminary evidence requiring replication. The replication-crisis findings of recent years have made this discipline standard practice in many fields.


## Chapter Summary


This chapter introduced p-hacking (analytic flexibility producing false positives) and publication bias (significant findings get published, null findings don't) as the two mechanisms that systematically inflate published research effects. We surveyed common p-hacking patterns (multiple outcomes, subgroups, model specifications, optional stopping, selective exclusion) and explained how publication bias amplifies the inflation.


We discussed the replication crisis and the methodological responses (pre-registration, registered reports, open data, multi-lab replication, meta-analytic adjustments). Each response has limits, and the existing literature remains as a body of evidence with substantial bias.


We added Card #20 to the Diagnostic Card: ask whether the analysis was pre-registered, how many alternative analyses were possible, and whether the finding has been replicated.


Chapter 21 takes up social-media and big-data studies as cases where multiple bias mechanisms (selection, measurement, survivorship, response) compound simultaneously. Chapter 22 closes the book by applying the Diagnostic Card vocabulary to AI training data, with full treatment of the cards most AI-distinctive and callback to Ch 21 §21.6 for the rest.


The cumulative lesson of Layer V: modern data sources and research practices have their own systematic biases that compound with the classical biases studied in Layers I-IV. The Diagnostic Card with its 20 questions provides a framework for diagnosing each. The next two chapters apply the framework to two final modern domains.


---

© Socratopia — socratopia.app← PreviousAlgorithmic Bias as Upstream Data ChoiceNext →Social-Media and Big-Data Studies — When Bias Mechanisms Compound•*Next time you read this diet cuts dementia risk by thirty-two percent, want to check together whether it was pre-registered and how many analyses were tried? Card #20 is standard kit.

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 21: Social-Media and Big-Data Studies — When Bias Mechanisms Compound


A research team in 2023 analyzes Twitter posts about a particular political topic. They extract 4.2 million posts from the platform's archive over a 12-month period, classify each post's sentiment as positive, negative, or neutral, and report that "public sentiment is 64% negative." The press release positions this as a definitive measure of public opinion.


The 64% figure is real about the analyzed posts. As an estimate of "public sentiment," it suffers from approximately every bias mechanism in this book operating simultaneously. The platform users are a non-random subset of the public (selection). Among users, those who post are a non-random subset of viewers (voluntary response). The posts that survived (weren't deleted, weren't hidden by the algorithm, weren't restricted) are a survivor-biased subset of all posts (survivorship). The sentiment classifier itself has measurement-error issues (validity gap between "negative sentiment in text" and "negative public opinion"). And the 4.2 million figure inflates the apparent precision without addressing any of the biases.


This chapter takes social-media and big-data studies as the case where multiple bias mechanisms compound. It is also our consolidation chapter: applying the full Diagnostic Card to one detailed analytical case. By the end, you should be able to read any big-data study and apply each card in turn.


## 21.1 The Defining Pattern


Big-data studies and social-media research share a structural pattern: they use large, accessible, observable data sources to make claims about populations that the data only partially represents. The "big" in big data is appealing because it suggests precision. The biases in big data are appealing to ignore because they're often invisible.


The diagnostic discipline is to apply the Diagnostic Card systematically. Each card addresses a different bias mechanism. In big-data studies, multiple mechanisms operate simultaneously, and their combined effect is often substantial.


## 21.2 Selection Bias at Multiple Layers


### Layer 1: Who Uses the Platform?


Social-media platforms have user bases that are not representative of any general population. Twitter (or X) users skew younger, more politically engaged, more urban, and more educated than the general U.S. population. Facebook users skew older. Instagram users skew younger and more visual-content-oriented. Each platform's user base reflects its particular product design and growth patterns.


The platform's data, no matter how large, is fundamentally constrained by its user base. A study using 100 million Twitter posts is studying the patterns of Twitter users, not "people" generally.


### Layer 2: Who Posts (Among Users)?


Among platform users, only a fraction posts about any given topic. On Twitter, perhaps 10-20% of users are "active posters"; the rest are "lurkers" who view content without contributing. Among active posters, only a fraction posts on any specific topic at any specific time.


The posts about a topic come from users who chose to post about that topic — a self-selected subset of users who themselves are a non-random subset of the population.


### Layer 3: Which Posts Are Visible?


Among posts that exist, only some are visible to the researcher. Platform algorithms hide or downrank posts based on their own logic (quality scoring, engagement, recency). Posts may be deleted by users or removed by platform moderation. The researcher's "archive" of posts is a curated subset.


### Layer 4: How Do Researchers Filter?


The researcher applies their own filters: language filter (only English posts), keyword filter (posts containing certain terms), time window, region filter. Each filter is a selection step.


The final analyzed sample is the intersection of all these selections. By the time the researcher has 4.2 million posts, the data is several layers deep in selection mechanisms.


## 21.3 Measurement Issues at Multiple Layers


### Layer 1: Posts as Self-Report


A post on social media is a kind of self-report. Like all self-reports (Chapter 16), it has biases:


- *Social-desirability*: users post what they want to be seen as believing, not necessarily what they believe.
- *Performance*: users post for an audience; the audience shapes the post.
- *Mood*: users post when they feel motivated to; the post reflects the mood, not the underlying view.
- *Performance norms*: each platform has its own posting norms (Twitter is short and punchy; LinkedIn is professional; Reddit is community-specific).


The post is not a measurement of the user's underlying state. It's a self-presentation in a particular context.


### Layer 2: Sentiment Classifiers


Social-media studies typically use automated sentiment classifiers to label posts. These classifiers (rule-based or machine-learning-based) have their own error rates, often substantial:


- *Reliability*: same post can be classified differently by different classifiers.
- *Validity*: the classifier's "positive vs. negative" may not match the user's actual sentiment.
- *Context-sensitivity*: sarcasm, irony, and context-dependent meaning are poorly handled.
- *Domain-shift*: classifiers trained on one domain may fail on another.


Empirical evaluations of sentiment classifiers on social-media data show 60-85% agreement with human labelers in optimistic conditions. The 64% negative figure in our opening example incorporates this classifier error.


### Layer 3: Construct Validity


The construct the researcher wants ("public opinion") differs from what they measured ("classified sentiment of posts on this platform on this topic"). The gap involves all of:


- Population gap (platform users vs. public).
- Self-selection gap (posters vs. users).
- Visibility gap (visible posts vs. all posts).
- Self-report gap (posted views vs. private views).
- Measurement gap (classifier output vs. true sentiment).


Each gap contributes some bias. The cumulative gap between the measured 64% and "true public opinion" is large and not estimable from the data alone.


## 21.4 Survivorship and Missingness


Posts that have been deleted (by users, by moderation) are absent. Users who left the platform are not currently posting. Accounts that were banned are not contributing. The current archive of posts is a survivor sample.


The mechanisms producing survivorship are correlated with the outcome (sentiment about the topic):


- Users who posted controversial views may have been banned or self-censored.
- Posts that received hostile responses may have been deleted by the user.
- Accounts that were primarily anti-platform-policy may have left.


The visible posts reflect both the actual content and the survivorship-survivor mechanism. The 64% negative sentiment may reflect the actual sentiment of platform users or may reflect that more-positive-tilted users left.


## 21.5 Why Sample Size Doesn't Save the Day


A common claim: "We analyzed 4.2 million posts — the sample is huge, so the estimate is precise."


The 4.2 million does mean the sampling variability of the estimate is essentially zero (Chapter 5: large samples have small variability). But the bias from the multiple selection and measurement mechanisms doesn't shrink. The 4.2 million is a precise estimate of a biased quantity.


We've made this point repeatedly. In social-media and big-data contexts, the temptation to defer to the large number is particularly strong because the number is so visibly impressive. The discipline is to resist: precision is one quality; accuracy is another.


A useful slogan: in big data, the n is large but the bias is large too. The first only addresses one quality dimension.


## 21.6 Applying the Diagnostic Card to a Social-Media Study


Let's apply each card to our chapter-opening example.


**Card #1 (Population/Sample)**: The target population is "the public." The sample is "posts about this topic on Twitter over 12 months." The gap is enormous: posts ≠ users ≠ public.


**Card #2 (Variability/Bias)**: The 4.2 million sample size makes variability negligible. The bias is the dominant concern.


**Card #3 (Parameter/Statistic)**: The 64% is a sample statistic about classified posts. The corresponding parameter (true negative-sentiment proportion of "public") is unobserved and very different from 64% due to the bias.


**Card #4 (Error sources)**: All four non-sampling errors operate. Coverage: platform users are a fraction of the public. Response: only some users post. Measurement: classifier has error. Processing: the analysis pipeline has choices that affect the result.


**Card #5 (Random sampling)**: The data is not a probability sample. There is no random mechanism connecting users to inclusion in the data; users self-select to post.


**Card #6 (Selection bias)**: Heavy selection bias. The selection mechanism (who chose to post on this topic) is correlated with the outcome (sentiment about the topic).


**Card #7 (Voluntary response)**: Voluntary response is the central mechanism. Users posted because they were motivated to; motivation correlates with sentiment intensity and direction.


**Card #8 (Undercoverage/Nonresponse)**: Both are operative. Undercoverage: non-Twitter users are absent. Nonresponse: most Twitter users on this topic didn't post (they don't show up).


**Card #9 (Stratification/Clustering)**: Not formally relevant (no probability design), but the data has clustering structure (posts cluster by user, topic, time) that would matter for proper standard-error computation.


**Card #10 (Observational/Experimental)**: Observational. Users chose what to post and when.


**Card #11 (Lurking variables)**: Many. The relationship between "posts negative" and "actual negative sentiment" is confounded by personality (more emotionally expressive users post more), engagement (users seeking attention post more), and platform culture (Twitter rewards punchy negative takes).


**Card #12 (Randomization)**: No randomization. No causal inference is licensed from this data.


**Card #13 (Confounding by indication)**: Not applicable in the classical clinical sense, but analogously: the act of posting is selected by the post's salience, which correlates with the topic.


**Card #14 (Simpson's paradox)**: Possible. If subgroups (by demographic, by partisan identification) have different patterns, the aggregate 64% may mask important variation.


**Card #15 (Measurement)**: Sentiment classifier has reliability and validity issues. The 64% reflects classifier output, not human-judged sentiment.


**Card #16 (Question wording)**: Not directly applicable (no survey question was asked), but analogous: the prompts and norms of the platform shaped what was posted.


**Card #17 (Missing data)**: Massive. The vast majority of "public opinion on this topic" is not in the data because it wasn't posted.


**Card #18 (Survivorship)**: Operative. Banned, deleted, and self-censored posts are absent.


**Card #19 (Algorithm/data choices)**: The sentiment classifier embeds upstream training-data biases. The platform algorithm determines which posts are visible.


**Card #20 (P-hacking/Publication)**: Not applicable to the data analysis itself, but if the result was selected from many possible analyses (different keywords, time windows, sentiment cutoffs), p-hacking applies.


The diagnostic conclusion: the 64% figure is a precise measurement of a heavily-biased subset of "public opinion." Any of the cards alone would be enough to render the 64% questionable as evidence about public opinion. Multiple cards together make the conclusion's reliability essentially zero.


## 21.7 Where Big Data Is Actually Useful


The above doesn't mean big data is useless. It means big data has to be used for the right questions, with the right framing.


Big data is informative for:


1. *Behavioral patterns within the platform*: how do Twitter users behave? Big data is appropriate; the population is platform users.


2. *Tracking trends over time*: even if the cross-sectional levels are biased, the trend may be more reliable. If the same biases operate constantly, the change captures real change.


3. *Comparison across topics or groups*: if the biases are constant across topics, comparing topics within the dataset removes the bias.


4. *Triangulation with probability samples*: big data can inform hypothesis-generation, with confirmation from probability-sample surveys.


5. *Real-time monitoring*: when probability-sample surveys are too slow, big data may detect emerging patterns sooner.


The honest stance: big data is useful for some questions, not others. The question to ask is "what claim does this support, given the biases?" Often the supported claim is narrower than the headline implies.


### Common Misconception


A common student error: thinking that the "objectivity" of big data avoids the biases of survey research.


Big data has different biases than surveys, not fewer. Surveys have well-known biases (sampling, response, measurement). Big data has equally well-known biases (selection, measurement, survivorship), plus several specific to the source (platform algorithm, posting norms, account-level effects).


The objectivity argument is illusory. Big data is "objective" only in the sense that the data was generated without explicit human researcher intervention. The data-generation process (platform users posting on a platform) is heavily structured by mechanisms that produce systematic biases.


Modern methodology recognizes this. Best-practice big-data research includes explicit consideration of representation, voluntary-response patterns, and measurement validity. The "big data is objective" framing is a marketing claim, not a methodological position.


## 21.8 Received Reading vs. Diagnosed Reading


A press release: "Big-data analysis of 4.2 million social-media posts shows that 64% of public opinion on Topic X is negative."


Received reading: A majority of the public is negative on Topic X.


Diagnosed reading: The 64% is the classified sentiment of 4.2 million social-media posts on a particular platform over a particular time window. The 4.2 million is a precise estimate of a heavily-biased quantity. The biases include: (i) the platform's users are not representative of "the public"; (ii) among users, only a fraction posts on any topic, and they are not representative of users; (iii) the sentiment classifier has substantial error; (iv) the survivorship and deletion patterns are correlated with the topic.


The 64% should not be interpreted as "public opinion" without substantial adjustment. A probability-sample survey of the public would likely produce a different number. The big-data figure can be useful for tracking change over time or comparing across topics, but its level (64%) is not a reliable population estimate.


The popular framing erases all of this. The diagnostic discipline restores it.


## 21.9 A Pattern That Recurs in Reporting


In recent years, social-media-derived "public opinion" measurements have been regularly cited in policy and political contexts. Several specific patterns:


1. *Sentiment-classification studies* of policy proposals showed wildly different results depending on the platform analyzed, the keywords used, and the sentiment classifier deployed. The variation was largely traceable to differing user bases and posting norms across platforms.


2. *"Topic trending"* analyses were used to argue that particular issues were rising in public concern. The trending often reflected platform algorithm and engagement patterns, not actual change in concern.


3. *Big-data "polling"* attempted to substitute for probability-sample surveys with social-media data. The comparison with probability-sample surveys often showed substantial gaps, with the big-data estimates being less reliable.


4. *Government-decision-making* sometimes cited big-data sentiment as evidence of "public opinion." Methodological critiques pushed back on this practice; some agencies now require probability-sample-survey evidence rather than big-data sentiment.


The methodological literature has generally settled on: big data is a useful supplement but not a substitute for probability-sample surveys when measuring public opinion. The diagnostic discipline is to ask which question is being answered and to recognize that "public opinion" specifically requires probability-sample evidence.


## 21.10 Adding to the Diagnostic Card


> **Card #21 (Ch 21).** For social-media and big-data studies, apply all relevant cards from the Diagnostic Card. Multiple bias mechanisms typically operate simultaneously. The size of the data does not address the bias; it just precisely measures the biased quantity. What population is the data actually representative of, given the multiple selection mechanisms?


This is the consolidation card for big-data studies and the integration card for the full Diagnostic Card.


## 21.11 Exercises


### Concept Check


**Q1.** A research team analyzes 12 million LinkedIn posts about workplace conditions and reports that "76% of professionals feel positively about their employers."


Identify three bias mechanisms operating in this study, drawing from any of the cards.


Hint
LinkedIn is professional networking; posts there have particular patterns.


**Answer:** Possible mechanisms:


1. *Selection bias / Card #6*: LinkedIn users are a non-random subset of "professionals." They skew toward people seeking professional visibility, networking, and career advancement.


2. *Voluntary response / Card #7*: Among LinkedIn users, only those who chose to post about workplace conditions are in the sample. They self-selected, and the selection correlates with sentiment intensity and platform-appropriate framing.


3. *Construct validity (measurement) / Card #15*: "Feel positively" was measured by sentiment classifier on text. The classifier may not capture genuine sentiment about employers; LinkedIn posts have specific norms (positive, professional, career-marketing) that don't map to underlying views.


4. *Social-desirability (Card #16-like)*: LinkedIn posts are public and connected to professional identity. Users post what they want their network (including current and prospective employers) to see. Their actual views may be different.


5. *Survivorship (Card #18)*: Users who had negative experiences and quit LinkedIn, or whose posts were removed or hidden, are not in the data.


The 76% positive reflects what users posted, in a curated public professional context. It is not an estimate of how "professionals" feel about employers; the gap could easily be 20-30 percentage points.


**Q2.** Why is "n = 4 million" not strong evidence about population-level claims for a social-media study?


Hint
Distinguish what n addresses from what it doesn't.


**Answer:** n addresses variability. With 4 million observations, the variability of the sample statistic is essentially zero — different draws from the same data-generating mechanism would give nearly identical results.


n doesn't address bias. The data-generating mechanism (who posts on social media) has all the bias mechanisms we've cataloged. The 4 million precisely measures a biased quantity.


For population-level claims, what matters is whether the sample is representative of the population (Cards #1, #5, #6, #8). Social-media samples are not representative; they reflect a non-random subset of platform users, who are themselves a non-random subset of the public. n doesn't fix this.


The cleanest position: large n is impressive for variability but irrelevant to bias. A social-media study with large n and large bias is precise about the wrong quantity; a probability-sample survey with modest n is less precise about the right quantity. For population claims, the second is generally more useful.


**Q3.** Walk through three cards from the Diagnostic Card that apply to a hypothetical Reddit-based study of consumer opinion about a product, and describe how each applies.


Hint
Reddit has community structure (subreddits), so different aspects apply.


**Answer:** Three applicable cards:


*Card #6 (Selection bias)*: Reddit users are a non-random subset of consumers. They skew younger, more technical, more engaged. Within Reddit, only certain subreddit communities discuss certain products. Users who choose to post about the product are not representative of Reddit users, let alone consumers.


*Card #11 (Lurking variables)*: In Reddit's subreddit-based structure, the apparent consumer opinion depends on which subreddit the data was drawn from. Different subreddits attract different users with different views. A "negative consumer opinion" finding could reflect the subreddit's particular orientation, not consumer opinion generally.


*Card #15 (Measurement)*: Sentiment classification applied to Reddit posts has substantial error. Reddit's communication style includes substantial sarcasm, in-jokes, and community-specific references that confuse classifiers. The classifier's reliability and validity for Reddit data is typically lower than for more straightforward text.


Each card individually would weaken the claim that the Reddit data reflects consumer opinion. All three together make the claim untenable as a population-level estimate.


### Application Problems


**Q1.** A consultancy publishes a report titled "What Customers Really Think: A Big-Data Analysis of 50 Million Online Reviews." The report claims to characterize consumer sentiment about brands across industries.


(a) Identify five bias mechanisms operating in this dataset.


(b) Discuss why "50 million reviews" doesn't address these biases.


(c) Sketch a more methodologically defensible approach to measuring consumer sentiment about brands.


Hint
Reviews are a particular kind of voluntary response from a particular subset of consumers.


**Answer:**


(a) Five mechanisms:


1. *Voluntary response*: only consumers who chose to write a review are in the data. Reviewers are not representative of consumers.


2. *Bimodal voluntary response*: review-writing is bimodal — strong positive and strong negative customers are more likely to review than neutral ones (Chapter 7). The aggregate is dominated by the strong-feeling subset.


3. *Survivorship*: reviews from customers who returned the product, complained and got compensated, or otherwise resolved their experience are over- or under-represented depending on the resolution. Customers who quietly abandoned the brand are not in the review data.


4. *Platform-specific patterns*: reviews on different platforms (Amazon vs. Yelp vs. Trustpilot) reflect different review-leaving cultures and different consumer subgroups. The aggregate across platforms doesn't have a single coherent population.


5. *Measurement / sentiment classification*: text classification of reviews has substantial error. Customers may express positive sentiment in seemingly negative ways or vice versa.


(b) The 50 million reviews is large in absolute terms but doesn't address any of these. Larger n produces more precise estimates of the biased quantity (the reviewer subset's views), not more accurate estimates of the consumer population's views.


The same logic as throughout the book: n addresses variability, not bias.


(c) A more defensible approach: a probability-sample survey of consumers (not just reviewers) about brands of interest. Sample size can be much smaller (say 1,000-2,000 per brand) and still produce more reliable estimates of population-wide sentiment than 50 million biased reviews. Supplement with review data for triangulation but treat the review data as evidence about reviewers, not consumers.


A clean position: review data is useful for understanding what motivates customers to leave reviews, for tracking change in review patterns over time, and for comparing across brands within the reviewer population. It is not useful as a measure of population consumer sentiment without substantial caveats.


**Q2.** A government agency considers using big data (mobile-phone location patterns, credit-card transactions, social-media activity) to monitor population-level economic conditions in real time, as a complement to traditional probability-sample surveys (which lag by weeks or months).


(a) Identify the advantages and limitations of big-data monitoring.


(b) Sketch a methodological framework that combines big-data with probability-sample surveys.


(c) For which kinds of economic indicators is big-data most useful, and for which is it least useful?


Hint
Big data is fast and behavioral; surveys are slower but more representative.


**Answer:**


(a) Advantages of big data:


- *Timeliness*: real-time or near-real-time updates.
- *Volume*: large samples for sub-population estimates.
- *Behavioral data*: actual transactions and movements, not self-reports.


Limitations:


- *Coverage*: big-data sources are not representative; they reflect specific subpopulations (users of the relevant services).
- *Measurement validity*: the data captures specific behaviors (location patterns, transactions); the construct of interest (economic conditions) is broader.
- *Privacy and access*: big data is often privately held; access requires arrangements with companies.
- *Stability*: the data sources can change (apps update, services close, terms of service change), affecting longitudinal comparisons.


(b) A methodological framework: use big data for high-frequency, real-time monitoring with broad strokes (detecting trends, identifying anomalies). Use probability-sample surveys for definitive cross-sectional measurements (quarterly economic indicators, demographic prevalence). Calibrate the big-data measures against the survey measures (when both are available) to characterize the bias and adjust the big-data estimates.


This is the "model-based inference for non-probability data" framework increasingly used in modern statistical practice. The big data provides high-frequency observations; the survey provides ground truth; the combination is more useful than either alone.


(c) Big data is most useful for:


- *Detecting change* (high frequency, can detect shifts faster than surveys).
- *Behavioral patterns* (location, spending) that surveys can't capture well.
- *Sub-population analysis* where surveys would lack sample size.


Big data is least useful for:


- *Population-level levels* that require representative measurement (e.g., "what fraction of households are food-insecure").
- *Attitudes and opinions* that big data captures only indirectly.
- *Demographic and subgroup analysis* that requires careful sampling.


The agency should use big data for nowcasting (real-time estimation of current conditions) and use surveys for definitive measurement. The combination is methodologically defensible; either alone is weaker.


### Think Deeper


**Q1.** Compare the methodological reliability of (a) a probability-sample survey of 500 voters, (b) an opt-in online poll of 200,000 visitors to a news website, and (c) a "big-data" analysis of 50 million social-media posts on the same topic.


**Discussion:** Each design has very different reliability properties, and the relevant question is what claim each can support.


(a) The 500-voter probability sample is a small but methodologically clean sample. The variability (margin of error) is around ±4.4 percentage points. The bias is small if the sampling and response process is well-designed. The result is interpretable as an estimate of voter opinion, with a quantified uncertainty.


(b) The 200,000-visitor opt-in poll has very low variability (margin of error around ±0.2 percentage points if treated as a probability sample) but substantial bias from voluntary response and self-selection of website visitors. The bias could easily be 20-30 percentage points. The result is highly precise about visitor opinion (which is itself a biased subset) and a worse estimate of voter opinion than the 500-voter probability sample.


(c) The 50-million-post social-media analysis has essentially zero variability but multiple stacked biases (selection, voluntary response, survivorship, measurement). The biases compound to produce a result that may be far from voter opinion. The 50 million is a precise measurement of a heavily-biased quantity.


For estimating voter opinion: the probability-sample survey is best. The 500 sample is much more methodologically reliable than the larger opt-in or social-media analyses.


For tracking change over time: any of the three can be useful if applied consistently. The biases may be constant, so changes can reflect actual change.


For exploratory or hypothesis-generating work: the larger samples can be useful even with biases; they can suggest patterns to investigate further.


The deeper point: methodological reliability depends on the design, not the sample size. Large biased samples are less useful for population claims than small probability-sample samples. The instinct to defer to large n is the main source of overclaim in big-data research.


**Q2.** Some methodological proponents argue that the future of population measurement will combine probability-sample surveys with big-data sources, using model-based inference to integrate them. Others argue that big data should largely replace surveys. Discuss the merits of each position.


**Discussion:** The methodological literature is moving toward the combination position, but the relative weight of each source is still debated.


The "combine" position: probability samples are the gold standard for representativeness but expensive and slow. Big data is fast and large but biased. Model-based methods can integrate them, using the probability sample to calibrate the big-data estimates. The combination is more useful than either alone.


The "replace" position: surveys have declining response rates, increasing costs, and shrinking samples. Big data is plentiful, cheap, and increasingly available. Methodological progress in non-probability sample inference can extract population estimates from big data with acceptable bias. Surveys may become obsolete or be relegated to small-sample validation roles.


The merits of the "combine" position: it preserves the methodological strengths of probability samples while leveraging the cost and timeliness of big data. The combined approach is more defensible than either alone for most population-level estimates.


The merits of the "replace" position: it acknowledges the practical realities (surveys are increasingly expensive, response rates are falling, public cooperation is declining) and the methodological progress in non-probability sample inference. For some questions, big data with appropriate adjustments may be the most feasible source of estimates.


The clean position: surveys remain methodologically privileged for population-level estimates, but the practical landscape is shifting. The integration of probability samples and big data, with explicit modeling assumptions, is the methodologically responsible direction. Pure big-data substitution risks losing the population-representativeness that surveys provide.


A subtler point: the question "what should replace surveys" presupposes that the goal is population-level measurement. Different uses of data (real-time monitoring, behavioral analysis, hypothesis-generation) have different methodological requirements. The right tool depends on the task.


For an AP Statistics reader: the takeaway is that big data is increasingly important but doesn't substitute for probability-sample survey methodology when measuring population-level quantities. The diagnostic vocabulary we've built applies to both kinds of data sources, and the methodological discipline is to choose tools that match the question.


## Chapter Summary


This chapter took up social-media and big-data studies as the consolidation case where multiple bias mechanisms operate simultaneously. We saw selection at multiple layers (platform, posting, visibility, filtering), measurement at multiple layers (post as self-report, classifier error, construct gap), survivorship (deletion, banning, account loss), and the persistence of "size doesn't fix bias" across all of them.


We applied the Diagnostic Card systematically to a hypothetical sentiment analysis of 4.2 million posts and saw that most cards apply, with cumulative bias likely to make the headline figure a poor estimate of the claimed population quantity.


We discussed where big data is useful (within-platform behavior, trends over time, hypothesis-generation, triangulation with surveys) and where it's not (population-level levels, attitudes and opinions, when no calibration is available).


We added Card #21 to the Diagnostic Card: for big-data studies, apply all relevant cards from the full Card. Multiple mechanisms typically operate simultaneously; the data size does not address the bias.


Chapter 22 closes the book by applying the Diagnostic Card vocabulary to AI training data, framing the AI's outputs as a sampling problem in the AP Statistics tradition.


The cumulative lesson of the book to this point: data has biases at multiple stages, and the Diagnostic Card identifies them. Modern data sources have specific patterns of bias that compound but are diagnosable using the same vocabulary as classical statistics. The Diagnostic Card has 21 entries now; Chapter 22 will close at 22 and walk the AI-distinctive cards in detail, citing Ch 21 §21.6 for the rest.


---

© Socratopia — socratopia.app← PreviousP-Hacking and Publication BiasNext →AI Training Data as a Sampling Problem•*The Card now has 21 entries, and Chapter 22 will turn it on AI training data. Want to walk this 64% example end-to-end together first, so the consolidation really sticks before we cross into the AI chapter?

Download FreeSocratopia · No reading required · No language barrier

---

# Chapter 22: AI Training Data as a Sampling Problem


A regional government office decides to use a large language-model AI to draft policy briefings. The AI was trained on a corpus of text scraped from the public internet. The office is told the AI is "general purpose" and can be applied to any policy area.


The office finds the AI's briefings competent on some topics and strange on others. On topics with extensive public commentary (urban planning, education policy, environmental regulation), the AI produces summaries that feel reasonable. On topics with sparse public commentary (specific regional concerns, recent policy developments, technical regulatory details), the AI produces summaries that are confidently wrong, miss important developments, or echo views that don't reflect the technical reality.


The pattern is not a defect in the AI's reasoning. It is a feature of the AI's training data. The training corpus over-represents topics with extensive public commentary and under-represents topics with sparse commentary. The AI's competence reflects the composition of its training data. Where the data is rich, the AI is informed; where the data is thin, the AI is poor.


This is the lesson the book closes with. AI training data is a sample — a sample drawn by historical selection mechanisms (what got digitized, scraped, included, filtered), with all the same kinds of biases as any other sample. The diagnostic vocabulary we've been building applies directly. The AI's outputs are, at root, a sampling problem in the AP Statistics tradition.


This chapter applies the Diagnostic Card vocabulary to AI training data — with full treatment of the cards most AI-distinctive (#11 topic-density confounding, #17 MNAR for recent/restricted content, #19 training-data origin) and explicit callback to Chapter 21 §21.6 for the cards whose application is structurally the same as in the social-media case — and closes the book by stating the most important principle that emerges from the entire framework.


## 22.1 What Is in an AI Training Corpus?


A large language-model AI is trained on a corpus of text, typically scraped from the public internet plus various other sources (books, articles, conversations, code repositories). The exact composition varies across AIs, but the general pattern includes:


1. *Web pages*: scraped from the visible public internet, filtered for quality.
2. *Books*: digitized published works.
3. *Articles*: news, magazine, academic.
4. *Code*: from public repositories.
5. *Conversations*: from public forums, social media, customer-service archives.


The corpus is described in the AI's documentation, sometimes with detailed methodology and sometimes only in general terms. The total size is often measured in terabytes; the number of tokens (words and word-fragments) is often in the trillions.


The corpus is a sample of "human language." It is not the same as "human language" in any pure or universal sense. It is what was digitized, what was made public, what was scraped, and what survived the filters.


## 22.2 Sampling Frame for AI Training Corpora


A note on how this chapter complements Chapter 21. Chapter 21 walked the full Diagnostic Card across a social-media example to show what a complete-Card audit looks like. This chapter does not repeat that exhaustive walkthrough. Instead, it focuses on what is *distinctive* about AI training data as a sampling problem: the layered selection mechanisms in corpus construction, RLHF labels as a measurement instrument, the confounding of topic-density with apparent competence, and the structural missing-data pattern that defines what the AI can never have learned. Where the same diagnostic move applies as in Chapter 21, we invoke the relevant cards by number and move on.


Apply Card #1 (population/sample): what is the target population, and what is the sample?


The target population, as the AI is often advertised, is "human knowledge" or "all written human content." The sample is "what got into the training corpus." The gap is enormous.


Some categories of content under-represented or absent:


- *Text in non-digital form*: handwritten letters, printed books that weren't digitized, oral traditions not transcribed.
- *Text in restricted-access digital form*: corporate intranets, paywalled articles, password-protected forums, proprietary databases.
- *Text in non-English languages*: most AIs are trained predominantly on English, with much smaller representation of other languages.
- *Text from non-Internet-using populations*: rural communities, low-income areas, indigenous peoples, elderly populations.
- *Text from historically under-represented groups*: women, racial and ethnic minorities, working-class voices.
- *Text from periods before extensive digital archives*: pre-1990s materials are sparse.


The frame consists of "text that was both digitally accessible and got included in the scraping or licensing decisions." It is a heavily-selected subset of human text.


A consequence: the AI's worldview reflects this corpus, which reflects the digital landscape of (roughly) the past 30 years, weighted toward English-language Internet content, with all the biases of that landscape.


## 22.3 Selection Mechanisms in the Corpus


Apply Card #6 (selection bias): what mechanisms selected text into the training corpus?


Multiple mechanisms compound:


### 22.3.1 Internet-Access Selection


Only text from people with Internet access can be on the Internet. This excludes (i) people without home Internet, (ii) communities without good Internet infrastructure, (iii) populations who can read but choose not to use the Internet.


### 22.3.2 Internet-Use Selection


Among Internet users, only some create text content. Most users consume more than they create. Active content creators are not a representative sample of users.


### 22.3.3 Public-vs-Private Selection


Among text created on the Internet, only public text is typically scraped. Private messages, restricted forums, and login-required content are not included.


### 22.3.4 Filtering and Quality Selection


AI developers filter the scraped corpus for quality. They exclude spam, irrelevant content, very low-quality text, and (variously) content judged offensive or hateful. The filter is itself a curation step.


### 22.3.5 Licensed-Content Selection


For some sources (academic articles, books), AI developers license content. The licensing process is selective: not all publishers grant access, and the licensed content reflects the licensable-with-acceptable-terms subset.


### 22.3.6 Web-Crawl Selection


Web crawlers visit URLs they discover. URLs are discovered by linking from other URLs. Heavily-linked pages are visited more often; obscure pages may not be visited at all. The crawl is biased toward popular content.


The cumulative effect: the corpus is selected by Internet access, by user engagement, by public-private status, by filter judgments, by licensing decisions, and by crawl reach. Each step is a non-random selection. The "voice" represented in the corpus is, structurally, the voice of digitally-active, content-creating, publicly-posting, popular sources.


## 22.4 Representation Bias


Apply Card #19 (training data origin) and Card #11 (lurking variables): the corpus has compositional patterns that affect what the AI learns.


Certain perspectives, vocabularies, and worldviews are over-represented; others are under-represented. The over-represented voices (Western, English-speaking, well-resourced, predominantly male in many topic areas) become the AI's "default" for many topics. The under-represented voices may produce smaller or noisier patterns in the AI's responses.


This is the representation-bias mechanism from Chapter 19. The AI's outputs reflect the corpus's composition. Disparities in the corpus produce disparities in the outputs.


Concrete consequences:


- Medical topics: the AI is more knowledgeable about conditions common in well-served populations and less knowledgeable about conditions common in under-served populations.
- Cultural topics: Western cultural references are well-represented; many non-Western traditions are less so.
- Linguistic patterns: standard varieties of English are well-represented; dialects, indigenous languages, and code-switching patterns less so.
- Recent events: well-covered by mainstream news; less-covered local events may be misrepresented.


The diagnostic question for any AI output: is this a topic where the training corpus is dense, or sparse? If sparse, the AI's output is more likely to be unreliable.


## 22.5 Measurement and Label Quality


Apply Card #15 (measurement) and Card #19 (label bias).


The training corpus has limited "labels" in the classical sense — the AI learns from raw text without explicit supervision in most cases. But in fine-tuning stages, the AI is shaped by human feedback (e.g., reinforcement learning from human feedback, RLHF).


The human feedback is provided by raters, often contractors. Their judgments shape what the AI is rewarded for producing. The raters' demographics, training, and instructions all affect the resulting AI behavior.


The labels (in the RLHF context) embed the labelers' preferences, biases, and limitations. An AI trained on feedback from raters who prefer certain phrasings, who are uncomfortable with certain content, or who have specific cultural sensibilities will produce outputs that reflect those preferences.


The "raters as measurement instrument" framing is exactly what we discussed in Chapter 15 about inter-rater reliability and Chapter 19 about label bias. The same considerations apply.


## 22.6 Confounding by Topic


Apply Card #11 (lurking variables) at the topic level.


The AI's responses on different topics differ in quality. The differences correlate with how much training data exists on each topic. Topics with extensive training data produce confident, accurate-feeling outputs. Topics with sparse training data produce confident-but-potentially-wrong outputs.


The confounding: topic difficulty and training-data density are not independent. Topics where the AI seems confident may be topics where the data is dense, not topics where the AI is genuinely competent. The reader of AI outputs cannot easily distinguish data-density from genuine competence.


A practical implication: the AI's confidence is not a reliable indicator of its accuracy. On topics where the training data is dense, the AI is likely correct AND confident. On topics where the data is sparse, the AI may be confidently wrong. The cure is independent verification on topics with potentially-sparse training data.


## 22.7 Missing Data in the Corpus


Apply Card #17 (MNAR).


The training corpus has missing content. The missingness is not random:


- Recent events (post-training-cutoff) are entirely absent.
- Private corporate or government documents are absent.
- Personal communications are absent.
- Most non-English content is severely under-represented.
- Content from regions or communities with limited Internet access is absent.


The missingness mechanism is correlated with the content itself: the things that are most controversial, most local, most private, or most recent are systematically missing. This is MNAR (missing not at random).


A consequence: the AI's understanding of recent, local, private, or restricted information is structurally limited. The AI doesn't know what it doesn't know on these dimensions.


## 22.8 Survivorship in the Corpus


Apply Card #18 (survivorship).


The training corpus is composed of content that survived various selection processes:


- Web pages that still exist (not removed, not 404).
- Books that have been digitized (a subset of all published books).
- Articles that have been preserved in archives.
- Forum threads that haven't been deleted.


Content that didn't survive — dead web pages, deleted posts, books not digitized, archived materials lost — is not in the corpus. The survivorship pattern correlates with the value, controversy, or quality of the content, in ways that are not random.


## 22.9 Received Reading vs. Diagnosed Reading


Let's apply the full framework to an AI's claim.


A press release: "Our AI can answer any question with 92% accuracy on standardized benchmarks."


Received reading: The AI is broadly accurate.


Diagnosed reading: The 92% accuracy is on standardized benchmarks. The benchmarks are themselves selected (which questions, which topics, which difficulty levels). The 92% applies to performance on those benchmarks, not to "any question."


Apply the cards. Three are distinctively AI-shaped and deserve full treatment here:


- *Card #19 (Training data origin)*: The benchmark accuracy is conditional on whichever training corpus this AI saw. Questions on topics densely represented in that corpus are easy; topics sparsely represented are not. The benchmark doesn't audit the corpus's composition; it just samples questions.


- *Card #11 (Lurking variables — topic density)*: Apparent benchmark accuracy and "true competence" are confounded by topic-density-in-training-data. Topics where the AI scores 92% may be topics where the corpus was dense, not topics where the AI is genuinely reasoning. A user asking on a sparse topic doesn't get the 92% accuracy; they get whatever the AI extrapolates.


- *Card #17 (MNAR — recency and restricted content)*: Post-training-cutoff topics are entirely absent from the corpus; private, paywalled, and non-English-Internet content is severely under-represented. Benchmarks that don't probe these structurally-missing areas systematically over-state coverage.


The remaining four cards apply with the same logic as in Chapter 21 §21.6 — Card #1 (target population of "any question" vs. sample of benchmark questions), Card #6 (benchmark questions were selected by some process), Card #15 ("correct answer" is itself a measurement choice made by humans), Card #20 (benchmarks where the AI performed worse may not have been featured in the press release). See §21.6 for the form of each move.


The 92% is a real measurement of performance on a specific benchmark. As an estimate of "performance on any question," it is biased. The actual real-world performance is likely lower, especially on topics where the training data is sparse.


## 22.10 A Pattern That Recurs in Reporting


In recent public discussions of AI capabilities, benchmark scores have been a frequent rhetorical anchor. Several patterns have emerged from independent evaluations:


1. *AI performance varies dramatically by topic*. Topics well-represented in training data (general knowledge, code, common medical conditions) show high performance. Topics less-represented (regional knowledge, recent events, specialized professional knowledge) show much lower performance.


2. *AI confidence is not a reliable indicator of accuracy*. AIs trained to produce confident-sounding outputs often produce confident-and-wrong outputs on topics they don't know well. The "hallucination" problem in AI outputs is largely this issue.


3. *AI training data composition correlates with output biases*. AIs trained on predominantly English data perform worse on non-English queries. AIs trained on predominantly Western data show Western biases in cultural questions.


4. *AI updates change behavior unpredictably*. As training data is updated, the AI's biases shift. Topics that were well-represented may become less so as the corpus expands or filters change.


The diagnostic framing has been adopted in the methodological community: AI outputs are a downstream consequence of training-data composition and the training process. Evaluating AI outputs requires evaluating the training data.


## 22.11 Closing the Diagnostic Card


> **Card #22 (Ch 22 — closing).** For any AI system, ask: where did the training data come from, what selection mechanisms produced it, who is in it, who is missing, and how do these compositional patterns affect the outputs you're seeing? The AI's outputs reflect its training data, and the training data is a sample drawn by historical selection mechanisms, not a neutral repository of human knowledge.


This closes the Diagnostic Card at 22 entries.


## 22.12 The Synthesis Principle


We've spent 22 chapters building diagnostic vocabulary for reading data-driven claims. The cumulative principle is simple to state and worth fixing in memory.


**The most important statistical move on any dataset, classical or modern, is recognizing what bias the data contains before doing any math on it.**


The principle applies to:


- Sample-vs-population issues (Chapters 1–9).
- Observational data (Chapters 10–14).
- Measurement and missing data (Chapters 15–17).
- Survivor-skewed data (Chapter 18).
- Algorithmic decisions (Chapter 19).
- Published research literature (Chapter 20).
- Big data and social media (Chapter 21).
- AI training data (Chapter 22).


In every case, the data is a sample. The sample has selection mechanisms. The mechanisms produce biases. The biases distort what the data appears to show.


The diagnostic discipline asked across the book has been a single question, repeated with different specifics: *what is the gap between the data and the underlying reality, and is it large enough to invalidate the conclusion?*


This question is the load-bearing statistical move. Computations after this question can be sophisticated and useful. Computations before this question can be precisely wrong.


## 22.13 The Diagnostic Card — Full List, in Three Tiers


For final reference, here is the complete 22-question Diagnostic Card. A natural question after reading the list is: "do I really apply all twenty-two to every news article?" The answer is no. The cards split into three usage tiers, and the tier tells you when to invoke each one.


**Tier 1 — Ask of any number, every time (6 cards: 1, 2, 3, 5, 6, 10).** These are the entry questions. They're cheap to ask and almost always reveal something. If you only ever remember six of these cards, remember Tier 1.


**Tier 2 — Ask whenever the claim is quantitative or comparative (7 cards: 4, 7, 8, 11, 15, 17, 18).** These come up in most studies. Apply them when you've passed Tier 1 and the answer to "what kind of data is this?" is "more than a back-of-envelope estimate."


**Tier 3 — Ask when the domain triggers them (9 cards: 9, 12, 13, 14, 16, 19, 20, 21, 22).** These are conditional. Card 9 (stratified/cluster designs) only fires when the study uses a complex probability design. Card 12 (randomization details) fires only for experiments. Card 13 fires only for clinical or educational treatment-effect studies. Card 16 fires only for surveys. Cards 19–22 fire only for algorithmic, research-literature, big-data, or AI claims. Skip them when they don't apply; insist on them when they do.


The full list:


1. **Population/sample** *(Tier 1)*: What population is the claim about, and what sample produced the number?
2. **Variability/bias** *(Tier 1)*: Is the worry variability (more data helps) or bias (more data doesn't)?
3. **Parameter/statistic** *(Tier 1)*: Is the reported number a parameter (population truth) or statistic (sample estimate)?
4. **Non-sampling error sources** *(Tier 2)*: Are the four non-sampling errors — coverage, response, nonresponse, processing — each separately considered? (Sampling error is already covered by Card 2.)
5. **Random sampling** *(Tier 1)*: Was the sample drawn by a probability mechanism with known selection probabilities?
6. **Selection bias** *(Tier 1)*: What mechanism connected being in the sample to the outcome being studied?
7. **Voluntary response** *(Tier 2)*: Did the participants choose to be in the sample, and does that correlate with the outcome?
8. **Undercoverage/nonresponse** *(Tier 2)*: Is any well-defined subgroup of the target population systematically absent?
9. **Stratification/clustering** *(Tier 3)*: For complex designs, was the inference design-aware?
10. **Observational/experimental** *(Tier 1)*: Did the researchers assign the exposure, or did participants come with it?
11. **Lurking variables** *(Tier 2)*: What third variables could plausibly be associated with both exposure and outcome?
12. **Randomization** *(Tier 3)*: For experiments, was randomization used, and are external validity, attrition, contamination addressed?
13. **Confounding by indication** *(Tier 3)*: Is treatment assignment correlated with baseline characteristics that predict the outcome?
14. **Simpson's paradox** *(Tier 3)*: Does the within-subgroup pattern run the same direction as the aggregate?
15. **Measurement** *(Tier 2)*: What instrument or protocol produced the recorded numbers, and is it reliable and valid?
16. **Question wording** *(Tier 3)*: How was the question worded, and what does the wording invite the respondent to do?
17. **Missing data** *(Tier 2)*: What fraction is missing, and is the missingness MCAR, MAR, or MNAR?
18. **Survivorship** *(Tier 2)*: Whose data didn't make it into the dataset, and why?
19. **Training data origin** *(Tier 3)*: For algorithmic systems, where did the training data come from, and how were the labels generated?
20. **P-hacking/publication** *(Tier 3)*: Was the analysis pre-registered, and how many other analyses were possible?
21. **Big-data compounding** *(Tier 3)*: For large-data studies, do multiple bias mechanisms operate simultaneously, and what does the data actually represent?
22. **AI training data** *(Tier 3)*: For AI outputs, what selection mechanisms produced the training data, and how do compositional patterns affect outputs?


## 22.14 Exercises


### Concept Check


**Q1.** Pick a recent AI-generated output you've seen (from a chatbot, search-engine summary, or AI tool). Apply at least three cards from the Diagnostic Card to assess its likely reliability.


Hint
The most relevant cards are usually about training data and confidence.


**Answer:** A sample analysis: a chatbot's summary of a niche academic topic.


*Card #19 (Training data origin)*: The chatbot's training data was scraped from publicly accessible Internet sources, supplemented by licensed materials. The composition reflects what was digitally accessible, which over-represents popular topics and under-represents specialized academic literature.


*Card #11 (Lurking variables)*: The chatbot's apparent expertise on the topic depends on the density of training data on that topic. If the topic is well-represented in popular Wikipedia and review articles, the chatbot will sound knowledgeable. If the topic is mostly discussed in specialized journals not well-represented in the training data, the chatbot's summary may be confidently wrong.


*Card #17 (MNAR)*: Recent academic developments (post-training-cutoff) are absent. The chatbot may give an outdated picture of the field.


The diagnostic conclusion: the summary is likely accurate on broad strokes but potentially wrong on specifics, especially specifics in recent specialized literature. Independent verification is appropriate.


**Q2.** Why is the Diagnostic Card framework applicable to AI training data, even though it was developed for classical statistical research?


Hint
Both AI training and classical statistics rely on data sampling.


**Answer:** Because AI training is a kind of sampling. The training corpus is a sample drawn from the universe of possible text by specific selection mechanisms. The selection mechanisms produce biases. The AI learns the biases along with the patterns.


The diagnostic discipline for any sample applies: identify the frame, the selection mechanisms, the missing units, the measurement issues. The AI's outputs reflect these upstream choices.


Classical statistics methodology was developed around the question "what can we infer from a sample about a population?" AI methodology is a more complex but structurally similar version of the same question. The vocabulary and discipline carry over.


The deeper point: AI outputs are statistical outputs. They are predictions from a model fit on training data. The methodology for evaluating predictions is the same methodology we've been building throughout the book.


**Q3.** State the synthesis principle of the book in your own words.


Hint
What single statement captures the diagnostic discipline you've been learning?


**Answer:** The most important statistical move on any dataset is to identify the biases in the data before doing any analysis. Without this step, even sophisticated analyses produce precise but biased results. The bias-identification discipline applies to all kinds of data — survey, observational, algorithmic, AI — and the same vocabulary works across domains. Data isn't neutral; it's the result of selection mechanisms, and the mechanisms are what determine what conclusions the data supports.


### Application Problems


**Q1.** A consultancy proposes to use an AI tool to make hiring recommendations for a corporate client. The tool was trained on a corpus of "successful hires" from previous corporate-recruitment data.


(a) Apply Cards #1, #6, #11, #19 to this proposal.


(b) Identify the most plausible biases in the AI's recommendations.


(c) What would responsible deployment of this AI require?


Hint
The tool is trained on past hiring decisions, which themselves may be biased.


**Answer:**


(a) Card applications:


- *Card #1 (Population/sample)*: The target population is "candidates the company would want to hire." The training sample is "past hires labeled as successful." The gap: past hires reflect past hiring decisions, which were themselves selective. Candidates who applied but weren't hired, or who were hired but labeled unsuccessful, are not represented in the same way.


- *Card #6 (Selection bias)*: Past hires were selected by past hiring committees, who may have systematic biases (preferences for certain backgrounds, demographics, communication styles). The AI inherits these biases.


- *Card #11 (Lurking variables)*: "Success" was likely measured by performance ratings or promotion decisions, which themselves can be biased. The AI is learning to predict the biased success measures.


- *Card #19 (Training data origin)*: The training corpus is a non-random sample of corporate hires. The composition reflects who got hired (and into which roles) at this company over the data window.


(b) Plausible biases:


- The AI will recommend candidates who look like past successful hires, which means it will under-recommend candidates who are different from the historical pattern.
- The AI will encode the company's historical demographic patterns, which may be biased.
- The AI may use proxies for sensitive attributes (educational institution, geographic location, name patterns) without explicit reference to them.


(c) Responsible deployment:


- Audit the AI's recommendations across demographic groups for disparate impact.
- Compare the AI's recommendations to a human-reviewed sample to identify systematic errors.
- Use the AI as a screening tool with human review, not as the sole decision-maker.
- Track the success of AI-recommended hires after deployment, with monitoring for diverging outcomes across groups.
- Be prepared to modify or discontinue the AI if disparate impacts cannot be reduced.


The clean position: the AI is useful as an input to decisions, not as the final decision-maker. The training-data biases require human oversight.


**Q2.** Apply at least 5 cards from the Diagnostic Card to a recent news report you encountered about a claim with quantitative evidence. The claim could be about a study finding, a poll result, a benchmark score, or a corporate report.


Hint
Pick a real example. Walk through the cards systematically.


**Answer:** Sample analysis: a news report claiming "Remote-working employees show 22% higher productivity than office-working employees, based on a study of 5,000 workers."


*Card #1 (Population/sample)*: The target population is "all employees." The sample is 5,000 workers, presumably selected by some mechanism. Were they self-selected for remote work? Were they assigned? The framing matters for interpretation.


*Card #6 (Selection bias)*: If workers chose between remote and office work, they self-selected. People who prefer remote work and are productive remotely are over-represented in the remote arm. Office workers similarly self-selected.


*Card #11 (Lurking variables)*: Many. People who work remotely may differ from office workers in personality (introverted, self-directed), job type (creative, individual-contributor), seniority (more senior workers have more remote-work freedom), and family situation.


*Card #15 (Measurement)*: "Productivity" was measured how? Self-reported productivity, manager-rated productivity, output volume, output quality? Each has its own biases. The 22% may reflect the measurement, not the underlying productivity.


*Card #18 (Survivorship)*: Workers who couldn't make remote work succeed and quit, or who were fired, are not in the data. Workers who couldn't tolerate office work and left are similarly absent. The sample is survivor-biased on both sides.


*Card #11 + Card #15*: The 22% gap could reflect (i) actual productivity differences from remote work, (ii) selection of who chose remote work, (iii) measurement-instrument differences. Disentangling them requires methodologically careful design.


A defensible conclusion: the 22% is a real observation about the surveyed workers, but the interpretation as "remote work causes 22% higher productivity" requires assumptions that are likely not satisfied. The underlying causal effect of remote work on productivity is probably much smaller (or possibly even slightly negative) once selection is removed.


### Think Deeper


**Q1.** Apply the Diagnostic Card framework to a question outside the typical statistical research context. For example: a corporate report about employee turnover. A government statement about public approval of a policy. A historical analysis of a war or economic crisis. Show how the same vocabulary applies.


**Discussion:** Let's apply to a historical analysis claim: "The economic recovery after the 2008 financial crisis was strongest in regions that diversified into technology and weakest in regions that remained dependent on manufacturing."


The claim is associational and partly causal. Apply the cards:


*Card #1 (Population/sample)*: The target population is "regions." The sample is the regions studied, presumably U.S. metropolitan areas or counties. The gap depends on the inclusion criteria.


*Card #6 (Selection bias)*: How were regions selected for analysis? Regions that had data available (large enough metro areas with administrative records) are over-represented. Smaller or less-documented regions are absent.


*Card #11 (Lurking variables)*: Many. Regions that diversified into technology may have had pre-existing characteristics (workforce education, infrastructure, business climate) that predisposed both diversification AND recovery. The diversification and the recovery may share a common cause.


*Card #15 (Measurement)*: "Strength of recovery" was measured how? GDP growth, employment, wage growth, asset prices? Each gives a different picture.


*Card #18 (Survivorship)*: Regions that lost population or merged into other regions during the recovery are differentially counted.


*Card #19 (Algorithmic / data choices)*: The analysis used specific economic data sources (BLS, Census, BEA). The data has its own coverage and measurement biases.


*Card #20 (P-hacking)*: Multiple comparisons across regions, time periods, and indicators were probably made. The selected comparison (the one cited) may be one of many.


The diagnostic conclusion: the claim is partly supported but mixes association (which is observable) with causation (which requires stronger assumptions). The full framework reveals multiple sources of bias in the underlying analysis.


This kind of analysis is informative but should be read with the same diagnostic care as a clinical study. The data has biases; the interpretation must address them.


**Q2.** Reflect on the entire book. Which of the 22 cards do you find most often overlooked in popular discussions of data and statistics? Why?


**Discussion:** A reasonable answer might focus on cards 4 (multiple error sources), 11 (lurking variables), 17 (missing data), and 18 (survivorship).


Card #4 is often overlooked because popular reports of margins of error address only sampling variability. The other four error types (coverage, response, nonresponse, processing) are usually ignored.


Card #11 is often overlooked because observational claims are routinely interpreted causally. Popular writing presents associations as causes without addressing the lurking-variable question.


Card #17 is often overlooked because missing-data discussions are technical. Popular reports rarely engage with what fraction of the original sample was missing or whether the missingness mechanism affects the result.


Card #18 is often overlooked because survivorship is invisible. The popular framing focuses on the cases that survived; the cases that didn't are out of mind.


These four together account for much of the gap between methodological best practice and popular interpretation of data-driven claims. A reader who systematically applies these four cards will be better-informed than most journalists, most opinion writers, and many practitioners.


The deeper point: the Diagnostic Card is not just for AP Statistics tests. It is a practical tool for daily reading of data-driven claims in any domain. The 22 questions can be asked of any number, and the answers are usually informative. The cumulative discipline of asking them is what the book has been training.


For a student looking forward: the discipline applies across professions and across topics. Whether you become a doctor, a lawyer, a journalist, a business leader, a public-health official, a researcher, or a citizen, you will encounter data-driven claims. The Diagnostic Card lets you read them with informed skepticism. That skepticism is one of the most valuable intellectual habits you can develop.


## Chapter Summary


This chapter closed the book by framing AI training data as a sampling problem in the AP Statistics tradition. The AI's training corpus is a sample drawn by historical selection mechanisms, with all the same kinds of biases as any other sample. The diagnostic vocabulary we've built applies directly.


We applied the Diagnostic Card vocabulary to AI training data, with full treatment of the three cards most AI-distinctive (#11 topic-density confounding apparent competence, #17 MNAR for post-training-cutoff and restricted content, #19 training-data origin) and explicit callback to Chapter 21 §21.6 for the cards whose application is structurally the same as in the social-media case. Through these we identified selection mechanisms (Internet access, content creation, public-vs-private status, filtering, licensing, crawl reach), representation biases (compositional patterns producing output biases), measurement and label quality (RLHF rater feedback), confounding by topic (training-data density correlating with apparent competence), missing data (recent, private, restricted content absent), and survivorship (content that didn't survive selection).


We added Card #22 to the Diagnostic Card, closing it at 22 entries. The full list was provided for final reference.


We stated the synthesis principle of the book: **the most important statistical move on any dataset, classical or modern, is recognizing what bias the data contains before doing any math on it.**


This principle generalizes across all the types of data we've studied — sample-vs-population issues (Chs 1–9), observational data (Chs 10–14), measurement and missing data (Chs 15–17), survivor-skewed data (Ch 18), algorithmic decisions (Ch 19), published research literature (Ch 20), big data and social media (Ch 21), and AI training data (Ch 22). The discipline is the same; the specifics vary. The 22-question Diagnostic Card provides the framework.


The book's pedagogical goal was to train the AP Statistics free-response skill of design judgment. The same skill is the discipline of reading any data-driven claim with informed care.


The final question to carry forward: when you see a number, ask first what population it's about and what sample produced it. The answer often determines what the number means. The Diagnostic Card makes the answer systematic. Combined with the computational tools you'll learn in Book 2 (`ap-stats-inference-en`), this gives you the full statistical toolkit for engaging with the data-driven world.


This concludes the main text. Two appendices follow — Appendix B (§22.15) is a worked AP-format free-response question demonstrating the Card vocabulary deployed under exam conditions; Appendix C (§22.16) is a short Further Reading list, entry points by layer for readers who want to go past where this book stops.


---


## 22.15 Appendix B — A Worked AP-Format Free-Response Question


The AP Statistics exam typically includes one or two study-design free-response questions in the Q1 and Q4 slots. This appendix walks through one such question end-to-end: study description, four-part prompt, model response, and a four-point AP-style scoring rubric. The point is not to memorize the answer but to see how the diagnostic vocabulary developed in this book lands on the page under exam conditions.


### The scenario


A suburban school district is evaluating whether a new "growth-mindset" curriculum improves students' end-of-year mathematics performance. The district has 12 high schools of broadly similar size. In the fall of 2023, the principals of six of these schools volunteered their schools to adopt the curriculum after attending an optional district-organized training workshop. The remaining six schools continued with the existing mathematics curriculum.


At the end of the 2023–2024 academic year, the district compared end-of-year standardized mathematics scores across all 12 schools. Each school's average was computed across all of its 9th-, 10th-, and 11th-grade students who took the standardized test.


The result: the six adopting schools averaged 8 points higher than the six non-adopting schools on the end-of-year test. The district superintendent issued a press release stating that "the growth-mindset curriculum improved student mathematics performance by 8 points" and recommended that the remaining six schools adopt the curriculum the following year.


A parent group asked the district's research office to examine whether the 8-point difference could be attributed to the curriculum.


### The prompts


**(a)** Identify the type of study the district conducted. Explain why the study, as described, cannot by itself support the superintendent's causal claim.


**(b)** Identify two distinct lurking variables that could plausibly produce the 8-point gap even if the curriculum had no actual effect on mathematics performance. For each, explain how the variable would create the observed difference.


**(c)** Describe a randomized design the district could have implemented instead, to more credibly estimate the curriculum's causal effect on mathematics performance. Specify the unit of randomization and justify your choice.


**(d)** Even if the district had implemented the randomized design from part (c), name one additional methodological concern that would still need to be addressed before generalizing the result to a recommendation of district-wide adoption.


### Model response


**(a)** This is an *observational* study. The district did not assign curricula to schools; the six adopting schools chose to adopt after their principals voluntarily attended a workshop, and the comparison is between this self-selected group and the schools whose principals did not attend or chose not to adopt. Because the curriculum was not assigned by the researchers, the 8-point gap may reflect the causal effect of the curriculum, or it may reflect pre-existing differences between the kinds of schools whose principals attend optional workshops and adopt new curricula and the kinds of schools whose principals do not. The data alone cannot separate these explanations.


**(b)** *Lurking variable 1 — Principal engagement / school-level academic culture.* Schools whose principals voluntarily attended an optional workshop and then chose to adopt a new curriculum are likely schools with more engaged leadership and a stronger pre-existing culture of academic improvement. Such schools likely had higher mathematics performance to begin with, and would have outperformed the non-adopting schools regardless of which curriculum they used. The 8-point gap may reflect the principal-engagement difference, not the curriculum.


*Lurking variable 2 — Student-body baseline.* Schools that volunteer to pilot new programs often serve student populations with different baseline characteristics (socioeconomic status, prior preparation, family resources) than non-volunteering schools. If the adopting schools' students had higher baseline mathematics preparation, they would score higher on the end-of-year test independent of the curriculum.


**(c)** *Cluster-randomized design at the school level.* Identify the 12 schools that are eligible (e.g., have leadership willing to teach either curriculum), and randomly assign 6 to the new growth-mindset curriculum and 6 to the existing curriculum, using a chance device such as a random number generator. Each school as a whole teaches its assigned curriculum to all 9th- through 11th-grade mathematics students. At the end of the year, compare end-of-year scores between the two groups.


The unit of randomization should be the *school*, not the individual student, because the curriculum is taught at the school level (a school cannot easily teach two curricula in the same classroom or department), and within-school contamination between students assigned to different curricula would be substantial. Random assignment at the school level balances both observed and unobserved school-level characteristics (principal engagement, student-body baseline, resources) across the two arms in expectation. In the randomized design, whatever gap is observed at the end of the year can be attributed to the curriculum rather than to the schools' pre-existing differences. (Note: the original observational 8-point gap was the value to be *explained*, not estimated; the randomized design produces a new estimate, not a re-measurement of the same number.)


**(d)** *External validity.* The 12 schools in the district may not be representative of schools in other districts. Even with random assignment producing a clean causal estimate for these 12 schools, generalizing the result to recommending district-wide adoption in a different district (with different student demographics, teacher preparation, or implementation support) requires the assumption that the curriculum's effect is similar in those settings. Without evidence from a broader range of schools, the causal claim within the trial does not automatically license generalization beyond it.


(Other acceptable answers for (d) include: attrition / non-compliance if some schools assigned to the new curriculum reverted to the old one mid-year; measurement-instrument issues if the standardized test itself is sensitive to one curriculum's content style; teacher-effect confounding if the teachers in adopting schools also receive coaching the control schools do not; lack of blinding of test scorers if scoring involves judgment; the difference between average effects and effects for specific student subgroups; and **low statistical power** — with effective n = 12 schools, the cluster-randomized design has limited ability to detect curriculum effects smaller than roughly 5–10 points, so a "null" result would be inconclusive rather than evidence the curriculum doesn't work. The cluster-randomization machinery from Chapter 9 §9.2 applies here: the effective sample size is the number of clusters, not the number of students, because students within a school share teachers and peer environment.)


### Scoring rubric (4-point AP-style)


Each part is scored Essentially Correct (E), Partially Correct (P), or Incorrect (I). The overall score combines part scores via the AP rubric for study-design questions (typically 4 = essentially correct on all parts; 3 = essentially correct on most parts with at most one P; 2 = essentially correct on at least half; 1 = some understanding; 0 = no understanding).


**Part (a) — E** if the response identifies the study as *observational* AND explains that without random assignment the 8-point gap may reflect pre-existing differences between adopting and non-adopting schools rather than the curriculum's effect. **P** if it identifies observational but only weakly explains why causal inference fails. **I** if it calls the study experimental or asserts the causal claim without addressing alternative explanations.


**Part (b) — E** if the response identifies *two* distinct lurking variables AND for each gives a mechanistic explanation linking the variable to both the adoption decision and the test-score outcome. **P** if it identifies two variables but only explains one mechanism, or identifies one strong lurking variable with a clear mechanism. **I** if it lists generic concerns (e.g., "sample size," "noise") without identifying actual confounders.


**Part (c) — E** if the response specifies *random assignment* of curricula AND specifies the *school* (not the student) as the unit of randomization AND justifies the school-level unit with reference to contamination or curriculum implementation. **P** if it specifies random assignment but at the wrong unit or without justification, or if it specifies the right unit but doesn't connect to contamination/implementation. **I** if it does not specify random assignment, or proposes a design that does not address the lurking variables identified in (b).


**Part (d) — E** if the response identifies a specific methodological concern that randomization at the school level does *not* address (external validity, attrition, non-compliance, measurement, teacher confounding, blinding, subgroup effects, low statistical power from few clusters) AND briefly explains why randomization does not fix it. **P** if the concern is named but the explanation is weak. **I** if the concern is generic ("the curriculum might not work") or already addressed by the proposed randomization.


### What this question tests


This question is built around Cards #1 (population/sample), #6 (selection bias at the school-volunteering stage), #10 (observational vs. experimental), #11 (lurking variables), and #12 (randomization, including what it does not fix). A reader who has internalized Cards #1–#22 from this book has all the vocabulary the rubric rewards. The rubric specifically does not reward vocabulary alone; it rewards mechanistic explanation. Naming "selection bias" without explaining the mechanism scores P, not E. Naming "lurking variable: socioeconomic status" without explaining how SES would create the 8-point gap scores P. The discipline this book has been training — *describe the mechanism, don't just label it* — is exactly the discipline the AP scoring guide rewards.


A reader practicing for the exam should work through Application Problems from Chapters 10–14 (Layer III, where study-design questions concentrate) and Chapters 6, 15, and 18 (where selection mechanisms and measurement questions appear) with the same "mechanism, not label" discipline. The Card is the scaffold; the explanation of why each card matters in the specific case is what earns the score.


---


## 22.16 Appendix C — Further Reading


This book is a companion, not a final destination. Readers who want to go deeper into specific topics will find the following starting points useful. Each entry includes a short note on what the work offers that this book did not.


### Layer II — Sampling


- **Sharon L. Lohr, *Sampling: Design and Analysis* (4th ed., CRC Press, 2021).** The standard graduate textbook on probability-sampling theory and practice. Stratified, cluster, multistage, and adaptive designs are treated in mathematical detail.
- **Robert M. Groves, Floyd J. Fowler Jr., Mick P. Couper, James M. Lepkowski, Eleanor Singer, Roger Tourangeau, *Survey Methodology* (2nd ed., Wiley, 2009).** Comprehensive treatment of survey design including frame construction, coverage and nonresponse, mode effects, and weighting. The reference work for serious survey research.


### Layer III — Causal Inference


- **Judea Pearl and Dana Mackenzie, *The Book of Why* (Basic Books, 2018).** Accessible book-length introduction to DAGs, the do-operator, and counterfactual reasoning. Reads as the popular version of Pearl's technical work.
- **Miguel A. Hernán and James M. Robins, *Causal Inference: What If* (CRC Press, 2020; free PDF at the authors' Harvard site).** Graduate-level systematic causal-inference textbook. Treats DAGs, potential outcomes, IP weighting, structural nested models, and instrumental variables with care. Frequently updated.
- **Stephen L. Morgan and Christopher Winship, *Counterfactuals and Causal Inference: Methods and Principles for Social Research* (2nd ed., Cambridge UP, 2014).** Social-science-oriented treatment of causal inference, with extensive worked examples from sociology and economics.


### Layer IV — Measurement and Missing Data


- **Roderick J. A. Little and Donald B. Rubin, *Statistical Analysis with Missing Data* (3rd ed., Wiley, 2019).** The standard reference on MCAR/MAR/MNAR, multiple imputation, and selection models. Mathematical but readable.
- **John Cairney, David L. Streiner, Geoffrey R. Norman, *Health Measurement Scales: A Practical Guide to Their Development and Use* (6th ed., Oxford UP, 2024).** Practical treatment of reliability, validity, and item-response theory for measurement instruments. Especially useful for readers working with surveys or clinical scales.


### Layer V — Modern Data and Algorithmic Decisions


- **Solon Barocas, Moritz Hardt, Arvind Narayanan, *Fairness and Machine Learning: Limitations and Opportunities* (MIT Press, 2023; full text free at fairmlbook.org).** Comprehensive treatment of algorithmic fairness, including representation, label, and feature biases. The reference work for the upstream-data-choice framing of Chapter 19.
- **Matthew J. Salganik, *Bit by Bit: Social Research in the Digital Age* (Princeton UP, 2018; full text free at bitbybitbook.com).** Modern social research using digital data — observing behavior, asking questions, running experiments, mass collaboration. Complements Layer V by treating digital data as a research instrument.


### Replication, Publication Bias, Research Practice


- **Stuart Ritchie, *Science Fictions: How Fraud, Bias, Negligence, and Hype Undermine the Search for Truth* (Metropolitan Books, 2020).** Accessible critique of the modern published-research literature. The lay companion to the replication-crisis literature.
- **Eric Loken and Andrew Gelman, "Measurement error and the replication crisis," *Science* 355:584–585, 2017.** Short paper on how measurement noise, combined with selection on significance, systematically inflates published effect sizes. Required reading for anyone interpreting single-study findings.
- **John P. A. Ioannidis, "Why Most Published Research Findings Are False," *PLoS Medicine* 2(8):e124, 2005.** The foundational replication-crisis paper. Argues that, for typical research designs and prior probabilities, the majority of published positive findings are false. Heavily cited and still debated.


### AI Training Data and Modeling Critique


- **Emily M. Bender, Timnit Gebru, Angelina McMillan-Major, Shmargaret Shmitchell, "On the Dangers of Stochastic Parrots: Can Language Models Be Too Big?" *FAccT '21* (2021).** Foundational critique of large language model training data composition. The conceptual ancestor of Chapter 22's framing.
- **Abeba Birhane, Pratyusha Kalluri, Dallas Card, William Agnew, Ravit Dotan, Michelle Bao, "The Values Encoded in Machine Learning Research," *FAccT '22* (2022).** Empirical examination of what ML papers actually optimize for and what values they encode. Useful for the methodological-culture dimension of Layer V.


---


This is the end of the book. May the Diagnostic Card serve you well.


---


*© SocraLab. This book is published exclusively on [Socratopia](https://socratopia.app) and is intended for personal learning use only. Reproduction, redistribution, or commercial use of this content — in whole or in part — is prohibited without written permission from SocraLab LLC.*

© Socratopia — socratopia.app← PreviousSocial-Media and Big-Data Studies — When Bias Mechanisms Compound•*This is where the book ends — may the Diagnostic Card serve you well out in the wild. Next time a number or an AI answer makes you hesitate, bring it back and we'll run the Card together, just like we did here.

Download FreeSocratopia · No reading required · No language barrier

---