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