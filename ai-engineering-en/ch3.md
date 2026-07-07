# Chapter 3: Working with the LLM API — The Engineer's First Tool


> **Current as of 2026.** Snapshot date for the dollar figures below: mid-2026. Anthropic Claude Sonnet 4 at 3.00 USD/1M input fresh + 0.30 USD/1M cached read + 15.00 USD/1M output; OpenAI GPT-4o at 2.50 USD/10.00 USD; Gemini 2.5 Flash at 0.10 USD/0.40 USD; DeepSeek V3 at 0.27 USD/1.10. USD Before you copy any of these into a budget spreadsheet, check the provider's current pricing page; these numbers drift quarterly. The mental model of what an API call actually does is the part that's worth committing to memory.


Aiyana's first commit at Beacon Health AI in her new role was forty-three lines of Python. The relevant six lines were these:


```
from anthropic import Anthropic

client = Anthropic()
response = client.messages.create(
    model="claude-sonnet-4-20260315",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Hello, world"}],
)
print(response.content[0].text)
```


That is the entire API. Everything you will see in this book wraps around that call. Streaming wraps it. Tool use wraps it. RAG wraps it. Agents wrap it. Production observability wraps it. But the call itself is six lines and you should be able to write it in your sleep.


This chapter takes those six lines apart, then puts them back together with the full set of knobs you will actually turn in production. By the end you will know what every parameter on a chat-completions call does, when to set it and when to leave the default, how to read the rate-limit headers, how to handle the failure modes, and what your bill looks like for the call you just made.


This is the engineer's first tool. Pick it up.


## 3.1 The chat-completions shape


Every modern LLM API in 2026 shares the same basic shape, with cosmetic differences in field names. We will use Anthropic's shape as the canonical example and note OpenAI / Google differences where they matter.


The request is a JSON object with at minimum:


- **`model`**: a string naming the specific model version. Always pin to a dated version (`claude-sonnet-4-20260315`, not `claude-sonnet-4`) in production. Aliases can move underneath you.
- **`messages`**: an array of message objects. Each message has a **role** and **content**. Roles are `system`, `user`, `assistant` (and `tool` on some APIs).
- **`max_tokens`**: the upper bound on output length, in tokens. Required on Anthropic; optional on OpenAI but you should always set it.


Optional but operationally important:


- **`temperature`**: 0 to 2 (Anthropic clamps at 1). Sampling temperature, per Chapter 2.
- **`top_p`**: 0 to 1. Nucleus sampling.
- **`top_k`**: positive integer. Top-k sampling. Anthropic exposes it; OpenAI does not.
- **`stop_sequences`** (Anthropic) / **`stop`** (OpenAI): one or more strings; if the model emits any of them, generation stops. Useful for structured output where you want generation to terminate on a delimiter you can post-process.
- **`stream`**: boolean. When true, the response is delivered as a stream of server-sent events (more on §3.6).
- **`tools`**: array of tool schemas. When set, the model can return a tool-use block instead of text (Chapter 13).
- **`tool_choice`**: forces the model to use a specific tool, or auto, or none.
- **`metadata`**: an object the provider stores alongside the request for observability (user IDs, session IDs).
- **`response_format`** (OpenAI) / structured-output schema fields (Anthropic): forces the model to emit a specific JSON shape (Chapter 7).
- **`system`** (Anthropic top-level field) / system role in the messages array (OpenAI): the system prompt.


The response is a JSON object with at minimum:


- **`id`**: a unique identifier for the request. Log this; it is the only way to look up the request later.
- **`model`**: echoed back. Useful for audit; the actual model that ran can differ from what you requested if the provider is doing a silent reroute.
- **`content`** (Anthropic) / **`choices`** (OpenAI): the generated text, often as an array of blocks (text, tool use, etc.).
- **`stop_reason`**: why generation stopped. `end_turn` (model finished), `max_tokens` (hit the cap: your `max_tokens` was too small), `stop_sequence` (your stop sequence fired), `tool_use` (model wants to use a tool).
- **`usage`**: token counts. `input_tokens`, `output_tokens`. Sometimes broken out into `cache_creation_input_tokens`, `cache_read_input_tokens` for cached calls. This is the field your cost dashboard reads.


The response headers also carry information you want:


- **Rate-limit headers**: `anthropic-ratelimit-tokens-remaining`, `anthropic-ratelimit-requests-remaining`, plus reset timestamps. (OpenAI: `x-ratelimit-remaining-tokens`, `x-ratelimit-remaining-requests`.) Read these on every response; cache them; use them to back off proactively before you hit the 429.
- **Request ID** for support tickets (`x-request-id` on most providers).


### Definition: Role


