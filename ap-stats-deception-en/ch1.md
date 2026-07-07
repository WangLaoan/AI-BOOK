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