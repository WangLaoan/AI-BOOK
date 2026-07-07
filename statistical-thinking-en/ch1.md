# Chapter 1: The Problem of Inference


Imagine you are a doctor in 1847, and you have just noticed something strange. In your hospital's maternity ward, women who give birth in the wing staffed by medical students die of fever at a rate of about 10%. In the adjacent wing, staffed by midwives, the rate is about 4%. You have been watching this pattern for months. The women can see the difference in mortality rates too — some of them beg on their knees not to be admitted to the doctors' wing.


You are Dr. Ignaz Semmelweis, and you are about to confront one of the most fundamental challenges in all of human reasoning: you have a pattern in your data, but you do not know what it means. Is the difference real, or is it a fluke? If it's real, what causes it? Is there anything you can do about it?


Semmelweis eventually hypothesized that doctors were transmitting "cadaverous particles" from autopsy rooms to birthing mothers (this was before germ theory). He instituted mandatory handwashing and the mortality rate in his ward dropped to under 2%. He had the right answer. And yet the medical establishment rejected him, dismissed his evidence, and he died in a psychiatric asylum — arguably from the very infection he had spent his career trying to prevent.


The Semmelweis story is not just a tragedy about institutional resistance to new ideas. It is a story about inference: the extraordinarily difficult problem of drawing reliable conclusions from incomplete, noisy, and potentially misleading data. Statistics is the discipline that tries to do this carefully.


## 1.1 What Statistics Actually Is


Here is the honest definition: statistics is the science of learning from data under uncertainty.


That sounds simple, but each word hides enormous depth.


*Learning* — we are not just describing what we observed. We want to draw conclusions that extend beyond our data. Semmelweis did not just want to say "in my ward, in 1847, handwashing reduced mortality." He wanted to say something true about infection, doctors, and patients everywhere. This leap from the data we have to conclusions about the world is called **inference**.


*From data* — we start with observations. Numbers, measurements, recorded events. But data is not truth — it is a filtered, incomplete, noisy shadow of reality. The data Semmelweis had was mortality counts in two wards over a few years. He could not observe the bacteria. He could not run a controlled experiment. He had to reason from the shadow.


*Under uncertainty* — we almost never have all the data. We sample. We measure imperfectly. We observe correlations but not causes. The world is staggeringly complex and we can only glimpse pieces of it. Statistics is the discipline for making rigorous statements despite this irreducible uncertainty — not pretending the uncertainty doesn't exist, but quantifying it honestly.


### Definition: Statistical Inference


**Statistical inference** is the process of using observed data — a sample — to draw conclusions about an unobserved population or data-generating process, always accompanied by an honest accounting of the uncertainty in those conclusions.


In plain language, this means: we look at what we have, and we try to say something true about what we didn't — or couldn't — observe. And we try to say how confident we should be.


This is what separates statistics from mere description. Saying "47% of the people in my survey prefer option A" is description. Saying "47% ± 3% of the population prefers option A, with 95% confidence" is inference. The second statement sticks its neck out. It says something about people you didn't survey, with explicit acknowledgment that you might be wrong.


### The Two Questions Statistics Asks


Every statistical problem is built from two questions:


**Question 1: What is the signal?** Underneath the noise, the randomness, the measurement error — is there a real pattern? Did the handwashing actually reduce mortality, or did the mortality rate happen to fall for unrelated reasons? Is the new drug actually better, or did we just get lucky in our trial?


**Question 2: How strong is our evidence?** Even if the signal is real, how confident should we be? How much data did we collect? How noisy was the measurement? What assumptions did we make, and what if they are wrong?


The history of bad statistics — and there is a great deal of it — is mostly the history of people answering Question 1 without seriously asking Question 2. Finding a pattern in data and declaring it real, without asking whether random noise could have produced the same pattern. We will see this failure mode again and again throughout this book.


## 1.2 Why Human Intuition Fails at Statistical Reasoning


Here is an uncomfortable truth: human beings are systematically, predictably terrible at statistical reasoning. This is not a character flaw — it is a feature of how our minds evolved. But it means that statistical thinking requires genuine intellectual effort to override our defaults.


Let's look at some of the ways intuition leads us astray.


**The availability heuristic**: We judge the probability of an event by how easily examples come to mind. After a plane crash receives heavy news coverage, people dramatically overestimate the danger of flying. After your neighbor's house is burgled, you overestimate local crime rates. The frequency of mental images is not the same as the frequency of events — but our brains treat them as if they were.


