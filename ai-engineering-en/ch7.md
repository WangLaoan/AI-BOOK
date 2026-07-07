# Chapter 7: Structured Output — Forcing the LLM to Speak JSON


The model's default output is prose. Beautiful prose, sometimes; well-formed prose, usually; useful prose for a chat surface, almost always. But your downstream code does not consume prose. Your downstream code consumes data: dicts, records, rows in a table, parameters to a function call. The gap between *the model produces prose* and *my code needs data* is the gap that structured output fills.


This sounds like a small problem. It is not. Structured output, in the form most production systems actually need, is one of the densest engineering surfaces in AI engineering. It touches schema design, validation discipline, error recovery, prompt-level guidance, the choice between native APIs and library wrappers, and the question of what to do when the model produces JSON that parses but is wrong. Get it right and your pipeline is rock-solid; get it wrong and you have a fleet of crash loops in production.


This chapter walks the modern stack: native JSON-schema modes, `instructor` for Pydantic-typed outputs, `outlines` for logit-level constrained generation, tool calling as a special case of structured output, and the failure modes specific to this layer. The chapter's binding deliverable is workflow #3: a production-grade Pydantic + `instructor` + native JSON-schema pipeline with `tenacity` retry and a discriminated-union schema.


## 7.1 Why structured output is not optional


Three motivations:


**Programmatic consumers.** Your code reads the model's output and dispatches on it. If the output is *prose containing the answer somewhere*, your code does brittle string parsing. If the output is *a JSON object with named fields*, your code does dict access. The former breaks every time the model changes its phrasing; the latter breaks only when the schema changes (and you can detect the schema change with validation).


**Eval discipline.** Evaluating structured output is straightforward (field-level comparison, validation, exact-match on specific elements). Evaluating prose is hard (LLM-as-judge, rubric scoring, all the complexity from Chapter 4). Forcing structure into the output simplifies the eval, which raises the bar for what you can confidently ship.


**Cost and latency.** Structured outputs are usually shorter than equivalent prose. A field-by-field JSON object encoding *severity: high; affected file: auth.py; suggested fix: use environment variables* is shorter than a paragraph of code-review prose conveying the same information. At the 5× output cost multiplier (Chapter 3), this is a real cost lever.


A team that ships LLM features without taking structured output seriously is paying with engineering hours at the parser layer, with eval complexity, and with token cost on every call. None of these scale.


## 7.2 The modern stack: native JSON-schema modes


In 2026, the major providers offer **native JSON-schema modes**. You supply a JSON schema; the API enforces that the model's output conforms to it. Under the hood, the providers use *constrained decoding* — at each token generation step, the model's output distribution is restricted to tokens that keep the output as a valid continuation of the schema.


The implementation varies:


- **Anthropic** offers structured output via the tool-use mechanism. You define a tool with the schema you want; you set `tool_choice` to force the tool; the model's output is the tool-call arguments, which conform to the schema.
- **OpenAI** offers a `response_format` parameter that takes a JSON schema directly. The Structured Output mode (gated behind a specific model version) guarantees schema conformance.
- **Google Gemini** supports a similar response-schema parameter.


All three support the same fundamental semantics: *the model's output is JSON that validates against your schema; the API does the enforcement; if the schema cannot be satisfied, the API returns an error rather than malformed output.*


### Definition: Constrained decoding


A token-generation strategy in which the LLM's next-token probability distribution is masked at each step to allow only tokens that produce a valid continuation of the required output structure (a JSON schema, a regular expression, a context-free grammar). The model's expressive choices are constrained mechanically; the model cannot emit invalid output even if its natural distribution would.


In plain language: the model normally picks any token. With constrained decoding, the picker is filtered — only tokens that keep the output valid are allowed. The result is *guaranteed* valid structure, where *guaranteed* refers to syntactic validity (the output parses) but not semantic correctness (the output may parse to nonsense).


The 2026 default: **use native JSON-schema mode for any structured output, on any provider that supports it**. Library wrappers (`instructor`, `outlines`) add ergonomic improvements on top.


## 7.3 `instructor`: Pydantic-typed structured output


`instructor` is a Python library that wraps the major provider APIs and lets you specify the output schema as a Pydantic model. The library translates the Pydantic schema into the provider's JSON-schema format, makes the call, validates the response, and returns a typed Python object.


```
from typing import Literal
from pydantic import BaseModel, Field
import instructor
from anthropic import Anthropic

class CodeReviewItem(BaseModel):
    severity: Literal["critical", "major", "minor"]
    file: str
    line: int = Field(ge=1, description="Line number, 1-indexed")
    issue: str
    suggested_fix: str

class CodeReview(BaseModel):
    overall_assessment: str
    items: list[CodeReviewItem]

client = instructor.from_anthropic(Anthropic())

review = client.messages.create(
    model="claude-sonnet-4-20260315",
    max_tokens=1024,
    response_model=CodeReview,
    messages=[{"role": "user", "content": diff_text}],
)

# review is a typed CodeReview object; review.items is list[CodeReviewItem]
```


