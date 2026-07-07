# Chapter 8: TDD vs Test-After — The Honest Debate


A junior engineer pushed a PR at Helix containing a 400-line feature with no tests. The review comment from Aki: "Where are the tests?" The junior's response: "I'll add them after." Three days later, the engineer added 30 tests, all of which passed on the first run. The PR merged.


A senior engineer at Trellis pushed a PR containing a 380-line feature with 25 tests interleaved with the implementation. The tests were written before the code that satisfied them; the implementation evolved through several rewrites as the tests forced clarification. The PR merged.


Both engineers shipped working code. Both PRs had test coverage. Both engineers learned something from the experience. The interesting question is not "which engineer was right?" but "for what kind of work is each pattern appropriate?" The honest answer is that both patterns are defensible, and the dogmatic version of either is wrong. This chapter is about how to decide.


## 8.1 What TDD actually is


Kent Beck's *Test-Driven Development by Example* (2002) introduced the discipline that most people now call TDD. The core loop:


1. **Red**: write a test for behavior that does not yet exist. Run it; it fails.
2. **Green**: write the minimum code to make the test pass. Do not generalize; do not refactor. Run the test; it passes.
3. **Refactor**: with the test passing, restructure the code (extract functions, rename, deduplicate) without changing behavior. Run the tests after each refactor; they continue to pass.


The loop repeats: red, green, refactor, red, green, refactor. Each cycle is small (a few minutes), and the test suite grows as the implementation grows.


### Definition: Test-Driven Development


TDD is a discipline in which tests are written before the code that satisfies them, and the implementation is built incrementally through the red-green-refactor loop. The tests are not primarily a verification tool; they are a *thinking* tool that forces the engineer to clarify the desired behavior before writing the code that produces it.


In plain language: TDD is a way of thinking about a problem in small, testable pieces. The test is the question; the code is the answer. The discipline is the cycle that prevents either side from getting too far ahead of the other.


### What TDD is not


Several misconceptions are common enough to be worth naming.


- TDD is **not** "write tests at any point and call yourself TDD." The discipline is specifically test-first; test-after produces tests (good) but not TDD (different).
- TDD is **not** "write all the tests, then all the code." That is *test-first* but not *TDD*; the incremental cycle is part of the discipline.
- TDD is **not** a guarantee of better code. Engineers who do TDD badly produce bad code in test-driven fashion. The discipline supports good thinking; it does not replace it.
- TDD is **not** a religion. Beck himself has said that TDD is a tool with appropriate contexts. The religious version (TDD always, no exceptions) is a strawman that critics rightly attack and that practitioners rarely defend.


### Why the discipline works when it works


When TDD works well, three mechanisms compound:


- **The test forces clarification of intent.** Writing the test before the code requires the engineer to state precisely what the code should do. Ambiguities surface in test-writing rather than in implementation; the conversation is cheaper.
- **The incremental cycle keeps the cognitive load small.** Each cycle is a tiny piece (one behavior, a few minutes). The engineer never holds more than a few minutes of work in their head. Mistakes are cheap; backtracking is one cycle.
- **The tests are usable.** Tests written first tend to be focused, decoupled, and at the right granularity. Tests written after the fact often replicate the implementation's structure and end up brittle.


When TDD does not work well, the most common cause is that the discipline was applied to a problem where the *test* is not the right unit of thinking. We explore this in §8.3.


## 8.2 What test-after actually is


The alternative pattern: write the code first, then write the tests. The engineer explores the problem space by writing code, possibly prototyping, possibly throwing away early attempts. When the code seems right, tests are added that exercise the resulting interface.


### Definition: Test-After


Test-after development writes the implementation first, then writes tests that verify the implementation's behavior. The implementation is shaped by the engineer's understanding of the problem rather than by the tests; the tests document and protect the resulting code.


In plain language: explore first, lock in afterward. The tests are the lock; the exploration is the work.


### When test-after works well


- **Exploratory work.** When the problem space is unfamiliar, writing code is part of the learning. Tests written too early would lock in a wrong shape.
- **Spike-then-stabilize.** A *spike* is a deliberate exploratory implementation, often thrown away. Tests are added after the spike has revealed the right shape.
- **Refactoring of legacy code.** Adding tests *after* the code already exists is the natural pattern; characterization tests (Chapter 10) lock in current behavior before refactoring.
- **Pair work with AI in 2026.** When an AI generates a draft implementation in seconds, writing tests after the AI's draft is the natural workflow; writing tests before the AI would slow the feedback loop.


