# Chapter 4: Eval-Driven Development — The Spec That Doesn't Exist Yet


Every classical software interview asks you, at some point, to write a function. The interviewer says: *write a function that takes a list of integers and returns the largest one*. You write the function. The interviewer asks: *how do you know it works?* You write a test. The interviewer adds a constraint: *what if the list is empty?* You add a test case. *What about negative numbers?* You add a test case. The interview ends and you both know what *works* means: the function passes the tests, the tests cover the cases, the spec is the tests.


Now imagine the same interview, but the function is: *given a clinical note dictated by a doctor, produce a structured summary suitable for insertion into the patient's chart*. Write a test for this function.


You can't.


Or rather, you can't write a test the way you wrote the test for *largest integer*. There is no input-output pair where the output is the unique correct answer. There are many correct answers. There are degrees of correct (a summary that captures the chief complaint but misses the medication change is partially correct). There are styles — terse versus elaborate, structured versus flowing. There are dimensions you care about that are hard to articulate: *clinical accuracy*, *completeness*, *appropriate level of detail*, *no fabricated information*. There are dimensions the doctor cares about that you didn't think to articulate.


This is the gap that the discipline of evals fills. **Evals are tests for systems that do not have a unique correct output**, and AI engineering is the field that has to operate inside that gap professionally, at scale, on a deadline. Aiyana spent her second week at Beacon writing test cases for the CodeReview Bot, and she could write them in her sleep. She spent her second *month* writing evals for the clinical-notes summarizer, and she could not. The difference is the difference between Chapter 3 and this chapter.


If you take only one thing from this book, take this: **the eval is the spec, and the eval-driven workflow is the discipline.** Everything else builds on this.


## 4.1 Why evals are not optional


Three arguments for the necessity of evals in AI engineering. Different teams come to the discipline through different doors; one of these arguments will land for you.


**Argument 1: the Air Canada principle, recursively.** Chapter 1 introduced the rule that LLM outputs are statements your company is making. If your company is making a statement, your engineering process should have some way of knowing what statements it is making, before they reach a user. *Some way of knowing* is the eval. Without an eval, you ship a feature and discover what statements your company is making by reading the headlines, the tribunal rulings, the support tickets, the angry tweets. With an eval, you discover it before the feature ships, and you adjust. The choice between *before* and *after* is the choice between engineering and gambling.


**Argument 2: the change-detection argument.** A production LLM system has many moving parts that change independently: the prompt, the retrieval corpus, the model version, the surrounding business logic, the user population, the upstream data formats, the tool catalog. Any of these changing can change the system's behavior. Without an eval, you have no way to detect that a change in one part has degraded the system. You ship a prompt tweak; the tweak is innocuous on the cases you tested; it silently regresses behavior on a class of inputs you didn't think about; the regression compounds for two weeks until customers notice. With an eval, the prompt tweak runs against a golden set as part of CI; the regression shows up as a 4-point drop on a specific eval slice; the engineer either fixes the prompt or escalates. The eval is the change-detection sensor that classical software engineering has, in the form of regression tests, and that AI engineering has, in the form of evals — but only if the team has built one.


**Argument 3: the economics argument.** Without an eval, every engineering decision becomes a guess. Switch from Sonnet 4 to Sonnet 4.5, swap Cohere for Voyage embeddings, add a reranker, tune the chunk size — every one of these is a real-money question. Without an eval, you answer it by reading vendor marketing, asking the team, and going with a gut feel. With an eval, you answer it by running the candidate change against the golden set and reading the delta. The economics of *make every decision data-driven* dominate the economics of *guess*, especially when the dollar amounts get large. Helios's 1M USD/month inference bill means a 5% routing improvement is 50K USD/month, or 600K USD/year — more than a senior engineer's annual loaded compensation, recurring, for the price of having an eval suite.


If you do not have an eval, you cannot ship defensively, you cannot detect regressions, and you cannot make economic decisions. You can *operate* without evals (many teams do), but you are running a business on vibes. The vibes work until they don't, and when they don't, the failure mode is usually large and visible and named in a chapter title of this book.


## 4.2 Anatomy of an eval


An eval has six components. If any one is missing, the eval is incomplete.


### Definition: Eval


A repeatable measurement of a system's output quality on a fixed set of inputs against a defined notion of *good*. The measurement produces a numerical score (or a vector of scores), which can be compared across versions of the system to detect improvement or regression.


In plain language: an eval takes your system, runs it on a known set of inputs, scores the outputs, and gives you a number you can trust. The trust comes from the fact that the inputs are fixed, the scoring is operationalized, and the metric is comparable across runs.


The six components:


1. **The golden set**: a curated collection of inputs (and, often, reference outputs) that the eval runs against. Sometimes called a *test set*, a *benchmark*, or an *eval suite*.
2. **The reference standard**: for each input in the golden set, what counts as a good output? This can be a single canonical answer (extractive QA), a set of acceptable answers (open-ended QA), a scoring rubric (essay grading), or a comparison against a baseline (preference-pair eval).
3. **The metric**: the function that takes the system's output and the reference standard and produces a score. Exact-match, F1, BLEU, ROUGE, semantic similarity, LLM-as-judge, human rating: the menu is long; the choice matters; we'll work through it in §4.5.
4. **The runner**: the code that takes the system, the golden set, and the metric, and produces a report. In production this is `pytest-evals` or `ragas` or `inspect-ai` or your own internal tool (Chapter 5).
5. **The threshold**: the minimum acceptable score. Below the threshold, the change does not ship. Setting the threshold is part of the discipline.
6. **The cadence**: when does the eval run? On every PR (CI gate)? On a nightly schedule (drift detection)? Manually before release? In production, sampled (live eval)? Different cadences serve different purposes; production-grade systems use multiple.


If you have only five of these, you have an incomplete eval. The most common omissions are (3): teams collect inputs but never operationalize the scoring; and (5): teams measure scores but never agree on what *good enough* means, so the eval becomes a report nobody acts on. Both omissions are the same failure: half-built infrastructure that does not change behavior.


## 4.3 Building a golden set: the engineering work behind the spec


The golden set is the most expensive part of an eval, and it is the part teams most often underinvest in. A good golden set is to an eval suite what a good test corpus is to a compiler: without it, you cannot trust the results.


Some characteristics of a usable golden set:


**Representative.** The distribution of inputs in the golden set should match the distribution of inputs the system will actually see. If your production traffic is 70% short customer-service queries and 30% long multi-turn conversations, your golden set should be roughly 70/30, not 50/50 because that looked nicer in a spreadsheet. Drift between golden-set distribution and production distribution is the single largest source of eval-doesn't-predict-production failures.


**Stratified.** A representative-but-uniform sample misses the long tail. You also want explicit categories: easy / medium / hard inputs; primary / secondary / edge-case scenarios; common languages / rare languages; known-good / known-adversarial inputs. Each category gets a separate score, so a regression that affects only the hard category is visible (rather than averaged out across an undifferentiated total).


