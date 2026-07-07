# Chapter 2: The Code You'll Maintain — Reading Old Code as the First Skill


In the autumn of 2025, Asher Goldman joined Trellis as a Staff Engineer. Trellis is a CRM SaaS company eight years into its codebase, two hundred engineers, four million lines of TypeScript across one Node monolith and seventeen satellite services. On day three of his onboarding, his manager asked him to investigate a recurring bug in the lead-scoring service. The bug surfaced once a week, always on Tuesday mornings, always for accounts created before 2021, always producing a score one decimal point off from the expected value.


Asher spent his first four days at Trellis reading code, not writing any. At every surprising line, he asked the same question, the one his old mentor had drilled into him until it was reflex: *what was the author worried about?* He read the failing test (there was one, written in 2022, marked `.skip` since 2023 with the comment `// flaky, revisit when we migrate to v2`). He read the lead-scoring service's main flow. He read three years of `git log --follow` history on the offending file. He read the `git blame` for the magic constant `0.7` that appeared in line 142, and asked the question again. He read the migration record for the 2021 schema change that the bug correlated with. He never opened an AI assistant during these four days.


On day eight, he wrote a six-line fix and a five-line test. The PR was titled "Fix lead-scoring rounding for pre-2021 accounts." It was merged within two hours and the Tuesday-morning alert stopped. His manager asked him afterward: "How did you find that so fast?" Asher's answer, which became part of the team's onboarding lore, was: "I didn't write any code for a week. I just read."


Chapter 1 argued that maintenance dominates a working engineer's career in 2026. This chapter takes that claim seriously and asks: what is the *skill* of reading code, and how do you get good at it?


## 2.1 The reading-to-writing ratio


A common claim in software engineering, often attributed to Robert C. Martin and earlier to Joshua Bloch, is that engineers spend ten times as long reading code as writing it. The ratio is hard to pin down precisely; Peter Hallam at Microsoft Research measured developer activities in the early 2000s and found reading-to-writing ratios in the range of 4:1 to 10:1 depending on the task; later Stack Overflow Developer Surveys and GitHub Octoverse reports have produced similar numbers under different methodologies, and the GitHub Copilot 2024 productivity study indirectly confirmed the pattern (developers were faster *after* AI raised the writing-speed ceiling, suggesting writing was not the bottleneck). The point is not the exact number. The point is that the ratio is heavily weighted toward reading, and that almost no formal training treats reading as a skill in its own right.


You learned to write code in school, in bootcamp, in tutorials, in side projects. You learned the syntax of three languages, the structure of a function, the rules of inheritance and composition, the patterns of asynchronous code. You probably did not learn how to read 50,000 lines of unfamiliar code and have a useful mental model after one afternoon. That skill is acquired by practice and by accident, rarely by deliberate study.


The 2026 frame makes this gap urgent. AI assistants are now very fast at writing first drafts. They are slow and unreliable at reading large codebases with intent. The reading skill is what humans uniquely contribute when an AI presents a 1,200-line PR for review (Chapter 1, opening vignette). So reading is no longer a passive skill that you acquire incidentally; it is the central skill that justifies your salary in 2026.


### Definition: Reading with intent


Reading with intent is the practice of approaching a piece of unfamiliar code with a specific question in mind, and adjusting your reading strategy to answer that question efficiently. **Reading with intent has a defined exit condition; reading without intent does not.**


In plain language, this means: you do not read a codebase like you read a novel. You read it like a detective reads a case file. You know what you are looking for, you know what counts as an answer, and you stop when you have the answer.


Asher's four-day investigation at Trellis was reading with intent. His question was: *what causes the score to be off by exactly 0.1 for pre-2021 accounts on Tuesdays?* Every file he opened, every line of `git log` he read, every test he traced through was in service of that question. When he had the answer (a rounding step in a Tuesday-batch reconciliation job that used a constant calibrated for post-2021 schema), he stopped reading.


## 2.2 The reading order: tests, entry points, core models, details


When you arrive at an unfamiliar codebase with a question, what do you read first? The convention in this book, refined over many years of practice and supported by the structure of well-organized codebases, is the following order:


1. **Tests first.** The tests tell you what the codebase claims to do. They are often more honest than the documentation. They reveal the boundaries the authors considered, the failure modes they care about, and (by omission) the scenarios they did not test.
2. **Entry points next.** The entry points (CLI commands, HTTP handlers, message consumers, scheduled jobs) tell you how the codebase is used. They are the boundary between the system and the outside world. Reading them tells you what the system *does*.
3. **Core models third.** The core models (domain entities, primary types, foundational interfaces) tell you how the codebase *thinks*. They are the vocabulary the rest of the code uses. Without them, every later file is a foreign language.
4. **Details last.** The details (utility functions, parsers, formatters, helpers) are read only when a specific question routes you to them.


This order is the inverse of the order most engineers default to, which is to open the file the manager pointed at and start scrolling. Defaulting to scrolling produces shallow understanding; the test-entry-model-detail order produces deep understanding.


### Why tests first?


A test is a self-contained unit of intent. It says: "Given this input and this state, when we run this code, we expect this output." Tests do three things that prose documentation rarely does:


- **They state what matters.** If a behavior is not tested, the team did not commit to it. Whether that is good or bad, it tells you something.
- **They state the inputs and outputs explicitly.** No ambiguity, no implicit context.
- **They are executable.** If you doubt the description, you can run it. Documentation does not run.


Reading tests first is also the fastest way to learn the vocabulary of the codebase. The test setup imports the core types. The test setup constructs the core objects. By the time you have read fifty test files, you have absorbed the codebase's domain language without trying. By the time you start reading production code, you already speak the language it speaks.


### Common Misconception


A common misconception is "tests are boilerplate, the real code is in the implementation." The mistake is the assumption that tests are *generated from* the implementation, when in well-crafted codebases the relationship runs the other way: the tests are the specification and the implementation satisfies them. In a codebase where tests are boilerplate generated to inflate coverage (Chapter 5), this misconception is partially correct: those tests really are useless. In a codebase where tests are the specification (the codebase you want to be in), the misconception is harmful. Read the tests first and you will know which kind of codebase you are in by the end of your first afternoon.


## 2.3 `git blame` as historical document


Every line of code has a history. In a Git-managed codebase, that history is one command away. `git blame` is not a tool for finding someone to blame; it is a tool for reading the *intent* behind a line, which is often invisible from the line itself.