What `instructor` gives you over native JSON-schema mode:


1. **Pydantic v2 validation**. Beyond schema conformance, Pydantic validates types, constraints (`ge=1`, `min_length=1`), and custom validators. A field declared as `Literal["critical", "major", "minor"]` is validated to be one of those three strings; a `line: int = Field(ge=1)` is validated to be at least 1.
2. **Typed Python objects**. The return value is a typed object, not a dict. Your IDE knows the fields; refactoring is safe; bugs from typos in dict-key access vanish.
3. **Automatic schema generation**. You write the Pydantic model; the library generates the JSON schema. Schema and code stay in sync.
4. **Provider abstraction**. The same Pydantic model works against Anthropic, OpenAI, Google with one line changed. Useful when you may switch providers or run multi-provider in production.
5. **Built-in retry on validation failure**. If the model produces JSON that conforms to the schema but fails Pydantic validation (e.g., the `line` is 0 instead of ≥1), the library retries with the validation error fed back as a message. Configurable retry count.


The library is small enough to be auditable; the productivity gain is large enough to recommend. In 2026, most Python teams reaching for Pydantic-typed structured output reach for `instructor`.


## 7.4 Discriminated unions: handling structured branching


Many real outputs are unions: *the model should return either a `success` response or an `error` response, with different fields in each case*. Naive union handling produces ambiguity — the validator doesn't know which variant to use. **Discriminated unions** solve this by adding a *discriminator field* that explicitly identifies the variant.


```
from pydantic import BaseModel, Field
from typing import Literal, Annotated, Union

class SuccessResponse(BaseModel):
    kind: Literal["success"]
    summary: str
    confidence: float = Field(ge=0.0, le=1.0)

class ErrorResponse(BaseModel):
    kind: Literal["error"]
    reason: Literal["unparseable_input", "low_confidence", "policy_violation"]
    detail: str

Response = Annotated[Union[SuccessResponse, ErrorResponse], Field(discriminator="kind")]

class WrappedResponse(BaseModel):
    result: Response
```


Now when the model produces output, the `kind` field tells the validator which variant to use. The downstream code does:


```
result = call_llm(...).result
if result.kind == "success":
    use_summary(result.summary, result.confidence)
elif result.kind == "error":
    handle_error(result.reason, result.detail)
```


The pattern is critical for any non-trivial output. Without discrimination, the model's structured output gets ambiguous when fields are shared across variants; with discrimination, the downstream code is type-safe and the validator works deterministically.


Discriminated unions are also the foundation of the *graceful-failure pattern*: instead of asking the model to *always* produce a successful answer, you give it a structured *error* variant it can produce when the task is impossible. The model has a defined exit ramp other than hallucinating. The Beacon clinical-notes summarizer uses this pattern: when the dictation is unparseable, the model produces `{kind: "error", reason: "unparseable_input", detail: "..."}` rather than guessing.


## 7.5 `outlines` and logit-level constraints


`outlines` is a library that goes one level deeper than `instructor`. Rather than asking the provider to enforce the schema, `outlines` modifies the token-generation step itself — masking the logits at every step to enforce a regular expression, a context-free grammar, or a JSON schema.


```
import outlines

# outlines does logit-level masking, which requires access to the model's
# raw logits. That means it works against local / self-hosted models (via
# `transformers`, `vllm`, `llama.cpp`), not against provider APIs that
# only expose completion text. Use `instructor` for API providers; use
# `outlines` when you're serving the model yourself.
model = outlines.models.transformers("microsoft/Phi-4-mini-instruct")
generator = outlines.generate.json(model, CodeReview)
result = generator(diff_text)
```


When `outlines` shines:


- **Provider-side schema mode is unavailable.** Open-source models served via vLLM, llama.cpp, or your own infrastructure may not have native JSON-schema mode; `outlines` provides it.
- **You need constraints beyond JSON-schema.** Regex-constrained generation (output must match `\d{3}-\d{3}-\d{4}` for a phone number; output must end in `.json`); context-free grammar constraints (output is valid SQL).
- **You need full control of the constraint logic.** `outlines` lets you write custom constraints that the provider's API does not support.


When `outlines` is overkill:


- **A frontier provider's native JSON-schema mode already meets your needs.** Most production cases. Native mode is simpler, well-supported, and benefits from provider-side optimization.
- **The constraint is for content, not syntax.** `outlines` enforces syntactic validity; it does not make the model produce *semantically correct* output. Don't use it for problems it cannot solve.


The 2026 split: native JSON-schema mode for ~85% of production cases; `outlines` for self-hosted / open-source / unusual-constraint use cases.


## 7.6 Tool calling as structured output