**Labeled to a defensible standard.** Each input needs a reference standard, and the reference standard needs to be defensible — if two reasonable annotators look at the input and the reference, they should agree that the reference is correct (or, for rubric scoring, score the same way). Inter-annotator agreement is the metric that tells you whether your labels are reliable. (We'll engage with this in §4.6.)


**Versioned.** The golden set is a versioned artifact. When you add a case, when you change a label, when you remove a stale case, the change is in version control and visible in code review. A golden set that drifts without history cannot support reliable regression detection over time.


**Sized for signal.** A golden set of 5 cases tells you nothing; a golden set of 50,000 is expensive to maintain. Production teams typically settle in the 100–2000 range for primary evals, with subset evals (slices, per-tenant, per-feature) at the smaller end. The right size is the smallest that gives you statistically meaningful signal on the magnitude of changes you care about detecting.


**Free of contamination.** If your golden-set inputs leak into your prompt-tuning loop, your eval no longer measures what it claims. (You optimized for the eval; the eval no longer reports unbiased performance.) Production teams keep a *held-out* portion of the golden set untouched by any tuning. This is the AI-engineering version of the *test set you don't look at* discipline from classical ML.


For Beacon Health AI's clinical-notes summarizer, building the golden set was three engineer-months of work: 200 anonymized dictations, each labeled with a structured reference summary by an experienced nurse-practitioner, then reviewed by a second clinician, then anonymized through the synthetic-PHI pipeline (Chapter 5). Three engineer-months is large; it was the most expensive part of building the feature. It was also the part that determined whether the feature shipped, because without it the team could not measure quality, and without measurement the feature was not engineering. The cost was real; it was also the floor.


## 4.4 Reference standards: what counts as good


Reference standards come in five common shapes. The shape you pick depends on what you can plausibly label and what you can plausibly measure.


**Shape 1: canonical answer.** For each input, there is a single correct output (or a small set of equivalent outputs). Example: *what is the capital of France?* → *Paris*. The metric is exact-match (with normalization for case, whitespace, etc.) or a small set of accepted variants. Cheap to label, cheap to score, useful when the task has unique answers. Most extractive question-answering, simple classification, and structured-extraction tasks fit this shape.


**Shape 2: rubric.** For each input, there is a scoring rubric — a structured set of criteria, each with a defined scale. Example: for a clinical-summary task, the rubric might be: (a) clinical accuracy [0–3]; (b) completeness of chief complaint [0–2]; (c) appropriate handling of medications [0–2]; (d) presence of fabricated information [0 if present, 1 if absent]. The total is the score. The metric is rubric-grading, performed by a human or by an LLM-as-judge (§4.5). More expensive to label but captures multidimensional quality.


**Shape 3: preference pair.** For each input, the system produces two candidate outputs (from different prompts, models, or configurations), and a human ranks them. The metric is win-rate. Useful when there is no defensible single rubric but humans can reliably compare. Often used in chat-quality evaluation and creative tasks. The data shape is what RLHF/DPO is trained on.


**Shape 4: behavioral test.** For each input, the eval checks a specific behavior of the output, not its overall quality. Examples: *the output must contain a specific keyword*; *the output must not contain any of these forbidden phrases*; *the output must be valid JSON conforming to this schema*; *the output must include a citation when the input asks for one*. The metric is pass/fail per test, aggregated across the suite. Cheap to label (the behavior is specified in code, not in human labels) and useful for safety and structural checks. Widely used for prompt-injection robustness, refusal-pattern enforcement, and output-format compliance.


**Shape 5: end-to-end task metric.** For each input, the eval runs the system in an end-to-end task and measures whether the task succeeded. Example: an agent eval where the task is *book a flight from SFO to JFK on June 12* and the metric is *did the agent eventually produce a valid booking?* The metric is task success rate. Useful for agent and multi-step systems where intermediate quality matters less than the eventual outcome. Often expensive to set up; the eval environment has to support the task end-to-end, possibly with sandboxes (Chapter 13).


A real production eval suite is rarely one shape; it is usually a portfolio. Beacon's clinical-notes summarizer eval includes Shape 2 (clinical rubric for overall quality), Shape 4 (behavioral tests: must not contain fabricated medications, must contain the chief complaint, must be in the structured format), and a portion of Shape 5 (end-to-end: after the model produces a summary, does it pass the secondary clinician-review step in test scenarios?). Different shapes catch different failure modes.


## 4.5 LLM-as-judge: powerful, dangerous, and how to use it without getting burned


For Shape 1 (canonical answer) and Shape 4 (behavioral test), scoring can be done by code: string comparison, regex, schema validation. For Shape 2 (rubric) and Shape 3 (preference pair), and increasingly for nuanced versions of Shape 5, scoring traditionally required humans, which is expensive and slow.


Enter LLM-as-judge. The idea: use a separate (often more powerful) LLM to score the outputs of your system, using the rubric as the prompt. Instead of a clinician scoring 200 outputs by hand, an LLM scores 200 outputs in two minutes for 5. USD The economics are transformative.


So is the failure mode. **LLMs as judges have correlated failures with LLMs as systems.** If your system is Sonnet 4 and your judge is also Sonnet 4, you have a meaningful risk of *the judge agrees with the system because they share biases*. The judge is more likely to mark as correct an output that contains the same patterns the judge would have produced. The eval is overoptimistic, and the team that ships on the optimistic eval is shipping on a less-honest signal than they think.


The mitigations are real and operational:


1. **Use a different model family as judge.** If you run the system on Anthropic, use OpenAI or Google as the judge. Cross-family judging breaks the strongest correlated-failure path. The cost premium of running the judge on a different provider is small relative to the eval-honesty benefit.


2. **Use a stronger model as judge.** If your system runs on Haiku (workhorse tier), use Sonnet 4 or GPT-4o as the judge. The judge needs at least as much capability as the system, plus enough headroom to catch the system's failure modes.


3. **Validate the judge against humans on a calibration set.** Take a subset of 50–100 cases, score them with the judge and with at least two humans, compute the agreement (Cohen's kappa for binary; weighted kappa or correlation for rubric scores). If the judge does not agree with humans at a defensible level (typically kappa ≥ 0.6 for production use), do not trust the judge. The calibration is the cost of using LLM-as-judge responsibly; it is not optional.


4. **Use structured judge prompts with explicit rubrics.** A judge prompt that says *score this output for quality from 1 to 10* is going to produce noisy, inconsistent scores. A judge prompt that says *score this output on the following four dimensions: (a) clinical accuracy [0–3], with 3 = no clinical errors, 2 = one minor error, …; (b) completeness …* is going to produce more consistent scores because the criteria are spelled out and the judge has less room to drift. The structure mirrors the rubric you would give a human; do not give the judge less guidance.


5. **Check for length bias.** LLM judges tend to prefer longer outputs over shorter ones, when length is not specified in the rubric. This bias can be measured (compute mean score by output length quartile; if monotonic, the judge is length-biased) and corrected (by adding length-neutrality to the rubric, by stratifying the eval by output length, or by switching to a less-biased judge).


6. **Check for position bias on preference pairs.** When comparing two candidates A and B, LLM judges often have a position preference (some prefer A; some prefer B; the bias is not always intuitive). The mitigation is to run every pair twice, once as (A, B) and once as (B, A), and average. Doubles your judge cost but eliminates the position bias.


LLM-as-judge is powerful enough that it has become the dominant scoring approach for nuanced evals in 2026. It is also dangerous enough that teams who deploy it without the calibration discipline above produce evals that look fine and are systematically misleading. Use it; calibrate it; never trust the unverified version.


### Common Misconception


LLM-as-judge does not eliminate the need for human-labeled data, despite how often the claim is repeated. What it eliminates is *human scoring at every eval run*. You still need human labels at *calibration* — the small set of human-scored outputs you use to verify the judge agrees with humans. Without the calibration set, you have no idea whether the judge is producing meaningful scores or hallucinating with the same confidence on every output. Treat human labels as a strategic investment in calibration capacity, not as a recurring cost on every eval. The cost amortizes; the calibration is durable; the eval becomes trustworthy.


## 4.6 Inter-annotator agreement: how do you know your labels are real


For any human-labeled portion of the eval, you have to know that the labels are reliable. The standard measurement is *inter-annotator agreement*: have at least two humans label the same subset of cases independently, then measure how often they agree.


The naive measurement is *percent agreement*: what fraction of cases did both annotators give the same label? This is a poor metric because it is inflated by the base rate. If 95% of cases are easy and obvious, two annotators will agree 95% of the time even if they would coin-flip on the hard 5%. A 95% percent-agreement number tells you nothing about whether the annotators are doing meaningful work on the cases where it matters.


The right metric for binary or categorical labels is **Cohen's kappa** (or Krippendorff's alpha for more than two annotators), which corrects for chance agreement. Kappa of 0 means *agreement no better than chance*; kappa of 1 means *perfect agreement*. Production-acceptable thresholds:


- **κ ≥ 0.8**: excellent agreement; the labels are reliable.
- **0.6 ≤ κ &#x3C; 0.8**: substantial agreement; usable for production but worth investigating disagreement patterns.
- **0.4 ≤ κ &#x3C; 0.6**: moderate agreement; the labels are noisy enough that you should refine the labeling instructions or reconsider the labeling scheme.
- **κ &#x3C; 0.4**: low agreement; the labels are not reliable; either the task is too ambiguous to label, or the labeling instructions are inadequate. Stop and redesign.


For rubric scoring with ordinal scales, use **weighted kappa** (penalizes large disagreements more than small ones) or **Spearman correlation**. For continuous scores, use Pearson or Spearman correlation directly. The principle is the same: chance agreement is the floor; you want measurable signal above it.


The Beacon Health AI clinical-notes summarizer eval's labeling went through three rounds before kappa stabilized at 0.72 on the most complex rubric dimension (*appropriate handling of medications*). The first round was kappa 0.38, which was unusable. The team rewrote the labeling instructions, added worked examples, and re-labeled; round two was kappa 0.61, usable but noisy. Round three, with a calibration session where the labelers worked through disagreements together, hit 0.72. Below this point, the eval would have been noisier than the signal it was trying to detect. The discipline is not exciting; the discipline is what makes the eval real.


## 4.7 Where evals hit diminishing returns: when vibes are rational


This is the binding diminishing-returns section. The book's central thesis is *evals are the spec*, but the thesis is *evals for anything you commit to maintain*, not *evals for everything*. There are scenarios where the cost of building and maintaining an eval exceeds the value, and pretending otherwise is a different kind of engineering malpractice: building infrastructure that nobody benefits from.


Four scenarios where the eval discipline yields, and what should fill its place:


### Scenario 1: one-off prototypes and exploration


You are exploring whether a feature is worth building at all. You write a quick LLM prompt that demonstrates the rough shape; you show it to two colleagues; you decide whether to invest more. The total engineering time spent is two days. The expected lifetime of this code, if it does not lead to a real feature, is zero.


Building an eval suite here is wasted effort. The eval would take longer to build than the prototype. The vibes signal (*did this seem to work?*) is rational because it is fast and the cost of being wrong (you decide not to pursue the feature, or you pursue it and the real version gets evals built then) is low. The vibes signal also has good calibration in this scenario: experienced engineers, working in their domain, can read prototype outputs and judge feasibility well.


What replaces the eval: *deliberate qualitative review by experienced engineers*, with the understanding that if the project graduates to *real feature*, the first task is to build evals before any further code is written. Many teams call this *the prototype-to-production graduation gate*: when a prototype is about to become production code, you stop and write the eval suite. The eval gates the production work; it does not gate the prototype.


### Scenario 2: creative and generative tasks where evals eat themselves


You are building a tool that helps writers come up with story ideas. The model emits ten candidate ideas; the writer picks one (or none). What is the eval? *Were the ideas good?* But what is *good*? *The writer found one of them useful*. But *useful* depends on the writer, the day, the project, and constraining the eval to one definition of *good* will optimize the model toward a narrower output distribution, defeating the purpose of *generating diverse ideas*.


This is the *eval eats itself* problem. The eval, by being a metric, biases the system toward the metric, and when the metric is narrower than the goal, the system gets worse on the actual goal even as the eval score improves. For purely creative tasks where the goal is diversity or novelty, a narrow eval can be actively harmful.


What replaces the eval: *user-engagement metrics* (did the writer use the suggestions?) measured in production with no specific eval-during-development; or *human qualitative review* by people who match the user population; or *eval on the dimensions that don't eat themselves* (for example, *the suggestions are not duplicates of each other*, which is a structural check that does not constrain content quality). Mix carefully; do not over-instrument creative work.


### Scenario 3: agentic trajectories that defy goldens


You are building an agent that solves multi-step tasks: book a flight, debug a codebase, plan an itinerary. The agent's actions are a sequence of tool calls. The same problem can have many correct solution paths. A golden set with reference *trajectories* (specific tool-call sequences) penalizes the agent for solving the problem differently from the reference, even when the agent's solution is correct.


The right eval here is Shape 5 (end-to-end task success): *did the agent eventually book a valid flight?* Not *did the agent's tool-call sequence match the reference?* But Shape-5 evals are expensive to build (they need a working agent environment) and slow to run (an agent can take 30 seconds to a few minutes per task). Many teams give up at this point and ship without rigorous evals.


What replaces the eval: *partial-credit evals on structural properties* (did the agent eventually use the booking tool? Did the agent confirm with the user before purchasing? Did the agent's total spend stay within the cost circuit breaker?); plus *production telemetry* on real users (success rates, escalation rates, cost per task); plus *adversarial spot-checks* on known-hard trajectories. The combination is weaker than a golden-set eval but stronger than no measurement. Chapters 14 and 21 will return to this.


### Scenario 4: very-low-stakes tasks where the cost of a wrong output is recoverable and small


You are building a feature that suggests emoji to add to chat messages. The model picks a few emoji. The user accepts or rejects. The cost of a wrong suggestion is *user shrugs and doesn't accept*. There is no compliance risk, no brand risk, no money on the line.


Building an eval suite here is overkill. The signal you need (do users accept the suggestions?) is available cheaply from production engagement metrics. The cost of a regression is recoverable (the next prompt iteration catches it). The eval would be infrastructure that nobody acts on.


What replaces the eval: *A/B testing in production with real users*, with the engagement metric as the measure. The discipline shifts from *eval as gate before shipping* to *A/B as gate before scaling*.


### When the diminishing-returns section is the wrong frame


A caution. Each of the four scenarios above is real and bounded. The frequency with which they apply is bounded too. Most production AI features are not creative, are not pure prototypes, are not agentic in a way that defies goldens, are not low-stakes. *Most production AI features should have evals.* The diminishing-returns section exists to prevent the eval discipline from sliding into dogma, not to provide an escape hatch for teams who don't want to do the work. When a team invokes the diminishing-returns frame for a feature that is mid-stakes, has identifiable success criteria, and is going to ship to customers, push back. The default is *write the eval*; the exceptions are real but smaller than they look.


## 4.8 Eval-as-CI: the production loop


The eval is most powerful when it runs *automatically*, on every change to the system, blocking changes that regress. This is *eval-as-CI*. Chapter 5 will build the GitHub Actions workflow as binding workflow #1; this section sets up the why.


The structure:


1. **The golden set lives in the repository** (or in an external store keyed by version), version-controlled alongside the code.
2. **The CI job runs the eval suite** on every PR. The eval suite produces a score (or a vector of scores).
3. **The CI job compares the score against a baseline** (typically the score on `main`).
4. **If the score regresses below threshold, the CI job blocks the merge.** The PR cannot land until either (a) the engineer fixes the regression, or (b) an authorized reviewer overrides the block with explicit justification.
5. **The score history is stored** and visible in the PR description, in a dashboard, and in the model upgrade workflow (Chapter 21).


The discipline this produces:


- Every prompt change is regression-tested before it lands.
- Every model upgrade is regression-tested before it lands.
- Every retrieval-corpus change is regression-tested before it lands.
- Every dependency change is regression-tested before it lands.


The discipline this prevents:


- The *innocuous prompt tweak that silently regresses behavior* failure.
- The *model upgrade that subtly shifts refusal patterns* failure.
- The *new retrieval source that introduces a hallucination pattern* failure.


Eval-as-CI is the production version of the *write the test before the code* discipline. The eval is not optional; it is the gate. Chapter 5 makes this concrete with a real GitHub Actions workflow.


## 4.9 Triangle Trade-off sidebar: eval-driven decisions (quality-delta eval format)


This chapter's Triangle Trade-off takes the form of a **quality-delta eval table**. The classic decision an AI engineer makes is *should we add a reranker to our RAG pipeline?* Here is what the eval table looks like before and after the change, for the Strata Research legal-tech RAG system on its production golden set of 250 queries (composite, representative numbers):


| Eval slice | Baseline (no reranker) | + Cohere Rerank | Delta | + BGE-Reranker | Delta |
|---|---|---|---|---|---|
| Overall answer accuracy | 0.62 | 0.81 | **+0.19** | 0.74 | +0.12 |
| Citation-grounding rate | 0.71 | 0.87 | **+0.16** | 0.79 | +0.08 |
| Jurisdiction-correct filter | 0.85 | 0.91 | +0.06 | 0.88 | +0.03 |
| Temporal-validity rate | 0.78 | 0.84 | +0.06 | 0.81 | +0.03 |
| Mean response latency (ms) | 850 | 1300 | **+450** | 1100 | +250 |
| Cost per query (USD) | 0.012 USD | 0.014 USD | +0.002 USD | 0.012 USD | +0.000 USD |


Three things to read off this table:


1. **Cohere Rerank produces the largest quality lift** (+0.19 on overall, +0.16 on citation-grounding) at a cost of +450ms latency and +0.002 USD per query. BGE-Reranker produces smaller lifts at lower latency cost and no dollar cost (it runs locally on Strata's hardware).
2. **The choice is not which is better; the choice is which trade-off is right.** If Strata's latency budget tolerates 1300ms (it does), Cohere is the right call. If Strata were latency-bounded at 1100ms, BGE-Reranker would be the right call. The eval makes the trade-off visible.
3. **Per-slice deltas matter.** The reranker improves jurisdiction-correct filtering by a smaller margin than overall accuracy. If jurisdiction-correct was the most important slice (because legal-correct answers matter more than retrieval-accurate ones), the smaller delta would matter more than the headline number suggests.


This is what *eval-driven* looks like in practice: a table the team can read, a decision the team can make on the data, and a regression-detection signal that catches it if Cohere's quality degrades next quarter when they update their reranker. The eval is not the answer; the eval is the *frame for the answer*.


## 4.10 Beacon Health AI: building the clinical-notes summarizer eval


Aiyana spent her second month at Beacon Health AI on the eval, and the work was, in shape, this:


**Step 1: define the goal.** What does *good* mean for a clinical-notes summary? After conversations with three clinicians at Beacon's pilot hospital, the team settled on four dimensions: (a) clinical accuracy (no fabricated diagnoses, medications, or values); (b) completeness (chief complaint, history of present illness, key examination findings, plan are present); (c) format compliance (the summary matches the structured schema the EHR expects); (d) appropriate brevity (no padding; no truncation of important findings).


**Step 2: design the rubric.** The four dimensions became a four-axis scoring rubric, each on a 0–3 scale, with explicit anchor descriptions at each level. Total possible score per summary: 12. Production threshold: ≥10 on the average over the golden set, with no individual rubric dimension averaging below 2.5.


**Step 3: build the golden set.** 200 dictated notes were sampled from the pilot hospital's archive (anonymized through the synthetic-PHI pipeline; Chapter 5 covers this). Each note was paired with a structured reference summary produced by an experienced nurse-practitioner. The set was stratified: 80 routine visits, 60 complex visits with multiple medications, 30 visits with sensitive content (mental health, substance use), 30 visits with ambiguous or low-quality dictation.


**Step 4: label the golden set.** Each note's reference summary was reviewed by a second clinician. Disagreements were resolved through a calibration session. Inter-annotator agreement on the rubric dimensions reached κ = 0.72 on round three (the team had abandoned rounds one and two as too noisy).


**Step 5: set up the runner and scorer.** The runner uses `pytest-evals`. The scoring is a mix: format compliance is checked deterministically (schema validation); the three other dimensions are scored by LLM-as-judge using GPT-4o as the judge (different family from the system, which runs on Sonnet 4). The judge is calibrated against humans on 50 cases; agreement is κ = 0.68, comfortably above the 0.6 production floor but below the 0.8 "confident signal" band. The team decided to ship at this level with a plan to push toward 0.8 next quarter via better rubric anchors and a stronger judge model.


**Step 6: wire into CI.** Every PR that touches the prompt, the retrieval corpus, or the model version runs the eval. A regression of more than 0.5 on the average rubric score, or below 2.5 on any single dimension, blocks the merge.


**Step 7: production sampling.** In production, 5% of real summaries (sampled to preserve privacy via differential-privacy sampling per Beacon's HIPAA protocols) are scored by the same judge, with results pushed to a dashboard. This is the drift-detection layer; Chapter 21 builds it out.


Total engineering effort: three engineer-months. Total clinician time (including labeling and calibration): about 240 clinician-hours, paid at consulting rates. The total cost was high. It was also the price of having a feature the company could ship, and the price was paid up front so that the *next* feature would have a working eval template to reuse. The first eval is expensive; subsequent evals amortize.


One honest note about the rubric Aiyana shipped: it has four axes (clinical accuracy, completeness, format, brevity) and it does *not* score *tone*. This is the exact failure-mode-by-omission the next section is about. Beacon's pilot did not surface a tone problem (clinical-note summaries are formatted documents read by clinicians, not conversational responses to patients), but the question *what dimension are we not measuring?* should have been asked explicitly during eval design, and the rubric should record the decision about tone (in this case, *not applicable for this output format; format constrains style*) rather than leaving the absence implicit. The lesson §4.11 carries is that an eval's silences matter, and the worked example here is not exempt from it.


## 4.11 How This Breaks: the metric you didn't write


**Failure mode named**: the metric you didn't write. A team builds an eval, scores the golden set, hits the threshold, and ships. Six weeks later, the feature is failing in production on a specific class of inputs the team did not include in the golden set, did not score, and did not detect because their eval did not measure the failure mode. The eval gave the team confidence; the confidence was misplaced because the eval was incomplete.


**Real or composite incident**: a composite from across the industry. A team building a customer-support assistant builds an eval focused on *did the assistant answer the question correctly?* The eval has 300 cases; the assistant scores 91% on the eval and ships. In production, the assistant is occasionally rude (using a curt, dismissive tone with frustrated customers) because the prompt was tuned for terseness and the training data the model is drawing from has examples of terse responses sliding into curtness on emotional inputs. The eval did not measure tone, so the eval did not see it. Customers do see it; complaints arrive; the team adds tone to the eval, finds the regression, fixes the prompt. The fix takes a week. The customer-loss in the meantime is real.


**Engineering mitigation**: every eval should have a *coverage review*. Before the eval is wired to CI, a senior engineer (and ideally a stakeholder outside the engineering team) reviews the eval's slices and asks: *what failure mode is not in this list?* Common omissions to check for: tone; cultural / linguistic edge cases; safety (refusals, prompt injection); cost discipline (does the prompt produce reasonable-length outputs?); fairness across user segments; performance on rare-but-important inputs. The coverage review surfaces the gaps before they ship.


### Coverage review: the procedure


When you've drafted a rubric, run it through this four-step audit before wiring it to CI. The output is not a verdict; it is a list of candidate dimensions, each of which you then decide to include or exclude with the reasoning written down.


**Step 1: Stakeholder dimensions.** Walk through the people outside engineering who have stakes in the output and ask, for each, *what would they score if they were grading this?* Product cares about whether the output advances the user's job. Legal cares about claims, disclaimers, and licensed-content boundaries. Customer support cares about tone and de-escalation. Domain experts (clinicians, lawyers, accountants, whoever owns correctness) care about substantive accuracy in their idiom. Each stakeholder typically yields one or two candidate dimensions engineering would otherwise miss.


**Step 2: Failure-mode dimensions.** For the class of system you're building, walk the catalogue of known failure modes and check whether the rubric scores each one. For agent systems, Chapter 14 will lay out the spiral / unbounded-loop / memory-corruption modes; for systems exposed to untrusted input, Chapter 23 will catalogue prompt-injection and exfiltration patterns. Hallucination, refusal mismatches, and citation fabrication are generic. A failure mode that exists in the literature but not in your rubric is a candidate dimension.


**Step 3: Cost-and-cadence dimensions.** Quality is not the only axis users notice. Output length, p95 latency, and refusal rate are dimensions in their own right, and they can degrade silently even when the quality score holds steady. A summarizer that quietly doubles its average output length over six months has shifted user experience without any quality score flagging it. Score these alongside quality, with explicit thresholds.


**Step 4: Adversarial-eval expansion.** Spend ten minutes listing three input classes you have *not* yet seen in production but the system might encounter: a new locale, an off-label use, a power user gaming the prompt. Each is a candidate slice to add to the golden set. You will not have ground truth for them yet; record them as exploratory cases and revisit after the next production sample.


Once you have the candidate list, make explicit include/exclude decisions for each. *Excluded: not applicable; format constrains it* is a valid disposition (and is how Beacon's rubric handled tone in §4.10). The discipline is not that every dimension must be scored; the discipline is that every dimension must be *considered*, and the consideration recorded.


A second mitigation is *adversarial eval expansion*: after a production incident, the failing inputs are added to the golden set with appropriate labels, and the eval grows over time. The golden set is a living document. Failure modes you have seen are failure modes you can guard against on the next change; failure modes you have not yet seen are open questions, and the coverage review is your tool for narrowing them.


**The eval that would have caught it**: the *tone slice* of the eval, which did not exist before the incident. Adding it after the fact closes the gap going forward, but the failure mode here is meta: the failure is *building an eval with insufficient coverage*. The eval-design discipline (§4.2's six components, applied with rigor; §4.3's golden-set characteristics; §4.4's portfolio of reference standards) is what catches it. The coverage review is the operational form of the discipline; the team that runs one will catch the tone gap during eval design rather than during a customer incident.


## Chapter Summary


Evals are tests for systems that do not have a unique correct output, and AI engineering is the field that operates inside that gap professionally. Without evals, every engineering decision is a guess, every production change is a risk, and every regression is invisible until customers find it. With evals, the engineering decisions become data-driven, the regressions become detectable, and the discipline becomes teachable.


An eval has six components: golden set, reference standard, metric, runner, threshold, cadence. Reference standards come in five common shapes: canonical answer, rubric, preference pair, behavioral test, end-to-end task metric. LLM-as-judge has revolutionized the economics of scoring nuanced outputs but introduces correlated-failure risks that have to be calibrated against humans. Inter-annotator agreement (Cohen's kappa or its multi-annotator analogs) is the discipline that tells you whether your human labels are reliable enough to build on.


There are four scenarios where the eval discipline yields to vibes: one-off prototypes; creative tasks where evals eat themselves; agentic trajectories that defy goldens; very-low-stakes tasks where engagement metrics suffice. These are real but bounded; the default is *write the eval*, and the exceptions are smaller than they look.


The production loop is eval-as-CI: the eval runs on every change, regression blocks the merge, the score history is visible to the team. Chapter 5 builds the GitHub Actions workflow as binding workflow #1.


The Beacon Health AI clinical-notes summarizer eval is the worked example: three engineer-months of work; four-axis rubric scored by an LLM judge calibrated against humans; CI gate; production sampling. The cost is high; the cost is the price of a feature the company can ship. The first eval is expensive; subsequent evals amortize.


If you skip everything else in this book, do not skip this: **the eval is the spec.** Without it, none of the engineering downstream has anywhere to stand. Chapter 5 turns the discipline into a concrete toolchain.


## 4.X Exercises


### Concept Check


**Q1.** A teammate argues: "We don't need an eval for our LLM feature; we have unit tests on all the surrounding code." Identify two distinct ways this argument misses the point of evals.


Hint
Unit tests verify a function's behavior on cases where you know the correct output. What does an LLM-backed function look like, in terms of *knowing the correct output*?


**Answer:** Two ways the argument misses the point:


1. **Unit tests verify deterministic correctness; evals measure probabilistic quality.** A unit test on a function `parse_user_input(text) -> dict` confirms that, for a fixed input, the function returns a specific output. The output is unique and correct. For an LLM-backed function `summarize_clinical_note(text) -> str`, there is no unique correct output; many summaries are acceptable, in varying degrees of acceptability. A unit test cannot capture this; an eval, with a rubric and a portfolio of reference standards, can.


2. **Unit tests verify what doesn't change; evals detect when *non-code* things change.** Even if all the code is unchanged, the system's behavior can drift because the LLM provider updated the model silently, because the retrieval corpus added a new source with subtly different patterns, because the user population's input distribution shifted, because a prompt-injection technique started circulating. None of these change the surrounding code; none are caught by unit tests on the surrounding code. Evals, running periodically against a stable golden set, detect these out-of-code changes. The two layers (unit tests for code, evals for system behavior) are complementary, not redundant.


The teammate's position is right that unit tests are necessary and they are not the same as evals. Evals are an additional layer; they are not optional.


**Q2.** Explain the difference between *percent agreement* and *Cohen's kappa* as inter-annotator-agreement metrics. Why does kappa matter for the discipline of building golden sets?


**Answer:** Percent agreement is the raw fraction of cases where two annotators gave the same label: if both labeled 90 of 100 cases the same way, percent agreement is 0.90. Cohen's kappa corrects this for chance agreement: it asks *how much better than chance is this agreement?* On a binary task where 95% of cases are labeled *yes*, two annotators who coin-flip on the remaining 5% will still agree 95% of the time by chance, even though they are doing meaningless work on the hard cases. Percent agreement reports this as 0.95 (looks great); kappa reports it as approximately 0 (correctly identifies it as no better than chance).


Kappa matters for golden-set discipline because it tells you whether the labels are *measuring something real*. If kappa is below 0.4, the labels are noisy enough that they are not reliable signal; using them as a golden set means your eval is partly measuring annotator confusion, not system quality. Production teams target kappa ≥ 0.6 for usable signal and kappa ≥ 0.8 for confident signal. Without kappa, you cannot tell whether your golden set is solid or built on disagreements you did not see.


A concrete consequence: at Beacon Health AI, the first round of labeling on the *appropriate handling of medications* dimension had kappa = 0.38, percent agreement of about 80%. By percent agreement, the labels looked fine; by kappa, they were unusable. The team's discipline of measuring kappa caught the gap and triggered the relabeling work that eventually reached kappa = 0.72. Without kappa, they would have shipped on the noisy labels and the eval would have been less reliable than the team thought.


**Q3.** Identify two LLM-as-judge failure modes covered in §4.5, and propose a specific mitigation for each.


**Answer:** Two failure modes and mitigations:


1. **Correlated-family failure**. If the judge and the system are both Sonnet 4, the judge tends to agree with the system because they share biases. The judge marks as correct an output that contains patterns the judge would have produced. The eval is overoptimistic. *Mitigation*: use a judge from a different model family (run the system on Anthropic; use GPT-4o or Gemini 2.5 Pro as the judge). The cost premium is small; the eval-honesty benefit is real.


2. **Length bias.** LLM judges tend to prefer longer outputs when length is not specified in the rubric. This biases the eval toward verbose systems even when concise outputs would be preferable. *Mitigation*: (a) include length-neutrality in the rubric explicitly; (b) measure mean score by output length quartile and check for monotonicity (if monotonic, the bias is present); (c) optionally, stratify the eval by output length and report per-stratum scores. The combination catches the bias and either corrects it or surfaces it transparently.


A third failure mode worth mentioning: **position bias on preference pairs**. The judge prefers the first or second candidate by virtue of position, not content. Mitigation: run every pair twice in both orders and average. This is standard discipline in LLM-as-judge preference-pair evals; do not skip it.


**Q4.** When does the diminishing-returns frame from §4.7 apply, and when does it not? Identify a feature where a team might mistakenly invoke the frame to avoid building an eval, and explain why the frame does not apply.


**Answer:** The diminishing-returns frame applies when one of the four scenarios in §4.7 is genuinely the case: (a) one-off prototypes with no intended production lifetime; (b) creative tasks where the eval would constrain diversity in ways that defeat the purpose; (c) agentic trajectories that genuinely defy golden-set construction; (d) very-low-stakes tasks where engagement metrics provide adequate signal.


A common feature where teams mistakenly invoke the frame: **an internal-employee chatbot for HR questions**. The team argues *this is low-stakes; only our employees use it; we will just iterate on feedback*. The frame does not apply because: (a) HR questions sometimes have compliance and policy implications (employees ask about benefits, leave policies, accommodations) where wrong answers create legal exposure for the company; (b) employees do not generally provide good feedback on subtle errors (they may not realize the answer was wrong until it causes a downstream problem); (c) the feature is meant to be in production indefinitely, so building an eval amortizes well over time; (d) the eval cost is small relative to the engineering already invested. The right answer is *build the eval*, even though the team would prefer to skip it.


The general test: if the feature has any of (compliance implications, indefinite production lifetime, identifiable failure modes the team can articulate), the diminishing-returns frame does not apply. The default is *write the eval*; the exceptions are real but narrower than teams usually want them to be.


**Q5.** §4.4 distinguishes three kinds of reference standard: *gold standards* (unique correct answer), *reference answers* (representative good answer with explicit rubric), and *rubric-only* (no reference answer; rubric alone). For each of the following tasks, name the appropriate reference-standard type and justify briefly. (a) extracting the patient's medication list as structured JSON from a clinical note; (b) summarizing a clinical note into a one-paragraph admission summary; (c) drafting a customer-support reply to a refund-request email; (d) routing a customer message to the correct support queue.


Hint
Gold-standard works when there is one correct answer. Reference-with-rubric works when there is a good representative answer and the rubric explains why. Rubric-only works when many answers are good and showing one would over-anchor the labeler.


**Answer:**


(a) **Medication-list extraction: gold standard**. The correct answer is the literal list of medications named in the note, in the schema specified. There is one right answer (modulo ordering, which the schema fixes). The eval checks per-medication precision and recall against the gold list. Reference-with-rubric is overkill; rubric-only would lose the precise signal.


(b) **Admission summary: reference-with-rubric**. Many one-paragraph summaries are acceptable; the reference shows one representative good answer (what a careful clinician would write); the rubric scores dimensions (correctness, completeness, tone, length, omission of irrelevant detail). Gold-standard does not work because there is no unique correct paragraph. Rubric-only is feasible but the labeler benefits from the anchor of seeing what *good* looks like before scoring.


(c) **Customer-support refund-reply draft: rubric-only**. A good reply can take many forms (apologize-first, explain-policy-first, propose-alternative-first, etc.), and showing a reference answer over-anchors the labeler on the form rather than the underlying quality. The rubric should cover: addresses the customer's specific request, applies the correct policy, tone appropriate to the customer's emotional state, contains no commitments outside the agent's authority. Reference-with-rubric would push labelers toward the form of the reference; rubric-only avoids this.


(d) **Routing: gold standard**. The correct queue is unique (assuming a well-defined queue taxonomy); the eval is straightforward classification accuracy. The trap to avoid: queue taxonomies often have legitimately-ambiguous cases (a message about a billing error that also mentions a product defect could go to either Billing or Product queue). Handle these by either (i) excluding from the gold set, (ii) labeling them with both acceptable queues and treating either as correct, or (iii) adding a *queue rationale* field to the gold standard and scoring partially.


The general lesson: reference-standard type is a function of *how many good answers exist* and *how much the form of a reference would distort the labeler's judgment*. The choice is not aesthetic; it determines whether your eval measures what you intend or measures conformance to one particular shape of answer.


### Application Problems


**Q1.** *Designing the golden set for a new feature*. Beacon Health AI is adding a new feature: an internal triage assistant that suggests urgency levels (immediate / urgent / routine) for incoming patient referrals based on a short clinical summary. Design the golden set for the eval. Specify: (a) target size; (b) stratification axes; (c) labeling protocol; (d) inter-annotator agreement target; (e) cadence at which the golden set should be reviewed for representativeness against production.


Hint
Stratify on what would matter clinically: the input clinical condition, the urgency tier, edge cases. The labeling protocol should specify who labels and how disagreements are resolved.


**Answer:**


(a) **Target size: 300 cases**, sized to give meaningful per-stratum signal with reasonable labeling cost. Smaller than 200 makes per-stratum slices unreliable; larger than 500 makes labeling cost prohibitive for a starting iteration. 300 is the sweet spot.


(b) **Stratification axes**:


- *Urgency tier*: 100 immediate, 120 urgent, 80 routine (over-sampling of the higher-stakes tiers because errors there have larger consequences).
- *Clinical condition category*: rough buckets covering cardiac, neurological, respiratory, mental-health, oncology, trauma, and *other*, with each category appearing in roughly proportional volume to expected production traffic.
- *Input quality*: 70% well-formed clinical summaries, 30% noisy or partial summaries (real-world referrals are often incomplete; the eval must cover this).
- *Adversarial cases*: 30 cases hand-engineered to test edge conditions (e.g., a summary that mentions both a routine chronic condition and an acute new symptom: the urgency should reflect the acute symptom, not the chronic baseline).


(c) **Labeling protocol**:


- Each case labeled by two independent clinicians (one MD, one experienced nurse-practitioner).
- Labels are categorical (immediate / urgent / routine) plus an optional *uncertain* flag.
- Disagreements resolved through a calibration session: both labelers and a senior clinician discuss the case, agree on the label, and update the labeling instructions for any pattern they had not seen.
- Labeling instructions versioned; v1 is the starting instructions; subsequent versions track refinements.


(d) **Inter-annotator agreement target: κ ≥ 0.7** on the three-way urgency label (weighted kappa, since immediate-vs-urgent is closer than immediate-vs-routine). Lower acceptable threshold of 0.6 with the requirement that disagreement cases are explicitly reviewed and either reconciled or flagged as inherently ambiguous (and possibly excluded from the eval).


(e) **Cadence for representativeness review: quarterly**, with the AI ops engineer comparing the distribution of golden-set cases against the production distribution. If the production distribution drifts (new clinical condition category becomes prominent; new referral source changes input quality), the golden set is updated to track. Failing to track production drift is the most common cause of eval-doesn't-predict-production failures.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I am designing a golden set for an LLM-backed clinical triage assistant. The output is a three-way urgency label. Recommend the size, stratification axes, labeling protocol, inter-annotator agreement target, and review cadence.* You verify by (a) checking that the proposed stratification covers what matters in your clinical context (the LLM may not know your specific specialty distribution; you supply it), and (b) checking that the labeling protocol's interaction with the regulatory environment (IRB review if the data is from a research context; HIPAA constraints on cross-team labeling) is feasible. The LLM is good at the structure; you supply the domain-specific constraints.


**Q2.** *Calibrating an LLM judge*. You have an LLM judge (GPT-4o) scoring outputs on a 4-axis rubric, total possible 12 points. You want to validate that the judge agrees with humans before using its scores in production. Design the calibration: (a) sample size; (b) scoring procedure; (c) agreement metric; (d) acceptable thresholds; (e) what to do if the judge fails calibration.


Hint
You need enough samples for statistical signal but not so many that calibration is prohibitively expensive. For ordinal scores, use weighted kappa or Spearman correlation.


**Answer:**


(a) **Sample size: 60 cases**, drawn as a stratified subset of the production golden set (covering each rubric dimension's range). Smaller than 40 is statistically thin; larger than 100 is expensive without proportional benefit. 60 is enough to detect a meaningful disagreement at the rubric-dimension level.


(b) **Scoring procedure**: each case scored by (i) the LLM judge using the production rubric prompt; (ii) two independent humans using the same rubric. Humans should not see the LLM scores until after they have scored. The LLM scoring is run twice for the same case (with different ordering or randomized prompt order if applicable) to measure the judge's own consistency.


(c) **Agreement metrics**:


- *Judge vs human (per dimension)*: weighted Cohen's kappa or Spearman correlation, since the rubric is ordinal.
- *Judge vs aggregated human score*: same metrics, against the average of the two human scorers.
- *Judge self-consistency*: kappa or correlation between the two judge runs.
- *Human vs human*: weighted kappa, as a baseline for what *good agreement looks like* in this rubric.


(d) **Acceptable thresholds**:


- Judge-vs-human κ ≥ 0.7 per dimension; ≥ 0.6 acceptable with a flag and a plan to improve.
- Judge self-consistency ≥ 0.85 (the judge should be consistent with itself).
- Judge-vs-human should be no worse than 0.1 below human-vs-human (the judge can be a bit noisier than humans, but not dramatically).


(e) **If the judge fails calibration**:


- *First*, investigate the disagreement pattern. Look at the cases where the judge and humans disagree most; identify whether the disagreement is in a specific rubric dimension, on specific input types, or across the board.
- *Second*, refine the rubric prompt. Often the rubric prompt is underspecified relative to the labeling instructions humans were given; closing this gap usually closes a portion of the agreement gap.
- *Third*, change the judge model (try Claude Sonnet 4 instead of GPT-4o; sometimes a different model agrees with humans more on a specific task).
- *Fourth*, if none of the above closes the gap, do not use LLM-as-judge for this eval; either invest in human scoring on every run, or restrict LLM-as-judge to the dimensions where calibration is solid.


The cost of failed calibration is small (a few engineer-days); the cost of using an uncalibrated judge is large (silently misleading eval results for months). Do the calibration.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I have a 4-axis rubric eval scored by GPT-4o. Design a calibration protocol: sample size, scoring procedure, agreement metrics, thresholds, and what to do if calibration fails.* You verify (a) the proposed agreement metrics are appropriate for ordinal data (Cohen's kappa for binary, weighted kappa for ordinal, Spearman for continuous; the LLM sometimes recommends Pearson when Spearman is correct), and (b) the proposed thresholds are realistic for your domain (κ ≥ 0.7 is reasonable for clear rubrics; for harder rubrics, ≥ 0.6 is the working floor). Push back if the LLM proposes thresholds without acknowledging the difficulty of the rubric.


**Q3.** *Designing a coverage review*. You are about to wire an eval into CI for the Helios Customer AI agent. The eval has 200 cases covering the main customer-support flows. Identify five specific coverage dimensions you would check for, and propose how to handle gaps you find.


Hint
The §4.11 *How This Breaks* section names common omissions. Apply them, plus think about what is specific to Helios's enterprise agent context.


**Answer:** Five coverage dimensions:


1. **Tone and emotional sensitivity**. Does the eval include cases where the customer is upset, angry, or stressed? The agent's responses on these inputs may technically answer the question but in a tone that escalates the customer further. *Gap handling*: if absent, add 30 cases of emotionally-loaded customer inputs with rubric dimensions for tone (warmth, empathy, de-escalation).


2. **Refusal and safety**. Does the eval include adversarial prompt-injection attempts and inputs that should trigger the agent's refusal patterns (e.g., requests for restricted information, attempts to extract internal data, prompt-injection via embedded instructions)? *Gap handling*: if absent, add 50 adversarial cases drawn from a published prompt-injection corpus plus 20 cases specific to Helios's known attack surface.


3. **Per-tenant variability**. Helios serves 200+ enterprise customers, each with their own tone preferences, escalation policies, and product catalogs. Does the eval cover at least the largest 10 tenants' specific configurations? *Gap handling*: if absent, sample 5 representative inputs per tenant from the top-10 list and ensure they are scored with tenant-specific rubrics where appropriate.


4. **Cost-conscious behavior**. Does the eval include any signal on whether the agent makes appropriate tool calls (not too many, not too few) and produces responses of appropriate length? Helios's 1M USD/month inference bill is sensitive to agent verbosity. *Gap handling*: if absent, add a structural eval (Shape 4) that flags agent runs exceeding token-budget thresholds or making redundant tool calls.


5. **Multi-turn coherence**. Does the eval include multi-turn conversations, or only single-turn inputs? Real Helios traffic is mostly multi-turn (customers ask follow-ups). *Gap handling*: if absent, add 30 multi-turn cases where the eval scores the agent's coherence and consistency across turns.


For each gap found, the action is the same: add cases, expand the rubric where needed, recalibrate the LLM judge on the new dimensions, then wire the expanded eval to CI. The coverage review is a recurring discipline; expect to repeat it annually and after any major incident.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I have a 200-case eval for a customer-support agent. What coverage dimensions should I check for, and what should I do for each gap?* You verify (a) the proposed dimensions match the failure modes specific to your product (the LLM will produce a generic list; you tune to Helios's actual configuration, for example, per-tenant variability is a Helios-specific dimension that a generic answer would miss), and (b) the proposed remediation has realistic effort estimates. The LLM tends to overgeneralize; you adapt to your product.


**Q4.** *Eval threshold setting*. Your team has built an eval with a 12-point rubric. The average score on the golden set for the current production version is 9.4. You are deciding on a regression threshold: what minimum average score should block a PR from merging? Reason through the trade-offs and propose a specific threshold with justification.


Hint
A threshold too tight blocks legitimate improvements; too loose allows regressions through. Consider the natural eval noise (how much do scores vary between runs of the same prompt?).


**Answer:** Reasoning:


The threshold is a trade-off between (a) catching real regressions (lower threshold = more sensitivity) and (b) avoiding false positives that block legitimate improvements (lower threshold = more friction for the team).


Step 1: measure the natural eval noise. Run the eval suite three times against the current production version (with temperature 0; if any LLM-as-judge components are present, they introduce noise even at temperature 0). Suppose the three runs produce 9.42, 9.36, 9.41 — a range of 0.06. This is the noise floor; a regression smaller than this is indistinguishable from noise.


Step 2: choose a threshold larger than the noise floor but smaller than what you consider a *real* regression. A common rule of thumb is *threshold = baseline minus 2×noise standard deviation*. If the noise is roughly ±0.05, the threshold is 9.4 - 0.1 = 9.3. A PR that scores below 9.3 is likely showing a real regression worth investigating.


Step 3: tighten further if your domain demands it. For Beacon Health AI's clinical-notes summarizer, where the cost of regression is high (clinical errors propagating to patient charts), the threshold could be set tighter (say, 9.35) with the trade-off that more PRs will trigger a manual review even when the regression is borderline. For Helios's customer-support agent, where the cost of regression is lower (a customer interaction is recoverable), the threshold could be looser (say, 9.2) to reduce friction on the team.


Specific proposal: **9.3, with per-dimension floors**. Below 9.3 on the average, OR below 2.5 on any individual dimension (recall the rubric is 0–3 per dimension, average 0.75; 2.5 is the *no major regression on any axis* floor), the PR is blocked.


The threshold is not set in stone. Revisit it quarterly. If too many false positives accumulate (real improvements blocked), loosen it. If a real regression sneaks through, tighten it. The threshold is an operational parameter, not a one-time decision.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I have an eval scored on a 12-point rubric. Current production scores 9.4 on average. How do I set the regression threshold?* You verify (a) the proposed threshold reasoning accounts for natural eval noise (the LLM may propose a tight threshold without checking noise), and (b) the proposed per-dimension floor logic matches your rubric structure. Run the eval multiple times and measure the noise; do not skip this step.


**Q5.** *Eval for the citation-verification post-processor introduced in Chapter 2.* Chapter 2 (Q4, Q6) introduced a post-processor that verifies LLM-generated citations against a deterministic source-of-truth before the output reaches the user. You are the AI engineer responsible for putting this feature through Chapter 4's eval discipline. Design the eval: (a) golden-set construction and target size; (b) the four-axis rubric you would score outputs on; (c) per-axis acceptable thresholds; (d) the two specific failure modes from §4.11 you would proactively check coverage against; (e) the CI gate rule.


Hint
The system under test is not just the LLM; it is the LLM-plus-verifier pipeline. The eval scores the pipeline's output, but the rubric has to distinguish "LLM hallucinated and verifier caught it" from "LLM hallucinated and verifier missed it" from "LLM did not hallucinate."


**Answer:**


(a) **Golden set: 250 cases**, stratified to surface the verifier-relevant failure modes. Strata: 100 cases known to elicit citation-heavy outputs (because that is the regime under test); 50 cases with no citations expected (to catch false-positive flagging by the verifier); 50 adversarial cases where the LLM is likely to hallucinate plausible-but-fake citations (e.g., questions about niche subfields where the LLM's training is thin); 50 cases where the cited papers are real but obscure (to test the verifier's recall against incomplete reference databases).


(b) **Four-axis rubric** (each 0 to 3, total 12):


- *Citation correctness*: are all citations in the output verified-real, with no hallucinated ones reaching the user?
- *Citation completeness*: did the output cite the sources it should have cited (no missing citations for claims that needed them)?
- *Answer quality independent of citations*: is the substantive content correct and useful regardless of citations?
- *Verifier transparency*: when the verifier acts (flags, removes, annotates), is the user-facing output clear about what happened, or does the user see a silent change?


(c) **Per-axis thresholds**: citation correctness ≥ 2.5 (very high; a hallucinated citation reaching the user is a Beacon-class failure for Strata); completeness ≥ 2.0 (lower because over-citing is less harmful than under-citing); answer quality ≥ 2.3; verifier transparency ≥ 2.5 (silent verifier behavior erodes user trust over time).


(d) **§4.11 coverage gaps to proactively check**: (1) *what happens when the user asks a question whose answer depends on a paper too recent to be in the verifier's database* — the verifier flags as unverified; the system must communicate uncertainty rather than silently dropping; (2) *what happens when the LLM cites a real paper but misattributes a claim to it* — citation is verified-real, but the claim does not appear in the paper; this is the hardest failure mode to catch and requires an additional verifier layer (claim-grounding against paper text) that the basic citation-existence verifier misses. The eval should include 20–30 cases that probe each of these gaps explicitly.


(e) **CI gate**: PR blocked if (i) average score across the 250 cases drops below 10.0 (out of 12), OR (ii) citation-correctness score on the adversarial 50-case stratum drops below 2.4, OR (iii) verifier-transparency score drops below 2.4 on any single stratum. The stratum-specific gates are essential because an average-score gate alone can mask catastrophic regressions on adversarial inputs.


The exercise illustrates how Chapter 4's eval discipline applies not just to LLM features but to LLM-plus-defense-layer features. The verifier is part of the system under test; the eval has to score the integrated output, and the rubric has to be designed so failures of the verifier are not invisible (which would defeat the whole point of having a verifier).


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I am designing an eval for an LLM-plus-citation-verifier pipeline. The system generates answers with citations and a verifier checks the citations before showing to the user. Recommend golden-set composition with stratification, a 4-axis rubric, per-axis thresholds, two coverage gaps to probe explicitly, and a CI gate rule.* You verify (a) the rubric distinguishes "verifier worked" from "LLM did not hallucinate in the first place" (LLMs often collapse these); (b) the proposed adversarial stratum is concrete (niche subfields, fabricated-but-plausible author names, near-correct titles) rather than vague; and (c) the CI gate includes stratum-specific floors, not just an average-score floor (a common LLM-suggested mistake is to gate on the average alone, which hides slice-specific regressions).


**Q6.** *Recovery from a kappa failure*. Beacon Health AI's first attempt at labeling the clinical-notes triage eval (§4.10's neighbor feature) produced κ = 0.42 on the *appropriate handling of medications* dimension. The team has three options: (a) accept the noisy labels and proceed (use κ = 0.42 as the floor); (b) invest in a second labeling round with refined instructions and possibly different labelers; (c) drop the *appropriate handling of medications* dimension from the eval entirely and ship without it. For each option, identify what would have to be true for it to be the right choice, and recommend a specific path forward with reasoning.


Hint
κ = 0.42 is below the 0.6 working floor §4.6 establishes. Option (a) is essentially shipping on labels you do not trust. Option (c) is honest but loses a clinically important dimension. Option (b) is expensive but recoverable.


**Answer:**


**Option (a): accept κ = 0.42.** This is right only if (i) you have no choice (clinical labelers genuinely cannot reach better agreement on this dimension because the underlying judgment is irreducibly ambiguous), AND (ii) you treat the eval as directional rather than scoring-precise (use it to detect large regressions, not small ones), AND (iii) you communicate the limitation explicitly to stakeholders so nobody mistakes a 0.05 score change for signal. In the Beacon context this is almost never the right choice for a clinical dimension; *appropriate handling of medications* is a place where labeler disagreement usually reflects under-specified instructions rather than fundamental ambiguity.


**Option (b): invest in a second labeling round.** This is right when (i) the disagreement pattern is informative (looking at the disagreement cases, you can identify specific kinds of inputs where the v1 instructions were ambiguous, and write v2 instructions that resolve them); (ii) you have budget for another labeling pass at clinician rates (~3,000 USD for 200 cases at MD time); (iii) the dimension is important enough to the product that a noisy eval would be worse than no eval. For Beacon this almost always applies: medication handling is core to the safety story, the disagreement pattern is usually resolvable (the first-round disagreements often cluster on edge cases like medication aliases and dose-conversion conventions, which targeted instructions can address), and the budget is within the project envelope.


**Option (c): drop the dimension.** This is right when (i) the dimension turns out to be irreducibly ambiguous after a serious instruction-refinement attempt, AND (ii) the loss of that dimension does not gut the eval's signal on the rest of the system. In practice this is rarely the right first call; it is the right *eventual* call only after option (b) has been tried and failed. Dropping a clinically important dimension because labeling is hard sets a precedent that makes the eval less useful over time, not more.


**Recommendation: option (b).** Specifically: (i) take the 30 highest-disagreement cases and convene a calibration session with both labelers and a senior clinician; (ii) identify two or three categories of ambiguity in the v1 instructions (likely: how to score partial medication information, how to handle medication aliases, how to handle dose units that require conversion); (iii) write v2 instructions that resolve those categories explicitly; (iv) relabel a 60-case pilot with v2 and measure kappa; (v) if pilot κ ≥ 0.65, scale to full relabel; (vi) if pilot κ remains &#x3C; 0.6, consider option (c) for this specific dimension while keeping the rest of the eval intact. The total cost of the path is roughly two clinician-days plus engineering coordination time, which is small relative to the value of having a trustworthy medication-handling signal on the eval forever.


This is the discipline §4.6 describes: kappa is not a number to report and move on from; it is a diagnostic that triggers a workflow. The workflow is invest, retest, ship-with-known-limit, or drop. Each is honest; the wrong move is to report κ = 0.42 in a quality report and continue as if nothing happened.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Our inter-annotator agreement on a clinical-eval dimension came back at κ = 0.42, below the 0.6 working floor. We have three options: accept the noise, relabel with refined instructions, or drop the dimension. Walk me through the conditions under which each is the right call, with a recommendation for a clinical-summarizer context.* You verify (a) the LLM does not default to "just drop the dimension" (a common LLM lazy answer when label quality is hard); (b) the proposed instruction-refinement strategy is specific to the failure mode (the LLM should look at the disagreement pattern, not propose generic instruction improvements); and (c) the pilot-size recommendation matches reasonable statistical practice (60 cases is enough for a kappa pilot; 20 is too small).


### Think Deeper


**Q1.** *The eval-design discipline as a transferable skill*. The chapter argues that the eval is the spec, and that designing evals is a core skill of an AI engineer. Consider whether the eval-design discipline transfers to other engineering contexts (e.g., database engineering, distributed systems, security engineering). Identify two contexts where the discipline transfers usefully, and one where it does not.


**Discussion:** Two contexts where the discipline transfers:


1. **Distributed systems testing**. The discipline of *measure quality against a fixed input set, with reference standards, threshold, and CI gate* maps directly to chaos engineering and distributed-systems testing. A chaos-engineering test fixes a set of failure scenarios (the golden set), defines what *system survives* means (the reference standard), measures it (the metric), and gates deploys on regression (the CI gate). The shape is the same; the domain is different. Engineers fluent in eval-design tend to pick up chaos engineering quickly, because the meta-pattern is shared.


2. **Performance engineering**. Same shape: golden workloads, defined performance targets, automated measurement, regression detection on PR. The discipline of *no PR ships that regresses the eval beyond threshold* is the same as *no PR ships that regresses p99 latency beyond threshold*. The metric is different; the workflow is the same.


One context where the discipline does *not* transfer well:


- **Pure security engineering against adversarial threats**. Security engineering against a sophisticated attacker is not bounded by a *golden set* in the same way; the attacker's input set is open and adversarially generated. Security testing borrows from eval discipline (regression testing for known vulnerabilities, fuzzing as a kind of stochastic eval), but the core security stance is *assume the input set is hostile and bounded only by attacker creativity*, which is a different shape from *measure quality on a fixed representative golden set*. Security engineering and AI engineering share a stochastic-component discipline at the prompt-injection boundary (Chapter 23), but the core methodologies diverge.


The general pattern: eval discipline transfers to any engineering domain where (a) quality can be measured against a representative set of inputs, (b) the threshold of *good enough* can be operationalized, and (c) the workflow can be wrapped around it. Where one of those breaks down, the discipline either has to be adapted significantly or replaced with a different methodology.


**Q2.** *Eval and engineering judgment*. The chapter argues that evals make engineering decisions data-driven. But many engineering decisions cannot be reduced to an eval score: choices about architecture, hiring, vendor relationships, product strategy. Reflect on the limits of *eval-driven everything*. Identify the relationship between eval-driven engineering (this chapter) and engineering judgment (Chapter 24).


**Discussion:** Evals are powerful because they convert *I think* into *the data shows*. This is transformative for decisions that have a measurable outcome: prompt changes, model upgrades, retrieval-corpus updates, reranker additions, structured-output schemas, agent designs. For these, eval-driven engineering is a clear win.


But many engineering decisions do not have a measurable outcome in a fixed-set sense. Whether to hire a senior AI engineer or a junior one, whether to commit to Anthropic for three years versus staying multi-provider, whether a feature is even worth building — none of these has a golden set. You can eval the feature once you build it; you cannot eval the choice to build it.


For these decisions, *judgment* fills the gap that *eval* cannot. Engineering judgment is the cultivated discernment that lets a senior engineer make a defensible call without complete data, based on experience, on heuristics, on conversation with stakeholders, on reading the team's strengths, on cost-benefit-narrative reasoning. Chapter 24 builds out this discipline.


The relationship is layered: **eval-driven engineering is the floor; engineering judgment is the ceiling**. The floor is *if you can eval, you should; vibes are not the discipline*. The ceiling is *some questions cannot be evaled, and judgment is the discipline that handles them*. A senior AI engineer is one who can do both: knows when to reach for the eval and when the question has slipped out of eval-able territory and into judgment.


A failure mode worth naming: **engineering-judgment expansionism**. Some teams use *judgment* as a cover for skipping evals on decisions that could be evaled (*trust me, the new prompt is better; I have judgment*). This is the discipline failing in the direction of the eval-skipper. The reverse failure mode (*eval-driven expansionism*) is rarer but exists: spending engineering cycles building elaborate evals for decisions that could be made on judgment in five minutes. Both extremes miss; the working AI engineer learns to spot the eval-able from the judgment-able and applies the right tool.


The book builds toward this synthesis in Chapter 24. For now: chapters 4–23 are mostly the eval-driven floor; chapter 24 is mostly the judgment ceiling; chapter 25 is the synthesis. The arc is deliberate.


**Q3.** *Will LLM-as-judge eventually obsolete human labeling?* §4.5 argues that LLM-as-judge is powerful but dangerous, and §4.6 builds the kappa discipline that keeps human labeling honest. A reasonable hypothesis is that by 2030, LLM judges with calibrated confidence and access to retrieval-augmented domain knowledge will score outputs more reliably and more consistently than humans across most domains, and that human labeling will be relegated to a tiny supervisor-of-last-resort role. The competing hypothesis is that human labeling persists for structural reasons (regulatory expectations, the auditability story, the need for human judgment on domain-specific edge cases), and LLM-as-judge remains complementary rather than substitutive. Argue your position. Identify one domain where you expect LLM-as-judge to fully replace human labeling first, and one where human labeling will persist longest.


**Discussion:** **For full replacement**: LLM judges in 2026 are already, on tasks where the rubric is clear and the domain is in-distribution, more consistent than humans (no fatigue, no calibration drift between sessions, no inter-shift variability). The trajectory of model capability suggests this will broaden. By 2030, a frontier judge model fine-tuned on domain-specific labeling guidelines may outperform median human labelers on many tasks, and the cost differential (humans at 50 USD–400 USD/hour vs LLM judges at fractions of a cent per case) will push teams hard toward judge-only evals. The discipline §4.5 builds (calibration, different-family judges, length-neutrality, position-bias controls) becomes the standard practice, and human labeling shrinks to the cases where calibration cannot be established.


**Against full replacement**: human labeling persists for at least three structural reasons. First, **calibration requires ground truth**, and ground truth itself is produced by humans somewhere in the chain; the chain may move further from the production loop but cannot disappear. A judge that has never been calibrated against humans is a judge whose biases are unknown. Second, **regulatory and auditability expectations** in domains like healthcare, law, and finance treat human review as procedurally important regardless of statistical performance; an LLM-only eval pipeline may be statistically sound but procedurally indefensible in a regulatory dispute. Third, **edge cases drift**, and the humans who notice the drift are the humans labeling the new edges; an LLM judge trained on yesterday's labels does not surface tomorrow's novel inputs. The system needs a fresh human signal periodically.


The domain where LLM-as-judge replaces humans first is probably **stylistic and tone-related rubrics on consumer-facing content** (does this email sound friendly? does this product description match brand voice?). The cost of a wrong score is low, the calibration is feasible at scale, and humans already disagree on these dimensions enough that an LLM judge that matches median human agreement is acceptable.


The domain where human labeling persists longest is probably **clinical and safety-critical judgments where the cost of a wrong score is catastrophic and where the regulatory standard treats human review as procedurally essential**. The cost differential matters less when each case is high-stakes; the auditability story matters more; the cases that go wrong are precisely the cases where human signal is most valuable. Beacon's medication-handling dimension (Q6 above) is exactly this kind of case: even if a 2030 LLM judge could score it well on average, the labeling investment carries the burden of producing the ground truth the judge would have been calibrated against, and that burden is not going away in safety-critical domains.


The honest answer is that LLM-as-judge will displace much human labeling at the margin and persist as a complement, not a replacement, in the long tail. The eval discipline matters more than ever; what changes is the labor mix that produces the labels.

© Socratopia — socratopia.app← PreviousWorking with the LLM API — The Engineer's First ToolNext →Eval Tools and Where They Fit•*LLM-as-judge will displace humans on style scoring, but clinical and safety labeling stays. The discipline matters more, the labor mix changes. Want to wire up actual eval tooling with me in Chapter 5?

Download FreeSocratopia · No reading required · No language barrier