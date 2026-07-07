# Chapter 8: Context Engineering and the Long-Context vs RAG Decision Tree


> **Current as of 2026.** The single fastest-aging element here is the context-window numbers themselves: Claude 200K, GPT-4o 128K, Gemini 2.5 Pro 2M, and the tier boundaries built around them (&#x3C;500K, 500K–10M, >10M). If you're reading this after a model release has pushed the frontier past 10M tokens, recompute the tier boundaries at roughly the same ratios; the decision tree itself still holds.


Chapter 6 was about what goes into the prompt. This chapter is about what goes into the *context window*: a broader question. The system prompt, the conversation history, the retrieved documents, the tool outputs, the prior assistant messages, the few-shot examples, the user's current message, the structured-output schema: all of these together fit (or don't fit) into the context window the model has available.


The shift in vocabulary — from *prompt engineering* to *context engineering* — is a 2024–2025 turn in the field, and it reflects the reality that production LLM systems live or die on how their context budget is allocated. A team that thinks of the context window as *a place I put my prompt* is mostly working on small features. A team that thinks of the context window as *a finite resource I am budgeting across competing demands* is doing serious AI engineering.


This chapter sets the framing, walks the major techniques production teams use, and ends with binding workflow #4: the long-context vs RAG decision tree, in matrix form, with the tier boundaries dated.


## 8.1 The context window as a finite resource


The context window is the model's working memory for a single inference call. As of 2026:


- Claude Sonnet 4: 200K tokens
- GPT-4o: 128K tokens
- Gemini 2.5 Pro (long-context config): 2M tokens
- Workhorse-tier models (Haiku, mini, Flash): 128K–1M tokens


200K tokens sounds enormous. It is. 200K tokens is about 150K English words, which is more than this whole book. You could put the entire *Federalist Papers* in a single API call to Claude Sonnet 4 and ask the model to summarize the constitutional theory contained therein.


But 200K tokens is also tight. A typical production system fills it like this:


| Component | Typical tokens |
|---|---|
| System prompt | 500–2,000 |
| Tool definitions | 200–2,000 |
| Conversation history (long chat) | 5,000–50,000 |
| Retrieved RAG context | 2,000–20,000 |
| Few-shot examples (if used) | 500–5,000 |
| Current user message | 50–2,000 |
| Output budget (`max_tokens`) | 500–4,000 |


A real customer-support agent at Helios, fully loaded, fits in about 50K–80K tokens. Adding more retrieval, more history, more tool definitions, and that 200K ceiling gets close. And the cost story is brutal: 200K input tokens at 3 USD/1M is 0.60 USD per call, before output. At 10M tickets per month, fully-loaded context is *a real number on the inference bill*.


So context engineering is the discipline of **getting the most useful context into the window for the least cost and the least loss of model focus**. The trade-offs are real; the moves are limited; the engineering matters.


## 8.2 What goes into the window: a budget worksheet


A useful mental model: every call has a *context budget*, and every component competes for a piece of it. The engineer's job is to allocate the budget to maximize answer quality at minimum cost.


The major budget items, ranked by stability:


**Stable (cached, change rarely)**:


- System prompt
- Tool definitions
- Standard few-shot examples
- Stable instructions and policies