**Anecdotal reasoning**: "My grandfather smoked a pack a day and lived to 95." This single data point feels powerful because it is vivid and personal. But it is exactly one observation from a distribution with enormous variance. The statistical question is not "can you find someone who smoked heavily and lived long?" but "what is the distribution of lifespans across all heavy smokers compared to all non-smokers?" Our intuition grabs the memorable exception; statistics asks about the whole distribution.


**Confusing correlation with causation**: Ice cream sales and drowning rates are positively correlated. Eating ice cream does not cause drowning. Both are driven by a third variable — hot weather. Our minds want every correlation to be a causal story, because causal stories are how we navigate the world. But the world is full of coincidental correlations, especially in large datasets. We will spend considerable time in this book on the machinery required to distinguish the two.


**The clustering illusion**: We see patterns in random data. If you flip a fair coin 20 times, you will very likely see a run of four or five heads in a row. This feels impossible, but it is not just probable — it is expected. We evolved to find patterns because in our ancestral environment, patterns in sensory data often meant something important (a predator hiding in the foliage). Now this pattern-seeking fires on random noise too, and we invent explanations for coincidences.


**Base rate neglect**: Suppose a disease affects 1 in 1000 people, and there is a test for it that is 99% accurate. You test positive. What is the probability you have the disease?


Most people say "99%" or some large number. The correct answer is about 9%. We will work through exactly why in Chapter 3, but the intuition is this: the test generates false positives at 1% rate, and since the base rate is so low (only 1 in 1000 people have the disease), those rare true positives are vastly outnumbered by false positives among all the healthy people who test positive. The base rate — how common the disease is — is invisible to intuition but crucial to the correct calculation.


### Common Misconception


**Misconception: More data always gives you the right answer.**


This is comforting but false. More data reduces sampling noise, which is good. But data cannot save you from systematically wrong questions, biased samples, or misspecified models. Semmelweis was right with limited data. Researchers in the 20th century ran massive studies "proving" that margarine was healthier than butter, because they were asking the wrong question (saturated fat vs. trans fat, not animal fat vs. plant fat). Large sample sizes let you be confidently wrong. The quality of reasoning matters as much as the quantity of data.


The other version of this misconception: "You can't argue with data." Yes, you can — and you should. Data is collected, filtered, coded, cleaned, and analyzed by human beings who make choices at every step. Those choices embed assumptions, biases, and sometimes errors. A critical statistician does not accept data as a neutral record of reality; she asks how it was collected, what might be missing, and what the collection process might have distorted.


## 1.3 The Structure of a Statistical Problem


Before picking up any statistical tool, a careful analyst identifies the following components:


**The population**: What is the complete set of things you want to draw conclusions about? All adult Americans? All clinical trial patients who would qualify for a given drug? All image classification tasks an AI system might face? The population is almost never fully observed — that is what makes inference necessary.


**The sample**: What did you actually observe? Is it representative of the population? How was it collected? A sample collected via convenience (asking people at a shopping mall) is very different from a properly randomized sample, and the inferences you can draw from each are very different.


**The quantity of interest (estimand)**: What specific quantity about the population do you want to estimate? "Is this drug effective?" is not a statistical question — it is too vague. "What is the difference in 5-year survival rates between patients who receive this drug and patients who receive the standard of care, in the population of adults over 50 with Stage II breast cancer?" — that is a statistical question. Precision about the estimand forces clarity about what you actually want to know.


**The model**: A statistical model is a mathematical description of how the data might have been generated. When you assume that test scores are normally distributed, or that the probability of a click follows a logistic regression, you are making a modeling assumption. Models are always wrong in some sense — they simplify reality by design. The statistician George Box captured this with the famous line: "All models are wrong, but some are useful."


**Sources of uncertainty**: Where does the noise come from? Random sampling variation? Measurement error? Missing data? Unmeasured confounders? Different sources of uncertainty require different treatments. Ignoring them leads to overconfidence.


### The Map Is Not the Territory


Here is a metaphor that will serve you throughout this book: **a statistical model is a map, not the territory**.


A map of a city is useful precisely because it is simpler than the city. It leaves out buildings, trees, fire hydrants, and the smell of the bakery on 5th Street. Its simplifications are features, not bugs — without them, the map would be useless. But if you mistake the map for the city, you will get lost. A map with a straight road does not mean the road is actually straight; it might have curves the mapmaker chose to omit.