### When test-after fails


- **The "I'll write tests later" trap.** Tests written later are often written after the engineer has moved on, the context is fading, and the tests end up shallow. Many "test-after" projects are actually "no-test" projects with good intentions.
- **Test-shaped-by-implementation.** Tests written after the code tend to mirror the implementation's structure, sometimes asserting on internal details that should be encapsulated. The tests become coupled to implementation; refactoring breaks tests unnecessarily.
- **The over-confident reviewer**: the PR author says "tests are coming" and the reviewer accepts. Tests do not come, or come weakly. The discipline of test-before forces the test conversation upfront.


## 8.3 The honest case for TDD


The honest case for TDD has three parts.


### Part 1: TDD is a thinking tool, not a verification tool


Beck's framing in *TDD by Example* is the framing that survives 2026 scrutiny: TDD is for working out what you want the code to do. The tests are the question; the code is the answer; the discipline forces the question to be asked clearly before the answer is written.


This is most valuable when the problem is *underspecified*. If you do not know exactly what the function should do, writing a test forces you to commit. The commitment is cheap (a failing test) and revisable (write a different test). The alternative is writing code that does something *like* what you want, and discovering during integration that the something-like is wrong.


### Part 2: TDD produces testable design


A function that is hard to test usually has design problems: too many dependencies, too much hidden state, too much I/O entangled with logic. Writing the test first surfaces these problems immediately; you cannot easily write a test for a poorly designed function, so the discipline pushes you toward a better design.


This is the deepest argument for TDD. The tests are *forcing functions* for design quality. Engineers who do TDD for years internalize the design pressure; their code becomes naturally testable, naturally decoupled, naturally focused. The skill compounds beyond the discipline itself.


### Part 3: TDD's incremental cycle keeps you out of debugger hell


A failing test surfaces a specific behavioral gap. Fixing the gap is a known, bounded problem. The alternative (writing 500 lines, then noticing five things are wrong) requires diagnosing which of the five interacts with which, and the debugging cost is non-linear in the number of issues. TDD's small cycle keeps each issue isolated.


This is the productivity argument. A working engineer doing TDD does not spend hours in the debugger; they spend minutes in the test-and-fix loop, repeatedly. The cycle time is faster *in steady state* even though the per-feature time can look slower at the start.


## 8.4 The honest case for test-after


The honest case for test-after also has three parts.


### Part 1: Test-after is the natural pattern for exploratory work


When you do not yet understand the problem, writing tests first forces premature commitment. The exploration is the work; the tests come once the exploration produces a stable shape.


Aki at Helix worked on a new pricing rule engine in 2024. The first version was a 200-line spike with no tests, written in a day to confirm that the design was viable. The second version, two weeks later, was the production-quality version with tests. Writing tests during the spike would have been wasted: the spike's shape was abandoned and rewritten. Tests on the production version were valuable; tests on the spike would have been deletions.


### Part 2: Test-after pairs naturally with AI in 2026


When an AI agent generates an implementation in seconds, the human's role is review, integration, and *test* (Chapter 1). The natural workflow is: the AI drafts the implementation; the human reviews and asks for tests; the AI generates tests; the human strengthens the tests with mutation testing and property-based tests (Chapter 6).


Writing tests first in this workflow would require the human to write tests for code that does not exist yet, then ask the AI to satisfy them. This works for some tasks (tests-as-spec, see §8.5) but is awkward for others. For routine work, test-after is faster and the quality with mutation discipline is comparable.


### Part 3: Test-after fits some problem shapes better


Not all code is amenable to test-first. Examples:


- **UI work**: the visual result is the spec, and writing visual tests before the UI is harder than writing the UI first and adding visual regression tests after.
- **Data exploration**: a script that produces a one-time report is exploratory; tests for it would be over-engineering.
- **Performance optimization**: the optimization is the work; the test is "the function still produces the same output" (covered by existing tests) or "the function is faster" (a benchmark, not a test).
- **Migrations**: writing a migration script for a one-time data move is test-after by nature; the verification is post-hoc.