These are candidates for **prompt caching** (Chapter 18, binding workflow #9): the provider caches the encoded prefix; subsequent calls that share the prefix pay 10× less on those tokens. For a stable 1500-token system prompt, this is a big win.


**Semi-stable (per-user or per-session)**:


- User profile / preferences
- Conversation history
- Session-specific state


These don't share across users but are stable within a user's session. Some caching helps (per-user cached prefixes); the budget is usually consumed by conversation history that grows over time.


**Dynamic (changes every call)**:


- The user's current message
- Retrieved RAG context (different documents per query)
- Tool outputs from the current turn
- Recent agent intermediate state


These are the variable cost. The dynamic budget is where context engineering work concentrates.


For each budget item, the engineering questions are:


1. **Is it necessary?** Many systems have stale instructions in their system prompt, or include tool definitions for tools that are never used in this flow. Audit and prune.
2. **Can it be compressed?** Conversation history can be summarized (more on this in §8.4); retrieved chunks can be summarized; long tool outputs can be truncated.
3. **Can it be cached?** Stable items should be cached. The cost saving is large for high-volume systems.
4. **Where in the window does it go?** Lost-in-the-middle is real; placement matters (§8.5).


## 8.3 The shift from prompt to context engineering


Three years ago, the dominant vocabulary was *prompt engineering*, and the dominant question was *what should I write in the system prompt?* Today the dominant question is *what should go into the context window, in what order, at what cost?*


The shift is not cosmetic. It reflects three substantive changes:


1. **Tools and structured output mean the prompt is no longer just instructions.** It's instructions plus schemas plus tool definitions plus retrieved content. The engineering surface is bigger.


2. **Long context is now real.** A 4K-token window forces every byte to be useful. A 200K-token window allows the team to choose what to put in (and how much budget to spend). The choice becomes engineering.


3. **Cost is now visible.** Inference economics (Chapter 18) make every token in the context window a cost line. Teams that don't track context cost discover it on the bill.


Context engineering is the broader discipline; prompt engineering is one of its sub-skills. Chapter 6 covered prompt-specific tactics; this chapter covers the broader engineering.


## 8.4 The major moves: compression, summarization, hierarchical context


Four engineering moves that real production systems apply to their context.


### Move 1: summarize the conversation history


For multi-turn conversations, the history grows linearly with turns. After 20 turns, the history alone may be 10K–30K tokens. At every new turn, you re-send the entire history, paying for the tokens, occupying the budget, increasing the chance of the lost-in-the-middle problem.


The pattern: **summarize older turns into a compact recap; preserve recent turns verbatim**. The most common shape:


- Last N turns (typically N=4–8): verbatim
- Earlier turns: summarized into a *running summary* the model maintains
- Very early context (the user's initial setup, the agent's stated goal): preserved verbatim outside the rolling-summary section


The summarization itself is an LLM call. A common pattern is to do this every K turns (K=5–10) as a background or async step, so the main inference call sees a freshly compressed history. The summary preserves the *what* of the conversation and discards the *exact phrasing*.


Cost trade-off: each summarization step costs an inference call. For a busy session, the summarization overhead is real but small (~5–15% of the total inference cost), and it pays back many-fold in the main calls being cheaper and faster.


### Move 2: chunk retrieved context aggressively


When RAG retrieves documents to add to context, the documents are often longer than necessary. A retrieved document may be 2K tokens, of which 300 tokens are relevant. Including the full document wastes budget and dilutes focus.


The pattern: **chunk documents at retrieval time, retrieve chunks, not whole documents**. Chunks of 200–500 tokens are standard; larger for narrative content (legal opinions, long-form essays), smaller for technical reference material (API docs, code).


A second pattern: **re-rank retrieved chunks** (Chapter 11) and include only the top-N (typically 3–10) in context. The reranker model scores chunks for relevance to the query; the lowest-scoring chunks are dropped. This sharpens the context.


### Move 3: hierarchical context (high-level then drill-down)


For very long source material, instead of putting the entire material into context, structure the workflow as:


1. The model is shown a *table of contents* or *summary* of the source material (cheap, fits in a small budget).
2. The model decides which sections to look at in detail.
3. The model is shown only the chosen sections at full detail.


This is a *retrieval-via-model-judgment* pattern: the model itself is the relevance-scorer for what to include. It works well when the source material has natural hierarchical structure (a long PDF with sections, a multi-file codebase, a documentation site). It requires either an agent loop (multiple inference calls) or a tool call (the model invokes a `read_section` tool).


### Move 4: just-in-time loading via tools


The most context-efficient move is to *not* preload all the potentially-useful context, but to give the model tools to fetch what it needs. The model decides what to look up, the tool fetches it, the tool output goes into the next inference turn's context.


For Helios's customer support agent: instead of pre-loading the customer's full account history (which might be 20K tokens), give the agent a `get_customer_field(field)` tool. The agent fetches *only the fields it needs*. The context-per-call shrinks dramatically; the trade-off is more inference turns (one per tool call).


The tools pattern is the most aggressive form of context engineering; Chapter 13 builds it out.


## 8.5 Lost in the middle: a real phenomenon, partially mitigated


The 2023 paper by Liu et al. ("Lost in the Middle: How Language Models Use Long Contexts") established that, when relevant information is placed at varying positions in a long context, model accuracy varies based on position. Information at the beginning of the context and at the end is more reliably attended to than information in the middle.


By 2026, frontier models have improved on this: they are noticeably better at long-context retrieval than 2023-era models. But the phenomenon has not been eliminated. The practical implication for context engineering:


- **Put critical instructions at the end of the prompt** (closest to where generation begins).
- **Put the most relevant retrieved content at the start and at the end** of the retrieved-context block.
- **Sort retrieved chunks by relevance** (highest first, lowest second-to-last; the absolute middle of a large block of retrieved chunks is the weakest position).
- **For very long contexts (>50K tokens of retrieved material), expect some lost-in-the-middle loss** and consider whether the corpus can be reduced via stronger retrieval or chunking.


These are tactics, not laws. Frontier models handle long contexts well enough that the placement matters less than it did in 2023, but the marginal effect is still real and worth engineering around for high-volume or high-stakes systems.


## 8.6 The Long-Context vs RAG Decision Tree (binding workflow #4)


The central architectural question of 2026 is this: when do you put everything in long context, and when do you build a RAG pipeline?


The answer depends on three things:


1. **The size of your relevant corpus.** How many tokens of text might be relevant to a typical query?
2. **The latency tolerance.** Long-context calls are slower than RAG-augmented calls (where retrieval has narrowed the input).
3. **The cost.** Long-context calls pay for every token of the included corpus on every call; RAG pays for retrieval infrastructure plus only the retrieved chunks per call.


### The 2026 decision tree


| Corpus size | Recommendation | Why |
|---|---|---|
| **&#x3C; 500K tokens** | **Long-context wins** | Simpler. No retrieval infrastructure; no embedding choices; lower per-call latency at this scale; the corpus fits in the window (with Gemini 2.5 Pro's 2M, even more headroom). |
| **500K–10M tokens** | **Real architectural call** | Both options viable. Decide on latency, cost, accuracy of the specific use case. Often hybrid: long-context for hot subsets; RAG for the long tail. |
| **> 10M tokens** | **RAG wins** | Long-context can't fit; cost economics favor selective retrieval; freshness easier (incrementally update the corpus, no re-running long-context calls). |


These boundaries are **dated**. They will shift as context windows grow. By 2028, the boundaries may be 2M / 50M / 500M. By 2030, *RAG only above 100M tokens* may be the rule. The decision-tree *structure* — three tiers based on corpus size — is durable; the *numbers* are not.


### Tier-by-tier discipline


**&#x3C; 500K tokens (long-context tier)**:


- Engineer for the cheapest, most cacheable preamble.
- Watch lost-in-the-middle: put critical content at the start and end.
- Avoid premature RAG: the operational complexity of retrieval is real; if your corpus fits, skip retrieval.


**500K–10M tokens (judgment tier)**:


- Run both architectures on a realistic eval; compare on quality, latency, cost.
- Consider hybrid: long-context for the most-frequently-accessed subset, RAG for the rest.
- If the corpus is mostly static and queries are similar, lean long-context (with caching). If the corpus is dynamic or queries are diverse, lean RAG.
- This is where the team's eval discipline (Chapter 4) earns its keep: the choice is data-driven.


**> 10M tokens (RAG tier)**:


- You are doing RAG. Chapter 9 builds the architecture.
- Apply standard RAG eval discipline (Chapter 11).
- Don't try to fit a 50M-token corpus into a 2M context window through aggressive summarization; the lossy compression hurts more than RAG's complexity.


## 8.7 Beacon Health AI: clinical-notes summarizer's context call


A worked example. Beacon's clinical-notes summarizer takes:


- A dictated note (~3K tokens)
- The patient's recent visit history (last 3 visits' summaries; ~2K tokens)
- The patient's active medication list (~500 tokens)
- A small set of standard clinical-vocabulary references (~1K tokens, cached)
- The system prompt with the EHR schema (~1.2K tokens, cached)