Consider this real-shape example from a fictional Trellis file (Asher's day-five reading):


```
// src/scoring/legacy-rounding.ts
export function legacyRoundScore(score: number, accountCreatedAt: Date): number {
  if (accountCreatedAt &#x3C; new Date('2021-03-15')) {
    return Math.round(score * 10) / 10 - 0.05;
  }
  return Math.round(score * 100) / 100;
}
```


The function does two different things depending on a date. Why? The line itself does not say. The PR that introduced it might. The commit message that introduced it almost certainly does. The author who wrote it (now retired) certainly knew. `git blame` is the door to that knowledge:


```
$ git blame -L 3,5 src/scoring/legacy-rounding.ts
^abc1234 (Priya Mehta 2021-03-22 14:02:11) if (accountCreatedAt &#x3C; new Date('2021-03-15')) {
^abc1234 (Priya Mehta 2021-03-22 14:02:11)   return Math.round(score * 10) / 10 - 0.05;
^abc1234 (Priya Mehta 2021-03-22 14:02:11) }
```


The commit `abc1234`, from March 2021, by Priya Mehta. `git show abc1234` reveals the commit message:


```
fix(scoring): preserve pre-migration rounding for legacy accounts

Before the March 2021 schema migration, scores were stored as
single-decimal floats with a 0.05 rounding bias from the v0
spec. Post-migration scores are stored as double-decimal floats
without the bias. Customer dashboards display historical scores,
so the rounding must match the storage epoch.

Refs: TRELLIS-1842
```


Suddenly the line makes sense. The bias was not a bug; it was the v0 spec. The 2021 migration changed the storage format but not the displayed history. The 0.05 subtraction reproduces the legacy display so that customer dashboards remain consistent over time.


Without `git blame`, the function looks like a bug. With `git blame`, it is a deliberate piece of backward compatibility that should not be touched without understanding the consequence.


### The `git blame` discipline


The discipline is: **whenever a line of code surprises you, run `git blame` before forming a judgment.** "Surprise" includes:


- A magic constant with no comment.
- A conditional whose predicate is opaque.
- A function whose name does not match what it appears to do.
- A workaround that looks unnecessary.
- An apparent inconsistency with surrounding code.


In each case, the surprise is data. The data is asking you a question: *why is this here?* `git blame` plus the commit message is often the answer. Sometimes it is not (the commit message is empty or unhelpful); then you escalate to `git log --all --full-history` on the file, or `git log -S "specific string"` to find when the string was introduced.


## 2.4 Code archaeology: the patterns


When you read old code with sufficient practice, certain patterns recur. Recognizing them shortens your reading time because you know what kind of artifact you are looking at.


### The dead conditional


A conditional whose predicate can no longer be true. Often introduced for a feature that was rolled back, a migration that completed, or a vendor that no longer exists. The branch is still there, the test (if any) is still there, and removing it is a yak-shave that no one has gotten around to.


Diagnostic: instrument the predicate for a week and observe; if the branch is never taken, it is dead. Remove with confidence after one production cycle.


### The load-bearing comment


A comment that warns against doing something obvious, with a reason that is easy to forget. For example:


```
# DO NOT use a HashMap here — order matters for downstream consumers
# (see incident-2023-09-14)
ordered_events = []
```


The comment is load-bearing because removing the comment without removing the constraint leads to a recurrence of incident-2023-09-14. Some teams add an automated test for the constraint; many do not. The comment is the only protection. Treat it as such.


### The migration scar


A piece of code that was once two pieces of code, merged during a migration, and now bears the marks of both ancestors. Symptoms: a function that takes two arguments of the same type with different validation logic on each, a class with two `__init__` paths, a Bash script with a `case` statement covering "old format" and "new format" three years after everyone supposedly moved off the old format.


Migration scars often look like over-engineering to a new reader. They are usually not over-engineering; they are the surface of a completed migration whose old format still lives in someone's backup, or whose old API is still called by an undocumented downstream consumer. Touch with care.


### The author's worry


A piece of code that does more than it strictly needs to, with elaborate guards, defensive nulls, redundant validation. Diagnostic question: *what was the author worried about?* The answer is usually a real production incident or a class of bug they had been bitten by. `git log` will usually confirm or deny within five minutes.


If the author's worry is still valid, leave the code in place. If the worry is no longer valid (the upstream service no longer returns null, the validation is now done at the boundary, the bug class has been eliminated by a type system upgrade), the defensive code is now dead weight and can be removed. The point is to *check* rather than to assume.


## 2.5 Building a mental model


The goal of reading is not to remember the code; it is to build a mental model that lets you reason about the code without having it open. A working engineer at Trellis with three years of tenure can answer questions like "If we change the lead-scoring threshold from 0.7 to 0.8, what breaks?" without opening a file, because the model lives in their head.


How do you build the mental model deliberately rather than by accident?


### The three-pass technique


For a new codebase, three reading passes produce a usable mental model:


1. **The breadth pass.** Read every directory name and every top-level file name. Goal: know what *exists*. Time: 30 minutes to 2 hours depending on size. Output: a one-page sketch of the codebase's territory.
2. **The depth pass.** Pick three or four core modules (chosen by reading the top-level entry points) and read each in full. Goal: know how the *core* works. Time: 1-3 days. Output: a few diagrams in your notebook.
3. **The query-driven pass.** For each subsequent question you face, read whatever the question routes you to. Goal: extend the model as needed. Time: ongoing. Output: increasingly broad coverage.


Most engineers skip directly to pass 3 because the manager hands them a ticket and asks them to fix the bug. The result is a mental model with deep coverage of a few unrelated files and no skeleton connecting them. With passes 1 and 2 first, every later query slots into a frame.


### The notebook discipline


Keep a notebook (paper, Markdown file, Obsidian vault, whatever fits your habits) for each codebase you maintain. Record:


- **The vocabulary.** What does the codebase call its core concepts? Are "Lead" and "Account" different types? Is there a "Customer" anywhere? Vocabulary inconsistencies are *bugs* in the team's shared mental model; surface them in code review (Chapter 15).
- **The puzzles.** Lines or patterns you do not yet understand. Revisit them when you learn more. After three months, an empty puzzle list means you have a complete model (or you have stopped paying attention; verify which).
- **The land mines.** Code that looks innocuous but that you now know has hidden consequences. The `legacyRoundScore` function from §2.3 is a land mine. Document them so that the next engineer (and your future self) avoids stepping on them.


The notebook is the externalized half of your mental model. The internal half is in your head; the external half compounds across colleagues, across hires, across job changes.


## 2.6 Reading AI-generated code


In 2026, a significant fraction of the code you read was generated by AI. Reading AI-generated code is a different skill from reading human-written code, and the differences are worth naming.


### What is the same


The reading order is the same. Tests first, entry points next, core models third, details last. Even if every line was generated by an agent, the structural reading order still applies.


`git blame` still helps, with one caveat. If the commit was created by an agent in agent-PR mode (Chapter 22), the *author* in `git blame` may be the agent's service account. The commit message may be terse or templated. Some teams configure their agents to include a "Co-authored-by: human reviewer" trailer, which restores partial intent. Others do not, and the blame is hollow.


### What is different


AI-generated code has a characteristic *texture* that human code rarely has:


- **Local correctness, global inconsistency.** The function does what the docstring says, but it imports a different utility than the rest of the codebase uses for the same purpose.
- **Plausible names.** The names sound right (`processOrder`, `validateInput`, `computeMetrics`) but they are sometimes too generic, hiding the actual domain concept the codebase uses elsewhere.
- **Over-explanatory comments.** Comments that restate what the code says, rather than explaining why.
- **Defensive code for impossible cases.** Null checks for inputs that the type system guarantees are non-null, retry logic for synchronous local calls.
- **Confident-looking error handling that swallows errors.** `try { ... } catch (e) { console.error(e); return null; }` is a Thread C (Chapter 15) red flag.


Reading AI-generated code requires *more* skepticism than reading human-generated code, not less. Human code is often wrong about the requirement; AI code is often wrong about the codebase context. Both need careful reading. The difference is the failure mode.


## 2.7 When to stop reading and start writing


A reading session that never converts to a writing session is procrastination dressed up as diligence. Reading has a job: produce a clear mental model that justifies a specific writing action.


The signal that you have read enough is one of these three:


1. **You can predict the failure mode.** You can say "this code will fail if X happens, because of the line at file Y." If you can predict it, you have understood it.
2. **You can describe the change in one sentence.** Not "make the lead-scoring better" but "subtract 0.05 from pre-2021 accounts in the Tuesday batch reconciliation, conditional on the migration epoch." If the description is one sentence and concrete, you have understood the problem.
3. **You can write the test before the fix.** If you can write the test that would have failed before your fix and that will pass after your fix, you understand the change well enough to make it.


Asher's day-eight test (six lines) and fix (five lines) were the product of seven days of reading. The seven days are not lost time; they are the only reason the six-line fix was correct.


---


**Thread B — `calculateRefund`, stage 1: first draft**


A function we will follow through this book lives in the Helix billing service. Its first draft, written in 2025 in a hurry by a junior engineer between sprints, looked like this:


```
def calculate_refund(order_id):
    order = db.query("SELECT * FROM orders WHERE id = %s", (order_id,))[0]
    amount = order['total']  # full refund, the only case we have today
    db.execute("INSERT INTO refunds (order_id, amount) VALUES (%s, %s)",
               (order_id, amount))
    return {'order_id': order_id, 'amount': amount, 'status': 'OK'}
```


Fifty-five lines if you include the surrounding helpers (omitted here). One function. No tests. No types. The status field is a string, not an enum; the amount comes from a raw row dict; the database call and the business logic and the result construction are interleaved. The engineer who wrote it knew it was rough; they shipped it because the deadline was tighter than the polish.


Reading this first draft now, the reader can apply this chapter's archaeology patterns: there is no load-bearing comment (the engineer had not yet been bitten); there is no migration scar (the function is too new to have one); there is one author's worry, namely the `[0]` index, which will throw if the order does not exist. The author worried about the right thing but did not yet have the vocabulary to make the worry explicit.


We will return to `calculate_refund` four more times: after its first review (Chapter 15) catches what the author missed; after its first bug (Chapter 19) reveals a concurrency edge case the staging environment never produced; after its first refactor (Chapter 10) splits it into testable seams; and five years later (Chapter 23) when the disciplines of this book have compounded across the function's lifetime.


---


## 2.8 Exercises


### Concept Check


**Q1.** Defend or refute the claim: "Reading old code is for senior engineers; junior engineers should focus on writing." Use the §2.1 reading-to-writing ratio as evidence.


Hint
Consider what the 4:1 to 20:1 ratio implies about how a junior engineer's time actually splits.


**Answer:** The claim is wrong. The 4:1 to 20:1 reading-to-writing ratio applies to engineers at every level. A junior who focuses only on writing is optimizing for 5-20% of the actual job. The first year of a junior engineer's career is dominated by reading (onboarding, understanding the existing codebase, learning the team's conventions), and so reading skills compound earlier and faster for juniors than for seniors. The defensible version of the claim is: "Reading old code well is *harder* to teach, so seniors learn it by accident over many years." The fix is to teach reading deliberately from day one, as this chapter argues.