Statistical models are the same. A model that assumes data is normally distributed is a useful simplification that enables powerful inference — as long as the data is roughly normal. If the data has heavy tails (think financial returns, earthquake magnitudes, or pandemic spread), the normal model is a misleading map. The conclusions it generates may be wildly wrong.


Throughout this book, we will pay careful attention to model assumptions. Not to be pedantic, but because knowing when your model fails is what separates a statistician from a formula-applier.


## 1.4 What AI Changes — and What It Doesn't


We are living through a remarkable moment: AI systems can now perform statistical computations that would have required a Ph.D. statistician a decade ago. You can describe a dataset in plain English, ask an AI assistant to run a regression, and get publication-ready output in seconds. You can ask it to check for violations of model assumptions, try alternative specifications, and summarize the results. The computational barriers to statistical analysis have collapsed.


So — what is left for humans to do?


Quite a lot. In fact, the most important parts.


**Formulating the right question**: AI can run any analysis you describe, but it cannot tell you whether you are asking the right question. Should you be estimating a causal effect or a predictive relationship? Should you be controlling for that variable or not? Is the outcome you are measuring actually what you care about? These are judgment calls that require understanding of the problem domain, the data collection process, and the intended use of the results. Getting the question right is harder than running the analysis — and AI cannot do it for you.


**Evaluating assumptions**: Every statistical procedure rests on assumptions. The normal distribution assumption. The independence assumption. The linearity assumption. AI can test some of these, but it cannot evaluate whether an assumption is appropriate for your specific situation. Is the independence assumption reasonable given that your patients come from families? Is the linearity assumption plausible given what you know about the biology? These questions require domain knowledge and statistical judgment that AI does not have.


**Interpreting results in context**: A regression coefficient of 2.3 means nothing in isolation. Is 2.3 units of change in the outcome a lot or a little? Is this a causal effect or an association? Does it replicate in other datasets? What are the practical implications? Context interpretation requires understanding the domain, the literature, the data-generating process, and the intended audience — none of which the AI knows unless you tell it.


**Recognizing when the analysis is wrong**: The most dangerous user of statistical software is one who gets results they do not understand and reports them anyway. AI makes this easier than ever — you can get polished, formatted, confident-looking output without understanding what it means or whether it is valid. The skilled statistician's irreplaceable contribution is knowing when to distrust the output, when to ask a different question, and when to say "we don't have enough information to answer this."


### Common Misconception


**Misconception: If the AI gives a confident answer, it must be right.**


AI systems produce fluent, authoritative-sounding output regardless of whether the underlying reasoning is correct. An AI asked to analyze data may confidently report the results of an inappropriate statistical test, interpret a coefficient causally when it is only associational, or miss a critical confounding variable entirely. The confidence of the output has no relationship to its correctness — the AI does not experience uncertainty the way a careful human statistician does.


This misconception is especially dangerous because it inverts the appropriate epistemic position. The whole point of statistics is to be honest about uncertainty. An AI that hides uncertainty behind confident language is a statistical hazard. We will return to this theme throughout the book, particularly in Part V when we examine AI systems through a statistical lens.


## 1.5 The Statistician's Mindset


Before we proceed to the mathematical machinery of statistics, it is worth naming the mindset that will serve you throughout this book. This is not a set of rules — it is a disposition.


**Calibrated skepticism**: Treat every claim that comes with data with respectful skepticism. Not cynicism — you should update your beliefs when you see good evidence. But you should ask: Is this sample representative? What assumptions is this analysis making? Could random variation explain this pattern? What might the authors have gotten wrong? Calibrated skepticism means being neither credulous nor reflexively dismissive. It means asking for the evidence and evaluating it honestly.


**Comfort with uncertainty**: Good statistical thinking requires accepting that many questions do not have clean answers. "The evidence suggests a positive effect, but it is not conclusive given the sample size and the possibility of confounding" is often the honest answer, and it is more valuable than a false certainty. The statistician who says "I don't know, but here is what I can say and with what confidence" is more trustworthy than the one who always has a definitive answer.


**Attention to the question before the method**: The most common error in applied statistics is jumping to a method before clarifying the question. Students learn about t-tests and go looking for things to t-test. Practitioners learn about machine learning models and fit them to every problem. The question — what exactly are we trying to learn, from what data, for what purpose — must come first. The method follows.


