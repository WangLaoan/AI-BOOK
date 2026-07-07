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