The label attached to each message in the conversation, telling the model how to treat it. Three roles dominate: `system` (instructions from the developer, treated as privileged); `user` (the human or upstream system speaking to the model); `assistant` (the model's previous responses, echoed back when you want it to continue or to reference its own earlier output).


In plain language: roles are how you tell the model *who is speaking*. The model has been trained (per §2.3) to treat system-role content as authoritative configuration, user-role content as the input to act on, and assistant-role content as its own prior speech. The role separation is the foundation of multi-turn conversation and the first line of defense against prompt injection (Chapter 23).


### The minimal multi-turn request


A real call with a system prompt and conversational history:


```
response = client.messages.create(
    model="claude-sonnet-4-20260315",
    max_tokens=1024,
    system="You are a code reviewer for Beacon Health AI. Be concise. Flag security issues with priority. Do not invent file names that are not in the diff.",
    messages=[
        {"role": "user", "content": "Review this diff:\n```python\nimport os\nDB_PASSWORD = 'changeme'\n```"},
        {"role": "assistant", "content": "Security issue: hard-coded password 'changeme' is a placeholder credential committed to source. Move to environment variable; document the expected variable name in the README."},
        {"role": "user", "content": "What variable name do you suggest?"},
    ],
    temperature=0,
)
```


This is the shape you will work with for the rest of your career. Note the pinned model version, the explicit `max_tokens`, the system prompt that gives the model its role and the hard constraints, and `temperature=0` for reproducibility on a code-review task where you do not want creativity.


## 3.2 Streaming: what it is and when to use it


By default, a chat-completions call holds the connection open until the model finishes generating, then returns the entire response. For a 500-token output at 50 tokens per second, that is a 10-second wait before the user sees anything. For an interactive UI, this is unacceptable.


Streaming changes the delivery model. Instead of waiting for the full response, the API returns a stream of server-sent events (SSE), each containing a piece of the output as it is generated. The client appends each piece to a display buffer; the user sees text appearing token by token, the way ChatGPT looks. The total wall-clock time to finish is the same; the *time to first token* (TTFT) drops to typically 200–600 ms in 2026, which feels instantaneous to a user.


```
with client.messages.stream(
    model="claude-sonnet-4-20260315",
    max_tokens=1024,
    messages=[{"role": "user", "content": "Explain RAG in two paragraphs."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    final = stream.get_final_message()
```


A few practical notes:


1. **Streaming changes your error handling.** A non-streaming call either succeeds entirely or fails entirely. A streaming call can succeed for the first 200 tokens, then fail with a server error, then leave the client with a partial response. Your code has to decide what to do with partial output (show it with an error marker? Discard it? Save it for retry?).
2. **Streaming changes your usage accounting.** With streaming, the `usage` field is delivered at the end of the stream, in a final `message_stop` event. Code that reads `response.usage` directly from a non-streaming response has to be adapted to read the stream's final message.
3. **Streaming is essential for interactive UIs; useless for batch.** A backend job that summarizes 10,000 documents and writes the results to a database has no use for streaming; the database does not care about TTFT. Save the complexity for the cases where it matters.
4. **Streaming is essential for voice.** Sub-500ms TTFT budgets (Chapter 20) cannot be met without streaming. The voice pipeline starts speech synthesis on the first few tokens, in parallel with the model continuing to generate.


## 3.3 Sampling parameters: when to turn each knob


From Chapter 2 you know what temperature, top-p, and top-k do. Here is when an engineer actually changes each from its default.


**Temperature.** The default in most production code is **0.0 for tasks where you want consistency** (code generation in CI, structured extraction, classification, factual question-answering against retrieved context) and **0.7 to 1.0 for tasks where you want diversity** (creative writing, brainstorming, generating multiple candidates to choose from). Mid-range temperatures (0.2–0.5) are sometimes used to introduce a small amount of variation without losing reliability (for instance, a chat assistant where you do not want literally identical responses to identical prompts). The choice is task-specific; default to 0, change only with a reason.


**Top-p.** The default of 1.0 (no truncation) or 0.95 (slight truncation) is fine for nearly all uses. Lowering to 0.5 or 0.8 reduces the chance of the model emitting a wildly unlikely token; this is occasionally useful as a *safety* lever (less surprising outputs) but it interacts with temperature in non-obvious ways. The rule of thumb: turn one knob (temperature) at a time.


**Top-k.** Mostly defunct in 2026. Anthropic exposes it; OpenAI does not; you will rarely touch it. Set it once during exploratory development if you want to compare against top-p; otherwise omit.


**Stop sequences.** Set these whenever you have a delimiter that should terminate generation. Two common patterns:


- *Structured output with a closing delimiter*: ask the model to emit a JSON object ending in `}\n###END###`, and set the stop sequence to `###END###`. The model terminates as soon as it emits the delimiter; you do not pay for trailing tokens.
- *Chain-of-thought with a final answer marker*: have the model think out loud, then emit `Final answer:`, then the answer; if you only want everything before *Final answer:*, set the stop sequence to `Final answer:` and parse the response.


Stop sequences are a small but real cost lever. A response that the model would otherwise pad to 500 tokens often ends at 250 with the right stop sequence. The 5× output-to-input cost ratio (§2.10) means a 250-token saving on output is more cost-effective than the same saving on input.


**max_tokens.** Always set explicitly. The default on most providers is generous (4K or 8K), and a runaway generation can cost you. A code-review response should not need more than 1000 tokens; cap it. A structured-output extraction might need 2000; cap it. A long-form essay might need 4000; cap it. The max_tokens is a *budget*, not a *target*; the model often emits fewer tokens than the cap.


## 3.4 Token limits, context windows, and what happens when you run out


Token usage in a chat-completions call is the sum of:


- **Input tokens**: system prompt + all messages (each role label adds a few tokens) + tool definitions (if any).
- **Output tokens**: the model's response.


The model's context window is the cap on input + output. For Claude Sonnet 4 at 200K, that means input + output ≤ 200K. If you send 198K of input and ask for `max_tokens=4000`, you will get an error: `4000 > 200000 - 198000 = 2000`. The error is straightforward; the bug is usually that your input is bigger than you thought.


A more interesting failure: you send 50K of input and ask for `max_tokens=8000`. The model generates 7950 tokens of output and the response truncates with `stop_reason: "max_tokens"`. You have a partial response. What now?


Three patterns:


1. **Raise the cap and retry.** Useful for first-pass exploratory work. Bad in production because you cannot control cost.
2. **Ask the model to continue.** Send a follow-up `messages` array with the partial output appended as an assistant message and a user message saying *continue from where you left off*. The model will resume. This works but is fragile and doubles your token cost for the chunk you got truncated.
3. **Design the task to fit within `max_tokens`.** This is the right answer in production. If you are summarizing a document and the output is longer than your budget, the document is too long for one call. Break it into sections, summarize each section, then summarize the summaries. (This is *map-reduce summarization*; Chapter 8 will return to it.) Cap each call at a budget that matches the task; trust that you have to architect around the cap.


The general principle: `max_tokens` running out is an *architectural* signal that your task does not fit the call shape, not an *operational* signal that you should raise the cap. Treat it as a design alarm.


## 3.5 Rate limits and the 429


Every provider rate-limits both *requests per minute* (RPM) and *tokens per minute* (TPM). Default tiers in 2026 are tight: Anthropic's free tier starts around 50 RPM / 50K TPM; OpenAI similar. Paid tiers (typically tier 1 through tier 5, gated by total spend) scale up to thousands of RPM and millions of TPM.


When you exceed the limit, the API returns HTTP **429 Too Many Requests**. The response includes a `retry-after` header (or equivalent) telling you how long to wait. Standard practice:


```
import time
from anthropic import APIError

def call_with_retry(client, max_attempts=5, **kwargs):
    for attempt in range(max_attempts):
        try:
            return client.messages.create(**kwargs)
        except APIError as e:
            if e.status_code == 429:
                wait = float(e.response.headers.get("retry-after", 2 ** attempt))
                time.sleep(wait)
                continue
            raise
    raise RuntimeError("Exceeded max retry attempts on 429.")
```


That is the minimal pattern. Production code does more:


- **Read the rate-limit headers on every response, not just on 429**, and back off proactively when the remaining budget drops below a threshold.
- **Add jitter** to the retry wait to avoid thundering-herd retries from a fleet of workers.
- **Differentiate 429 (rate limit) from 529 (overloaded, Anthropic-specific) from 503 (service unavailable)**. The retry behavior is similar but the backoff intervals differ.
- **Have an explicit budget per user / per tenant**, enforced at your gateway layer, before requests even reach the provider. This is the *per-tenant cost governance* pattern that Helios uses (Chapter 17, Chapter 18).


Production-grade retry libraries (`tenacity` in Python is standard) wrap all of this. Use one; do not roll your own beyond the minimal pattern above.


## 3.6 API key management: do not check it into the repo


Aiyana's first PR at Beacon Health AI was three PRs in disguise: one to wire the CodeReview Bot to Anthropic, one to add the API key to dev, and one to add separate keys for staging and production. The key is the bearer credential — anyone with the key can spend the company's money — and the disciplines around handling it were established within her first week.


The discipline, in the order Beacon's team writes it down:


Never commit keys to source control. The key lives in a secrets manager (HashiCorp Vault, AWS Secrets Manager, GCP Secret Manager) or the platform's equivalent, and the code reads it from there at startup. A key that ends up in `git log` is a key that has to be rotated immediately and a budget-cap audit that has to run.


Use separate keys for dev, staging, and production. Different spend budgets, different audit trails, and revoking one does not break the others. Beacon's production key has a monthly cap that would cover ten times their typical traffic; their dev key caps at 200 USD/month per engineer, which is enough to experiment and not enough to lose sleep over.


Rotate quarterly, or on any suspected compromise. Quarterly is conservative; the operational cost is small if your codebase reads from the secrets manager (rotation is a one-line config change).


Use the provider's organization features to scope keys to projects. Anthropic, OpenAI, Google all support sub-organization API key scoping; the scoping pays off the first time you need to debug per-project spend.


Per-developer keys for local development, each with a small budget cap, so a misfire at 2 AM costs 50 USD rather than 50,000. USD The cap is the safety net; the discipline of not running expensive experiments without rate-limiting is the real defense.


Monitor spend per key. A key that is suddenly burning 10× its usual traffic is either compromised or being misused. Alert on it.


The canary that Aiyana's team kept running: a one-line CLI script that reads the API key from the secrets manager and sends a `Hello, world` request. If the key is broken or the secrets manager is misconfigured, the canary tells you in seconds, not after a production deploy.


## 3.7 Cost per token, again: pricing the call you just made


You already saw the pricing structure in §2.10. Let's apply it concretely to the Beacon CodeReview Bot call from §3.1.


The call:


```
response = client.messages.create(
    model="claude-sonnet-4-20260315",
    max_tokens=1024,
    system="You are a code reviewer for Beacon Health AI. Be concise. Flag security issues with priority. Do not invent file names that are not in the diff.",
    messages=[
        {"role": "user", "content": "Review this diff:\n```python\nimport os\nDB_PASSWORD = 'changeme'\n```"},
    ],
    temperature=0,
)
```


The token counts you can read from `response.usage`:


- `input_tokens`: ~50 (system prompt: ~30; user message: ~20; role markers and structural tokens: ~5)
- `output_tokens`: ~80 (the model's review)


At Sonnet 4 fresh-input pricing:


- Input: 50 × 3.00 USD / 1,000,000 = **0.00015 USD**
- Output: 80 × 15.00 USD / 1,000,000 = **0.0012 USD**
- **Total: ~0.00135 USD**


That is the cost of a single PR review *at the tiny inputs sketched above* — a 30-token system prompt and a 20-token user message, which is the smallest plausible API call. At 80 PRs/day across the engineering org, that is **0.11 USD/day, or about 3.20 USD/month** at that floor. A realistic PR review actually sends the diff (Chapter 2 Q1 uses 1200 cached tokens + a 2500-token diff + 800-token output and lands closer to 0.02 USD per PR, or ~48 USD/month at 80 PRs/day); both numbers tell the same story: Beacon Health AI is paying tens of dollars a month for the CodeReview Bot's inference. The engineer's salary spent on building it dwarfs either figure. *Cost is not the right reason to skip this feature.*


But scale up the math. The clinical-notes summarizer at Beacon does about 10,000 summaries per day across the customer base. Each one is a larger call: ~3K tokens of input (the dictated note + a structured system prompt + retrieved patient context) and ~800 tokens of output. At Sonnet 4:


- Input: 3000 × 3.00 USD / 1M = 0.009 USD
- Output: 800 × 15.00 USD / 1M = 0.012 USD
- Per summary: 0.021 USD
- Per day: 10,000 × 0.021 USD = **210 USD/day, or 6,300 USD/month**


Now the cost matters. At this scale, choosing between Sonnet 4 and a cheaper alternative is a real decision. Chapter 17 will route between models; Chapter 18 will cache prompts and explore distillation. For now, the lesson is: **read the bill the call generated**. Treat every `response.usage` field as the meter ticking. It is.


## 3.8 The 2026 model lineup at a glance


A concise cheat sheet for choosing a model in 2026. The classic-triangle sidebar is below at §3.10; this section gives the prose context.


**Frontier tier** (the model you pick when quality matters most):


- **Claude Sonnet 4** (3 USD/15, USD ~500ms p50, 200K context). The default for code, reasoning, structured output. Strong at instruction-following. The pricing premium over GPT-4o is small; the differentiation in 2026 is on long-context handling and tool use, where Claude tends to be slightly more reliable.
- **GPT-4o** (2.50 USD/10, USD ~400ms p50, 128K context). The OpenAI flagship. Strong at chat, multimodal (vision + audio in/out). Slightly cheaper than Claude on output; slightly shorter context window.
- **Gemini 2.5 Pro** (3.50 USD/14, USD ~600ms p50, 2M context in long-context configuration). The long-context specialist. When your task fits in 200K, Claude or GPT are usually preferred; when it needs the 2M window, Gemini is the only game in town.


**Workhorse tier** (the model you pick when cost matters more than top-tier quality):


- **GPT-4o-mini** (0.15 USD/0.60, USD ~300ms p50, 128K context). The cheap-and-fast default. Good for high-volume tasks where the frontier model's quality margin does not justify the 10-20× cost.
- **Claude Haiku 4** (0.80 USD/4, USD ~400ms p50, 200K context). Anthropic's workhorse. Faster than Sonnet, cheaper, but the quality gap is real on hard reasoning. The 200K context is a differentiator over GPT-4o-mini.
- **Gemini 2.5 Flash** (0.10 USD/0.40, USD ~250ms p50, 1M context). The cheapest workhorse. Surprisingly capable for the price, with the long-context window thrown in.
- **DeepSeek V3** (0.27 USD/1.10, USD ~600ms p50, 128K context). The strong open-weight option offered as an API. Real differentiation from the closed-source workhorses on some benchmarks; the latency is higher in 2026.


**Specialist tier** (pick for specific tasks):


- **Code-specific models** (DeepSeek Coder, etc.): sometimes outperform general models on pure code tasks at a fraction of the cost.
- **Embedding models** (Chapter 10): text-embedding-3, Cohere embed-v3, Voyage AI. These are not chat models; they map text to vectors.
- **Vision models** (Chapter 12): GPT-4o Vision, Claude Vision, Gemini Vision. Often the chat model with a vision modality enabled, sometimes with a per-image surcharge.


The pricing changes; the *shape* persists. There will be a frontier tier, a workhorse tier, and specialists. In 2026, the frontier-to-workhorse cost ratio is roughly 10×–25×; the choice between tiers is the central everyday architectural decision, and Chapter 17 will turn that decision into engineering discipline.


## 3.9 Beacon Health AI: Aiyana's first day, instrumented


Aiyana's six-line call (§3.1) is the *Hello, world* of her new role. Her actual first week's work was wrapping it with the things production code needs. Here is what those wrappers look like.


```
import os
import time
import logging
from anthropic import Anthropic, APIError

logger = logging.getLogger("beacon.codereview")
client = Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

SYSTEM_PROMPT = """You are the Beacon Health AI CodeReview Bot.
Review the diff that follows. Output a structured review with:
- Severity (critical/major/minor)
- File and line
- Issue
- Suggested fix
Flag any potential PHI exposure with severity=critical.
Do not invent files or lines not present in the diff.
"""

def review_diff(diff_text: str, request_id: str, max_attempts: int = 3) -> dict:
    for attempt in range(max_attempts):
        try:
            t0 = time.monotonic()
            response = client.messages.create(
                model="claude-sonnet-4-20260315",
                max_tokens=1024,
                system=SYSTEM_PROMPT,
                messages=[{"role": "user", "content": diff_text}],
                temperature=0,
                metadata={"user_id": request_id},
            )
            duration_ms = int((time.monotonic() - t0) * 1000)

            logger.info(
                "codereview ok",
                extra={
                    "request_id": request_id,
                    "anthropic_request_id": response.id,
                    "model": response.model,
                    "input_tokens": response.usage.input_tokens,
                    "output_tokens": response.usage.output_tokens,
                    "duration_ms": duration_ms,
                    "stop_reason": response.stop_reason,
                },
            )

            return {
                "text": response.content[0].text,
                "input_tokens": response.usage.input_tokens,
                "output_tokens": response.usage.output_tokens,
                "duration_ms": duration_ms,
                "anthropic_request_id": response.id,
            }

        except APIError as e:
            if e.status_code == 429:
                wait = float(e.response.headers.get("retry-after", 2 ** attempt))
                logger.warning(
                    "codereview rate limited",
                    extra={"request_id": request_id, "wait_seconds": wait, "attempt": attempt},
                )
                time.sleep(wait)
                continue
            elif e.status_code >= 500:
                wait = 2 ** attempt
                logger.warning(
                    "codereview server error",
                    extra={"request_id": request_id, "status": e.status_code, "wait_seconds": wait, "attempt": attempt},
                )
                time.sleep(wait)
                continue
            else:
                logger.error(
                    "codereview client error",
                    extra={"request_id": request_id, "status": e.status_code, "error": str(e)},
                )
                raise

    raise RuntimeError(f"codereview exceeded {max_attempts} attempts for {request_id}")
```


What is in this code that was not in the six-line version:


1. **The API key is read from environment**, not hard-coded.
2. **Every call is logged** with the request ID, the model version, the token usage, the duration, and the stop reason. This is the data your observability stack consumes (Chapter 19).
3. **Retries handle 429 and 5xx**. The pattern is exponential backoff with the provider's `retry-after` honored when available.
4. **`metadata` carries the request ID forward**. Anthropic stores this and surfaces it in the dashboard; useful for support tickets.
5. **The system prompt is a constant**, not a per-call string. This sets up Chapter 18's prompt caching: if the system prompt is stable, you can mark it for caching and save 90% on the system-prompt portion of every subsequent call.
6. **`temperature=0`** for reproducibility on a reviewer task.
7. **`max_tokens=1024`** is a budget, not a target.


This is approximately the floor of production-grade. Aiyana spent her first week getting to this point. The rest of the book builds layers on top of this floor: evals (Chapter 4–5), prompt versioning (Chapter 6), structured output (Chapter 7), routing (Chapter 17), observability (Chapter 19), cost dashboards (Chapter 18), prompt-injection defense (Chapter 23). But none of those layers replaces the floor. The floor is the call.


## 3.10 Triangle Trade-off sidebar: the 2026 model lineup (classic format)


The classic-table sidebar applied to the model-choice decision an AI engineer makes a hundred times in their first year:


| Model | Input (USD/1M) | Output (USD/1M) | p50 latency | Context | Best for |
|---|---|---|---|---|---|
| Claude Sonnet 4 | 3.00 USD | 15.00 USD | ~500ms | 200K | Code; structured output; long-context reasoning |
| GPT-4o | 2.50 USD | 10.00 USD | ~400ms | 128K | Chat; multimodal (vision + audio); broad default |
| Gemini 2.5 Pro | 3.50 USD | 14.00 USD | ~600ms | 2M | Tasks that need the 2M window |
| Claude Haiku 4 | 0.80 USD | 4.00 USD | ~400ms | 200K | Workhorse with long context |
| GPT-4o-mini | 0.15 USD | 0.60 USD | ~300ms | 128K | High-volume cheap-and-fast |
| Gemini 2.5 Flash | 0.10 USD | 0.40 USD | ~250ms | 1M | Cheapest large-scale |
| DeepSeek V3 | 0.27 USD | 1.10 USD | ~600ms | 128K | Open-weight option; some benchmarks stronger |


Three things to notice in this table:


1. The frontier tier (Sonnet 4, GPT-4o, Gemini 2.5 Pro) is in a roughly 10× cost band over the workhorse tier (Haiku, mini, Flash). The choice between tiers is *almost always* the largest cost lever in your architecture.
2. The frontier tier has a tighter latency band (~400–600 ms) than you might think. The workhorse tier is faster on average, but the difference at user-perceived latency is often smaller than the cost difference suggests.
3. Long context is now standard. The 2M Gemini configuration is the outlier; 128K–200K is the norm. The *long-context-vs-RAG decision tree* (Chapter 8, binding workflow #4) is now a real architectural call for nearly every project.


## 3.11 How This Breaks: the silent reroute


**Failure mode named**: silent version drift. Providers handle deprecation of dated versions differently. OpenAI has, in past cases, *silently rerouted* deprecated aliases to a newer version (the well-known `gpt-3.5-turbo` case): the same string keeps working but the model behind it has shifted. Anthropic, by contrast, returns 404 when a deprecated dated version is called after the cutover date — calls fail loudly rather than rerouting. Both failure modes hurt you: silent reroute lets your behavior shift without warning; loud 404 means a missed deprecation notice produces an outage. A team pins to `claude-sonnet-4-20260315` in code and ships. Two months later, the provider deprecates that dated version. The team did not notice the deprecation notice. On the cutover date, behavior shifts subtly (silent reroute) or the integration starts failing (404). An eval that ran cleanly on the old version starts producing different results — or no results at all. The team interprets the change as model misbehavior or as their own outage; spends a week debugging; eventually traces the issue to the version cutover.


**Real or composite incident**: a composite from across the industry. Several teams have lived this story in 2024–2025, especially around major versioned upgrades. The lesson is well-publicized but easy to forget when the deprecation notice is a quiet email three months in advance.


**Engineering mitigation**: three layers.


1. **Subscribe to your provider's deprecation announcements** and make them route to a team alias, not a single engineer's inbox. Provider announcements are the canonical signal.
2. **Periodically scan your codebase for hardcoded model versions** and verify each is still current. A simple script run weekly is enough.
3. **Run your eval suite against the candidate replacement version** in advance of the cutover. This is the model upgrade workflow (Chapter 21). If the eval results match, the cutover is safe; if they do not, you have time to investigate.


**The eval that would have caught it**: a *model version regression eval*, run against both the current version and the announced replacement version, with a delta-check that flags any score degradation. If the team had been running this on the day the deprecation notice arrived, they would have seen the 4% refusal-rate shift on the replacement model and either (a) found a prompt adjustment that closed the gap, or (b) escalated to the provider with specific data, or (c) made an informed decision to migrate to a different model entirely. The failure mode here is *operational discipline*, not any individual engineering bug, and the eval discipline is what catches it. Chapter 21's binding workflow #14 builds out the alert.


## Chapter Summary


The chat-completions API is six lines of code in its minimal form. Around those six lines you wrap: pinning to dated model versions; setting `max_tokens` as a budget; choosing temperature for reproducibility; managing API keys outside the repo; handling 429s and 5xx with exponential backoff; logging request IDs, token usage, durations, and stop reasons; and reading the bill each call generates. Streaming changes the delivery model for interactive UIs. Sampling parameters (temperature, top-p, top-k, stop sequences) are the levers you turn for specific task profiles. Rate limits and pricing are the operational realities.


The 2026 model lineup splits into a frontier tier (~3 USD/15 USD with ~500 ms latency) and a workhorse tier (~0.10 USD–0.80 USD input / 0.40 USD–4 USD output with ~250–400 ms latency). The choice between tiers is the largest cost lever in everyday architecture; Chapter 17 makes it disciplined.


Aiyana's first-week production wrapper at Beacon Health AI (§3.9) is approximately the floor of production-grade code. Above that floor, the rest of the book builds layers: evals (Chapters 4–5), prompts as versioned artifacts (Chapter 6), structured output (Chapter 7), context engineering (Chapter 8), retrieval (Chapters 9–12), tool use and agents (Chapters 13–15), production architecture (Chapters 16–19), voice and ops (Chapters 20–21), safety and the path beyond off-the-shelf (Chapters 22–23), team and judgment (Chapters 24–25). The thread is continuous; the call you wrote in this chapter is in every chapter that follows.


The mental model from Chapter 2 (token sequences, sampling loops, hallucinations, prompt sensitivity) directly motivates almost every parameter on the API surface: `max_tokens` bounds the loop, `temperature` controls the sampling step, structured output (Chapter 7) constrains the distribution. If you find yourself unsure why a parameter does what it does, the answer is almost always in Chapter 2.


Chapter 4 is next, and it is the chapter that turns API calls into a discipline. Without evals, every layer above the API call is vibes. With evals, the rest of this book has somewhere to stand.


## 3.X Exercises


### Concept Check


**Q1.** A teammate writes the following code and asks you to review it. Identify three issues.


```
client = Anthropic(api_key="sk-ant-1234567890abcdef...")
response = client.messages.create(
    model="claude-sonnet-4",
    messages=[{"role": "user", "content": user_input}],
)
return response.content[0].text
```


Hint
Look at the API key, the model identifier, and what is missing entirely.


**Answer:** Three issues:


1. **API key hard-coded.** The key is committed to source control; anyone with repo access can spend the company's money. It must come from an environment variable or secrets manager: `api_key=os.environ["ANTHROPIC_API_KEY"]`. Rotate the key immediately, as it is already exposed in version history.
2. **Model identifier is an alias, not a pinned version.** `claude-sonnet-4` is the alias; the provider can reroute it silently. Pin to a dated version: `claude-sonnet-4-20260315`. This protects you from the silent reroute (§3.11).
3. **No `max_tokens`, no error handling, no logging.** The call can run away (a malicious or accidentally-long user input could cost real money); a 429 or 5xx will crash the request; there is no record of the call afterwards for debugging or cost attribution. Wrap in the production pattern from §3.9: explicit `max_tokens`, retry on 429/5xx with backoff, log request ID and token usage.


A fourth issue, if you noticed: no system prompt. The model is being given the user's input with no role context. Whether this is wrong depends on the task, but for most production uses you want at least a system prompt that grounds the model in its role and adds basic safety constraints.


**Q2.** Streaming versus non-streaming: identify two scenarios where streaming is essential, two where non-streaming is preferable, and one ambiguous case where the choice depends on additional context.


**Answer:**


Streaming essential:


- **Interactive chat UI**. Users expect ChatGPT-style token-by-token output. Without streaming, the user waits 5–10 seconds before seeing anything; with streaming, they see text appearing in ~300–500 ms. The UX difference is dramatic.
- **Voice pipelines** (Chapter 20). Sub-500 ms TTFT budgets are impossible without streaming. Voice synthesis starts on the first tokens, in parallel with model generation.


Non-streaming preferable:


- **Batch jobs**. Summarizing 10,000 documents and writing summaries to a database. The database does not care about TTFT; the simpler control flow of non-streaming wins.
- **Structured-output extraction where the whole JSON is needed before further processing**. You cannot validate a partial JSON; you have to wait for the full response. Streaming is wasted complexity.


Ambiguous:


- **An API endpoint that wraps an LLM call and returns to a downstream caller.** If the downstream caller is a human-facing UI, you want to forward the stream (server-sent events through your endpoint to the UI). If the downstream caller is another backend service, non-streaming is simpler. The right answer depends on what the caller does with the response, and sometimes the *whole pipeline* has to be streaming for the choice to matter.


**Q3.** Your team is choosing between Sonnet 4 (3 USD/15 USD) and GPT-4o-mini (0.15 USD/0.60 USD) for a high-volume task. The task processes 100K calls per day with a typical 800-input/200-output token shape. Estimate the monthly cost difference. Identify three non-cost factors that should also enter the decision.


**Answer:** Cost per call:


- Sonnet 4: 800 × 3 USD/1M + 200 × 15 USD/1M = 0.0024 USD + 0.003 USD = **0.0054 USD**
- GPT-4o-mini: 800 × 0.15 USD/1M + 200 × 0.60 USD/1M = 0.00012 USD + 0.00012 USD = **0.00024 USD**


Per day at 100K calls:


- Sonnet 4: 540 USD/day
- GPT-4o-mini: 24 USD/day


Per month: **16,200 USD vs 720 USD**. The cost difference is **~15,500 USD/month**, or ~186K USD/year.


Three non-cost factors:


1. **Quality on your evals.** If GPT-4o-mini scores 92% and Sonnet 4 scores 96% on your golden set, the 4-point quality gap may be worth the 186K USD/year, depending on what one error costs you (refund? Customer churn? Compliance violation?). Or it may not (at 100K calls/day, the marginal cost of a percentage point of quality improvement is the *delta cost / delta error rate*, and you should calculate it).
2. **Latency budget.** GPT-4o-mini is faster (~300 ms vs ~500 ms). If your application has a tight latency budget (sub-1-second perceived response time), the workhorse may be necessary even apart from cost.
3. **Failure modes you can tolerate.** Smaller models tend to have failure modes that are harder to predict (more prone to subtle hallucination, weaker tool-use reliability, less robust to adversarial inputs). If the task is high-stakes (regulated industry, customer-binding outputs), the frontier model's robustness premium may be worth paying for.


The right answer is rarely *go cheaper*; it is *run the eval, measure the quality delta, multiply by cost-of-error, compare to cost delta, and decide*. Chapter 17 turns this into the multi-model routing discipline.


**Q4.** A junior engineer asks: "Why pin to a dated model version? It's annoying to update." Explain three concrete things that can go wrong without dated pinning, and one situation where pinning may actually hurt you.


**Answer:** Three things that go wrong:


1. **Silent reroutes** (§3.11). The provider deprecates the alias underneath you; your evals start regressing without any code change; you spend a week debugging.
2. **Eval reproducibility breaks.** If you run an eval today and get 92%, then a colleague runs the same eval next week and gets 89%, you cannot tell whether the prompt changed, the data changed, or the model changed. Pinning the model removes one variable.
3. **Compliance and audit get harder.** Regulated industries (Beacon Health AI's HIPAA context, Strata's legal-tech context) require demonstrating that a model produced a specific output. If the model identifier is an alias, you cannot reconstruct which model actually ran on a given date. Dated pinning makes the audit trail clean.


Where pinning hurts: **production fallback during outages**. If your dated version is having an incident at the provider, you cannot fail over to a different dated version unless you have engineered the fallback. The mitigation is *explicit* fallback chains (Chapter 17's LiteLLM pattern), not unpinned aliases. Pinning is the default; explicit fallback is the safety valve.


**Q5.** Distinguish the five values that `stop_reason` can take on a typical chat-completions API (`end_turn`, `max_tokens`, `stop_sequence`, `tool_use`, plus provider-specific `refusal` or `content_filter`). For each, describe one production failure mode that would be hidden if your code did not check `stop_reason` and instead trusted the returned text unconditionally.


Hint
Each value tells you *why* the model stopped generating. The cases where the model stops for a reason other than "I finished" are the cases where the returned text may not be what you assumed.


**Answer:** The five values and the failure each one hides:


- **`end_turn`**: the model finished naturally. No hidden failure here; this is the happy path. Worth checking only because the *absence* of this value tells you to take a different path.
- **`max_tokens`**: the model ran out of output budget mid-sentence. Hidden failure: your downstream parser receives a truncated string. If you are extracting structured output (Chapter 7), the JSON is incomplete and `json.loads` will raise; if you are returning the text to a user, they see a sentence ending mid-word. Without the check, you silently ship truncations as if they were full answers.
- **`stop_sequence`**: the model emitted a configured stop string and was cut off. Hidden failure: the stop sequence appeared inside the desired content (a code block contains the same delimiter you used as a stop), and you cut the output earlier than intended. The user gets a partial answer that *looks* complete. The diagnostic is that stop_reason is `stop_sequence` but the content is structurally incomplete.
- **`tool_use`**: the model decided to call a tool and is awaiting your tool response. Hidden failure: you ignore the tool-use block in the response, treat the empty (or partial) text content as the model's answer, and the model never actually returned an answer. The user sees nothing or a non-sequitur. Chapter 13 builds the loop that handles this correctly.
- **`refusal` or `content_filter`** (provider-specific): the model declined to respond, or a safety system intercepted the output. Hidden failure: you log "the model said X" when the model actually refused. Worse, downstream business logic may treat the refusal text ("I cannot help with that request") as a real answer and act on it, e.g., emailing a customer the refusal string as if it were a support reply. Chapter 23 builds the safety-aware response handling.


The general principle: `stop_reason` is the field that tells you *what kind of response you got*, not just *whether you got a response*. Production code should branch on it explicitly: success paths handle `end_turn` and `tool_use`; recovery paths handle `max_tokens`; alarms fire on `refusal`/`content_filter`; assertions catch unexpected values. Treating `response.content[0].text` as the answer without checking the stop reason is a class of bug that hides multiple failure modes behind the same symptom (the text looked plausible).


### Application Problems


**Q1.** *Build a minimum-viable production wrapper.* Starting from the six-line Hello-world call in §3.1, write a Python function `call_llm(prompt: str, system: str, request_id: str) -> dict` that adds the production essentials: environment-based API key, pinned model version, explicit max_tokens, temperature=0, retry on 429 and 5xx with exponential backoff and jitter, structured logging of request_id / anthropic_request_id / model / input_tokens / output_tokens / duration_ms / stop_reason, and a typed return shape. Show the function in full.


Hint
The §3.9 example covers most of this. Add jitter to the retry sleep, ensure the return dict has a typed shape, and surface every important field.


**Answer:**


```
import os
import time
import random
import logging
from typing import TypedDict
from anthropic import Anthropic, APIError

logger = logging.getLogger("llm.client")
client = Anthropic(api_key=os.environ["ANTHROPIC_API_KEY"])

class LLMResponse(TypedDict):
    text: str
    input_tokens: int
    output_tokens: int
    duration_ms: int
    anthropic_request_id: str
    model: str
    stop_reason: str

MODEL = "claude-sonnet-4-20260315"

def call_llm(prompt: str, system: str, request_id: str, max_attempts: int = 5) -> LLMResponse:
    last_exc: Exception | None = None
    for attempt in range(max_attempts):
        try:
            t0 = time.monotonic()
            response = client.messages.create(
                model=MODEL,
                max_tokens=1024,
                system=system,
                messages=[{"role": "user", "content": prompt}],
                temperature=0,
                metadata={"user_id": request_id},
            )
            duration_ms = int((time.monotonic() - t0) * 1000)

            result: LLMResponse = {
                "text": response.content[0].text,
                "input_tokens": response.usage.input_tokens,
                "output_tokens": response.usage.output_tokens,
                "duration_ms": duration_ms,
                "anthropic_request_id": response.id,
                "model": response.model,
                "stop_reason": response.stop_reason,
            }
            logger.info("llm.call.ok", extra={**result, "request_id": request_id})
            return result

        except APIError as e:
            last_exc = e
            if e.status_code == 429 or e.status_code >= 500:
                base = float(e.response.headers.get("retry-after", 2 ** attempt))
                wait = base + random.uniform(0, 0.5)
                logger.warning(
                    "llm.call.retry",
                    extra={
                        "request_id": request_id,
                        "status": e.status_code,
                        "attempt": attempt,
                        "wait_seconds": wait,
                    },
                )
                time.sleep(wait)
                continue
            logger.error(
                "llm.call.client_error",
                extra={"request_id": request_id, "status": e.status_code, "error": str(e)},
            )
            raise

    raise RuntimeError(f"llm.call exhausted {max_attempts} attempts for {request_id}") from last_exc
```


This is approximately the floor of production-grade. To extend:


- Add prompt caching (Chapter 18) by passing `cache_control` on the system prompt.
- Add timeout handling (Anthropic's SDK has a `timeout` parameter; set it explicitly).
- Add per-tenant budget enforcement at a gateway layer (Chapter 17).
- Replace `Anthropic` direct usage with a router (LiteLLM) for fallback (Chapter 17).


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Write a Python function that calls Anthropic's messages API with production essentials: pinned model, env-based API key, retry on 429 and 5xx with exponential backoff and jitter, structured logging of usage, and a typed return shape.* You verify by (a) checking that the LLM's library imports (`from anthropic import Anthropic, APIError`) are correct against the current SDK version; LLMs hallucinate import paths, especially across SDK major versions; and (b) running the code on a real API key and confirming the logging output looks right. Do not deploy LLM-generated production code without a real test run.


**Q2.** *Cost estimation across providers.* Your team is building a documentation-search assistant that answers user questions over a 5K-token retrieved context. Expected output: ~400 tokens per response. Expected traffic: 5,000 questions per day. Estimate monthly inference cost across (a) Claude Sonnet 4, (b) Claude Haiku 4, (c) GPT-4o, (d) GPT-4o-mini, (e) Gemini 2.5 Flash. Recommend a starting choice with one reason for and one against.


Hint
Total daily tokens: ~5,000 × 5,000 input + 5,000 × 400 output = 25M input + 2M output. Apply each price.


**Answer:**


Daily token volume: 25M input, 2M output.


| Model | Input cost/day | Output cost/day | Total/day | Total/month |
|---|---|---|---|---|
| Claude Sonnet 4 | 25 × 3 USD = 75 USD | 2 × 15 USD = 30 USD | 105 USD | **3,150 USD** |
| Claude Haiku 4 | 25 × 0.80 USD = 20 USD | 2 × 4 USD = 8 USD | 28 USD | **840 USD** |
| GPT-4o | 25 × 2.50 USD = 62.50 USD | 2 × 10 USD = 20 USD | 82.50 USD | **2,475 USD** |
| GPT-4o-mini | 25 × 0.15 USD = 3.75 USD | 2 × 0.60 USD = 1.20 USD | 4.95 USD | **148.50 USD** |
| Gemini 2.5 Flash | 25 × 0.10 USD = 2.50 USD | 2 × 0.40 USD = 0.80 USD | 3.30 USD | **99 USD** |


Recommendation: **start with Gemini 2.5 Flash or GPT-4o-mini**. Both are workhorse-tier models, both come in under 150 USD/month, both are very fast. The differential of ~50 USD/month between Flash and mini is small enough that the choice should be made on quality, not cost.


- **For**: cost is in the noise at this scale (under 200 USD/month versus 3K USD+/month for the frontier tier; that is a 15× saving). If the documentation-search task is bounded enough (answering FAQ-style questions with retrieved context, not multi-step reasoning), the workhorse tier is usually quality-sufficient.
- **Against**: documentation search with retrieved context can sometimes require subtle reasoning (synthesizing from multiple retrieved passages, handling contradictions, recognizing when no answer is supported by the context). The workhorse tier is weaker at these patterns. If your evals show >5% quality gap on critical question types, the frontier tier may be worth the 3K USD/month premium.


The right action: run a 200-question eval set across all five models; pick the cheapest model that meets your quality bar. Chapter 17 will let you route easy questions to Flash/mini and escalate hard ones to Sonnet 4, the best of both worlds.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I am evaluating 5 models for a documentation-search assistant: 5K input / 400 output, 5K calls/day. Give me a cost comparison and a recommendation.* The LLM will produce a table and a recommendation. You verify (a) the per-token prices match the providers' current pricing (LLMs hallucinate prices), and (b) the arithmetic — multiply 25M × 3 USD/1M by hand; if the LLM said 750 USD instead of 75, USD that is exactly the §2.8 *cannot do arithmetic reliably* failure. Always verify the multiplication.


**Q3.** *Handling a partial response.* Your team's structured-output extraction pipeline (Chapter 7 preview) makes API calls with `max_tokens=2000`. Occasionally, the response comes back with `stop_reason="max_tokens"` and a partial JSON that cannot be parsed. Design a recovery strategy. Identify two distinct mitigation paths.


Hint
You can either raise the cap and retry, or restructure the task to fit. Section 3.4 has the conceptual answer.


**Answer:** Two distinct mitigation paths:


**Path 1: Raise the cap and retry, with bounded escalation.**


```
def extract_with_escalation(prompt, schema, max_tokens_options=(2000, 4000, 8000)):
    for max_tokens in max_tokens_options:
        response = client.messages.create(
            model=MODEL,
            max_tokens=max_tokens,
            messages=[{"role": "user", "content": prompt}],
            system=schema_system_prompt(schema),
        )
        if response.stop_reason == "max_tokens":
            continue
        return parse_and_validate(response.content[0].text, schema)
    raise RuntimeError("Extraction did not fit even at 8K tokens; task is too large.")
```


This works but has two downsides: (a) cost grows linearly with `max_tokens`, even on the unsuccessful attempts (you pay for the truncated output every time), and (b) the failure mode at the top of the escalation is just *give up*, with no graceful degradation.


**Path 2: Decompose the task to fit.**


```
def extract_in_chunks(prompt, schema):
    chunks = split_input_by_natural_boundaries(prompt)
    partial_results = []
    for chunk in chunks:
        response = client.messages.create(
            model=MODEL,
            max_tokens=2000,
            messages=[{"role": "user", "content": chunk}],
            system=schema_system_prompt(schema),
        )
        partial_results.append(parse_and_validate(response.content[0].text, schema))
    return merge_extractions(partial_results, schema)
```


This is harder to engineer (you need a meaningful chunking strategy and a merge step that handles overlaps and conflicts), but it has the right cost structure (each call is small and bounded) and the right scalability story (the input can grow without breaking the call shape).


**Recommendation**: in production, prefer Path 2. The escalation strategy of Path 1 is a band-aid that conceals an architectural issue (the task does not fit in one call); the decomposition of Path 2 forces you to confront and solve the issue. The decomposition pattern is also the foundation of map-reduce summarization (Chapter 8) and chunked extraction in RAG (Chapter 9). Build the muscle now.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I am hitting max_tokens truncation on structured extraction calls. What are the two main mitigation patterns, what are their trade-offs, and what is the production-recommended one?* You verify by checking that the proposed code actually parses the partial JSON correctly — LLMs often write code that tolerates malformed JSON in unexpected ways, and you have to confirm it does what the LLM said it does. Run the proposed code on a real truncated example and confirm the recovery path.


**Q4.** *Designing a per-tenant rate-limit layer.* Helios Customer AI is deploying an LLM-backed support agent for a new enterprise customer (call them *Acme Corp*). Acme has signed a contract for 50,000 USD/month of inference budget at Helios. Design a layer that sits between Helios's request router and the Anthropic API, enforcing: (a) per-tenant budget cap on input + output tokens (denominated in dollars); (b) soft alert at 80% of monthly cap; (c) hard cap at 100% of monthly cap (requests rejected with a clear error). Sketch the architecture; identify the key data store; identify two failure modes the design must handle.


Hint
You need a per-tenant counter that updates on every API call's `usage` response. Where does that counter live? What happens when the counter is unavailable (the data store is down)?


**Answer:** Sketch:


```
[Helios Request Router]
        |
        v
[Rate-Limit Layer] -- reads/writes --> [Postgres: tenant_budget]
        |
        v
[Anthropic API]
        |
        v
[Rate-Limit Layer (post-response)] -- increments --> [Postgres: tenant_budget]
```


The rate-limit layer is a middleware around the Anthropic call. On request entry: read the current month's spent dollars for the tenant from `tenant_budget`. If spent > 100% of cap, reject with HTTP 402 (or a custom error) and a clear message; if 80% &#x3C; spent ≤ 100%, log a soft alert and let the request through. On response: compute the dollar cost from `response.usage` (input × input rate + output × output rate, using the actual model's pricing) and increment the tenant's spent total.


Key data store: **Postgres with a `tenant_budget` table** (tenant_id, month, spent_dollars, cap_dollars). Reads and writes are per-tenant per-month; the row contention is low; transactions are cheap. Redis is an alternative for very-high-volume tenants where the Postgres write rate becomes a bottleneck, but for Helios's volume Postgres is fine.


Two failure modes the design must handle:


1. **Race on increment.** If a tenant has 100 concurrent in-flight requests as they approach the cap, the increments are interleaved. The naive design (read, compute, write) can let multiple requests through past the cap. Mitigation: use a transactional `UPDATE tenant_budget SET spent_dollars = spent_dollars + $cost WHERE tenant_id = $t AND month = $m RETURNING spent_dollars` and have the rate-limit layer check the *returned* value against the cap. Alternatively, debit the cap *before* the call (reserve the budget), then settle on response with the actual usage; this prevents overruns at the cost of a more complex flow.
2. **Data-store unavailability.** If Postgres is down, the rate-limit layer cannot read or write. Two options: (a) **fail closed**: reject all requests with HTTP 503, prioritizing budget safety over availability; (b) **fail open**: let requests through, accepting the risk of overrun. The right answer depends on Helios's contract with Acme: if Acme would rather take an outage than a budget overrun, fail closed; if availability is the SLA priority, fail open and reconcile after. Document the choice; do not let it be a surprise during an incident.


A third failure mode worth mentioning: **the cost calculation must match the provider's billing exactly**, or you will systematically over- or under-count. The right discipline is to use a centralized pricing table that is updated when provider pricing changes, with regression tests against a few known calls. Chapter 18 will return to this under cost-dashboard discipline.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Design a per-tenant LLM API budget cap layer. Requirements: soft alert at 80%, hard cap at 100%, handles race conditions on concurrent requests, handles data-store outages.* The LLM will produce a sketch and code. You verify (a) the proposed race-condition mitigation actually works (LLMs sometimes propose race-prone code while saying it is race-safe; trace through a concurrent scenario by hand to confirm), and (b) the fail-open/fail-closed choice is explicit and documented; LLMs often skip this design decision, defaulting silently to one or the other. Force the answer.


**Q5.** *Implement a rate-limit-aware retry that respects the provider's hint.* The naive retry uses pure exponential backoff (`2^attempt` seconds). The provider, however, often sends a `retry-after` header (in seconds, or as an HTTP date) telling you exactly when the rate limit window will open. Write a retry helper that prefers the provider's hint when present, falls back to capped exponential backoff otherwise, and applies jitter in both cases. Then identify the bug that occurs if you forget the jitter at scale.


Hint
Parse `retry-after` as an integer-seconds value or as an HTTP-date and convert to seconds-from-now. Cap exponential backoff at, say, 60 seconds. The "thundering herd" is what happens without jitter.


**Answer:** Implementation:


```
import time
import random
from email.utils import parsedate_to_datetime
from datetime import datetime, timezone

MAX_BACKOFF_SECONDS = 60.0

def compute_retry_wait(retry_after_header: str | None, attempt: int) -> float:
    """Return seconds to sleep before retrying. Always non-negative."""
    base: float
    if retry_after_header is not None:
        try:
            # Integer-seconds form ("17")
            base = float(retry_after_header)
        except ValueError:
            # HTTP-date form ("Wed, 21 Oct 2026 07:28:00 GMT")
            try:
                target = parsedate_to_datetime(retry_after_header)
                now = datetime.now(timezone.utc)
                base = max(0.0, (target - now).total_seconds())
            except (TypeError, ValueError):
                # Header was malformed; fall back to exponential.
                base = min(2.0 ** attempt, MAX_BACKOFF_SECONDS)
    else:
        base = min(2.0 ** attempt, MAX_BACKOFF_SECONDS)

    # Jitter: up to 25% of the base wait, or 0.5s minimum spread.
    jitter = random.uniform(0.0, max(0.5, base * 0.25))
    return base + jitter
```


Usage in the retry loop:


```
except APIError as e:
    if e.status_code == 429 or e.status_code >= 500:
        wait = compute_retry_wait(e.response.headers.get("retry-after"), attempt)
        logger.warning("llm.call.retry", extra={"wait_seconds": wait, "attempt": attempt})
        time.sleep(wait)
        continue
    raise
```


The bug without jitter: **thundering herd**. If 1000 clients hit a rate limit at the same instant, the provider sends each of them the same `retry-after: 30`. Without jitter, all 1000 clients wake up exactly 30 seconds later and slam the provider simultaneously, triggering another rate-limit event, triggering another synchronized retry, in a cycle that can keep the provider's window saturated indefinitely. With jitter (each client adding a random fraction of seconds to their wait), the 1000 retries spread out across a window and the provider's rate limit absorbs them naturally. This is the same bug pattern as DNS-cache stampedes and database-reconnect storms; it is older than LLMs but lives on at the LLM-API layer.


A secondary subtlety: the cap on exponential backoff (here 60s) matters. Without a cap, attempt=20 means a wait of 2^20 ≈ 12 days, which is almost certainly not what you want; the request has long since been abandoned by the caller. Cap at 30–120 seconds in production.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Write a Python function that computes retry wait time, honoring the HTTP `retry-after` header (which may be in integer-seconds or HTTP-date form), falling back to capped exponential backoff, with jitter applied in both cases. Then explain the bug that occurs without jitter.* You verify by (a) testing both header forms (integer and HTTP-date) and the malformed-header path; LLM-written parsers often miss the HTTP-date form because integer-seconds is the more common case in its training data; and (b) checking that the jitter actually spreads the retries: in a unit test, call `compute_retry_wait("30", 1)` 1000 times and confirm the results are distributed, not all 30.0. The thundering-herd explanation should be specific about why synchronized retries are worse than spread retries; if the LLM gives a hand-wavy answer ("it overloads the server"), push for the mechanism.


**Q6.** *Reading a 2026 incident through Chapter 2's mental model*. Imagine the following composite incident at Strata Research: the legal-tech RAG platform has been live for three months on `claude-sonnet-4` (alias, not dated). On a Tuesday morning, customer complaints spike: outputs are subtly worse on a class of contract-clause queries, with phrasing that does not match the firm's house style. The team's evals (which they had been running daily) show a 7-point drop in the relevant slice overnight. Diagnose the incident drawing explicitly on Chapter 2's mental model (§2.3 on RLHF/DPO, §2.6 on hallucinations, §2.7 on prompt sensitivity) and Chapter 3's §3.11 *silent reroute*. What is the most likely root cause, what is the second most likely, and what is the immediate mitigation?


Hint
The fact that the alias was in use, combined with an overnight regression on a specific slice, points strongly at one of two architectural causes. Section 3.11 names one explicitly.


**Answer:** The most likely root cause is exactly what §3.11 warns about: a **silent reroute**. Anthropic released a minor update to Sonnet 4 (e.g., `claude-sonnet-4-20260415` replacing `claude-sonnet-4-20260315` as the target of the alias) overnight. The new dated version has slightly different RLHF/DPO behavior (§2.3): the post-training updates shifted the model's preferences on style and phrasing in ways that affect Strata's house-style-heavy slice. The 7-point drop is not random; it is concentrated on the slice that the new training emphasized differently. From the engineer's-level mental model: the model's *trained behavior* is a function of its specific fine-tuning corpus, and a re-trained-but-same-named model can have different trained behavior on slices that are not in the upstream eval suite. The team's own eval is what caught it; without the daily eval, they would have learned from customer complaints.


The second most likely root cause is a **prompt-sensitivity shift** (§2.7) interacting with a small change. Maybe Strata's prompt loader picked up a config change overnight (whitespace difference, reordered few-shot examples, a new line in the system prompt). The new prompt is functionally similar but produces slightly different next-token distributions; on the specific slice where the prompt mattered most, quality drops. This is harder to spot because it requires diffing the actual prompts that hit the API, not just the prompt templates in git.


The immediate mitigation:


1. Pin the model to the specific dated version that was working before. Identify it from logs: which dated version did production calls map to last week, before the regression? Pin to that. The reroute reverses.
2. Diff the prompt that hit the API yesterday vs today. If the prompt is identical, the cause is the model reroute (Cause 1). If the prompt differs, the cause is the prompt change (Cause 2).
3. File a regression eval for the affected slice so this kind of slice-specific regression triggers an alarm next time, not a customer complaint.


The third possible cause (less likely on the evidence given): a retrieval corpus drift (Chapter 9), where the indexed legal documents changed in a way that affects retrieval on the specific clause-class. This is testable by comparing retrieved-context similarity scores on the affected slice; if those are stable, it is not retrieval.


The exercise illustrates how Chapters 2 and 3 work together as a diagnostic toolkit: the architectural mental model (Chapter 2) tells you *what the model is sensitive to*; the API discipline (Chapter 3, especially §3.11) tells you *which API-layer events can cause those sensitivities to fire*. The dated-pinning discipline (§3.6, Q4 above) would have prevented Cause 1 entirely.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I am diagnosing a sudden 7-point quality regression on a slice of a RAG product. The model was on an alias, not a pinned version. The prompt was unchanged. Walk me through the diagnostic, ranking the likely causes from most to least probable, drawing on RLHF-driven trained-behavior shifts, prompt-sensitivity, retrieval drift, and silent reroutes.* You verify by checking that the ranking matches the evidence (the LLM should weight the alias usage heavily, since the user mentioned it; if it does not, push back), and that the diagnostic steps include *checking the logs to identify which dated version the alias resolved to before and after the regression* — that is the single most diagnostic step and an LLM may bury it in a list rather than naming it as the first action. Force the LLM to name the most-diagnostic step explicitly.


### Think Deeper


**Q1.** *The end-state of pricing.* The 2026 pricing landscape has a roughly 10–25× gap between the frontier tier and the workhorse tier, with the workhorse tier shrinking that gap each year. Speculate intelligently about what the gap will look like in 2030. Identify the architectural implications for AI-engineering practice if the gap collapses to 2× versus 50×.


**Discussion:** The gap exists for three reasons: (a) compute cost: the frontier models are larger and more expensive to serve; (b) margin: the frontier models are the only ones with quality leadership at the moment of release, so providers can charge a premium; (c) capability: the frontier models do things the workhorse cannot, and you pay for that capability.


Each of these forces evolves. (a) compute cost is dropping; per-token serving cost for a given quality level has fallen by roughly an order of magnitude every two years through 2026 and seems likely to continue, though the curve flattens as we hit fundamental architectural limits. (b) margin compresses as competition heats up; frontier providers were less constrained in 2023 than they are in 2026, and 2030 likely sees more competition still. (c) capability gap depends on what frontier research delivers; this is the wild card.


**If the gap collapses to 2× by 2030**: the multi-model routing discipline (Chapter 17) loses much of its bite. Most tasks fit the workhorse tier with adequate quality; you do not save much by routing. The architectural focus shifts toward feature engineering on top of the workhorse: you can afford to run the cheap model multiple times per request, which enables patterns like *self-refinement loops* and *multi-sample voting* that are too expensive to run on frontier today. The book's eval discipline becomes even more important, because the cost lever has shrunk and the quality lever (via better eval-driven prompt and architecture choices) is what is left.


**If the gap stays at 50×**: routing becomes more important, not less. You become more aggressive about offloading easy work to the workhorse and reserving frontier for the cases where it matters. Per-tenant cost discipline, distillation (Chapter 22), caching (Chapter 18) all become bigger levers. The architectural complexity of running multi-model pipelines becomes worth paying for at smaller scales.


Either way, **the discipline of measuring before you choose** is the durable thing. The architecture changes; the eval-driven workflow does not. That is the long bet of this book.


**Q2.** *Multi-provider strategy.* A startup CTO asks: "Should we commit to a single LLM provider (say, Anthropic) for everything, or should we route across providers from day one?" Argue both sides. Identify the specific stage of company growth at which the right answer typically flips, and the operational cost of each strategy.


**Discussion:** **Single-provider argument**: simpler. One set of SDKs, one billing surface, one BAA (for regulated industries), one set of operational quirks to learn. Engineering effort is finite, and *routing across providers* is real complexity: different SDK shapes, different tool-use semantics, different streaming-event formats, different rate-limit headers, different prompt-caching mechanics. At a small startup with three engineers, that complexity comes out of feature work. The single-provider strategy ships faster.


**Multi-provider argument**: hedges. No single provider is best at every task; routing lets you use the right tool for the job. Provider outages happen; multi-provider lets you fail over. Pricing changes happen; multi-provider lets you migrate. Lock-in is real; multi-provider preserves optionality. For a company that is going to be in business in five years, multi-provider is the strategic position.


**The flip point**: usually when one of the following triggers: (a) inference spend crosses ~50K USD/month and a 20% saving from intelligent routing is worth more than the engineering complexity (perhaps 10–20K of monthly savings); (b) a provider outage causes a real customer-visible outage and the post-mortem says *we should have had fallback*; (c) a regulated industry use case requires provider-specific commitments that one provider does not offer (e.g., HIPAA BAA, EU data residency). At Beacon Health AI's scale (~80 employees, mid-six-figure inference spend), multi-provider is starting to make sense; at Helios's scale (1M USD+/month), single-provider is unthinkable.


**Operational cost of each strategy**: single-provider is ~0 engineering effort beyond the floor of Chapter 3. Multi-provider is roughly 0.5–1 FTE of platform engineering work to do well: set up a router (LiteLLM is the OSS path; Portkey, Cloudflare AI Gateway are SaaS paths, Chapter 17), maintain provider-specific configuration, build the fallback testing harness. The cost is real; the question is whether the strategic upside exceeds it for your specific company.


**Q3.** *Will the chat-completions shape itself survive?* The API surface this chapter teaches (system/user/assistant messages, tool blocks, streaming via SSE, dated model identifiers) crystallized between OpenAI's 2023 chat-completions launch and the broader industry's convergence in 2024–2026. One reasonable hypothesis is that this shape is now stable for the same reason POSIX is stable: there are billions of dollars of integration code on top of it, the costs of changing it dwarf the benefits, and the shape will outlive the underlying models. The competing hypothesis is that capability shifts (longer context windows, native multimodality, agent-first interaction models) will pressure the surface to evolve, and the chat-completions shape will be looked back on in 2030 the way we now look back on form-based web APIs from 2010. Argue your position. Identify one specific surface element you expect to change first.


**Discussion:** **For stability**: the chat-completions shape solved a coordination problem (how do you call an LLM in a way that integrates with existing software systems?) and the cost of any provider deviating from it now is high. OpenAI, Anthropic, Google, and the open-weight community have all converged on minor variants of the same shape. Once a shape is the lingua franca of an ecosystem, it tends to persist; ergonomics improvements happen at higher layers (SDKs, frameworks) rather than at the wire format. The 2030 wire format is probably very recognizable from 2026 wire format. POSIX is the right analogy; HTTP is another.


**For evolution**: the chat-completions shape carries assumptions that may not survive capability shifts. The shape assumes a turn-by-turn discrete interaction; agent loops with many internal steps map awkwardly onto it and are typically modeled as nested tool-use blocks, which is a workaround rather than a native primitive. The shape assumes text-first multimodality; native voice/video models do not fit the role-typed-content-block structure cleanly. The shape assumes a single message at a time; speculative or parallel decoding may want a different request-response semantics. Any one of these pressures could trigger a successor API shape, and historically API shapes have replaced their predecessors faster than people expected.


The specific surface element I expect to change first is **streaming**. The current SSE-based streaming, with `message_start` / `content_block_delta` / `message_stop` events, was designed for a model that emits one stream of tokens. As models become more agentic (the model itself decides to pause, think, call a tool, resume, all within a single "turn"), the streaming surface has to either accept a much more complex event taxonomy (which it is starting to, with `tool_use` events interleaved with text deltas), or shift to a different transport (bidirectional streaming over a persistent connection, where the client and model exchange events asynchronously). I expect that pressure to be the place the surface first cracks.


The honest answer is that *the conceptual shape* (roles, tools, streaming as a concept) outlives 2030; *the specific wire format* probably gets one major revision in the 2027–2030 window. The book's discipline (pin versions, log everything, treat the API as a moving target you abstract behind a router) is more durable than any specific spec.


A common pattern that hedges: **build on a single provider until you cross the flip point, but write your code against a thin abstraction layer that makes adding a second provider straightforward later.** The thin layer can be your own *call_llm* wrapper from Q1 above: if all of your code calls *call_llm* (rather than calling *client.messages.create* directly), swapping in a router is a single-file change later. This is *defer the work, but design for the change*, and it is the pragmatic answer for most companies.

© Socratopia — socratopia.app← PreviousThe LLM Mental Model for EngineersNext →Eval-Driven Development — The Spec That Doesn't Exist Yet•*Build behind your own call_llm wrapper so swapping providers is a single-file change — defer the work, design for the change. Ready to face the harder discipline of evals next?

Download FreeSocratopia · No reading required · No language barrier