Trying to TDD these shapes produces friction. The dogmatic response (TDD anyway) is the wrong response; the discipline is to recognize when test-after fits and to choose it.


## 8.5 Tests-as-spec: the 2026 dominant workflow


A specific workflow has emerged in 2025-2026 that combines the best of test-first and AI assistance: tests-as-spec.


### The workflow


1. The human writes failing tests that describe the desired behavior. The tests are the spec.
2. The human asks the AI to write the implementation that makes the tests pass.
3. The AI generates the implementation; the human runs the tests.
4. Iterate: if the tests fail or the implementation is poor, refine the tests or ask the AI to revise.
5. When the tests pass and the implementation looks reasonable, merge.


This is TDD with the AI as the implementer. The human's job becomes test-writing and review; the AI's job is implementation. The discipline of test-first transfers directly to AI work.


### Why it works


- **The test as spec is a precise instruction to the AI.** "Make this test pass" is less ambiguous than "write a function that handles refunds." The test is executable specification; the AI's compliance is verifiable.
- **The cycle is fast.** The AI's draft is seconds; the test run is seconds; the cycle is a minute. The human iterates many times per hour, refining the spec as understanding deepens.
- **The resulting tests are real tests.** Unlike test-after AI generations (which can be coverage filler, Chapter 5), the tests in tests-as-spec are written for behavior and not for coverage; they encode intent.


### A position worth taking: tests-as-spec is TDD, just with a different driver


It is fashionable in 2026 to describe tests-as-spec as a "new" workflow distinct from TDD. This book disagrees. The discipline at the core of TDD is *write the test first, then write the minimum code to pass it, then refactor*. Tests-as-spec is the red-green-refactor loop with the green step delegated to an agent. The human still writes the test (red), the implementation is produced to make it pass (green), and the human refactors what came back (refactor; though "refactor" in this context often means "ask the agent to revise"). The structure is preserved; the labor moves.


Saying "tests-as-spec is TDD's heir" is more useful than saying "tests-as-spec is something new" because it locates the workflow in a thirty-year tradition with known failure modes and known compounding effects. Engineers who treat tests-as-spec as a 2026 invention are likely to re-derive Beck's lessons from scratch. Engineers who treat it as TDD applied to a new driver inherit the lessons.


### The catch


Tests-as-spec works for problems where the *test* is the right specification: pure functions, well-defined transformations, API contracts. It works less well for problems where the spec is visual, exploratory, or emergent. UI work, performance optimization, and data exploration usually do not fit.


Aki uses tests-as-spec at Helix for most backend work. For UI work, the team uses a different workflow: AI generates a UI draft from a description; the human iterates visually; tests come after. Both workflows are appropriate to their context.


## 8.6 Choosing the pattern for the task


The honest position is that TDD, test-after, and tests-as-spec are three patterns; the engineer chooses among them based on the task. A rough decision matrix:


| Task type | Recommended pattern | Reason |
|---|---|---|
| Pure function with known spec | TDD or tests-as-spec | Test is precise; cycle is fast |
| Algorithm with subtle edge cases | TDD or tests-as-spec | Test-first surfaces the edge cases |
| API contract implementation | tests-as-spec | The contract test is the spec |
| Exploratory data work | Test-after | Tests would lock in throwaway shape |
| UI work | Test-after | Visual spec is harder to express in tests |
| Performance optimization | Test-after | Optimization is the work; benchmarks come after |
| Legacy code refactoring | Test-after (characterization) | Tests lock in current behavior before refactoring |
| Vendor SDK wrapping | Test-after | Spec emerges from understanding the SDK |
| Bug fix with clear repro | TDD | Test reproduces the bug; fix makes it pass |
| Standard CRUD endpoint | tests-as-spec or test-after | Either works |


The matrix is a heuristic; the principle is *fit-for-purpose*. The dogmatic positions ("always TDD" or "TDD is dead") miss this; the discipline is to know the patterns and pick wisely.


### Common Misconception


A common misconception is "TDD is faster overall because it catches bugs early." The mistake is overgeneralizing from contexts where TDD does work well. For pure functions with clear specs, TDD is often faster; for exploratory work where you do not yet know what the spec is, TDD is slower because you must repeatedly throw away tests as the spec changes.