Tool calling (Chapter 13) is, mechanically, a special case of structured output. The model's output is the *arguments* to a function call; the schema is the function's signature. When you define an Anthropic or OpenAI tool, you supply a JSON schema for its parameters; the model's tool-use output conforms to that schema.


```
tools = [{
    "name": "search_patient_records",
    "description": "Search Beacon's patient records by criteria",
    "input_schema": {
        "type": "object",
        "properties": {
            "patient_id": {"type": "string", "pattern": "^MRN-\\d{8}$"},
            "date_from": {"type": "string", "format": "date"},
            "date_to": {"type": "string", "format": "date"},
        },
        "required": ["patient_id"],
    },
}]
```


The model's tool-call output:


```
{
    "name": "search_patient_records",
    "input": {"patient_id": "MRN-12345678", "date_from": "2025-01-01"}
}
```


The same constrained-decoding mechanism applies. The same Pydantic-typed wrapping (`instructor`'s tool-call mode) applies. Chapter 13 builds out the agent loop; this chapter establishes that tools and structured output are two faces of the same engineering surface.


## 7.7 Failure modes in structured output


Three failure modes specific to this layer.


### Failure mode 1: schema too rigid


The schema is so constrained that the model cannot represent valid outputs. The `severity: Literal["critical", "major", "minor"]` field we wrote in §7.3 is itself an example: the model encounters a comment-level issue that doesn't fit any of those three tiers, and it has to either (a) misclassify (force one of the available tiers, even though none fits), or (b) refuse to produce output. Both are bad.


Mitigation: design schemas with **explicit catch-all options** for the long tail. The fix to §7.3's schema is to extend severity to `Literal["critical", "major", "minor", "informational"]` and let the model use `"informational"` for items that don't merit a real severity tier. The catch-all does not have to be common; it has to exist. Same pattern in other fields: add an `unspecified` enum value wherever the model needs an escape.


### Failure mode 2: schema too loose


The opposite. The schema allows arbitrary strings where it should constrain. The model produces JSON that validates but contains free-form text that the downstream code cannot use. Example: a field defined as `category: str` instead of `category: Literal["A", "B", "C"]`; the model produces `"category": "kind-of-A-but-also-B"` and breaks the downstream switch statement.


Mitigation: **constrain field types as tightly as the downstream code's expectations**. Use `Literal` for finite categorical sets; use `Field(pattern=...)` for format-constrained strings; use `Field(ge=..., le=...)` for numeric ranges. The validator enforces the constraint; the downstream code can trust it.


### Failure mode 3: semantic-but-not-syntactic errors


The output is valid JSON, conforms to the schema, but is wrong. The model says `severity: critical` for a typo fix; the model lists a `file` that doesn't exist in the diff; the model fabricates a `suggested_fix` that doesn't apply. Validation does not catch this; only an eval does.


Mitigation: **structural validation is not enough; rubric or LLM-as-judge eval against semantic correctness is required**. The Chapter 4 eval discipline applies here. A team that ships structured output without the eval layer is shipping a parser that validates wrong answers.


## 7.8 Retries with validation


The native modes are very reliable but not infallible. Even at 99.5% schema conformance, at 100K calls per day you see 500 failures. The right pattern is **retry with the validation error fed back into the prompt**.


```
from tenacity import retry, stop_after_attempt, retry_if_exception_type
from pydantic import ValidationError

@retry(
    stop=stop_after_attempt(3),
    retry=retry_if_exception_type(ValidationError),
    reraise=True,
)
def extract_review(diff_text: str) -> CodeReview:
    return client.messages.create(
        model="claude-sonnet-4-20260315",
        max_tokens=1024,
        response_model=CodeReview,
        messages=[{"role": "user", "content": diff_text}],
    )
```


`instructor`'s built-in retry does this more cleanly than `tenacity` directly: it captures the validation error, appends it as an assistant message + user message ("your previous response failed validation with the following error: ... please retry"), and re-calls. The model usually self-corrects on the retry.


Two things to watch:


1. **Cap the retry count**. Three attempts is the working default. More attempts add cost without proportional success.
2. **Log retries as a metric**. If your retry rate exceeds 1%, the prompt or the schema needs work. If it exceeds 5%, you have a structural problem (schema mismatch, ambiguous instructions, model not capable for the task).


## 7.9 Binding workflow #3: production Pydantic + instructor + JSON-schema + tenacity


The deliverable is a real production module. The example is Beacon's clinical-notes summarizer, simplified to the structure that matters.


First the imports and a module-scoped logger; the retry primitives are listed up front so the decorator block reads cleanly later on:


```
"""beacon_clinical/summarizer.py - production-grade structured summarization."""

import os
import logging
import time
from typing import Literal, Annotated, Union
from pydantic import BaseModel, Field, field_validator
import instructor
from anthropic import Anthropic, APIError
from tenacity import (
    retry,
    stop_after_attempt,
    wait_exponential,
    retry_if_exception_type,
    before_sleep_log,
)

logger = logging.getLogger("beacon.summarizer")
```


Next the schema: nested `Medication`, a `SuccessSummary` with field constraints plus a validator that rejects fabrication tags, a closed-set `ErrorSummary`, and a discriminated union wrapped in an envelope so callers branch on `kind` instead of catching exceptions:


```
# --- Schema ------------------------------------------------------------------

class Medication(BaseModel):
    name: str = Field(min_length=1)
    dosage: str | None = None
    frequency: str | None = None

class SuccessSummary(BaseModel):
    kind: Literal["success"]
    chief_complaint: str = Field(min_length=1)
    history_of_present_illness: str
    examination_findings: list[str] = Field(default_factory=list)
    medications: list[Medication] = Field(default_factory=list)
    plan: str
    confidence: float = Field(ge=0.0, le=1.0)
    unclear_elements: list[str] = Field(default_factory=list)

    @field_validator("chief_complaint")
    @classmethod
    def no_fabricated_placeholder(cls, v: str) -> str:
        forbidden = ["[fabricated]", "[hallucinated]", "(made up)"]
        for tag in forbidden:
            if tag.lower() in v.lower():
                raise ValueError(f"chief_complaint contains forbidden tag: {tag}")
        return v

class ErrorSummary(BaseModel):
    kind: Literal["error"]
    reason: Literal["unparseable", "incomplete", "policy_violation", "low_confidence"]
    detail: str = Field(min_length=1)

Summary = Annotated[Union[SuccessSummary, ErrorSummary], Field(discriminator="kind")]

class SummaryEnvelope(BaseModel):
    result: Summary
```


The client section wraps the Anthropic SDK with `instructor` for automatic schema enforcement, and pins the system prompt as a module constant so the success/error contract sits next to the schema:


```
# --- Client ------------------------------------------------------------------

_raw_client = Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])
_client = instructor.from_anthropic(_raw_client)

SYSTEM_PROMPT = """You are a clinical-notes summarizer for Beacon Health AI.
Given a dictated note, produce a structured summary.

Required behavior:
- If the dictation is parseable and clinically coherent, return {"kind": "success", ...}
- If the dictation is unparseable, incomplete, or contains content you cannot safely summarize, return {"kind": "error", "reason": ..., "detail": ...}
- Never fabricate medications, dosages, or diagnoses. Use the unclear_elements field to mark uncertain content.
"""
```


Finally the call site. `tenacity` retries transport failures (rate limits, 5xx) with backoff, while `instructor`'s `max_retries=3` replays validation errors back to the model. User input is wrapped in `&#x3C;dictation>` tags for prompt-injection hygiene, and one structured log line fires on success:


```
# --- Call --------------------------------------------------------------------

@retry(
    stop=stop_after_attempt(3),
    wait=wait_exponential(multiplier=1, min=1, max=8),
    retry=retry_if_exception_type((APIError,)),
    before_sleep=before_sleep_log(logger, logging.WARNING),
    reraise=True,
)
def summarize_clinical_note(dictation: str, request_id: str) -> SummaryEnvelope:
    t0 = time.monotonic()
    envelope = _client.messages.create(
        model="claude-sonnet-4-20260315",
        max_tokens=1500,
        temperature=0,
        system=SYSTEM_PROMPT,
        messages=[{"role": "user", "content": f"&#x3C;dictation>\n{dictation}\n&#x3C;/dictation>"}],
        response_model=SummaryEnvelope,
        max_retries=3,  # instructor's internal retry on ValidationError
    )
    duration_ms = int((time.monotonic() - t0) * 1000)
    logger.info(
        "summarize ok",
        extra={
            "request_id": request_id,
            "kind": envelope.result.kind,
            "duration_ms": duration_ms,
        },
    )
    return envelope
```


What this code does:


1. **Pydantic schema** with discriminated union (`SuccessSummary` vs `ErrorSummary` via `kind`).
2. **Field-level validation** (`min_length`, `ge`, `le`) and a custom validator catching fabrication markers in the chief complaint.
3. **`instructor`** wraps the Anthropic client; `response_model=SummaryEnvelope` enforces the schema via Anthropic's tool-use structured-output mechanism (per §7.2 — OpenAI uses `response_format`, Anthropic uses tool-use; `instructor` abstracts the difference).
4. **Two layers of retry**:
- `instructor.from_anthropic` wraps the client; `response_model=CodeReview` engages Anthropic's tool-use structured-output mechanism (the provider-side enforcement path described in §7.2; `instructor` abstracts the per-provider difference between `response_format` and tool-use).
- `max_retries=3` configures `instructor`'s internal retry loop: on a `ValidationError`, the library appends the error to the conversation and re-calls; up to 3 attempts.
- After exhausting retries, the `ValidationError` is logged with structured error details and re-raised. The caller decides how to handle the final failure (typically: fall back to the prompt-injection-safe error path; log to the eval store; alert if rate exceeds threshold).


To track retry frequency as a metric: `instructor` exposes hooks; wire the retry callback to increment a counter. The counter feeds your monitoring (Chapter 19); if retry rate spikes, something is wrong (schema mismatch, model behavior change, prompt drift).


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Rewrite this Anthropic + Pydantic extraction code to use `instructor`'s built-in retry, with 3 attempts, structured logging, and proper error propagation.* You verify (a) the `instructor.from_anthropic` API matches the current library version (it has changed over time; check the library docs), and (b) the retry behavior: write a test with an intentionally schema-violating mock to confirm the retry kicks in and the validation error is logged on final failure.


**Q3.** *Design a schema-coverage eval*. The schema-too-rigid failure mode (§7.7) is caught by checking whether the schema can represent every legitimate output. Design an eval that detects this. Specify: (a) input set; (b) what is measured; (c) the failure signal; (d) how to integrate into CI.


Hint
You need cases where the *expected output cannot fit the schema*, and an eval that measures whether the model is forced to misclassify or to fail.


**Answer:**


(a) **Input set**: 30–50 cases representing the long tail: inputs that are subtly different from the common patterns. For the CodeReview Bot: inputs that produce a *comment-level* finding (lower than minor), inputs that produce a *style-only* finding (no severity), inputs that produce a *cross-file* finding (the file field doesn't fit a single value).


(b) **What is measured**:


- **Field-coverage rate**: for each field in the schema, how often does the model use a value that semantically fits versus a value that doesn't fit but conforms?
- **Catch-all-usage rate**: how often does the model use `unspecified` / `other` / catch-all values? A high rate suggests the schema is missing categories; a zero rate may suggest the catch-all is unreachable.
- **Forced-misclassification rate**: cases where a human labeler marks the model's chosen value as "doesn't fit but was the closest available option."


(c) **Failure signal**: if forced-misclassification rate exceeds 5% on the long-tail slice, the schema is too rigid. Specific actions: add a category, broaden the constraint, or split the field into a discriminated union with more variants.


(d) **CI integration**: schema-coverage eval runs on every PR that modifies the schema, plus weekly on the main branch as a background check. When the failure signal triggers, the PR is blocked (for schema changes) or a flag is raised (for weekly main-branch runs).


A complementary eval: **schema-tightness check**. For the schema-too-loose failure, measure how often the validator rejected a model output and a human marked the rejected output as "would have been wrong content anyway." High rejection-and-wrong-content rate suggests the validator is doing useful work; low rejection-and-wrong-content rate (validator rejects but content was fine) suggests the schema is too tight.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Design a schema-coverage eval that catches the schema-too-rigid failure mode. Specify input set, measurement, failure signal, and CI integration.* You verify (a) the proposed input set actually exercises the schema's edge cases (the LLM produces a generic input list; you tune to your specific schema's failure modes), and (b) the failure signal threshold (5% in the answer above) is appropriate for your domain (for high-stakes pipelines, tighter; for low-stakes, looser).


**Q4.** *Migrate from prose + regex parsing to structured output*. Your legacy pipeline calls the LLM with a prose prompt and parses the response with regex. Design a migration that replaces the prose+regex pipeline with `instructor` + native JSON-schema, preserving the same downstream interface. Identify two risks specific to migration.


Hint
The downstream code consumes the regex-parsed output. The migration must keep that interface stable.


**Answer:** Migration steps:


1. **Define a Pydantic schema** that captures exactly the fields the regex was extracting. If the regex parsed `severity: high`, the schema has a `severity: Literal["critical", "major", "minor"]` field. If the regex was lenient (treated missing fields as None), the schema marks fields as Optional.


2. **Build an adapter** that takes the Pydantic object and produces the same dict shape the regex-parsed output had. Downstream code doesn't change.


3. **Run both pipelines in parallel** on a sample of production traffic for 1–2 weeks. Log both outputs; compare them on a per-call basis. The discrepancies are: cases where the regex got it wrong (which the structured pipeline fixes, good); cases where the regex got it right but the structured pipeline gets it wrong (which need investigation).


4. **Phase the cutover** by feature flag. Start with low-stakes calls; observe; expand. The migration may take a month for a high-volume pipeline; that is fine.


5. **Decommission the regex pipeline** when the structured pipeline has been at parity or better for several weeks and the team is confident in the eval.


Two risks specific to migration:


1. **Subtle behavior differences in edge cases.** The regex pipeline may have absorbed certain behaviors (e.g., trimming whitespace, accepting alternate spellings) that the structured pipeline doesn't replicate. The parallel-run period catches these; without it, the migration causes silent regressions.


2. **Cost increase from native JSON-schema mode.** Some providers' structured-output modes have small overhead (the constrained-decoding step adds latency, sometimes a few ms). For very high-volume pipelines, this can be material. Measure during the parallel run; if material, evaluate whether the reliability gain justifies it (usually yes; sometimes routing-by-volume to the cheaper prose pipeline for the easiest cases is the answer).


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I am migrating a legacy prose + regex parsing pipeline to `instructor` + JSON-schema. Outline the migration steps, the parallel-run discipline, and two specific risks.* You verify (a) the proposed parallel-run logic actually preserves downstream contract (write a contract test that confirms both pipelines produce the same dict shape on representative inputs), and (b) the risk list is specific to your pipeline (the LLM gives a generic list; you customize).


**Q5.** *Decide: `instructor` + native JSON-schema vs. `outlines`.* For each scenario, recommend one and justify in three points.


(a) An open-source model (Llama 3.3 70B) self-hosted on vLLM, extracting clinical entities from notes. Pydantic-first codebase.
(b) Anthropic Sonnet via API, extracting structured items from invoices. Pydantic-first codebase.
(c) A research project where the output must conform to a context-free grammar (valid SQL queries with a specific dialect subset).
(d) A small team (4 engineers) running OpenAI gpt-4o-mini at scale; output is a Pydantic discriminated union with three variants.


Hint
§7.3 and §7.5 are the choice surface. The recommendation hinges on (provider-native vs. self-hosted) and (JSON-schema vs. richer constraint).


**Answer:**


(a) **`outlines`.** (1) Self-hosted vLLM doesn't get a native provider-side JSON-schema mode; you need a library that wraps the logit-level constraint. (2) `outlines` integrates with vLLM (and other open-source-model runtimes) cleanly; this is its strongest use case. (3) Pydantic-first is fine: `outlines` accepts Pydantic schemas and produces Pydantic-validated outputs, so the team's existing type hygiene carries over.


(b) **`instructor` + native JSON-schema.** (1) Anthropic's native tool-use structured output (§7.2) is well-optimized provider-side; using `instructor.from_anthropic` engages that path without you implementing the constraint layer. (2) Pydantic-first: `instructor` returns Pydantic objects directly; zero wrapper code. (3) Cost and reliability are better when the constraint is provider-side rather than client-side; there's no token round-trip for retries because the constraint is enforced before emission.


(c) **`outlines`.** (1) Native JSON-schema mode is JSON-only; SQL grammar constraint is not expressible. (2) `outlines` supports context-free grammar constraints (its `outlines.grammar` module), which is the precise tool. (3) Research-context overhead is acceptable; the precision of grammar-level constraint outweighs the operational complexity of running the constraint client-side.


(d) **`instructor` + native JSON-schema.** (1) OpenAI's native structured-output mode (`response_format`) handles discriminated unions cleanly; the schema is provider-enforced. (2) Small team plus scale equals optimize for operational simplicity; `instructor` is the lightest-touch library. (3) Three-variant discriminated union is a textbook fit for `instructor`'s `response_model` parameter; you get validation, retries, and typed outputs without writing constraint logic.


The general decision rule (worth memorizing): use **`instructor` + native JSON-schema** when the model is via a major-provider API and the output is JSON-shaped. Use **`outlines`** when (i) the model is self-hosted or (ii) the constraint is richer than JSON-schema (regex, grammar). A codebase can use both; pick per pipeline.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *For each of these four scenarios, recommend `instructor` + native JSON-schema vs. `outlines` and justify briefly.* You verify (a) the LLM correctly identifies which scenarios are self-hosted vs. provider-API (the deciding factor; LLMs sometimes muddle this), and (b) the LLM recognizes the SQL grammar case as outside JSON-schema's coverage (a common LLM oversight is to claim JSON-schema can express any constraint; it can't).