**Q2.** A teammate proposes that the codebase delete all tests from before 2022 because "they don't reflect the current architecture." Apply the test-first reading discipline (§2.2) to this proposal. What is your response, and what would you ask the teammate to do before merging the deletion PR?


Hint
What information is in old tests that is not anywhere else?


**Answer:** Old tests often encode *historical contracts* that the current architecture still satisfies, even if the test names and structures look outdated. Deleting them removes the only documentation of why certain behaviors exist. The response: do not merge yet. Ask the teammate to (a) identify which of the old tests are passing currently, (b) for the passing ones, decide whether the behavior they test is still part of the contract (if so, keep the test or rewrite it in current style; if not, document the deprecation and then delete), (c) for the failing tests, investigate why they are failing. A failing test that has been failing since 2023 is also data: either the behavior was deliberately changed (in which case the test should have been updated or deleted then) or the test has a real bug that everyone has been ignoring.


The general principle: old tests are historical documents (§2.3). Treat their deletion as you would treat the deletion of any historical document, which is to say carefully and with intent.


**Q3.** You inherit a function called `processData(data)` with no documentation, no tests, and a body of 200 lines. List the first five things you would do to understand it, in order, and explain why this order.


Hint
Apply the §2.2 reading order to a single function rather than a whole codebase.