A second common misconception is "test-after is just an excuse not to test." The mistake is conflating *discipline* with *pattern*. A disciplined test-after engineer writes the same tests they would have written under TDD; an undisciplined TDD engineer writes shallow tests that satisfy the cycle but not the intent. The pattern is not what makes the tests good; the discipline is. The pattern is a tool for the discipline.


## 8.7 The mechanics of TDD: a worked example


Consider a real-shape problem at Trellis: implementing a `calculate_late_fee(invoice, current_date)` function. The spec, as the engineer understands it: 5% of the unpaid balance, charged once per 30 days late, capped at 25% of the invoice total.


TDD cycle 1:


```
# Red
def test_no_fee_when_not_late():
    invoice = Invoice(total=100, due_date=date(2026, 5, 1), paid=0)
    fee = calculate_late_fee(invoice, current_date=date(2026, 5, 1))
    assert fee == 0
# Test fails: function doesn't exist.

# Green
def calculate_late_fee(invoice, current_date):
    return 0
# Test passes. The implementation is trivially correct for this case.

# Refactor: nothing to refactor yet.
```


TDD cycle 2:


```
# Red
def test_fee_when_30_days_late():
    invoice = Invoice(total=100, due_date=date(2026, 5, 1), paid=0)
    fee = calculate_late_fee(invoice, current_date=date(2026, 5, 31))
    assert fee == 5  # 5% of 100
# Test fails: function returns 0.

# Green
def calculate_late_fee(invoice, current_date):
    days_late = (current_date - invoice.due_date).days
    if days_late &#x3C; 30:
        return 0
    return invoice.total * 0.05
# Test passes.

# Refactor: extract a constant for clarity.
LATE_FEE_RATE = 0.05
def calculate_late_fee(invoice, current_date):
    days_late = (current_date - invoice.due_date).days
    if days_late &#x3C; 30:
        return 0
    return invoice.total * LATE_FEE_RATE
# Tests still pass.
```


TDD cycle 3:


```
# Red
def test_fee_compounds_monthly():
    invoice = Invoice(total=100, due_date=date(2026, 5, 1), paid=0)
    fee = calculate_late_fee(invoice, current_date=date(2026, 7, 30))
    assert fee == 15  # 5% × 3 (May, June, July periods)
# Test fails: function returns 5.

# Green
def calculate_late_fee(invoice, current_date):
    days_late = (current_date - invoice.due_date).days
    if days_late &#x3C; 30:
        return 0
    months_late = days_late // 30
    return invoice.total * LATE_FEE_RATE * months_late
# Test passes.

# Refactor: nothing yet.
```


TDD cycle 4:


```
# Red
def test_fee_capped_at_25_percent():
    invoice = Invoice(total=100, due_date=date(2026, 1, 1), paid=0)
    fee = calculate_late_fee(invoice, current_date=date(2026, 12, 31))
    assert fee == 25  # 364 days late → 12 periods × 5% = 60, capped at 25% of 100 = 25
# Test fails: function returns 55.

# Green
def calculate_late_fee(invoice, current_date):
    days_late = (current_date - invoice.due_date).days
    if days_late &#x3C; 30:
        return 0
    months_late = days_late // 30
    fee = invoice.total * LATE_FEE_RATE * months_late
    return min(fee, invoice.total * 0.25)
# Test passes.

# Refactor: extract the cap constant; consider extracting fee calculation.
LATE_FEE_RATE = 0.05
LATE_FEE_CAP_RATE = 0.25

def calculate_late_fee(invoice, current_date):
    days_late = (current_date - invoice.due_date).days
    if days_late &#x3C; 30:
        return 0
    months_late = days_late // 30
    fee = invoice.total * LATE_FEE_RATE * months_late
    cap = invoice.total * LATE_FEE_CAP_RATE
    return min(fee, cap)
```


After four cycles, the function handles all four cases that the engineer thought of. A property-based test (Chapter 6) might surface additional cases (negative paid amounts, zero invoice totals, very-far-future dates); a mutation test would reveal whether the assertions are strong enough. But the core implementation is built incrementally, with the tests as the spec, and the engineer never holds more than a few minutes of work in their head at once.


## 8.8 Exercises


### Concept Check


