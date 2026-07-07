# Chapter 5: Eval Tools and Where They Fit


> **Current as of 2026.** The durable take-away from this chapter is the positioning logic: *pytest-native baseline, safety-evals specialist, RAG-specialist, SaaS platform, LangChain-tied*. The tools that currently occupy those five slots (`pytest-evals`, `inspect-ai`, `ragas`, `braintrust`, `langsmith`) are the 2026 incumbents; expect at least one slot to change hands by 2027. Read the logic first, then map whichever tools are dominant when you read this onto it.


Chapter 4 made the case that the eval is the spec. This chapter is about the tooling that makes the spec real on a Monday morning at a real company.


A team that takes the eval-driven discipline seriously will spend, in 2026, somewhere between zero and 50% of one engineer's time on eval infrastructure. The variance is enormous. Some teams build everything from scratch and burn months. Some teams pick a SaaS vendor and burn a budget line. Most teams settle in the middle: a thin OSS layer pinned to their conventions, with a SaaS layer added when the data set or the team grows past what the OSS layer comfortably supports.


This chapter walks the five main entrants in the 2026 eval-tool landscape, names their fit, and ends with binding workflow #1: a real GitHub Actions workflow that gates a PR on eval regression, with a per-prompt-version golden set and a SQLite-backed eval store. Aiyana shipped this at Beacon Health AI; you should be able to ship it on Monday.


## 5.1 The 2026 eval-tool landscape


Five tools dominate the 2026 conversation. Each occupies a niche; none is the right answer for every team.


> **A note on the code samples below.** All five tools ship breaking SDK changes more often than language standards do. Treat every snippet in this section as illustrative of the shape rather than as line-for-line current syntax; verify against each library's current docs before copying. The patterns (a pytest-style scoring function, an `inspect-ai` Task, a `ragas` metric set, a `braintrust` experiment, a `langsmith` evaluator) outlive the parameter names.


### `pytest-evals` — the pytest-native baseline


`pytest-evals` is a small library that lets you write eval cases as pytest test functions. Each test function takes an input, calls your LLM-backed system, and asserts properties of the output. The library extends pytest with eval-specific concepts: golden sets as fixtures, per-case scoring, aggregated reporting, regression comparison against a baseline run.


```
# Illustrative; library APIs evolve — verify against current pytest-evals docs
# before copying. The shape (a pytest-style test that returns a structured
# score dict) is the pattern that survives across library versions.
import pytest
from pytest_evals import eval_test  # decorator name varies across versions

@eval_test(golden_path="goldens/clinical_summary/case_001.json")
def test_clinical_summary_case_001(eval_input, eval_reference):
    output = summarize_clinical_note(eval_input["note"])
    return {
        "format_valid": validate_schema(output),
        "rubric_score": llm_judge_score(output, eval_reference, rubric=CLINICAL_RUBRIC),
        "contains_chief_complaint": eval_reference["chief_complaint"] in output,
    }
```


The pytest discovery wires this into CI naturally. If your team already uses pytest, the cognitive overhead of adding `pytest-evals` is near zero. The reporting is plain pytest output, augmented by the library's eval-aggregation step.


**Fit**: any team that already uses pytest; teams that want their eval suite to look like their test suite; teams that do not want a separate SaaS dependency.


**Limits**: storage and dashboarding are bring-your-own (the library writes results to JSON files; if you want a dashboard, you build one or pipe into something else). Large golden sets (>1000 cases) start to strain pytest's discovery model.


### `inspect-ai` — the safety-evals specialist


`inspect-ai` is the open-source eval framework published by the UK AI Safety Institute. It is built for safety evaluations: capability evaluations, dangerous-capability probes, prompt-injection robustness, refusal-pattern compliance. The design emphasizes reproducibility (full transcripts saved; deterministic replay), provenance (every score traceable to the input that produced it), and composability (eval definitions are Python objects that compose into larger suites).


```
from inspect_ai import Task, eval, task
from inspect_ai.dataset import Sample
from inspect_ai.solver import generate
from inspect_ai.scorer import answer

@task
def clinical_summary_safety():
    return Task(
        dataset=load_clinical_dataset("goldens/clinical_summary/"),
        plan=[generate(model="claude-sonnet-4-20260315")],
        scorer=answer(grader="exact"),
    )

eval(clinical_summary_safety, model="claude-sonnet-4-20260315")
```