**Answer:**


1. **Read the function's callers.** `grep -r "processData(" .` reveals where the function is invoked. The callers are the function's "entry points" in microcosm; they reveal what the function is expected to do.
2. **Run `git blame` on the function header.** Find the original commit and read the commit message. The message often explains the original intent better than any code.
3. **Read the function's tests, even if they are in a different file.** Search for `describe('processData')` or equivalent. If none exist, note this as a debt to fix.
4. **Read the input type and output type.** What does `data` look like? What is returned? Even if untyped, the function probably accesses specific fields; those are the de facto schema.
5. **Read the body, top to bottom, with the §2.4 archaeology patterns in mind.** Look for dead conditionals, load-bearing comments, migration scars. By the time you reach the bottom, you should be able to write a one-sentence description of what the function does.


The order matters because each step constrains the next. The callers tell you the *expected* behavior; the tests confirm or deny; the types narrow the input space; the body fills in the mechanics. Reading the body first (the default) means you do not know what to look for, so you read every line equally, which is slow and shallow.


**Q4.** Identify a load-bearing comment in a codebase you maintain (or the synthetic example below). Explain why it is load-bearing and what would happen if you ignored it.


```
# Do NOT call this function in a loop — the underlying RPC has
# unbounded retry and will tarpit the upstream service.
def fetch_user_profile(user_id: str) -> UserProfile: ...
```


Hint
What constraint is the comment protecting, and what is the cost of violating it?


**Answer:** The comment is load-bearing because it encodes a *non-functional* property of the function (retry behavior of an underlying RPC) that is invisible from the function's signature or body. Ignoring it: someone writes a list comprehension like `[fetch_user_profile(uid) for uid in user_ids]` for 1,000 users. Each call retries with exponential backoff on failure; failures cascade because the upstream is now overloaded by 1,000 simultaneous request-storms; the upstream goes down; an incident is declared.


The fix is to add a load test or a linter rule that catches the loop pattern, so that the constraint is enforced by code rather than by comment. But until then, the comment is the only line of defense, and removing it (because "comments rot") is dangerous. Treat the comment as code; review it as code; protect it as code.


### Application Problems


**Q5.** Take a 300-1000 line file from a real codebase (or use the description below if you do not have one available). Apply the §2.5 three-pass technique, but apply it to the single file rather than the whole codebase. Write your one-page sketch, your two-or-three diagrams, and your puzzle list. How long did it take? What did you learn that you would not have learned by scrolling through?


Synthetic file: a 500-line TypeScript file `src/billing/refund-calculator.ts` containing one main exported function `calculateRefund(order, refundRequest, customer)` and twelve internal helpers, with no tests in the same directory.