**Q1.** A teammate says: "I do TDD! I write all the test cases for a feature first, then I write the implementation, then I run the tests." Is this TDD? Why or why not? If you wanted to coach them toward the canonical practice, what specific change in their workflow would you suggest, and why does that change matter?


Hint
TDD has three parts: test-first, *plus* one-at-a-time, *plus* minimum-implementation. Which is the teammate missing?


**Answer:** Not quite TDD; it is *test-first* without the cycle. The teammate is missing the *one-at-a-time* and *minimum-implementation* parts. Writing all tests then all code is the "draw the whole owl, then write tests" pattern; it loses TDD's main benefits.


The specific change: ask them to write *one* failing test, then write *the minimum code to make it pass* (even if obviously incomplete), then write the *next* failing test, and so on. The "minimum code to pass" rule is the crucial one; it prevents over-engineering. When the test asks for "return 0 for zero days late", the implementation returns `0`. The test gets greener; you write the next test. The implementation grows incrementally, driven by the tests, not by anticipation.


Why does this matter? Three reasons:


- **Cognitive load stays small.** One test = one decision. Writing 20 tests at once requires holding 20 specs in your head simultaneously.
- **The implementation evolves to match the tests, not the engineer's prediction.** Over-engineering is the natural failure mode of test-first-without-cycle.
- **The refactor step has a job.** With one test passing and the minimum code in place, the refactor step has a small concrete improvement to make. With all 20 tests already written, the refactor step turns into "rewrite the whole thing."


The cycle is the discipline, not the order.


**Q2.** Give a task type for which TDD is well-suited and a task type for which it is poorly suited. Justify each.


Hint
The §8.6 matrix categorizes tasks.


**Answer:** Well-suited: a pure function with a known spec, like the `calculate_late_fee` example. The test is precise (one input, one expected output); the cycle is fast (write test, write code, refactor, repeat); the test-first discipline forces clarification of the spec (what happens at exactly 30 days? at 25.5%?). The friction is low; the value is high.


Poorly-suited: visual UI work for a new product feature where the spec is "make it look right." Writing tests for "looks right" is harder than writing the UI and iterating visually. The test-first cycle would consume effort on test mechanics that does not advance the visual goal. Test-after with visual regression tooling is the natural fit.


The principle: TDD fits where the test is a precise spec; it does not fit where the spec is emergent, visual, or exploratory.


**Q3.** Aki and a junior engineer are pairing on a new pricing rule. Aki writes 8 failing tests for the rule's behavior, then opens Claude Code and asks the agent to make them pass. The junior asks: "Wait, is this TDD or is this just prompting?" Aki says it is TDD. The junior is unconvinced because Aki did not write the implementation. Who is right, and what is the deeper point the junior may be missing about what "TDD" actually is?


Hint
Recall §8.5 and the position taken in §8.5 about tests-as-spec being TDD-with-a-different-driver.


**Answer:** Aki is right; the junior is confusing *labor distribution* with *discipline*. TDD's core is red-green-refactor: write a failing test, write the minimum to make it pass, then refactor. The discipline says nothing about *who* writes the "green" step. In classical TDD, the same engineer who wrote the test also writes the implementation. In tests-as-spec, the human writes the test (red), the agent produces the implementation (green), and the human reviews/iterates (refactor). The cycle is preserved; only the labor moves.


The deeper point the junior may be missing: TDD's value was never that the engineer's fingers typed both the test and the implementation. Its value was the *thinking discipline* of stating the spec precisely before producing the code, plus the *iteration cycle* of small failing-then-passing steps. Both are preserved in tests-as-spec; arguably *more* preserved, because the agent's implementation is fast enough that the cycle can run many times in an hour.


What is *not* preserved: the engineer's hands-on familiarity with the implementation. The agent wrote the code; the human read and approved it. This is real cost; it shifts where the engineer's mental model lives. For routine work this is fine. For genuinely novel logic where the engineer needs to deeply understand the implementation, classical TDD (where the human writes the code) may still be the right choice.


The junior's instinct — that tests-as-spec is "different" from TDD — is half right (different *who*) and half wrong (same *what*). Help them see that the discipline is the cycle, not the typing.


**Q4.** Defend or refute: "TDD makes refactoring safe." When is the claim true, and when is it false?