**Q6.** *Cross-chapter: structured output as the substrate for a Chapter 6 prompt registry.* Combine the chapter's discriminated-union pattern with Chapter 6's prompt registry. The registry stores prompts; the structured-output schema lives alongside each prompt. Design the integration: where the schema is stored, how versioning interacts, and what an eval looks like for a registry where the prompt and schema co-version.


Hint
§6.4 has the registry; §7.9 has the schema-and-prompt-co-design pattern. The integration question is how to version both together.


**Answer:**


**Storage layout.** Extend §6.4's structure: each prompt version owns its schema.


```
prompts/
├── manifest.yaml
├── clinical_summary/
│   ├── v1/
│   │   ├── prompt.md
│   │   ├── schema.py
│   │   └── eval_baseline.json
│   ├── v2/
│   │   ├── prompt.md
│   │   ├── schema.py
│   │   └── eval_baseline.json
│   └── v3/
│       ├── prompt.md
│       ├── schema.py
│       └── eval_baseline.json
└── code_review/
    └── ...
```


Each version directory contains the prompt text, the Pydantic schema, and the eval baseline scores. The prompt and schema are versioned together because they co-evolve: a schema change usually requires a prompt change (the new variant needs new instructions) and vice versa. Versioning them independently produces drift where a prompt expects a schema field that doesn't exist or vice versa.