**Respect for the data-generating process**: How data is collected matters enormously. A clinical trial with proper randomization is fundamentally different from an observational study, even if they end up with the same numbers. A survey of Twitter users is not representative of any population you care about. Understanding where your data came from — the process that generated the numbers — is prerequisite to any valid analysis.


These dispositions will not make statistical reasoning easy. But they will help you avoid the most costly mistakes, and they will make you a more reliable consumer and producer of data-based arguments.


## 1.6 Exercises


### Concept Check


**Q1.** What is the difference between *description* and *inference* in statistics? Give a concrete example of each.


**Answer:** Description reports what was observed in the data at hand. Inference draws conclusions about things not directly observed — typically a population from which the data was sampled, or a causal relationship, or a future event.


Example of description: "In our sample of 200 patients, 47% showed improvement after treatment." This statement makes no claim beyond the sample.


Example of inference: "We estimate that 47% ± 4% of all patients with this diagnosis would show improvement after treatment (95% confidence interval)." This statement extends beyond the sample to the population, with explicit acknowledgment of uncertainty.


The inferential statement is more useful — but also more fragile. It depends on assumptions about how the sample was collected, whether it is representative, and whether the measurement was accurate. Good statistics is careful about making these dependencies explicit.


**Q2.** Name three systematic biases in human statistical intuition and explain each briefly.


**Answer:**


1. **Availability heuristic**: We judge how probable something is by how easily examples come to mind. Vivid, recent, or emotionally charged events feel more probable than they are (plane crashes, shark attacks), while common but undramatic events feel less probable (car crashes, heart disease).


2. **Anecdotal reasoning**: We treat a single memorable example as strong evidence about a general pattern. "My uncle smoked and lived to 100" feels like evidence against the dangers of smoking, but a single outlier from a noisy distribution tells us essentially nothing about the distribution's mean.


3. **Base rate neglect**: When evaluating conditional probabilities, we tend to ignore the prior probability (base rate) of the event. We focus on the test's accuracy and forget to ask "but how common is the thing being tested for?" This leads to dramatic overestimation of the significance of positive test results for rare conditions (as we will see in detail in Chapter 3).