Hint
For a single file, the "breadth pass" is reading every function signature and the top of every function body. The "depth pass" is reading the main exported function in full.


**Answer:** This is an open exercise; the answer depends on the file. For the synthetic file, a likely sketch would identify: the public entry (`calculateRefund`), the internal helpers grouped by purpose (validation helpers, calculation helpers, formatting helpers), the data shape implied by the function signature (`order`, `refundRequest`, `customer`). The diagram would show the call graph: `calculateRefund` calls perhaps three top-level helpers, each of which calls two or three lower-level helpers. The puzzle list would include: any helper whose purpose is not clear from name and signature, any constant that looks like a magic number, any conditional that branches on something opaque.


The learning compared to scrolling: scrolling produces familiarity with the *surface* of the file; the three-pass technique produces understanding of the *structure*. Scrolling can be done while distracted; the three-pass technique cannot. Time investment is similar (perhaps 30-60 minutes for a 500-line file); the output is qualitatively different.


**Q6.** Choose a function in your codebase that was significantly authored by an AI assistant. Read it using the §2.6 AI-generated-code lens. Identify at least two of the following AI-texture markers if present: local correctness with global inconsistency, plausible-but-generic names, over-explanatory comments, defensive code for impossible cases, error-swallowing handlers. For each marker found, propose a fix.


Hint
Compare the AI-generated function against neighboring functions in the same file for naming and import conventions.


**Answer:** This is an open exercise. A common finding pattern: the AI-generated function uses `formatDate(d)` while the codebase elsewhere uses `dateUtils.format(d)`; the AI-generated function has a comment `// Validates the input` above a line that is obviously a validation; the AI-generated function has a null check on a parameter that the type system declares non-null. Fixes: replace the imported helper with the codebase's existing one (consistency); delete the redundant comment (it adds noise without information); remove the null check (it is dead code).


The deeper lesson: each fix is a five-second change; together they signal that the AI was inserted into the codebase without conforming to it. This signal predicts future friction; institutionalize the lesson via a CLAUDE.md / AGENTS.md file (Chapter 22) that captures the codebase's conventions for future AI sessions.


**Q7.** You join a team and need to understand a service that you have never seen before. The service is 50,000 lines, 200 tests, six developers contributed over four years. You have one week before you are expected to fix bugs in it. Plan your reading. Allocate days to passes 1, 2, and 3. State what you would skip if you only had three days.


Hint
Allocate Day 1 to breadth, Days 2-3 to depth on the core modules identified in Day 1, Days 4-7 to query-driven reading on whatever surfaces during onboarding tickets.


**Answer:** A reasonable seven-day plan:


- **Day 1**: Breadth pass. Read every directory and top-level file. Read the README. List all entry points (HTTP routes, CLI commands, scheduled jobs, message consumers). Produce a one-page sketch.
- **Day 2**: Read all 200 tests at a fast pace (probably 4-6 seconds per test on average). Note which behaviors are tested, which entry points have no tests, what the test vocabulary is. The goal is absorbing the domain language.
- **Days 3-4**: Depth pass. Pick the three core modules (chosen as the ones with the most callers, identified via grep). Read each in full. Build a call graph in your notebook.
- **Days 5-7**: Pick three of the existing bugs or tickets and trace each through. Each trace extends your model.


If only three days: keep Day 1 (breadth) and Day 2 (tests) intact, and compress depth to one core module on Day 3. Skip the bug traces. The result is a thinner model but the reading order is preserved; a thin model is still better than a deep-but-disconnected model.


### Think Deeper


**Q8.** Argue both sides: (a) "AI assistants should be allowed to read the codebase on the developer's behalf during onboarding, so that the developer does not need to spend a week reading." (b) "AI-summarized onboarding produces engineers who cannot maintain the codebase, because the mental model lives in the AI rather than in the engineer's head." Which side has more weight in 2026, and why?


**Discussion:** The pro-AI-summary argument: reading 50,000 lines is slow; an AI can produce a summary in minutes. The engineer gets faster onboarding, the team gets faster productivity, the codebase gets the bug fixes sooner. As of 2026, AI summarization quality is high enough to produce useful high-level overviews.


The con argument: a summary is not a mental model. When a 2am bug surfaces and the AI assistant is unavailable (rate limited, model deprecated, internet down), the engineer with only an AI-summarized model has no model of their own to reason from. The week of human reading produces a model that lives in the engineer's head and that the engineer can extend without further AI assistance. The summary produces a model that lives in the AI's context window and that evaporates when the session ends.