**Loader.** Extend the §6.4 loader to import the schema from `schema.py` as a Python module:


```
import importlib.util

def load(self, name: str) -> tuple[Prompt, type[BaseModel]]:
    version = self.manifest[self.env][name]
    base = self.root / name / f"v{version}"
    prompt = self._load_prompt(base / "prompt.md")
    spec = importlib.util.spec_from_file_location(
        f"{name}_v{version}_schema",
        base / "schema.py",
    )
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    schema_cls = getattr(module, "Summary")  # convention: the union is named `Summary`
    return prompt, schema_cls
```


The loader returns both artifacts; the caller invokes the model with the prompt and the schema together.


**Versioning interaction.**


- *Prompt-only change*: typo fix, instruction-tuning. Bump prompt version, keep schema version. Common.
- *Schema-only change*: tighten a field constraint without changing instructions. Rare but possible. Bump schema version, keep prompt.
- *Prompt-and-schema change*: add a new discriminated-union variant with corresponding instructions. Bump both. The most common substantive change.


The manifest entry pins the *directory* (which is the joint version), not separate version numbers; the joint pin avoids the drift case.


**Eval design.** Each version's `eval_baseline.json` records scores on the multi-axis rubric (per Chapter 4) plus structural metrics specific to the schema:


```
{
  "version": "v3",
  "eval_set": "clinical_v3",
  "axes": {
    "accuracy": 0.91,
    "completeness": 0.86,
    "citation_grounding": 0.93,
    "tone": 0.88
  },
  "structural": {
    "schema_validation_pass_rate": 0.998,
    "human_review_variant_rate": 0.12,
    "unparseable_variant_rate": 0.03,
    "catch_all_field_usage_rate": 0.04
  }
}
```