Hint
Refactoring safety depends on test quality, not on when the tests were written.


**Answer:** The claim is partially true. TDD tends to produce tests at the right granularity and with the right decoupling (because the tests force testable design, §8.3 Part 2). Such tests do make refactoring safer; the test suite catches behavior changes without false alarms for structural changes.


But the safety comes from the *test quality*, not from the *order* of test-writing. Test-after engineers who write equally good tests achieve equal refactoring safety. TDD's correlation with safe refactoring is mediated by test quality; the discipline is one path to good tests, not the only path. The claim "TDD makes refactoring safe" is misleading if it suggests that the safety is automatic; the safety is earned by the tests, not by the order.


The claim is false in cases where TDD produces low-quality tests anyway. An engineer who does TDD but writes tests that over-couple to implementation produces fragile tests; refactoring under those tests is unsafe regardless of when they were written.


### Application Problems


**Q5.** Pick a small task you would normally do without TDD. Re-do it with TDD. Compare the result, the time taken, and the final test suite quality.


Hint
A pure-function task is a fair comparison; UI work is not.


**Answer:** This is an open exercise. A common finding for a pure-function task (e.g. a string parser, a price calculator): TDD takes 10-20% more time on the first pass but produces tests that are visibly stronger (more focused, more decoupled) than the test-after version. The first time you do this, the TDD result feels slow; after several iterations, the speed difference shrinks as the cycle becomes habitual.


A second-order finding: the TDD tests *survive* the next refactor. The test-after tests sometimes break on refactors and need updating. The total cost across the lifecycle is often lower for TDD.


The exercise is most informative when repeated on three or four small tasks; the pattern emerges across the sample rather than from any single instance.


**Q6.** Use the tests-as-spec workflow with an AI agent for a small feature. Write the tests yourself; ask the agent to implement. Record what worked, what required iteration, and what the agent missed.


Hint
Start with a function whose contract you can fully specify with 3-5 tests.


**Answer:** This is an open exercise. A common pattern: the agent's first implementation passes most tests, fails one or two. The failure is often a missed edge case that the test did surface; the agent revises and passes on the second try. After the implementation passes, ask the agent to add edge-case tests (negative inputs, empty inputs, boundary values); the agent often adds useful ones that you had not thought to specify.


The lesson: tests-as-spec is highly effective when the spec is *clear enough*. The 2026 reality is that humans often write specs that are clear in their head but ambiguous on paper; the test discipline forces the clarification, and the AI's failure to comply with an ambiguous test surfaces the ambiguity.


**Q7.** Identify a task in your work history where TDD would have been the wrong choice. Explain why, and describe what you would do instead.


Hint
Tasks with emergent specs, visual specs, or exploratory specs are candidates.


**Answer:** This is an open exercise. A common candidate: writing a dashboard visualization where the spec was "show the user useful metrics, the team will iterate." The actual right metrics emerged after three weeks of stakeholder feedback. TDD would have produced tests for an early metric set that was abandoned within a week; the tests would have been deletions.


The right pattern was: build the dashboard quickly with no tests; iterate visually with the product team; lock in the final metric set with tests once the iteration stabilized. The test investment was justified after, not during, the exploratory phase. The discipline was *not* "no tests"; the discipline was "no tests yet, then comprehensive tests at the right moment."


The reasoning that justifies test-after here: the cost of writing tests for the early dashboards was high (visual tests are expensive) and the lifetime of those tests was short (the dashboards were rewritten weekly). The cost-lifetime balance flipped against test-first.


### Think Deeper


**Q8.** Argue both sides: (a) "In 2026 with AI agents implementing code, TDD becomes more valuable because the tests are the human's distinctive contribution." (b) "In 2026 with AI agents implementing code, TDD becomes less valuable because the cycle's speed advantage disappears when the AI generates fast."


**Discussion:** For (a): the human's role in 2026 is review and direction (Chapter 1); writing the test is a precise act of direction; tests-as-spec is the workflow that brings this together. The discipline of writing tests first is therefore the *core* human skill in AI-augmented engineering. TDD's value compounds because each test is a piece of the codebase's intent that survives model transitions.


For (b): TDD's speed advantage came from the small cycle keeping the engineer's cognitive load low. The AI now generates many lines of code in seconds; the cognitive bottleneck moves to *review*, not to *writing*. The TDD cycle's small-step advantage matters less when the writing step is no longer the bottleneck.