The 2026-honest position: use AI summaries as a *supplement* to human reading, not as a replacement. Start with the AI summary as the breadth pass (Day 1); follow with human reading for the depth pass (Days 2-4). The AI accelerates pass 1; the human is irreplaceable for pass 2. Treating the AI summary as the whole onboarding is the same mistake as treating the AI's first-draft PR as the whole engineering task (Chapter 1, §1.4 Part 3): the model that wrote the summary will be gone in two years, but the engineer's mental model persists.


**Q9.** What disciplines from this chapter compound the most over a 10-year career? Rank the chapter's claims (reading order, `git blame` discipline, archaeology pattern recognition, three-pass technique, notebook discipline, AI-text recognition, stop-reading signal) by compounding rate, and defend your ranking.


**Discussion:** A defensible ranking:


1. **Archaeology pattern recognition.** Patterns transfer across codebases; an engineer who recognizes load-bearing comments and migration scars in one codebase recognizes them in every codebase they touch. Highest transfer rate.
2. **The notebook discipline.** Compounds because the notebook itself accumulates across codebases. An engineer with five years of notebooks has a personal reference library.
3. **The three-pass technique.** Compounds because it makes every new codebase faster than the last; the technique itself does not change, but your speed at executing it does.
4. **Reading order (tests first).** Compounds, but the gains plateau after a few years because the order is a small fixed habit.
5. **`git blame` discipline.** Compounds, but the gain is per-codebase rather than per-career; in a codebase with empty commit messages, the discipline has nothing to feed on.
6. **Stop-reading signal.** Compounds slowly; it is a calibration skill, useful but not transformative.
7. **AI-text recognition.** Compounds, but the texture of AI-generated code will *change* as models evolve, so the specific markers will need to be re-learned. The meta-skill (looking for inconsistency with surrounding code) compounds more than the specific markers do.


The defense of #1: the patterns this chapter names (dead conditional, load-bearing comment, migration scar, author's worry) are genuinely universal. They appear in every codebase older than three years. An engineer who has internalized them reads every old codebase faster. Compare to a language-specific skill: knowing Java idioms helps in Java codebases, not in Python codebases. The archaeology patterns help everywhere.


## Chapter Summary


Reading is the dominant activity in a 2026 engineering career, and reading well is a skill that compounds over time. The chapter's central tools: read with intent (§2.1); follow the test-entry-model-detail order (§2.2); treat `git blame` as a historical document, not a finger-pointer (§2.3); recognize the archaeology patterns of dead conditionals, load-bearing comments, migration scars, and the author's worry (§2.4); build a mental model through three passes (breadth, depth, query-driven) and externalize half of it into a notebook (§2.5); apply extra skepticism to AI-generated code because of its characteristic local-correctness-global-inconsistency texture (§2.6); and stop reading when you can predict the failure, describe the change in one sentence, or write the test before the fix (§2.7).


The four-day reading sprint that produced Asher's six-line fix at Trellis is the chapter's working example. It compounds with Chapter 3 (local Git craft, which makes `git blame` and `git log` more powerful) and with Chapter 10 (refactoring under test, where reading the existing tests is the first move). In Chapter 15 it returns as the foundation of code review: a reviewer who cannot read well cannot review well. Reading is not glamorous, and AI cannot do it for you in 2026 in any deep sense. It is the foundation skill that the rest of this book builds on.


### Three Takeaways


1. **The next time you encounter a surprising line of code, ask Asher's question before changing it**: *what was the author worried about?* Run `git blame`, read the commit message, look for the incident the line is defending against. Then decide.
2. **Read tests before reading implementation when entering an unfamiliar module.** Even if the tests are thin, they tell you what the team committed to. Implementation tells you only what the team wrote.
3. **Start a notebook for the codebase you maintain.** Three sections: vocabulary, puzzles, land mines. Add to it weekly. After three months you have an externalized half of your mental model; after a year you have a personal reference library.

© Socratopia — socratopia.app← PreviousWhy Craft Matters More in 2026Next →Local Git Craft•*Start a notebook for the codebase you maintain — three columns: vocabulary, puzzles, land mines. Add weekly. In three months half your mental model lives outside your head. Want to pick a module and start one?

Download FreeSocratopia · No reading required · No language barrier