The structural metrics catch schema-too-rigid and schema-too-loose failures (per Q6 above). Promotion gates require both: axis scores no worse than baseline within noise, structural metrics within healthy ranges.


**Why this integration matters.** Prompts and schemas are tightly coupled in production: changing one without testing the other produces silent regressions. Co-versioning forces the joint test; the registry's deployment discipline applies to both. A team that runs prompt updates through this loop ships changes confidently; a team that updates prompts without the schema check (or vice versa) accumulates the small drift that produces big surprises.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Design a prompt registry that co-versions prompts and Pydantic schemas. File layout, loader code, versioning rules, and eval format. Cross-reference Chapter 6's registry pattern.* You verify (a) the LLM proposes *joint* versioning (one directory per joint version) rather than two independent version numbers (independent versioning produces drift; the LLM occasionally proposes it as if it were simpler), and (b) the eval format includes the *structural metrics* (schema validation pass rate, variant distribution) not just the standard axis scores; without these, schema-level regressions go undetected.


### Think Deeper


**Q1.** *The end of regex parsing.* Argue that, by 2030, the prose + regex parsing pattern will be considered an anti-pattern in AI engineering, on par with `eval()` of user input in classical web development. Then argue the opposite: that some specific use cases will keep the prose+regex pattern alive. Conclude with a specific use case where each argument is correct.