Total context per call: ~7.7K tokens of which ~2.2K is cached.


The team considered putting the patient's *entire* medical history (up to ~100K tokens for a long-term patient) into context. They tested both approaches on the eval. The findings:


- Full history (100K tokens): marginally better on rare cases where deep history mattered (+0.3 on rubric). Significantly higher cost (~0.30 USD/call vs ~0.018 USD/call). Significantly higher latency (~2400ms vs ~850ms).
- Recent visits only (2K tokens): nearly equivalent quality on the eval; much cheaper; much faster.


The team chose recent-visits-only as the default, with a fallback: if the model's `confidence` field comes back below 0.6 *and* the model flags `medications_unclear: true`, route the call to the long-context version with full history. This is the *escalation pattern*: most calls get the cheap version; the small fraction that need depth get it.


The pattern is portable. Many production systems benefit from a tiered context strategy: cheap context as default; expensive context as escalation when the cheap version is uncertain.


### Common Misconception


*More context is always better* is the assumption that wrecks first-pass context budgets. Long contexts impose three costs: monetary (per-token billing), latency (more tokens to attend to), and quality risk (lost-in-the-middle, distraction from irrelevant content). A model given 100K tokens of which 5K are relevant often performs *worse* on the task than a model given just the relevant 5K, because the model's attention is diluted across the irrelevant content. The right context is the *minimum* context that contains the relevant signal, plus a small margin. More-than-minimum is waste; sometimes harmful.


## 8.8 Triangle Trade-off sidebar: long-context vs RAG (latency-decomposition format)


The latency-decomposition trace for a single user query in three architectures, in milliseconds:


| Stage | Long-context (200K corpus) | RAG (200K corpus, top-10 chunks retrieved) | Long-context (10K corpus) |
|---|---|---|---|
| Network in | 50 | 50 | 50 |
| Embedding (query) | — | 30 | — |
| Vector DB lookup | — | 40 | — |
| Reranker | — | 250 | — |
| LLM time-to-first-token | 4200 | 580 | 320 |
| LLM streaming (output) | 1800 | 1800 | 1800 |
| Post-processing | 80 | 80 | 80 |
| Network out | 50 | 50 | 50 |
| **Total perceived latency (p50)** | **~6180** | **~2880** | **~2300** |


Three things to read off:


1. **Long-context with a 200K-token input is dominated by LLM TTFT** (4.2 seconds before the first output token). For interactive use this is unacceptable; for batch use it may be fine.
2. **RAG adds retrieval latency (~320ms) but saves much more on LLM TTFT** (580ms vs 4200ms). The net is significantly faster despite the retrieval pipeline.
3. **Long-context with a small (10K) corpus is fastest of all**. The decision-tree's left tier (&#x3C; 500K) is faster than RAG when applicable.


The latency lesson: **long context is slow on a per-call basis once the input is large**. For interactive products, this often forces RAG even when corpus-size could fit. For batch products, long-context's simplicity may win.


## 8.9 How This Breaks: the prompt that overflows mid-conversation


**Failure mode named**: the prompt that overflows mid-conversation. A team builds a multi-turn agent. Conversation history grows. At turn 23 of a long support session, the cumulative history + retrieved context + tool definitions hits the 200K context window. The next API call fails with a context-overflow error. The user, mid-conversation, sees the agent "crash." The team's fallback (start a new conversation) loses the context; the user is asked to re-explain their issue.


**Real or composite incident**: a composite from Helios's early agent deployments. The failure rate was below 1% but was clustered in the longest sessions (the highest-value sessions: complex customer issues, multiple back-and-forth turns). The customers most likely to hit the issue were the customers most likely to churn over the experience.


**Engineering mitigation**: three layers.


