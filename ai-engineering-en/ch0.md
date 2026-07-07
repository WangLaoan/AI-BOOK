In 2022, *AI engineer* wasn't really a job title. Some people in machine learning called themselves that occasionally; the practice they pointed to was a loose collection of techniques applied to LLMs that had only recently become useful for general work. There was no consensus stack. There were no agreed disciplines. There weren't really textbooks.


In 2026, *AI engineer* is a job title with a recognizable shape. There is a discipline. There is a stack. There is, you'll find, this book — one of several attempting to capture what the discipline has become. The book you are holding is the production-AI engineering bible the field needed since 2024 and finally got in 2026.


The shape this book takes is determined by what AI engineering actually is in 2026: engineering against a stochastic component you do not own. You did not train the model. You do not control when the provider updates it. You cannot guarantee any specific output. Yet you are responsible for the product that ships the model's outputs to your customers. The engineering discipline this implies — eval-driven development; bounded agent design; cost discipline; observability; the four-layer safety pattern; honest engineering judgment about what to build — is what the next 25 chapters lay out.


### Who this book is for


The book is written for the people doing this work today, and the people about to start. Specifically:


- **Software engineers and ML engineers pivoting into AI-product work.** You know how to write production code; you need the AI-engineering layer on top.
- **Tech leads and engineering managers designing AI features.** You set the team's discipline; this book is the discipline.
- **Founders building LLM-powered startups.** You're betting the company on the architecture; the architecture is here.
- **Senior engineers at companies adding AI features.** You've been asked to make the company AI-native; here is how to do it well.
- **Junior engineers landing AI engineering jobs in 2026.** The interview for these jobs increasingly assumes the discipline in this book. Internalize it.


It is also suitable for AI researchers wanting fluency in productionization, consultants advising on AI projects, CTOs evaluating AI-platform decisions, and product managers willing to engage with engineering reality. The book is written at the level of an experienced engineer; it does not assume an ML PhD.


### The shape of the book


The 25 chapters are organized into 9 parts. Each builds on the last; reading in order is recommended but not required.


- **Part I (Chapters 1-3): Foundations.** What AI engineering is; the LLM mental model engineers actually use; the first API call you'll write and the production wrapping around it.


- **Part II (Chapters 4-5): Evals as Spec.** The central discipline of the book. Without evals, every other layer is built on sand; with them, the engineering becomes possible.


- **Part III (Chapters 6-8): Prompts, Output, Context.** The first layer of LLM-specific engineering: prompts as versioned artifacts; structured output that downstream code can trust; context budgeting as a finite-resource problem.


- **Part IV (Chapters 9-12): Retrieval-Augmented Generation.** RAG from first principles; the four levers (chunking, embedding, retrieval, ranking); advanced patterns; multimodal RAG.


- **Part V (Chapters 13-15): Agents and Tool Use.** Tools that let LLMs do things; bounded agents that don't spiral; multi-agent coordination; the computer-use frontier.


- **Part VI (Chapters 16-19): Production AI Systems.** The 9-layer architecture stack; multi-model routing; cost optimization; observability and tracing.


- **Part VII (Chapters 20-21): Voice and Production Operations.** Voice AI as its own engineering discipline; production eval, drift detection, and the model upgrade workflow.


- **Part VIII (Chapters 22-23): Beyond Off-the-Shelf and Safety.** When to fine-tune, self-host, or go on-device; the four-layer safety architecture for production AI.


- **Part IX (Chapters 24-25): Synthesis.** Teams, workflow, and engineering judgment; the consolidated anti-patterns and where the field is going.


Each chapter follows a consistent structure: opening hook, sections building the discipline, a "How This Breaks" section naming a specific failure mode and its mitigation, a Triangle Trade-off sidebar exploring cost-latency-quality, a chapter summary tying back and forward, and exercises with full worked answers.


### How to get the most out of this book


Three reading practices that will compound the book's value.


**Read with your production system in mind.** Each chapter's discipline has a specific application to a system you're building or considering. Map the chapter to your current work; identify gaps; queue them for attention. The book is a tool for improving your team's practice, not just a survey of the field.


**Work the exercises.** Each chapter ends with Concept Check, Application Problems, and Think Deeper exercises. They are not decoration. The Application Problems in particular include AI-collaboration sub-questions designed to teach you how to use an LLM as a thinking partner; treat them as practice.


**Track the threading.** Three production cases — Beacon Health AI (clinical-notes summarization under HIPAA), Strata Research (legal-tech RAG), and Helios Customer AI (enterprise agents at 1M+ USD/month scale) — recur across nearly every chapter. The repeated cases let you see how disciplines compound in a real production context. Watch for them.


### What this book is not


This book is not a survey of LLM capabilities; that genre exists elsewhere. It is not a research book on AI; researchers will find the depth inadequate. It is not a prompt-engineering tip list; the discipline has matured beyond that frame. It is not a LangChain tutorial — LangChain is one tool among many; this book is framework-pluralist.


It is also not a static reference. Specific tools, specific prices, specific named models will date. The book carries explicit "Current as of 2026" sidebars on the chapters most exposed to dating. A 2027 second edition will refresh those parts; the durable discipline (eval-driven development, bounded design, safety architecture) will need less revision.


### The book's central commitment


If you take only one thing from this book, take this: **evals are the spec; cost / latency / quality is a triangle with no free lunch; every pattern has a failure mode; AI engineering is engineering, not alchemy.**


Every chapter, in some way, is an elaboration of these four claims. The reader who finishes the book should be able to answer four orthogonal questions for every architectural choice they make for the rest of their career:


1. What's the pattern?
2. What does the eval look like?
3. How does it fail in production?
4. What's the cost?


The discipline of asking these four questions, every time, is what the book exists to install. If you finish the book and these questions feel natural — if you find yourself asking them automatically about new features your team proposes — the book has succeeded.


Now go build something. The discipline works; the field is open; the practice is yours.


### Conventions used in this book


**Model identifiers.** Code examples throughout the book pin to dated model versions like `claude-sonnet-4-20260315`, `claude-haiku-4-20250630`, and `gpt-4o-realtime-preview-2025`. These are *illustrative placeholders* representing the kind of dated-version pinning that production code should use. The exact dated strings are not real public Anthropic / OpenAI snapshot IDs; substitute the current dated version from your provider's API docs before running the code. The pinning discipline is real and recommended; the specific date strings are not.


**Pricing.** The 2026 prices quoted (3 USD/1M input for Sonnet 4, 15 USD/1M output, etc.) are accurate as of mid-2026 but providers reprice quarterly. Verify before doing breakeven math.


**Threading characters.** Aiyana Carter (Beacon Health AI), the Strata Research team, and the Helios Customer AI staff engineer are composite characters drawn from real situations, engineered to teach. The companies, names, and incidents are fictional; the engineering decisions and trade-offs are not.


---

© Socratopia — socratopia.appNext →What Is AI Engineering?•*Talking through what you just read helps it stick. Want to continue?

Download FreeSocratopia · No reading required · No language barrier