**Discussion:** **The end argument**: Structured output via constrained decoding is now reliable and ergonomic. The cost difference is negligible; the maintenance difference is large (regex breaks on every prompt-style change). As tooling matures and engineers get reflexes for structured-first design, the prose-then-regex pipeline becomes a legacy pattern, recognizable as the kind of thing a 2026 codebase had but a 2030 codebase replaces. The pattern of *call the LLM, regex the response* will be the kind of code a new hire is told to refactor in their first month.


**The not-quite-end argument**: Some use cases need free-form prose output as the primary artifact (creative writing, drafting communications, generating user-facing prose). For these, *structured output* is the wrong frame — the prose *is* the output. A team that needs to extract one specific field from the prose (e.g., the suggested title from a generated article) may use a small regex or a small structured-output call against the prose as a downstream step. The prose-plus-extraction pattern is durable.


**Conclude with use cases**: The *prose-then-regex* pipeline is the anti-pattern for *information extraction* tasks (pulling specific data out of a known input). By 2030, this should always be structured. The *prose-as-output-plus-secondary-extraction* pattern survives for *generation* tasks where the prose is the deliverable. The distinction is: is the prose the product (then prose is fine), or is the prose just a delivery mechanism for the data (then structured is correct)? Teams that confuse the two ship anti-patterns; teams that distinguish them ship maintainable code.


**Q2.** *Schemas as API contracts.* The chapter argues that schemas should expose model uncertainty rather than hide it. Extend this principle: argue that schemas are not just internal data definitions but also API contracts that shape how the *downstream system* handles failure. Identify two design choices in schema design that have downstream consequences far beyond the schema itself.