The output is a structured log of every input, every model call, every score. The log is the artifact you keep, audit, and replay. For regulated work (Beacon Health AI's HIPAA-bound clinical pipeline; defense and government work), the audit trail is a real feature.


**Fit**: teams doing safety-relevant evaluations; teams that need full audit trails for regulatory compliance; teams that want a framework explicitly designed for adversarial and capability evaluation.


**Limits**: heavier-weight than `pytest-evals`. The framework has opinions; you write evals in the framework's idiom, not in your pytest idiom. The learning curve is steeper.


### `ragas` — the RAG-specialist


`ragas` is purpose-built for RAG evaluation. The library implements the standard RAG eval metrics: *faithfulness* (does the answer follow from the retrieved context?), *answer relevance* (does the answer address the question?), *context precision* (do the retrieved chunks contain relevant information?), *context recall* (did retrieval find the relevant information?). All four are scored by LLM-as-judge calls under the hood, with sensible defaults.


```
from ragas import evaluate
from ragas.metrics import faithfulness, answer_relevancy, context_precision, context_recall

dataset = load_rag_dataset("goldens/strata_legal/")
result = evaluate(
    dataset,
    metrics=[faithfulness, answer_relevancy, context_precision, context_recall],
    llm=ChatAnthropic(model="claude-sonnet-4-20260315"),
)
```


The metrics are *opinionated* in the RAG-eval sense: they capture the four-axis decomposition that has become standard since the 2023–2024 RAG-eval literature. If your evaluation is RAG-shaped, `ragas` saves weeks of metric-design work.


**Fit**: any team doing serious RAG evaluation; Strata Research is a paradigm case. The library's metrics are the right starting point and often the right ending point.


**Limits**: outside RAG, the library does not apply. For agent evaluation, structured-output evaluation, voice-assistant evaluation, etc., `ragas` is not your tool.


### `braintrust` — the SaaS eval platform


`braintrust` is a SaaS product that provides eval-as-a-service: hosted golden-set storage, a UI for browsing eval results, regression comparison across runs, dashboards over time, dataset versioning, and a Python SDK for instrumenting your code. You write your eval cases against the SDK; results flow to the hosted platform; teammates browse, debate, and decide in the UI.


```
from braintrust import Eval, init_dataset

dataset = init_dataset(project="beacon-clinical", name="clinical_summary_v3")

eval_result = Eval(
    "beacon-clinical-eval",
    data=lambda: dataset.iter(),
    task=lambda input: summarize_clinical_note(input["note"]),
    scores=[clinical_rubric_score, format_validity_score],
)
```


The value-add over OSS is the platform: hosted storage, the UI, the ability for a PM or a clinician (a non-engineer) to browse results and provide feedback without setting up local infrastructure. For teams where eval results need to be visible to stakeholders outside engineering, the UI is a real productivity multiplier.


**Fit**: teams beyond ~5 engineers; teams where eval results need to be reviewed by non-engineers; teams with budget for SaaS and a preference for not maintaining infrastructure.


**Limits**: SaaS cost (varies by team size and data volume; mid-team in 2026 typically pays a few hundred to a few thousand dollars per month). Data residency considerations (your eval data, including any production samples, goes to the vendor's servers). For HIPAA-sensitive work, a BAA is required and adds vendor-management overhead.


### `langsmith` — the LangChain-tied workflow


`langsmith` is LangChain's first-party observability and evaluation platform. If your codebase is built on LangChain, `langsmith` integrates with near-zero friction: every chain invocation produces a trace; traces are automatically captured; evals run against the captured traces.


```
from langsmith import Client
from langsmith.evaluation import evaluate

client = Client()
results = evaluate(
    lambda inputs: summarize_clinical_note(inputs["note"]),
    data="clinical_summary_v3",
    evaluators=[clinical_rubric_evaluator],
)
```


**Fit**: teams whose stack is LangChain-native; teams that benefit from the unified observability+eval surface; teams that have chosen LangChain as their orchestration layer (with the trade-offs discussed in Chapter 25's anti-patterns section).


**Limits**: most useful when LangChain is your orchestration layer. For teams that have chosen lighter abstractions (direct provider SDKs, Pydantic AI, custom orchestration), `langsmith` is less ergonomic.


## 5.2 Build vs buy at the eval layer


The five tools above are *buy* options of various flavors. The remaining option is *build*: your own eval infrastructure from scratch.


**Build is right** when one of three conditions applies:


1. **Your data sensitivity precludes SaaS.** Beacon Health AI cannot send PHI to a third-party SaaS without a BAA, and even with a BAA the team may decide that the data-residency story is not worth the SaaS productivity for the sensitive pipeline. Build is the safe answer for highly regulated data.


2. **Your stack is unusual enough that off-the-shelf tools do not fit.** If your orchestration is custom, your evaluation patterns are unique to your domain, and you have engineering capacity, build can be cheaper than fighting the OSS tool's assumptions. Rare; assess honestly.


3. **You are at the scale where build amortizes.** A team running 100M+ evals per year may find that the SaaS pricing exceeds what an in-house team would cost. The breakeven is high: typically a year of senior-engineer time saved by SaaS is more than 200K USD, so the SaaS spend has to be larger than that for build to be the better economics. Mostly applies at very large companies.


**Buy is right** otherwise, and the default at a startup or mid-sized engineering org is buy (or build-on-OSS, which is a third middle path). The reasoning: engineering cycles are scarcer than money at most companies; SaaS tools encode the discipline of others' eval-infrastructure work, which you would otherwise rediscover yourself; the dashboards and the cross-team UI are real productivity gains.


A common pattern that hedges: **build on `pytest-evals` (OSS, free, your data stays local) for the production eval gate, plus a lightweight SQLite store for history, plus optional `braintrust` for stakeholder visibility on selected projects**. This is the pattern Aiyana adopted at Beacon Health AI; we will build out the GitHub Actions workflow shortly.


## 5.3 Beacon Health AI: HIPAA-safe eval set construction


The Beacon eval set construction is the case where eval infrastructure meets regulatory reality. The clinical-notes summarizer's golden set consists of dictated notes from real patient visits. The dictations contain PHI: names, dates, conditions, medications, sometimes social determinants of health, sometimes mental-health context. PHI is regulated under HIPAA and is subject to the company's Business Associate Agreement (BAA) with each hospital. The eval cannot use raw PHI; the eval also cannot lose the signal that *real PHI* provides about what the model will do in production.


The team's solution was **synthetic-PHI eval construction**: a pipeline that takes real dictations, replaces every PHI element with a synthetic substitute that preserves the structural and statistical properties of the original, and produces an eval set that is HIPAA-safe to use in CI, SaaS observability, and cross-team review.


The pipeline:


1. **Named-entity detection** identifies PHI elements: names, dates of birth, medical record numbers, ages, places, dates of service, etc.
2. **Substitution** replaces each PHI element with a synthetic equivalent. Names → randomly drawn from a name corpus, with the same gender and ethnic distribution as the original. Dates → shifted by a per-patient random offset (preserving inter-event durations). Ages → bucketed (preserving the age-range signal). Medical record numbers → randomly generated valid-format identifiers.
3. **Clinical content preserved exactly**. Conditions, medications, dosages, examination findings, lab values: these are not PHI and are kept exactly. The model's behavior on the actual clinical content is what the eval measures.
4. **Human review** on a sample. A clinician reviews 10% of the synthetic-PHI cases to confirm they are clinically realistic and that no PHI leaked through the substitution step.
5. **The synthetic-PHI eval set is then HIPAA-safe**: it can be checked into version control, run in CI, reviewed by non-clinical stakeholders, and shared across the team.


The cost was real: building the substitution pipeline took two engineer-months plus consulting time from the privacy/compliance team. The benefit was also real: with a HIPAA-safe eval set, the team could use `pytest-evals` in standard CI, use `braintrust` for cross-team visibility on the non-PHI evals (the CodeReview Bot), and avoid the operational complexity of running every eval inside a PHI-aware sandbox. The synthetic-PHI pattern is reusable across Beacon's other AI features.


### Common Misconception


De-identification — stripping names and obvious identifiers — is *not* sufficient for synthetic-PHI eval construction, even though many teams treat it as the default. De-identified PHI can often be re-identified by combining clinical details (rare diagnoses, unusual demographic combinations, distinctive dates). HIPAA's Safe Harbor de-identification requires removing 18 specific identifier categories, and even Safe Harbor has known re-identification risks for unusual cases. The *substitution* approach goes further: it replaces identifiers with synthetic equivalents that preserve statistical properties but break the reverse-identification chain. The two approaches are not equivalent; the substitution approach is more defensible for eval use cases where the data may be reviewed by people outside the immediate clinical team.


## 5.4 The SQLite-backed eval store: a small piece that does a lot


Aiyana's choice at Beacon Health AI was to use `pytest-evals` for the runner and a small SQLite store for the eval result history. The store is twenty lines of Python; it does outsized work.


Schema:


```
CREATE TABLE eval_runs (
    run_id TEXT PRIMARY KEY,
    git_sha TEXT NOT NULL,
    prompt_version TEXT NOT NULL,
    model_version TEXT NOT NULL,
    started_at TIMESTAMP NOT NULL,
    finished_at TIMESTAMP,
    total_cases INTEGER NOT NULL,
    summary_score REAL
);

CREATE TABLE eval_cases (
    run_id TEXT NOT NULL,
    case_id TEXT NOT NULL,
    scores_json TEXT NOT NULL,
    output_text TEXT,
    PRIMARY KEY (run_id, case_id),
    FOREIGN KEY (run_id) REFERENCES eval_runs(run_id)
);

CREATE INDEX idx_runs_git_sha ON eval_runs(git_sha);
CREATE INDEX idx_runs_prompt ON eval_runs(prompt_version);
```


That is the entire data model. Two tables; one foreign key; two indices. Every eval run produces one `eval_runs` row and N `eval_cases` rows. A nightly script aggregates summary statistics across runs. A small Python CLI queries the store for delta analysis ("show me the score change between commit X and commit Y on the clinical_summary suite").


The store is local to the repo or to a shared internal service; it does not go to a SaaS vendor; it carries no PHI (because the eval set is synthetic-PHI). The store is also durable across years: a SQLite file at one of Beacon's offices contains every eval result for the clinical-notes summarizer since the feature launched. Audit trail, regression detection, model upgrade comparison, all from a 200-line stack.


**Why SQLite, specifically.** It is single-file. It requires no server. It survives version-control checks (a binary file in a non-checked-in `data/` directory, with regular backups). It scales to the millions of eval-case rows that even an aggressive team will produce in a year. When the team eventually outgrows SQLite, the migration to Postgres is straightforward; until then, the simplest tool wins.


## 5.5 Per-prompt-version golden sets


A subtle but important pattern. As the prompt evolves, the *appropriate* golden set sometimes evolves too. A new prompt may handle a class of inputs better, and the original golden set may not have enough cases to exercise that class. Conversely, a prompt change may make some original golden cases irrelevant (e.g., a feature flag now routes them elsewhere).


The pattern is to version the golden set with the prompt. Each prompt version has an associated golden-set version. The eval runner picks the golden set matching the prompt version under test.


```
goldens/
├── clinical_summary/
│   ├── v1/
│   │   ├── manifest.json
│   │   └─�� cases/
│   │       ├── case_001.json
│   │       └── ...
│   ├── v2/
│   │   └── ...
│   └── v3/  # current
│       └── ...
```


Each version's manifest carries the metadata: number of cases, stratification by category, calibration kappa from labeling, last-reviewed-at timestamp.


When the team adds a new case (because a production incident exposed a failure mode), the case goes into the current version of the golden set, not retroactively into older versions. When the team changes a label (because the labeling instructions were refined), the change is recorded with a version bump.


The discipline this enforces: **regression comparisons are apples-to-apples** because both the candidate and the baseline run against the same golden-set version. A PR that changes the prompt and the golden set in the same commit gets a comparison against the *new* golden set, with a clear note that the comparison is post-eval-evolution.


## 5.6 Binding workflow #1: the eval-as-CI GitHub Actions workflow


Here is the full workflow. It is the production gate at Beacon Health AI for the CodeReview Bot (the non-PHI feature; the clinical-notes summarizer has additional steps for PHI sandboxing that we won't dump into this generic template).


```
# .github/workflows/eval.yml
name: Eval Suite

on:
  pull_request:
    paths:
      - 'prompts/**'
      - 'src/**'
      - 'goldens/**'
      - '.github/workflows/eval.yml'
  push:
    branches: [main]

jobs:
  eval:
    runs-on: ubuntu-latest
    timeout-minutes: 30
    permissions:
      contents: read
      pull-requests: write
    env:
      ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY_EVAL }}
      OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY_EVAL }}
    steps:
      - name: Checkout
        uses: actions/checkout@v4
        with:
          fetch-depth: 2

      - name: Set up Python
        uses: actions/setup-python@v5
        with:
          python-version: '3.12'
          cache: 'pip'

      - name: Install dependencies
        run: |
          pip install -r requirements.txt
          pip install pytest-evals

      - name: Determine baseline SHA
        id: baseline
        run: |
          if [ "${{ github.event_name }}" = "pull_request" ]; then
            echo "sha=${{ github.event.pull_request.base.sha }}" >> $GITHUB_OUTPUT
          else
            echo "sha=${{ github.event.before }}" >> $GITHUB_OUTPUT
          fi

      - name: Run eval suite (candidate)
        id: candidate
        run: |
          python -m pytest tests/evals/ \
            --eval-output=eval_results_candidate.json \
            --eval-store=eval_store.sqlite \
            --git-sha=${{ github.sha }} \
            --prompt-version=$(cat prompts/version.txt) \
            --model-version=claude-sonnet-4-20260315

      - name: Run eval suite (baseline)
        id: baseline_run
        run: |
          git checkout ${{ steps.baseline.outputs.sha }} -- prompts/ src/
          python -m pytest tests/evals/ \
            --eval-output=eval_results_baseline.json \
            --eval-store=eval_store.sqlite \
            --git-sha=${{ steps.baseline.outputs.sha }} \
            --prompt-version=$(cat prompts/version.txt) \
            --model-version=claude-sonnet-4-20260315
          git checkout ${{ github.sha }} -- prompts/ src/

      - name: Compare and gate
        id: compare
        run: |
          python scripts/compare_evals.py \
            --candidate eval_results_candidate.json \
            --baseline eval_results_baseline.json \
            --threshold-summary-drop 0.1 \
            --threshold-dimension-floor 2.5 \
            --output comparison_report.md

      - name: Post comparison comment
        if: github.event_name == 'pull_request'
        uses: actions/github-script@v7
        with:
          script: |
            const fs = require('fs');
            const report = fs.readFileSync('comparison_report.md', 'utf8');
            github.rest.issues.createComment({
              issue_number: context.issue.number,
              owner: context.repo.owner,
              repo: context.repo.repo,
              body: report,
            });

      - name: Upload eval results
        uses: actions/upload-artifact@v4
        with:
          name: eval-results
          path: |
            eval_results_candidate.json
            eval_results_baseline.json
            eval_store.sqlite
```


What this workflow does, step by step:


1. **Triggers on PR or main push** when relevant paths change. Skipping unrelated PRs saves CI minutes.
2. **Checks out two commits**: the PR's HEAD and the merge base. The two-commit checkout is the foundation of *delta comparison*.
3. **Runs the eval suite twice** (once on candidate, once on baseline) into separate result files. Each run records its results to the SQLite store with the appropriate `git_sha` and `prompt_version`.
4. **Compares the runs** using a custom script (`scripts/compare_evals.py`) that applies the thresholds: drop in summary score larger than 0.1, or any individual dimension dropping below 2.5, fails the comparison.
5. **Posts a comparison comment** on the PR with the score deltas. The team sees the eval result before merging.
6. **Uploads the eval results as artifacts** so a reviewer can pull them down and inspect specific failing cases.


What this workflow does not do, deliberately:


- **It does not run on every PR**. If the PR does not touch prompts, source, or goldens, the eval skips. This is a deliberate cost trade-off: eval runs cost both CI minutes and LLM API tokens.
- **It does not block on a specific dimension's improvement**. The gate is *no regression*. Improvements are noted in the comment but not required.
- **It does not require human review of every report**. The default flow is: if the eval passes the gate, the PR can merge without further eval discussion. The team focuses attention on the PRs that fail the gate.


The cost per run: at Beacon's CodeReview Bot eval (200 cases, ~600-token inputs, ~150-token outputs, plus LLM-as-judge calls), each run costs about 1.50. USD PR runs roughly twice (candidate + baseline) so about 3 USD per PR with an eval-relevant change. At 100 such PRs per month, the monthly eval-API cost is about 300. USD


## 5.7 The eval suite expanding over time


A subtle pattern worth naming. A working eval suite *grows*. Every production incident adds cases. Every model upgrade exercises new dimensions. Every new feature introduces new behavior to measure.


The healthy growth pattern is **slow, deliberate, with retirement of stale cases**. The Beacon CodeReview Bot's eval started at 50 cases at launch (Q1 2024 in this composite timeline); reached 200 cases by Q3 (after several incidents added cases); reached 280 cases by Q1 2026; was pruned back to 240 cases when the team retired some cases that were no longer representative of current production traffic. Total maintenance cost: about 4 engineer-days per quarter.


The unhealthy growth pattern is **a continuously expanding bag of cases with no retirement**. The eval suite balloons to thousands of cases over years; the cases are unbalanced (heavy on whatever the team noticed recently); the runtime becomes painful; the suite stops being run on every PR because it is too slow; the discipline collapses. The mitigation is the *quarterly review*: retire cases that no longer pull their weight (representative of current traffic, or testing a specific failure mode worth guarding against), rebalance the stratification, recalibrate the LLM judge if it has drifted.


The discipline is small but real. Treat the eval suite as a living artifact, not as a one-time deliverable.


## 5.8 Triangle Trade-off sidebar: choosing eval tools (classic format)


| Tool | Cost (2026) | Setup effort | Best for |
|---|---|---|---|
| `pytest-evals` (OSS) | 0 USD (just dev time + LLM API for runs) | Hours, if team already uses pytest | Pytest-native teams; data-sensitive teams |
| `inspect-ai` (OSS) | 0 USD (dev time + API) | Days (steeper curve) | Safety-eval-heavy teams; audit-trail-heavy teams |
| `ragas` (OSS) | 0 USD (dev time + API) | Hours, dropped into RAG pipeline | RAG-specialist teams (Strata) |
| `braintrust` (SaaS) | ~100 USD–2000 USD/month per project | Hours (web-based onboarding) | Mid-size teams; cross-team eval visibility needed |
| `langsmith` (SaaS) | ~50 USD–2000 USD/month | Native if LangChain-stack | LangChain-native teams |
| Build (custom) | High engineering cost (100K USD+ Y1) | Months | Very-large-scale teams; deeply unusual stacks |


Three trade-offs to read off this table:


1. **OSS is free in dollars but not in engineering time**. The setup cost is real; the maintenance cost is real; the dashboarding is bring-your-own. For a small team, the time cost of building dashboards on top of OSS may exceed the SaaS cost.
2. **SaaS is the productivity win but the data-sensitivity loss**. For teams without regulated data, SaaS is usually the right answer at non-trivial team size. For HIPAA / legal-tech / defense teams, SaaS is harder.
3. **Most teams end up with a hybrid**: OSS as the CI gate (free, local), SaaS for the cross-team UI (paid, visible). The hybrid is more common in 2026 than either pure strategy.


## 5.9 How This Breaks: the eval that no one reads


**Failure mode named**: the eval that no one reads. The team builds an eval, wires it into CI, and treats the green/red signal as binary. PRs that pass the eval merge; PRs that fail get the engineer to retry until it passes. Nobody reads the eval result detail. Over time, the eval becomes a number on a dashboard nobody looks at, and the actual content of the report (which cases failed, which dimensions are degrading) is ignored.


**Real or composite incident**: a composite. A team's eval averaged 9.4 for six months while the team shipped feature after feature. Each PR passed the gate (no regression below threshold). Three months in, a senior engineer noticed in passing that the per-dimension breakdown showed a steady drift: *tone* had dropped from 2.8 to 2.4, *brevity* had dropped from 2.7 to 2.3, *completeness* was up (compensating). The summary score had stayed in the safe range because the dimensions balanced. The drift was real, accumulating, and not caught by the gate. The team rolled back several prompt changes, finally arriving at a prompt that maintained per-dimension scores at the previously-stable levels.


**Engineering mitigation**: the gate must read *per-dimension*, not just summary. The example workflow in §5.6 has the per-dimension floor (no dimension below 2.5); this catches the drift before it accumulates. Add to that: a *weekly eval review* meeting (one engineer, 30 minutes, scrolls through the eval reports of the week, looks for patterns the per-PR gate misses). The cost is small; the value is real because human attention catches what automated gates do not.


**The eval that would have caught it**: the per-dimension floor check on every PR, plus the weekly human review. The failure mode here is operational, not technical; the gate was passing, the discipline was lapsing. The mitigation restores both layers.


## Chapter Summary


The 2026 eval-tool landscape has five main entrants — `pytest-evals` (pytest-native, OSS), `inspect-ai` (safety-evals, OSS), `ragas` (RAG-specialist, OSS), `braintrust` (SaaS), and `langsmith` (SaaS, LangChain-tied) — plus the option to build from scratch. Build is right when data sensitivity precludes SaaS, when the stack is unusual, or when scale amortizes; buy or build-on-OSS otherwise. Most teams settle on a hybrid: OSS in CI, SaaS for cross-team visibility.


Beacon Health AI's synthetic-PHI eval-construction pipeline is the case study where eval infrastructure meets regulatory reality: real-PHI input is transformed into structurally-equivalent synthetic-PHI output that is HIPAA-safe to use in CI and SaaS observability. The substitution approach is more defensible than naive de-identification.


A SQLite-backed eval store is a small piece that does outsized work: two tables, a few indices, every eval result kept forever, regression analysis by SQL. Per-prompt-version golden sets keep regression comparisons apples-to-apples.


The chapter's binding workflow #1 is a real GitHub Actions configuration that gates a PR on eval regression with a per-dimension floor, posts a comparison comment, and uploads results as artifacts. The cost is about 3 USD per eval-relevant PR; the value is the discipline of *no regression ships without review*.


The eval suite is a living artifact. It grows; cases are retired; the suite is rebalanced quarterly. The unhealthy alternative is a continuously expanding bag of cases that becomes too slow to run and is silently abandoned.


Everything here operationalizes the discipline of Chapter 4. The infrastructure pays off immediately in Chapter 6, where prompt iteration becomes the first thing the eval suite gets pointed at, and it carries forward into the production observability of Chapter 19 and the model-upgrade workflow of Chapter 21.


## 5.X Exercises


### Concept Check


**Q1.** A teammate asks: "Why do we need a separate eval framework like `pytest-evals` when we already have pytest?" Answer them in terms of (a) what `pytest-evals` adds beyond raw pytest; (b) what would be missing if you tried to do evals with raw pytest alone.


Hint
Pytest is for binary pass/fail correctness on deterministic functions. What does an eval need that pytest does not natively provide?


**Answer:** What `pytest-evals` adds beyond raw pytest:


- **Aggregated scoring across cases**: a single eval report that summarizes scores across the golden set, not just per-case pass/fail.
- **Per-case structured scores**: each case can return a dict of dimension scores rather than just True/False.
- **Comparison against a baseline**: pytest does not natively support *score delta against a previous run*; `pytest-evals` adds this.
- **Golden-set management**: loading cases from versioned datasets, with metadata, stratification awareness.
- **Result persistence and history**: write scores to a store (e.g., the SQLite store from §5.4) for later trend analysis.


What is missing with raw pytest alone: you would have to build all of the above. Many teams have. The point is that this is a solved problem; you do not need to rebuild it.


A subtler point: pytest's binary pass/fail model fights eval's probabilistic-score model. A pytest test that asserts `score >= 8.0` either passes or fails; you cannot easily see the score itself in the CI output, you cannot easily compare scores across runs, you cannot easily detect the *trend* of a score over time. `pytest-evals` bridges this by treating each case's structured score as the artifact, with assertions as a thin layer on top.


**Q2.** Compare `ragas` to `inspect-ai`: under what conditions is each the right tool? Identify a scenario where neither is the right tool and explain why.


**Answer:** `ragas` is right when your eval is **RAG-shaped**: you have a retrieval-augmented system, you care about the four canonical metrics (faithfulness, answer relevance, context precision, context recall), and you want a library that encodes the standard RAG-eval discipline out of the box. Strata Research's legal-tech RAG platform fits this perfectly.


`inspect-ai` is right when your eval is **safety-shaped or audit-shaped**: you are evaluating capability-dangerous behavior, prompt-injection robustness, refusal-pattern compliance, or you need a full audit trail for regulatory compliance. UK government work, defense work, and Beacon's compliance-bound clinical-pipeline evals fit this.


A scenario where neither is right: **agent evaluation where the task is multi-turn and the success criterion is task completion, not text quality**. Neither `ragas` (RAG-specific) nor `inspect-ai` (safety-specific) is purpose-built for this; you would use `pytest-evals` or `langsmith` (if your agent is LangChain/LangGraph-based) or build a custom harness. The agent eval requires sandboxed execution, multi-turn replay, and task-success evaluation: tooling that the safety- and RAG-specialists don't ship with.


**Q3.** Under what conditions does *build* beat *buy* for eval infrastructure? Identify three distinct conditions and a counterargument to each.


**Answer:** Three conditions where build beats buy:


1. **Data sensitivity precludes SaaS.** PHI, attorney-client privileged content, defense data: SaaS BAAs may exist but the data residency and review-by-vendor-staff concerns can make build the safer choice. *Counterargument*: many SaaS vendors offer dedicated-instance or on-premise deployments. Talk to the vendor before assuming SaaS is impossible.


2. **The stack is unusual.** Custom orchestration, proprietary internal services, an existing internal evaluation system you want to extend: these can make OSS or SaaS tools costly to integrate. *Counterargument*: most teams overestimate their stack's uniqueness. Try the SaaS integration before committing to build.


3. **Scale amortizes**. Very-large-scale teams may find that SaaS pricing exceeds in-house cost. *Counterargument*: at very large scale, you also have very large eval-engineering needs, and the discipline encoded in the SaaS may be cheaper to license than to rediscover. Compute carefully; do not assume scale automatically tips the build-vs-buy.


A fourth condition worth naming: **integration into an existing internal platform**. If your company has a mature internal platform with shared dashboards and team workflows, the friction of integrating SaaS may exceed the friction of building. *Counterargument*: same as above, try the integration before assuming it doesn't fit.


**Q4.** Why does the chapter argue for *per-prompt-version golden sets* rather than a single evolving golden set? What problem does versioning solve, and what cost does it introduce?


**Answer:** Problem versioning solves: **apples-to-apples regression comparison**. If the golden set evolves continuously, a regression detected today against the *current* golden set is not directly comparable to a regression detected six months ago against an older golden set: the golden set itself was different. Versioning makes the comparison explicit: a candidate prompt version is scored against the golden-set version aligned with it, and the delta against the baseline (prior prompt version against the same golden-set version) is meaningful.


A second problem versioning solves: **clarity when golden-set changes and prompt changes are bundled**. If a PR changes both, the team can see the impact of each independently — the new prompt against the old golden set (impact of prompt change), the old prompt against the new golden set (impact of golden-set change), the new prompt against the new golden set (combined effect). Without versioning, the two effects mix.


Cost: **maintenance overhead**. Each prompt version requires its own golden-set manifest. When a case is added, the team has to decide whether it belongs in just the current version or backported to older versions. Versioned datasets are slightly heavier to manage than a single evolving dataset.


The trade-off favors versioning at any team where regression detection is non-trivial. For tiny teams with a single prompt and a small golden set, a single evolving dataset can suffice; for production teams shipping multiple prompt variants and tracking long-term trends, versioning is the right discipline.


**Q5.** §5.4 advocates a SQLite-backed eval store as a small piece that does a lot. Identify three concrete engineering capabilities the SQLite store unlocks that a directory of JSON files (one file per run) cannot easily provide, and identify one situation where the team should outgrow the SQLite store and migrate to something else.


Hint
Think about queries the team will actually run: trend over the last 60 days, scores filtered by a single eval case across all runs, joins between runs and the prompt versions used. What does SQL give you that flat files do not?


**Answer:** Three capabilities SQLite unlocks:


1. **Cross-run queries with SQL semantics**. A typical question is "show me the score trend on dimension X for case Y across all runs since prompt version 1.4.0." Against flat JSON files this requires writing a custom script that opens every file, parses JSON, filters cases, and aggregates. Against SQLite this is a four-line SQL query. The capability is not new (you can always write the script) but the friction is so much lower that the team actually runs the query rather than skipping it. Discipline that requires custom tooling per query tends to atrophy; SQL is the standard tooling.


2. **Joins between runs, prompt versions, golden-set versions, and authors**. Once the store has tables for runs, prompts, datasets, and authors, you can ask "which engineers' PRs have produced the largest regression-then-recovery patterns?" or "which prompt versions perform best on the adversarial stratum?" These multi-table joins are SQLite's native idiom; reproducing them against flat files requires reimplementing relational query patterns by hand.


3. **Indexed lookup for the binding workflow**. The §5.6 GitHub Actions workflow needs to fetch the baseline run for the current main-branch HEAD efficiently. With JSON files, this means scanning files until you find the right one. With SQLite, an index on (branch, commit_sha, dataset_version) returns the row in microseconds. At low volumes the difference is invisible; at hundreds of runs per week it is the difference between a workflow that completes in 30 seconds and one that creeps toward minutes.


Situation to outgrow SQLite: when the eval store becomes a shared system used by multiple teams across the org, with concurrent writers from CI runs at scale (dozens of simultaneous PR runs), and read patterns that include heavy analytical queries from dashboards. SQLite's single-writer model becomes a bottleneck around that scale, and the team should migrate to Postgres or a managed analytical store (Snowflake, BigQuery, ClickHouse). The migration is straightforward if the schema was designed sensibly from the start; the discipline of starting on SQLite is correct precisely because the migration path is easy. Premature migration to Postgres is the more common mistake at small scale.


### Application Problems


**Q1.** *Choose the right eval tool*. For each scenario, recommend a primary eval tool and justify in 2–3 sentences:
(a) A 4-person seed-stage startup building a writing assistant. No regulated data. Engineering velocity is the bottleneck.
(b) Beacon Health AI's clinical-notes summarizer pipeline. PHI throughout. Audit trail required.
(c) Strata Research's legal-tech RAG platform. Standard RAG architecture.
(d) Helios Customer AI's enterprise agent. Multi-turn, tool-augmented, 200+ tenants.


Hint
Use §5.1 + §5.2 framing.


**Answer:**


(a) **`pytest-evals` + `braintrust`**. Pytest-native means fast onboarding; braintrust gives the team a UI for stakeholder review (the writing assistant likely has a PM who wants to browse outputs). No PHI = SaaS is fine.


(b) **`pytest-evals` + `inspect-ai`, with synthetic-PHI eval construction**. PHI precludes SaaS for the primary eval. `inspect-ai`'s audit-trail discipline matches the regulatory needs. `pytest-evals` handles the lower-stakes evals (CodeReview Bot, internal tooling). The synthetic-PHI pipeline (§5.3) sits in front of both.


(c) **`ragas` + `pytest-evals`**. `ragas` is the RAG-specialist; Strata's eval is RAG-shaped. `pytest-evals` wraps the `ragas`-generated scores into the team's existing CI workflow.


(d) **Custom harness on `pytest-evals`, with `langsmith` if LangChain-stack**. Agent evaluation needs sandboxed execution and task-success measurement; neither `ragas` nor `inspect-ai` is purpose-built for this. If the team is on LangGraph (a common 2026 choice for multi-agent systems), `langsmith` integrates well. If on Pydantic AI or Temporal, build the harness on `pytest-evals` with custom task-success scoring.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I am choosing eval tools for these four scenarios: [describe each]. For each, recommend a primary tool and justify in 2-3 sentences.* You verify (a) the tool recommendations match the actual capabilities of the tools as of 2026 (LLMs can be outdated on tool roadmaps; cross-check the most recent docs), and (b) the scenario-specific constraints (PHI, multi-turn agents, etc.) are correctly mapped to tool constraints. Push back if the LLM recommends a SaaS tool for a PHI scenario without mentioning the BAA/sensitivity question.


**Q2.** *Build the per-PR comparison script*. Write the script `scripts/compare_evals.py` referenced in the binding workflow §5.6. The script takes two eval-result JSON files (candidate, baseline) and produces a markdown report. It should: (a) compute the per-dimension delta; (b) flag any dimension regressing by more than the threshold; (c) format the output as a comment-ready markdown table; (d) exit 1 if any gate fails, 0 otherwise.


Hint
The eval result JSON is the output of `pytest-evals`. Each case has a `scores` dict; aggregate across cases to get per-dimension averages.


**Answer:**


```
#!/usr/bin/env python3
"""Compare two eval-result JSONs and emit a markdown report; exit nonzero on regression."""
import argparse
import json
import statistics
import sys
from collections import defaultdict
from pathlib import Path

def aggregate(eval_results_path: Path) -> dict[str, float]:
    """Return per-dimension mean score across all cases."""
    with eval_results_path.open() as f:
        data = json.load(f)
    by_dim = defaultdict(list)
    for case in data["cases"]:
        for dim, score in case["scores"].items():
            if isinstance(score, (int, float)):
                by_dim[dim].append(score)
    return {dim: statistics.mean(scores) for dim, scores in by_dim.items()}

def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("--candidate", type=Path, required=True)
    parser.add_argument("--baseline", type=Path, required=True)
    parser.add_argument("--threshold-summary-drop", type=float, default=0.1)
    parser.add_argument("--threshold-dimension-floor", type=float, default=2.5)
    parser.add_argument("--output", type=Path, default=Path("comparison_report.md"))
    args = parser.parse_args()

    candidate = aggregate(args.candidate)
    baseline = aggregate(args.baseline)

    rows = []
    failures: list[str] = []
    for dim in sorted(set(candidate) | set(baseline)):
        b = baseline.get(dim)
        c = candidate.get(dim)
        delta = (c - b) if (b is not None and c is not None) else None
        rows.append((dim, b, c, delta))
        if delta is not None and -delta > args.threshold_summary_drop:
            failures.append(f"Dimension {dim!r} regressed by {-delta:.3f} (> {args.threshold_summary_drop})")
        if c is not None and c &#x3C; args.threshold_dimension_floor:
            failures.append(f"Dimension {dim!r} below floor {args.threshold_dimension_floor} (candidate {c:.3f})")

    lines: list[str] = []
    lines.append("## Eval Comparison")
    lines.append("")
    lines.append("| Dimension | Baseline | Candidate | Delta |")
    lines.append("|---|---|---|---|")
    for dim, b, c, delta in rows:
        b_str = f"{b:.3f}" if b is not None else "n/a"
        c_str = f"{c:.3f}" if c is not None else "n/a"
        d_str = f"{delta:+.3f}" if delta is not None else "n/a"
        lines.append(f"| {dim} | {b_str} | {c_str} | {d_str} |")
    lines.append("")
    if failures:
        lines.append("### [FAIL] Gate failures")
        for fail in failures:
            lines.append(f"- {fail}")
    else:
        lines.append("### [PASS] Gate passed")

    args.output.write_text("\n".join(lines))
    print("\n".join(lines))
    return 1 if failures else 0

if __name__ == "__main__":
    sys.exit(main())
```


This is the minimum-viable comparison. In production you would add: per-case granularity (which cases regressed?), a slice-level breakdown (per-stratum analysis), a trend chart over the last N runs, and integration with the SQLite store for historical context. The starting script is small enough to maintain without ceremony; extensions accrete over time.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Write a Python script `compare_evals.py` that takes two pytest-evals JSON outputs, computes per-dimension delta, gates on threshold drop and per-dimension floor, and emits a markdown comparison.* You verify (a) the script handles the actual `pytest-evals` JSON shape (run a tiny case and confirm the structure), and (b) the threshold logic matches your specific eval semantics (e.g., is a dimension at 2.49 a fail with floor 2.5? Yes. The LLM may write `&#x3C;= 2.5` instead of `&#x3C; 2.5`; check the boundary).


**Q3.** *Synthetic-PHI eval construction sketch*. Sketch the data-flow for the Beacon Health AI synthetic-PHI eval pipeline. Identify (a) the inputs; (b) the outputs; (c) the four main transformation steps; (d) the validation step. For each, identify one risk and its mitigation.


Hint
§5.3 has the structure. Risks include re-identification, clinical-distortion, and labeler-disagreement.


**Answer:**


(a) **Inputs**: real dictated clinical notes (PHI-bearing); labeled by clinicians with structured reference summaries; structured PHI annotations (locations of names, dates, MRNs, etc.).


(b) **Outputs**: synthetic-PHI notes (statistically equivalent, HIPAA-safe); synthetic-PHI reference summaries (PHI replaced; clinical content preserved); manifest documenting the substitution mapping (kept private, never co-located with the synthetic set).


(c) **Four transformation steps**:


1. **PHI detection**. Use a named-entity recognition model (or a rule-based system tuned for clinical PHI) to locate every PHI element. *Risk*: missed PHI (false-negative detection) leaks real data into the synthetic set. *Mitigation*: belt-and-suspenders detection (two independent detectors; flag mismatches for human review).
2. **Substitution**. Replace each PHI element with a synthetic equivalent that preserves type and distribution (name → random name with same demographic; date → date shifted by a per-patient offset; MRN → randomly generated valid-format identifier). *Risk*: substitution preserves enough structure to allow re-identification (e.g., date offset is too small; rare-name substitution maps deterministically). *Mitigation*: randomized per-element offsets; large name pool; review for unusual cases.
3. **Clinical preservation**. Conditions, medications, dosages, lab values: kept exactly. *Risk*: a clinical detail is itself PHI in a small population (e.g., a very rare diagnosis at a tiny clinic). *Mitigation*: flag rare clinical details for additional review; exclude cases where re-identification risk is unmitigable.
4. **Reference-summary mapping**. The clinician-labeled reference summary is regenerated against the synthetic note (the substitution mapping is applied to both note and summary, so PHI in the summary matches PHI in the synthetic note). *Risk*: mapping inconsistency between note and summary creates artificial errors the eval would interpret as model failures. *Mitigation*: deterministic mapping application; automated check that the synthetic summary references only synthetic-PHI elements.


(d) **Validation step**: clinician review of a 10% sample. The clinician confirms the synthetic notes are clinically realistic, the substitution preserves clinical signal, and no real PHI leaked. *Risk*: validation sample size is too small to detect rare leakage. *Mitigation*: stratified sampling (over-sample categories with higher PHI density, like mental-health visits); periodic full audits.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Sketch a synthetic-PHI pipeline for clinical notes: inputs, outputs, transformation steps, validation, and one risk per step.* You verify (a) the proposed substitution strategy actually breaks re-identification (the LLM may suggest substitutions that preserve too much, e.g., name → same-initial name, which leaks information), and (b) the HIPAA compliance reasoning matches Safe Harbor and Expert Determination standards (LLMs are unreliable on regulatory specifics; cross-check with the privacy/compliance team).


**Q4.** *Eval suite growth management*. You join a team that has 850 eval cases in a single suite. The suite takes 25 minutes to run; the team has stopped running it on every PR because it is too slow. Diagnose the issue and propose a remediation plan with three specific steps.


Hint
§5.7's *quarterly review* discipline. The suite has grown without retirement.


**Answer:** Diagnosis: the suite has accumulated cases over time without retirement. 850 cases is large enough that, at modern LLM inference latencies of ~1 second per case (with LLM-as-judge calls), a serial run takes 15–30 minutes. The team has rationally abandoned per-PR runs because the latency is too high, but the discipline collapse (no eval on PRs) is worse than the original problem.


Three remediation steps:


1. **Audit and prune.** Review all 850 cases. Categorize: (a) actively useful (added in the last 6 months for a real failure mode that is still active); (b) historically useful but representing a closed failure mode that is unlikely to recur; (c) redundant (overlapping with other cases); (d) low-quality (labeled ambiguously, never produced useful signal). Retire categories (c) and (d) immediately; retire most of (b) with a kept subset of canonical examples. Target: prune to ~300 active cases.


2. **Parallelize the runner.** 300 cases × 1 second/case = 5 minutes serially. With 5x concurrency (which is well within most providers' rate limits), it drops to about 1 minute. With async batching, even faster. The runner-level parallelism is cheap engineering: `pytest-xdist` for pytest-evals, or async patterns in the runner script.


3. **Stratify the suite.** Split into a *fast suite* (50–80 cases that run on every PR; ~30 seconds) and a *full suite* (300 cases that run on nightly cadence and pre-release; 1–2 minutes parallelized). The fast suite gates merges; the full suite catches subtler issues. Both go into the SQLite store; the team monitors both.


Optional fourth step: **add the quarterly review** to the team's standing meeting calendar. Without the recurring discipline, the suite will accumulate again over the next year. Calendaring the review is the operational fix.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Our eval suite has grown to 850 cases and takes 25 minutes to run. The team has stopped running it on PRs. Diagnose and propose a remediation plan.* You verify (a) the proposed pruning criteria match your domain (the LLM's generic *retire low-quality cases* needs to be made specific to your rubric), and (b) the parallelization is feasible given your rate limits (the LLM may propose concurrency higher than your provider tier allows; check the rate-limit headers).


**Q5.** *Design the eval-store schema*. Implement the SQLite schema referenced by Concept Check Q5 and §5.4. Specify the tables, the columns, the indexes, and the foreign-key relationships needed to support: (a) per-run aggregate scores; (b) per-case per-dimension scores; (c) prompt-version tracking; (d) dataset-version tracking; (e) the "fetch baseline for branch X at commit Y" query used by the CI workflow. Also identify one schema decision that frequently trips up teams.


Hint
Four tables is enough: `runs`, `case_scores`, `prompts`, `datasets`. Foreign keys connect them. The CI baseline query needs an index on (branch, commit_sha) on `runs`.


**Answer:** Schema:


```
CREATE TABLE prompts (
    id INTEGER PRIMARY KEY,
    version TEXT NOT NULL UNIQUE,         -- e.g., "summarizer/1.4.0"
    content_sha TEXT NOT NULL,            -- sha256 of the prompt text
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    author TEXT NOT NULL,                 -- engineer who registered this version
    description TEXT
);

CREATE TABLE datasets (
    id INTEGER PRIMARY KEY,
    version TEXT NOT NULL UNIQUE,         -- e.g., "clinical_triage_v3"
    case_count INTEGER NOT NULL,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    notes TEXT
);

CREATE TABLE runs (
    id INTEGER PRIMARY KEY,
    prompt_id INTEGER NOT NULL REFERENCES prompts(id),
    dataset_id INTEGER NOT NULL REFERENCES datasets(id),
    branch TEXT NOT NULL,                 -- "main", "feature/foo"
    commit_sha TEXT NOT NULL,
    triggered_by TEXT NOT NULL,           -- "ci", "manual", "nightly"
    started_at TEXT NOT NULL,
    finished_at TEXT,
    summary_score REAL,                   -- aggregate, populated on completion
    status TEXT NOT NULL DEFAULT 'running' -- 'running','complete','failed'
);

CREATE INDEX idx_runs_branch_commit ON runs(branch, commit_sha);
CREATE INDEX idx_runs_prompt_dataset ON runs(prompt_id, dataset_id);
CREATE INDEX idx_runs_started_at ON runs(started_at);

CREATE TABLE case_scores (
    id INTEGER PRIMARY KEY,
    run_id INTEGER NOT NULL REFERENCES runs(id),
    case_id TEXT NOT NULL,                -- the golden-set case identifier
    dimension TEXT NOT NULL,              -- "clinical_accuracy", "completeness", etc.
    score REAL NOT NULL,
    metadata_json TEXT                    -- per-case judge notes, latency, tokens
);

CREATE INDEX idx_case_scores_run ON case_scores(run_id);
CREATE INDEX idx_case_scores_case_dim ON case_scores(case_id, dimension);
```


The baseline-lookup query used by CI:


```
SELECT r.id, r.summary_score, r.commit_sha
FROM runs r
WHERE r.branch = 'main'
  AND r.status = 'complete'
  AND r.prompt_id = (SELECT id FROM prompts WHERE version = ?)
  AND r.dataset_id = (SELECT id FROM datasets WHERE version = ?)
ORDER BY r.started_at DESC
LIMIT 1;
```


The index on (branch, commit_sha) accelerates the by-commit lookup; the index on (prompt_id, dataset_id) accelerates the latest-baseline-for-this-prompt-and-dataset query. Both are needed.


**Schema decision that trips up teams**: deciding whether `case_scores` should be one row per case (with all dimensions as columns) or one row per (case, dimension) pair (long format, as written above). Teams often start with the wide format because it feels more natural ("each case is a row"), then discover that adding a new rubric dimension requires an `ALTER TABLE`, which interacts poorly with concurrent writes and makes historical data inconsistent with current schema. The long format is correct: dimensions are data, not schema. The conversion to a wide view for analysis is a SQL `PIVOT` or a Python pandas `pivot_table` away. Pay the small ergonomic cost of long format up front to avoid the schema-migration cost later.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Design a SQLite schema for an eval store supporting runs, prompt versions, dataset versions, and per-case per-dimension scores. Include the indexes needed for the CI workflow's "fetch baseline for branch X at commit Y" query. Justify the long-vs-wide format choice for case_scores.* You verify (a) the foreign keys actually enforce referential integrity (SQLite requires `PRAGMA foreign_keys = ON` at connection open; LLMs commonly forget this; without it, the foreign-key declarations are decorative); (b) the indexes match the query patterns the CI workflow will actually run (run `EXPLAIN QUERY PLAN` on a representative query to confirm it uses the index); and (c) the long-format justification is explicit (LLMs sometimes default to wide format silently).


**Q6.** *Build a fast-suite / full-suite split, end-to-end*. Following the third remediation step in Q4 above, sketch the engineering work to split the team's eval suite into a fast suite (gates merges) and a full suite (nightly + pre-release). Cover: (a) how cases are tagged for inclusion in each suite; (b) the CI workflow changes; (c) how regressions detected in the full suite (but not the fast suite) are surfaced to the team; (d) how the team avoids the failure mode where the fast suite eventually becomes the only suite anyone looks at. Reference at least one Chapter 4 concept in your answer.


Hint
The fast suite is a representative subset; the question of *how to pick the subset* matters. Stratified sampling against the production input distribution is one approach; selecting cases that historically discriminated between prompt versions is another.


**Answer:**


(a) **Case tagging for suite membership**: each case in the golden set gets a `suite` tag with values in `{fast, full}` (a case can be in `full` only, or in both). Selection criteria for the fast suite: (i) stratified representation across the dimensions Chapter 4's §4.6 coverage review identified as critical (no stratum unrepresented); (ii) preference for cases that have historically produced large per-dimension score variation between prompt versions, which signals discriminative value; (iii) target size of 60-80 cases so the fast suite completes in 30 seconds parallelized. Cases tagged `fast` are reviewed quarterly; cases that have produced low signal over the last quarter rotate out and other cases rotate in.


(b) **CI workflow changes**: the existing per-PR workflow runs the fast suite and gates the merge on its result. A new nightly workflow (cron-triggered) runs the full suite against the main branch's current commit. A new pre-release workflow (manually triggered before a deploy to production) runs the full suite against the candidate release branch. Both nightly and pre-release write their results to the same SQLite store as the per-PR workflow, so the team's dashboards see all three streams.


(c) **Surfacing full-suite regressions**: the nightly run posts to the team's Slack channel only when it detects a regression that the fast suite did not catch. This is the right channel because it surfaces the discrepancy as a learning signal: a regression caught by full-but-not-fast tells the team that the fast suite has a coverage gap on whatever the regression touched, which is exactly the input to the quarterly fast-suite review. The team treats these as priority-medium issues: investigate within the week, add the failing case (or a similar case) to the fast suite, ensure the regression is fixed before the pre-release run.


(d) **Avoiding fast-suite-only attention**: three discipline mechanisms. (i) Pre-release runs are mandatory before any production deploy; this guarantees the full suite is part of the release process, not just a side experiment. (ii) The quarterly fast-suite review (referenced above) explicitly inspects the full-suite history for cases that should be promoted to fast; this creates a recurring touchpoint with the full suite. (iii) The dashboard surfaces both fast and full suite scores side by side with the same prominence; the team's eval-driven culture (Chapter 4 §4.6, the *eval-as-discipline* point) treats both as first-class signals. The §5.9 *eval that no one reads* failure mode applies to the full suite as much as to any other eval; the dashboard, the Slack alerting, and the pre-release gate are all designed to prevent the full suite from drifting into that fate.


Chapter 4 concept referenced: the **coverage review** (§4.6 / §4.11). The fast-vs-full split is in service of the coverage discipline. Without coverage review, the fast suite drifts toward cases that pass easily, and the team's effective eval shrinks even as the on-paper suite grows.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Sketch the engineering work to split an eval suite into fast and full suites, gating merges on fast and running full nightly and pre-release. Cover case tagging, CI workflow changes, regression surfacing, and the discipline that prevents the fast suite from becoming the only one anyone looks at.* You verify (a) the proposed case-tagging criteria are concrete and operationalizable (the LLM may suggest *select discriminative cases* without specifying how to measure discrimination; insist on a metric, e.g., variance of dimension scores across the last N prompt versions); (b) the surfacing mechanism is specific (Slack channel, dashboard tile, weekly review meeting) rather than vague; and (c) the pre-release gate is explicitly tied to the production deploy process, not just *we should run the full suite sometimes*.


### Think Deeper


**Q1.** *Eval-as-CI as a discipline, not just a technique.* The chapter presents eval-as-CI as a workflow. Argue that eval-as-CI is also a discipline that shapes team culture. Identify two cultural effects (positive or negative) that emerge when a team adopts eval-as-CI rigorously, and how to manage each.


**Discussion:** Two cultural effects:


1. **Positive: data-driven debate replaces opinion-driven debate**. When a team argues about whether a prompt change is good, the question becomes *what does the eval show?* rather than *whose taste is right?*. This is a meaningful improvement: it shifts the team's center of gravity from rhetoric to data, and it brings new engineers into the conversation faster because the data is the artifact, not internal-tacit-knowledge. *Management*: explicitly call out when the team is reaching for opinion when an eval-able question exists. Make *we don't know, run the eval* a normalized response.


2. **Negative: over-anchoring on the eval's existing dimensions**. When the eval has four dimensions, the team optimizes those four dimensions. If a fifth dimension matters but is not in the eval, it can be neglected. Goodhart's law applies: a measure that becomes a target ceases to be a good measure. *Management*: the quarterly coverage review (§4.11) catches new dimensions before they ossify outside the eval. The team has to commit to expanding the eval as the system's responsibilities expand, not just as a maintenance task, but as a strategic discipline.


A third effect worth mentioning: **eval-as-CI raises the bar for what counts as *engineering* on the team**. Engineers who default to *just ship and see* find their work bouncing back at the gate; engineers who default to *measure before shipping* see their workflow rewarded. Over time, the team's average engineer skews more disciplined. This is mostly positive but can be exclusionary if not managed: junior engineers may need explicit training on how to write evals, not just code. *Management*: include eval-writing in onboarding; pair junior engineers with senior engineers on the first few evals they write.


**Q2.** *The end of build-vs-buy*. Speculate intelligently: by 2030, will the build-vs-buy question for eval infrastructure look different from how it looks in 2026? Identify two forces likely to shift the answer.


**Discussion:** Two forces likely to shift the answer:


1. **Eval-tool commoditization**. The 2026 landscape has five-ish tools competing on overlapping ground. By 2030, consolidation is likely — most of the OSS tools merge into one or two, the SaaS vendors are acquired into larger observability platforms (Datadog, Honeycomb, etc.), and the eval-tool category may be subsumed into the *AI observability* category. If consolidation happens, build becomes harder to justify (because the buy options are stronger) and the buy-side cost drops (because the consolidated vendors compete on price).


2. **AI-native eval generation**. Currently, building a golden set is the expensive part of an eval: human labeling, calibration, kappa. As LLMs improve, *eval generation* (an LLM generating golden-set cases plus labels, with smaller human-validation overhead) becomes more reliable. If this trend continues, the build side of build-vs-buy becomes cheaper for the team that has good LLM access (which is everyone) and less of a differentiator for SaaS vendors. Build may regain ground.


Net by 2030: probably the same overall framework (build for regulated, buy for general, hybrid in the middle), but the *labor* on both sides drops significantly. Eval infrastructure may go from a 10-20% job to a 5% job for a mid-size team. The discipline of eval-driven engineering will remain; the cost will compress.


A wild card: **what if 2030 frontier models are reliably better than current LLM-as-judge?** Then the calibration discipline (kappa against humans) compresses too, because the judge is more reliably aligned with humans than humans are with each other. This would be a different world; the eval-design work shifts from *calibrate the judge* to *design the rubric the judge will apply*, which is a meaningful but smaller change. The discipline survives; the implementation changes.


The honest summary: the tooling shifts faster than the discipline. The discipline of eval-driven engineering is the durable thing this chapter teaches. The specific tool names are time-stamped.


**Q3.** *Should eval-as-CI itself be eval'd?* The binding workflow #1 (§5.6) is a piece of engineering: a GitHub Actions job, a comparison script, a gating rule. Chapter 4 argued that any engineering artifact with consequential behavior deserves an eval. Apply that reasoning recursively: does the eval-as-CI workflow itself need an eval? Argue your position. If yes, sketch what the meta-eval would measure; if no, identify the disanalogy with the rest of the eval discipline.


**Discussion:** **For yes**: the eval-as-CI workflow has consequential behavior. It blocks PRs from merging, which has real cost (engineering time blocked) and real benefit (regressions prevented). It can fail in characteristic ways: false positives (block a PR that did not actually regress production behavior, perhaps because of LLM-as-judge noise) and false negatives (let through a PR that regressed in a slice the golden set does not cover). These failure modes are exactly the kind that Chapter 4's discipline argues should be measured. A meta-eval would measure, over time: false-positive rate (PRs blocked by the gate that were later judged to be no-regression, either by reverting the gate's verdict or by retrospective review of production behavior), false-negative rate (production regressions that the gate did not catch, identified after the fact when customers complained or AI ops escalated), and time-to-detection for true regressions. These are operationalizable; running the meta-eval once a quarter is feasible. The workflow's failure modes become visible and the team can tune the gate's thresholds based on data rather than intuition.


**For no**: the disanalogy is that the eval-as-CI workflow's value is not in the average case but in the tail. Most PRs do not produce regressions; most invocations of the gate are uninteresting. The gate's value is concentrated in the small fraction of PRs that would have regressed if not caught. Statistical evaluation of this tail-concentrated value requires either much larger sample sizes than are practical (running thousands of PRs to detect the gate's effect on a handful of would-have-been-regressions), or stronger ground truth than is usually available (you need to know what would have happened in production without the gate, which is a counterfactual). The eval discipline of measuring against a representative golden set does not fit cleanly. The right discipline for the workflow is not eval-as-CI on itself, but operational discipline: post-incident reviews, periodic review of blocked PRs, occasional adversarial-testing exercises where a known-bad change is submitted to verify the gate catches it.


The honest answer is that *some* of the eval-as-CI workflow is eval-able and some is not. The comparison script is a small piece of code with deterministic behavior; it deserves unit tests (which it has, hopefully) but not an eval. The gate's threshold-setting is a tunable parameter; its effect on false-positive and false-negative rates is empirically measurable over time and the team should treat the tuning as a regular operational discipline, not as a once-and-forget setting. The judge model's calibration (already covered by Chapter 4 §4.5) is the eval-able part. The workflow's wiring (does the GitHub Action correctly fetch the baseline, run the comparison, comment on the PR?) is testable through CI-meta-tests (run the workflow on a synthetic PR with a known regression, confirm it produces the expected gate verdict). The principle is: eval the parts whose behavior is probabilistic, test the parts whose behavior is deterministic, and accept that some operational discipline (post-incident review, threshold tuning) is the right discipline for the parts that are neither.


The recursive question (does the meta-eval need an eval?) terminates here. At some point, engineering discipline rests on judgment rather than on measurement. Chapter 24 will return to where that line sits and why drawing it correctly is part of senior engineering practice.

© Socratopia — socratopia.app← PreviousEval-Driven Development — The Spec That Doesn't Exist YetNext →Prompt Engineering — What Still Matters in 2026•*Eval the probabilistic parts, unit-test the deterministic ones, accept that some discipline is just operational judgment. That line is where senior engineering lives. Ready to step into the prompt workbench next chapter?

Download FreeSocratopia · No reading required · No language barrier