1. **Conversation-summarization at a threshold**. When history exceeds a soft threshold (say, 30K tokens), trigger summarization to compress older turns. The agent maintains a rolling summary plus the most recent turns verbatim.
2. **Context-budget monitoring**. The agent's inference call wraps a budget calculation: estimate the upcoming call's token usage; if over a soft threshold (e.g., 80% of context window), trigger compression eagerly.
3. **Graceful overflow handling**. If overflow happens despite the above, the response carries a structured *context_overflow* error variant (recall Chapter 7's discriminated unions); the application handles it by triggering summarization and retrying, rather than crashing the conversation.


**The eval that would have caught it**: a *long-session simulation* in the eval suite. Synthetic 30-turn conversations stress-test the context engineering; the eval reports the rate of context-overflow errors and the latency p99 (which spikes as context grows). Without long-session evals, the team optimizes for typical sessions and discovers the failure mode in production. The fix is to include long-tail-session cases in the golden set; the discipline is to imagine production traffic's tails when designing the eval.


## Chapter Summary


The shift from *prompt engineering* to *context engineering* is the 2024–2026 turn in the field, reflecting that the engineering surface is no longer just the system prompt but the full allocation of the context window: system prompt, tool definitions, conversation history, retrieved content, current message, output budget. The context window is a finite resource; engineering it is the engineering of cost, latency, and quality simultaneously.


The major moves are: summarize older conversation history; chunk retrieved content aggressively; structure hierarchical context with high-level summaries before drill-down; use tools to load context just-in-time. Lost-in-the-middle is real but partially mitigated by 2026 models; placement still matters at the margin.


Binding workflow #4 (§8.6) is the long-context vs RAG decision tree: &#x3C; 500K corpus → long-context; 500K–10M → judgment call (often hybrid); > 10M → RAG. The numbers are dated; the structure is durable. Beacon Health AI's escalation pattern (default cheap context; route to expensive context when the model signals uncertainty) is portable across systems.


The latency trade-off (§8.8) is sharp: long-context with a 200K input is dominated by LLM time-to-first-token (~4s); RAG cuts that to under a second by reducing the input. For interactive products, this often forces RAG even when long-context could fit; for batch, the trade-off relaxes.


Context engineering builds on Chapter 6's prompt-level work and Chapter 7's structured output (one line item in the budget). It opens the door to Chapters 9–12 (RAG when long-context is not the answer), Chapter 13 (tool use as just-in-time context loading), and Chapter 18 (prompt caching, which is what makes the stable portion of context cheap).


Treat the context window as what it is: **a finite budget you are allocating across system prompt, tool definitions, history, retrieval, and output.** Track the allocation. Optimize the dynamic portion; cache the stable portion; escalate to expensive context only when an eval signal justifies it.


## 8.X Exercises


### Concept Check


**Q1.** What is the difference between *prompt engineering* (Chapter 6) and *context engineering* (this chapter)? When does the distinction matter?


Hint
§8.3 has the framing.


**Answer:** Prompt engineering focuses on *what you put in the prompt*: the system prompt, the user instructions, the few-shot examples. Context engineering is broader: it covers *what goes into the context window at all*, including conversation history, retrieved content, tool outputs, structured-output schemas, and everything that influences the model's behavior for a given call.


The distinction matters when you are designing a production system with long conversations, retrieval, or tool use. A team that thinks only in prompt-engineering terms optimizes the static parts but misses the dynamic parts (history compression, retrieval chunking, just-in-time tool loading). A team that thinks in context-engineering terms treats the whole window as the engineering surface and budgets across competing demands.


For a simple one-shot LLM call, the distinction collapses: the prompt is the entire context. For multi-turn, tool-augmented, RAG-backed systems, the distinction is load-bearing.


**Q2.** Identify the four major context-engineering moves from §8.4 and give one production scenario where each is the right primary tool.


**Answer:**


1. **Summarize conversation history**: long multi-turn customer-support conversations where the cumulative history would otherwise grow unboundedly. After ~10 turns, summarization recovers context budget without losing the conversation's gist.


2. **Chunk retrieved context aggressively**: any RAG-backed system. Strata Research's legal RAG retrieves the top-10 *paragraphs* (not top-10 *documents*); chunking at retrieval time means the model sees only the relevant slices, not full documents.


3. **Hierarchical context (summary then drill-down)**: code-review systems on large changesets. The agent first sees a high-level summary of the changes, then drills into specific files. Coding-assistant tools that operate on large codebases use this pattern routinely.


4. **Just-in-time tool loading**: the customer-support agent that does not preload customer-account data but fetches specific fields via a `get_customer_field` tool. This is the most context-efficient pattern; it pushes context-loading to inference time and per-need.


Real systems often combine multiple moves. The four-move taxonomy is the menu; production systems pick from it based on traffic patterns and cost constraints.


**Q3.** Explain the long-context vs RAG decision tree (§8.6). For each tier, identify a typical use case and explain why the tier-recommended approach fits.


**Answer:**


- **&#x3C; 500K tokens (long-context wins)**: a small technical-documentation chatbot for a single product. The full docs fit in 100K tokens. Building a RAG pipeline adds engineering complexity (chunking, embedding, vector DB, reranker) for no quality gain over putting the whole doc in context. Long-context wins on simplicity.


- **500K–10M tokens (judgment call)**: a company-wide internal knowledge-base chatbot covering ~5M tokens of policies, runbooks, design docs. Either architecture works. Long-context with Gemini 2.5 Pro (2M context) requires chunking the corpus into 2–3 query-time sections, which is messy. RAG cleanly retrieves the relevant 5–10 chunks. Eval-driven choice; often RAG ends up the answer at this scale because of the engineering cleanliness.


- **> 10M tokens (RAG wins)**: Strata's legal corpus (hundreds of millions of tokens of case law and regulations). Long-context cannot fit; even Gemini 2.5 Pro tops out at 2M. RAG is the only option; the question becomes how to engineer the RAG well (Chapters 9–12).


The tier boundaries assume 2026 model context sizes. As context windows grow, boundaries shift. The decision-tree structure (3 tiers based on corpus size) is the durable artifact.


**Q4.** Why is the *escalation pattern* (§8.7 Beacon example) a common context-engineering approach, and what determines whether to apply it?


**Answer:** The escalation pattern uses cheap context as the default and switches to expensive context only when the cheap version signals uncertainty. The benefit is that most calls (often >80%) pay the cheap cost; only the difficult cases pay the expensive cost. The average cost is dominated by the cheap path.


It applies when:


- The cheap context covers the majority of cases adequately. Without this, the escalation rate becomes too high and the average cost is close to the expensive version.
- The model can signal uncertainty reliably. The discriminated-union pattern from Chapter 7 gives the model a typed way to say *I'm not sure*; the escalation pattern depends on this signal being meaningful.
- The cost gap between cheap and expensive context is large. If the gap is small, the escalation logic isn't worth the engineering overhead.


It does not apply when:


- Every call needs the full context (no escalation save possible).
- The model's uncertainty signal is unreliable (escalation rate is either too high or too low).
- The latency of the expensive path is unacceptable even for the small escalation fraction (some real-time systems can't tolerate it).


For Beacon, the pattern fits because most clinical notes are typical, the model's confidence signal correlates with actual clinical complexity, and the latency penalty of long-context only hits the ~15% of cases where it's warranted. The pattern saved Beacon ~70% on average inference cost vs always-expensive.


**Q5.** Re-anchor the long-context vs. RAG decision (§8.6) for three corpus-size bands you've now seen in Chapters 8 and 9. For corpus sizes (a) 80K tokens, (b) 1.2M tokens, (c) 40M tokens, state the decision, identify the dominant deciding factor, and name the most common *wrong* answer for that band.


**Answer:**


(a) **80K tokens: long-context wins.** Dominant deciding factor: it fits comfortably with headroom; building a RAG pipeline adds chunking, embedding, vector DB, retrieval-eval overhead for no quality gain. The most common wrong answer: building RAG anyway because *real production uses RAG*. This is over-engineering; the chapter's tier 1 explicitly argues against it. The team should put the full corpus in the system prompt with prompt caching for the stable portion (cost stays low for the cacheable part), and ship in a week.


(b) **1.2M tokens: judgment call, often RAG.** Dominant deciding factor: latency. At 1.2M input tokens, TTFT on workhorse models is multi-second; for interactive use cases (chat, search), the wait is painful. RAG retrieves a small chunk set per query; the LLM sees 5K to 20K tokens; latency is much lower. The cost story can also favor RAG at high volume (you pay for 5 to 20K input per query, not 1.2M). The most common wrong answer: long-context because *it fits, so why not?* The fit isn't the only consideration; user-facing latency and per-query cost economics usually push the call to RAG.


(c) **40M tokens: RAG wins.** Dominant deciding factor: it cannot fit; even Gemini 2.5 Pro's 2M context can't hold it. The engineering question shifts from *long-context or RAG* to *how to engineer the RAG well* (Chapter 9). The most common wrong answer: trying to split the corpus across multiple long-context calls and merge results. The merge logic becomes its own engineering problem with worse failure modes than a clean RAG; just build the RAG.


Cross-band lesson: the decision-tree boundaries are about *capability* and *cost*. The tier 1 case is decided by capability (it fits, so simplicity wins); the tier 3 case is decided by capability (it doesn't fit); the middle tier is decided by cost and latency at the boundary. Memorizing the boundaries isn't the point; understanding *why* each boundary matters is the point. As context windows expand, the boundaries move; the structural logic of why-this-tier persists.


### Application Problems


**Q1.** *Budget the context window for a real feature*. The Helios customer-support agent receives a customer query. The team currently loads: system prompt (1500 tokens), tool definitions (1200 tokens), customer's full account history (15K tokens), last 3 support tickets (4K tokens), retrieved knowledge-base chunks (5K tokens), the current message (200 tokens), output budget (1500 tokens). The agent's context budget is 64K tokens. The remaining budget is unused. Identify three specific context-engineering moves to reduce token usage by 30%, with predicted savings for each.


Hint
§8.4 has the moves. Apply specifically.


**Answer:** Current total input: 1500+1200+15000+4000+5000+200 = 26,900 tokens. Output budget 1500 → total budget consumed ~28.4K of 64K. 30% reduction target: shave ~8.5K tokens.


Three moves:


1. **Replace full account history with just-in-time tool loading**: savings ~10K–13K tokens. The agent does not need 15K tokens of account history preloaded; it can fetch specific fields via a `get_customer_field(field)` tool when needed. Most queries don't need the full history; the average call's account-history footprint drops to ~2K tokens (the fields actually fetched). This single move achieves most of the 30% target.


2. **Compress retrieved knowledge-base chunks via reranker + top-5**: savings ~2K tokens. The current 5K tokens of retrieved chunks likely includes some marginal content. Use a reranker (Cohere Rerank or BGE-Reranker) to pick the top 5 chunks instead of the top 10; the chunks are sharper and the budget is smaller. Quality typically improves (less noise) while cost drops.


3. **Summarize older support tickets**: savings ~2K tokens. The "last 3 support tickets" at 4K tokens can be summarized into 2K tokens that preserve resolution context without the full back-and-forth. A nightly batch summarization keeps the summaries fresh; the main inference call sees the compact version.


Combined: 12K + 2K + 2K = 16K tokens of savings, well over 30% reduction. Per-call cost saving: at 3 USD/1M input × 16K saved tokens = 0.048 USD/call. At 10M tickets/month, that is **480K USD/month in cost savings**. The engineering work to implement (probably 2 engineer-weeks total) pays back in days.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Our customer-support agent has the following context allocation: [list]. Recommend three specific context-engineering moves to reduce token usage by 30%, with predicted savings.* You verify (a) the savings estimates match a realistic distribution of your traffic (the LLM may assume best-case savings; check against your actual data), and (b) the proposed changes don't degrade quality (each move needs an eval before deploying; the LLM tends to assume neutrality).


**Q2.** *Apply the long-context vs RAG decision tree*. For each scenario, recommend long-context or RAG and justify:
(a) A startup building a chatbot over its 40K-token product documentation
(b) Beacon Health AI's clinical-decision-support tool, which references a 25M-token corpus of medical literature
(c) An internal HR chatbot at a 5000-employee company with ~3M tokens of policy documents
(d) A code-search tool over a 500K-token monorepo


Hint
§8.6 has the tree.


**Answer:**


(a) **Long-context**. 40K tokens is well under the 500K threshold. Building a RAG pipeline for this is over-engineering; put the full docs in the system prompt (with prompt caching for the stable portion).


(b) **RAG**. 25M tokens cannot fit in any 2026 context window; even Gemini 2.5 Pro's 2M can't hold it. The decision tree says *> 10M = RAG*. The engineering goes into chunking medical literature, choosing embeddings for medical text, building citation grounding.


(c) **Judgment call**. 3M tokens fits in Gemini 2.5 Pro's 2M context (with some chunking), but uncomfortably. RAG is cleaner here: embed the policy documents, retrieve the relevant 5–10 chunks per query, and the policy chatbot is simpler. Recommend RAG unless the team has strong existing long-context infrastructure or the queries reliably touch a smaller subset that could fit in 2M.


(d) **Long-context-friendly with hybrid**. 500K tokens is just at the boundary. For most queries, a curated subset of the codebase (e.g., the changed files + their imports + their tests) is much smaller and fits comfortably. A combined approach: tool-based file retrieval (Chapter 13) instead of either pure long-context or pure embedding-RAG. Codebase search is a known specialty case where general RAG works less well than tool-augmented long-context.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *I have four scenarios with different corpus sizes; which should use long-context vs RAG? Justify each.* You verify (a) the LLM uses the correct 2026 context-window numbers (it may use 2024 numbers; check Gemini 2.5 Pro is 2M, not 1M), and (b) the recommendation accounts for query-time dynamics (not just corpus size but how much of the corpus a typical query touches).


**Q3.** *Design conversation-history summarization*. Helios's customer-support agent has a 200K context budget. Conversation history can grow to 50K tokens in long sessions. Design a summarization strategy. Specify: (a) when summarization triggers; (b) what gets summarized vs kept verbatim; (c) what the summary content captures; (d) the cost vs quality trade-off you choose.


Hint
§8.4 Move 1 has the structure.


**Answer:**


(a) **Triggers**: when cumulative history exceeds 20K tokens, summarization runs. The 20K threshold is well below the 50K growth ceiling, giving headroom; it's also large enough that summarization doesn't run constantly.


(b) **What to summarize vs keep verbatim**:


- *Keep verbatim*: last 6 turns (typical for full conversational coherence); the customer's original problem statement (turn 1); any explicit goals or constraints the customer stated.
- *Summarize*: turns 7+ from the bottom of the conversation. The summarization runs every 5 turns once triggered, on the next 5-turn block.


(c) **Summary content**:


- Customer's pain points raised so far
- Tools the agent has called and what they returned
- Decisions made and their rationales
- Outstanding questions or unresolved items
- Customer sentiment trajectory (frustrated, satisfied, neutral)


The summary is structured (not free prose): perhaps a 200–400 token bulleted summary, generated by a small Haiku/Flash call so the summarization itself is cheap.


(d) **Cost vs quality trade-off**:


- Summarization adds ~0.001 USD/turn-block at Haiku. Across a 30-turn session that's ~0.01 USD in summarization overhead (negligible).
- Quality risk: summarization loses *some* exact-phrasing nuance (e.g., the exact wording of a complaint). Eval shows the loss is typically &#x3C;2% rubric-score impact on follow-up turns, against >40% reduction in context tokens and a corresponding >0.05 USD saving per call after that point. Net: clear win.


The pattern is cheap to implement, quality-positive in real eval, and resolves the context-overflow failure (§8.9) at root. Helios deployed this pattern as part of their 2025 agent infrastructure overhaul.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Design a conversation-history summarization strategy for a customer-support agent: trigger threshold, what to summarize vs keep verbatim, summary content, cost analysis.* You verify (a) the trigger threshold matches your actual context budget and growth pattern (the LLM picks generic numbers; tune to your data), and (b) the summary content is rich enough that follow-up turns don't lose context; write a test with a 30-turn conversation and check that turn 25 has the information it needs from turn 5 to answer correctly.


**Q4.** *Stress-test for context overflow*. The failure mode in §8.9 is the prompt overflowing mid-conversation. Design a synthetic eval that catches this before production. Specify: (a) what the synthetic input looks like; (b) what is measured; (c) the threshold for a CI gate; (d) how this complements the chapter's main eval discipline.


**Answer:**


(a) **Synthetic input**: generate or curate 50 multi-turn conversation traces of 25–40 turns each. The traces should include multiple tool calls (each tool call adds to context), retrieval-heavy turns (each adding 2–5K tokens of context), and natural user-message length variation. Generated by a script that simulates realistic customer-support dialogues; can be partly real conversations from production (anonymized).


(b) **What is measured**:


- *Context overflow rate*: fraction of synthetic conversations that hit the context window during their lifecycle.
- *Latency p50 / p99*: end-to-end latency across the full conversation (catches the late-turn TTFT spike).
- *Summarization recovery rate*: if summarization is triggered, does the next call succeed without quality loss?
- *Cost per conversation*: cumulative cost; flags if a single conversation gets expensive.


(c) **CI threshold**: 0% overflow rate (any overflow is a fail; the system should never crash on a realistic conversation length); p99 latency under 4 seconds end-to-end; cost per 30-turn conversation under a budget threshold (e.g., 0.50 USD).


(d) **Complement to main eval**: the main eval (Chapter 5) measures per-turn quality on single-turn inputs. The long-session eval measures *systemic behavior* over many turns. They are different layers; both are required. The long-session eval catches what the per-turn eval misses; the per-turn eval catches what the long-session eval doesn't isolate.


Practical detail: run the long-session eval nightly (not per-PR) because each 30-turn simulation takes longer than a typical PR's eval cadence allows. The PR eval can run a smaller version (10-turn samples) for faster turnaround.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Design a stress-test eval for multi-turn agent context overflow: input set, measurements, thresholds, CI integration.* You verify (a) the synthetic conversations exercise realistic patterns (not just trivial back-and-forth; include tool calls, retrieval, varying message lengths), and (b) the threshold values are realistic for your latency budget (don't accept the LLM's generic 4-second number without checking against your product's actual budget).


**Q5.** *Design in-trajectory summarization for a long-running coding agent.* The agent solves multi-step engineering tasks: read code, modify code, run tests, iterate. A single task can take 30 to 60 tool invocations and grow the trajectory to 80K+ tokens before completion. Design an in-trajectory summarization strategy: when to summarize, what to keep verbatim, what to summarize, and how to preserve enough state for the agent to continue coherently.


Hint
This is §8.4 Move 1 applied to an agent trajectory rather than a conversation. The agent's state is different from a chat history; preserved state must support continued action, not just continued conversation.


**Answer:**


**When to summarize.** Two triggers, used together:


- *Token threshold*: when trajectory exceeds 40K tokens, summarization runs. Below 40K, no summarization; the agent benefits from full context.
- *Phase boundary*: at the completion of a logical sub-task (e.g., the agent finished writing tests and is about to start running them), summarize the just-completed phase. This produces cleaner summaries than mid-phase cuts.


The combined rule: summarize at the *next* phase boundary after the 40K threshold is crossed.


**What to keep verbatim.**


- *The current goal*: the original task statement, plus any refinements from the user.
- *The last 5 to 8 tool calls* with their full output: the agent's recent context is what drives the next action; recency matters.
- *Any errors not yet resolved*: open failures are state the agent must address; don't summarize them away.
- *Pinned context*: files the agent is currently editing, the current working hypothesis. These often need verbatim quoting for continuation.


**What to summarize.**


- *Older tool calls* (beyond the recency window): which files were read, what was found, what changes were attempted and what their results were.
- *Completed sub-tasks*: a one-paragraph summary of each (what was done, what's now in the codebase, what was verified).
- *Discarded approaches*: the agent should remember *what was tried and rejected* so it doesn't re-try; include in the summary as *Attempted: X. Rejected because: Y.* lines.


**Summary format.** Structured rather than prose; agents work better against structured state. Roughly:


```
Sub-tasks completed:
- [task]: [result], verified by [check]
- [task]: [result], verified by [check]

Files modified so far:
- path/to/file.py: [one-line summary of changes]
- path/to/other.py: [one-line summary of changes]

Attempted and rejected:
- [approach]: rejected because [reason]

Open issues:
- [issue]: [description]

Current hypothesis:
[brief statement of what the agent currently believes about the problem]
```


**Cost vs. quality trade-off.** Summarization adds a Haiku-class call per phase boundary: maybe 0.005 USD per summary; an agent task with 4 to 5 phase boundaries costs 0.02 USD to 0.025 USD in summarization overhead. Compared to the alternative (the agent's main-model context cost scaling without bound, plus eventual overflow), the trade is favorable.


**Quality safeguard.** The agent should be able to *expand the summary* when needed: if the next action requires the verbatim content of an older tool call, the agent can request it back from a tool that fetches the original (the trajectory is stored externally; the summary is what's in-context, but the original is recoverable). This pattern handles the edge case where the summary lost a detail that turned out to matter.


**Connection to Chapter 13.** This pattern is foundational for agents (Chapter 13); without it, agents are bounded by context-window depth. The §8.4 Move 1 framing is the foundation; this Q expands it to agents specifically.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Design in-trajectory summarization for a long-running coding agent: triggers, what to keep verbatim vs. summarize, summary format, cost considerations.* You verify (a) the LLM proposes a *structured* summary format (not prose; agents work better with structured state, and LLMs sometimes default to prose), and (b) the LLM includes the *summary expansion* mechanism (the ability to recover verbatim from a stored trajectory; without this, irreversible summarization can drop information the agent later needs).


**Q6.** *Cross-chapter: context budget allocation for an agent with N tools (preview of Chapter 13).* You're designing the context-window allocation for a customer-service agent with the following tools: `get_customer`, `get_order`, `get_shipment_status`, `update_subscription`, `cancel_order`, `escalate_to_human`, plus 8 more tools. Each tool's JSON-schema definition is 150 to 400 tokens. The model has a 200K context window; conversation history can grow to 30K; system prompt is 2K; output budget 4K. Allocate the context budget: which tools always live in-context, which load just-in-time, and what's the latency-cost trade-off?


Hint
§8.4 Move 4 (just-in-time loading) is the key move; Chapter 13 will return to this. The chapter's hierarchical-context pattern (§8.4 Move 3) applies to tool sets too.


**Answer:**


**Budget math.** Total: 200K. Fixed: 2K (system) + 30K (history at full) + 4K (output) = 36K reserved. Free for tool definitions + retrieved context + working data: 164K. With 14 tools at 150 to 400 tokens each (average ~250), the full tool set costs 3.5K tokens loaded in-context. That's not expensive on its own. The question becomes: do you preload all 14, or load just-in-time?


**Allocation strategy: hierarchical tools.**


*Tier 1: always-in-context (3 to 5 tools).* The high-frequency, low-friction tools the agent uses on most calls. For customer-service: `get_customer`, `get_order`, `get_shipment_status`. Token cost: about 800 to 1200. Loaded in every call because the latency penalty of loading them just-in-time isn't worth saving 1K tokens.


*Tier 2: just-in-time loaded (9 to 11 tools).* Lower-frequency tools the agent loads on demand. Pattern: a meta-tool `list_available_tools(category)` returns the schema for tools matching a category (subscription, refund, escalation). When the agent realizes it needs to update a subscription, it calls `list_available_tools("subscription")`, gets the schema for `update_subscription`, calls it. The full tool set is never simultaneously in-context.


**Latency-cost trade-off.**


- *All-loaded*: simpler, 1-2K tokens extra context per call, latency-neutral. At high volume, 1-2K extra per call adds up: at 100M calls/month, 0.30 USD/1M input tokens, that's an extra ~50 USD/month per 1K-tokens-saved. Not huge.
- *Just-in-time-loaded*: more complex (the agent must learn to discover tools), one extra round trip when a tier-2 tool is needed (latency +300 to 800ms), savings of 2K to 3K input tokens per call where the meta-tool isn't invoked. At very high volume or with a much larger tool inventory (50+ tools), the savings compound.


**Recommendation for 14-tool agent.** *Mixed*. The five highest-frequency tools always-loaded; the rest just-in-time via a meta-tool. The mixed pattern preserves low-latency on the common path and cost-efficiency on the long tail. The pattern scales: when the tool inventory grows to 50, the always-loaded set stays at 5 (the ones that are still high-frequency); the just-in-time set grows. The agent's tool discovery is the engineering surface where the scale wins.


**Connection to Chapter 13.** Chapter 13 will treat tool selection (which tools to surface to the agent for a given task) as a first-class concern. This Q is the context-window angle on that decision: even before Chapter 13's policy logic, the *budget* shape of the agent's context favors the hierarchical pattern at scale.


**AI-collaboration sub-question**: How would you ask an LLM to help with this exercise, and what would you verify in its response?


**Answer:** Useful prompt: *Allocate context budget for a customer-service agent with 14 tools, 200K window, 30K history, 4K output. Which tools live in-context vs. load just-in-time? What's the latency-cost trade-off?* You verify (a) the LLM correctly computes the budget (do the math by hand; LLMs often skip the budget calculation and jump to recommendations), and (b) the LLM proposes the *hierarchical* pattern rather than all-loaded or all-just-in-time (the hybrid is the production answer; LLMs sometimes give a binary recommendation when the mixed pattern is correct).


### Think Deeper


**Q1.** *The end of RAG*. Speculate: by 2030, if context windows reach 10M+ tokens at the workhorse tier, will RAG still be necessary? Argue both sides. Identify a specific application that you predict will still use RAG in 2030 even if context windows are enormous.


**Discussion:** **The end argument**: 10M-token context windows would obsolete RAG for nearly all small-to-mid corpora. Most production systems today have corpora well under 10M tokens; if they fit, just put them in context. The engineering simplification is dramatic: no embedding model, no vector DB, no chunking, no reranking, no retrieval-eval pipeline. The cost story may favor RAG for high-volume systems, but with prompt caching and cheaper workhorse-tier models, even cost may favor long-context.


**The RAG-survives argument**: Some applications have intrinsically large corpora that grow unboundedly. Strata Research's legal corpus is hundreds of millions of tokens and growing; even 10M context windows wouldn't help. Helios's per-tenant knowledge-bases sum to billions of tokens across customers. Web search wouldn't make sense as long-context (the web is many trillions of tokens). RAG survives at the very large end.


**Specific 2030 application**: real-time corpora that update constantly (news, social media, financial data). Even with 100M-token contexts, you cannot include a freshly-updated news corpus in every call: the corpus changes faster than you can re-encode. Retrieval over a recently-updated index is the natural pattern. RAG-for-freshness is durable.


**Net prediction**: RAG shrinks in 2030, applied to a narrower set of cases (huge static corpora; real-time updates; per-tenant isolation). Long-context expands. The decision tree's tier boundaries shift sharply; the *structure* (tiered architecture based on corpus size) persists. The discipline of context engineering as the broader frame — even more important.


**Q2.** *Context as architecture*. The chapter argues that context engineering is its own discipline, separate from prompt engineering. Extend this: argue that context budgeting is an *architectural* discipline, not just a coding discipline. What does this mean for how teams should organize around it?


**Discussion:** The framing of context as an *architectural* concern (rather than a per-feature concern) has organizational implications.


When context is per-feature, every product team that ships an LLM feature handles context engineering on their own. They make local decisions: what to put in the prompt, how to handle history, when to summarize. The local decisions add up to a company-wide picture that's hard to reason about: per-tenant cost varies wildly; some teams discover prompt caching, others don't; the same retrieved-context patterns get re-implemented per team.


When context is architectural, the company has a *context platform*: shared infrastructure for the major moves (prompt caching applied consistently; standard summarization library; shared retrieval pipeline; standardized tool-loading patterns). Individual teams use the platform; cross-team improvements compound.


This is a 2026-onward pattern. At small companies, context is per-feature (the platform investment exceeds the benefit). At companies with 5+ AI engineering teams, the platform investment pays back: per-team duplication drops; cost discipline rises; the company-wide context strategy is visible and improvable.


The organizational implication: **at scale, context engineering needs a platform team**. The platform team owns the shared infrastructure (Chapter 16's reference architecture has this layer explicitly); product teams own feature-specific context shape; the line is similar to *application engineers vs platform engineers* in classical software.


For most readers of this book, the context-as-platform discipline is a 2027–2028 horizon. For now, the question to take away is: when does your team's context engineering work become a platform problem rather than a per-feature problem? When it does, organize accordingly.


**Q3.** *Will RAG and long-context converge into a single architecture?* This chapter and Chapter 9 treat RAG and long-context as alternatives chosen by tier. Speculate: by 2030, will the two architectures remain distinct, or will they fuse into a unified retrieval-and-context architecture where the boundary disappears? Argue both sides. Identify the technical innovation that would have to happen for fusion to become real.


**Discussion:** **The distinct-architectures argument.** RAG's value comes from the retrieval being explicit, auditable, and decoupled from the model: the team chooses the embedding model, tunes the chunker, owns the index. Long-context's value comes from the simplicity: the model sees what you put in, no intermediate retrieval logic. These are different value propositions; teams will continue to make explicit choices between them. The decision tree gets sharper but doesn't dissolve.


**The fusion argument.** If models develop *native* retrieval capabilities, where the model itself decides what to fetch from a knowledge store and integrates it into its generation step, the distinction between RAG and long-context becomes blurry. The model effectively does in-context retrieval at inference time; the application doesn't choose between architectures because the model handles it. Some early signs in 2026: Anthropic's web-search tool, OpenAI's file-search tool, Google's grounded search responses all are early versions of this pattern. By 2030, the patterns may be much more sophisticated, and *the model* may own retrieval discipline rather than the application.


**Technical innovation required for fusion.** Two pieces:


1. **Model-native retrieval over user-provided indices.** The model is given access to an embedding-indexed knowledge store and decides itself when to retrieve. The application provides the store and the access; the model owns the *when* and the *what*. This requires the model to be trained on retrieval-as-a-tool patterns at much higher fidelity than today's tool-use training.


2. **Continuous-context inference**, where the model can ingest a stream of context tokens during generation rather than upfront. This would let the model start generating, encounter a question it can't answer, retrieve, and continue, all in one inference call. The infrastructure for this exists (streaming inputs, KV-cache extension) but the model behavior doesn't yet support it cleanly.


**Net prediction.** Partial fusion by 2030. The *application-layer* distinction (RAG architecture vs. long-context architecture) thins because the model handles more of the retrieval. The *engineering-layer* distinction stays: an indexed corpus is still an indexed corpus; the chunker, embedding model, and indexing pipeline still need engineering attention. What changes is *who* makes the retrieval decision at query time: from the application's retrieval orchestration to the model's tool-use. Teams still build retrieval infrastructure; teams stop hand-coding retrieve-then-generate loops.


The deeper observation: **architectures often fuse at the boundary the user sees, while remaining distinct at the engineering layer**. RAG and long-context may converge from the application-developer perspective without converging from the data-engineer perspective. The vocabulary may also shift; *RAG* as a term may fade even as the underlying engineering survives, the same way *web app* faded as a distinguishing term once almost everything became a web app.

© Socratopia — socratopia.app← PreviousStructured Output — Forcing the LLM to Speak JSONNext →RAG Architecture from First Principles•*After Beacon's 7.7K-token call with 2.2K cached, want to take one of your own agent calls and split its budget into stable vs dynamic columns the same way?

Download FreeSocratopia · No reading required · No language barrier