**Discussion:** A schema is not just a constraint on the model's output; it is a contract for what the downstream system can expect, and the design choices in the schema propagate through every layer below.


Design choice 1: **whether to have an explicit error variant**. A schema with only `SuccessSummary` forces every model output into the success shape, which forces the downstream code into an *exceptional* error path (try/except, sentinel values, retry-until-it-works). A schema with a discriminated `ErrorSummary` makes errors a *first-class* part of the API; the downstream code branches on the variant; logging, monitoring, retry policies are all built on the typed error variant rather than on exception handling. This is the difference between a pipeline that handles failure systematically and a pipeline that treats failure as a deviation.


Design choice 2: **whether uncertainty is a field or a separate variant**. A `confidence: float` field embeds uncertainty into successes; a `HumanReviewRequired` variant makes uncertainty its own typed outcome. The downstream consequences differ: a `confidence` field requires downstream code to check the value on every consumer (and to know what threshold matters); a variant routes the output to a different code path automatically, with no consumer-side threshold logic. The variant pattern is heavier in schema but lighter in downstream code; the field pattern is lighter in schema but pushes complexity to every consumer.


The general principle: **schema design is downstream-design**. A schema that hides failure forces every consumer to invent its own failure handling; a schema that exposes failure structurally lets consumers focus on success. The cost of schema discipline is real (more variants, more validators); the savings downstream are real and often larger. Senior engineers learn to design schemas backward from how the downstream code wants to consume the output, not forward from what fields the model could produce.


**Q3.** *The convergence question: do structured-output libraries survive as the model improves?* In 2026, `instructor`, `outlines`, and provider-native JSON-schema modes are necessary because LLMs without these tools produce JSON that sometimes fails to parse or sometimes fails to conform. Speculate about 2030: if frontier models reach effectively perfect JSON-conformance on their own, do these libraries become obsolete, or do they survive on other grounds? Argue both sides. Identify the function that survives even if the literal *constrained decoding* problem is solved.


**Discussion:** **The obsolescence argument.** The libraries solve a specific technical problem: the model's next-token distribution sometimes places non-trivial mass on tokens that would produce invalid JSON. By 2030, frontier-tier models may eliminate this through better training (post-training reinforcement against schema violations, native structured-output capabilities in the base model). At that point, the constraint layer is solving a non-problem. Pydantic stays as a type system; the constraint-enforcement libraries fade.


**The survival argument.** Even if the *syntactic* problem disappears, the libraries serve functions that don't go away:


1. **Type-aware Python ergonomics.** `instructor.from_anthropic` returns a Pydantic object, not a JSON string. The library's value is the *binding between LLM output and Python types*, not just constraint enforcement. As long as Python codebases use Pydantic (and they will), libraries that produce Pydantic objects from LLM calls add productivity even with perfect provider JSON.


2. **Provider abstraction.** `instructor` works with Anthropic, OpenAI, Google, others. Production codebases value the abstraction layer; the same code path supports multiple providers behind a single API. The library's value is partly portability, independent of constraint enforcement.


3. **Retry + validation feedback loop.** Even with perfect syntactic conformance, *semantic* errors persist (§7.7 failure mode 3). A field validator that rejects the model's output and re-prompts with the error message is library-level work. Without the library, every codebase reinvents this loop. The libraries package the loop.


4. **Constraints beyond JSON-schema.** `outlines`-style grammar constraints stay useful as long as some outputs need richer constraints than schema (SQL, regex, custom grammars). Frontier models will not natively constrain to *every* possible grammar; the library layer provides this.


**The function that survives.** Even if the literal constrained-decoding problem disappears, the libraries' role as *integration layer* between LLM calls and typed application code persists. They cease to be "constraint enforcement libraries" and become "LLM-to-application integration libraries" with constraint enforcement as one of several functions.


**2030 prediction.** `instructor` looks similar in 2030 to its 2026 form, with the constraint-enforcement layer thinned (because the providers handle most of it natively) but the type-binding, retry-loop, and provider-abstraction layers thickened. `outlines` survives in the long-tail (research projects, self-hosted models, grammar-constrained outputs). Pydantic remains the type substrate. The libraries' *name* may even survive; their *function set* shifts.


The general lesson: **libraries that solve a technical problem die when the problem goes away; libraries that occupy a useful position in the stack survive even as the problem they originally addressed evaporates**. `instructor`'s position (between LLM and Pydantic) is durable; the constraint-enforcement angle is one historical justification for the position, not the only one.

© Socratopia — socratopia.app← PreviousPrompt Engineering — What Still Matters in 2026Next →Context Engineering and the Long-Context vs RAG Decision Tree•*Want to take that medications-field incident and write a stricter field_validator for one of your own schemas — and see how many places are quietly hiding the same failure mode?

Download FreeSocratopia · No reading required · No language barrier