**Q3.** A researcher collects data from 10,000 participants and finds a "statistically significant" correlation between a gene and intelligence (p &#x3C; 0.001). A journalist reports: "Gene linked to intelligence discovered." What questions should a careful reader ask before accepting this finding?


**Answer:** Several important questions arise:


- Was the sample representative of the population being described? 10,000 participants from a specific country, age group, or socioeconomic background may not generalize.
- How was "intelligence" measured? IQ tests capture some aspects of cognitive performance but not others. The gene-intelligence correlation depends entirely on how intelligence is operationalized.
- Was this one of many genes tested? If thousands of genetic variants were tested and only one was "significant," that significance is expected by chance (multiple comparisons problem — see Chapter 10).
- What is the effect size? A p &#x3C; 0.001 can come from a tiny, practically meaningless correlation if the sample is large enough. Does the gene explain 0.1% of variance in intelligence or 10%?
- Has it been replicated? A single study, however well-powered, is not reliable scientific knowledge. Has this finding held up in independent samples?
- What mechanism is proposed? A correlation without a plausible biological mechanism should be treated with extra skepticism.


**Q4.** Explain the phrase "All models are wrong, but some are useful" in the context of a specific statistical model.


**Answer:** Take the assumption that people's heights follow a normal distribution. This model is "wrong" in the strict sense: no real distribution is perfectly normal. In practice, human heights have a hard lower bound (you cannot be −2 feet tall), minor skewness, and some outliers that the normal distribution cannot exactly accommodate.


But the model is "useful" because the normal approximation is accurate enough for most purposes. If you want to estimate what fraction of the population is taller than 6 feet, or design doorframes that accommodate 99% of the population, the normal model gives you excellent answers. The simplification is an asset — it allows calculation, comparison, and inference that would be impossible with a more complex model.


The model becomes dangerous when you apply it in contexts where the normal approximation breaks down — for example, in finance, where return distributions have "fat tails" (extreme events are far more likely than the normal distribution predicts). Using a normal model for financial risk led to catastrophic underestimates of rare extreme losses in the 2008 financial crisis. The model was wrong in a way that mattered.


### Application Problems


**Q1.** Consider Semmelweis's situation in 1847. He observed 10% mortality in the doctors' ward and 4% in the midwives' ward. Identify the components of this as a statistical problem: (a) population, (b) sample, (c) quantity of interest, (d) a possible confounding variable, and (e) a source of uncertainty.


Hint
Think about what Semmelweis ultimately wanted to claim vs. what he actually observed. What else might explain the mortality difference besides handwashing?


**Answer:**


(a) **Population**: All women giving birth in hospitals (particularly in European hospitals of that era), or more precisely, all women giving birth in any institution where the doctors moved between autopsy work and maternity care. Semmelweis wanted his conclusion to generalize broadly.


(b) **Sample**: Women who gave birth in the two wards of Vienna General Hospital over the years of observation. This is a convenience sample — not randomly selected from any well-defined population. It is, however, reasonably representative in that women were assigned to wards partly by chance (by which day of the week they arrived).


(c) **Quantity of interest**: The causal effect of handwashing (or, more precisely, of medical staff contact after performing autopsies) on maternal mortality from puerperal fever. Semmelweis wanted to know: does the specific behavior of the doctors cause the mortality difference?


(d) **A possible confounding variable**: The doctors' ward was used for medical student training. One might argue that the doctors were more interventionist (performing more procedures), or that the ward housed more difficult cases, or that the stress of being observed by students affected outcomes. Any of these could explain the mortality difference without invoking cadaverous particles. (In practice, Semmelweis addressed this by noting the mortality difference was specifically driven by infection-related deaths, and the ward composition was not dramatically different. But a critic at the time could legitimately raise confounders.)


(e) **A source of uncertainty**: The data was observational, not from a randomized experiment. Semmelweis could not randomly assign doctors to wash or not wash hands. So he was trying to infer causation from an association — an inherently uncertain enterprise. Additionally, the sample was limited to one hospital over a few years, so sampling variability was an issue: was the 10% vs. 4% difference stable, or could it be a statistical fluctuation?


**Q2.** A data scientist builds an AI system to predict whether a loan applicant will default. The model is trained on 5 years of historical loan data and achieves 94% accuracy on a held-out test set. The bank's CEO declares: "The model is excellent. Let's deploy it." What statistical concerns should be raised before deployment?


Hint
Think about the relationship between historical training data and future conditions. Also think about what "accuracy" hides when outcomes are rare.


**Answer:** Several serious concerns should be raised:


**1. Distributional shift**: The model was trained on 5 years of historical data. If the economic environment, lending standards, or applicant pool changes (as happens in recessions, regulatory changes, or demographic shifts), the model's accuracy on historical data may not predict its accuracy on future data. The test set, drawn from the same historical period, does not capture this risk.


**2. Accuracy hides class imbalance**: If only 5% of loan applicants historically defaulted, a model that simply predicts "no default" for everyone achieves 95% accuracy — yet is completely useless for its stated purpose. "94% accuracy" could mean the model catches most defaults, or it could mean almost nothing. The bank should be asking about precision and recall for the positive class (defaults), not overall accuracy.


**3. The model may perpetuate historical biases**: If historical lending decisions were discriminatory (e.g., loans were denied to certain demographic groups more often), the training data reflects those decisions. A model trained on this data learns to replicate the same patterns — a form of algorithmic discrimination. High accuracy on historical data is consistent with systematic unfairness in deployment.


**4. The question of causation vs. correlation**: The model learned which features predict historical defaults. But features that are predictive in the training data may not be causal. If the credit environment changes, purely correlational features may stop predicting; features with causal relationships are more robust.


**5. How the model's outputs will be used**: A "probability of default" score is statistical inference — it comes with uncertainty. A single threshold (default/no default) applied mechanically ignores that uncertainty. What happens to applicants who score just above the threshold? What is the cost of a false positive (denying credit to someone who would have repaid) vs. a false negative (approving someone who defaults)?


These are statistical questions. The CEO's declaration conflates "high accuracy on historical data" with "the model is ready for deployment," which is an inference the data does not support.


### Think Deeper


**Q1.** Semmelweis had the right answer, gathered real evidence, and was rejected by the medical establishment. Meanwhile, many wrong medical beliefs were accepted for decades. What does this suggest about the relationship between statistical evidence and institutional acceptance of ideas?


**Discussion:** This is a rich and somewhat disturbing question. A few perspectives worth exploring:


The Semmelweis case suggests that statistical evidence, even when compelling, does not automatically produce belief change. Several factors beyond the evidence itself determined what was accepted:


*Social context*: The handwashing hypothesis implicitly accused doctors of killing patients. This was professionally and emotionally unacceptable to the medical establishment. The evidence was threatening to existing identities, not just to existing theories.


*The absence of a mechanism*: Semmelweis could not explain WHY handwashing worked — germ theory had not yet been developed. His contemporaries had no conceptual framework in which "cadaverous particles" made sense. Evidence without a plausible mechanism is easy to dismiss.


*Lack of a formal statistical framework*: Semmelweis presented his data, but there was no agreed-upon method for evaluating its strength. How much evidence was enough? Without formal hypothesis testing, the debate was partly aesthetic — what "felt" convincing.


More broadly, this suggests that statistics does not operate in a social vacuum. Evidence is always interpreted within a community that has prior beliefs, professional interests, and social norms. Good statistical evidence is necessary but not sufficient for belief revision. This is not a counsel of despair — it is a reason to understand the social context of statistical claims, not just their mathematical content.


The follow-up question worth sitting with: are there cases today where the evidence is clear but institutional or social factors are preventing appropriate belief revision? This is not a rhetorical question. The history of science strongly suggests: yes.


**Q2.** We said that statistics is the discipline for "learning from data under uncertainty." But couldn't you argue that all of science does this, not just statistics? What does statistics specifically contribute that other scientific disciplines do not?


**Discussion:** This is a genuinely interesting conceptual question. It is true that all empirical science learns from data under uncertainty — physics, biology, psychology, economics, all of it.


What statistics specifically contributes is the *formal quantification* of uncertainty. Other scientific disciplines identify patterns; statistics asks: "How confident should you be in this pattern, and what is the probability that it arose by chance?" Other disciplines build theories; statistics asks: "How much evidence does this data actually provide for the theory?"


The statistical contribution is normative as well as descriptive: it tells you not just what the data shows but what you are *entitled to conclude* from it. A biologist might notice a pattern; a statistician asks whether that pattern passes a formal threshold of evidence that accounts for sampling variability.


Another unique contribution is the *generalization framework*. Statistics provides explicit machinery for moving from "what I observed" to "what is true of the population" — the machinery of sampling distributions, confidence intervals, and hypothesis tests. Without this machinery, generalizations are informal and potentially unlimited in their overreach.


Finally, statistics contributes the vocabulary of *uncertainty itself* — prior probabilities, posterior distributions, confidence levels, power, effect sizes. These are concepts for talking precisely about what you don't know. Science benefits enormously from having this vocabulary, because overconfidence (claiming to know more than the data supports) is one of science's most persistent failure modes.


## Chapter Summary


Statistics is the science of inference under uncertainty — drawing conclusions about what we didn't or couldn't observe from what we did observe, while being honest about how confident we should be. This is harder than it looks: human intuition systematically fails at statistical reasoning, falling for the availability heuristic, anecdotal evidence, confusions between correlation and causation, and base rate neglect.


A well-formulated statistical problem identifies the population, the sample, the quantity of interest (estimand), the model, and the sources of uncertainty. Models are maps, not territory — useful simplifications that enable inference, but dangerous if we mistake them for reality.


AI has transformed the computational burden of statistical analysis, but it has not changed what matters most: formulating the right question, evaluating assumptions, interpreting results in context, and recognizing when an analysis is wrong. These are irreducibly human skills that require domain knowledge, statistical judgment, and intellectual honesty.


The statistician's mindset — calibrated skepticism, comfort with uncertainty, attention to the question before the method, and respect for the data-generating process — will recur throughout this book.


In the next chapter, we build the mathematical language for expressing uncertainty precisely: probability. We will discover that probability is not just a calculation technique but a philosophy about what "chance" means — and that reasonable people disagree about that philosophy in ways that turn out to matter enormously for how statistics is done.

© Socratopia — socratopia.appNext →Probability as the Language of Uncertainty•*Hold onto the four dispositions: calibrated skepticism, comfort with uncertainty, question before method, respect for how the data was born. Next chapter we learn the language for talking about chance precisely — and discover that even 'probability' means different things to different people.

Download FreeSocratopia · No reading required · No language barrier