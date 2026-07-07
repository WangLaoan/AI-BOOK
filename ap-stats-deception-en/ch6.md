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