The synthesis: TDD's *thinking-tool* value (Part 1 of §8.3) is robust to the AI shift; the discipline of writing the test first still clarifies the spec, which is needed whether the human or the AI writes the implementation. TDD's *productivity* value is partially eaten by AI's speed; the cycle is faster but the relative gain over test-after is smaller. The net is that TDD remains valuable but for slightly different reasons in 2026: as a spec discipline rather than as a productivity discipline.


**Q9.** Consider the claim: "Test-after is acceptable only if the engineer would have written the same tests under TDD." Is this a useful standard? What does it imply about how to review test-after PRs?


**Discussion:** The claim is a useful standard for one specific purpose: it sets the *quality bar* for test-after tests at the level that TDD discipline would have produced. An engineer who shipped weak test-after tests by claiming "I did write tests" cannot defend the claim if the tests do not match what TDD would have surfaced.


But the standard has limits: TDD is itself not a fixed quality bar (different engineers produce different tests). The standard "would you have written the same tests under TDD" assumes the engineer can answer honestly, which not all can. And some tests are uniquely test-after (characterization tests for legacy code, visual regression tests for UI) where the TDD comparison is not meaningful.


The operational version: in PR review, the reviewer asks "do these tests cover the behavior the code is supposed to have, with the assertion strength they would have under good TDD?" If yes, the test-after is acceptable. If no, ask for the missing tests. The standard is internal to the team's discipline, not to the order of writing.


Apply this in Currents-style code review (Chapter 15): the reviewer's question is about test quality, not about test order. The team that internalizes this saves itself the religious wars and focuses on the actual outcome.


## Chapter Summary


TDD (§8.1) is the red-green-refactor discipline: write a failing test, write minimum code to pass it, refactor with the tests as the safety net. Test-after (§8.2) is the alternative: write code first, write tests after. Both are defensible; both have failure modes.


The honest case for TDD (§8.3) is that the test is a *thinking tool* that clarifies intent, that the discipline produces testable design as a side effect, and that the small cycle keeps cognitive load low. The honest case for test-after (§8.4) is that exploratory work, UI work, performance work, and AI-assisted drafting all fit test-after more naturally than test-first.


Tests-as-spec (§8.5) is the 2026 workflow that combines TDD's discipline with AI's speed: humans write failing tests as a precise spec; AI implements; humans review and iterate. This is increasingly the dominant workflow for backend tasks with clear specs; it is awkward for visual or exploratory tasks.


The matrix (§8.6) gives task-by-task guidance; the dogmatic positions ("always TDD" or "TDD is dead") miss this nuance. The discipline is to know the patterns and choose; the religion is to apply one pattern everywhere.


Chapter 9 opens Part IV (Refactoring) with the twelve refactorings that pay for themselves. The test discipline from Chapters 5-8 is the prerequisite: refactoring without tests is rewriting with risk; refactoring under test (Chapter 10) is the safe-net version of the same work. The AI-Layer of Part IV is that AI is excellent at mechanical refactoring at speed; the human's job is to know which refactorings are appropriate and to trust the AI's mechanical execution against the tests.


### Three Takeaways


1. **For your next pure function with a known spec, do one full red-green-refactor cycle by hand.** Even if you normally test-after. The exercise rebuilds the muscle memory; tests-as-spec with AI becomes a small extension of TDD rather than a new workflow you have to learn.
2. **For your next AI-assisted feature, write the failing tests yourself before opening the agent.** This is Aki's habit. The cycle is shorter and the spec is sharper than describing the work in prose.
3. **Stop using TDD vs test-after as a moral stance.** Both are tools. Pick by task type per §8.6's matrix. The dogmatic positions are losing time arguments; the calibrated engineer ships.

© Socratopia — socratopia.app← PreviousTest Doubles + The Repository PatternNext →The 12 Refactorings That Pay for Themselves•*Next AI-assisted feature, try Aki's habit: write the failing tests yourself before you open the agent. Shorter cycle, sharper spec than describing the work in prose. And stop treating TDD versus test-after as a moral stance — pick by task per the matrix in 8.6 and ship.

Download FreeSocratopia · No reading required · No language barrier